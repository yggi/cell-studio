/**
 * A plugin-fragment's code as a WASM module (cells decision 085 §6–7; #736, yggi/cells#691 rung 4): the module made into
 * the interface cells calls, `fill(name, lap, args)`, answering synchronously. It runs wherever it is made: in a worker
 * behind cells' buffer (`LapBuffer`, which asks for laps ahead of play and reads them synchronously), or in-process in
 * a test.
 *
 * The boundary: a module with no imports; it exports `memory`, `alloc(len) → pointer` (where the host writes the
 * arguments, UTF-8 JSON) and `fill(index, lap, args, argsLen) → i64`, its answer's UTF-8 bytes as a pointer (the high 32
 * bits) and a length (the low 32 bits, signed: negative, a refusal, its reason at the pointer). The fills are numbered
 * in the manifest's order. A module that wants imports is refused, not asked about (085 §7); one past 16 MB of memory
 * after a call is dropped.
 */
import type { CompileOptions } from '@yggi/cells';

/** The plugin-fragment cells calls (its type, from what `CompileOptions.plugins` takes). */
export type PluginFragment = NonNullable<CompileOptions['plugins']>[number];
/** What a plugin-fragment is apart from its code: its id, fills, origin, cycle, step. */
export type Manifest = Omit<PluginFragment, 'fill'>;

/** Most memory a module may hold (bytes): 16 MB (085 §7). */
export const MOST_MEMORY = 16 * 1024 * 1024;

interface Exports {
  readonly memory: WebAssembly.Memory;
  readonly alloc: (len: number) => number;
  readonly fill: (index: number, lap: number, args: number, argsLen: number) => bigint;
}

/** Why a module can't run, or null where it can: it imports something, or lacks an export of the boundary. */
export function refusedModule(module: WebAssembly.Module): string | null {
  const imports = WebAssembly.Module.imports(module);
  if (imports.length) return `it imports ${imports.map((i) => `${i.module}.${i.name}`).join(', ')}, and a plugin may import nothing`;
  const exports = new Map(WebAssembly.Module.exports(module).map((e) => [e.name, e.kind] as const));
  for (const [name, kind] of [
    ['memory', 'memory'],
    ['alloc', 'function'],
    ['fill', 'function'],
  ] as const)
    if (exports.get(name) !== kind) return `it exports no ${kind} ${name}`;
  return null;
}

const HIGH = BigInt(32);

/** A module as a plugin-fragment: the manifest's, its fills answered by the module. Throws where the module is refused. */
export function wasmPlugin(module: WebAssembly.Module, manifest: Manifest): PluginFragment {
  const refused = refusedModule(module);
  if (refused) throw new Error(`${manifest.fragment}: ${refused}`);
  const { memory, alloc, fill } = new WebAssembly.Instance(module, {}).exports as unknown as Exports;
  const names = Object.keys(manifest.fills);
  const encoder = new TextEncoder();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  return {
    ...manifest,
    fill(name, lap, args) {
      // (the arguments, where there are any, written where the module says, as UTF-8 JSON)
      let at = 0;
      let length = 0;
      if (Object.keys(args).length) {
        const bytes = encoder.encode(JSON.stringify(args));
        at = alloc(bytes.length);
        new Uint8Array(memory.buffer, at, bytes.length).set(bytes);
        length = bytes.length;
      }
      const packed = fill(names.indexOf(name), lap, at, length);
      if (memory.buffer.byteLength > MOST_MEMORY) throw new Error(`${manifest.fragment} holds ${memory.buffer.byteLength} bytes, past its 16 MB`);
      const pointer = Number(BigInt.asUintN(32, packed >> HIGH));
      const size = Number(BigInt.asIntN(32, packed));
      const text = decoder.decode(new Uint8Array(memory.buffer, pointer, Math.abs(size)));
      return size < 0 ? { refused: text } : text;
    },
  };
}
