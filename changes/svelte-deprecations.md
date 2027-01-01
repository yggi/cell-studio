### Developer
- The components use Svelte's current spellings, `class={[…]}` for `class:` and `{const …}` for `{@const …}`: Svelte 5.62 deprecates the old ones, and the lint fails on a deprecation. Nothing looks or plays differently, and saved `.cells` pieces are unaffected.
