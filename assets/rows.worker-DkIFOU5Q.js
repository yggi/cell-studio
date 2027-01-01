(function(){function e(e){let n=+this._x.call(null,e),r=+this._y.call(null,e);return t(this.cover(n,r),n,r,e)}function t(e,t,n,r){if(isNaN(t)||isNaN(n))return e;var i,a=e._root,o={data:r},s=e._x0,c=e._y0,l=e._x1,u=e._y1,d,f,p,m,h,g,_,v;if(!a)return e._root=o,e;for(;a.length;)if((h=t>=(d=(s+l)/2))?s=d:l=d,(g=n>=(f=(c+u)/2))?c=f:u=f,i=a,!(a=a[_=g<<1|h]))return i[_]=o,e;if(p=+e._x.call(null,a.data),m=+e._y.call(null,a.data),t===p&&n===m)return o.next=a,i?i[_]=o:e._root=o,e;do i=i?i[_]=[,,,,]:e._root=[,,,,],(h=t>=(d=(s+l)/2))?s=d:l=d,(g=n>=(f=(c+u)/2))?c=f:u=f;while((_=g<<1|h)==(v=(m>=f)<<1|p>=d));return i[v]=a,i[_]=o,e}function n(e){var n,r,i=e.length,a,o,s=Array(i),c=Array(i),l=1/0,u=1/0,d=-1/0,f=-1/0;for(r=0;r<i;++r)isNaN(a=+this._x.call(null,n=e[r]))||isNaN(o=+this._y.call(null,n))||(s[r]=a,c[r]=o,a<l&&(l=a),a>d&&(d=a),o<u&&(u=o),o>f&&(f=o));if(l>d||u>f)return this;for(this.cover(l,u).cover(d,f),r=0;r<i;++r)t(this,s[r],c[r],e[r]);return this}function r(e,t){if(isNaN(e=+e)||isNaN(t=+t))return this;var n=this._x0,r=this._y0,i=this._x1,a=this._y1;if(isNaN(n))i=(n=Math.floor(e))+1,a=(r=Math.floor(t))+1;else{for(var o=i-n||1,s=this._root,c,l;n>e||e>=i||r>t||t>=a;)switch(l=(t<r)<<1|e<n,c=[,,,,],c[l]=s,s=c,o*=2,l){case 0:i=n+o,a=r+o;break;case 1:n=i-o,a=r+o;break;case 2:i=n+o,r=a-o;break;case 3:n=i-o,r=a-o}this._root&&this._root.length&&(this._root=s)}return this._x0=n,this._y0=r,this._x1=i,this._y1=a,this}function i(){var e=[];return this.visit(function(t){if(!t.length)do e.push(t.data);while(t=t.next)}),e}function a(e){return arguments.length?this.cover(+e[0][0],+e[0][1]).cover(+e[1][0],+e[1][1]):isNaN(this._x0)?void 0:[[this._x0,this._y0],[this._x1,this._y1]]}function o(e,t,n,r,i){this.node=e,this.x0=t,this.y0=n,this.x1=r,this.y1=i}function s(e,t,n){var r,i=this._x0,a=this._y0,s,c,l,u,d=this._x1,f=this._y1,p=[],m=this._root,h,g;for(m&&p.push(new o(m,i,a,d,f)),n==null?n=1/0:(i=e-n,a=t-n,d=e+n,f=t+n,n*=n);h=p.pop();)if(!(!(m=h.node)||(s=h.x0)>d||(c=h.y0)>f||(l=h.x1)<i||(u=h.y1)<a)){if(m.length){var _=(s+l)/2,v=(c+u)/2;p.push(new o(m[3],_,v,l,u),new o(m[2],s,v,_,u),new o(m[1],_,c,l,v),new o(m[0],s,c,_,v)),(g=(t>=v)<<1|e>=_)&&(h=p[p.length-1],p[p.length-1]=p[p.length-1-g],p[p.length-1-g]=h)}else{var y=e-+this._x.call(null,m.data),b=t-+this._y.call(null,m.data),x=y*y+b*b;if(x<n){var S=Math.sqrt(n=x);i=e-S,a=t-S,d=e+S,f=t+S,r=m.data}}}return r}function c(e){if(isNaN(u=+this._x.call(null,e))||isNaN(d=+this._y.call(null,e)))return this;var t,n=this._root,r,i,a,o=this._x0,s=this._y0,c=this._x1,l=this._y1,u,d,f,p,m,h,g,_;if(!n)return this;if(n.length)for(;;){if((m=u>=(f=(o+c)/2))?o=f:c=f,(h=d>=(p=(s+l)/2))?s=p:l=p,t=n,!(n=n[g=h<<1|m]))return this;if(!n.length)break;(t[g+1&3]||t[g+2&3]||t[g+3&3])&&(r=t,_=g)}for(;n.data!==e;)if(i=n,!(n=n.next))return this;return(a=n.next)&&delete n.next,i?(a?i.next=a:delete i.next,this):t?(a?t[g]=a:delete t[g],(n=t[0]||t[1]||t[2]||t[3])&&n===(t[3]||t[2]||t[1]||t[0])&&!n.length&&(r?r[_]=n:this._root=n),this):(this._root=a,this)}function l(e){for(var t=0,n=e.length;t<n;++t)this.remove(e[t]);return this}function u(){return this._root}function d(){var e=0;return this.visit(function(t){if(!t.length)do++e;while(t=t.next)}),e}function f(e){var t=[],n,r=this._root,i,a,s,c,l;for(r&&t.push(new o(r,this._x0,this._y0,this._x1,this._y1));n=t.pop();)if(!e(r=n.node,a=n.x0,s=n.y0,c=n.x1,l=n.y1)&&r.length){var u=(a+c)/2,d=(s+l)/2;(i=r[3])&&t.push(new o(i,u,d,c,l)),(i=r[2])&&t.push(new o(i,a,d,u,l)),(i=r[1])&&t.push(new o(i,u,s,c,d)),(i=r[0])&&t.push(new o(i,a,s,u,d))}return this}function p(e){var t=[],n=[],r;for(this._root&&t.push(new o(this._root,this._x0,this._y0,this._x1,this._y1));r=t.pop();){var i=r.node;if(i.length){var a,s=r.x0,c=r.y0,l=r.x1,u=r.y1,d=(s+l)/2,f=(c+u)/2;(a=i[0])&&t.push(new o(a,s,c,d,f)),(a=i[1])&&t.push(new o(a,d,c,l,f)),(a=i[2])&&t.push(new o(a,s,f,d,u)),(a=i[3])&&t.push(new o(a,d,f,l,u))}n.push(r)}for(;r=n.pop();)e(r.node,r.x0,r.y0,r.x1,r.y1);return this}function m(e){return e[0]}function h(e){return arguments.length?(this._x=e,this):this._x}function g(e){return e[1]}function _(e){return arguments.length?(this._y=e,this):this._y}function v(e,t,n){var r=new y(t??m,n??g,NaN,NaN,NaN,NaN);return e==null?r:r.addAll(e)}function y(e,t,n,r,i,a){this._x=e,this._y=t,this._x0=n,this._y0=r,this._x1=i,this._y1=a,this._root=void 0}function b(e){for(var t={data:e.data},n=t;e=e.next;)n=n.next={data:e.data};return t}var x=v.prototype=y.prototype;x.copy=function(){var e=new y(this._x,this._y,this._x0,this._y0,this._x1,this._y1),t=this._root,n,r;if(!t)return e;if(!t.length)return e._root=b(t),e;for(n=[{source:t,target:e._root=[,,,,]}];t=n.pop();)for(var i=0;i<4;++i)(r=t.source[i])&&(r.length?n.push({source:r,target:t.target[i]=[,,,,]}):t.target[i]=b(r));return e},x.add=e,x.addAll=n,x.cover=r,x.data=i,x.extent=a,x.find=s,x.remove=c,x.removeAll=l,x.root=u,x.size=d,x.visit=f,x.visitAfter=p,x.x=h,x.y=_;var S={value:()=>{}};function ee(){for(var e=0,t=arguments.length,n={},r;e<t;++e){if(!(r=arguments[e]+``)||r in n||/[\s.]/.test(r))throw Error(`illegal type: `+r);n[r]=[]}return new C(n)}function C(e){this._=e}function w(e,t){return e.trim().split(/^|\s+/).map(function(e){var n=``,r=e.indexOf(`.`);if(r>=0&&(n=e.slice(r+1),e=e.slice(0,r)),e&&!t.hasOwnProperty(e))throw Error(`unknown type: `+e);return{type:e,name:n}})}C.prototype=ee.prototype={constructor:C,on:function(e,t){var n=this._,r=w(e+``,n),i,a=-1,o=r.length;if(arguments.length<2){for(;++a<o;)if((i=(e=r[a]).type)&&(i=T(n[i],e.name)))return i}else{if(t!=null&&typeof t!=`function`)throw Error(`invalid callback: `+t);for(;++a<o;)if(i=(e=r[a]).type)n[i]=E(n[i],e.name,t);else if(t==null)for(i in n)n[i]=E(n[i],e.name,null);return this}},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new C(e)},call:function(e,t){if((i=arguments.length-2)>0)for(var n=Array(i),r=0,i,a;r<i;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw Error(`unknown type: `+e);for(a=this._[e],r=0,i=a.length;r<i;++r)a[r].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw Error(`unknown type: `+e);for(var r=this._[e],i=0,a=r.length;i<a;++i)r[i].value.apply(t,n)}};function T(e,t){for(var n=0,r=e.length,i;n<r;++n)if((i=e[n]).name===t)return i.value}function E(e,t,n){for(var r=0,i=e.length;r<i;++r)if(e[r].name===t){e[r]=S,e=e.slice(0,r).concat(e.slice(r+1));break}return n!=null&&e.push({name:t,value:n}),e}var D=0,O=0,k=0,te=1e3,A,ne,re=0,ie=0,ae=0,j=typeof performance==`object`&&performance.now?performance:Date,oe=typeof window==`object`&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function se(){return ie||=(oe(ce),j.now()+ae)}function ce(){ie=0}function le(){this._call=this._time=this._next=null}le.prototype=ue.prototype={constructor:le,restart:function(e,t,n){if(typeof e!=`function`)throw TypeError(`callback is not a function`);n=(n==null?se():+n)+(t==null?0:+t),!this._next&&ne!==this&&(ne?ne._next=this:A=this,ne=this),this._call=e,this._time=n,he()},stop:function(){this._call&&(this._call=null,this._time=1/0,he())}};function ue(e,t,n){var r=new le;return r.restart(e,t,n),r}function de(){se(),++D;for(var e=A,t;e;)(t=ie-e._time)>=0&&e._call.call(void 0,t),e=e._next;--D}function fe(){ie=(re=j.now())+ae,D=O=0;try{de()}finally{D=0,me(),ie=0}}function pe(){var e=j.now(),t=e-re;t>te&&(ae-=t,re=e)}function me(){for(var e,t=A,n,r=1/0;t;)t._call?(r>t._time&&(r=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:A=n);ne=e,he(r)}function he(e){D||(O&&=clearTimeout(O),e-ie>24?(e<1/0&&(O=setTimeout(fe,e-j.now()-ae)),k&&=clearInterval(k)):(k||=(re=j.now(),setInterval(pe,te)),D=1,oe(fe)))}function M(e){return function(){return e}}function N(e){return(e()-.5)*1e-6}function ge(e){return e.x+e.vx}function _e(e){return e.y+e.vy}function ve(e){var t,n,r,i=1,a=1;typeof e!=`function`&&(e=M(e==null?1:+e));function o(){for(var e,o=t.length,c,l,u,d,f,p,m=0;m<a;++m)for(c=v(t,ge,_e).visitAfter(s),e=0;e<o;++e)l=t[e],f=n[l.index],p=f*f,u=l.x+l.vx,d=l.y+l.vy,c.visit(h);function h(e,t,n,a,o){var s=e.data,c=e.r,m=f+c;if(s){if(s.index>l.index){var h=u-s.x-s.vx,g=d-s.y-s.vy,_=h*h+g*g;_<m*m&&(h===0&&(h=N(r),_+=h*h),g===0&&(g=N(r),_+=g*g),_=(m-(_=Math.sqrt(_)))/_*i,l.vx+=(h*=_)*(m=(c*=c)/(p+c)),l.vy+=(g*=_)*m,s.vx-=h*(m=1-m),s.vy-=g*m)}}else return t>u+m||a<u-m||n>d+m||o<d-m}}function s(e){if(e.data)return e.r=n[e.data.index];for(var t=e.r=0;t<4;++t)e[t]&&e[t].r>e.r&&(e.r=e[t].r)}function c(){if(t){var r,i=t.length,a;for(n=Array(i),r=0;r<i;++r)a=t[r],n[a.index]=+e(a,r,t)}}return o.initialize=function(e,n){t=e,r=n,c()},o.iterations=function(e){return arguments.length?(a=+e,o):a},o.strength=function(e){return arguments.length?(i=+e,o):i},o.radius=function(t){return arguments.length?(e=typeof t==`function`?t:M(+t),c(),o):e},o}function ye(e){return e.index}function be(e,t){var n=e.get(t);if(!n)throw Error(`node not found: `+t);return n}function xe(e){var t=ye,n=d,r,i=M(30),a,o,s,c,l,u=1;e??=[];function d(e){return 1/Math.min(s[e.source.index],s[e.target.index])}function f(t){for(var n=0,i=e.length;n<u;++n)for(var o=0,s,d,f,p,m,h,g;o<i;++o)s=e[o],d=s.source,f=s.target,p=f.x+f.vx-d.x-d.vx||N(l),m=f.y+f.vy-d.y-d.vy||N(l),h=Math.sqrt(p*p+m*m),h=(h-a[o])/h*t*r[o],p*=h,m*=h,f.vx-=p*(g=c[o]),f.vy-=m*g,d.vx+=p*(g=1-g),d.vy+=m*g}function p(){if(o){var n,i=o.length,l=e.length,u=new Map(o.map((e,n)=>[t(e,n,o),e])),d;for(n=0,s=Array(i);n<l;++n)d=e[n],d.index=n,typeof d.source!=`object`&&(d.source=be(u,d.source)),typeof d.target!=`object`&&(d.target=be(u,d.target)),s[d.source.index]=(s[d.source.index]||0)+1,s[d.target.index]=(s[d.target.index]||0)+1;for(n=0,c=Array(l);n<l;++n)d=e[n],c[n]=s[d.source.index]/(s[d.source.index]+s[d.target.index]);r=Array(l),m(),a=Array(l),h()}}function m(){if(o)for(var t=0,i=e.length;t<i;++t)r[t]=+n(e[t],t,e)}function h(){if(o)for(var t=0,n=e.length;t<n;++t)a[t]=+i(e[t],t,e)}return f.initialize=function(e,t){o=e,l=t,p()},f.links=function(t){return arguments.length?(e=t,p(),f):e},f.id=function(e){return arguments.length?(t=e,f):t},f.iterations=function(e){return arguments.length?(u=+e,f):u},f.strength=function(e){return arguments.length?(n=typeof e==`function`?e:M(+e),m(),f):n},f.distance=function(e){return arguments.length?(i=typeof e==`function`?e:M(+e),h(),f):i},f}let Se=4294967296;function Ce(){let e=1;return()=>(e=(1664525*e+1013904223)%Se)/Se}function we(e){return e.x}function Te(e){return e.y}var Ee=10,De=Math.PI*(3-Math.sqrt(5));function Oe(e){var t,n=1,r=.001,i=1-r**(1/300),a=0,o=.6,s=/* @__PURE__ */ new Map,c=ue(d),l=ee(`tick`,`end`),u=Ce();e??=[];function d(){f(),l.call(`tick`,t),n<r&&(c.stop(),l.call(`end`,t))}function f(r){var c,l=e.length,u;r===void 0&&(r=1);for(var d=0;d<r;++d)for(n+=(a-n)*i,s.forEach(function(e){e(n)}),c=0;c<l;++c)u=e[c],u.fx==null?u.x+=u.vx*=o:(u.x=u.fx,u.vx=0),u.fy==null?u.y+=u.vy*=o:(u.y=u.fy,u.vy=0);return t}function p(){for(var t=0,n=e.length,r;t<n;++t){if(r=e[t],r.index=t,r.fx!=null&&(r.x=r.fx),r.fy!=null&&(r.y=r.fy),isNaN(r.x)||isNaN(r.y)){var i=Ee*Math.sqrt(.5+t),a=t*De;r.x=i*Math.cos(a),r.y=i*Math.sin(a)}(isNaN(r.vx)||isNaN(r.vy))&&(r.vx=r.vy=0)}}function m(t){return t.initialize&&t.initialize(e,u),t}return p(),t={tick:f,restart:function(){return c.restart(d),t},stop:function(){return c.stop(),t},nodes:function(n){return arguments.length?(e=n,p(),s.forEach(m),t):e},alpha:function(e){return arguments.length?(n=+e,t):n},alphaMin:function(e){return arguments.length?(r=+e,t):r},alphaDecay:function(e){return arguments.length?(i=+e,t):+i},alphaTarget:function(e){return arguments.length?(a=+e,t):a},velocityDecay:function(e){return arguments.length?(o=1-e,t):1-o},randomSource:function(e){return arguments.length?(u=e,s.forEach(m),t):u},force:function(e,n){return arguments.length>1?(n==null?s.delete(e):s.set(e,m(n)),t):s.get(e)},find:function(t,n,r){var i=0,a=e.length,o,s,c,l,u;for(r==null?r=1/0:r*=r,i=0;i<a;++i)l=e[i],o=t-l.x,s=n-l.y,c=o*o+s*s,c<r&&(u=l,r=c);return u},on:function(e,n){return arguments.length>1?(l.on(e,n),t):l.on(e)}}}function ke(){var e,t,n,r,i=M(-30),a,o=1,s=1/0,c=.81;function l(n){var i,a=e.length,o=v(e,we,Te).visitAfter(d);for(r=n,i=0;i<a;++i)t=e[i],o.visit(f)}function u(){if(e){var t,n=e.length,r;for(a=Array(n),t=0;t<n;++t)r=e[t],a[r.index]=+i(r,t,e)}}function d(e){var t=0,n,r,i=0,o,s,c;if(e.length){for(o=s=c=0;c<4;++c)(n=e[c])&&(r=Math.abs(n.value))&&(t+=n.value,i+=r,o+=r*n.x,s+=r*n.y);e.x=o/i,e.y=s/i}else{n=e,n.x=n.data.x,n.y=n.data.y;do t+=a[n.data.index];while(n=n.next)}e.value=t}function f(e,i,l,u){if(!e.value)return!0;var d=e.x-t.x,f=e.y-t.y,p=u-i,m=d*d+f*f;if(p*p/c<m)return m<s&&(d===0&&(d=N(n),m+=d*d),f===0&&(f=N(n),m+=f*f),m<o&&(m=Math.sqrt(o*m)),t.vx+=d*e.value*r/m,t.vy+=f*e.value*r/m),!0;if(!(e.length||m>=s)){(e.data!==t||e.next)&&(d===0&&(d=N(n),m+=d*d),f===0&&(f=N(n),m+=f*f),m<o&&(m=Math.sqrt(o*m)));do e.data!==t&&(p=a[e.data.index]*r/m,t.vx+=d*p,t.vy+=f*p);while(e=e.next)}}return l.initialize=function(t,r){e=t,n=r,u()},l.strength=function(e){return arguments.length?(i=typeof e==`function`?e:M(+e),u(),l):i},l.distanceMin=function(e){return arguments.length?(o=e*e,l):Math.sqrt(o)},l.distanceMax=function(e){return arguments.length?(s=e*e,l):Math.sqrt(s)},l.theta=function(e){return arguments.length?(c=e*e,l):Math.sqrt(c)},l}function Ae(e){var t=M(.1),n,r,i;typeof e!=`function`&&(e=M(e==null?0:+e));function a(e){for(var t=0,a=n.length,o;t<a;++t)o=n[t],o.vx+=(i[t]-o.x)*r[t]*e}function o(){if(n){var a,o=n.length;for(r=Array(o),i=Array(o),a=0;a<o;++a)r[a]=isNaN(i[a]=+e(n[a],a,n))?0:+t(n[a],a,n)}}return a.initialize=function(e){n=e,o()},a.strength=function(e){return arguments.length?(t=typeof e==`function`?e:M(+e),o(),a):t},a.x=function(t){return arguments.length?(e=typeof t==`function`?t:M(+t),o(),a):e},a}function je(e){var t=M(.1),n,r,i;typeof e!=`function`&&(e=M(e==null?0:+e));function a(e){for(var t=0,a=n.length,o;t<a;++t)o=n[t],o.vy+=(i[t]-o.y)*r[t]*e}function o(){if(n){var a,o=n.length;for(r=Array(o),i=Array(o),a=0;a<o;++a)r[a]=isNaN(i[a]=+e(n[a],a,n))?0:+t(n[a],a,n)}}return a.initialize=function(e){n=e,o()},a.strength=function(e){return arguments.length?(t=typeof e==`function`?e:M(+e),o(),a):t},a.y=function(t){return arguments.length?(e=typeof t==`function`?t:M(+t),o(),a):e},a}function Me(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ne(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}let Pe=5e4,Fe=[`name`,`notes`,`tonic`,`mode`,`steps`,`tempo`,`shift`,`lap`],Ie={fork:[[1,1,1],[6.27,.03,.35]],bell:[[.5,1,.5],[1,.8,1],[1.2,.6,.7],[1.5,.5,.45],[2,.45,.6],[2.5,.3,.35],[2.67,.28,.3],[3,.22,.25]],bar:[[1,1,1],[2.756,.45,.5],[5.404,.22,.3],[8.933,.12,.18]],plate:[[1,1,.8],[1.58,.8,.7],[2.24,.7,.6],[2.92,.55,.55],[3.15,.5,.5],[3.88,.4,.4],[4.47,.35,.35],[5,.3,.3]],box:[[1,1,1],[1.42,.7,.6],[1.91,.5,.45],[2.53,.35,.3]],tine:[[1,1,1],[5.93,.12,.35],[17.6,.03,.12]],pipe:[1,3,5,7,9,11,13].map(e=>[e,1/Math.sqrt(e),1/e]),wire:Array.from({length:12},(e,t)=>t+1).map(e=>[e*Math.sqrt(1+6e-4*e*e),1/(.6+.4*e),1/e]),spring:[[1,1,1]]},Le=e=>e?.map?.kind===`midi`;function Re(e,t){if(!t)return Array.from({length:e},(e,t)=>t);if(t.kind===`at`){let n=t.i<0?e+t.i:t.i;return n>=0&&n<e?[n]:null}let n=t.step??1,r=t=>t<0?e+t:t,i=[];if(n>0){let a=t.from===null?0:Math.max(0,Math.min(e,r(t.from))),o=t.to===null?e:Math.max(0,Math.min(e,r(t.to)));for(let e=a;e<o;e+=n)i.push(e)}else{let a=t.from===null?e-1:Math.max(-1,Math.min(e-1,r(t.from))),o=t.to===null?-1:Math.max(-1,Math.min(e-1,r(t.to)));for(let e=a;e>o;e+=n)i.push(e)}return i.length?i:null}function ze(e,t,n){let r=Re(e,t);return!r||!t||t.abs||!e?r:r.map(t=>((t+n)%e+e)%e)}function Be(e){let t=/^([1-9][0-9]*)(n\.?|t)$/.exec(e);if(!t)return null;let n=parseInt(t[1],10);return t[2]===`n.`?3/(2*n):t[2]===`t`?2/(3*n):1/n}function Ve(e){let t=e=>Math.abs(e-Math.round(e))<1e-9&&Math.round(e)>=1&&Number.isInteger(Math.log2(Math.round(e)));return t(1/e)?`${Math.round(1/e)}n`:t(2/(3*e))?`${Math.round(2/(3*e))}t`:t(3/(2*e))?`${Math.round(3/(2*e))}n.`:null}let P=(e,t,n,r,i)=>({section:e,form:t,means:n,examples:r,doc:i}),He={bpm:{times:1,per:60,syntax:P(`rate`,`nbpm`,`n a minute: beats on a meter (a scan’s entries; meter(…)’s beats, by its signature or levels: 6/8 two, 7/8 three unequal).`,[`&bar meter("4/4") step=84bpm`],`time.md`)},hz:{times:1,per:1,syntax:P(`rate`,`nhz`,`n a second (a plain number says the same).`,[`&a loop=440hz`],`time.md`)},min:{times:1,per:60,syntax:P(`rate`,`nmin`,`n a minute (wall-clock time: loop=1min turns once a minute).`,[`&tick scan(1!60) loop=1min`],`time.md`)},h:{times:1,per:3600,syntax:P(`rate`,`nh`,`n an hour.`,[`&hour scan(1!60) loop=1h`],`time.md`)},d:{times:1,per:86400,syntax:P(`rate`,`nd`,`n a day: a day meter, loop=1d (anchor= where it stands when play starts).`,[`&day scan(1!24) loop=1d anchor=11.55`],`time.md`)},wk:{times:1,per:604800,syntax:P(`rate`,`nwk`,`n a week.`,[`&week scan(1!7) loop=1wk`],`time.md`)},k:{times:1e3,per:1,syntax:P(`rate`,`nk`,`n thousand a second: a sample rate.`,[`&out loop=44.1k map=sample &mix`],`mix.md`)}},Ue=new RegExp(Object.keys(He).sort((e,t)=>t.length-e.length).join(`|`),`y`),We=(e,t)=>{let n=t?He[t]:void 0;return n?e*n.times/n.per:e},Ge={largo:[40,60],larghetto:[60,66],adagio:[66,76],andante:[76,108],moderato:[108,120],allegro:[120,156],vivace:[156,176],presto:[168,200]};`${Object.entries(Ge).map(([e,[t,n]])=>`${e} ${t}–${n}`).join(`, `)}`;let Ke=`free(0 2 4 ~ …), a braid left to the performer, is a cell's whole braid: &riff over=&key free(0 2 4 ~), with nothing else as its braid`,qe=/-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)(?:\/[1-9][0-9]*)?/y,Je=e=>{let[t,n]=e.split(`/`);return n===void 0?parseFloat(t):parseFloat(t)/Number(n)};function Ye(e){if(e.match(/,\s*label=/y)===null)return null;let t=e.i,n=e.match(/"[^"]*"/y),r=n?.slice(1,-1).trim();return r||e.fail(`label= is the control’s name, in quotes: free(0, -3..3, label="inversion")`,t,Math.max(1,n?.length??1)),/[()]/.test(r)&&e.fail(`label= is a name with no parentheses: free(0, -3..3, label="inversion")`,t,n.length),e.skipSpace(),r}function Xe(e,t,n,r={}){let i=e.i;if(e.match(/free\(/y)===null&&e.fail(`free(…)`),e.skipSpace(),e.peek()===`"`){let t=e.match(/"[^"]*"/y);e.skipSpace();let n=Ye(e);e.expect(`)`,`')' to close free("…")`);let a={key:`text`,...r.sets?{sets:r.sets}:{},...n===null?{}:{label:n},value:0,unit:``,lo:0,hi:0,span:e.place(i),text:t.slice(1,-1)};return e.frees.push(a),a}(/(?:~|\[|-?[0-9.]+[#b]*(?:[@!*][0-9]+)?\s+[^\s,])/y.test(e.text.slice(e.i))||/^-?[0-9.]+[#b]*\)/.test(e.text.slice(e.i)))&&e.fail(Ke,i,e.i-i);let a=e.i,o=t===`shift`||t===`tonic`?e.noteName():null;o!==null&&/[0-9]/.test(e.text.slice(a,e.i))&&e.warn(`free(${e.text.slice(a,e.i)}): a key is a pitch class — the octave is left out: free(${e.text.slice(a,e.i).replace(/-?[0-9]+$/,``)})`,a,e.i-a);let s=o===null?e.match(/[a-z]+/y):null,c,l=``,u,d,f;if(o!==null)c=(o%12+12)%12,[u,d]=[0,11],f=[`C`,`C#`,`D`,`Eb`,`E`,`F`,`F#`,`G`,`Ab`,`A`,`Bb`,`B`];else if(s!==null){let n=Ge[s];(!n||t===`shift`||t===`stride`||t===`gain`||t===`tonic`||r.whole)&&e.fail(`free(${s}): a tempo marking (${Object.keys(Ge).join(`, `)}) — for a rate`,i,e.i-i),[u,d]=n,c=Math.round((u+d)/2),l=`bpm`}else{let t=e.match(qe);t===null&&e.fail(`free(default, lo..hi), like free(90bpm, 60..240) or free(.8, 0..1)`),c=Je(t),n&&(l=e.match(Ue)??``),e.skipSpace(),e.expect(`,`,`',' then the range, like free(${t}${l}, 60..240)`),e.skipSpace();let r=e.match(qe);e.match(/\.\./y)===null&&e.fail(`a range lo..hi, like 60..240`);let a=e.match(qe);(r===null||a===null)&&e.fail(`a range lo..hi, like 60..240`),u=Je(r),d=Je(a),u<d||e.fail(`free(…): the range runs low to high (${u}..${d})`,i,e.i-i),(c<u||c>d)&&e.fail(`free(…): ${c} is outside ${u}..${d}`,i,e.i-i)}e.skipSpace();let p=()=>{if(!/,\s*unit=/y.test(e.text.slice(e.i)))return;let t=e.i;e.i++,e.skipSpace(),e.match(/unit=/y);let r=e.match(/[a-z]+/y)??``,i=r?He[r]:void 0;n&&i||e.fail(n?`unit=${r}: a rate's unit (${Object.keys(He).join(`, `)})`:`unit=: a unit is for a rate (step=, loop=)`,t,e.i-t),l&&e.fail(`free(…${l}, …, unit=${r}): the unit is given twice — written after the number, or as unit= with the numbers a second`,t,e.i-t);let a=e=>+(e*i.per/i.times).toPrecision(12);[c,u,d]=[a(c),a(u),a(d)],l=r,e.skipSpace()};p();let m;if(e.peek()===`,`&&!/^,\s*(?:unit|label)=/.test(e.text.slice(e.i))){e.i++,e.skipSpace();let t=e.match(/"[^"]*"/y);t===null&&e.fail(`names for the choices, in quotes: free(0, 0..3, "a b c d")`),m=t.slice(1,-1).trim().split(/\s+/).filter(Boolean);let n=m.length>1?(d-u)/(m.length-1):0;if(o!==null){let n=e.text.lastIndexOf(`,`,e.i-t.length);e.warn(`free(${e.text.slice(a,n).trim()}, ${t}): a key by name has the twelve pitch names as its choices, so these names are ignored (names of your own go on a range: free(3, 0..11, "…"))`,n,e.i-n),m=void 0}else(!Number.isInteger(u)||!Number.isInteger(d)||m.length<2||!Number.isInteger(n)||n<1)&&e.fail(`free(…, "${m.join(` `)}"): the names spread evenly over ${u}..${d} — ${m.length} names need ${m.length-1} equal whole steps (${u}..${u+m.length-1}, or every 2nd: ${u}..${u+2*(m.length-1)})`,i,e.i-i);e.skipSpace()}p();let h=Ye(e);e.expect(`)`,`')' to close free(…)`),m??=f;let g={key:t,value:c,unit:l,lo:u,hi:d,span:e.place(i),...r.param===void 0?{}:{param:r.param},...r.sets===void 0?{}:{sets:r.sets},...h===null?{}:{label:h},...r.whole?{whole:!0}:{},...r.played?{played:!0}:{},...m?{labels:m}:{},...o===null?{}:{byName:!0}};return e.frees.push(g),g}let Ze=`no: read as the piece is built`,F="`&k`, a cell that is one number, or a sum of numbers alone, filled as the piece is built (decision 105)",Qe=e=>`${F}; a cell that steps or a sum of cells, read ${e} (decision 143)`,$e=e=>`not yet: ${e}`,et="`&k`, `lo..hi * &k`",I=e=>e,L={param:I({form:`lpf=n, and every sound parameter`,name:`param`,cell:`${et}, on a parameter that moves (postgain= doesn't: the renderer's; pan= is read at each note's start, and so are a gate's accents= and licence=)`,moves:!0,example:`&lead s=saw loop=C4 lpf=free(1200, 200..5000)`}),level:I({form:`level=&a * n (a gate)`,name:`level`,cell:"`&a * &b * n`",moves:!0,example:`&out play=&tune level=&accent*free(.4, 0..1) &tune`}),slot:I({form:`attack=n (an envelope by name)`,name:`slot`,cell:`${et}: \`&k\` its values as the slot's (seconds; sustain a level), held at 0 until a note reads it`,moves:!0,example:`&env map=adsr attack=free(.01, 0..1) decay=.3 sustain=.5 release=.4`}),axis:I({form:`sync=n (a style by name)`,name:`axis`,cell:`${et}, within the axis (#576); \`lo..hi\` alone is the style's area there, its centre the value (decision 132)`,moves:!0,example:`&mine map=style sync=free(.3, 0..1) harm=.45 bite=.55 mood=.5`}),end:I({form:`lo..hi * &k (a moving range’s ends) · c ± r`,name:`end`,cell:$e(`a range’s end is a number or a slider; its cells move what lies between (decision 079)`),example:`&lead s=saw loop=C4 lpf=free(400, 200..800)..free(2400, 1200..4800) * &lfo`}),share:I({form:`swing=8n:n (a swing’s share)`,name:`share`,cell:`${et}, one level alone, read at each bar line and held through the bar (decision 081)`,moves:!0,example:`&bar meter("4/4") step=90bpm swing=8n:free(.6, .5...75)`}),depth:I({form:`bend=4n:&t:d (a bend’s depth)`,name:`depth`,cell:`${et}, read at each line of its table’s span, held through it (decision 081)`,moves:!0,example:`&bar meter("*.-.+.-.") step=90bpm bend=4n:&(27 23 26 24):free(1, -1..2)`}),legatoShare:I({form:`legato=8n:n (a legato’s share by level)`,name:`share`,cell:$e(`a meter’s legato by level is its lines’ default; a line moves its own, legato=&artic`),example:`&bar meter("4/4") step=90bpm legato=8n:free(.5, .25..1)`}),gain:I({form:`[&x * n] (a gain in a mix)`,name:`gain`,key:`gain`,cell:"`&k`; a range moved by cells is a cell of its own, `&g [&k * .6 + .2]`, then `[&x * &g]` (decision 079)",moves:!0,example:`&out [&strings * free(.4, 0..1)]`}),hit:I({form:`&x:0:n (a hit’s gain)`,name:`hit`,min:0,cell:"no: a hit’s gain is a number; a moving one is `velocity=&accent`, or a gate’s `level=`",example:`&beat step=8 &bd &hh:0:free(.4, 0..1)`}),weight:I({form:`style=[&a * n, …] (a weight)`,name:`weight`,min:0,cell:"no: a weight is a number; a crossfade is `style=&a..&b * &curve`",example:`&s style=[&funk * free(.8, 0..1), &bossa * .2]`}),tonic:I({form:`scale(name, n) (a tonic)`,name:`tonic`,key:`tonic`,whole:!0,rounds:!0,cell:"`&k` (a note); a tonic is a pitch class, never a range",moves:!0,example:`&key scale(dorian, free(2, 0..11))`}),rate:I({form:`step=n · loop=n (a rate)`,name:`step`,key:`step`,units:!0,cell:"a clock (`step=&bar`): another meaning; `lo..hi * &k`, a meter’s rate read at each 64n of its bar (decision 130), a line’s own read at each of its steps, a body’s tuning read as it rings (`loop=434..446hz * &k`, #1145)",moves:!0,example:`&bar meter("4/4") step=free(90bpm, 60..240)`}),by:I({form:`step=&bar*n · step=&bar/n`,name:`by`,min:0,cell:F,fills:{placeholder:1,read:`a rate’s factor`},example:`&fast step=&bar*free(2, 1..4) 0 2`}),shift:I({form:`shift=n`,name:`shift`,key:`shift`,whole:!0,rounds:!0,cell:F,fills:{placeholder:0,read:`shift=`},example:`&key step=cycle(&theme) shift=free(0, 0..11)`}),stride:I({form:`stride=n`,name:`stride`,key:`stride`,whole:!0,rounds:!0,cell:F,fills:{placeholder:0,read:`stride=`},example:`&key step=cycle(&theme) stride=free(0, 0..7)`}),restart:I({form:`%n`,name:`restart`,whole:!0,min:0,max:Pe,cell:`${F}; a stepped line, where it strikes (decision 121: step=16n%&chords)`,fills:{placeholder:1,read:`%`},example:`&key step=cycle(&theme)%free(12, 1..24) stride=2`}),helix:I({form:`helix=span`,name:`helix`,cell:Ze,example:`&seq over=&key helix=free(1, -7..7) step=8n%4m 0 2 4 2 4 6 4 2`}),laps:I({form:`laps=n`,name:`laps`,whole:!0,min:1,cell:F,fills:{placeholder:1,read:`laps=`},example:`&bar meter("4/4") step=84bpm laps=free(30, 1..60)`}),chance:I({form:`chance=p`,name:`chance`,key:`chance`,min:0,max:1,cell:Qe(`at each step`),plays:`at each step`,fills:{placeholder:0,read:`chance=`},example:`&ghost chance=free(.7, 0..1) step=4 0? 0?`}),seed:I({form:`seed=n`,name:`seed`,whole:!0,cell:F,fills:{placeholder:0,read:`seed=`},example:`&ghost seed=free(7, 0..99) step=4 0? 0? 0? 0?`}),size:I({form:`size=x`,name:`size`,min:.25,max:4,cell:F,fills:{placeholder:1,read:`size=`},example:`&theme size=free(2, .25..4) step=2 0 2 4`}),interval:I({form:`scan(n …) (an interval)`,name:`interval`,key:`interval`,cell:Ze,example:`&mode scan(2 2 free(1, 1..2) 2 2 2 1)`}),intervals:I({form:`scan(n!k …) (an interval’s repeat)`,name:`repeat`,whole:!0,min:1,cell:Ze,example:`&map scan(1!free(4, 1..8) 2)`}),geo:I({form:`geo(r, n, k …)`,name:`geo`,cell:Ze,example:`&series scan(geo(free(5, 2..8), 25, 0 10 5))`}),args:I({form:`euclid(k, n, r) · sin(n) …`,name:`arg`,whole:!0,cell:"`&k`, a cell that is one number, filled as the piece is built (decisions 093, 101)",example:`&hits euclid(free(3, 0..8), 8) step=8`}),noiseStep:I({form:`brown(n, step) (its step)`,name:`step`,min:0,max:1,cell:"`&s`, a cell that is one number, filled as the piece is built (decisions 101, 109)",example:`&walk step=1m/8 seed=3 brown(64, free(.06, .01..0.3), 0..1)`}),noiseFrom:I({form:`brown(n, step, lo..hi, start) (its start)`,name:`from`,cell:"`&s`, a cell that is one number, filled as the piece is built (decisions 101, 109)",example:`&walk step=1m/8 seed=3 brown(64, .06, 0..1, free(.3, 0..1))`}),evenArg:I({form:`even(k, n, phase) (an argument)`,name:`arg`,whole:!0,cell:"`&k`, a cell that is one number, filled as the piece is built (decision 093); a mode’s name only as even(7, 12)’s phase; a key’s phase may step, read at each bar line",moves:!0,example:`&key scale(even(7, 12, free(3, 0..6)), D)`}),fifths:I({form:`fifths(n)`,name:`fifths`,whole:!0,cell:F,fills:{placeholder:0,read:`fifths(n)`},example:`&circle fifths(free(1, 0..11))`}),meter:I({form:`meter(n, n)`,name:`meter`,key:`choice`,cell:'`&k`, filled as the piece is built (decision 101): a text cell for its signature (`&meter "3/4"`), a cell that is one number for its step',example:`&bar meter(free(2, 0..3, "2/4 3/4 4/4 6/8")) step=90bpm`}),word:I({form:`gaps=n · ramp=n · hold=n · mirror=n · edge=n · off=n · tie=n · lead=n · each=n (a line’s word)`,name:`word`,key:`choice`,whole:!0,min:0,max:1,cell:F,fills:{placeholder:0,read:`a line’s word`},example:`&arp over=&in gaps=free(1, 0..1, "latch gaps") step=16n up(2)`}),snap:I({form:`snap=n`,name:`snap`,key:`choice`,whole:!0,min:0,max:3,cell:Qe(`where each note starts, a rest there off`),plays:`where each note starts, a rest there off`,fills:{placeholder:0,read:`snap=`},example:`&locked over=&key snap=free(0, 0..3, "nearest down up off") [&in * &lead]`}),figure:I({form:`figure(kind, n) (its kind)`,name:`figure`,key:`choice`,whole:!0,min:0,max:4,cell:"`&k`, a cell that is one number, filled as the piece is built (decisions 101, 150)",example:`&arp over=&in step=16n figure(free(0, 0..4, "up down updown played pick"), 2)`}),grid:I({form:`map=edo(n) · map=ed(n, r) · map=midi(c, p)`,name:`grid`,whole:!0,min:1,cell:F,fills:{placeholder:12,read:`a grid’s size`},example:`&edo map=edo(free(19, 5..31))`}),ratio:I({form:`map=ed(r)`,name:`ratio`,cell:F,fills:{placeholder:2,read:`a grid’s ratio`},example:`&bp map=ed(13, free(3, 1.5..4))`}),step:I({form:`0 2 4 (a step of a braid)`,name:`value`,cell:"a cell plays there (`&k`, spliced)",moves:!0,example:`&tune step=2 0 free(2, 0..7) 4`}),modifier:I({form:`x!n · x@n · x*n · x/n`,name:`count`,whole:!0,min:1,max:4096,cell:Qe(`at the step, as x*&k alone`),plays:`at the step, as x*&k alone`,fills:{placeholder:1,read:`a count`},example:`&beat step=4 0!free(4, 1..8) 2`}),drop:I({form:`x?p`,name:`drop`,min:0,max:1,cell:Qe(`at the step`),plays:`at the step`,fills:{placeholder:0,read:`x?p`},example:`&hats step=4 0 0?free(.3, 0..1)`}),euclidOn:I({form:`x(k, n, r)`,name:`euclid`,whole:!0,cell:F,fills:{placeholder:1,read:`x(k, n, r)`},example:`&groove step=1 0(free(3, 0..8),8)`}),pick:I({form:`&x[i] · &x[a:b:s] · &x[$i]`,name:`pick`,whole:!0,cell:F,fills:{placeholder:0,read:`a pick`},example:`&tune step=2 &motif[free(0, 0..3)]`}),turn:I({form:`&x[<<n] · &x[>>n]`,name:`turn`,whole:!0,min:0,cell:F,fills:{placeholder:0,read:`a turn`},example:`&canon step=2 &theme[>>free(4, 0..7)]`}),move:I({form:`&x^n · &x^$n · degree(&x, n)`,name:`move`,whole:!0,cell:F,fills:{placeholder:0,read:`a move`},example:`&tune step=2 &motif &motif^free(1, -7..7)`}),voicing:I({form:`invert(&x, n) · drop(&x, k) · spread(&x, n)`,name:`voicing`,whole:!0,cell:F,fills:{placeholder:0,read:`a voicing`},example:`&chord step=1 invert(&shape, free(1, -3..3))`}),hitNumber:I({form:`&x:n (a hit’s number)`,name:`hit`,fixed:`a pitched hit is not yet: it is 0`,cell:Ze,example:`&beat step=8 &bd:0`})};[`Locrian`,`Phrygian`,`Aeolian`,`Dorian`,`Mixolydian`,`Ionian`,`Lydian`].map((e,t)=>({name:e,intervals:it(7,12,t)}));let R=(e,t,n)=>st(it(e,t,n),t),tt={major:{steps:R(7,12,5),name:`Ionian`},minor:{steps:R(7,12,2),name:`Aeolian`},ionian:{steps:R(7,12,5),name:`Ionian`},dorian:{steps:R(7,12,3),name:`Dorian`},phrygian:{steps:R(7,12,1),name:`Phrygian`},lydian:{steps:R(7,12,6),name:`Lydian`},mixolydian:{steps:R(7,12,4),name:`Mixolydian`},aeolian:{steps:R(7,12,2),name:`Aeolian`},locrian:{steps:R(7,12,0),name:`Locrian`},harmonic:{steps:[2,1,2,2,1,3,1],name:`Harmonic minor`},melodic:{steps:[2,1,2,2,2,2,1],name:`Melodic minor`},pentatonic:{steps:R(5,12,0),name:`Pentatonic`},minorpentatonic:{steps:R(5,12,3),name:`Minor pentatonic`},blues:{steps:[3,2,1,1,3,2],name:`Blues`},wholetone:{steps:R(6,12,0),name:`Whole tone`}},nt={locrian:0,phrygian:1,aeolian:2,minor:2,dorian:3,mixolydian:4,ionian:5,major:5,lydian:6},rt=e=>st(it(7,12,e),12);function it(e,t,n=0,r){let i=r=>Math.floor((r*t+n)/e);return r===void 0?Array.from({length:e},(e,t)=>i(t)):[i(r)]}let at={"4/4":[0,3.24,6,9.12],"3/4":[0,3.36,7.8]};function ot(e,t){return[...at[`${e}/${t}`]??Array.from({length:e},(t,n)=>n*12/e)]}function st(e,t){return e.map((n,r)=>+((r+1<e.length?e[r+1]:e[0]+t)-n).toFixed(6))}function ct(e){let t=[],n=0;for(let r of e)t.push(+n.toFixed(6)),n+=r;return{positions:t,lap:+n.toFixed(6)}}function lt(e){let t=/^([A-G])(#|b)?(-?[0-9]+)?$/.exec(e);return t?{C:0,D:2,E:4,F:5,G:7,A:9,B:11}[t[1]]+(t[2]===`#`?1:t[2]===`b`?-1:0)+12*((t[3]===void 0?4:parseInt(t[3],10))-4):null}let ut=[[`1P 2M 3M 5P 6M`,`major pentatonic`,`pentatonic`],[`1P 2M 3M 4P 5P 6M 7M`,`major`,`ionian`],[`1P 2M 3m 4P 5P 6m 7m`,`minor`,`aeolian`],[`1P 2M 3m 3M 5P 6M`,`major blues`],[`1P 3m 4P 5d 5P 7m`,`minor blues`,`blues`],[`1P 2M 3m 4P 5P 6M 7M`,`melodic minor`],[`1P 2M 3m 4P 5P 6m 7M`,`harmonic minor`],[`1P 2M 3M 4P 5P 6M 7m 7M`,`bebop`],[`1P 2M 3m 4P 5d 6m 6M 7M`,`diminished`,`whole-half diminished`],[`1P 2M 3m 4P 5P 6M 7m`,`dorian`],[`1P 2M 3M 4A 5P 6M 7M`,`lydian`],[`1P 2M 3M 4P 5P 6M 7m`,`mixolydian`,`dominant`],[`1P 2m 3m 4P 5P 6m 7m`,`phrygian`],[`1P 2m 3m 4P 5d 6m 7m`,`locrian`],[`1P 3M 4P 5P 7M`,`ionian pentatonic`],[`1P 3M 4P 5P 7m`,`mixolydian pentatonic`,`indian`],[`1P 2M 4P 5P 6M`,`ritusen`],[`1P 2M 4P 5P 7m`,`egyptian`],[`1P 3M 4P 5d 7m`,`neapolitan major pentatonic`],[`1P 3m 4P 5P 6m`,`vietnamese 1`],[`1P 2m 3m 5P 6m`,`pelog`],[`1P 2m 4P 5P 6m`,`kumoijoshi`],[`1P 2M 3m 5P 6m`,`hirajoshi`],[`1P 2m 4P 5d 7m`,`iwato`],[`1P 2m 4P 5P 7m`,`in-sen`],[`1P 3M 4A 5P 7M`,`lydian pentatonic`,`chinese`],[`1P 3m 4P 6m 7m`,`malkos raga`],[`1P 3m 4P 5d 7m`,`locrian pentatonic`,`minor seven flat five pentatonic`],[`1P 3m 4P 5P 7m`,`minor pentatonic`,`vietnamese 2`],[`1P 3m 4P 5P 6M`,`minor six pentatonic`],[`1P 2M 3m 5P 6M`,`flat three pentatonic`,`kumoi`],[`1P 2M 3M 5P 6m`,`flat six pentatonic`],[`1P 2m 3M 5P 6M`,`scriabin`],[`1P 3M 5d 6m 7m`,`whole tone pentatonic`],[`1P 3M 4A 5A 7M`,`lydian #5p pentatonic`],[`1P 3M 4A 5P 7m`,`lydian dominant pentatonic`],[`1P 3m 4P 5P 7M`,`minor #7m pentatonic`],[`1P 3m 4d 5d 7m`,`super locrian pentatonic`],[`1P 2M 3m 4P 5P 7M`,`minor hexatonic`],[`1P 2A 3M 5P 5A 7M`,`augmented`],[`1P 2M 4P 5P 6M 7m`,`piongio`],[`1P 2m 3M 4A 6M 7m`,`prometheus neapolitan`],[`1P 2M 3M 4A 6M 7m`,`prometheus`],[`1P 2m 3M 5d 6m 7m`,`mystery #1`],[`1P 2m 3M 4P 5A 6M`,`six tone symmetric`],[`1P 2M 3M 4A 5A 6A`,`whole tone`,`messiaen's mode #1`],[`1P 2m 4P 4A 5P 7M`,`messiaen's mode #5`],[`1P 2M 3M 4P 5d 6m 7m`,`locrian major`,`arabian`],[`1P 2m 3M 4A 5P 6m 7M`,`double harmonic lydian`],[`1P 2m 2A 3M 4A 6m 7m`,`altered`,`super locrian`,`diminished whole tone`,`pomeroy`],[`1P 2M 3m 4P 5d 6m 7m`,`locrian #2`,`half-diminished`,`aeolian b5`],[`1P 2M 3M 4P 5P 6m 7m`,`mixolydian b6`,`melodic minor fifth mode`,`hindu`],[`1P 2M 3M 4A 5P 6M 7m`,`lydian dominant`,`lydian b7`,`overtone`],[`1P 2M 3M 4A 5A 6M 7M`,`lydian augmented`],[`1P 2m 3m 4P 5P 6M 7m`,`dorian b2`,`phrygian #6`,`melodic minor second mode`],[`1P 2m 3m 4d 5d 6m 7d`,`ultralocrian`,`superlocrian bb7`,`superlocrian diminished`],[`1P 2m 3m 4P 5d 6M 7m`,`locrian 6`,`locrian natural 6`,`locrian sharp 6`],[`1P 2A 3M 4P 5P 5A 7M`,`augmented heptatonic`],[`1P 2M 3m 4A 5P 6M 7m`,`dorian #4`,`ukrainian dorian`,`romanian minor`,`altered dorian`],[`1P 2M 3m 4A 5P 6M 7M`,`lydian diminished`],[`1P 2M 3M 4A 5A 7m 7M`,`leading whole tone`],[`1P 2M 3M 4A 5P 6m 7m`,`lydian minor`],[`1P 2m 3M 4P 5P 6m 7m`,`phrygian dominant`,`spanish`,`phrygian major`],[`1P 2m 3m 4P 5P 6m 7M`,`balinese`],[`1P 2m 3m 4P 5P 6M 7M`,`neapolitan major`],[`1P 2M 3M 4P 5P 6m 7M`,`harmonic major`],[`1P 2m 3M 4P 5P 6m 7M`,`double harmonic major`,`gypsy`],[`1P 2M 3m 4A 5P 6m 7M`,`hungarian minor`],[`1P 2A 3M 4A 5P 6M 7m`,`hungarian major`],[`1P 2m 3M 4P 5d 6M 7m`,`oriental`],[`1P 2m 3m 3M 4A 5P 7m`,`flamenco`],[`1P 2m 3m 4A 5P 6m 7M`,`todi raga`],[`1P 2m 3M 4P 5d 6m 7M`,`persian`],[`1P 2m 3M 5d 6m 7m 7M`,`enigmatic`],[`1P 2M 3M 4P 5A 6M 7M`,`major augmented`,`major #5`,`ionian augmented`,`ionian #5`],[`1P 2A 3M 4A 5P 6M 7M`,`lydian #9`],[`1P 2m 2M 4P 4A 5P 6m 7M`,`messiaen's mode #4`],[`1P 2m 3M 4P 4A 5P 6m 7M`,`purvi raga`],[`1P 2m 3m 3M 4P 5P 6m 7m`,`spanish heptatonic`],[`1P 2M 3m 3M 4P 5P 6M 7m`,`bebop minor`],[`1P 2M 3M 4P 5P 5A 6M 7M`,`bebop major`],[`1P 2m 3m 4P 5d 5P 6m 7m`,`bebop locrian`],[`1P 2M 3m 4P 5P 6m 7m 7M`,`minor bebop`],[`1P 2M 3M 4P 5d 5P 6M 7M`,`ichikosucho`],[`1P 2M 3m 4P 5P 6m 6M 7M`,`minor six diminished`],[`1P 2m 3m 3M 4A 5P 6M 7m`,`half-whole diminished`,`dominant diminished`,`messiaen's mode #2`],[`1P 3m 3M 4P 5P 6M 7m 7M`,`kafi raga`],[`1P 2M 3M 4P 4A 5A 6A 7M`,`messiaen's mode #6`],[`1P 2M 3m 3M 4P 5d 5P 6M 7m`,`composite blues`],[`1P 2M 3m 3M 4A 5P 6m 7m 7M`,`messiaen's mode #3`],[`1P 2m 2M 3m 4P 4A 5P 6m 6M 7M`,`messiaen's mode #7`],[`1P 2m 2M 3m 3M 4P 5d 5P 6m 6M 7m 7M`,`chromatic`]];function dt(e){let t=/^([1-7])([PMmAd])$/.exec(e);if(!t)throw Error(`not an interval: ${e}`);let n=Number(t[1]);return[0,2,4,5,7,9,11][n-1]+{P:0,M:0,m:-1,A:1,d:n===1||n===4||n===5?-1:-2}[t[2]]}let ft=Object.fromEntries(ut.flatMap(([e,...t])=>{let n=e.split(` `).map(dt),r=n.map((e,t)=>(n[t+1]??12)-e);return t.map(e=>[e,r])}));function pt(e,t){let n=mt(e,t);return e.atBoundary()||e.fail(`Unexpected '${e.peek()}'`),n}function mt(e,t){e.i++;let n=[];for(;e.skipSpace(),e.peek()!==`)`;){let t=e.i;if(e.text.startsWith(`geo(`,e.i)){e.i+=4,e.skipSpace();let r=e.num(`a ratio, like geo(5, 25, 0 10 5)`,L.geo,`ratio`).value;e.skipSpace(),e.expect(`,`,`',' then the steps per ratio: geo(${r}, 25, 0 10 5)`),e.skipSpace();let i=e.int(`the steps per ratio`,{...L.geo,whole:!0,min:1},`steps`);e.skipSpace(),e.expect(`,`,`',' then the exponents: geo(${r}, ${i}, 0 10 5)`);let a=[];for(;e.skipSpace(),e.peek()!==`)`;)a.push(e.num(`an exponent`,L.geo,`exponent`).value);e.i++,(!(r>0)||i<1||a.length===0)&&e.fail(`geo(r, n, k …): r above 0, n ≥ 1, at least one k`,t,e.i-t);for(let e of a)n.push(+(r**+(e/i)).toFixed(9));continue}let r=e.free(L.interval);if(r!==null)r.lo>0||e.fail(`A scan interval stays positive: give free(…) a range above 0`,t,e.i-t),n.push(r.value);else{let r=e.match(/[0-9]+(?:\.[0-9]+)?|\.[0-9]+/y);r!==null&&parseFloat(r)>0||e.fail(`scan(…) takes positive intervals, like scan(2 2 1 2 2 2 1)`,t);let i=1;if(e.peek()===`!`){e.i++;let n=e.freeNumber(L.intervals),r=n===null?e.match(/[0-9]+/y):String(n);r!==null&&parseInt(r,10)>=1||e.fail(`x!n repeats an interval n times: scan(1!4 2)`,t,e.i-t),i=parseInt(r,10)}for(let e=0;e<i;e++)n.push(parseFloat(r))}e.skipSpace(),e.peek()===`,`&&e.i++}return e.expect(`)`,`')' to close scan(…)`),n.length===0&&e.fail(`scan(…) needs at least one interval`,t,e.i-t),{kind:`scan`,steps:n,span:e.span(t)}}function ht(e,t){if(e<=0)return Array(t).fill(!1);let n=Array.from({length:e},()=>[!0]),r=Array.from({length:t-e},()=>[!1]);for(;r.length>1;){let e=Math.min(n.length,r.length),t=Array.from({length:e},(e,t)=>[...n[t],...r[t]]),i=n.length>e?n.slice(e):r.slice(e);n=t,r=i}return[...n,...r].flat()}function gt(e,t){e.i++,e.skipSpace();let n;if(e.peek()===`f`)n=Xe(e,`text`,!1).text??``;else{let t=e.match(/"[^"]*"/y);t===null&&e.fail(`spell(text, &table, "names"): the text first — "867 5309" or free("867 5309")`),n=t.slice(1,-1)}e.skipSpace(),e.expect(`,`,`',' then the table, like spell("867", &keys, "1 2 3 …")`),e.skipSpace();let r=e.cellRef(`the table its characters pick from, like &keys`,`in spell(…)`);e.skipSpace(),e.expect(`,`,`',' then the names of the table's entries, in quotes`),e.skipSpace();let i=e.match(/"[^"]*"/y);i===null&&e.fail(`the names of the table’s entries, in quotes: "1 2 3 A 4 5 6 B …"`);let a=i.slice(1,-1).trim().split(/\s+/).filter(Boolean);e.skipSpace(),e.expect(`)`,`')' to close spell(…)`);let o=e.span(t);e.atBoundary()||e.fail(`Unexpected '${e.peek()}'`);let s={atom:{kind:`rest`},repeat:1,subdivide:1,elongate:1,span:o},c=[...n].flatMap(e=>{let t=a.indexOf(e);return t<0?[s,s]:[{atom:{kind:`ref`,name:r.name,pick:{kind:`at`,i:t,abs:!0},shift:0},repeat:1,subdivide:1,elongate:1,span:o},s]});return c.length||c.push(s),{kind:`list`,tokens:c,span:o}}let _t=[2,3,4,6];function vt(e){let t=/^([1-9][0-9]*(?:\+[1-9][0-9]*)+)(?:\/(2|4|8|16|32))?$/.exec(e);if(t){let e=t[1].split(`+`).map(Number);return e.every(e=>_t.includes(e))?{pulses:e.reduce((e,t)=>e+t,0),unit:Number(t[2]??8),groups:e}:null}let n=/^([1-9][0-9]*)\/(2|4|8|16|32)$/.exec(e);if(!n)return null;let[r,i]=[Number(n[1]),Number(n[2])];if(r<2||r>32)return null;if(i>=8){let e=it(Math.ceil(r/3),r,Math.ceil(r/3)-1);return{pulses:r,unit:i,groups:e.map((t,n)=>(e[n+1]??r)-t)}}return{pulses:r,unit:i,groups:r%3==0&&r>=6?Array(r/3).fill(3):Array(r).fill(1)}}function yt(e){let t=vt(e);return{pulses:t?.pulses??0,unit:t?.unit??4,beats:t?.groups??[]}}function bt(e){let t=Array(e).fill(1/0),n=(e,r,i)=>{if(t[e]=Math.min(t[e],i),r-e<=3){for(let n=e+1;n<r;n++)t[n]=Math.min(t[n],i+1);return}let a=e+it(2,r-e,1)[1];n(e,a,i+1),n(a,r,i+1)};return n(0,e,0),t}function xt(e,t){let n=e.unit>=8?1:8/e.unit,r=e.groups.map(e=>e*n),i=bt(r.length),a=Math.max(0,...i),o=r.some(e=>e>=4)?a+1:null,s=(o??a)+1,c=s+1,l=/* @__PURE__ */ new Map;r.reduce((e,t,n)=>{if(l.set(e,i[n]),o!==null&&t>=4)for(let n=2;n<t;n+=2)l.set(e+n,o);return e+t},0);let u=e.unit>=8?t:t*e.unit/8,d=e.pulses*t;return{tiers:Array.from({length:d},(n,r)=>{let i=r/u,a=e=>Math.abs(e-Math.round(e))<1e-9;return a(i)?l.get(Math.round(i))??s:a(2*i)?c:e.unit<=4&&t===3?s:c}),eighth:s,step:c}}let St=(e,t,n)=>e===0?0:e===n?4:e===t?3:Math.min(e,2),Ct=e=>({"*":0,"+":1,"-":2,":":2,";":2,".":3,",":4})[e]??0,wt=/^[*+\-:;.,]+$/;function Tt(e,t){if(wt.test(e))return[...e].map(Ct);let n=vt(e);if(!n)return[];let{tiers:r,eighth:i,step:a}=xt(n,t);return r.map(e=>St(e,i,a))}function Et(e,t){e.i++,e.skipSpace();let n=t=>{if(e.peek()===`"`)return e.match(/"[^"]*"/y).slice(1,-1);let n=e.free(L.meter);if(n!==null)return n.key===`text`||n.text!==void 0?n.text??``:n.labels?n.labels[Math.round((n.value-n.lo)/((n.hi-n.lo)/Math.max(1,n.labels.length-1)||1))]??``:String(n.value);let r=e.match(/[1-9][0-9]*(?:n\.?|t)(?![0-9A-Za-z])|[0-9]+/y);return r===null&&e.fail(`${t}: in quotes ("4/4"), a number, a note value (16n), a cell (&meter) or free(…)`),r},r=n(`the time signature`);e.skipSpace();let i=null;if(e.peek()===`,`){e.i++,e.skipSpace();let t=e.i;i={text:n(`the step: steps a pulse, or its note value`),at:t},e.skipSpace()}e.expect(`)`,`')' to close meter(…)`);let a=e.span(t);e.atBoundary()||e.fail(`Unexpected '${e.peek()}'`);let o=kt(r,i?.text??null,a);return typeof o==`string`?(i&&o.startsWith(`meter("${r}", ${i.text})`)&&e.fail(o,i.at,i.text.length),e.fail(o,t,a.len)):o}function Dt(e){let{tiers:t}=xt(e,1),n=/* @__PURE__ */ new Map;for(let r of[...new Set(t)].sort((e,t)=>e-t)){let i=t.flatMap((e,t)=>e<=r?[t]:[]);n.has(i.length)||n.set(i.length,i.map((t,n)=>(i[n+1]??e.pulses)-t))}return n}let Ot=/^(.*\S)\s+in\s+([0-9]+)$/;function kt(e,t,n){let r=Ot.exec(e),i=r?r[1]:e,a=wt.test(i);if(r&&a)return`meter("${e}"): levels say their beats by their marks (+ - : ;), so they are counted as written; "in ${r[2]}" goes on a signature or sizes ("3/4 in 1")`;let o=a?null:vt(i),s=1,c=null;if(t!==null){let e=Be(t);if(e!==null){if(o){let n=1/o.unit/e;if(!(Math.abs(n-Math.round(n))<1e-9&&Math.round(n)>=1&&Math.round(n)<=8))return`meter("${i}", ${t}): the step divides the pulse, ${Ve(1/o.unit)??`a 1/${o.unit}`}, into 1 to 8 steps`;s=Math.round(n)}else c=e}else s=Math.max(1,Math.min(8,parseInt(t,10)||1))}let l=Tt(i,s);if(!l.length)return`meter("${i}"): a time signature (x/2 x/4 x/8 x/16: 4/4, 6/8, 7/8, 2/2), groups as sizes ("2+2+3" of eighths, "2+2+3/4" of quarters; each 2, 3, 4 or 6), or levels like "*.-.+.-." (* the bar, + - : ; beats, the higher the stronger, . the eighth, , finer)`;let u=l.map(e=>({atom:{kind:`note`,value:e,alter:0},repeat:1,subdivide:1,elongate:1,span:n})),d=()=>{let e=[...i].flatMap((e,t)=>t===0||e!==`.`&&e!==`,`?[t]:[]);return e.map((t,n)=>(e[n+1]??i.length)-t)},f=o?yt(i):c===null?void 0:{pulses:i.length,unit:1/c,beats:d()};if(r&&o&&f){let t=Number(r[2]),n=Dt(o),a=n.get(t);if(!a)return`meter("${e}"): ${i} is counted in ${[...n.keys()].join(`, `)} (a tier of its tree: the bar, its beats, the levels between), not ${t}`;f={...f,beats:a}}let p=f?f.beats.length:d().length;return{kind:`list`,tokens:u,span:n,perBeat:l.length/Math.max(1,p),...f?{signature:f}:{}}}function At(e,t,n){e.i++;let r=[];for(;e.skipSpace(),r.push(e.int(`a number in ${t}(…)`,L.args,t)),e.skipSpace(),e.peek()===`,`;)e.i++;e.expect(`)`,`')' to close ${t}(…)`);let i=e.span(n);return e.atBoundary()||e.fail(`Unexpected '${e.peek()}'`),{args:r,span:i}}function jt(e,t){let{args:n,span:r}=At(e,`euclid`,t),[i,a,o=0]=n;(n.length<2||n.length>3||!(a>=1)||!(i>=0&&i<=a))&&e.fail(`euclid(k, n): k hits spread evenly over n steps (0 ≤ k ≤ n), euclid(k, n, shift) turned`,t,r.len);let s=ht(i,a);return{kind:`list`,tokens:Array.from({length:a},(e,t)=>{let n=((t-o)%a+a)%a;return{atom:s[n]?{kind:`note`,value:0,alter:0}:{kind:`rest`},repeat:1,subdivide:1,elongate:1,span:r}}),span:r}}let Mt=e=>(t,n)=>{let r=1,i;if(t.text[t.i+1]===`)`)t.i+=2,i=t.span(n);else{let a=At(t,e,n);a.args.length===1&&a.args[0]>=1&&a.args[0]<=8||t.fail(`${e}(n): n laps of the chord in force, 1 to 8`,n,a.span.len),r=a.args[0],i=a.span}return{kind:`list`,tokens:[{atom:{kind:`note`,value:0,alter:0},repeat:1,subdivide:1,elongate:1,span:i}],span:i,figure:{kind:e,laps:r}}},z=[`up`,`down`,`updown`,`played`,`pick`],Nt=(e,t)=>{e.i++,e.skipSpace();let n=e.match(/[a-z]+(?![A-Za-z0-9_(])/y),r;if(n!==null)z.includes(n)||e.fail(`figure(${n}, …): a figure is ${z.join(`, `)}, or its number among them, 0 to ${z.length-1}`,t,e.i-t),r=n;else{let n=e.frees.length,i=e.int(`a figure (${z.join(`, `)}) or its number, 0 to ${z.length-1}`,L.figure);i>=0&&i<z.length||e.fail(`figure(${i}, …): a figure's number is 0 to ${z.length-1}: ${z.map((e,t)=>`${t} ${e}`).join(`, `)}`,t,e.i-t);let a=e.frees.length>n?e.frees[e.frees.length-1]:void 0,o=a?.labels;if(a&&o){let n=o.length>1?(a.hi-a.lo)/(o.length-1):0,r=o.map((e,t)=>z[a.lo+t*n]);o.some((e,t)=>e!==r[t])&&e.fail(`figure(free(…, "${o.join(` `)}")): the names are the figures its numbers play, in order — "${r.join(` `)}"`,t,e.i-t)}r=z[i]}e.skipSpace();let i=1;e.peek()===`,`&&(e.i++,e.skipSpace(),i=e.int(`n laps of the chord in force, 1 to 8`,L.args,`laps`),i>=1&&i<=8||e.fail(`figure(${r}, n): n laps of the chord in force, 1 to 8`,t,e.i-t),e.skipSpace()),e.expect(`)`,`')' to close figure(…)`);let a=e.span(t);return e.atBoundary()||e.fail(`Unexpected '${e.peek()}'`),{kind:`list`,tokens:[{atom:{kind:`note`,value:0,alter:0},repeat:1,subdivide:1,elongate:1,span:a}],span:a,figure:{kind:r,laps:i}}},Pt=P(`generator`,`figure(kind, n)`,`A figure over the chord in force whose kind is an argument (#1219): figure(updown, 2) is updown(2), and a number chooses among ${z.map((e,t)=>`${t} ${e}`).join(`, `)}, so one control picks the figure: free(0, 0..4, "up down updown played pick"), its names the figures', in order. Its laps may be free too. Read as the piece is built: a choice moved compiles it again. It needs over=.`,[`&arp over=&chords step=16n figure(updown, 2)`,`&arp over=&chords step=16n figure(free(0, 0..4, "up down updown played pick"), free(2, 1..4))`],`time.md`),Ft=P(`generator`,`up(n) · down(n) · updown(n) · played(n) · pick(n)`,`A figure over the chord in force (decision 120): n laps (1 where left out, at most 8) of however many tones the chord has, counted from where it was struck, so a new chord starts it again. up low to high, down high to low, updown there and back without repeating its ends, played as the chord is written (the import's &held writes it in the order struck), pick one of them drawn from the line's seed= at each step. It needs over=, and reads it as a chord in force.`,[`&arp over=&chords step=16n up(2)`,`&arp over=&held step=8t updown(1)`,`&arp over=&chords step=16n seed=7 pick(2)`],`time.md`),It=RegExp(`(?:${Object.keys(nt).join(`|`)})(?![A-Za-z0-9_])`,`y`);function Lt(e,t){let n=Bt(e,t);return e.atBoundary()||e.fail(`Unexpected '${e.peek()}'`),n}function Rt(e,t,n){return Number.isInteger(e)&&Number.isInteger(t)&&e>=1&&t>=e?Number.isInteger(n)&&n>=0&&n<e?null:`even(${e}, ${t}, phase): the phase is a mode, 0 to ${e-1}, each one place moved`:`even(k, n): k places spread as evenly as they go over n (1 ≤ k ≤ n), even(k, n, phase) its mode`}let zt=(e,t,n)=>st(it(e,t,n),t);function Bt(e,t){e.i++;let n=[],r=[];for(;;){if(e.skipSpace(),e.peek()===`&`){let t=e.i,r=e.cellRef(`a cell that is one number, like even(7, 12, &mode)`,`in even(…)`);(r.pick||r.shift)&&e.fail(`even(…) reads a whole cell, one number: even(7, 12, &mode)`,t,e.i-t),n.push(r)}else{let t=e.i,i=e.match(It);i!==null&&r.push({at:t,len:e.i-t,index:n.length}),n.push(i===null?e.int(`a number in even(…), or a cell that is one (&mode)`,L.evenArg,`even`):nt[i])}if(e.skipSpace(),e.peek()!==`,`)break;e.i++}e.expect(`)`,`')' to close even(…)`);let i=e.span(t),[a,o,s=0]=n;(n.length<2||n.length>3)&&e.fail(Rt(0,0,0),t,i.len);for(let t of r)(t.index!==2||a!==7||o!==12)&&e.fail(t.index===2?`even(…, …, ${e.text.slice(t.at,t.at+t.len)}): a mode's name is a phase of the diatonic, even(7, 12); here write its number (${nt[e.text.slice(t.at,t.at+t.len)]})`:`even(…): a mode's name is a phase, not a size; write a number`,t.at,t.len);let c=e=>typeof e==`number`?e:null,[l,u,d]=[c(a),c(o),c(s)],f=l!==null&&u!==null,p=f?Rt(l,u,d??0):null;if(p&&e.fail(p,t,i.len),f&&d!==null)return{kind:`scan`,steps:zt(l,u,d),span:i};let m={k:a,n:o,phase:s};return{kind:`scan`,steps:f?zt(l,u,0):[1],span:i,even:m}}let Vt={sin:`a sine`,saw:`a saw`,tri:`a triangle`,square:`a square`},Ht=e=>(t,n)=>{let r=`${e}(n) or ${e}(n, lo..hi)`;t.i++,t.skipSpace();let i=t.int(`the steps of ${e}(…)`,L.args,e);t.skipSpace();let a;if(t.peek()===`,`){t.i++,t.skipSpace();let o=/-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)/y,s=t.match(o);s!==null&&t.text.startsWith(`..`,t.i)||t.fail(`${r}: a range after the steps, as in ${e}(${i}, 0..1)`,n,t.i-n),t.i+=2;let c=t.match(o);c===null&&t.fail(`${r}: a range after the steps, as in ${e}(${i}, 0..1)`,n,t.i-n),a=[parseFloat(s),parseFloat(c)],t.skipSpace()}t.expect(`)`,`')' to close ${e}(…)`);let o=t.span(n);return t.atBoundary()||t.fail(`Unexpected '${t.peek()}'`),i<2&&t.fail(`${r}: one cycle of ${Vt[e]} in n steps, n ≥ 2, within a range if one is written`,n,o.len),{kind:`wave`,shape:e,n:i,...a?{range:a}:{},span:o}};function Ut(e,t,n){let r=t=>e===`sin`?Math.sin(2*Math.PI*t):e===`saw`?2*t-1:e===`tri`?t<.5?4*t-1:3-4*t:Math.floor(2*t)%2?1:-1,i=e=>n?n[0]+(n[1]-n[0])*(1+e)/2:e;return Array.from({length:t},(e,n)=>+i(r(n/t)).toFixed(6)+0)}let Wt=Pe,Gt=e=>(t,n)=>{let r=e===`brown`?`n, step`:`n`,i=e===`brown`?`brown(n, step), brown(n, step, lo..hi) or brown(n, step, lo..hi, start)`:`${e}(${r}) or ${e}(${r}, lo..hi)`;t.i++,t.skipSpace();let a=t.int(`the values of ${e}(…)`,L.args,e);t.skipSpace();let o=/-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)/y,s;if(e===`brown`){t.peek()!==`,`&&t.fail(`${i}: a walk's step after its values, a share of its range, as in brown(${a}, .06)`,n,t.i-n),t.i++,t.skipSpace();let e=t.freeNumber(L.noiseStep,`step`),r=e===null?t.match(o):String(e);r===null&&t.fail(`${i}: a walk's step after its values, a share of its range, as in brown(${a}, .06)`,n,t.i-n),s=parseFloat(r),t.skipSpace()}let c;if(t.peek()===`,`){t.i++,t.skipSpace();let l=t.match(o);l!==null&&t.text.startsWith(`..`,t.i)||t.fail(`${i}: a range after the ${r}, as in ${e}(${e===`brown`?`${a}, ${s}`:a}, 0..1)`,n,t.i-n),t.i+=2;let u=t.match(o);u===null&&t.fail(`${i}: a range after the ${r}, as in ${e}(${e===`brown`?`${a}, ${s}`:a}, 0..1)`,n,t.i-n),c=[parseFloat(l),parseFloat(u)],t.skipSpace()}let l;if(e===`brown`&&c&&t.peek()===`,`){t.i++,t.skipSpace();let e=t.freeNumber(L.noiseFrom,`from`),r=e===null?t.match(o):String(e);r===null&&t.fail(`${i}: where the walk starts, in its range, as in brown(${a}, ${s}, 0..1, .3)`,n,t.i-n),l=parseFloat(r),t.skipSpace()}t.expect(`)`,`')' to close ${e}(…)`);let u=t.span(n);return t.atBoundary()||t.fail(`Unexpected '${t.peek()}'`),(a<2||a>Wt)&&t.fail(`${i}: n values, 2 to ${Wt.toLocaleString(`en`)}`,n,u.len),s!==void 0&&!(s>0&&s<=1)&&t.fail(`${i}: a step is a share of the range, more than 0 and at most 1 (brown(${a}, .06))`,n,u.len),l!==void 0&&c&&!(l>=Math.min(...c)&&l<=Math.max(...c))&&t.fail(`${i}: a walk starts inside its range, ${c[0]} to ${c[1]} (brown(${a}, ${s}, ${c[0]}..${c[1]}, ${(c[0]+c[1])/2}))`,n,u.len),{kind:`noise`,color:e,n:a,...s===void 0?{}:{step:s},...c?{range:c}:{},...l===void 0?{}:{from:l},span:u}};function Kt(e,t,n,r=.06,i,a){let o=Me(Ne(`${e}|${n}`)),s;if(e===`white`)s=Array.from({length:t},()=>o());else if(e===`pink`){let e=Math.max(1,Math.ceil(Math.log2(t))),n=Array.from({length:e},()=>o());s=Array.from({length:t},(t,r)=>{for(let t=0;t<e;t++)r>0&&r%2**t==0&&(n[t]=o());return n.reduce((e,t)=>e+t,0)/e})}else{let[e,n]=i??[-1,1],c=[a===void 0||n===e?.5:(a-e)/(n-e)];for(let e=1;e<=t;e++)c.push(c[e-1]+(2*o()-1)*r);let l=c[t]-c[0],u=e=>{let t=(e%2+2)%2;return t<=1?t:2-t};s=Array.from({length:t},(e,n)=>u(c[n]-l*n/t))}let[c,l]=i??[-1,1];return s.map(e=>+(c+(l-c)*e).toFixed(6)+0)}let qt={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function Jt(e,t){e.i++,e.skipSpace();let n,r=0,i=`0`,a=null,o=null,s=null,c=e.match(/"[^"]*"/y);if(c!==null){let a=/^"([A-G](?:#|b)?)([0-9]*)((?::[a-z0-9#'-]+)+)"$/.exec(c);a||e.fail(`scale("tonic:name"): a tonic and a scale's name, as in Strudel — scale("D:minor"), scale("F#:harmonic:minor")`,t,e.i-t),a[2]&&e.fail(`scale("${a[1]}${a[2]}:…"): the octave is the voice's (loop=), not the scale's: scale("${a[1]}${a[3]}")`,t,e.i-t);let o=a[3].slice(1).split(`:`),[s,l]=[o.join(` `),o.join(``)],u=Object.hasOwn(ft,s)?ft[s]:Object.hasOwn(tt,l)?tt[l].steps:void 0;u||e.fail(`scale("…${a[3]}"): a scale by name — ours (${Object.keys(tt).join(` `)}) or tonal's, as Strudel reads them (harmonic:minor, minor:pentatonic, whole:tone, diminished, chromatic, bebop … listed in tables.md)`,t,e.i-t),n=[...u];let d=a[1];r=((qt[d[0]]+(d[1]===`#`?1:d[1]===`b`?-1:0))%12+12)%12,i=String(r),e.skipSpace(),e.expect(`)`,`')' to close scale(…)`)}else{let t=e.i;if(e.text.startsWith(`even(`,e.i)||e.text.startsWith(`scan(`,e.i)){let r=e.text.startsWith(`even(`,e.i);e.i+=4;let i=r?Bt(e,t):mt(e,t);n=[...i.steps],s=i.even??null}else if(e.peek()===`&`)o=e.cellRef(`the cell that holds the mode, like scale(&mode, &tonic)`,`as the mode`),n=rt(nt.major);else{let r=e.match(/[a-z]+/y),i=r?tt[r]:void 0;i||e.fail(`scale(name, tonic): a scale by name — ${Object.keys(tt).join(` `)}, a table (even(7, 12, &mode), scan(…)) or a cell holding a mode (&mode)`,t,Math.max(1,(r??``).length)),n=[...i.steps]}if(e.skipSpace(),e.peek()===`,`){e.i++,e.skipSpace();let t=e.i,n=e.match(/[A-G](?:#|b)?(?![A-Za-z0-9])/y);if(n!==null)r=((qt[n[0]]+(n[1]===`#`?1:n[1]===`b`?-1:0))%12+12)%12,i=String(r);else if(e.peek()===`&`)a=e.cellRef(`the cell that holds the tonic, like scale(dorian, &tonic)`,`as the tonic`),i=`&${a.name}`;else{let n=e.text.startsWith(`free(`,e.i);r=e.int(`the tonic: a note name (D, F#, Bb), a number, a cell (&tonic) or free(…)`,L.tonic),i=n?e.text.slice(t,e.i):String(r),Math.abs(r)>11&&e.warn(`scale(…, ${r}): the tonic is a pitch class, 0 (C) to 11 (B)`,t,e.i-t)}e.skipSpace()}e.expect(`)`,`')' to close scale(…)`)}let l=e.span(t),u=`key:λ${e.line}_${t+e.offset}`;return e.lambdas.push({name:u,span:l,lambda:`shift=${i}`,over:null,shift:r,...a?{tonic:a}:{},off:!1,step:null,map:null,stride:null,bound:null,params:{},paramSpans:{},braid:{kind:`blank`}}),{steps:n,key:{name:u,pick:null,shift:0,span:l},span:l,...o?{mode:o}:{},...s?{even:s}:{}}}function Yt(e,t){e.i++,e.skipSpace();let n=0;if(e.peek()!==`)`){let t=e.i,r=e.noteName();if(n=r===null?e.int(`how many fifths round it starts (fifths(1): on G), or the note it starts on: fifths(G)`,L.fifths):(r%12+12)%12*7%12,r===null&&Math.abs(n)>11){let r=Math.trunc(n/12),i=n%12,a=`C G D A E B F# C# Ab Eb Bb F`.split(` `)[(i+12)%12];e.warn(`fifths(${n}): the circle comes round after 12, and a turn past a lap climbs one, as every shift does: fifths(${i}) ${r>0?`up`:`down`} ${Math.abs(r)} octave${Math.abs(r)===1?``:`s`}${i?` (fifths(${a}) names the note, no octave)`:``}`,t,e.i-t)}e.skipSpace()}e.expect(`)`,`')' to close fifths(…)`);let r=e.span(t);return{braid:{kind:`list`,tokens:Array.from({length:12},(e,t)=>({atom:{kind:`note`,value:t*7%12,alter:0},repeat:1,subdivide:1,elongate:1,span:r})),span:r},shift:n}}let Xt=P(`generator`,`sin(n) · saw(n) · tri(n) · square(n) · sin(n, lo..hi)`,"One cycle of a waveform in n steps, from −1 to 1, as Strudel's bipolar signals (sine2, saw2, tri2, square2) at each step: a sine from 0, a saw rising from −1, a triangle rising from −1 to 1 at the half and falling back, a square −1 then 1. A waveform, or a slow swell. A range after the steps lays the wave within it, `sin(12, 0..1)` (Strudel's `sine.range(0, 1)`): a share a factor reads, as a wave below 0 is cut off at 0.",[`&sine loop=220 sin(12)`,`&ramp loop=220 saw(8)`,`&swell ramp loop=.25 tri(4)`,`&pulse loop=110 square(2)`,`&lfo ramp loop=.5 sin(12, 0..1)`],`braid.md`),Zt=P(`generator`,`white(n) · pink(n) · brown(n, step) · brown(n, step, lo..hi) · brown(n, step, lo..hi, start)`,`n values of a noise, drawn from the cell's seed= (0 where it writes none), from −1 to 1 or laid within a range after the arguments, as a wave is: white(n) each value its own draw; pink(n) the mean of draws held for runs of 1, 2, 4 … values (Voss and McCartney), so slow and fast move alike; brown(n, step) a walk from the middle by uniform steps of ±step, a share of its range, folded back at its ends and bridged so the lap's end meets its start (decision 109); a start after the range, brown(n, step, lo..hi, start), begins it there instead, in the range's units. The control-rate twins of s=white, s=pink, s=brown: a drift, a wander, a radio's walk.`,[`&jitter ramp step=16n seed=1 white(16, 0..1)`,`&drift ramp step=1m seed=2 pink(64, 0..1)`,`&station ramp step=1m seed=3 brown(4096, .06, 0..1)`],`braid.md`),Qt={scan:{parse:pt,syntax:P(`generator`,`scan(i …)`,"Running totals of intervals: a scale or a meter. An interval can repeat (`1!4`), be geometric (`geo(r, n, k …)`: r^(k/n) for each k) or be `free(…)`.",[`&major scan(2 2 1 2 2 2 1)`,`&bar scan(27 23 26 24) step=84bpm`,`&tempo scan(1!4 .5!2)`,`&series scan(geo(5, 25, 0 10 5))`,`&mode scan(2 2 free(1, 1..2) 2 2 2 1)`],`braid.md`)},euclid:{parse:jt,syntax:P(`generator`,`euclid(k, n) · euclid(k, n, shift)`,`k hits spread as evenly as they go over n steps (the Euclidean rhythms), turned right by shift steps, as Strudel's (k, n, r). Each a number or a cell that is one; k and shift may move at the line's lap, a cell stepped each time it comes round (decision 143): &k step=cycle(&hits) 3 5, or drawn, seed=4 brown(16, .2, 1..7), a pattern that mutates.`,[`&tresillo euclid(3, 8)`,`&clave euclid(5, 16, 2)`],`braid.md`)},even:{parse:Lt,syntax:P(`generator`,`even(k, n) · even(k, n, phase)`,"k places spread as evenly as they go over n: a table (the scan of its intervals), its phase its mode, 0 to k − 1, each one place moved; each argument a number or a cell that is one (`even(7, 12, &mode)`, filled as the piece is built: decision 093), a mode's name the phase only of even(7, 12). The one generator under the diatonic (even(7, 12), its phases the seven modes), the pentatonic, the standard bell, the tresillo and a meter's groups (decision 072); euclid(k, n, r) is its places as a rhythm of n steps, turned as Strudel's.",[`&ionian even(7, 12, 5)`,`&pentatonic even(5, 12)`,`&minorPentatonic even(5, 12, 3)`,`&tresillo even(3, 8, 2)`],`tables.md`)},up:{parse:Mt(`up`),syntax:Ft},down:{parse:Mt(`down`),syntax:Ft},updown:{parse:Mt(`updown`),syntax:Ft},played:{parse:Mt(`played`),syntax:Ft},pick:{parse:Mt(`pick`),syntax:Ft},figure:{parse:Nt,syntax:Pt},sin:{parse:Ht(`sin`),syntax:Xt},saw:{parse:Ht(`saw`),syntax:Xt},tri:{parse:Ht(`tri`),syntax:Xt},square:{parse:Ht(`square`),syntax:Xt},white:{parse:Gt(`white`),syntax:Zt},pink:{parse:Gt(`pink`),syntax:Zt},brown:{parse:Gt(`brown`),syntax:Zt},scale:{parse:(e,t)=>e.fail(`scale(…) is read by its cell`,t,5),syntax:P(`generator`,`scale(name) · scale(name, tonic) · scale("tonic:name")`,`A scale by name over the 12, turned to its tonic (a note name, a number, a cell holding one, or free(…); C if left out): the scan of its steps over a key of its own. Its name may be a cell holding a diatonic mode (&mode dorian, its phase from the darkest: locrian 0 … lydian 6), or a table: even(k, n, phase) or scan(…), its arguments numbers or cells that are one (decision 093), so any necklace is a key and the names its sugar (scale(dorian) is scale(even(7, 12, 3))). Its shift= walks its modes; the tonic transposes. The names: ${Object.keys(tt).join(` `)}. Strudel's spelling reads the same: scale("D:minor"), its words after colons (scale("F#:harmonic:minor")), with every scale tonal knows (${Object.keys(ft).length} names: whole:tone, diminished, bebop:major, chromatic …); the octave is the voice's, not the scale's.`,[`&scale scale(minor, D)`,`&blues scale(blues)`,`&scale scale(dorian, free(2, 0..11))`,`&key scale(dorian, &tonic)`,`&key scale(&mode, &tonic)`,`&key scale(even(7, 12, &mode), &tonic)`,`&key scale(even(5, 12, 3), A)`,`&scale scale("F#:harmonic:minor")`],`tables.md`)},fifths:{parse:(e,t)=>e.fail(`fifths(…) is read by its cell`,t,6),syntax:P(`generator`,`fifths() · fifths(n) · fifths(note)`,`The circle of fifths: the twelve pitch classes a fifth apart, C G D A E B F# C# Ab Eb Bb F, as written from C; turned n fifths round, or to start on a note (its shift=: [0] is where it starts, [$0] is C). Drawn round its wheel in its own order.`,[`&circle fifths()`,`&circleG fifths(1)`,`&circleG fifths(G)`],`tables.md`)},meter:{parse:Et,syntax:P(`generator`,`meter("sig") · meter("sig in n") · meter("sig", step) · meter("2+2+3") · meter("2+2+3/4") · meter("levels")`,`A bar as levels, one per step, its numbers its tiers from the ends: 0 the downbeat, 1 a beat, 2 a half's beat (and any tier between), 3 the eighth, 4 finer. A time signature by rule (contracts/meter v2, decision 072): x/8 and x/16 grouped as the canonical even set of ⌈x/3⌉ groups (7/8 is 3+2+2, 8/8 3+3+2), x/4 and x/2 in beats of the denominator, or in threes where x is a multiple of 3 from 6 (6/4). Its step is a number a pulse or a note value (meter("6/8", 16n)). Groups written as sizes, of eighths or of the denominator after a slash (2+2+3, 2+2+3/4), each 2, 3, 4 or 6. Or levels written out (* the bar, + - : ; beats, . the eighth, , finer), with their step's note value. Of four groups or more, each half's start is the stronger: 4/4 is *.-.+.-. (#17). Its bpm counts beats, its groups. Each argument can be free(…).`,[`&bar meter("4/4", 2) step=100bpm`,`&bar meter("6/8") step=60bpm`,`&bar meter("2+2+3") step=90bpm`,`&bar meter("2/2", 2) step=60bpm`,`&bar meter("*.+.+..") step=90bpm`],`time.md`)},spell:{parse:gt,syntax:P(`generator`,`spell("text", &table, "names")`,`A text spelled through a table: each character that is one of the names plays that entry of the table, then a pause; anything else rests as long. The text can be free("…"), a field to type in.`,[`&dial spell("867 5309", &keys, "1 2 3 A 4 5 6 B 7 8 9 C * 0 # D")`,`&dial spell(free("867 5309"), &keys, "1 2 3 A 4 5 6 B 7 8 9 C * 0 # D")`],`braid.md`)}},$t={agogic:(e,t)=>{let{args:n,span:r}=At(e,`agogic`,t),[i,a]=n,o=ot(i,a).map(e=>Math.round(e/12*100));return e.fail(`agogic(…) is gone: write the beats as a scan, scan(${st(o,100).join(` `)})`,t,r.len)}},en=e=>e in Qt||e in $t;function tn(e,t,n){return(Qt[t]?.parse??$t[t])(e,n)}let nn={euclid:{0:`number`,1:`number`,2:`number`},sin:{0:`number`},saw:{0:`number`},tri:{0:`number`},square:{0:`number`},meter:{0:`text`,1:`number`},spell:{0:`text`,2:`text`},white:{0:`number`},pink:{0:`number`},brown:{0:`number`,1:`number`,3:`number`},figure:{0:`number`,1:`number`},up:{0:`number`},down:{0:`number`},updown:{0:`number`},played:{0:`number`},pick:{0:`number`}};function rn(e,t,n){let r=nn[t];if(!r||e.peek()!==`(`)return tn(e,t,n);let i=e.i,a=[],o=0,s=!1,c=i+1,l=-1;for(let t=i+1;t<e.text.length;t++){let n=e.text[t];if(n===`"`)s=!s;else if(s)continue;else if(`([{`.includes(n))o++;else if(`)]}`.includes(n)&&o>0)o--;else if((n===`,`||n===`)`)&&o===0&&(a.push({from:c,to:t}),c=t+1,n===`)`)){l=t;break}}let u=[];if(a.forEach((t,i)=>{let a=r[i],o=e.text.slice(t.from,t.to),s=/^\s*&([A-Za-z_][A-Za-z0-9_]*)\s*$/.exec(o);if(!a||!s)return;let c=t.from+o.indexOf(`&`),l=c+1+s[1].length,d=e.i;e.i=l,u.push({ref:{name:s[1],span:e.place(c)},kind:a,from:c-n,to:l-n}),e.i=d}),l<0||!u.length)return tn(e,t,n);e.i=l+1;let d=e.span(n);return e.atBoundary()||e.fail(`Unexpected '${e.peek()}'`),{kind:`list`,tokens:[],span:d,deferred:{generator:t,call:e.text.slice(n,l+1),at:d,reads:u}}}let B=(e,t,n)=>({help:e,doc:t,value:`syntax`,...n?{on:n}:{}}),V=(e,t={})=>({help:e,doc:`sound.md`,value:`number`,on:[`voice`],voice:!0,...t}),H=(e,t,n={})=>({help:e,doc:`physics.md`,value:`number`,on:t,...n}),an={over:B(`the table its numbers read`,`tables.md`),on:B(`the line whose lowest note in force its degrees count from: the table’s degree nearest it (#1221), a chord on the key held`,`tables.md`),snap:B(`what its mix plays moved onto the table it reads (#1246): the nearest degree (a tie down), the one below, the one above, or off`,`tables.md`),base:B(`the cell it is a copy of, changed where it says: its braid step by step over the base’s (= keeps a step), its attributes where it sets none`,`braid.md`),step:B(`what moves it, step by step`,`time.md`),loop:B(`what moves it, the whole braid at a time: loop=r is step=r·k on k steps, the same notes (#1027); hold or ramp reads it as a signal. A voice's loop= is its frequency (a voice alone sounds as one held note, &a loop=A4)`,`time.md`),shift:B(`how far it is turned`,`tables.md`),stride:B(`how far each step turns it`,`time.md`),map:B(`how its values sound`,`sound.md`),show:B(`how it’s shown: notes, do, scale, pattern … (and everything below it)`,`display.md`),label:B(`a name to show, in quotes — alone on a cell, a note in the graph`,`display.md`),env:B(`a voice’s own volume on every note: an envelope`,`sound.md`,[`voice`]),pitch:{...B(`a voice’s own pitch on every note: a vibrato, or a shape in semitones (pitch=0..30 * &(map=adsr 0 .04 0 0): a drop)`,`sound.md`,[`voice`]),moves:!0},size:B(`how large it’s drawn, against the others: 2 twice, .5 half`,`display.md`),helix:B(`how much higher each lap plays than the last: a sequence, a glissando under ramp, the saw (decision 113)`,`time.md`),laps:B(`how many laps it plays, then it ends`,`time.md`),chance:B(`what a bare x? means here: the probability it is dropped, or free() for a slider`,`cell.md`),seed:B(`the seed a cell's chance is thrown from, which no edit to the cell moves`,`cell.md`),tags:B(`on a cell: its clusters in the graph, comma-separated`,`display.md`),about:B(`on a note: the cells it explains`,`display.md`,[`note`]),style:B(`its style: a map=style cell, &(map=style …), or a mix of them by weight; or a range from one to another over its scope (style=&funk..&bossa). On the note &style, the section’s, read by axis (&style[bite])`,`style.md`)},on={s:V(`sound source: sine tri saw square pulse white pink brown; or a blend of two waves, the share of the second moved by cells: s=tri..square * &style[bite]; or a recording the host hands in, by its hash, a name or a URI: s=sound(sha256:…), s=sound(breakbeat)`,{value:`word`}),begin:V(`where a recording starts playing, a share of its length (0 its start, .5 halfway; Strudel’s begin); it can move, read at each note’s start`,{moves:!0}),end:V(`where a recording stops playing, a share of its length (1 its end; Strudel’s end); it can move, read at each note’s start`,{moves:!0}),root:V(`the pitch a recording was made at, a note name (C3) in concert pitch or Hz: a note at that pitch plays it as recorded (the voice’s own pitch where none)`,{value:`word`}),lpf:V(`low-pass cutoff, Hz`,{moves:!0,hz:!0}),lpq:V(`low-pass resonance`,{moves:!0}),hpf:V(`high-pass cutoff, Hz`,{moves:!0,hz:!0}),hpq:V(`high-pass resonance`,{moves:!0}),bpf:V(`band-pass centre, Hz (decision 074)`,{moves:!0,hz:!0}),bpq:V(`band-pass Q: the centre over the bandwidth, 1 unless given (decision 074)`,{moves:!0}),ftype:V(`its filters' model (decision 074): 12db (the default, one biquad each), 24db (two in series), ladder (its low-pass a ladder, lpq= its resonance, drive= its drive); or superdough's numbers 0, 2, 1`,{value:`word`}),room:V(`reverb send 0–1`,{moves:!0}),delay:V(`delay send 0–1`,{moves:!0}),delaytime:V(`echo time, seconds — or a clock: &bar*2 (an eighth at the tempo) — or a tap: 8n, 4n. A range moved by cells glides as a tape’s head does (delaytime=.1...3 * &k)`,{clock:`alone`,moves:!0}),delayfeedback:V(`echo feedback 0–1`,{moves:!0}),glide:{help:`tied notes (each starting as the one before ends) play as one: its envelope once, each next a slide there over this many seconds (dough’s glide; 0 or none: each note its own); it can move, each slide as long as it says where it starts`,doc:`sound.md`,value:`number`,on:[`voice`],moves:!0,clock:`counted`},oneshot:{help:`on a voice: 1 plays each note’s envelope through (its attack and decay), whatever its step, a drum hit on any grid; 0, the default, as long as its step (decision 068: the bare word oneshot, the old way)`,doc:`sound.md`,value:`number`,on:[`voice`]},note:{help:"on a kit’s member: its MIDI note on the kit’s channel (36 a kick, 38 a snare, General MIDI’s drums: `gm_kit` writes each), a whole number 0–127; its name gives none (decision 075). A member with none takes the next free note from 36",doc:`midi.md`,value:`number`,on:[`voice`],form:`note=n (a whole number 0–127)`},legato:{help:`on a line: each note sounds its written length (@n, _) times this share, its end swung as its onset is, Strudel’s legato (.5 staccato, 1 as written, 1.5 into the next): a number, free(), or a cell of shares read at each onset (legato=&artic); nothing cuts a note at the bar line`,doc:`sound.md`,value:`number`,on:[`clock`,`driven`],moves:!0,form:`legato=n · legato=free(n, lo..hi) · legato=&x · legato=lo..hi * &a * &b · on a meter, its lines’ default by level: legato=16n:r,4n:r`},pan:V(`where it sits in stereo: 0 left, .5 centre (as without it), 1 right — the far side fades; it can move, read at each note’s start (pan=&space, pan=0..1 * &lfo); on a line, as legato= is: the place of the notes it plays, after its voice’s own (#739)`,{moves:!0,on:[`voice`,`clock`,`driven`]}),distort:V(`distortion: 0 clean, .3 gritty, 1 and more harsh`,{moves:!0}),compressor:V(`a compressor: its threshold, dB below full scale at the voice’s level into the mix, or of the sum of the mix that writes it (-24 gentle, -40 hard); it turns the compressor on, after the filters. Or Strudel’s one value, threshold:ratio:knee:attack:release, any left off at their defaults: compressor=-30:6:6:.003:.25`,{moves:!0,signed:!0}),compressorRatio:V(`the compressor’s ratio: 4 lets a quarter of what passes the threshold through (1 to 20, 12)`,{moves:!0}),compressorKnee:V(`the compressor’s soft knee around the threshold, dB (0 hard to 40, 30)`,{moves:!0}),compressorAttack:V(`how fast the compressor clamps down, seconds (0 to 1, .003)`,{moves:!0,clock:`counted`}),compressorRelease:V(`how fast the compressor lets go, seconds (0 to 1, .25)`,{moves:!0,clock:`counted`}),compressorkey:V(`the mix a mix’s or a read head’s compressor listens to instead of its own sound (compressorkey=&kicks): what plays in &kicks pushes this one down, a sidechain; with compressor= (decision 149)`,{value:`cell`}),crush:V(`bit depth: 16 clean, 8 grainy, 3 and fewer: rubble`,{moves:!0}),fm:V(`frequency modulation: the voice that modulates this one (fm=&op); it may have its own fm=`,{doc:`physics.md`,value:`cell`}),ratio:V(`as a modulator: its frequency against its carrier’s (1 the same, 3.5 a bell)`,{doc:`physics.md`,on:[`modulator`]}),index:V(`FM depth: how far the modulator swings the frequency (0 none … 10 bright); it can move`,{doc:`physics.md`,on:[`carrier`],moves:!0}),body:V(`a resonator: what its exciters are — fork, bell, bar, plate, box, tine, pipe, wire, spring; its braid lists them (semitones; the twelve by default), a note plucks the nearest`,{doc:`physics.md`,value:`word`}),ring:V(`a resonator: how long it rings, in seconds; it can move (ring=1..6 * &k), set at a block as it rings`,{doc:`physics.md`,moves:!0,clock:`counted`}),hard:V(`a resonator: the mallet — 0 felt (dark), 1 steel (bright); it can move, each strike struck as it stands`,{doc:`physics.md`,moves:!0}),board:H(`a resonator: the body its exciters share (box by default, an octave below; none: no board)`,[`resonator`],{value:`word`}),couple:H(`a resonator: another it shares a table with (couple=&other) — each sets the other ringing`,[`resonator`],{value:`cell`}),coupling:H(`a resonator: how strongly it is coupled (.01 faint, .05 strong)`,[`resonator`]),excite:H(`a resonator: sound that drives it (excite=&mix) — it answers where the sound meets its modes`,[`resonator`],{value:`cell`}),postgain:{help:`on the sound card: its master, a linear gain after everything (Strudel’s postgain: 1 as it is, .5 half, a negative one inverts the phase; free(.8, 0..1) a slider)`,doc:`mix.md`,value:`number`,on:[`card`]},pulse:{help:`on a scan: the note value of its entries (pulse=16n: sixteenths) — its beats then count quarters, and its taps read note values by it`,doc:`time.md`,value:`word`,on:[`clock`,`driven`]},swing:{help:`on a meter: a level of its bar leans, named by note value — of each pair of its eighths (swing=8n:.67), the second comes this far through their beat (.5 straight, .67 triplet swing), its pairs lean, a group of three straight (decision 071); every beat and bar line stays. Bare (swing=.6), on a list at a rate: pairs of its steps (on a meter, an error that names the level)`,doc:`time.md`,value:`number`,on:[`clock`],form:`swing=8n:r · swing=8n:r,16n:r · swing=8n:free(r, lo..hi) · swing=r`},bend:{help:`on a meter: a level’s nodes played at the lengths a table gives, named by note value — bend=4n:&rubato with &rubato 27 23 26 24 plays the beats 27:23:26:24 of the bar (decision 080); finer levels within each, swung as they would be; a table longer than the bar spans as many bars as it takes, a tempo map. A scan(…) with a rate is its sugar`,doc:`time.md`,value:`cell`,on:[`clock`],form:`bend=4n:&table`},motor:H(`on a meter: it turns physically — a motor this strong pulls it to its tempo (from rest)`,[`clock`]),mass:H(`physics: how heavy it turns (inertia); on a cell a meter drives, load`,[`clock`,`driven`]),friction:H(`physics: drag — the meter sags below its tempo, more with more load`,[`clock`,`driven`]),wind:H(`on a meter with a motor: its spring runs down over this many seconds, and it coasts to a stop`,[`motor`]),wow:H(`on a meter with a motor: its speed swings slowly by this fraction (.01: a tape machine’s wow)`,[`motor`]),varispeed:H(`on a clock: its notes’ pitch follows its speed, as tape does (1 fully, 0 not)`,[`clock`,`driven`]),belt:H(`on a driven cell (step=&x): it follows through a belt this stiff (200 taut, 20 slack) — it lags, swings, catches up`,[`driven`]),damping:H(`a belt’s damping: how soon its swinging dies (0 rings on, high creeps)`,[`driven`]),slip:H(`a belt’s grip: past this pull it slips, and the cell falls behind for good`,[`driven`]),write:H(`a tape: what its write head records (write=&melody); it moves with its step=`,[`tape`],{value:`cell`}),length:H(`a tape: how long its loop is, in seconds of tape (or a clock: length=&bar/4, or a tap: length=1m); none, an open reel`,[`tape`],{clock:`alone`}),erase:H(`a tape: how much of what was there each pass under the write head wipes (1 all, .3 leaves ghosts)`,[`tape`]),tone:H(`a sound tape: its loss — each pass through the loop darker (Hz: 7000 bright, 1500 worn)`,[`tape`],{hz:!0}),drive:H(`how hard it saturates: a sound tape, each pass (0 clean, .5 warm, 1 crushed); a ladder (ftype=ladder, decision 074), its input pushed by e^drive into its stages, .69 unless given (superdough's); a ladder's can move`,[`tape`,`voice`],{moves:!0}),hiss:H(`a sound tape: its noise floor (0 none, .02 a cassette)`,[`tape`]),print:H(`a sound tape: print-through — a faint pre-echo before each head (.03 a whisper)`,[`tape`]),printgap:H(`a sound tape: how far before each head the print-through sits (tape-seconds, .6)`,[`tape`]),dropout:H(`a sound tape: brief gaps in the playback, about this many a second`,[`tape`],{hz:!0}),play:H(`a gate: the notes it plays on the voices in its braid (play=&tune); on a read head, the old spelling of read= (it warns, and Migrate rewrites it: #782)`,[`gate`,`head`],{value:`cell`}),read:H(`a read head: the tape it reads (read=&tape), at= tape-seconds after the write head; the twin of a tape’s write=`,[`head`],{value:`cell`}),at:H(`a read head: how far after the write head it sits, in seconds of tape (or a clock: at=&bar, or a tap: at=4n)`,[`head`],{clock:`alone`}),wander:H(`a read head: how far it wanders either way (tape-seconds) — a flying head`,[`head`]),wanderhz:H(`a read head: how fast it wanders (times a second)`,[`head`],{hz:!0}),level:{help:`on a gate: how loud, a product of level cells and a gain (level=&accent*&duck*.4)`,doc:`mix.md`,value:`number`,on:[`gate`]},licence:{help:`on a gate: its performer’s licence, how far it loosens velocity and length, a share of the feel’s (1 as the contract plays; 0 exactly as written); a range moved by cells is read at each note’s start (licence=0..1 * &k)`,doc:`mix.md`,value:`number`,on:[`gate`],moves:!0},accents:{help:`on a gate: its performer’s own accents, a share of the feel’s (1 as the contract plays; 0 none); a range moved by cells is read at each note’s start (accents=0..1 * &k)`,doc:`mix.md`,value:`number`,on:[`gate`],moves:!0},part:{help:`the part the default performer plays a line as (feel v3, decision 075): on a role cell, its performer’s part (&low map=role part=bass &lowOut), or on a line (&low part=bass …): bass, pad, stab, lead or drums; a name gives none`,doc:`mix.md`,value:`word`,form:`part=bass (bass, pad, stab, lead or drums)`},range:{help:`on an instrument’s head (decision 123): where it sounds good, its lowest and highest note (range=E1..G3), for a frontend choosing a part’s octave; it changes no sound`,doc:`sound.md`,value:`word`,form:`range=E1..G3 (two note names)`},role:{help:`a drum line’s role, as the default performer plays it (feel v3, decision 075): kick, backbeat, ghost, hat, pedal, euclid, ostinato, clave or fill (&k role=kick step=16n &bd!4); a name gives none`,doc:`mix.md`,value:`word`,form:`role=kick (kick, backbeat, ghost, hat, pedal, euclid, ostinato, clave or fill)`},gain:{help:`on a voice: its own gain, dough’s, times every gain it is played at (1 by default, a negative one inverts the phase; a kit member’s balance); not on a gate, whose level is level= (#782); it can move as the note sounds (gain=0..1 * &k)`,doc:`sound.md`,value:`number`,on:[`voice`],moves:!0,signed:!0},scope:{help:`a scope: stack, split, xy (in time) — spectrum, waterfall (in frequency, or value); its braid lists its channels`,doc:`display.md`,value:`word`,on:[`scope`]},fold:{help:`a spectrum or waterfall: pitches folded by this stride into as many bins (12: by pitch class, the default)`,doc:`display.md`,value:`number`,on:[`scope`]},bins:{help:`a spectrum or waterfall without a fold: this many bands, low to high (1 a meter, 3 low-mid-high, 20 an equaliser)`,doc:`display.md`,value:`number`,on:[`scope`]},channels:{help:`a spectrum or waterfall: sum (one, the default) or split (each channel its own)`,doc:`display.md`,value:`word`,on:[`scope`]},restart:{help:`what switching a part on does to its time (on a selector: for all its sections) — restart (from its top, the default), resume (where it stopped), free (its time runs on, only its sound is switched; a performer’s default)`,doc:`time.md`,value:`word`,on:[`section`,`performer`,`selector`],stub:!0},law:{help:`a law that computes the notes: written by a built-in plugin-fragment’s block (decision 085); a piece takes it with &cycle from five_to_twelve &day`,doc:`time.md`,value:`word`,on:[`law`],old:`from five_to_twelve &day`},anchor:{help:`a clock (a day meter, loop=1d): the time of day it stands at when play starts (hours.minutes — 11.55); play begins where the clock stands`,doc:`time.md`,value:`number`,on:[`clock`]}},sn={sound:`s`,cutoff:`lpf`,ctf:`lpf`,lp:`lpf`,resonance:`lpq`,hcutoff:`hpf`,hp:`hpf`,hresonance:`hpq`,bandf:`bpf`,bp:`bpf`,bandq:`bpq`,verb:`room`,reverb:`room`,delayt:`delaytime`,dt:`delaytime`,delayfb:`delayfeedback`,dfb:`delayfeedback`,clip:`legato`},cn=new Set(`lpf lpq hpf hpq bpf bpq ftype drive distort crush compressor compressorRatio compressorKnee compressorAttack compressorRelease compressorkey room delay delaytime delayfeedback pan`.split(` `)),ln={program:{help:`on MIDI: the program (patch) the device recalls on the voice’s channel, 0 to 127, sent before its first note (decision 125)`,doc:`midi.md`,value:`number`,on:[`voice`],voice:!0,midi:!0},bank:{help:`on MIDI: the bank the program is recalled from, 0 to 16383, sent as bank select (controllers 0 and 32) before the program`,doc:`midi.md`,value:`number`,on:[`voice`],voice:!0,midi:!0},...Object.fromEntries(Array.from({length:120},(e,t)=>[`cc${t}`,{help:`on MIDI: controller N (0 to 119) on the voice’s channel, a share from 0 to 1 sent as 0 to 127; it can move (cc74=&sweep), sent where it changes, at most once a sixteenth (decision 125)`,doc:`midi.md`,value:`number`,on:[`voice`],voice:!0,moves:!0,midi:!0,family:`ccN`}]))},U=Object.fromEntries([...Object.entries(on).map(([e,t])=>[e,cn.has(e)?{...t,on:[...t.on??[],`head`]}:t]),...Object.entries(ln)]);new Set(Object.keys(ln));let un=()=>[...new Set(Object.entries(U).map(([e,t])=>t.family??e))],dn={...an,...U},fn=new Set(Object.keys(U).filter(e=>U[e].value===`cell`)),pn=new Set(Object.keys(U).filter(e=>U[e].clock)),mn=new Set(Object.keys(U).filter(e=>U[e].clock===`alone`)),hn=/* @__PURE__ */ new Set([`attack`,`decay`,`release`]),gn=new Set(Object.keys(dn).filter(e=>dn[e].moves));[...[...cn].filter(e=>e!==`pan`&&gn.has(e))];let _n=new Set(Object.keys(U).filter(e=>U[e].voice)),vn=new Set([..._n].filter(e=>e!==`pan`)),yn=e=>typeof e.params.play==`string`&&!e.gate,bn=e=>!!e&&!yn(e)&&Object.keys(e.params).some(e=>vn.has(e)),xn=new Set(Object.keys(U).filter(e=>U[e].doc!==`physics.md`&&U[e].on?.every(e=>e===`clock`||e===`driven`))),Sn=/* @__PURE__ */ new Set([`part`,`role`]),Cn=/* @__PURE__ */ new Set([`label`,`show`,`size`,`about`,`tags`,`range`,...Sn]),wn=e=>Object.keys(e).some(e=>!xn.has(e)&&!Sn.has(e));function Tn(e){let t=null,n=e.length<5?2:3;for(let r of Object.keys(dn)){if(dn[r].family&&!e.startsWith(`cc`))continue;let i=En(e,r);i<n&&([t,n]=[r,i])}return t}function En(e,t){let n=Array.from({length:e.length+1},(e,n)=>[n,...Array(t.length).fill(0)]);for(let e=1;e<=t.length;e++)n[0][e]=e;for(let r=1;r<=e.length;r++)for(let i=1;i<=t.length;i++)n[r][i]=Math.min(n[r-1][i]+1,n[r][i-1]+1,n[r-1][i-1]+(e[r-1]===t[i-1]?0:1)),r>1&&i>1&&e[r-1]===t[i-2]&&e[r-2]===t[i-1]&&(n[r][i]=Math.min(n[r][i],n[r-2][i-2]+1));return n[e.length][t.length]}let Dn=[`12db`,`ladder`,`24db`];function On(e){return e===void 0?`12db`:typeof e==`number`?Number.isInteger(e)&&e>=0&&e<Dn.length?Dn[e]:null:Dn.includes(e)?e:null}function kn(e){return e.kind===`seq`?e.layers.flatMap(e=>e.flatMap(e=>kn(e.atom))):[e]}function An(e){return e.kind===`seq`?e.layers.flatMap(e=>e.flatMap(e=>[e,...An(e.atom)])):[]}function jn(e,t){return e.kind===`seq`?{...e,layers:e.layers.map(e=>e.map(e=>({...e,atom:jn(e.atom,t)})))}:t(e)}let Mn=(e,t)=>t===0?e:Mn(t,e%t),Nn=(e,t)=>e/Mn(e,t)*t,Pn=e=>e.reduce((e,t)=>e+t.elongate*t.repeat,0);function Fn(e){if(e.kind!==`seq`)return 1;let t=t=>t.reduce((e,t)=>Nn(e,Fn(t.atom)),1)*(e.mode===`alt`?Pn(t):1);return e.layers.reduce((e,n)=>Nn(e,t(n)),1)*(e.slow??1)}let In=[],Ln=e=>In.push(e),Rn=(e,t)=>`${e}->${t}`,zn=/* @__PURE__ */ new WeakMap,Bn=/* @__PURE__ */ new WeakMap,Vn=/* @__PURE__ */ new WeakMap;Ln(e=>{Bn.delete(e),Vn.delete(e),zn.delete(e)});let Hn=10080,Un=Hn*12,Wn=[`Ionian`,`Dorian`,`Phrygian`,`Lydian`,`Mixolydian`,`Aeolian`,`Locrian`],Gn=[2,2,1,2,2,2,1],Kn=[0,4,1,5,2,6,2,5,1,4,0,3],qn=[`the false zenith`,`the first shadow`,`twilight`,`evening`,`late night`,`the nadir`,`the spark`,`deep morning`,`dawn`,`morning`,`mid-morning`,`the earned zenith`],W=(e,t)=>(e%t+t)%t;[5,3,1,6,4,2,0].map(e=>e/6);function Jn(e){let t=[0];for(let n=0;n<6;n++)t.push(t[n]+Gn[(n+e)%7]);return t}function Yn(e){let t=W(Math.floor(e),Un),n=Math.floor(t/Hn),r=Math.floor(t%Hn/840);return{block:n,key:r,bar:Math.floor(t%840/12),inBar:t%12,mode:Kn[n],tonic:Xn(n,r)}}function Xn(e,t){return W((e<6?7:5)*t,12)}function Zn(e,t){let n=[0,4,1,5,2,6,3],r=Kn[e];return n.map((e,i)=>W(n[(i+t)%7]+r,7))}function Qn(e){return Jn(e)}function $n(e,t,n){let r=Math.floor(n/7),i=n%7,a=e.map((t,n)=>e[(n+i)%7]),o=Qn(t);r===1&&(o=o.map((e,t)=>W(o[(t+i)%7]-o[i],12)).sort((e,t)=>e-t));let s=[];for(let e=0;e<7;e++){let t=a[e],n=a[(e+2)%7]+1,c=a[(e+4)%7],l=a[(e+6)%7];r===0&&(t=W(t+i+1,7)),r===2&&(n=8-n),r===3&&(c=a[(6-e+4)%7]),r===4&&(l=W(l*5,7));let u=o[e],d=e<6?o[e+1]:12;s.push({at:u,dur:d-u,degree:t,density:n,dynamic:c,space:l})}return s}function er(e,t,n){let r=Zn(e,t),i=Kn[e];return n<35?$n(r,i,n):$n(r,i,69-n).map(e=>({...e,at:12-(e.at+e.dur),degree:W(-e.degree,7)})).sort((e,t)=>e.at-t.at)}let tr=[`C`,`C#`,`D`,`Eb`,`E`,`F`,`F#`,`G`,`Ab`,`A`,`Bb`,`B`],nr=[`0`,`1/6`,`1/3`,`1/2`,`2/3`,`5/6`,`1`],rr=(e,t)=>t>1?`${e}@${t}`:e,ir=(e,t)=>e.map(e=>rr(t(e),e.dur)).join(` `);function ar(e,t){let n=Yn(e*t);return{...n,bar:er(n.block,n.key,n.bar)}}function or(e,t){if(e===`notes`)return ir(ar(t,12).bar,e=>e.density>1?`[${Array.from({length:e.density},(t,n)=>e.degree+2*n).join(`, `)}]`:String(e.degree));if(e===`level`)return ir(ar(t,12).bar,e=>String(+(.18+e.dynamic*.11).toFixed(2)));if(e===`space`)return ir(ar(t,12).bar,e=>nr[e.space]);if(e===`mode`)return Wn[Yn(t*840).mode??0].toLowerCase();if(e===`tonic`)return tr[Yn(t*840).tonic];if(e===`block`){let e=W(t,12);return`${Wn[Kn[e]]} · ${qn[e]}`}throw Error(`fiveto12 has no fill ${e}`)}let sr={id:`fiveto12`,fragment:`five_to_twelve`,fills:{mode:{lap:840},tonic:{lap:840},notes:{lap:12},level:{lap:12},space:{lap:12},block:{lap:Hn,mark:!0}},origin:11.55,cycle:Un,stepSeconds:.7142857142857143,fill:(e,t)=>or(e,t)},cr=(e,t,n,r)=>({name:e,range:t,label:n,ends:r,sentence:`${r[0][0].toUpperCase()}${r[0].slice(1)} (${t[0]}) to ${r[1]} (${t[1]}).`}),G=[cr(`sync`,[0,1],`Syncopation`,[`on the beat`,`offbeat`]),cr(`harm`,[0,1],`Harmony`,[`static`,`moving`]),cr(`bite`,[0,1],`Bite`,[`paddy`,`stabby`]),cr(`mood`,[0,1],`Mood`,[`darker`,`brighter`])],K=G.map(e=>e.name),lr={adsr:[`attack`,`decay`,`sustain`,`release`],style:K},ur=G.map(e=>(e.range[0]+e.range[1])/2),dr=(e,t)=>[Math.round((e+t)/2*1e9)/1e9,Math.round((t-e)/2*1e9)/1e9],fr=`&[A-Za-z_][A-Za-z0-9_]*`,pr=e=>e.startsWith(`"`)?e.slice(1,-1):e,mr=e=>/^\s*use(?![A-Za-z0-9_])/.test(e);function hr(e){let t=[],n=0,r=!1,i=-1;for(let a=0;a<=e.length;a++){let o=e[a];o===void 0||!r&&n===0&&/\s/.test(o)?(i>=0&&t.push({text:e.slice(i,a),at:i}),i=-1):(i<0&&(i=a),o===`"`?r=!r:!r&&`([{`.includes(o)?n++:!r&&`)]}`.includes(o)&&(n=Math.max(0,n-1)))}return t}function gr(e){if(!e.startsWith(`(`)||!e.endsWith(`)`))return null;let t=_r(e.slice(1,-1));return t.length===1&&t[0]===``?[]:t}function _r(e){let t=[],n=0,r=!1,i=0;for(let a=0;a<=e.length;a++){let o=e[a];o===void 0||o===`,`&&!r&&n===0?(t.push(e.slice(i,a).trim()),i=a+1):o===`"`?r=!r:!r&&`([{`.includes(o)?n++:!r&&`)]}`.includes(o)&&n--}return t}let vr=`${fr}(?:=[A-Za-z_][A-Za-z0-9_]*)?`,yr=RegExp(`^${vr}$`),br=RegExp(`^\\s*(\\*|${vr})(?=[\\s,]|$)`),xr=RegExp(`^${fr}$`),Sr=/^[A-Za-z_][A-Za-z0-9_]*/,Cr=/^"[^"]*[^"\s][^"]*"/,wr=e=>/^[A-Za-z_][A-Za-z0-9_]*=/.test(e);function Tr(e){for(let t=0;t<e.length;t++){if(!wr(e[t]))return!1;e[t].startsWith(`style=`)&&e[t+1]===`*`&&/^-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)$/.test(e[t+2]??``)&&(t+=2)}return!0}let Er=/* @__PURE__ */ new Set([`off`]);function Dr(e){let t=(Cr.exec(e)??Sr.exec(e))?.[0];if(!t)return null;let n=e.slice(t.length);if(!/^\s*\(/.test(n))return n&&!/^\s/.test(n)?null:{id:pr(t),args:null,len:t.length};let r=hr(n.trimStart())[0].text,i=gr(r);if(!i)return null;let a=[];for(let e of i){let t=/^([A-Za-z_][A-Za-z0-9_]*(?:\.[a-z][a-z0-9]*)?)\s*=\s*(\S[\s\S]*)$/.exec(e);if(!t||a.some(e=>e.name===t[1]))return null;a.push({name:t[1],value:t[2].trim()})}return{id:pr(t),args:a,len:t.length+(n.length-n.trimStart().length)+r.length}}function Or(e){return/\sthrough(?:\s|$)/.test(e)?hr(e).find((e,t)=>t>0&&e.text===`through`)?.at??-1:-1}function kr(e){let t=[],n=e.trim();for(;n;){let e=/^through\s+/.exec(n),r=e&&Dr(n.slice(e[0].length));if(!r)return null;t.push({id:r.id,args:r.args}),n=n.slice(e[0].length+r.len).trim()}return t.length?t:null}function Ar(e){let t=Or(e);if(t>=0){let n=Ar(e.slice(0,t));if(!n)return n;let r=kr(e.slice(t));return r&&n.kind===`use`?{...n,through:r}:null}let n=br.exec(e);if(!n)return;let r=hr(e),i=n[0].length,a=r.findIndex(e=>e.at>=i&&e.text===`from`);if(a<0)return;let o=n[1]===`*`,s=o?null:_r(e.slice(0,r[a].at)).map(e=>hr(e).map(e=>e.text));if(s&&s.some(e=>!e.length||!yr.test(e[0])))return null;let c=s?s.map(e=>e[0].split(`=`)):null,l=c?.map(([e,t])=>[e,t===void 0?e:`&${t}`])??null,u=e=>new Set(e).size===e.length;if(l&&c.some(([,e])=>e!==void 0)&&!(u(l.map(([e])=>e))&&u(l.map(([,e])=>e))))return null;let d=l?[...new Map(l)]:null,f=d?d.map(([e])=>e):null,p=d?d.map(([,e])=>e):null,m=s?s.map(e=>e.slice(1)):[r.filter((e,t)=>e.at>=i&&t<a).map(e=>e.text)];if(m.flat().some(e=>!wr(e)&&!Er.has(e))||o&&m[0].length||l&&d&&d.length<l.length&&m.some(e=>e.length))return null;let h=m.at(-1),g=m.length>1&&m.some(e=>e.length)?m:null,_=e.slice(r[a].at+4).trim(),v=hr(_).map(e=>e.text);if(o&&!h.length&&Tr(v))return{kind:`declaration`,attributes:v};if(_===``||_.startsWith(`(`)||_.startsWith(`&`)||Tr(v)){if(!f||h.length||g||p.some((e,t)=>e!==f[t]))return null;let e=v,t=e[0]?.startsWith(`(`)?gr(e[0]):[];if(t===null||t.some(e=>!xr.test(e)))return null;let n=e.slice(+!!e[0]?.startsWith(`(`)),r=n[0]!==void 0&&!wr(n[0])?n[0]:null;if(r!==null&&!xr.test(r))return null;let i=n.slice(r===null?0:1);return Tr(i)?{kind:`signature`,names:f,optional:[...new Set(t)],main:r,...i.length?{attributes:i}:{}}:null}let y=Dr(_);if(!y)return null;let{id:b,args:x}=y,S=_.slice(y.len).trim();return{kind:`use`,id:b,names:f,takes:p,head:h,...g?{each:g}:{},args:x,main:S||null}}function jr(e){let t=!1;for(let n=0;n<e.length;n++){let r=e[n];if(r===`"`)t=!t;else if(!t&&(r===`/`&&e[n+1]===`/`||r===`#`&&(n===0||/\s/.test(e[n-1]))))return[e.slice(0,n),e.slice(n)]}return[e,``]}let Mr=String.raw`&[A-Za-z_][A-Za-z0-9_]*(?:\^\$?-?\d+)?`;new RegExp(String.raw`^(?:${Mr}|inverse\(${Mr}\)|degree\((?:${Mr}|inverse\(${Mr}\)),\s*-?\d+\))$`);let Nr=e=>`${e.degree}${e.alter>0?`#`:e.alter<0?`b`:``}`,Pr=e=>`[${e.map(Nr).join(`,`)}]`,Fr=e=>e.length===1?Pr(e[0]):`[${e.map(Pr).join(` `)}]`;function Ir(e){let t=[];for(let n=0;n<e.length;){let r=Fr(e[n]),i=1;for(;n+i<e.length&&Fr(e[n+i])===r;)i++;t.push(i>1?`${r}!${i}`:r),n+=i}return t}let Lr=[`aeolian`,`dorian`,`ionian`,`mixolydian`,`phrygian`,`lydian`,`locrian`],Rr={aeolian:{0:{5:3,3:3,6:2,4:1,2:1},1:{4:3,6:1},2:{5:2,6:2,3:2,0:1},3:{0:2,4:2,6:2,5:1},4:{0:4,5:1},5:{6:3,2:2,3:2,4:1},6:{0:3,2:3,5:1}},dorian:{0:{3:4,6:2,4:1,2:1},1:{0:2,3:1},2:{3:2,0:1},3:{0:4,6:1},4:{0:2,3:1},5:{0:1,3:1},6:{0:3,3:1}},ionian:{0:{3:3,4:3,5:3,1:1},1:{4:4,6:1},2:{5:3,3:2},3:{4:3,0:2,1:2},4:{0:4,5:2},5:{3:3,1:2,4:1},6:{0:3}},mixolydian:{0:{6:4,3:3,4:1},1:{0:1,6:1},2:{3:1},3:{0:3,6:1},4:{0:2},5:{6:1,3:1},6:{0:3,3:2}},phrygian:{0:{1:3,6:2,3:2,5:1},1:{0:4,6:1},2:{1:2,3:2,0:1},3:{1:2,0:2,6:1},4:{1:1,0:1},5:{1:2,6:2,3:1},6:{0:3,1:2}},lydian:{0:{1:4,4:2,5:2,6:1},1:{0:4,4:1},2:{1:2,5:2},3:{0:1,1:1},4:{0:3,1:2},5:{1:2,4:2},6:{0:2,1:1}},locrian:{0:{1:4,4:2,6:2},1:{0:4,6:1},2:{1:2,6:1},3:{1:2,0:1},4:{1:2,0:2},5:{1:2,4:2},6:{0:3,1:2}}},zr={aeolian:4,dorian:4,ionian:4,mixolydian:6,phrygian:1,lydian:4,locrian:1},Br={aeolian:[[0],[0,6],[0,3],[0,5]],dorian:[[0,3],[0],[0,6]],ionian:[[0,3],[0,4],[0,5]],mixolydian:[[0,6],[0,3]],phrygian:[[0,1],[0],[0,6]],lydian:[[0,1],[0],[0,4]],locrian:[[0,1],[0,6]]},Vr=e=>tt[e].steps.slice(0,6).reduce((e,t)=>[...e,e[e.length-1]+t],[0]),Hr=2**-16;function Ur(e,...t){let n=e>>>0;for(let e of t)n=Math.imul(n^(e|0),2654435761)>>>0;let r=n|0;r=r+1831565813|0;let i=Math.imul(r^r>>>15,1|r);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}let Wr=(e,t)=>e<Math.round(t/Hr)*Hr;function Gr(e,t){let n=t.map(e=>Math.round(e/Hr)),r=Math.floor(e*n.reduce((e,t)=>e+t,0));for(let e=0;e<n.length-1;e++)if(r-=n[e],r<0)return e;return n.length-1}let Kr=e=>Math.max(0,Math.min(1,e)),qr=(e,t)=>(e%t+t)%t,Jr=(e,t)=>[0,1,2,3,4,5,6].map(n=>(e[n]??1e-4)**(1-.7*t)+t*.35),Yr=(e,t)=>12*Math.floor(t/7)+Vr(e)[qr(t,7)],Xr=e=>[0,2,4].map(t=>({degree:e+t,alter:0}));function Zr(e,t){let n=(t+4)%7,r=Yr(e,t)+7;return[0,4,7,10].map((t,i)=>{let a=n+2*i;return{degree:a,alter:qr(r+t-Yr(e,a)+6,12)-6}})}let Qr=[`a`,`b`,`build`];function $r({mode:e,kind:t,harmony:n,entropy:r,seed:i,section:a,avoid:o},s){let c=0,l=()=>Ur(i,0,6,a,c++),u=e=>[Xr(e)];if(n<.33){let r=Br[e],i=Math.floor(l()*r.length);t!==`a`&&i===o&&(i=(i+1)%r.length);let a=r[i],s=n<.15?4:2,c=[0,1,2,3].map(e=>u(a[Math.floor(e/s)%a.length])),d=s===4?[0,1,2,3].map(()=>u(a[1%a.length])):c;return[...c,...d]}let d=Rr[e],f=t===`b`?l()<.5?5:3:t===`build`?3:0,p=Kr((n-.4)*1.6),m=[f];for(let t=1;t<4;t++){if(t===3&&Wr(l(),n*(1-r*.5)))f=zr[e];else if(Wr(l(),p))f=(f+3)%7,f===6&&e===`ionian`&&n<.85&&(f=4);else{let e=Jr(d[f]??{0:1},r);e[f]*=.2,f=Gr(l(),e)}f===m[t-1]&&(f=(f+3)%7),m.push(f)}let h=m.map(u),g=Kr((n-.7)/.3)*.7;for(let t=0;t<4;t++){let n=m[t],r=t<3?m[t+1]:0;if(!Wr(l(),g))continue;if(t===3&&n===4){h[t]=[Xr(1),Xr(4)];continue}let i=Yr(e,r),a=Yr(e,r+4)-i===6,o=qr(i+7,12)===qr(Yr(e,n),12);r!==n&&!a&&!o&&(h[t]=[...h[t],Zr(e,r)])}let _=[...h];return Wr(l(),.25+r*.5)&&(_[3]=u(Gr(l(),Jr(d[m[2]]??{0:1},r)))),c>s?{refused:`${c} draws need more than its fuel, ${s}`}:[...h,..._]}let ei=(e,t)=>{let n=Number(e[t]);return n>=0&&n<=1?n:`${t}=${e[t]} is out of 0 to 1`},ti=(e,t,n)=>{let r=Number(e[t]);return Number.isInteger(r)&&r>=n?r:`${t}=${e[t]} is no whole number from ${n}`};function ni(e){let t=e.mode??`aeolian`;if(!Lr.includes(t))return{refused:`mode=${t} is none of ${Lr.join(`, `)}`};let n=Qr[Number(e.kind??0)]??e.kind??`a`;if(!Qr.includes(n))return{refused:`kind=${e.kind} is none of ${Qr.join(`, `)}, nor 0 to 2`};let r={harmony:ei(e,`harmony`),entropy:ei(e,`entropy`),seed:ti(e,`seed`,0),section:ti(e,`section`,0),avoid:ti(e,`avoid`,-1)};for(let e of Object.values(r))if(typeof e==`string`)return{refused:e};return{mode:t,kind:n,...r}}let ri={id:`progression`,fragment:`progression`,fills:{harm:{fuel:64}},origin:0,cycle:0,stepSeconds:0,fill(e,t,n,r=64){if(e!==`harm`)return{refused:`it has no fill ${e}`};let i=ni(n);if(`refused`in i)return i;let a=$r(i,r);return`refused`in a?a:Ir(a).join(` `)}},ii=/* @__PURE__ */ new Map([[sr.id,sr]]);new Map([...ii.values(),ri].map(e=>[e.fragment,e]));let ai=[`over`,`shift`,`step`,`map`,`stride`,`env`,`pitch`,`show`,`chance`,`seed`,`size`],oi=e=>e.flatMap(e=>e.repeat>1?Array.from({length:e.repeat},()=>({...e,repeat:1})):[e]);function si(e,t){let n=t.transpose??0,r=t.degree??0;if(!n&&!r)return e;let i=n+r;switch(e.kind){case`seq`:return jn(e,e=>si(e,t));case`note`:return{...e,value:e.value+i};case`chord`:return{...e,notes:e.notes.map(e=>e+i)};case`choice`:return{...e,values:e.values.map(e=>e+i)};case`ref`:return n?{...e,transpose:(e.transpose??0)+n}:{...e,values:{mul:e.values?.mul??1,add:(e.values?.add??0)+r*(e.values?.mul??1)}};default:return e}}function ci(e){if(!e.cells.some(e=>e.base||ui(e)||li(e)))return e;let t=new Map(e.cells.map(e=>[e.name,e])),n=[...e.diagnostics],r=/* @__PURE__ */ new Map,i=/* @__PURE__ */ new Set,a=(e,t)=>n.push({severity:`error`,message:t,span:e.base?.span??e.span}),o=e=>{let s=r.get(e.name);if(s)return s;let c=e;if(e.base){let n=t.get(e.base.name);n?i.has(e.name)?a(e,`base=&${e.base.name} comes round to &${e.name} itself`):(i.add(e.name),c=di(e,o(n),e.base,t=>a(e,t)),i.delete(e.name)):c=e}else ui(e)&&n.push({severity:`error`,message:`= keeps a step of the base: only in a cell with base= (&${e.name} base=&other = 4 =)`,span:e.span});return li(e)&&n.push({severity:`error`,message:`= keeps a whole step of the base, not part of one: write it outside brackets (&${e.name} base=&other = [0 2])`,span:e.span}),r.set(e.name,c),c};return{...e,cells:e.cells.map(o),diagnostics:n}}let li=e=>e.braid.kind===`list`&&e.braid.tokens.some(e=>An(e.atom).some(e=>e.atom.kind===`rest`&&e.atom.keep)),ui=e=>e.braid.kind===`list`&&e.braid.tokens.some(e=>e.atom.kind===`rest`&&e.atom.keep);function di(e,t,n,r){let i={};for(let n of ai)e[n]==null&&t[n]!=null&&(i[n]=t[n]);let a={...t.params,...e.params},o={...t.paramSpans,...e.paramSpans},s=/* @__PURE__ */ new Set([...Object.keys(e.params),...Object.keys(e.paramCells??{}),...Object.keys(e.paramClocks??{})]),c=e=>Object.fromEntries(Object.entries(e??{}).filter(([e])=>!s.has(e))),l=t.paramCells||e.paramCells?{...c(t.paramCells),...e.paramCells}:void 0,u=t.paramClocks||e.paramClocks?{...c(t.paramClocks),...e.paramClocks}:void 0;n.transpose&&(e.over??t.over)&&r(`base=&${n.name}^$${n.transpose}: a cell that reads a table moves by its degrees (^n), not yet by grid steps`);let d=e.braid;if(t.braid.kind===`list`){let i=oi(t.braid.tokens),a=e.braid.kind===`list`?oi(e.braid.tokens):[],o=[];for(let e=0;e<Math.max(i.length,a.length);e++){let s=i[e],c=a[e];if(!(!c||c.atom.kind===`rest`&&c.atom.keep)){o.push(c);continue}if(!s){r(`= past the end of &${t.name} (${i.length} steps): nothing to keep`);continue}let l=si(s.atom,n);o.push(c&&c.elongate!==1?{...s,atom:l,elongate:c.elongate}:{...s,atom:l})}d={kind:`list`,tokens:o,...t.braid.perBeat!==void 0&&o.length===i.length?{perBeat:t.braid.perBeat,...t.braid.signature?{signature:t.braid.signature}:{}}:{}}}else e.braid.kind===`blank`?d=t.braid:ui(e)&&r(`&${t.name} is a ${t.braid.kind}(…), not a braid: = keeps steps of a braid`);return{...e,...i,params:a,paramSpans:o,...l?{paramCells:l}:{},...u?{paramClocks:u}:{},braid:d}}let fi=/^(`{3,})([^`]*)$/;function pi(e,t){let n=[],r=[],i=[],a=[],o=t;for(;o<e.length;){let t=e[o],s=fi.exec(t),c=s?e.findIndex((e,t)=>t>o&&/^`{3,}\s*$/.test(e)&&e.trim().length>=s[1].length):-1;if(s&&s[2].trim()===`cells`){if(c<0)return{problems:[{line:o+1,message:"the ```cells block is never closed (a line ```)"}]};a.push(t),r.push(a),a=[];let s=e.slice(o+1,c);s.forEach((e,t)=>i.push({block:n.length,line:o+2+t})),n.push(s),a.push(e[c]),o=c+1}else if(s){let t=c<0?e.length-1:c;a.push(...e.slice(o,t+1)),o=t+1}else a.push(t),o++}if(!n.length)return{problems:[{line:Math.max(t,1),message:"no ```cells block after the frontmatter"}]};let s=a.slice(1);r.push(a.slice(0,1));let c=s.join(`
`).replace(/^\s*\n/,``).trimEnd();return{text:n.flat().join(`
`),map:i,layout:{blocks:n,gaps:r},head:e.slice(0,t),tail:s,prose:c,raw:!1}}var q=class extends Error{line;constructor(e,t){super(t),this.line=e}};let mi=/^[-+]?(\.[0-9]+|[0-9]+(\.[0-9]*)?)([eE][-+]?[0-9]+)?$/,hi=/^([-+]?0x[0-9a-fA-F]+|[-+]?0o[0-7]+|[-+]?\.(inf|Inf|INF)|\.(nan|NaN|NAN))$/,gi=/^(null|Null|NULL|~)$/,_i=/^(true|True|TRUE)$/,vi=/^(false|False|FALSE)$/,yi=/^[-?:,[\]{}#&*!|>'"%@`]/,bi=e=>e!==``&&!yi.test(e)&&!/: |:$| #|^\s|\s$/.test(e)&&!/^[0-9]+$/.test(e)&&!/[\n\r\t]/.test(e);function xi(e,t,n){let[r]=e;if(r===`&`||r===`*`)throw new q(t,`an ${r===`&`?`anchor`:`alias`} (${e}): the subset has none; write the value out`);if(r===`!`)throw new q(t,`a tag (${e}): the subset has none`);if(r===`|`||r===`>`)throw new q(t,`a block scalar (${r}): write the text on one line, quoted, with \\n`);if(r===`{`||r===`[`)throw new q(t,`flow style beyond [a, b] (${e}): write the map or the list as a block`);if(/^([-?:]( |$)|[%@`,\]}])/.test(e))throw new q(t,`${r} can't start a plain value: quote it`);if(r===`#`||e.includes(` #`))throw new q(t,`a comment: the subset has none; say it in the prose or under a key`);if(/: |:$/.test(e))throw new q(t,`a colon and a space in a plain value (${e}): quote it`);if(n&&/[[\]{},]/.test(e))throw new q(t,`flow style beyond [a, b] (${e}): quote an item that holds , [ ] { }`);if(gi.test(e))return null;if(_i.test(e))return!0;if(vi.test(e))return!1;if(mi.test(e))return Number(e);if(hi.test(e))throw new q(t,`a number the subset doesn't read (${e}): write it in decimal, or quote it`);return e}function Si(e,t){if(e[0]===`'`){let t=``;for(let n=1;n<e.length;n++)if(e[n]!==`'`)t+=e[n];else if(e[n+1]===`'`)t+=e[n++];else return{value:t,length:n+1}}else for(let n=1;n<e.length;n++)if(e[n]===`\\`)n++;else if(e[n]===`"`)try{return{value:JSON.parse(e.slice(0,n+1)),length:n+1}}catch{throw new q(t,`an escape the subset doesn't read in ${e.slice(0,n+1)}: it reads JSON's (\\" \\\\ \\n \\t \\uXXXX …)`)}throw new q(t,`a quoted string that isn't closed on its line (${e})`)}function Ci(e,t){if(e===`{}`)return{kind:`map`,line:t,entries:[]};if(e[0]===`"`||e[0]===`'`){let{value:n,length:r}=Si(e,t);if(e.slice(r).trim())throw new q(t,`text after a quoted string (${e.slice(r).trim()})`);return{kind:`scalar`,line:t,value:n}}if(e[0]===`[`&&e.endsWith(`]`)){let n=[],r=e.slice(1,-1).trim();for(;r;){let i;if(r[0]===`"`||r[0]===`'`){let e=Si(r,t);i=e.value,r=r.slice(e.length).trim()}else{let n=r.indexOf(`,`),a=(n<0?r:r.slice(0,n)).trim();if(!a)throw new q(t,`an empty item in ${e}`);i=xi(a,t,!0),r=n<0?``:r.slice(n)}if(n.push({kind:`scalar`,line:t,value:i}),r&&r[0]!==`,`)throw new q(t,`a list item followed by ${r[0]}, not a comma`);if(r=r.slice(1).trim(),!r&&e.slice(1,-1).trim().endsWith(`,`))throw new q(t,`an empty item at the end of ${e}`)}return{kind:`list`,line:t,items:n}}return{kind:`scalar`,line:t,value:xi(e,t,!1)}}function wi(e,t=1){let n=[];try{if(e.split(`
`).forEach((e,r)=>{let i=t+r;if(!e.trim())return;let a=e.length-e.trimStart().length;if(e.slice(0,a).includes(`	`))throw new q(i,`a tab in an indent: indent with spaces`);let o=e.trim();if(/^(---|\.\.\.)(\s|$)/.test(o))throw new q(i,`a second document (${o}): the frontmatter is one`);if(o[0]===`%`)throw new q(i,`a directive (${o}): the subset has none`);if(o[0]===`#`)throw new q(i,`a comment: the subset has none; say it in the prose or under a key`);n.push({line:i,indent:a,text:o})}),!n.length)return{node:{kind:`map`,line:t,entries:[]}};let r=0,i=e=>e.text===`-`||e.text.startsWith(`- `),a=e=>i(n[r])?s(e):c(e),o=(e,t,o,c)=>{let l=n[r];if(e){if(l&&l.indent>o)throw new q(l.line,`a value over two lines, or indented under a value: the subset reads a value on one line`);return Ci(e,t)}return l&&l.indent>o?a(l.indent):l&&c&&l.indent===o&&i(l)?s(o):{kind:`scalar`,line:t,value:null}},s=e=>{let t=[],s=n[r].line;for(;r<n.length&&n[r].indent===e&&i(n[r]);){let i=n[r],s=i.text.slice(1).trimStart(),c=e+i.text.length-s.length;s&&(/^-( |$)/.test(s)||/^[^"'[{][^]*?(: |:$)/.test(s))?(n[r]={line:i.line,indent:c,text:s},t.push(a(c))):(r++,t.push(o(s,i.line,e,!1)))}return{kind:`list`,line:s,items:t}},c=e=>{let t=[],a=n[r].line;for(;r<n.length&&n[r].indent===e;){let{line:a,text:s}=n[r];if(i(n[r]))throw new q(a,`a list item where a key was expected`);if(s[0]===`?`)throw new q(a,`a complex key (?): keys are plain words`);let c=s.search(/: |:$/);if(c<0)throw new q(a,`no key: a line in a map is \`key: value\` (${s})`);let l=s.slice(0,c);if(l[0]===`"`||l[0]===`'`)throw new q(a,`a quoted key (${l}): keys are plain words`);if(/^[0-9]+$/.test(l))throw new q(a,`a key that is a number (${l}): keys are words`);if(!bi(l))throw new q(a,`a key the subset doesn't read (${l}): keys are plain words`);if(t.some(e=>e.key===l))throw new q(a,`the key ${l} is given twice`);r++,t.push({key:l,line:a,value:o(s.slice(c+1).trim(),a,e,!0)})}return{kind:`map`,line:a,entries:t}},l=a(n[0].indent);if(r<n.length)throw new q(n[r].line,`indented as no key above it is`);return{node:l}}catch(e){if(e instanceof q)return{problems:[{line:e.line,message:e.message}]};throw e}}function J(e){return e.kind===`scalar`?e.value:e.kind===`list`?e.items.map(J):Object.fromEntries(e.entries.map(e=>[e.key,J(e.value)]))}let Ti=/^sha256:[0-9a-f]{64}$/,Ei=/^[A-Za-z_][\w.-]*$/,Di=/^[a-z][a-z0-9+.-]*:\/\/[^\s()]+$/;function Oi(e){return Ti.test(e)?{kind:`hash`,ref:e}:Di.test(e)?{kind:`uri`,ref:e}:Ei.test(e)&&!e.startsWith(`sha256`)?{kind:`name`,ref:e}:null}function ki(e){if(typeof e!=`string`||!e.startsWith(`input(`)||!e.endsWith(`)`))return null;let t=e.slice(6,-1);return Ei.test(t)?t:null}new Map([...`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`].map((e,t)=>[e,t]));let Ai=(e,t,n)=>t===`>=`?e>=n:t===`>`?e>n:t===`<=`?e<=n:e<n,ji={">=":`<=`,">":`<`,"<=":`>=`,"<":`>`},Mi=e=>e&&!e.gate&&e.map?.kind!==`sample`&&e.map?.kind!==`midi`&&e.braid.kind===`list`&&e.braid.tokens.length===1&&e.braid.tokens[0].atom.kind===`mix`?e.braid.tokens[0].atom.exprs:null,Ni=(e,t)=>e.k===`num`?e.value:e.k===`ref`&&!e.ref.pick&&!e.ref.shift?t(e.ref.name):null;function Pi(e,t){let n=e=>e.k===`ref`&&!e.ref.pick&&!e.ref.slot&&e.level===void 0?e.ref:null,[r,i]=[n(e.a),n(e.b)],a=r?Ni(e.b,t):null;if(r&&a!==null&&t(r.name)===null)return{cell:r.name,shift:r.shift,op:e.op,edge:a};let o=i?Ni(e.a,t):null;return i&&o!==null&&t(i.name)===null?{cell:i.name,shift:i.shift,op:ji[e.op],edge:o}:null}let Fi=e=>({cell:e.name,shift:e.shift,...e.pick?{pick:e.pick}:{}});function Ii(e,t,n,r){let i=[],a=[],o=t;for(let t of e.k===`prod`?e.factors:[e])if(t.k===`num`)o*=t.value;else if(t.k===`ref`&&t.level===void 0&&(r||!t.ref.pick))i.push(Fi(t.ref));else if(t.k===`cmp`){let[e,r]=[Ni(t.a,n),Ni(t.b,n)],i=e===null||r===null?Pi(t,n):null;if(i)a.push(i);else if(e!==null&&r!==null)o*=+!!Ai(e,t.op,r);else return null}else return null;return i.length||a.length?{term:{factors:i,weight:o,...a.length?{gates:a}:{}}}:{constant:o}}let Li=e=>e.k===`ref`?!0:e.k===`sum`?e.items.some(e=>Li(e.e)):e.k===`prod`?e.factors.some(Li):e.k===`cmp`?Li(e.a)||Li(e.b):!1,Ri=(e,t,n)=>e.kind===`note`||e.kind===`rest`||e.kind===`choice`||e.kind===`ref`&&!e.pick&&!e.slot&&!e.values&&!e.voicing&&!e.transpose&&e.shift===0&&zi(e.name,t,n)||e.kind===`seq`&&e.layers.every(e=>e.every(e=>Ri(e.atom,t,n)));function zi(e,t,n){let r=t.get(e);if(!r||n.has(e)||n.size>256)return!1;if(Wi(r)!==null)return!0;if(Mi(r))return Hi(e,t,n)!==null;if(!Bi(e,t,n))return!1;if(r.map&&(r.map.kind===`amp`||r.map.kind===`db`||r.map.kind===`lin`))return!0;let i=/* @__PURE__ */ new Set([...n,e]),a=e=>e.kind===`ref`?zi(e.name,t,i):e.kind===`seq`&&e.layers.some(e=>e.some(e=>a(e.atom)));return r.braid.kind===`list`&&r.braid.tokens.some(e=>a(e.atom))}function Bi(e,t,n=/* @__PURE__ */ new Set){let r=t.get(e);if(!r||r.gate||r.over||Object.keys(r.params).some(e=>vn.has(e))||n.size>256)return!1;if(Mi(r))return Hi(e,t,n)!==null;if(r.map&&r.map.kind!==`lin`&&r.map.kind!==`amp`&&r.map.kind!==`db`)return!1;if(r.braid.kind===`noise`||r.braid.kind===`wave`)return!!r.step&&!r.step.whole;let i=/* @__PURE__ */ new Set([...n,e]);return r.braid.kind===`list`&&r.braid.tokens.length>0&&r.braid.tokens.every(e=>Ri(e.atom,t,i))}let Vi=e=>e?.map?.kind===`adsr`;function Hi(e,t,n=/* @__PURE__ */ new Set){let r=Mi(t.get(e));if(!r||r.length!==1||n.has(e))return null;let i=r[0],a=Ki(i,t),o=a.k===`sum`?a.items:[{e:a,sign:1}],s=[],c=0,l=r=>Gi(t,r,/* @__PURE__ */ new Set([...n,e]));for(let e of o){let t=Ii(e.e,e.sign,l,a.k===`sum`);if(!t)return null;`term`in t?s.push(t.term):c+=t.constant}if(!s.length)return Li(i)?{terms:s,constant:c}:null;let u=s[0];if(i.k!==`sum`&&s.length===1&&u.factors.length===1&&u.weight===1&&c===0&&!u.gates)return null;let d=/* @__PURE__ */ new Set([...n,e]),f=(e,n)=>Vi(t.get(e.cell))?!e.shift&&!e.pick:n?Bi(e.cell,t,d):zi(e.cell,t,d);return s.every(e=>e.factors.every(t=>f(t,a.k===`sum`||e.factors.length===1))&&(e.gates??[]).every(e=>Bi(e.cell,t,d)))?{terms:s,constant:c}:null}function Ui(e,t,n,r=/* @__PURE__ */ new Set){let i=Mi(t.get(e));if(!i||i.length!==1||r.has(e)||Hi(e,t)!==null)return null;let a=i[0];if(a.k!==`prod`)return null;let o=/* @__PURE__ */ new Set([...r,e]),s=!1;for(let e of a.factors){if(e.k===`num`)continue;if(e.k!==`ref`)return null;let r=t.get(e.ref.name);if(!r)return null;if(!(qi(e)&&Wi(r)!==null)&&!(qi(e)&&Hi(e.ref.name,t)!==null)){if(Mi(r)){if(!Ui(e.ref.name,t,n,o))return null;s=!0}else if(n(e.ref.name))return null;else(!r.map||r.map.kind!==`amp`&&r.map.kind!==`db`&&r.map.kind!==`adsr`&&r.map.kind!==`lin`)&&(s=!0)}}return s?a:null}function Wi(e){if(!e||e.off||e.gate||e.step||e.over||e.map||e.base||e.tonic||e.env||e.pitch||e.shift!==null||e.stride!==null||e.bound!==null||Object.keys(e.params).length||e.braid.kind!==`list`||e.braid.tokens.length!==1)return null;let t=e.braid.tokens[0];return t.atom.kind!==`note`||t.atom.pitched||t.atom.alter!==0||t.repeat!==1||t.subdivide!==1||t.elongate!==1||t.chance!==void 0||t.level!==void 0?null:t.atom.value}function Gi(e,t,n=/* @__PURE__ */ new Set){let r=e.get(t);if(!r||r.step||n.has(t))return null;let i=Wi(r);if(i!==null)return i;let a=Hi(t,e);if(!a)return null;let o=/* @__PURE__ */ new Set([...n,t]),s=a.constant;for(let t of a.terms){if(t.gates)return null;let n=t.weight;for(let r of t.factors)n*=(r.pick?null:Gi(e,r.cell,o))??NaN;if(Number.isNaN(n))return null;s+=n}return Math.round(s*1e9)/1e9}function Ki(e,t){if(e.k===`num`)return e;if(e.k===`sum`)return{...e,items:e.items.map(e=>({...e,e:Ki(e.e,t)}))};if(e.k===`prod`)return{...e,factors:e.factors.map(e=>Ki(e,t))};if(e.k===`cmp`)return{...e,a:Ki(e.a,t),b:Ki(e.b,t)};let n=qi(e)?Wi(t.get(e.ref.name)):null;return n===null?e:{k:`num`,value:n,span:e.ref.span}}let qi=e=>!e.ref.pick&&!e.ref.slot&&!e.ref.shift&&!e.ref.degree&&!e.ref.transpose&&e.level===void 0,Ji=/[A-Za-z_][A-Za-z0-9_]*/y,Yi=/-?[0-9]+/y,Xi=/-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)\.\.-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)\s*\*\s*&/y,Zi=/-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)/y,Qi=4096;var $i=class extends Error{col;len;constructor(e,t,n=1){super(e),this.col=t,this.len=n}};function ea(e,t){let n=e[0];for(let r of e)r.start<=t&&(n=r);return{line:n.line,col:t-n.start+1}}var ta=class e{text;line;offset;lambdas;parts;warnings;depth;body;holes;i=0;frees=[];constructor(e,t,n=0,r=[],i=[{line:t,start:0}],a=[],o=0,s,c=[]){this.text=e,this.line=t,this.offset=n,this.lambdas=r,this.parts=i,this.warnings=a,this.depth=o,this.body=s,this.holes=c}strikes;moving;within(t,n,r=this.depth){let i=new e(t,this.line,this.offset+n,this.lambdas,this.parts,this.warnings,r,this.body,this.holes);return this.strikes&&(i.strikes=this.strikes),this.moving&&(i.moving=this.moving),i}movingRef(){if(!this.moving||this.peek()!==`&`)return null;let e=/^&([A-Za-z_][A-Za-z0-9_]*)(?![A-Za-z0-9_])/.exec(this.text.slice(this.i));return!e||!this.moving.has(e[1])?null:(this.i+=e[0].length,e[1])}warn(e,t,n){this.warnings.push({severity:`warning`,message:e,span:{...this.place(t),len:n}})}place(e){return{...ea(this.parts,e+this.offset),len:Math.max(1,this.i-e)}}skipSpace(){for(;this.i<this.text.length&&/\s/.test(this.text[this.i]);)this.i++}done(){return this.skipSpace(),this.i>=this.text.length}peek(){return this.text[this.i]??``}span(e){return this.place(e)}fail(e,t=this.i,n=1){throw new $i(e,t+this.offset,n)}match(e){e.lastIndex=this.i;let t=e.exec(this.text);return t?(this.i+=t[0].length,t[0]):null}ident(e){let t=this.match(Ji);return t===null&&this.fail(`Expected ${e}`),t}free(e,t=e.name,n){if(!this.text.startsWith(`free(`,this.i))return this.builtHole(e)||(this.refuseCell(e),null);let r=this.i;e.fixed&&this.fail(`${e.form}: a number, not free(…) — ${e.fixed}`,r,5);let i=e.key??`param`,a=Xe(this,i,!!e.units,{...i===`param`?{param:t}:{},...n===void 0?i===`choice`?{sets:t}:{}:{sets:n},...e.whole?{whole:!0}:{},...e.moves?{played:!0}:{}}),o=this.i-r;return a.text!==void 0&&i!==`choice`&&this.fail(`free("…") is a text, for spell(…) and meter(…): ${e.form} takes free(v, lo..hi)`,r,o),e.whole&&!e.rounds&&![a.lo,a.hi].every(Number.isInteger)&&this.fail(`${e.form} takes a whole number: free(…)'s range whole — free(${Math.round(a.value)}, ${Math.floor(a.lo)}..${Math.ceil(a.hi)})`,r,o),(e.min!==void 0&&a.lo<e.min||e.max!==void 0&&a.hi>e.max)&&this.fail(`${e.form}: free(…) moves within ${e.min??`…`}..${e.max??`…`} — free(${a.value}, ${Math.max(a.lo,e.min??a.lo)}..${Math.min(a.hi,e.max??a.hi)})`,r,o),a}builtHole(e){if(!e.fills||this.peek()!==`&`)return null;let t=/^&([A-Za-z_][A-Za-z0-9_]*)(?![A-Za-z0-9_[:^<>$.*/(])/.exec(this.text.slice(this.i));if(!t)return null;let n=this.i;this.i+=t[0].length,this.holes.push({from:this.offset+n,to:this.offset+this.i,ref:{name:t[1],pick:null,shift:0,span:this.span(n)},form:e.form});let r=e.fills.placeholder;return{key:`param`,value:r,unit:``,lo:r,hi:r,span:this.span(n)}}freeNumber(e,t,n){let r=this.free(e,t,n);return r===null?null:e.whole?Math.round(r.value):r.value}refuseCell(e){Xi.lastIndex=this.i;let t=Xi.test(this.text);if(!t&&(this.peek()!==`&`||e.moves))return;let n=Math.max(1,/^[^\s,)\]]*/.exec(this.text.slice(this.i))[0].length),r=t?`a range moved by cells`:`a cell`;this.fail(e.fills?`${e.form} is read as the piece is built: a number, a cell that is one number, or free(v, lo..hi), whose slider compiles it again — ${r} moves only a number read while the piece plays (decision 078)${e.plays?`; here a cell named alone is read ${e.plays}: write &m [${t?`&k * .5 + .5`:`&k[>>1] + 0`}], then &m`:``}`:e.cell.startsWith(`no: read as the piece is built`)?`${e.form} is read as the piece is built: a number, or free(v, lo..hi), whose slider compiles it again — ${r} moves only a number read while the piece plays (decision 078)`:`${e.form} takes a number, or free(v, lo..hi), and ${r} isn't read here: ${e.cell.replace(/^no: /,``)} (decision 078)`,this.i,n)}int(e,t,n){let r=this.freeNumber(t,n);if(r!==null)return r;let i=this.match(Yi);return i===null&&this.fail(`Expected ${e}`),parseInt(i,10)}num(e,t,n){let r=this.freeNumber(t,n);if(r!==null)return{value:r,alter:0};let i=this.match(Zi);i===null&&this.fail(`Expected ${e}`);let a=parseFloat(i);if(this.peek()===`/`&&/[0-9.]/.test(this.text[this.i+1]??``)){this.i++;let e=this.match(Zi);(e===null||parseFloat(e)===0)&&this.fail(`a fraction needs a denominator, like 9/8`),a/=parseFloat(e)}let o=0;for(;this.peek()===`#`||this.peek()===`b`;)o+=this.text[this.i++]===`#`?1:-1;return{value:a,alter:o}}noteName(){let e=this.match(/[A-G](?:#|b)?(?:-?[0-9]+)?(?![A-Za-z0-9_])/y);return e===null?null:lt(e)}expect(e,t){this.peek()!==e&&this.fail(`Expected ${t}`),this.i++}lambda(){let e=this.i;this.depth>=32&&this.fail(`Unnamed cells &( … ) nest 32 deep at most: name the inner ones (&env …) and refer to them`,e-1,2);let t=0,n=-1;for(let r=e;r<this.text.length;r++)if(this.text[r]===`(`)t++;else if(this.text[r]===`)`&&--t===0){n=r;break}n<0&&this.fail(`')' to close &( … )`,e);let r=`λ${this.line}_${e+this.offset}`;this.body||this.fail(`An unnamed cell &( … ) here has no parser for its body`,e-1,2);let i=this.within(this.text.slice(e+1,n),e+1,this.depth+1),a=this.body(i,{name:r,pick:null,shift:0,span:{...ea(this.parts,e+this.offset-1),len:n-e+2}});return this.lambdas.push({...a,lambda:this.text.slice(e+1,n).trim()}),this.i=n+1,r}ref(e){let t=this.i;this.expect(`&`,e);let n=this.peek()===`(`?this.lambda():this.ident(`a name after &`);if(!n.startsWith(`λ`)&&this.peek()===`.`&&/[a-z]/.test(this.text[this.i+1]??``))return this.i++,{name:n,pick:null,shift:0,digit:this.ident(`a digit's name after &${n}., like &${n}.beat`),span:this.span(t)};let r=null,i=0;if(this.peek()===`[`){this.i++,this.skipSpace();let e=this.match(/<<|>>/y);if(e){this.skipSpace();let a=this.freeNumber(L.turn),o=a===null?this.match(/[0-9]+/y):String(a);return i=(e===`<<`?-1:1)*(o===null?1:parseInt(o,10)),this.skipSpace(),this.expect(`]`,`']' to close &${n}[${e}…]`),{name:n,pick:r,shift:i,...this.transposition(n),span:this.span(t)}}let a=this.match(/[a-z][A-Za-z]*(?=\s*\])/y);if(a!==null)return this.skipSpace(),this.expect(`]`,`']' to close &${n}[${a}]`),{name:n,pick:r,shift:i,slot:a,...this.transposition(n),span:this.span(t)};let o=this.peek()===`$`&&(this.i++,this.skipSpace(),1)?{abs:!0}:{},s=()=>{let e=this.freeNumber(L.pick);return e===null?this.match(Yi):String(e)},c=s();if(this.skipSpace(),this.peek()===`:`){this.i++,this.skipSpace();let e=s();this.skipSpace();let t=null;if(this.peek()===`:`){this.i++,this.skipSpace();let e=this.i,n=s();n!==null&&parseInt(n,10)===0&&this.fail(`A slice step of 0 never moves`,e,n.length),t=n===null?null:parseInt(n,10),this.skipSpace()}r={kind:`slice`,from:c===null?null:parseInt(c,10),to:e===null?null:parseInt(e,10),...t===null?{}:{step:t},...o}}else c===null&&this.fail(`Expected an index like &${n}[0] (&${n}[$0] as written), or a slice like &${n}[1:]`),r={kind:`at`,i:parseInt(c,10),...o};this.expect(`]`,`']' to close &${n}[…]`)}else if((this.peek()===`+`||this.peek()===`-`)&&/[0-9]/.test(this.text[this.i+1]??``)){let e=this.peek(),r=/[0-9]+/.exec(this.text.slice(this.i+1))[0];this.fail(`&${n}${e}${r}: write &${n}^${e===`-`?`-`:``}${r} to move it by its table's steps (in a braid; ^$${e===`-`?`-`:``}${r}: by semitones), &${n} ${e} ${r} to add pitch (in a mix), &${n}[${e===`-`?`<<`:`>>`}${r===`1`?``:r}] to shift it, or &${n}[…] to pick from it`,t,this.i-t+1+r.length)}return{name:n,pick:r,shift:i,...this.transposition(n),span:this.span(t)}}rejectTap(e){if(this.peek()!==`:`)return;let t=/^(?:(?:pulse|beat)(?:\*\d+)?|\d+[nt]\.?|\d*m)(?![\w.])/.exec(this.text.slice(this.i+1));if(!t)return;let n=this.text.slice(e,this.i+1+t[0].length);this.fail(`${n} is a meter's tap, which only step= reads (step=${n}): here it names no cell`,e,n.length)}cellRef(e,t,n=!1){let r=this.i,i=this.ref(e);n||this.rejectTap(r);let a=this.text.lastIndexOf(`^`,this.i-1);return a>=r&&a>this.text.lastIndexOf(`)`,this.i-1)&&this.warn(`${this.text.slice(r,this.i)} ${t}: ^ and ^$ move a cell a braid plays (and base=&cell^n, a copy, and a gate's play=&cell^n); here it is the cell itself, so the move is ignored`,a,this.i-a),i}transposition(e){if(this.peek()!==`^`)return{};let t=this.i;this.i++;let n=this.peek()===`$`;n&&this.i++;let r=this.freeNumber(L.move),i=r===null?this.match(/-?[0-9]+/y):String(r);i===null&&this.fail(`&${e}^n moves it n steps of its table (&${e}^1, a degree up), &${e}^$n n semitones (&${e}^$7, &${e}^$-12)`,t,1),this.peek()===`.`&&/[0-9]/.test(this.text[this.i+1]??``)&&this.fail(`&${e}${this.text.slice(t,this.i)}…: ^ takes a whole number of steps (&${e}^1, &${e}^$-12)`,t,this.i-t+1+/^[0-9]+/.exec(this.text.slice(this.i+1))[0].length),this.peek()===`^`&&this.fail(`&${e}${this.text.slice(t,this.i)}^…: one ^ per reference; nest with degree(…): degree(&${e}${this.text.slice(t,this.i)}, n)`,this.i,1);let a=parseInt(i,10);return a?n?{transpose:a}:{degree:a}:{}}atBoundary(){let e=this.peek();return e===``||/\s/.test(e)}};function na(e){let t=!1;for(let n=0;n<e.length;n++){let r=e[n];if(r===`"`)t=!t;else if(!t&&r===`/`&&e[n+1]===`/`)return e.slice(0,n);else if(!t&&r===`#`&&(n===0||/\s/.test(e[n-1])))return e.slice(0,n)}return e}new Map(Object.values(L).flatMap(e=>e.fills?[[e.form,e]]:[]));let ra=e=>e.over===null&&(e.braid.kind===`blank`&&(e.name===`fifths12TET`||e.map?.kind===`edo`)||e.map?.kind===`ratios`),ia=e=>ra(e)?null:e.over?.name??`fifths12TET`,aa=e=>e.map?.kind===`ratios`&&e.braid.kind===`list`?Math.max(1,e.braid.tokens.length-1):(e.map?.kind===`edo`?e.map.steps:null)??12,oa=(e,t,n=0)=>{let r=e.get(t);if(!r||n>64)return 12;if(ia(r)===null)return aa(r);let i=r.braid;return i.kind===`scan`?i.steps.length:i.kind===`wave`||i.kind===`noise`?i.n:i.kind===`list`?i.tokens.reduce((e,t)=>e+kn(t.atom).reduce((e,t)=>e+(t.kind===`note`?1:t.kind===`chord`?t.notes.length:0),0),0):oa(e,ia(r),n+1)},sa=(e,t)=>{let n=e=>({atom:e,repeat:1,subdivide:1,elongate:1}),r=e=>n({kind:`note`,value:e,alter:0}),i=t.braid,a=ia(t);return a===null?Array.from({length:aa(t)},(e,t)=>r(t)):i.kind===`list`?i.tokens.map(({atom:e,repeat:t,subdivide:n,elongate:r,chance:i,chanceFrom:a,subdivideBy:o,level:s})=>({atom:e,repeat:t,subdivide:n,elongate:r,...i===void 0?{}:{chance:i},...a===void 0?{}:{chanceFrom:a},...o===void 0?{}:{subdivideBy:o},...s===void 0?{}:{level:s}})):i.kind===`scan`?ct(i.steps).positions.map(r):i.kind===`wave`?Ut(i.shape,i.n,i.range).map(r):i.kind===`noise`?Kt(i.color,i.n,t.seed??0,i.step,i.range,i.from).map(r):Array.from({length:oa(e,a)},(e,t)=>r(t))},ca=(e,t,n=0)=>la(e,t,n).reduce((e,t)=>e+t,0),la=(e,t,n)=>sa(e,t).map(t=>{let r=t.atom.kind===`ref`&&n<16?e.get(t.atom.name):void 0,i=1;if(r&&t.atom.kind===`ref`){let a=la(e,r,n+1),o=t.atom.pick?ze(a.length,t.atom.pick,r.shift??0):null;i=t.atom.pick?o?.reduce((e,t)=>e+a[t],0)??1:a.reduce((e,t)=>e+t,0)}return i*t.elongate*t.repeat}),ua=e=>!!e&&e.map?.kind!==`sample`&&e.map?.kind!==`midi`&&e.braid.kind===`list`&&e.braid.tokens.length===1&&e.braid.tokens[0].atom.kind===`mix`,da=(e,{decls:t})=>!!e&&!bn(e)&&e.braid.kind===`list`&&e.braid.tokens.length>0&&e.braid.tokens.every(e=>e.atom.kind===`ref`&&wn(t.get(e.atom.name)?.params??{})),fa=(e,{decls:t,rateOf:n})=>{if(!e.step||e.step.kind===`driven`||e.step.kind===`tap`||e.braid.kind===`list`&&e.braid.figure)return null;let r=n(e.step);return r===null?null:e.step.whole?r:r/Math.max(1,ca(t,e))},pa=(e,{decls:t})=>e.over?t.get(e.over.name):void 0,ma=(e,{decls:t})=>{let n=typeof e.params.play==`string`?t.get(e.params.play):void 0;return!!n&&typeof n.params.write==`string`&&ua(t.get(n.params.write))},ha=e=>t=>{let n=e.decls.get(t);return!!n&&(!!n.gate||bn(n)||da(pa(n,e),e)||ma(n,e)||(fa(n,e)??0)>=20)};[{sort:`signal`,is:`A sound parameter (s=, lpf= …): a voice.`,example:[`&lead s=saw loop=C4`],holds:e=>bn(e)},{sort:`pitch`,is:`A product with no sound in it and a pitch: notes with their levels (decision 087). In a product with a sound it is its own product, as written in parentheses: [&cycle * &glass] plays [(&notes * &level) * &glass].`,example:[`&notes step=2 0 4`,`&level map=amp step=2 1 .5`,`&cycle [&notes * &level]`],holds:(e,t)=>Ui(e.name,t.decls,ha(t))!==null},{sort:`signal`,is:`A mix: an instrument.`,example:[`&a s=saw loop=C4`,`&b s=sine loop=C3`,`&organ [&a, &b]`],holds:(e,{decls:t})=>ua(e)&&Hi(e.name,t)===null},{sort:`signal`,is:`A pattern read through a kit (a table of voices).`,example:[`&bd s=sine loop=A1`,`&hh s=white`,`&kit &bd &hh`,`&drums over=&kit step=4 0 1 0 1`],holds:(e,t)=>da(pa(e,t),t)},{sort:`signal`,is:`A read head of a sound tape (a tape that records a mix).`,example:[`&lead s=saw loop=C4`,`&mix [&lead]`,`&tape write=&mix step=1 length=4`,`&head read=&tape at=1`],holds:ma},{sort:`wave`,is:`A braid turning at an audio rate (20 Hz and up) with no sound of its own. Alone in a product it is the sound (a waveform); in a pitch sum, or beside a sound, a pitch that moves at audio rate (FM). One that plays as a voice in the piece is a sound everywhere.`,example:[`&square loop=220 0 1`],holds:(e,t)=>(fa(e,t)??0)>=20},{sort:`volume`,is:`map=amp, map=db or map=adsr (an envelope).`,example:[`&accent map=amp step=2 1 .5`],holds:e=>e.map?.kind===`amp`||e.map?.kind===`db`||e.map?.kind===`adsr`},{sort:`plain`,is:`A cell that is one number and nothing else (decision 088): named in a mix it is that number, a gain in a product, semitones in a sum.`,example:[`&vol .5`],holds:e=>Wi(e)!==null},{sort:`plain`,is:`A sum of values (decision 079): in a product a level, its weighted sum held at 0 below (decisions 088, 151).`,example:[`&a map=amp step=1 1 .2`,`&b map=amp step=2 1 0`,`&fade [&a * .7 + &b * .3]`],holds:(e,{decls:t})=>ua(e)&&Hi(e.name,t)!==null},{sort:`plain`,is:`ramp: as a number, it takes its operator's sort — a volume in a product, a pitch in a sum.`,example:[`&swell ramp loop=.25 .2 1`],holds:e=>e.map?.kind===`lin`},{sort:`pitch`,is:`Anything else: a melody, a cell reading a table, a loop below hearing (a vibrato). In semitones.`,example:[`&vibrato loop=5 0 .1 -.1`],holds:()=>!0}].map(e=>P(`sort`,e.sort,e.is,[e.example[e.example.length-1]],`mix.md`)),Object.fromEntries(Object.entries(U).map(([e,t])=>[e,t.help]));let ga={sine:`sine`,tri:`triangle`,triangle:`triangle`,saw:`sawtooth`,sawtooth:`sawtooth`,square:`square`,pulse:`square`,white:`white`,pink:`pink`,brown:`brown`},_a=e=>`${e}= is gone: an envelope is a cell — in the mix, &theme * &(map=adsr .01 .3 .5 .4) * &lead, or an instrument, &lead [&(map=adsr .01 .3 .5 .4) * &saw]; on the envelope, its slots by name: &(map=adsr attack=.01 decay=.3 sustain=.5 release=.4)`,va=e=>`${e}= is gone: a pitch drop is a pitch shape, an envelope in semitones — penv=30 pdec=.04 is pitch=0..30 * &(map=adsr 0 .04 0 0)`,ya={attack:_a(`attack`),decay:_a(`decay`),sustain:_a(`sustain`),release:_a(`release`),penv:va(`penv`),pdec:va(`pdec`)};[...lr.adsr];let ba=[{note:35,name:`acousticbassdrum`,aliases:[]},{note:36,name:`bd`,aliases:[`kick`,`kd`,`bassdrum`]},{note:37,name:`rim`,aliases:[`rs`,`sidestick`]},{note:38,name:`sd`,aliases:[`snare`,`acousticsnare`]},{note:39,name:`cp`,aliases:[`clap`,`handclap`]},{note:40,name:`electricsnare`,aliases:[]},{note:41,name:`lt`,aliases:[`lo`,`lowfloortom`]},{note:42,name:`hh`,aliases:[`ch`,`closedhihat`]},{note:43,name:`highfloortom`,aliases:[]},{note:44,name:`ph`,aliases:[`pedalhihat`]},{note:45,name:`mt`,aliases:[`tom`,`mid`,`lowtom`]},{note:46,name:`oh`,aliases:[`openhihat`]},{note:47,name:`lowmidtom`,aliases:[]},{note:48,name:`ht`,aliases:[`hi`,`himidtom`]},{note:49,name:`cr`,aliases:[`crash`,`crashcymbal`]},{note:50,name:`hightom`,aliases:[]},{note:51,name:`rd`,aliases:[`ride`,`ridecymbal`]},{note:52,name:`chinesecymbal`,aliases:[]},{note:53,name:`ridebell`,aliases:[]},{note:54,name:`tb`,aliases:[`tambourine`]},{note:55,name:`splashcymbal`,aliases:[]},{note:56,name:`cb`,aliases:[`cowbell`]},{note:57,name:`crashcymbaltwo`,aliases:[]},{note:58,name:`vibraslap`,aliases:[]},{note:59,name:`ridecymbaltwo`,aliases:[]},{note:60,name:`hibongo`,aliases:[]},{note:61,name:`lowbongo`,aliases:[]},{note:62,name:`mutehiconga`,aliases:[]},{note:63,name:`openhiconga`,aliases:[]},{note:64,name:`lowconga`,aliases:[]},{note:65,name:`hightimbale`,aliases:[]},{note:66,name:`lowtimbale`,aliases:[]},{note:67,name:`highagogo`,aliases:[]},{note:68,name:`lowagogo`,aliases:[]},{note:69,name:`cabasa`,aliases:[]},{note:70,name:`sh`,aliases:[`maracas`]},{note:71,name:`shortwhistle`,aliases:[]},{note:72,name:`longwhistle`,aliases:[]},{note:73,name:`shortguiro`,aliases:[]},{note:74,name:`longguiro`,aliases:[]},{note:75,name:`claves`,aliases:[`clave`]},{note:76,name:`hiwoodblock`,aliases:[]},{note:77,name:`lowwoodblock`,aliases:[]},{note:78,name:`mutecuica`,aliases:[]},{note:79,name:`opencuica`,aliases:[]},{note:80,name:`mutetriangle`,aliases:[]},{note:81,name:`opentriangle`,aliases:[]}];new Map(ba.flatMap(({note:e,name:t,aliases:n})=>[t,...n].map(t=>[t,e]))),new Map(ba.map(({note:e,name:t})=>[e,t])),2**({cents:.5,db:.1,seconds:25e-5,silent:1e-5}.cents/1200)-1,[...Cn];let xa=`[&pop + &(map=style harm=.05 mood=-.2)] ± .1`,Sa=/[-+]?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)(?![0-9.])/y;function Ca(e){let t=e.i;e.expect(`[`,`a style as a sum, ${xa}`);let n=[];for(;e.skipSpace(),n.push(wa(e)),e.skipSpace(),e.peek()===`+`;)e.i++;e.expect(`]`,`'+' and another term, or ']' to close the sum: ${xa}`),n.length<2&&e.fail(`A style as a sum has two terms or more, a style and what moves it: ${xa}`,t,e.i-t);let r=/\s*(?:±|\+-)\s*/y,i;if(e.match(r)!==null){let t=e.i,n=e.match(Sa);n!==null&&parseFloat(n)>=0||e.fail(`± r: how far the area reaches from the sum on every axis, a number 0 or more: ${xa}`,t,1),i=parseFloat(n)}return e.atBoundary()||e.fail(`Unexpected '${e.peek()}' after a style's sum: ${xa}`),{terms:n,...i===void 0?{}:{reach:i},span:e.place(t)}}function wa(e){if(!e.text.startsWith(`&(`,e.i))return e.peek()!==`&`&&e.fail(`a term of a style's sum is a style cell, &pop, or an offset, &(map=style harm=.05): ${xa}`),{ref:e.cellRef(`a style cell, like &pop`,`in a style's sum`)};let t=e.i;e.i+=2,e.skipSpace(),e.match(/map=style(?=[\s)])/y)===null&&e.fail(`an offset is a style of the axes it moves, &(map=style harm=.05): ${xa}`);let n={};for(;e.skipSpace(),e.peek()!==`)`;){let t=e.i,r=e.match(/[A-Za-z_]+(?==)/y);r!==null&&K.includes(r)||e.fail(`an offset names the axes it moves (${K.join(` `)}), each a number: &(map=style harm=.05)`,t,Math.max(1,r?.length??1)),Object.hasOwn(n,r)&&e.fail(`${r}= is given twice`,t,r.length),e.i++;let i=e.match(Sa);i!==null&&/[\s)]/.test(e.peek())||e.fail(`${r}= in an offset is a number, ${r}=.05 or ${r}=-.05 (an area is the whole sum's, ± r after it)`,t,r.length),n[r]=parseFloat(i)}return e.i++,Object.keys(n).length||e.fail(`an offset moves an axis at least: &(map=style harm=.05)`,t,e.i-t),{offset:n}}let Ta=e=>Math.round(e*1e9)/1e9;function Ea(e,t){if(!e.some(e=>e.sum))return e;let n=new Map(e.map(e=>[e.name,e])),r=/* @__PURE__ */ new Map,i=/* @__PURE__ */ new Set,a=(e,n)=>void t.push({severity:`error`,message:e,span:n}),o=(e,t)=>{if(e.sum)return s(e,e.sum);let n=t.span;if(e.map?.kind!==`style`)return a(`&${e.name} is a term of a style's sum: a term is a style cell (&${e.name} map=style .3 .45 .55 .5)`,n),null;if(e.frees?.length||K.some(t=>e.paramCells?.[t]))return a(`&${e.name} is a term of a style's sum, and it moves: a sum of a slider or a moving axis is not yet a form (write an axis as a chain, bite=&bite with &bite [&${e.name}[bite] + .1])`,n),null;let r=e.braid.kind===`list`?e.braid.tokens.map(e=>e.atom.kind===`note`?e.atom.value:NaN):[];return r.length===G.length&&r.every(Number.isFinite)?r:null},s=(e,t)=>{let s=r.get(e.name);if(s!==void 0)return s;if(i.has(e.name))return a(`&${e.name}'s sum comes round to &${e.name} itself`,t.span),null;i.add(e.name);let c=G.map(()=>0),l=/* @__PURE__ */ new Set,u=!0;for(let e of t.terms)if(`offset`in e)for(let[t,n]of Object.entries(e.offset))c[K.indexOf(t)]+=n,l.add(t);else{let r=n.get(e.ref.name),i=r?o(r,t):null;i?K.forEach((e,t)=>{c[t]+=i[t],l.add(e)}):u=!1}i.delete(e.name);let d=K.filter(e=>!l.has(e));u&&d.length&&(a(`A style names every axis: no term of &${e.name}'s sum names ${d.join(` `)} (a style cell names them all: ${xa})`,t.span),u=!1);let f=u?c.map((e,t)=>Ta(Math.min(G[t].range[1],Math.max(G[t].range[0],e)))):null;return r.set(e.name,f),f};return e.map(e=>{if(!e.sum)return e;let{sum:t}=e,r=t.terms.flatMap(e=>`ref`in e?[e.ref.name]:[]),i=s(e,t),a=(i??ur).map(e=>({atom:{kind:`note`,value:e,alter:0},repeat:1,subdivide:1,elongate:1,span:t.span}));return{...e,sum:{...t,unknown:i?[]:t.terms.flatMap(e=>`ref`in e&&!n.has(e.ref.name)?[e.ref]:[]),...i?{value:i}:{}},braid:{kind:`list`,tokens:a},...t.reach===void 0?{}:{reach:Object.fromEntries(K.map(e=>[e,t.reach]))},valueReads:[.../* @__PURE__ */ new Set([...e.valueReads??[],...r])]}})}RegExp(`\\b(${K.join(`|`)})=(-?[0-9]*\\.?[0-9]+)\\s*(?:±|\\+-)\\s*([0-9]*\\.?[0-9]+)(?![0-9.])(?!\\s*\\*)`,`g`);let Da=/^&([A-Za-z_][A-Za-z0-9_]*)(?=\s|$)/,Oa=/&([A-Za-z_][A-Za-z0-9_]*)/g,ka=/[+*,[]\s*$/;function Aa(e){let t=[],n=null;return e.split(`
`).forEach((e,r)=>{let i=jr(e)[0];if(n??={written:[],code:[],line:r+1},n.written.push(e),n.code.push(i),ka.test(i))return;let a=n.code.join(` `).trim().split(/\s+/).join(` `);a&&t.push(ja(a,n.written.join(`
`),n.line)),n=null}),t}function ja(e,t=e,n=0){let r=Ar(e);if(r!==void 0)return{name:null,from:r,reads:[],written:t,code:e,line:n};let i=Da.exec(e),a=i?[...new Set([...e.slice(i[0].length).matchAll(Oa)].map(e=>e[1]))]:[];return{name:i?.[1]??null,reads:a,written:t,code:e,line:n}}function Ma(e,t){let n=Aa(e),r=Na(n.flatMap(e=>e.from?.kind===`signature`?[{line:e,sig:e.from}]:[]),e=>e.sig),i=r.find(e=>e.sig.names.includes(`&${t}`));if(!i)return null;if(r.length===1)return e;let{line:a,sig:o}=i,s=o.main?o.main.slice(1):null,c=/* @__PURE__ */ new Map;for(let e of n)if(e.name)c.set(e.name,e);else if(e.from?.kind===`use`)for(let t of e.from.names??[])c.set(t.slice(1),e);let l=e=>e.from?.kind===`use`?[...e.code.slice(e.code.search(/\sfrom\s/)).matchAll(Oa)].map(e=>e[1]):e.reads,u=/* @__PURE__ */ new Set,d=/* @__PURE__ */ new Set;for(let e=[...o.names,...o.optional].map(e=>e.slice(1));e.length;){let t=e.shift();if(d.has(t)||t===s)continue;d.add(t);let n=c.get(t);n&&!u.has(n)&&(u.add(n),e.push(...l(n)))}return[a.written.trim(),...n.filter(e=>u.has(e)).map(e=>e.written)].join(`
`)}function Na(e,t=e=>e){let n=/* @__PURE__ */ new Set;return e.filter(e=>{let r=t(e),i=JSON.stringify([r.names,r.optional,r.main]);return!n.has(i)&&(n.add(i),!0)})}let Pa=e=>e.split(`
`).flatMap(e=>{let t=Ar(jr(e)[0].trim());return t?.kind===`signature`?t.names:[]});function Fa(e){for(let t of Aa(e))if(t.from?.kind===`signature`)return t.from;return null}let Ia=/^`{3,}\s*cells\s*$/m;function La(e){let t=[];for(let{key:n,line:r,value:i}of e.entries){let e=J(i);n!==`title`||typeof e==`string`&&e.trim()||t.push({line:r,message:`the title is ${JSON.stringify(e)}, not a text: title: "A name"`}),n===`description`&&typeof e!=`string`&&t.push({line:r,message:`the description is ${JSON.stringify(e)}, not a text: description: "What it is"`}),n===`tags`&&!(Array.isArray(e)&&e.every(e=>typeof e==`string`&&e.trim()))&&t.push({line:r,message:`the tags are ${JSON.stringify(e)}, not a list of names: tags: [genre:jazz, rhythm]`}),n===`tier`&&!(typeof e==`number`&&Number.isInteger(e)&&e>=1&&e<=9999)&&t.push({line:r,message:`the tier is ${JSON.stringify(e)}: a tier of the tutorial is a whole number, 1 to 9999`}),n===`trim`&&!(typeof e==`number`&&Number.isFinite(e)&&e>0)&&t.push({line:r,message:`the trim is ${JSON.stringify(e)}: the loudness check's gain is a number above 0, trim: .8 (npm run loudness)`}),n===`uses`&&!(Array.isArray(e)&&e.every(za))&&t.push({line:r,message:`the uses are ${JSON.stringify(e)}, not a lockfile: uses: a list of - id: gm_kit, hash: e2:…`}),n===`answers`&&!(Array.isArray(e)&&e.every(Ba))&&t.push({line:r,message:`the answers are ${JSON.stringify(e)}, not a lockfile's: answers: a list of - id: …, fill: …, args: a1:…, text: …`})}return t}function Ra(e){let t=e.split(/\r?\n/);if(t[0]!==`---`){if(!Ia.test(e))return{problems:[{line:1,message:"no frontmatter: a piece file starts with a line `---`, or holds a ```cells block"}]};let n=pi(t,0);return`problems`in n?n:{frontmatter:{},text:n.text,prose:n.prose,map:n.map,layout:n.layout,bare:!0}}let n=t.indexOf(`---`,1);if(n<0)return{problems:[{line:1,message:"the frontmatter is never closed: no second line `---`"}]};let r=wi(t.slice(1,n).join(`
`),2);if(`problems`in r)return r;let i=r.node;if(i.kind!==`map`)return{problems:[{line:i.line,message:"the frontmatter is a map (`title: …`, `tags: […]`)"}]};let a=pi(t,n+1),o=[...La(i),...`problems`in a?a.problems:[]];return`problems`in a||o.length?{problems:o.sort((e,t)=>e.line-t.line)}:{frontmatter:J(i),text:a.text,prose:a.prose,map:a.map,layout:a.layout}}function za(e){if(typeof e!=`object`||!e||Array.isArray(e))return!1;let t=e;return Object.keys(t).sort().join()===`hash,id`&&typeof t.id==`string`&&typeof t.hash==`string`}function Ba(e){if(typeof e!=`object`||!e||Array.isArray(e))return!1;let t=e;return Object.keys(t).sort().join()===`args,fill,id,text`&&[`id`,`fill`,`args`,`text`].every(e=>typeof t[e]==`string`)}function Va(e){if(e.peek()!==`:`)return;e.rejectTap(e.text.slice(0,e.i).search(/&[^\s:,[\]()*+&]*$/)),e.i++;let t=e.i;e.free(L.hitNumber);let n=e.match(/[0-9]+/y);if(n===null)return e.fail(`A hit is &bd:n:gain, its number first: &bd:0:.3`,t,1);if(parseInt(n,10)!==0&&e.fail(`&bd:${n} would be a pitched hit, ${n} up its table: not yet (write &bd:0:gain)`,t,n.length),e.peek()!==`:`)return;e.i++;let r=e.i,i=e.freeNumber(L.hit),a=i===null?e.match(/[0-9]*\.[0-9]+|[0-9]+/y):String(i);return a===null?e.fail(`A hit’s gain: a number, &bd:0:.3 (1 as it is)`,r,1):parseFloat(a)}function Ha(e,t,n=!1){let r=0,i=!1,a=[[]],o=``,s=()=>{o&&a[a.length-1].push(o),o=``};for(let n=t;n<e.length;n++){let t=e[n];if(t===`&`&&(i=!0),t===`[`||t===`(`){if(r++===0)continue}else if(t===`]`||t===`)`){if(--r===0)break}else if(r===1&&t===`|`)return!1;else if(r===1&&t===`,`){s(),a.push([]);continue}else if(r===1&&/\s/.test(t)){s();continue}o+=t}if(s(),!i)return!1;let c=e=>/^[*+(-]|[*+-]$/.test(e);if(n&&!a.every(e=>e.length===1&&Ua.test(e[0])))return!1;let l=a.some(e=>e.some(c)||e.some(e=>/^[^[]*\*/.test(e)));return!a.some(e=>e.length>1&&!e.some(c)||e.length===1&&(e[0].startsWith(`[`)||Wa.test(e[0])||!l&&!e[0].startsWith(`&`)&&!e[0].startsWith(`(`)))}let Ua=/^&[^\s!*@?/]+$/,Wa=/^&[^\s*]*[!@?]/;function Ga(e){e.i++;let t=[];for(;;){if(t.push(Ka(e,0)),e.skipSpace(),e.peek()===`,`){e.i++;continue}let n=e.peek();return(n===`[`||n===`&`)&&e.fail(`',' or ']' in the mix: a mix lists its terms with commas ([&a, &b]); one term is a product or a sum, its parts joined by * or +`,e.i,1),e.expect(`]`,`',' or ']' in the mix`),{kind:`mix`,exprs:t}}}function Ka(e,t){let n=e.i,r=[{e:qa(e,t),sign:1}];for(;;){e.skipSpace();let n=e.peek();if(n!==`+`&&n!==`-`)break;e.i++,r.push({e:qa(e,t),sign:n===`-`?-1:1})}return r.length===1?r[0].e:{k:`sum`,items:r,span:e.span(n)}}function qa(e,t){e.skipSpace();let n=e.i,r=[Ja(e,t)];for(;e.skipSpace(),e.peek()===`*`;)e.i++,r.push(Ja(e,t));return r.length===1?r[0]:{k:`prod`,factors:r,span:e.span(n)}}function Ja(e,t){e.skipSpace();let n=e.i;if(e.peek()===`(`){t>=32&&e.fail(`Parentheses in a mix nest 32 deep at most: name a part (&part [ … ]) and use it`,n),e.i++;let r=Ka(e,t+1);e.skipSpace();let i=e.match(/>=|<=|>|</y);if(i!==null){let a=Ka(e,t+1);return e.skipSpace(),e.expect(`)`,`')' to close the comparison`),{k:`cmp`,op:i,a:r,b:a,span:e.span(n)}}return e.expect(`)`,`')' to close the group`),r}if(e.peek()===`&`){let t=e.ref(`a cell, like &theme`),n=Va(e);return n===void 0?{k:`ref`,ref:t}:{k:`ref`,ref:t,level:n}}let r=e.free(L.gain);if(r!==null)return{k:`num`,value:r.value,span:e.span(n)};let i=e.match(Zi);return i===null?(e.match(/gate\(/y)&&e.fail(`gate(…) is planned but not built yet: for now a stepping term articulates, hold and ramp terms bend`,n,5),e.fail(`Expected a cell, a number or '(' here`)):{k:`num`,value:parseFloat(i),span:e.span(n)}}let Ya=RegExp(`(?:${Object.keys(nt).join(`|`)})(?![A-Za-z0-9_])`,`y`),Xa=[`degree`,`inverse`,`invert`,`drop`,`spread`],Za=/(degree|inverse|invert|drop|spread)\(/y,Qa=e=>Xa.some(t=>e.text.startsWith(`${t}(`,e.i)),$a={invert:`how many times the stack turns: its lowest tone up an octave of the table each time (−n: its highest down)`,drop:`which tone from the top drops an octave of the table (2: drop-2; 0: none)`,spread:`how many octaves of the table every other tone from the second goes up (1: an open voicing)`};function eo(e){let t=e.match(Za);if(t===null){let t=e.ref(`a cell like &motif`);return{kind:`ref`,name:t.name,pick:t.pick,shift:t.shift,...t.slot?{slot:t.slot}:{},...t.digit?{digit:t.digit}:{},...t.transpose?{transpose:t.transpose}:{},...t.degree?{values:{mul:1,add:t.degree}}:{}}}let n=t.slice(0,-1);e.skipSpace(),e.peek()!==`&`&&!Qa(e)&&e.fail(n===`degree`?`degree(&cell, n): a cell, then how many steps of its table up (−n down)`:n===`inverse`?`inverse(&cell): a cell, mirrored round 0`:`${n}(&cell, n): a cell, then ${$a[n]}`,e.i);let r=eo(e);e.skipSpace();let i=r.values??{mul:1,add:0},a=i,o=r.voicing??[];if(n===`degree`){e.expect(`,`,`',' then the steps: degree(&${r.name}, 1)`),e.skipSpace();let t=e.freeNumber(L.move),n=t===null?e.match(/[-+]?\s*[0-9]+(?![0-9.])/y):String(t);n===null&&e.fail(`degree(&${r.name}, n) moves it n whole steps of its table, a whole number: degree(&${r.name}, 1), degree(&${r.name}, -2)`,e.i),a={mul:i.mul,add:i.add+parseInt(n.replace(/\s+/g,``),10)}}else if(n===`inverse`)a={mul:i.mul===1?-1:1,add:-i.add};else{e.expect(`,`,`',' then ${$a[n]}: ${n}(&${r.name}, ${n===`drop`?2:1})`),e.skipSpace();let t=e.i,a=e.freeNumber(L.voicing,void 0,n),s=a===null?e.match(/[-+]?\s*[0-9]+(?![0-9.])/y):String(a);s===null&&e.fail(`${n}(&${r.name}, n): a whole number, ${$a[n]}`,e.i);let c=parseInt(s.replace(/\s+/g,``),10);n===`drop`&&c<0&&e.fail(`drop(&${r.name}, k) counts tones from the top, from 1: ${$a.drop}`,t,e.i-t),o=[...o,{kind:n,n:c,mul:i.mul}]}return e.skipSpace(),e.expect(`)`,`')' to close ${n}(…)`),{kind:`ref`,name:r.name,pick:r.pick,shift:r.shift,...r.slot?{slot:r.slot}:{},...r.digit?{digit:r.digit}:{},...r.transpose?{transpose:r.transpose}:{},...a.mul===1&&a.add===0?{}:{values:a},...o.length?{voicing:o}:{}}}let to={step:[[/\{/y,`{…} is Strudel's polymeter, which cells doesn't read: write each part as a line of its own, and each comes round at its own length`],[/\.(?![0-9.])/y,`A lone . is Strudel's grouping, which cells doesn't read: write each group in brackets, [0 1] [2 3]`],[/\|/y,`a | b is Strudel's choice, which cells reads in brackets alone: [0 2 | 4]`]],"!":[[/(?=[\s\],|>)]|$)/y,`A bare ! is Strudel's step again, which cells doesn't read: say how many in all, 0!2`]],"@":[[/[0-9]*\.[0-9]/y,`x@n takes a whole number: scale the weights beside it alike, 0@3 1@2 for 0@1.5 1`]],"*":[[/[0-9]*\.[0-9]/y,`x*n takes a whole number: x*3/2 is one and a half times as fast`]],euclid:[[/<|\[/y,`A euclid's arguments as a pattern are Strudel's, which cells doesn't read: alternate whole euclids, <0(3,8) 0(5,8)>`]]};function no(e,t){for(let[n,r]of to[t]){n.lastIndex=e.i;let t=n.exec(e.text);t&&e.fail(r,e.i,Math.max(1,t[0].length))}}function ro(e,t){no(e,`step`);let n=e.peek();if(n===`&`||Qa(e))return eo(e);if(n===`~`)return e.i++,{kind:`rest`};if(n===`=`)return e.i++,{kind:`rest`,keep:!0};if(n===`_`)return e.i++,{kind:`rest`,hold:!0};if(n===`[`)return Ha(e.text,e.i,t>0)?Ga(e):io(e,t);if(n===`<`)return ao(e,t);if(n===`-`||n===`.`||n>=`0`&&n<=`9`||e.text.startsWith(`free(`,e.i)){let t=e.num(`a number`,L.step),n=e.match(/[#bsf]+(?![A-Za-z0-9_])/y)??``,r=t.alter+[...n].reduce((e,t)=>e+(t===`#`||t===`s`?1:-1),0);return{kind:`note`,value:t.value,alter:r}}let r=e.noteName();if(r!==null)return{kind:`note`,value:r,alter:0,pitched:!0};let i=e.match(Ya);return i===null?e.fail(`Unexpected '${n}' — expected a number, a note name (C, F#), ~, [chord], &cell or key=value`):{kind:`note`,value:nt[i],alter:0,mode:!0}}function io(e,t){let n=e.i;t>=32&&e.fail(`Brackets nest 32 deep at most: name the inner steps (&inner 0 2) and splice them`,n,1),e.i++;let r=[[]],i=null;for(;;){e.skipSpace();let a=e.peek();if(a===`]`)break;a===``&&e.fail(i===`|`?`']' to close the choice: [0|4|7]`:`']' to close the bracket: [0 2] · [0, 4]`,n,e.i-n),a===`,`||a===`|`?(i!==null&&i!==a&&e.fail(`A bracket is a chord or a stack (commas) or a choice (bars), not both: [0, 4] · [0|4]`,e.i,1),r[r.length-1].length||e.fail(a===`,`?`A step before the comma: [0, 4]`:`A step before the bar: [0|4] · [0 2|4]`,e.i,1),i=a,r.push([]),e.i++):Y(e,r[r.length-1],X(e,t+1))}e.i++,r[r.length-1].length||e.fail(i===null?`Empty brackets: [0 2] is a subsequence, [0, 2] a chord`:i===`,`?`A step after the comma: [0, 4]`:`A step after the bar: [0|4] · [0 2|4]`,n,e.i-n);let a=e=>e.repeat===1&&e.subdivide===1&&e.elongate===1&&e.chance===void 0,o=r.every(e=>e.length===1&&a(e[0])&&e[0].atom.kind===`note`),s=r.map(e=>e[0].atom);if(i===`|`)return o&&!s.some(e=>e.pitched)?{kind:`choice`,values:s.map(e=>e.value),alters:s.map(e=>e.alter)}:{kind:`seq`,layers:r,mode:`choose`};if(o){let e=s.map(e=>!!e.pitched);return{kind:`chord`,notes:s.map(e=>e.value),alters:s.map(e=>e.alter),...e.some(Boolean)?{pitched:e}:{}}}return{kind:`seq`,layers:r}}function ao(e,t){let n=e.i;t>=32&&e.fail(`Brackets nest 32 deep at most: name the inner steps (&inner 0 2) and splice them`,n,1),e.i++;let r=[[]];for(;;){e.skipSpace();let i=e.peek();if(i===`>`)break;i===``&&e.fail(`'>' to close the alternation: <0 2 4>`,n,e.i-n),i===`|`&&e.fail(`An alternation takes steps, stacked with commas (<0 2, 4 5>); a choice goes in square brackets: [0 2|4]`,e.i,1),i===`,`?(r[r.length-1].length||e.fail(`A step before the comma: <0 2, 4 5>`,e.i,1),r.push([]),e.i++):Y(e,r[r.length-1],X(e,t+1))}return e.i++,r[r.length-1].length||e.fail(r.length>1?`A step after the comma: <0 2, 4 5>`:`An empty alternation: <0 2 4> plays one of its steps a lap`,n,e.i-n),{kind:`seq`,layers:r,mode:`alt`}}function oo(e){let t=e.i;if(e.i++,e.skipSpace(),e.text.startsWith(`even(`,e.i))return so(e,t);let n=[];for(;e.skipSpace(),no(e,`euclid`),n.push(e.int(`a whole number in x(k, n, r)`,L.euclidOn)),e.skipSpace(),e.peek()===`,`;)e.i++;e.expect(`)`,`')' to close x(k, n, r)`);let[r,i,a=0]=n;(n.length<2||n.length>3||!(i>=1&&i<=4096)||!(r>=0&&r<=i))&&e.fail(`x(k, n, r): k hits spread evenly over n parts of the step (0 ≤ k ≤ n), turned right by r: 0(3,8), &bd(3,8,2)`,t,e.i-t);let o=ht(r,i);return{k:r,n:i,r:a,hits:Array.from({length:i},(e,t)=>t).filter(e=>o[((e-a)%i+i)%i])}}function so(e,t){e.i+=5;let n=[];for(;e.skipSpace(),n.push(e.int(`a whole number in x(even(k, n, p))`,L.euclidOn)),e.skipSpace(),e.peek()===`,`;)e.i++;e.expect(`)`,`')' to close even(k, n, p)`),e.skipSpace(),e.expect(`)`,`')' to close x(even(k, n, p))`);let[r,i,a=0]=n;return(n.length<2||n.length>3||!(i>=1&&i<=4096)||!(r>=1&&r<=i)||!(a>=0&&a<r))&&e.fail(`x(even(k, n, p)): even(k, n)'s k places in n parts of the step (1 ≤ k ≤ n), at its phase p, 0 to k − 1: &claves(even(5,16,2))`,t,e.i-t),{k:r,n:i,r:a,even:!0,hits:it(r,i,a)}}let co=1e4;function Y(e,t,n){if(!(n.atom.kind===`rest`&&n.atom.hold)){t.push(n);return}let r=n.span.col-1-e.offset,i=t[t.length-1];(n.repeat!==1||n.subdivide!==1||n.elongate!==1||n.chance!==void 0)&&e.fail(`_ lengthens the step before it by one, and takes no modifiers: 0 _ _ is 0@3`,r,n.span.len),i||e.fail(`_ lengthens the step before it: 0 _ _ is 0@3 (in a cell with base=, = keeps a step of the base)`,r,n.span.len),i.repeat!==1&&e.fail(`_ after x!n would lengthen only the last copy: write the copies out, or x@n`,r,n.span.len),t[t.length-1]={...i,elongate:i.elongate+1,span:{...i.span,len:n.span.col-i.span.col+n.span.len}}}let lo={"!":{field:`repeat`,syntax:P(`modifier`,`x!n`,`Repeat: n copies of the step, each as long as one.`,[`&beat step=4 0!4 2!2`],`cell.md`)},"*":{field:`subdivide`,syntax:P(`modifier`,`x*n`,`Ratchet: the step played n times within its own length; x*&r reads the count from a stepped cell where the step begins (decision 143).`,[`&hats step=2 0 0*2 0 0*3`,`&r step=4 1 2 1 3
&hats step=4 0*&r 0*&r 0*&r 0*&r`],`cell.md`)},"@":{field:`elongate`,syntax:P(`modifier`,`x@n`,`Hold: the step lasts n steps.`,[`&tune step=2 0@2 2 4@3`],`cell.md`)}};function X(e,t=0){let n=e.i,r=ro(e,t),i=e.span(n),a={repeat:1,subdivide:1,elongate:1},o,s,c,l,u,d=/* @__PURE__ */ new Set;r.kind===`ref`&&(l=Va(e));let f=e.peek()===`(`?oo(e):void 0;for(;e.peek()in lo||e.peek()===`?`||e.peek()===`/`;){if(e.peek()===`/`){u!==void 0&&e.fail(`'/' can only appear once per step`),e.i++;let t=e.i,n=e.int(`a count after /`,L.modifier,`slow`);(n<1||n>4096)&&e.fail(`Count must be between 1 and ${Qi}`,t,e.i-t),u=n;continue}if(e.peek()===`?`){o!==void 0&&e.fail(`'?' can only appear once per step`),e.i++;let t=e.i,n=e.movingRef();if(n){[o,s]=[0,n];continue}let r=e.freeNumber(L.drop),i=r===null?e.match(/(?:0?\.[0-9]+|0|1(?:\.0+)?)(?![0-9])/y):String(r);o=i===null?null:parseFloat(i),i===null&&/[0-9]/.test(e.peek()??``)&&e.fail(`A probability is from 0 to 1: x?.3`,t,1);continue}let t=e.peek();d.has(t)&&e.fail(`'${t}' can only appear once per step`),d.add(t),e.i++;let n=e.i,r=t===`*`?e.movingRef():null;if(r){c=r;continue}no(e,t);let i=e.int(`a count after ${t}`,L.modifier,lo[t].field);(i<1||i>4096)&&e.fail(`Count must be between 1 and ${Qi}`,n,e.i-n),a[lo[t].field]=i}if(e.peek()===`(`&&e.fail(`A euclid goes straight after its step, before its other modifiers: 0(3,8)*2`),!e.atBoundary()&&!(t>0&&/[\],|>]/.test(e.peek()))&&(no(e,`step`),e.fail(`Unexpected '${e.peek()}' — separate steps with spaces`)),f||u!==void 0){r.kind===`rest`&&(r.hold||r.keep)&&e.fail(`${r.hold?`_`:`=`} takes no euclid and no /n: put them on the step it stands for`,n,e.i-n);let t={...f?{euclid:f}:{},...u===void 0?{}:{slow:u}};r=r.kind===`seq`&&!r.bare?{...r,...t}:{kind:`seq`,layers:[[{atom:r,repeat:1,subdivide:1,elongate:1,span:i}]],...t,bare:!0}}return Fn(r)>co&&e.fail(`A step comes round after ${co.toLocaleString(`en`)} laps at most: its <…> and /n multiplied out`,n,e.i-n),{atom:r,...a,...o===void 0?{}:{chance:o},...s===void 0?{}:{chanceFrom:s},...c===void 0?{}:{subdivideBy:c},...l===void 0?{}:{level:l},span:e.span(n)}}let uo=e=>/^(?:pulse|beat|1m|(?:1|2|4|8|16|32|64)(?:n\.?|t))(?![A-Za-z0-9_.])/.test(e.text.slice(e.i));function fo(e){let t=e.match(/(?:pulse|beat|1m|(?:1|2|4|8|16|32|64)(?:n\.?|t))(?![A-Za-z0-9_.])/y);if(t===null)return null;if(t===`pulse`||t===`beat`)return{written:t,kind:t};if(t===`1m`)return{written:t,kind:`bar`};let n=parseInt(t,10);return{written:t,kind:`note`,whole:t.endsWith(`.`)?3/(2*n):t.endsWith(`t`)?2/(3*n):1/n}}function po(e){let t=1,n=[];for(;e.peek()===`*`||e.peek()===`/`;){let r=e.text[e.i++],i=e.i,a=e.freeNumber(L.by),o=a===null?e.match(/[0-9]+(?:\.[0-9]+)?|\.[0-9]+/y):String(a);o!==null&&parseFloat(o)>0||e.fail(`a positive number after ${r}`,i),t=r===`*`?t*parseFloat(o):t/parseFloat(o),n.push({op:r===`*`?`×`:`÷`,n:parseFloat(o)})}return{ratio:t,chain:n}}let mo=/(-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+))\.\.(-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+))([A-Za-z]*)(?=\s*\*\s*&)/y;function ho(e,t,n=!1){mo.lastIndex=e.i;let r=mo.exec(e.text);if(!r)return null;let i=r[3],a=n?`loop`:`step`;i&&!(i in He)&&e.fail(`${a}=${r[0]}: ${i} is no rate's unit (${Object.keys(He).join(`, `)})`,t,r[0].length);let o=parseFloat(r[1]),s=parseFloat(r[2]);o>0&&s>0||e.fail(`${a}=${r[0]}: a rate moved by cells is positive at both ends — ${a}=${n?`434..446hz`:`60..140bpm`} * &take`,t,r[0].length),e.i+=r[0].length;let c=[];for(;;){let t=e.i;if(e.skipSpace(),e.peek()!==`*`){e.i=t;break}e.i++,e.skipSpace(),c.push(e.cellRef(`a cell after *, like ${a}=${n?`434..446hz`:`60..140bpm`} * &take`,`in ${a}=`))}let l=e.span(t);return{whole:n,kind:`rate`,perSecond:We(o,i),span:l,moves:{range:[o,s],unit:i,factors:c,span:l}}}function go(e,t){let n=e.i,r=t?`loop`:`step`,i=fo(e);if(i)return{whole:t,kind:`tap`,meter:null,tap:i,...po(e),span:e.span(n)};let a=ho(e,n,t);if(a)return a;let o=e.free(t?{...L.rate,key:`loop`}:L.rate);if(o!==null){let r=We(o.value,o.unit);return r>0||e.fail(`A rate must be positive`,n,e.i-n),{whole:t,kind:`rate`,perSecond:r,span:e.span(n),free:o}}let s=e.match(/[0-9]+(?:\.[0-9]+)?|\.[0-9]+/y);if(s!==null){let i=We(parseFloat(s),e.match(Ue));if(i>0||e.fail(`A rate must be positive`,n,e.i-n),/[A-Za-z.]/.test(e.peek())){let t=/^[^\s,\])]+/.exec(e.text.slice(n))[0];e.fail(/^[0-9.]+m?s$/.test(t)?`${r}=${t} is a length, and ${r}= is how often: ${r}=${+(1/(parseFloat(t)/(t.endsWith(`ms`)?1e3:1))).toFixed(6)}, times a second`:`${r}=${t} is no rate or tap: a tap reads a note value (1n 2n 4n 8n 16n 32n), a triplet (4t 8t 16t), a dotted one (2n. 4n. 8n.), 1m, pulse, beat, or another meter's (&bar2:16n)`,n,t.length)}return{whole:t,kind:`rate`,perSecond:i,span:e.span(n)}}let c=e.match(/[A-Z](?:[#b]?-?[0-9]+|[A-Z0-9_]*)(?![A-Za-z0-9_#])/y);if(c!==null)return{whole:t,kind:`env`,name:c,span:e.span(n)};e.peek()===`{`&&e.fail(`{&x} is now written cycle(&x)`);let l=e.match(/cycle\(/y)!==null,u=e.cellRef(l?`a cell inside cycle( ), like cycle(&theme)`:`a cell or a rate after ${r}=, like ${r}=&meter`,`in ${r}=`,!0);if((u.pick||u.shift)&&e.fail(`${r}= takes a whole cell`,u.span.col-1,u.span.len),l&&e.expect(`)`,`')' to close cycle(&${u.name})`),!l&&e.peek()===`:`){e.i++;let r=fo(e);return r||e.fail(`&${u.name}: taps a meter by pulse, beat or a note value (&${u.name}:pulse, &${u.name}:beat, &${u.name}:16n, &${u.name}:1m)`),{whole:t,kind:`tap`,meter:u,tap:r,...po(e),span:e.span(n)}}return{whole:t,kind:`driven`,driver:u,cycle:l,...po(e),span:e.span(n)}}let _o={amp:P(`map`,`map=amp`,`A volume: its values multiply the level (on a voice, the braid as a waveform, its range onto −1…1; the default).`,[`&accent map=amp step=16n 1 .4 .8 .4`],`sound.md`),lin:P(`map`,`map=lin`,`The old spelling of ramp (#782): it reads for a release, with a warning, and Migrate rewrites it.`,[],`sound.md`),db:P(`map`,`map=db`,`A volume in decibels (0 as it is, −6 about half).`,[`&fade map=db step=&bar 0 -6 -12`],`sound.md`),adsr:P(`map`,`map=adsr a d s r`,`An envelope: attack, decay, release in seconds, sustain a level; one per note.`,[`&pluck map=adsr .01 .3 .5 .4`],`sound.md`),sample:P(`map`,`map=sample`,`The sound card: its entries are channels, one (mono) or two (left, right).`,[`&out loop=SAMPLE_RATE map=sample &left &right`],`mix.md`),midi:P(`map`,`map=midi`,`A MIDI card: its entries are MIDI channels, in order (~ skips one); a voice only here is sent and heard, at its entry's gain.`,[`&synth map=midi [&theme * &reed] [&bass * &sub] ~!7 &groove`],`midi.md`),edo:P(`map`,`map=edo`,`A grid: n equal steps to the octave, written map=edo(n).`,[`&edo19 map=edo(19)`],`tuning.md`),ratios:P(`map`,`map=ratios`,`A grid of ratios: one period's tones, then the period (the last).`,[`&just map=ratios 1 9/8 5/4 4/3 3/2 5/3 15/8 2`],`tuning.md`),style:P(`map`,`map=style`,`A style: a point in style space, one value an axis in the table's order (sync harm bite mood, each 0 to 1), or each by its name (sync=.3); it doesn't sound. A pick reads an axis by name: &funk[bite].`,[`&funk map=style .3 .45 .55 .5`,`&funk map=style sync=.3 harm=.45 bite=.55 mood=.5`],`style.md`),role:P(`map`,`map=role`,`A role: its name is the role, its entries the gates that play it (two entries, two players); a gate no role names plays as written.`,[`&comp map=role &violin2 &viola`],`mix.md`)},vo=new RegExp(Object.keys(_o).sort((e,t)=>t.length-e.length).join(`|`),`y`);function yo(e,t,n){return t>5e4&&e.fail(`${t} steps: at most ${Pe.toLocaleString(`en`)}, the most a grid can hold to its period`,n,String(t).length),t}function bo(e){let t=e.i;if(e.peek()===`&`){let n=e.cellRef(`a table cell, like map=&curve`,`after map=`);return(n.pick||n.shift)&&e.fail(`map= takes a whole table`,n.span.col-1,n.span.len),{kind:`table`,table:n,span:e.span(t)}}if(e.match(/sin\b/y)&&e.fail(`map=sin is gone: write the sine as the braid, sin(12) — or map=&table`,t,3),e.match(/ed\(/y)){let n=()=>{let t=e.i,n=e.freeNumber(L.ratio),r=n===null?e.match(/[0-9]+(?:\.[0-9]+)?(?:\/[0-9]+(?:\.[0-9]+)?)?/y):String(n),[i,a=`1`]=(r??``).split(`/`),o=parseFloat(i)/parseFloat(a);return r!==null&&o>1||e.fail(`ed(r) divides a ratio above 1: ed(2) is the octave, ed(3/2) the fifth, ed(7, 3/2) seven steps to it`,t),o},r=e.i,i=/^(?:[0-9]+|free\([^()]*\))\s*,/.test(e.text.slice(e.i))?e.int(`the steps, ed(n, r)`,L.grid,`steps`):null;i!==null&&e.match(/\s*,\s*/y);let a=i===null?null:yo(e,i,r);a!==null&&a<1&&e.fail(`ed(n, r): n steps to the ratio, at least 1`,r);let o=n();return e.expect(`)`,`')' to close ed(…)`),{kind:`edo`,period:o,steps:a,span:e.span(t)}}let n=e.match(vo);if(n===null&&e.fail(`map= takes ${Object.keys(_o).join(`, `)}, ed(r), midi(c, p) or a table cell (&curve)`),n===`edo`){let n=null;if(e.peek()===`(`){e.i++;let t=e.i,r=e.freeNumber(L.grid,`steps`),i=r===null?e.match(/[0-9]+/y):String(r);(i===null||parseInt(i,10)<1)&&e.fail(`edo(n): n equal steps to the octave, edo(19)`,t),n=yo(e,parseInt(i,10),t),e.expect(`)`,`')' to close edo(…)`)}return{kind:`edo`,period:2,steps:n,span:e.span(t)}}return n===`midi`?xo(e,t):{kind:n,span:e.span(t)}}function xo(e,t){if(e.peek()!==`(`)return{kind:`midi`,channel:null,port:1,span:e.span(t)};e.i++;let n=(t,n)=>{let r=e.i,i=e.freeNumber({...L.grid,max:16},t===`A MIDI channel`?`channel`:`port`),a=i===null?e.match(/[0-9]+(?:\.[0-9]+)?/y):String(i),o=a===null?NaN:parseFloat(a);return Number.isInteger(o)&&o>=1&&o<=16||e.fail(`${t} is a whole number from 1 to 16: ${n}`,r,Math.max(1,a?.length??1)),o},r=n(`A MIDI channel`,`map=midi(10)`),i=1;return e.match(/\s*,\s*/y)!==null&&(i=n(`A MIDI output slot`,`map=midi(10, 2)`)),e.expect(`)`,`')' to close midi(…)`),{kind:`midi`,channel:r,port:i,span:e.span(t)}}let So=`A tape's strip is its whole braid: recordings alone, &tape write=&mix sound(a) sound(b)`,Co=lr.adsr,wo=e=>(t,n,r,i)=>{n[e]=t.int(`a whole number after ${e}=`,L[e]),n.paramSpans[e]=t.place(i)},To=(e,t)=>(n,r,i,a)=>{let o=n.i,s=n.match(/"([^"]*)"/y);if(s===null&&n.fail(`${e}= takes a text in quotes: ${t}`),r[e]=s.slice(1,-1),e!==`label`&&(r.paramSpans[e]=n.place(a)),e===`label`)for(let e of s.matchAll(/\{(?:&[A-Za-z_][A-Za-z0-9_]*:)?([A-Za-z_][A-Za-z0-9_]*)\}/g))Fe.includes(e[1])||n.warn(`{${e[1]}} isn't a label field: it shows as written (the fields: ${Fe.map(e=>`{${e}}`).join(` `)})`,o+e.index,e[0].length)},Eo=e=>(t,n)=>{n[e]=t.cellRef(`a cell after ${e}=, like ${e}=&pluck or ${e}=&(map=adsr .01 .3 .5 .4)`,`after ${e}=`)},Do=(e,t,n)=>{let r=go(e,n===`loop`),i=Oo(e,r);t.step=i?{...r,restart:i}:r};function Oo(e,t){if(e.peek()!==`%`)return null;let n=e.i++,r=e.i,i=ko(e);if(i){let r=t=>e.fail(t,n,e.i-n);return t.whole&&r(`loop= comes round by itself (a loop is its own lap): % restarts a step= clock`),e.match(/m(?![A-Za-z0-9_])/y)!==null&&r(`%&${i.name} comes round where &${i.name} strikes: it counts no bars (step=16n%&${i.name})`),{n:0,bars:!1,on:i,span:e.span(n)}}let a=e.int(`a whole number after %, like step=1m%4m or step=cycle(&theme)%12`,L.restart),o=e.match(/m(?![A-Za-z0-9_])/y)!==null,s=o||t.kind===`tap`&&t.tap.kind===`bar`&&t.ratio===1,c=e.span(n),l=t=>e.fail(t,n,e.i-n);return t.whole&&l(`loop= comes round by itself (a loop is its own lap): % restarts a step= clock`),a>=1||l(`% counts what passes before the clock comes round: 1 or more`),a>5e4&&e.fail(`%${a}: at most ${Pe.toLocaleString(`en`)}, the most steps a cell can hold`,r,e.i-r),t.kind===`tap`&&!s&&l(`a tap comes round on a bar line: %${a}m, after ${a} bar${a===1?``:`s`}`),t.kind!==`tap`&&o&&l(`%${a}m counts bars, and only a tap has them (step=1m%${a}m): this clock counts its own steps, %${a}`),{n:a,bars:s,span:c}}function ko(e){if(!e.strikes||e.peek()!==`&`)return null;let t=/^&([A-Za-z_][A-Za-z0-9_]*)(?![A-Za-z0-9_[:^<>$.*/(])/.exec(e.text.slice(e.i));if(!t||!e.strikes.has(t[1]))return null;let n=e.i;return e.i+=t[0].length,{name:t[1],pick:null,shift:0,span:e.span(n)}}function Ao(e){if(e.peek()!==`%`)return null;let t=e.i++,n=ko(e);n&&e.fail(`a table read through comes round after laps, a number (over=&key%2): %&${n.name}, where a stepped cell strikes, restarts a clock (step=16n%&${n.name})`,t,e.i-t);let r=e.int(`a whole number after %, like over=&key%2 (two laps, then round) or over=&key%0 (its first entry)`,L.restart);return r<0&&e.fail(`% counts laps: 0 or more`,t,e.i-t),e.peek()===`m`&&e.fail(`a table comes round in laps, not bars: over=&key%2`,t,e.i+1-t),r}let jo={over:null,shift:null,off:!1,step:null,map:null,stride:null,bound:null,params:{},paramSpans:{}},Mo={over:{form:`over=&table · over=&table%n · over=&table[<<n] · over=scale(name, tonic)`,examples:[`&tune over=&major step=2 0 2 4`,`&low over=&key%1 step=4n 0 4 7 12`,`&mode over=&major[<<2] 0 2 4`,`&tune over=scale(minor, A) step=2 0 2 4`,`&bass over=&key step=16n 0 4 7`],read:(e,t)=>{if(e.text.startsWith(`scale(`,e.i)){let n=e.i;e.i+=5;let r=Jt(e,n),i=`scale:λ${e.line}_${n+e.offset}`;e.lambdas.push({...jo,name:i,span:r.span,lambda:e.text.slice(n,e.i),over:r.key,braid:{kind:`scan`,steps:r.steps,span:r.span,...r.mode?{mode:r.mode}:{},...r.even?{even:r.even}:{}}}),t.over={name:i,pick:null,shift:0,span:r.span}}else t.over=e.cellRef(`a cell or scale(name, tonic) after over=, like over=&key or over=scale(minor, A)`,`after over=`);t.over.pick&&e.fail(`over= takes a whole table (shifting it is fine: over=&scale[<<])`,t.over.span.col-1,t.over.span.len);let n=Ao(e);n!==null&&(t.over={...t.over,bound:n})}},on:{form:`on=&line`,examples:[`&chord over=&key on=&in step=&in [0,2,4,6]`],read:(e,t)=>{t.on&&e.fail(`on= is given twice`,e.i,1),t.on=e.cellRef(`a cell after on=, the line whose note in force the degrees count from: on=&in`,`after on=`),t.on.pick&&e.fail(`on= reads a whole line, the note it holds in force`,t.on.span.col-1,t.on.span.len),t.on.shift&&e.fail(`on= reads a line as it plays, not turned: turn it on a line of its own, &turned step=&${t.on.name} &${t.on.name}[>>1], then on=&turned`,t.on.span.col-1,t.on.span.len)}},snap:{form:`snap=n · snap=&cell`,examples:[`&locked over=&key snap=free(0, 0..3, "nearest down up off") [&(step=4n 0 1 3 6) * &(s=saw loop=C4)]`],read:(e,t,n,r)=>{t.snap!==null&&e.fail(`snap= is given twice`,r,4);let i=e.movingRef();if(i){t.snap={n:0,from:i,at:r,len:e.i-r};return}let a=e.int(`snap=0 (nearest), 1 (down), 2 (up) or 3 (off), or free(0, 0..3, "nearest down up off")`,L.snap);(a<0||a>3)&&e.fail(`snap=${a}: 0 nearest, 1 down, 2 up, 3 off`,r,e.i-r),t.snap={n:a,at:r,len:e.i-r}}},base:{form:`base=&cell · base=&cell^$n · base=&cell^n`,examples:[`&answer base=&subject^$7 =!3 12@2`,`&last base=&subject =!21 3@2`],read:(e,t)=>{t.base=e.ref(`a cell after base=, like base=&subject or base=&subject^$7`),t.base.pick&&e.fail(`base= takes a whole cell (transposing it is fine: base=&subject^$7)`,t.base.span.col-1,t.base.span.len)}},step:{form:`step=…`,examples:[`&tune step=4n 0 2 4`,`&tune step=&clock 0 2 4`],read:Do},loop:{form:`loop=…`,examples:[`&lead s=saw loop=C4`],read:Do},shift:{form:`shift=n · shift=free(n, lo..hi)`,examples:[`&mode over=&major shift=5 0 2 4`,`&key shift=free(0, 0..11)`],read:wo(`shift`)},stride:{form:`stride=n · stride=free(n, lo..hi)`,examples:[`&key step=cycle(&theme) stride=7`],read:wo(`stride`)},map:{form:`map=…`,examples:[`&accent map=amp step=&bar 1 .5`],read:(e,t)=>{t.mapAt=e.i-4,t.map=bo(e)}},show:{form:`show=kind · show=notes:convention · show=do:convention · show=mix:&grid`,examples:[`&tune show=notes step=2 0 2 4`,`&tune show=notes:german step=2 0 2 4`,`&tune show=do:movable step=2 0 2 4`,`&band show=mix:&edo19 [&a, &b]`],read:(e,t)=>{let n=e.i,r=e.match(/[a-z]+/y);r===null&&e.fail(`show= takes a word, what the cell is drawn as (show=notes, show=sun): which words is the frontend's`,n,1);let i=``;if(r===`mix`&&e.peek()===`:`&&!e.text.startsWith(`:&`,e.i)&&e.fail(`show=mix:&grid: the grid whose colours the mix wears, like show=mix:&edo19 (no space after the colon)`,n,e.i+1-n),r===`mix`&&e.text.startsWith(`:&`,e.i)){e.i+=2;let r=e.match(Ji);r===null&&e.fail(`show=mix:&grid: the grid whose colours the mix wears, like show=mix:&edo19`,n,e.i-n),t.show=`mix:&${r}`,t.paramSpans.show=e.span(n)}else{if(e.peek()===`:`){e.i++;let t=e.match(/[a-z]+/y);t===null&&e.fail(`show=${r}: a word after the colon, its convention (show=notes:german)`,n,e.i-n),i=`:${t}`}t.show=r+i,t.paramSpans.show=e.span(n)}}},label:{form:`label="text"`,examples:[`&theme label="the King's theme" step=2 0 2 4`,`&note label="A note in the graph: alone on its cell."`],read:To(`label`,`label="the King's theme"`)},env:{form:`env=&envelope`,examples:[`&lead s=saw loop=C4 env=&(map=adsr .01 .3 .5 .4)`],read:Eo(`env`)},pitch:{form:`pitch=&vibrato · pitch=lo..hi * &shape`,examples:[`&lead s=saw loop=C4 pitch=&(loop=5 0 .1 -.1)`,`&bd s=sine loop=A1 pitch=0..30 * &(map=adsr 0 .04 0 0)`],read:(e,t,n,r)=>/^[0-9.]+\.\./.test(e.text.slice(e.i))?qo(e,t,n):Eo(`pitch`)(e,t,n,r)},size:{form:`size=x`,examples:[`&theme size=2 step=2 0 2 4`],read:(e,t)=>{let n=e.i,r=e.freeNumber(L.size),i=r===null?e.match(/[0-9]*\.?[0-9]+/y):String(r);i!==null&&+i>=.25&&+i<=4||e.fail(`size= is how large it is drawn, from .25 to 4: size=2`,n,Math.max(1,(i??``).length)),t.size=+i}},helix:{form:`helix=span`,examples:[`&seq over=&key helix=1 step=8n%4m 0 2 4 2 4 6 4 2`,`&saw loop=C2 ramp helix=12`,`&glide ramp helix=12 loop=.25 0`],read:(e,t,n,r)=>{let i=e.freeNumber(L.helix),a=i===null?e.match(/-?[0-9]*\.?[0-9]+/y):String(i);a===null&&e.fail(`helix= takes a span, how much higher each lap plays: helix=2 (a negative one descends)`,r,n.length+1),t.helix=+a,t.paramSpans.helix=e.place(r)}},laps:{form:`laps=n`,examples:[`&bar meter("4/4") step=84bpm laps=30`],read:(e,t,n,r)=>{let i=e.freeNumber(L.laps),a=i===null?e.match(/[0-9]+/y):String(i);a!==null&&parseInt(a,10)>=1||e.fail(`laps= takes a count of laps, 1 or more: laps=1`,r,n.length+1),t.laps=parseInt(a,10)}},chance:{form:`chance=p · chance=free(p, 0..1)`,examples:[`&ghost chance=.8 step=4 0? 0? 0? 0?`,`&ghost chance=free(.7, 0..1) step=4 0? 0?`],read:(e,t)=>{let n=e.movingRef();if(n){t.chanceFrom=n;return}let r=e.freeNumber(L.chance);if(r!==null)t.chance=r;else{let n=e.i,r=e.match(/(?:0?\.[0-9]+|0|1(?:\.0+)?)(?![0-9])/y);r===null&&e.fail(`chance= is a probability from 0 to 1: chance=.3, or chance=free(.3, 0..1)`,n,1),t.chance=parseFloat(r)}}},seed:{form:`seed=n`,examples:[`&ghost seed=7 step=4 0? 0? 0? 0?`],read:(e,t)=>t.seed=e.int(`a whole number after seed=`,L.seed)},tags:{form:`tags="tag, tag"`,examples:[`&lead tags="melody" s=saw loop=C4`,`&beam tags="metal" map=ratios 1 2.756 5.404`],read:To(`tags`,`tags="jazz, blues"`)},style:{form:`style=&s · style=[&a * w, &b * w] · style=a..b · style=a..b * &curve`,examples:[`&style label="Funk" style=&funk`,`&style label="close to Funk, then Bossa nova" style=[&funk * .8, &bossa * .2]..&bossa`],read:(e,t,n,r)=>{if(e.peek()===`(`){e.i++;let n=[];for(;;){e.skipSpace();let t=Io(e);e.skipSpace();let r=1;if(e.peek()===`*`&&(e.i++,e.skipSpace(),r=e.num(`a weight after * in style=( … ): style=(&funk | &bossa * .5)`,L.weight).value,e.skipSpace()),n.push({point:t,weight:r}),e.peek()===`|`)e.i++;else{e.expect(`)`,`')' to close style=( … | … ), a set of styles`);break}}t.style={from:n[0].point,to:null,set:n,span:e.place(r)};return}let i=Io(e),a=null,o=null;e.text.startsWith(`..`,e.i)&&(e.i+=2,a=Io(e),/^\s*\*\s*&/.test(e.text.slice(e.i))&&(e.skipSpace(),e.i++,e.skipSpace(),o=e.cellRef(`a curve after style=a..b *, like * &rise`,`in style=`))),t.style={from:i,to:a,...o?{curve:o}:{},span:e.place(r)}}},about:{form:`about=&cell · about=(&a &b …)`,examples:[`&fenvNote label="The filter opens on every note." about=&fenv`,`&why label="Two cells at once." about=(&fenv &accent)`],read:(e,t,n,r)=>{let i=`a cell after about=, like about=&fenv or about=(&fenv &accent)`,a=[];if(t.about=a,e.peek()===`(`){for(e.i++,e.skipSpace();e.peek()!==`)`;)e.done()&&e.fail(`')' to close about=(…)`),a.push(e.cellRef(i,`in about=`)),e.skipSpace();e.i++,a.length===0&&e.fail(i,r,n.length+1)}else a.push(e.cellRef(i,`in about=`))}}},No=/^\(\s*(?:-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)[a-z]*\s*,)/;function Po(e,t){let n=e.i,r=e.frees.length,i=t=>{if(e.text.startsWith(`free(`,e.i))return e.free(L.end,t).value;let n=e.match(/-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)(?![0-9])/y);return n===null?null:parseFloat(n)},a=()=>(e.i=n,e.frees.length=r,null),o=i(`${t} low`);if(o===null)return a();if(e.text.startsWith(`..`,e.i)){e.i+=2;let n=i(`${t} high`);return n===null&&e.fail(`${t}=: a range's other end, a number or a slider — ${t}=200..3000 * &a`),[o,n]}let s=/\s*(?:±|\+-)\s*/y;if(s.lastIndex=e.i,s.test(e.text)){e.i=s.lastIndex,e.frees.length>r&&(e.frees[r].param=t);let n=i(`${t} reach`);(n===null||n<0)&&e.fail(`${t}=c ± r: a reach, a number or a slider, 0 or more — ${t}=free(.6, 0..1) ± free(.2, 0..0.5) * &a`);let a=e=>Math.round(e*0xe8d4a51000)/0xe8d4a51000;return[Math.max(0,a(o-n)),a(o+n)]}return a()}function Fo(e,t){let n=e.i,r=e.free(L.axis,t),[i,a]=G.find(e=>e.name===t).range;return(r.lo<i||r.hi>a)&&e.fail(`${t}=free(…) moves within the axis, ${i} to ${a}: ${t}=free(${r.value}, ${i}..${a})`,n,e.i-n),r}function Io(e){let t=`a style after style=, like style=&funk, style=&(map=style .3 .45 .55 .55) or style=[&funk * .8, &bossa * .2]`;if(e.peek()!==`[`)return{kind:`cell`,ref:e.cellRef(t,`in style=`)};e.i++;let n=[];for(;;){e.skipSpace();let r=e.cellRef(t,`in style=[…]`);if(e.skipSpace(),e.expect(`*`,`'*' and a weight after &${r.name}: style=[&${r.name} * .8, …]`),e.skipSpace(),n.push({ref:r,weight:e.num(`a weight after &${r.name} *`,L.weight).value}),e.skipSpace(),e.peek()===`,`)e.i++;else return e.expect(`]`,`']' to close style=[…]`),{kind:`mix`,terms:n}}}let Lo={fm:`a voice after fm=, like fm=&op`,write:`what the tape records, like write=&melody`,play:`the notes a gate plays, like play=&tune`,read:`the tape it reads, like read=&tape`,couple:`the resonator it shares a table with, like couple=&fork`,excite:`what drives it, like excite=&mix`,compressorkey:`the mix its compressor listens to, like compressorkey=&kicks`,trigger:`the melody whose notes it plays with, like trigger=&tune`,velocity:`a level cell, like velocity=&accent`,gate:`a level cell, like gate=&duck`},Ro=(e,t,n,r)=>{if(n===`play`)return zo(e,t);if(n===`read`)return Bo(e,t,r);let i=e.cellRef(Lo[n],`after ${n}=`);t.params[n]=i.name,t.paramSpans[n]=i.span};function zo(e,t){t.read&&e.fail(`read= and play= on one cell: a read head reads a tape (read=), a gate plays notes (play=)`,t.read.at,t.read.len);let n=e.i;t.playAt=n-5;let r=e.ref(Lo.play);if(e.rejectTap(n),t.params.play=r.name,t.paramSpans.play=r.span,r.transpose||r.degree||r.shift){let i=r.shift?e.text.indexOf(`[`,n):e.text.lastIndexOf(`^`,e.i-1);t.playMove={...r.shift?{shift:r.shift}:{},...r.transpose?{transpose:r.transpose}:{},...r.degree?{degree:r.degree}:{},at:i,len:e.i-i,as:e.text.slice(n,e.i)}}}function Bo(e,t,n){typeof t.params.play==`string`&&e.fail(`read= and play= on one cell: a read head reads a tape (read=), a gate plays notes (play=)`,n,4);let r=e.cellRef(Lo.read,`after read=`);t.params.play=r.name,t.paramSpans.play=r.span,t.read={at:n,len:4}}let Vo=(e,t)=>{let n=e.i,r=e.match(/[1-9][0-9]*(?:n\.?|t)(?=:)/y);r===null&&e.fail(`a level and a table after bend=, the lengths of its nodes: bend=4n:&rubato`),e.i++;let i=e.cellRef(`a table after bend=4n:, the lengths of its nodes: bend=4n:&rubato`,`after bend=4n:`),a,o=null;if(e.peek()===`:`){e.i++;let t=e.i;o=Jo(e,`depth`,t),a=o?o.range?o.range[0]:1:e.num(`a depth after bend=${r}:&${i.name}:, how far its table applies (1 as written, 0 even, -1 inverted): bend=${r}:&${i.name}:.5`,L.depth).value}t.bend={level:r,table:i,...a===void 0?{}:{depth:a},...o?{depthMoves:o}:{}},t.paramSpans.bend=e.place(n)},Ho=[`compressorRatio`,`compressorKnee`,`compressorAttack`,`compressorRelease`],Uo=(e,t,n)=>{let r=e.i;if(n!==`compressor`)return t.params[n]!==void 0&&e.fail(`${n}= is given twice: compressor= sets it too, its ${[`second`,`third`,`fourth`,`fifth`][Ho.indexOf(n)]} value`),qo(e,t,n);let i=e.text.slice(e.i).match(/^(-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+))((?::(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+))+)(?![0-9.:])/);if(!i)return qo(e,t,n);let a=i[2].slice(1).split(`:`);a.length>Ho.length&&e.fail(`compressor= is five values at most, the threshold, ratio, knee, attack and release: compressor=-20:4:10:.002:.1`,r,i[0].length),e.i+=i[0].length,t.params.compressor=parseFloat(i[1]),t.paramSpans.compressor=e.span(r),a.forEach((n,a)=>{let o=Ho[a];t.params[o]!==void 0&&e.fail(`${o}= is given twice: compressor=${i[0]} sets it too`,r,i[0].length),t.params[o]=parseFloat(n),t.paramSpans[o]=e.span(r)})},Wo=(e,t,n)=>{if(!/^[1-9][0-9]*(?:n\.?|t):/.test(e.text.slice(e.i)))return qo(e,t,n);let r=e.i,i=[];for(;;){let a=e.match(/[1-9][0-9]*(?:n\.?|t)(?=:)/y);a===null&&e.fail(`a level after the comma, a note value and a share: ${n}=8n:.6,16n:.55`),e.i++;let o,s=n===`swing`?Jo(e,`swing`,e.i):null;if(s){(i.length||e.peek()===`,`||e.peek()===`:`)&&e.fail(`a share moved by cells is one level alone: swing=8n:&lean, swing=8n:.5...75 * &k`,r,e.i-r),t.swingMoves={level:a,...s},i.push({level:a,share:s.range?s.range[0]:.5});break}let c=e.free(n===`swing`?L.share:L.legatoShare,n);if(c!==null)o=c.value,(i.length||e.peek()===`,`)&&e.fail(`a share left free(…) is one level alone: ${n}=8n:free(.5, .5..75)`,r,e.i-r);else if(n===`legato`){let t=e.match(/(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)(?![0-9.])/y);t===null&&e.fail(`a share after ${a}:, of each note's held length (.5 staccato, 1 as written): legato=${a}:.5`),o=parseFloat(t)}else{let t=e.i,n=e.match(/[0-9]+\/[0-9]+(?![0-9.])/y);if(n!==null){let[r,i]=n.split(`/`).map(Number);i===0&&e.fail(`a share's denominator can't be 0: swing=${a}:2/3`,t,n.length),r>i&&e.fail(`a share is from 0 to 1, and ${n} is above it: swing=${a}:2/3`,t,n.length),o=r/i}else{let t=e.match(/(?:0?\.[0-9]+|0|1(?:\.0+)?)(?![0-9])/y);t===null&&e.fail(`a share after ${a}:, from 0 to 1, a decimal or a fraction (.5 straight, .67 or 2/3 the triplet swing): swing=${a}:2/3`),o=parseFloat(t)}}if(e.peek()===`:`){let t=e.i;e.i++;let n=e.match(/[a-z]+/y);e.fail(`a share takes no word after it: a swing leans a level's pairs alone and keeps its groups of three straight (swing=${a}:2/3)`,t,1+(n?.length??0))}if(i.push({level:a,share:o}),e.peek()!==`,`)break;e.i++}n===`legato`?t.legato=i:(t.swing=i,t.params[n]=i[0].share),t.paramSpans[n]=e.span(r)};function Go(e,t){let n=e.i,r=e.text.indexOf(`)`,e.i),i=r<0?``:e.text.slice(e.i+6,r);return(r<0||!Oi(i))&&e.fail(`${t} names a recording: by its hash, sound(sha256:<64 hex digits>); by a name, sound(breakbeat); or by a URI, sound(https://…)`,n,(r<0?e.text.length:r+1)-n),e.i=r+1,`sound(${i})`}function Ko(e,t){let n=e.text.slice(e.i),r=/^([0-9]+(?:\.[0-9]+)?|\.[0-9]+)(s|hz|bpm)(?![A-Za-z0-9_.])/.exec(n);if(r){e.i+=r[0].length;let n=parseFloat(r[1]);return r[2]===`s`?n:(n>0||e.fail(`${t}=${r[0]}: a rate is above 0`,e.i-r[0].length,r[0].length),1/We(n,r[2]))}let i=/^[0-9.]+[a-z]+(?![A-Za-z0-9_.])/.exec(n)?.[0];if(i&&!uo(e)){let n=i.endsWith(`ms`)?parseFloat(i)/1e3:.5;e.fail(`${t}=${i} is no length: seconds (${t}=${n}), a note value (${t}=8n) or a rate's turn (${t}=120bpm)`,e.i,i.length)}let a=mn.has(t)?/^&/:/^&[A-Za-z_]\w*(?::|\s*[*/]\s*(?:[0-9.]|free\())/;return uo(e)||n.startsWith(`cycle(`)||a.test(n)?go(e,!1):null}function qo(e,t,n){let r=e.i;if(n===`level`&&(e.peek()===`&`||/^(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+|free\([^()]*\))\s*\*/.test(e.text.slice(e.i)))){let i=[],a=1;for(let t=!0;;t=!1){let n=e.i;if(!t){if(e.skipSpace(),e.peek()!==`*`){e.i=n;break}e.i++,e.skipSpace()}let r=e.freeNumber(L.level),o=r===null?e.match(/(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)/y):String(r);o===null?i.push(e.cellRef(`a level cell or a number, like level=&accent*&duck*.4`,`in level=`)):a*=parseFloat(o)}t.paramCells[n]={range:null,factors:i,span:e.span(r)},a!==1&&(t.params[n]=a),t.paramSpans[n]=e.span(r);return}if(pn.has(n)||t.map?.kind===`adsr`&&hn.has(n)){let i=Ko(e,n);if(i!==null){typeof i==`number`?t.params[n]=i:t.paramClocks[n]=i,t.paramSpans[n]=e.span(r);return}}if((n===`s`||n===`at`)&&e.text.startsWith(`sound(`,e.i)){t.params[n]=Go(e,`${n}=sound(…)`),t.paramSpans[n]=e.span(r);return}if(n===`s`&&e.text.startsWith(`input(`,e.i)){let i=e.text.indexOf(`)`,e.i),a=i<0?``:e.text.slice(e.i+6,i);(i<0||ki(`input(${a})`)===null)&&e.fail(`s=input(…) names a live input of the host: a letter, then letters, digits, _ . or -, s=input(EP-133)`,r,(i<0?e.text.length:i+1)-r),e.i=i+1,t.params[n]=`input(${a})`,t.paramSpans[n]=e.span(r);return}let i=n===`s`?e.text.slice(e.i).match(/^([A-Za-z]+)\.\.([A-Za-z]+)/):null;if(i){e.i+=i[0].length;let n=[];for(;;){let t=e.i;if(e.skipSpace(),e.peek()!==`*`){e.i=t;break}e.i++,e.skipSpace(),n.push(e.cellRef(`a cell after *, like s=${i[0]} * &style[bite]`,`in s=`))}n.length===0&&e.fail(`s=${i[0]}: a blend of two waves is moved by cells, the share of the second: s=${i[0]} * &style[bite]`,r,e.i-r),t.params.s=i[1],t.paramCells.s={range:[0,1],factors:n,span:e.span(r),to:i[2]},t.paramSpans.s=e.span(r);return}let a=Jo(e,n,r);if(a){t.paramCells[n]=a,t.paramSpans[n]=e.span(r);return}let o=e.free(L.param,n);if(o!==null){t.params[n]=o.value,t.paramSpans[n]=e.span(r);return}let s=e.match(/-?[A-Za-z0-9_.]+/y);s===null&&e.fail(`Expected a value after ${n}=`);let c=/^-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)$/.test(s)?parseFloat(s):s,l=typeof c==`number`?e.text.slice(e.i).match(/^\s*\+\s*(-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+))\.\.(-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+))/):null;if(l&&typeof c==`number`){let t=e=>+(c+parseFloat(e)).toFixed(12),i=e.text.slice(e.i+l[0].length).match(/^(?:\s*\*\s*&[A-Za-z_]\w*)+/)?.[0].replace(/\s*\*\s*/g,` * `)??` * &lfo`;e.fail(`${n}=${s} + ${l[1]}..${l[2]}: a knob plus a CV is the range from the knob (decision 079) — ${n}=${t(l[1])}..${t(l[2])}${i}`,r,e.i+l[0].length-r)}t.params[n]=n===`ftype`&&typeof c==`number`?On(c)??c:c,t.paramSpans[n]=e.span(r)}function Jo(e,t,n){let r=Po(e,t);if(e.peek()===`(`&&Yo(e,t,r,n),e.peek()!==`&`&&!r)return null;let i=[];for(r||i.push(e.cellRef(`a cell after ${t}=`,`in ${t}=`));;){let a=e.i;if(e.skipSpace(),e.peek()!==`*`){e.i=a;break}e.i++,e.skipSpace(),e.peek()===`(`&&Yo(e,t,r,n),i.push(e.cellRef(`a cell after *, like ${t}=200..3000 * &fenv`,`in ${t}=`))}return r&&i.length===0&&e.fail(`${t}=${e.text.slice(n,e.i)}: a range is scaled by cells — ${t}=${e.text.slice(n,e.i)} * &fenv`,n,e.i-n),!r&&i.length>1&&e.fail(`${t}=: several cells multiply a range — ${t}=200..3000 * &a * &b`,n,e.i-n),{range:r,factors:i,span:e.span(n)}}function Yo(e,t,n,r){let i=e.text.indexOf(`)`,e.i),a=(i<0?e.text.slice(e.i+1):e.text.slice(e.i+1,i)).trim(),o=n?e.text.slice(r,e.i):`200..3000 * `;e.fail(`${t}=: a sum of cells is a cell of its own (decision 079), inline or named — ${t}=${o}&([${a}]), or &cv [${a}] then ${t}=${o}&cv`,e.i,i<0?1:i+1-e.i)}let Xo={init:`init= is now shift=`,out:`out= is now a command: out(voice, &cell) / step(&meter, bpm=…)`,time:`time= is now a command: out(voice, &cell) / step(&meter, bpm=…)`,rung:"rung= is retired: a piece’s tier is `tier:` in its file’s frontmatter",title:"title= is retired: a piece’s title is `title:` in its file’s frontmatter",tier:"tier= is retired: a piece’s tier is `tier:` in its file’s frontmatter",cycle:`cycle= is retired (decision 113): a clock comes round with % (step=1m%4m after four bars, step=cycle(&theme)%12 after twelve steps), a table read through with % on its reader (over=&key%2: two laps, then round; %0 its first entry), a grid’s size is its map’s (map=edo(19))`,...ya},Zo={off:[`on`,`switched off`],ramp:[`steps`,`ramps from each value to the next`],hold:[`notes`,`holds its values, starting no notes`],mirror:[`once`,`plays there and back`],gaps:[`latch`,`rests where the harmony rests`],edge:[`round`,`holds a ramp’s last value to the end of its lap`],tie:[`strike`,`holds a tone two steps share`],lead:[`jump`,`leads each tone to the octave nearest the chord before`],each:[`lowest`,`builds a chord on every note held`]};function Qo(e){let t=e.i;e.i+=5,e.peek()===`"`&&e.fail(`free("…") is a text, for spell(…): a braid left free is steps, free(0 2 4 ~)`,t,6);let n=e.text.indexOf(`)`,e.i);n<0&&e.fail(`')' to close free(…)`,t,e.i-t);let r=e.within(e.text.slice(e.i,n),e.i),i=[];for(;r.skipSpace(),!r.done();){let e=r.i,t=X(r);kn(t.atom).some(e=>e.kind!==`note`&&e.kind!==`rest`&&e.kind!==`chord`)&&r.fail(`A braid left free holds steps: numbers, rests (~), chords ([0,4]) and subsequences of them ([0 2]), held (@n) or repeated (!n)`,e,r.i-e),Y(r,i,t)}i.length||e.fail(`free(…) around a braid needs steps: free(0 2 4 ~)`,t,n-t+1),e.i=n+1;let a=i.reduce((e,t)=>e+t.repeat*t.elongate,0);return e.frees.push({key:`braid`,value:0,unit:``,lo:0,hi:a,span:e.place(t),braid:r.text.trim().replace(/\s+/g,` `)}),{kind:`list`,tokens:i}}function $o(e,t){let n={over:null,base:null,shift:null,step:null,map:null,stride:null,env:null,pitch:null,on:null,snap:null,show:null,label:null,laps:null,helix:null,tags:null,about:null,style:null,reach:null,chance:null,seed:null,size:null,swing:null,bend:null,swingMoves:null,legato:null,params:{},paramSpans:{},paramCells:{},paramClocks:{},playMove:null,read:null,playAt:null},r=/* @__PURE__ */ new Map,i=!1,a=null,o=null,s=null,c=null,l=!1,u=null,d=!1,f=null,p=null,m=null,h=!1,g=[],_=null,v=null,y=null,b=!1,x=null,S=-1,ee=``,C=/* @__PURE__ */ new Map,w=/* @__PURE__ */ new Map,T=null,E=[],D=null;for(;!e.done();){let t=e.i,h=n.map?.kind===`adsr`&&!w.size&&!_?Co[g.length]:void 0;if(h!==void 0&&hn.has(h)&&/^(?:pulse|beat|cycle\(|&\w+(?::|[*/])|[0-9.]+[a-z])/.test(e.text.slice(e.i))){qo(e,n,h);let r=e.within(String(n.params[h]??0),t);delete n.params[h],e.atBoundary()||e.fail(`Unexpected '${e.peek()}'`),Y(r,g,X(r));continue}if(e.peek()===`[`&&n.map?.kind===`style`&&!g.length&&!_&&!D){D=Ca(e);continue}if(e.peek()===`"`){let n=e.match(/"[^"]*"/y);n===null&&e.fail(`A text in quotes ends with a quote: "3/4"`,t,1),(T!==null||_||g.length)&&e.fail(`A text cell is one text alone, &meter "3/4": a cell has one braid`,t,n.length),e.atBoundary()||e.fail(`Unexpected '${e.peek()}'`),T=n.slice(1,-1);continue}let O=e.match(Ji);if(O!==null&&e.peek()===`=`){if(e.i++,O===`lead`&&e.noteName()!==null){(c||l)&&e.fail(`lead is given twice`,t,O.length),e.i=t+5;let n=e.noteName();(e.peek()!==`.`||e.text[e.i+1]!==`.`)&&e.fail(`lead=lo..hi: the range its voices keep to, two notes, lead=C3..C5`),e.i+=2;let r=e.noteName();r===null&&e.fail(`lead=lo..hi: the range its voices keep to, two notes, lead=C3..C5`),r-n<12&&e.fail(`${e.text.slice(t,e.i)}: the range spans at least an octave, so every tone has a place in it`,t,e.i-t),e.atBoundary()||e.fail(`Unexpected '${e.peek()}'`),c={at:t,len:e.i-t,range:[n,r]};continue}if(Object.hasOwn(Zo,O)){({off:i,ramp:p,hold:m,mirror:f,gaps:o,edge:a,tie:s,lead:c||l,each:u||d})[O]&&e.fail(`${O} is given twice`,t,O.length);let[n,r]=Zo[O],h=e.int(`${O}=1 (${r}) or ${O}=0 (${n}), or free(1, 0..1, "${n} ${O}")`,L.word,O);h!==0&&h!==1&&e.fail(`${O}=${h}: 1 ${r}, 0 ${n}`,t,e.i-t);let g={at:t,len:e.i-t};h===1?O===`off`?i=!0:O===`ramp`?p=g:O===`hold`?m=g:O===`mirror`?f=g:O===`gaps`?o=g:O===`tie`?s={...g,on:!0}:O===`lead`?c=g:O===`each`?u=g:a=g:O===`tie`?s={...g,on:!1}:O===`lead`?l=!0:O===`each`&&(d=!0);continue}let h=O in Mo||O in U?O:sn[O]??null;if(h===null&&Co.includes(O)){w.has(O)&&e.fail(`${O}= is given twice`,t,O.length),w.set(O,t),qo(e,n,O),e.atBoundary()||e.fail(`Unexpected '${e.peek()}'`);continue}if(h===null&&K.includes(O)){C.has(O)&&e.fail(`${O}= is given twice`,t,O.length);let r=e.i,i=/^(-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+))\s*(?:±|\+-)\s*([0-9]+(?:\.[0-9]+)?|\.[0-9]+)(?![0-9.])(?!\s*\*)/.exec(e.text.slice(e.i));if(i){C.set(O,{value:i[1],at:t}),n.reach={...n.reach??{},[O]:parseFloat(i[2])},e.i+=i[0].length,e.atBoundary()||e.fail(`Unexpected '${e.peek()}'`);continue}let a=/^(-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+))\s*\.\.\s*(-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+))(?![0-9.])(?!\s*\*)/.exec(e.text.slice(e.i));if(a){let[i,o]=[parseFloat(a[1]),parseFloat(a[2])],[s,c]=G.find(e=>e.name===O).range;i<=o||e.fail(`${O}=${a[1]}..${a[2]}: a breadth's ends run low to high, ${O}=${a[2]}..${a[1]}`,r,a[0].length),(i<s||o>c)&&e.fail(`${O}= is an area within the axis, ${s} to ${c}: ${O}=${Math.max(s,i)}..${Math.min(c,o)}`,r,a[0].length);let[l,u]=dr(i,o);C.set(O,{value:String(l),at:t}),n.reach={...n.reach??{},[O]:u},e.i+=a[0].length,e.atBoundary()||e.fail(`Unexpected '${e.peek()}'`);continue}let o=/^(?:free\([^)]*\)|-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+))\s*(?:\.\.|±|\+-)/.test(e.text.slice(e.i));if(e.text.startsWith(`free(`,e.i)&&!o)C.set(O,{value:String(Fo(e,O).value),at:t});else if(e.peek()===`&`||o){let i=e.frees.length;qo(e,n,O);let a=n.paramCells[O];a||e.fail(`${O}=: a moving axis is a range within it and the cell that moves it, ${O}=0..1 * &walk`,r,e.i-r);let[o,s]=G.find(e=>e.name===O).range;for(let t of e.frees.slice(i))t.param!==`${O} reach`&&(t.lo<o||t.hi>s)&&e.fail(`${O}=: a window's end moves within the axis, ${o} to ${s}: free(${t.value}, ${Math.max(o,t.lo)}..${Math.min(s,t.hi)})`,r,e.i-r);let c=/±|\+-/.test(e.text.slice(r,e.i)),[l,u]=a.range??[o,s];c?[l,u]=[Math.min(s,Math.max(o,l)),Math.min(s,Math.max(o,u))]:l>=o&&l<=s&&u>=o&&u<=s||e.fail(`${O}= moves within the axis, ${o} to ${s}: ${O}=${o}..${s} * &walk`,r,e.i-r),a.range&&(n.paramCells[O]={...a,range:[l,u]}),C.set(O,{value:String(l),at:t})}else e.num(`a number after ${O}= (an axis of a style, 0 to 1), or a slider, ${O}=free(.3, 0..1)`,L.axis,O),C.set(O,{value:e.text.slice(r,e.i),at:t});e.atBoundary()||e.fail(`Unexpected '${e.peek()}'`);continue}if(h===null){O in Xo&&e.fail(Xo[O],t,O.length);let n=Tn(O);e.fail(`Unknown attribute ${O}=${n?` — did you mean ${n}=?`:``} (a cell: ${Object.keys(an).join(` `)}; a sound or a physical cell: ${un().join(` `)})`,t,O.length)}let g=h===`loop`?`step`:h;if(r.has(g)){let i=r.get(g);e.fail(g===`step`&&n.step.whole!==(O===`loop`)?`step= and loop= say the same thing two ways — pick one`:i===O?`${O}= is given twice`:`${O}= and ${i}= are one parameter, ${h}= — given twice`,t,O.length)}r.set(g,O),O===`clip`&&e.warn(`clip= is Strudel's name for legato= — write legato= (Normalise rewrites it)`,t,O.length),(Mo[h]?.read??(h===`swing`||h===`legato`?Wo:h===`bend`?Vo:fn.has(h)?Ro:h.startsWith(`compressor`)?Uo:qo))(e,n,h,t),e.atBoundary()||e.fail(`Unexpected '${e.peek()}'`)}else if(O===`free`&&e.peek()===`(`&&n.map?.kind===`style`&&/^\(\s*[^,()]*,/.test(e.text.slice(e.i))){let n=K[g.length];n===void 0&&e.fail(`A style has ${K.length} axes (${K.join(` `)}): this value is one more`,t,O.length),e.i=t;let r=e.within(String(Fo(e,n).value),t);Y(r,g,X(r))}else if(O===`free`&&e.peek()===`(`&&No.test(e.text.slice(e.i)))_&&e.fail(b?Ke:`A cell has one braid: a generator or a list of steps`,t,O.length),e.i=t,Y(e,g,X(e));else if(O===`free`&&e.peek()===`(`)(_||g.length)&&e.fail(Ke,t,O.length),e.i=t,_=Qo(e),b=!0,S=e.i,ee=e.text.slice(t+5,e.i-1).trim();else if(O===`sound`&&e.peek()===`(`)(_||g.length||T!==null)&&e.fail(So,t,O.length),e.i=t,E.push(Go(e,`sound(…) in a braid`)),e.atBoundary()||e.fail(`Unexpected '${e.peek()}'`);else if(O===`fill`&&e.peek()===`(`){(_||g.length)&&e.fail(`A cell has one braid: fill() is all of it`,t,O.length),e.i++;let n=[];for(;e.skipSpace(),e.peek()!==`)`;){let t=e.i;for(;e.i<e.text.length&&!/[\s,)]/.test(e.text[e.i]);)e.i++;e.i===t&&e.fail(`fill(…): a fragment's id, a fill's name and the clock it reads, by commas`,t,1),n.push(e.text.slice(t,e.i)),e.skipSpace(),e.peek()===`,`&&e.i++}e.i++,(n.length>3||n[2]!==void 0&&!n[2].startsWith(`&`))&&e.fail(`fill(id, name, &clock): at most three, the clock a cell`,t,e.i-t),x={fragment:n[0]??null,name:n[1]??null,clock:n[2]?.slice(1)??null}}else if(O!==null&&en(O)&&e.peek()===`(`){if(E.length&&e.fail(So,t,O.length),(_||g.length||T!==null)&&e.fail(b?Ke:`A cell has one braid: a generator or a list of steps`,t,O.length),O===`fifths`){let n=Yt(e,t);_=n.braid,y=n.shift}else if(O===`scale`){let n=Jt(e,t);_={kind:`scan`,steps:n.steps,span:n.span,...n.mode?{mode:n.mode}:{},...n.even?{even:n.even}:{}},v=n.key}else _=rn(e,O,t)}else if(O!==null&&Xa.includes(O)&&e.peek()===`(`)_&&e.fail(b?Ke:`A cell has one braid: a generator or a list of steps`),e.i=t,Y(e,g,X(e));else if(O===`off`&&e.atBoundary())i&&e.fail(`off is given twice`,t,O.length),i=!0;else if(O===`ramp`&&e.atBoundary())p&&e.fail(`ramp is given twice`,t,O.length),p={at:t,len:O.length};else if(O===`hold`&&e.atBoundary())m&&e.fail(`hold is given twice`,t,O.length),m={at:t,len:O.length};else if(O===`wrap`&&e.atBoundary())e.fail(`wrap is gone: a ramp comes round now (#1030); write ramp alone, or ramp edge to hold its last value`,t,O.length);else if(O===`mirror`&&e.atBoundary())f&&e.fail(`mirror is given twice`,t,O.length),f={at:t,len:O.length};else if(O===`gaps`&&e.atBoundary())o&&e.fail(`gaps is given twice`,t,O.length),o={at:t,len:O.length};else if(O===`tie`&&e.atBoundary())s&&e.fail(`tie is given twice`,t,O.length),s={at:t,len:O.length,on:!0};else if(O===`lead`&&e.atBoundary())(c||l)&&e.fail(`lead is given twice`,t,O.length),c={at:t,len:O.length};else if(O===`each`&&e.atBoundary())(u||d)&&e.fail(`each is given twice`,t,O.length),u={at:t,len:O.length};else if(O===`edge`&&e.atBoundary())a&&e.fail(`edge is given twice`,t,O.length),a={at:t,len:O.length};else{if(O!==null&&(/^[A-G](?:b?-?[0-9]*)$/.test(O)||O===`_`||Object.hasOwn(nt,O))?e.i=t:O!==null&&e.fail(`Unexpected '${O}'`,t,O.length),_&&b&&e.peek()===`)`&&e.fail(`A ')' with nothing to close: free(${ee}) ends at its first ')'`,t,1),_&&t===S&&/[@!*/?:]/.test(e.peek())){let n=/^\S+/.exec(e.text.slice(t))[0];e.fail(`free(${ee})${n}: a modifier goes on its steps, inside the parentheses: free([${ee}]${n})`,t,n.length)}_&&e.fail(b?Ke:`A cell has one braid: a generator or a list of steps`,t,1),T!==null&&e.fail(`A text cell is one text alone, &meter "3/4": a cell has one braid`,t,1),E.length&&e.fail(So,t,1),Y(e,g,X(e))}}if(D&&(C.size||g.length||_||T!==null)&&e.fail(`A style is its axes or a sum, not both: what moves an axis is a term, [&pop + &(map=style harm=.05)]`,0,e.text.trimEnd().length),C.size){let[t,{at:r}]=[...C][0];n.map?.kind!==`style`&&e.fail(`${t}= is an axis of a style: it goes on a map=style cell (&funk map=style sync=.3 harm=.45 bite=.55 mood=.5)`,r,t.length),(_||g.length)&&e.fail(`A style writes its axes by name (sync=.3) or in order (.3 .45 .55 .5), not both`,r,t.length);let i=K.filter(e=>!C.has(e));i.length&&e.fail(`A style names every axis: ${i.map(e=>`${e}=`).join(` `)} ${i.length===1?`is`:`are`} missing (its axes: ${K.join(` `)})`,r,t.length);for(let t of K){let{value:n,at:r}=C.get(t),i=e.within(n,r+t.length+1);Y(i,g,X(i))}}if(w.size){let[t,r]=[...w][0];n.map?.kind!==`adsr`&&e.fail(Xo[t]??`${t}= is a slot of an envelope: it goes on a map=adsr cell`,r,t.length),(_||g.length)&&e.fail(`An envelope writes its slots by name (attack=.01) or in order (.01 .3 .5 .4), not both`,r,t.length);let i=Co.filter(e=>!w.has(e));i.length&&e.fail(`An envelope names every slot: ${i.map(e=>`${e}=`).join(` `)} ${i.length===1?`is`:`are`} missing (its slots: ${Co.join(` `)})`,r,t.length);for(let t of Co){let r=w.get(t),i=n.paramCells[t],a=i?String(i.range?.[0]??0):n.paramClocks[t]?0:n.params[t];typeof a!=`number`&&typeof a!=`string`&&e.fail(`${t}= takes a number, a range scaled by cells, or a cell`,r,t.length),delete n.params[t];let o=e.within(String(a),r+t.length+1);Y(o,g,X(o))}}let O=_??(g.length?{kind:`list`,tokens:g}:{kind:`blank`});if(n.params.oneshot!==void 0){let t=n.paramSpans.oneshot,r=n.params.oneshot;r!==0&&r!==1&&e.fail(`oneshot= is 1 (each note played through) or 0 (as its step, the default)`,t?t.col-1:0,7),h&&e.fail(`oneshot is given twice: write oneshot=1 alone`,t?t.col-1:0,7),h=r===1,delete n.params.oneshot,delete n.paramSpans.oneshot}let k;if(n.params.note!==void 0){let t=n.paramSpans.note,r=n.params.note;(typeof r!=`number`||!Number.isInteger(r)||r<0||r>127)&&e.fail(`note= is a MIDI note, a whole number from 0 to 127 (36 a kick, 38 a snare)`,t?t.col-1:0,4),k=r,delete n.params.note,delete n.paramSpans.note}for(let[t,r,i]of[[`program`,127,`program= is a MIDI program, a whole number from 0 to 127`],[`bank`,16383,`bank= is a MIDI bank, a whole number from 0 to 16383 (sent as controllers 0 and 32)`]]){let a=n.params[t];if(a===void 0)continue;let o=n.paramSpans[t];(typeof a!=`number`||!Number.isInteger(a)||a<0||a>r)&&e.fail(i,o?o.col-1:0,t.length)}for(let t of Object.keys(n.params).filter(e=>/^cc\d+$/.test(e))){let r=n.params[t],i=n.paramSpans[t];(typeof r!=`number`||r<0||r>1)&&e.fail(`${t}= is a controller's share, from 0 to 1 (sent as 0 to 127): ${t}=.5, or moved, ${t}=&sweep`,i?i.col-1:0,t.length)}for(let[t,r]of Object.entries(n.paramCells))if(/^cc\d+$/.test(t)&&r.range&&(Math.min(...r.range)<0||Math.max(...r.range)>1)){let r=n.paramSpans[t];e.fail(`${t}= moves within a share, 0 to 1: ${t}=0..1 * &sweep`,r?r.col-1:0,t.length)}if(h&&(n.paramCells.glide||typeof n.params.glide==`number`&&n.params.glide>0)){let t=n.paramSpans.glide;e.fail(`oneshot or glide=: a voice plays each note through, or ties them as one`,t?t.col-1:0,5)}if(y!==null&&y!==0&&(n.shift!==null&&e.fail(`fifths(n) turns it already: write fifths() and shift=, or fifths(n) alone`),n.shift=y),v&&(n.over&&e.fail(`scale(…) reads through a key of its own: drop over=, or write the key as a cell (&mode over=&key scan(…))`,n.over.span.col-1,n.over.span.len),n.over=v),m&&(p||n.map?.kind===`lin`)&&e.fail(`hold or ramp, not both: a line reads its values one way`,m.at,m.len),p){let t={...e.place(p.at),len:p.len};n.map?.kind===`lin`?e.fail(`ramp and map=lin say one thing: write ramp`,p.at,p.len):n.map&&n.map.kind!==`amp`&&e.fail(`ramp ramps a level as written: with map=${n.map.kind===`table`?`&`+n.map.table.name:n.map.kind} it isn't read yet — write ramp alone`,p.at,p.len),n.map={kind:`lin`,span:t}}else n.map?.kind===`lin`&&!m&&e.warn(`map=lin is ramp now (#782): write ramp (Migrate rewrites it)`,n.mapAt??0,7);if(f){if(O.kind!==`list`)e.fail(`mirror reflects a list of steps: this braid is a generator or empty`,f.at,f.len);else if(p&&a)e.fail(`mirror ramps back to where it began, so it has no edge: write mirror alone`,f.at,f.len);else{let e=O.tokens,t=p?e.slice(1,-1).reverse():[...e].reverse();O={...O,tokens:[...e,...t]}}}o&&!n.over&&e.fail(`gaps rests where the harmony it reads rests: it needs over=&harmony`,o.at,o.len),u&&!n.on&&e.fail(`each builds a chord on every note the line on= reads holds: it needs on=, like over=&key on=&in each`,u.at,u.len),n.on&&!n.over&&e.fail(`on=&${n.on.name} counts the degrees of the table a line reads from the note it holds: it needs over=, like over=&key on=&${n.on.name}`,n.on.span.col-1,n.on.span.len),n.snap&&!n.over?e.fail(`snap= moves what a mix plays onto the table it reads: it needs over=, like &locked over=&key snap=0 [&in * &lead]`,n.snap.at,n.snap.len):n.snap&&(O.kind!==`list`||O.tokens.length!==1||O.tokens[0].atom.kind!==`mix`)&&e.fail(`snap= moves what a mix plays onto its table: its braid is one mix, like &locked over=&key snap=0 [&in * &lead]`,n.snap.at,n.snap.len),O.kind===`list`&&O.figure&&!n.over&&e.fail(`${O.figure.kind}(${O.figure.laps}) plays over the chord in force: it needs over=&harmony`,O.tokens[0].span.col-1,O.tokens[0].span.len),n.helix!==null&&a&&e.fail(`edge holds the last value, and helix= climbs on from it: a line has one end, write one`,a.at,a.len),n.read&&O.kind!==`blank`&&e.fail(`read= is a read head’s, which has no braid: a gate plays its notes with play= (&out play=&tune &lead)`,n.read.at,n.read.len),!n.read&&typeof n.params.play==`string`&&O.kind===`blank`&&e.warn(`play= on a read head is read= now (#782): read=&${n.params.play} (Migrate rewrites it); play= is a gate's alone`,n.playAt??0,5),n.playMove&&O.kind===`blank`&&e.warn(`${n.playMove.as} after play=: [>>n], ^ and ^$ move what a gate plays (one with a braid: &out play=${n.playMove.as} &lead); a read head reads the tape itself, so the move is ignored`,n.playMove.at,n.playMove.len);let te=n.playMove&&O.kind!==`blank`?{...n.playMove.shift?{shift:n.playMove.shift}:{},...n.playMove.transpose?{transpose:n.playMove.transpose}:{},...n.playMove.degree?{degree:n.playMove.degree}:{}}:null,{over:A,base:ne,shift:re,step:ie,map:ae,stride:j,env:oe,pitch:se,show:ce,label:le,tags:ue,about:de,style:fe,laps:pe,chance:me,seed:he,size:M,swing:N,bend:ge,swingMoves:_e,legato:ve,params:ye,paramSpans:be,paramCells:xe,paramClocks:Se}=n;return{name:t.name,span:t.span,over:A,...ne?{base:ne}:{},...n.reach?{reach:n.reach}:{},...D?{sum:D}:{},shift:re,off:i,...a?{edge:!0}:{},...o?{gaps:!0}:{},...n.on?{on:n.on}:{},...n.snap?{snap:n.snap.n,...n.snap.from?{snapFrom:n.snap.from}:{}}:{},...s?{tie:s.on}:{},...c?{lead:c.range?{range:c.range}:{}}:{},...u?{each:!0}:{},...m?{hold:!0}:{},...f?{mirror:!0}:{},...h?{oneshot:h}:{},...k===void 0?{}:{drumNote:k},step:ie,map:ae,stride:j,bound:null,env:oe,pitch:se,show:ce,label:le,tags:ue,about:de??void 0,...fe?{style:fe}:{},...n.helix===null?{}:{helix:n.helix},laps:pe,chance:me,...n.chanceFrom?{chanceFrom:n.chanceFrom}:{},seed:he,size:M,...N?{swing:N}:{},...ge?{bend:ge}:{},..._e?{swingMoves:_e}:{},...ve?{legato:ve}:{},params:ye,paramSpans:be,paramCells:xe,paramClocks:Se,...te?{playMove:te}:{},...n.read?{readHead:!0}:{},braid:O,...x?{fill:x}:{},...T===null?{}:{text:T},...E.length?{strip:E}:{},frees:[...e.frees]}}function es(e){e.skipSpace(),e.text.startsWith(`&(`,e.i)&&e.fail(`An unnamed cell &( … ) goes where a cell is used; a line declares a named one: &name …`);let t=e.cellRef(`a cell name like &theme`,`names the line`);return t.digit&&e.fail(`&${t.name}.${t.digit} is a digit of &${t.name}, read where it is used; a line names a cell: &name …`,t.span.col-1,t.span.len),(t.pick||t.shift)&&e.fail(`Brackets go where a cell is used (&x[0], &x[<<]), not where it is named — use shift= here`,t.span.col-1,t.span.len),e.peek()===`(`&&e.fail(`&name(…) is gone — write over=&…`),$o(e,t)}let ts=/^(#[0-9a-fA-F]{3,8}|[a-zA-Z]{3,20}|(?:rgb|rgba|hsl|hsla)\(\s*[-0-9.%\s,/]{1,40}\)|var\(--[a-z0-9-]{1,40}\))$/,ns=/^=== plugin ([a-z]+) ===\s*$/,rs=/^=== end ===\s*$/,is=/^=== plugin /m;function as(e,t=[],n=!1){if(!is.test(e))return{text:e,plugins:[],diagnostics:[]};let r=e.split(`
`),i=[],a=[],o=(e,t,n=`error`)=>a.push({severity:n,message:t,span:{line:e,col:1,len:Math.max(1,r[e-1]?.length??1)}});for(let e=0;e<r.length;e++){let a=ns.exec(r[e]);if(!a){rs.test(r[e])&&o(e+1,`=== end === without a plugin block before it (=== plugin name === … === end ===)`);continue}let s=e,c=s+1;for(;c<r.length&&!rs.test(r[c]);)c++;let l=r.slice(s+1,c).join(`
`);c<r.length||o(s+1,`plugin ${a[1]} has no === end === line`);let u=a[1];if(t.includes(u))o(s+1,`${u} is a show of its own: a plugin needs another name`);else if(i.some(e=>e.name===u))o(s+1,`plugin ${u} is written twice`);else{let e=ss(u,l,s+1,n);typeof e==`string`?o(s+1,`plugin ${u}: ${e}`):i.push(e)}for(let e=s;e<=Math.min(c,r.length-1);e++)r[e]=``;e=c}return{text:r.join(`
`),plugins:i,diagnostics:a}}function os(e){let t=e.indexOf(`{`);if(t<0||e.slice(0,t).trim())return null;let n=0,r=!1;for(let i=t;i<e.length;i++){let a=e[i];if(r)a===`\\`?i++:a===`"`&&(r=!1);else if(a===`"`)r=!0;else if(a===`{`)n++;else if(a===`}`&&--n===0)return{json:e.slice(t,i+1),rest:e.slice(i+1)}}return null}function ss(e,t,n,r){let i=os(t);if(!i)return`starts with its manifest, a { … } of JSON: { "fits": ["meter"], "size": 200 }`;let a;try{a=JSON.parse(i.json)}catch(e){return`its manifest is not JSON (${e.message})`}if(typeof a!=`object`||!a||Array.isArray(a))return`its manifest is an object`;let o=a,s=[`fits`,`size`,`rim`,`meaning`,`dial`,`tokens`],c=Object.keys(o).find(e=>!s.includes(e));if(c)return`its manifest has no "${c}" (it has: ${s.join(`, `)})`;if(!Array.isArray(o.fits)||!o.fits.length||!o.fits.every(e=>typeof e==`string`))return`"fits" lists the kinds of cell it shows: ["meter"]`;let l=o.size??200;if(typeof l!=`number`||!(l>=60&&l<=400))return`"size" is a number from 60 to 400`;if(o.rim!==void 0&&typeof o.rim!=`boolean`)return`"rim" is true or false`;if(o.meaning!==void 0&&typeof o.meaning!=`string`)return`"meaning" is a text`;let u=null;if(o.dial!==void 0){let e=o.dial;if(!(e&&typeof e==`object`&&typeof e.label==`string`&&typeof e.turn==`number`&&e.turn>0&&typeof e.key==`number`&&e.key>0))return`"dial" is { "label": "The day", "turn": 86400, "key": 3600 }: a name, seconds for a turn, seconds for a key press`;u={label:e.label,turn:e.turn,key:e.key}}let d={};if(o.tokens!==void 0){let e=o.tokens;if(!e||typeof e!=`object`||Object.values(e).some(e=>typeof e!=`string`||!ts.test(e)))return`"tokens" maps names to colours (#rgb, rgb(…), hsl(…), a name, var(--x)): { "sun": "#ffd84a" }`;if(Object.keys(e).includes(`__proto__`))return`"tokens": a token can't be called __proto__`;Object.assign(d,e)}return{name:e,fits:o.fits,size:l,rim:o.rim!==!1,meaning:o.meaning??``,dial:u,tokens:d,code:i.rest.replace(/^\n+|\s+$/g,``),builtin:r,line:n}}function cs(e){let t=[],n=[],r=[],{text:i,plugins:a,diagnostics:o}=as(e),s=[...o],c=[],l=[],u=null;return i.split(`
`).forEach((e,t)=>{let n=na(e);u?(u.text+=` `,u.parts.push({line:t+1,start:u.text.length}),u.text+=n):u={text:n,line:t+1,parts:[{line:t+1,start:0}]},/[+*,[]\s*$/.test(u.text)||(l.push(u),u=null)}),u&&l.push(u),l.forEach(({text:e,line:i,parts:a})=>{let o=Ar(e)===void 0?Or(e):-1,l=o<0?e:e.slice(0,o);o>=0&&!kr(e.slice(o))&&s.push({severity:`error`,message:`through names the processor a voice’s notes go through, one after each: &lead loop=C4 from synth through chords through arpeggiator, a cell of the processor’s, or one attribute of it, set in parentheses (through arpeggiator(arp.legato=.3))`,span:{...ea(a,o),len:e.trimEnd().length-o}});let u=new ta(l,i,0,[],a,s,0,$o);if(u.done())return;if(mr(l)){let e=l.search(/\S/);s.push({severity:`error`,message:`use is retired (decision 065): a line says where its cells come from, &bd, &sd from gm_kit (a collection, by name) or &key from diatonic(mode=dorian) D (a template, with its arguments)`,span:{line:i,col:e+1,len:l.trimEnd().length-e}});return}let d=Ar(l);if(d!==void 0){let e=l.search(/\S/),t={line:i,col:e+1,len:l.trimEnd().length-e};if(d===null?s.push({severity:`error`,message:`A from line says where its cells come from: &key from harmonic_minor D, &bar from swung_4_4(swing=8n:.64) &tempo, &bd, &sd from gm_kit, &kick=bd from gm_kit (the piece’s &kick, the kit’s bd), * from gm_kit; the head’s attributes go before from (&key label="…" from …), each head’s after its name where a line takes several (&drums, &drumsOut show=mix from …), the named arguments in parentheses; with no id, a fragment’s signature: &bar from (&swing) &tempo`,span:t}):d.kind===`use`?n.push({id:d.id,names:d.names,span:t}):d.kind===`signature`&&r.push(...d.names.map(e=>e.slice(1))),d&&d.kind!==`use`)for(let e of d.attributes??[]){let n=/^([A-Za-z_][A-Za-z0-9_]*)=/.exec(e)?.[1];if(!n||n===`style`||n===`facet`)continue;let r=d.kind===`signature`?d.optional.map(e=>e.slice(1)):[];r.includes(n)||s.push({severity:`error`,message:d.kind===`declaration`?`${n}=: a collection's declaration says where it is found, style= and facet= (decision 089)`:`${n}= is no optional parameter of this template: a declaration's arguments are its optional parameters (${r.length?r.map(e=>`${e}=`).join(` `):`it has none`}), beside style= and facet=`,span:t})}}else try{let e=u.i,n=u.match(Ji);if(n===`step`&&u.peek()===`(`)u.fail(`step(…) is now a rate on the meter: &meter scan(27 23 26 24) step=84bpm`,e,4);else if(n===`out`&&/^\s*[(=]/.test(u.text.slice(u.i)))u.fail(`out is a cell now: &mix [&theme * &lead, …] and &out loop=SAMPLE_RATE map=sample &mix &mix`,e,3);else if(n===`cell`)u.fail(`The cell keyword is gone: a line starting with &name declares a cell`,e,4);else if(n===null){u.i=e;let n=es(u);if(u.holes.length&&n.base){s.push({severity:`error`,message:`base= and a cell read as the piece is built (seed=&s, 0!&n) are not yet one line: write the number, or the cell without base=`,span:n.base.span});return}let r=u.holes.length?{text:l,line:i,parts:a,lambdas:u.lambdas.map(e=>e.name),holes:[...u.holes]}:void 0;t.push(r?{...n,built:r}:n,...u.lambdas)}else u.fail(`A line declares a cell: &name …`,e,n.length)}catch(e){if(!(e instanceof $i))throw e;let n=/^\s*&([A-Za-z_][A-Za-z0-9_]*)/.exec(l);if(u.holes.length&&n){let e=l.indexOf(`&`),r={name:n[1],pick:null,shift:0,span:{...ea(a,e),len:n[0].length-n[0].indexOf(`&`)}};t.push({...$o(new ta(``,i,0,[],a,[],0,$o),r),built:{text:l,line:i,parts:a,lambdas:[],holes:[...u.holes]}});return}s.push({severity:`error`,message:e.message,span:{...ea(a,e.col),len:e.len}});let r=/^\s*&([A-Za-z_][A-Za-z0-9_]*)/.exec(l)?.[1];r&&c.push(r)}}),ci({cells:Ea(t,s),diagnostics:s,broken:c,plugins:a,...n.length?{takes:n}:{},...r.length?{offers:r}:{}})}let ls=/* @__PURE__ */ new Set([`over`,`braid`,`step`,`mix`,`midi`,`is`,`about`,`base`,`bend`,`style`,`swing`]),us=e=>!ls.has(e.port)&&e.band!==`sync`,ds=/* @__PURE__ */ new Set([`over`,`voice`,`mix`]),fs=/* @__PURE__ */ new Set([`braid`,`play`]),ps=e=>e.transforms.some(e=>e.some(e=>e.kind===`delay`));function ms(e,t,{part:n=()=>void 0,apart:r=()=>!1}={}){let i=new Set(e.flatMap(e=>e.kind===`cell`&&e.isMeter?[e.id]:[])),a=/* @__PURE__ */ new Map;for(let e of t){let t=n(e),o=ds.has(e.port)||fs.has(e.port)?e.port:e.band===`sync`&&!r(e)&&(i.has(e.target)||t&&e.port===`step`)?`step`:null;if(!o)continue;let s=`${e.from}|${o}|${t??``}`,c=a.get(s)??{port:o,part:t,readers:[]};c.readers.push(e),a.set(s,c)}return[...a.values()].filter(({port:e,readers:t})=>(t.length>1||e===`step`)&&(!fs.has(e)||t.some(ps))).map(({port:e,part:t,readers:n})=>({id:`net:${n[0].from}:${e}${t?`:${t}`:``}`,owner:n[0].from,port:e,band:n[0].band,readers:n.map(e=>e.id),delayed:n.some(ps),...t?{part:t}:{}}))}let hs=e=>e.kind!==`junction`,gs=e=>typeof e.params.motor==`number`||typeof e.params.belt==`number`||typeof e.params.write==`string`||typeof e.params.body==`string`;function _s(e,t){let n=new Map(t.map(e=>[e.id,e]));return ms(e,t,{part:e=>e.bulb,apart:e=>!!e.belt}).map(({part:e,...t})=>{if(!e)return t;let r=n.get(t.readers[0])?.bulbAt;return{...t,bulb:e,...r?{bulbAt:r}:{}}})}function vs(e){return[...e.nodes.map(e=>e.id).sort(),`|`,...e.edges.map(e=>e.id).sort()].join(` `)}function ys(e,t){return e.petalOf?.5:e.kind===`junction`?0:e.cell?gs(e.cell)?3:e.kind===`cell`&&e.isMeter?2.5:t?2:e.kind===`voice`||e.cell.mix||e.cell.sink||Le(e.cell)?1.5:1:1}function bs(e){return e.belt?3:e.band===`none`?.3:e.band===`sync`?2:e.band===`cv`&&e.width>1?1+Math.log2(e.width)/3:1}function xs(e,t){return e.w*t.w*(e.kind!==void 0&&e.kind===t.kind?2:1)}function Ss(e,t,n){let r=e.reduce((e,t)=>e+t.x,0)/e.length,i=e.reduce((e,t)=>e+t.y,0)/e.length,a=e.map(e=>Math.hypot(e.x-r,e.y-i)).sort((e,t)=>e-t);return{x:r,y:i,r:Math.max(a[Math.floor(a.length*.8)]+t,n)}}function Cs(e,t,n,r,i,a,o,s){let c=(n-e)*(s-a)-(r-t)*(o-i);if(Math.abs(c)<1e-9)return!1;let l=((i-e)*(s-a)-(a-t)*(o-i))/c,u=((i-e)*(r-t)-(a-t)*(n-e))/c;return l>1e-6&&l<1-1e-6&&u>1e-6&&u<1-1e-6}function ws(e,t,n,r,i,a,o){let s=2*n-(e+i)/2,c=2*r-(t+a)/2,l=1-o;return{x:l*l*e+2*l*o*s+o*o*i,y:l*l*t+2*l*o*c+o*o*a}}function Ts(e,t,n,r,i,a){let[o,s]=[i-n,a-r],c=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/(o*o+s*s||1)));return Math.hypot(e-(n+c*o),t-(r+c*s))}function Es(e,t){return Ds(e,t).count}function Ds(e,t){let n=new Map(e.map(e=>[e.id,e])),r=(t,n)=>e.some(e=>Math.hypot(t-e.x,n-e.y)<e.r),i=t.flatMap(e=>{if(e.path)return[{a:e.a,b:e.b,pieces:e.path.filter(e=>!r((e[0]+e[2])/2,(e[1]+e[3])/2)),belt:!1,w:e.weight??1,kind:e.kind,loom:e.loom}];let t=e.from??n.get(e.a),i=n.get(e.b);if(!t||!i)return[];if(e.runs)return e.runs.map(t=>({a:e.a,b:e.b,pieces:[t],belt:!0,w:e.weight??1,kind:e.kind,loom:void 0}));let a=e.mid??{x:(t.x+i.x)/2,y:(t.y+i.y)/2},o=Array.from({length:17},(e,n)=>ws(t.x,t.y,a.x,a.y,i.x,i.y,n/16)),s=[];for(let e=0;e<16;e++){let[t,n]=[o[e],o[e+1]];r((t.x+n.x)/2,(t.y+n.y)/2)||s.push([t.x,t.y,n.x,n.y])}return[{a:e.a,b:e.b,pieces:s,belt:!1,w:e.weight??1,kind:e.kind,loom:void 0}]}),a=0,o=0;for(let t of i)if(t.belt)for(let n of e)!n.label&&n.id!==t.a&&n.id!==t.b&&t.pieces.some(e=>Ts(n.x,n.y,e[0],e[1],e[2],e[3])<n.r)&&(a++,o+=t.w);for(let e=0;e<i.length;e++)for(let t=e+1;t<i.length;t++){let[n,r]=[i[e],i[t]];n.a!==r.a&&n.a!==r.b&&n.b!==r.a&&n.b!==r.b&&(n.loom&&n.loom===r.loom||n.pieces.some(e=>r.pieces.some(t=>Cs(e[0],e[1],e[2],e[3],t[0],t[1],t[2],t[3])))&&(a++,o+=xs(n,r)))}return{count:a,cost:Math.round(o*10)/10}}function Os(e,t){let n=new Map(e.map(e=>[e.id,e])),r=e.filter(e=>!e.label||e.of),i=0;for(let e of t){if(e.runs)continue;let t=ks(e,n);if(!t.length)continue;let[a,o]=[e.a.split(`@`)[0],e.b.split(`@`)[0]],s=new Set([a,o,n.get(a)?.of,n.get(o)?.of].filter(Boolean));for(let e of r)s.has(e.id)||e.of&&s.has(e.of)||t.some(t=>Ts(e.x,e.y,t[0],t[1],t[2],t[3])<e.r*.7)&&i++}return i}function ks(e,t){if(e.path)return e.path;let n=e.from??t.get(e.a),r=t.get(e.b);if(!n||!r)return[];let i=e.mid??{x:(n.x+r.x)/2,y:(n.y+r.y)/2},a=Array.from({length:17},(e,t)=>ws(n.x,n.y,i.x,i.y,r.x,r.y,t/16));return a.slice(1).map((e,t)=>[a[t].x,a[t].y,e.x,e.y])}function As(e,t,n=[]){let r=e.filter(e=>!e.label),i=Ds(e,t),a=new Map(r.map(e=>[e.id,e])),o=e=>r.length?Math.max(...r.map(e)):0,s=r.length?o(e=>e.x+e.r)+o(e=>-(e.x-e.r)):0,c=r.length?o(e=>e.y+e.r)+o(e=>-(e.y-e.r)):0,l=t.flatMap(e=>{let t=a.get(e.a),n=a.get(e.b);return t&&n&&t!==n?[Math.hypot(t.x-n.x,t.y-n.y)]:[]}),u=0;for(let e=0;e<r.length;e++)for(let t=e+1;t<r.length;t++){let[n,i]=[r[e],r[t]];u=Math.max(u,n.r+i.r-Math.hypot(n.x-i.x,n.y-i.y))}let d=/* @__PURE__ */ new Map;for(let e of r)for(let t of e.tags??[])(d.get(t)??d.set(t,[]).get(t)).push(e);let f=[...d].map(([e,t])=>({tag:e,...Ss(t,90,120)})),p=0;for(let e=0;e<f.length;e++)for(let t=e+1;t<f.length;t++){let[n,r]=[f[e],f[t]];!d.get(n.tag).some(e=>e.tags.includes(r.tag))&&Math.hypot(n.x-r.x,n.y-r.y)<n.r+r.r&&p++}let m=r.filter(e=>f.some(t=>!e.tags?.includes(t.tag)&&Math.hypot(e.x-t.x,e.y-t.y)<t.r)).length,h=n.flatMap(({from:e,to:t,angle:n})=>{let r=a.get(e),i=a.get(t);if(!r||!i)return[];let o=Math.atan2(i.y-r.y,i.x-r.x)-n;return[180/Math.PI*Math.abs(Math.atan2(Math.sin(o),Math.cos(o)))]});return{cells:r.length,crossings:i.count,cost:i.cost,width:Math.round(s),height:Math.round(c),edge:Math.round(l.length?l.reduce((e,t)=>e+t,0)/l.length:0),overlap:Math.max(0,Math.round(u)),clusters:p,intruders:m,aim:Math.round(h.length?h.reduce((e,t)=>e+t,0)/h.length:0),under:Os(e,t)}}function js(e){return new Set((e.nets??[]).flatMap(e=>e.port===`step`?e.readers:[]))}function Ms(e,t,n,r){let i=n.x-e.x,a=n.y-e.y,o=Math.hypot(i,a);if(o<=Math.abs(t-r)+1e-6)return null;let s=Math.atan2(a,i),c=Math.acos((t-r)/o),l=i=>{let a=s+i*c;return[{x:e.x+t*Math.cos(a),y:e.y+t*Math.sin(a)},{x:n.x+r*Math.cos(a),y:n.y+r*Math.sin(a)}]};return[l(1),l(-1)]}function Ns(e,t,n){let r=e*.32,i=(e,t)=>Math.max(t*.16,Math.min(t*.46,e));return[i(r,e),i(r/Math.max(.001,n),t)]}let Ps=e=>!!e.cell&&(!!e.cell.note||typeof e.cell.params.scope==`string`);function Fs(e){let t=new Set(e.nodes.filter(Ps).map(e=>e.id));if(!t.size)return e;let n=e.edges.filter(e=>!t.has(e.source)&&!t.has(e.target)),r=new Set(n.map(e=>e.id)),i=e.nets.flatMap(e=>{if(t.has(e.owner))return[];let n=e.readers.filter(e=>r.has(e));return n.length?[{...e,readers:n}]:[]});return{...e,nodes:e.nodes.filter(e=>!t.has(e.id)),edges:n,nets:i}}let Is={crush:16,distort:0,drive:.69,compressor:NaN,compressorRatio:12,compressorKnee:30,compressorAttack:.003,compressorRelease:.25,delaytime:.375,delayfeedback:.35},Ls=2048;(()=>{let e=new Float64Array(Ls);for(let t=0;t<Ls;t++)e[t]=Math.sin(2*Math.PI*t/Ls);return e})(),Is.delaytime,Is.delayfeedback,Math.log(3.8)/Math.log(200),Is.compressorRatio,Is.compressorKnee,Is.compressorAttack,Is.compressorRelease,new Set(ba.flatMap(e=>[e.name,...e.aliases]));let Rs=/* @__PURE__ */ `ramp.edge.mirror.hold.gaps.inverse.degree.from.fill.free.pulse.beat.cycle.scale.sound.input.major.minor.ionian.dorian.phrygian.lydian.mixolydian.aeolian.locrian.harmonic.melodic.pentatonic.minorpentatonic.blues.wholetone.resume.restart.none.unit.style.facet.sync.harm.bite.mood.role.part.kick.backbeat.ghost.hat.pedal.euclid.ostinato.clave.bass.pad.stab.lead.drums.ladder.12db.24db.invert.drop.spread.tie.each`.split(`.`);[.../* @__PURE__ */ new Set([...Object.keys(an),...Object.keys(U),...Object.keys(Qt),...Object.keys(_o),...Object.keys(ga),...Object.keys(Ie),...Object.keys(He),...Rs])];let zs=[[`^$`,`SHIFT_GRID`],[`..`,`RANGE`],[`<<`,`ROT_LEFT`],[`>>`,`ROT_RIGHT`],[`[`,`OPEN`],[`]`,`CLOSE`],[`(`,`CALL_OPEN`],[`)`,`CALL_CLOSE`],[`,`,`AND`],[`*`,`MUL`],[`+`,`ADD`],[`-`,`NEG`],[`/`,`SLOW`],[`@`,`DILATE`],[`!`,`COUNT`],[`^`,`SHIFT`],[`$`,`ABS`],[`?`,`MAYBE`],[`|`,`CHOOSE`],[`<`,`ALT_OPEN`],[`>`,`ALT_CLOSE`],[`:`,`AT`],[`%`,`ROUND`],[`~`,`REST`],[`_`,`HOLD`],[`=`,`IS`],[`.`,`DIGIT`],[`±`,`REACH`],[`#`,`SHARP`]],Z={SPACES:0,LINE:1,...Object.fromEntries(zs.map(([,e],t)=>[e,2+t])),CHAR:31,NAME:32,WORD:33,KEY:34,POOL_WORD:35,INT:36,NUMBER:37,TEXT:38,DOUBLE:39,DECIMAL:40,SMALL_INT:45,SHORT_NAME:61,SHORT_WORD:85,RESERVED:127},Bs=/* @__PURE__ */ `step=.map=.adsr.s=.env=.loop=.from.over=.pulse.style=.tags=.bite=.style.note=.sync=.harm=.sine.lpf=.hpf=.white.meter.seed=.sample.postgain=.free.ramp.mood=.saw.pitch=.tri.unit=.bpm.room=.lpq=.amp.even.gain=.scale.square.pan=.distort=.range=`.split(`.`);Z.SPACES,Z.LINE,{...Object.fromEntries(zs.map(([e,t])=>[Z[t],`\`${e}\` (${t.toLowerCase().replace(`_`,` `)})`]))},Z.NAME,Z.WORD,Z.KEY,Z.POOL_WORD,Z.INT,Z.NUMBER,Z.TEXT,Z.DOUBLE,{...Object.fromEntries(Array.from({length:5},(e,t)=>[Z.DECIMAL+t,`a number with ${t+1} fractional digit${t?`s`:``}`]))},Z.CHAR,{...Object.fromEntries(Array.from({length:16},(e,t)=>[Z.SMALL_INT+t,`the whole number ${t}`])),...Object.fromEntries(Array.from({length:24},(e,t)=>[Z.SHORT_NAME+t,`the name ${t}`])),...Object.fromEntries(Bs.map((e,t)=>[Z.SHORT_WORD+t,`\`${e}\``]))},`C D E F G A B`.split(` `);let Vs=[`rotate`,`drop`,`add`],Hs=[`transpose`,`invert`,`reverse`,`bend`,`trim`],Us=[`rotate`,`reverse`,`third`,`dominant`,`swap`,`substitute`];[.../* @__PURE__ */ new Set([...Vs,...Hs,...Us,`shift`,`split`])];let Ws={bands:`band`,bass:`bass`,counts:`count`,endings:`ending`,expression:`expression`,fills:`fill`,forms:`form`,generators:`generator`,guides:`guide`,harmony:`harmony`,instruments:`instrument`,laws:`law`,codes:`code`,melodic:`melodic`,meters:`meter`,modes:`mode`,modules:`module`,motifs:`motif`,performers:`performer`,rhythms:`rhythm`,sections:`section`,processors:`processor`,songs:`song`,stab:`stab`,styles:`style`},Gs=Object.fromEntries([`meter`,`rhythm`,`performer`,`module`,`form`].map(e=>[e,K.filter(e=>e!==`mood`)])),Ks=(e,t)=>{let n=t===void 0?void 0:Gs[t];return n?Object.fromEntries(Object.entries(e).filter(([e])=>n.includes(e))):e},qs=/^-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)$/,Js=/^&[A-Za-z_][A-Za-z0-9_]*(?:\s*,\s*&[A-Za-z_][A-Za-z0-9_]*)*$/;function Ys(e){let t=hr(e),n=t.findIndex(e=>e.text===`from`);if(n<1)return null;let r=e.slice(0,t[n].at).trim(),i=t.slice(n+1).map(e=>e.text),a=e=>/^[A-Za-z_][A-Za-z0-9_]*=/.test(e)||e===`*`||qs.test(e);if(r===`*`)return i.every(a)?i:null;if(!Js.test(r))return null;let o=0;return i[o]?.startsWith(`(`)&&o++,i[o]?.startsWith(`&`)&&!i[o].startsWith(`&(`)&&o++,o===0&&i.length&&!a(i[0])?null:i.slice(o).every(a)?i.slice(o):null}function Xs(e,t,n){let r=$s(e.slice(1,-1),`+`).map(e=>e.trim());if(r.length<2||r.some(e=>!e))return`style=${e}: a sum of points, [&acid + &(map=style bite=.1)]`;let i={};for(let a of r){let r=Zs(a,t,n);if(typeof r==`string`)return r;if(r.reach)return`style=${e}: a term of a sum has no reach (± r)`;for(let[e,t]of Object.entries(r.point))i[e]=(i[e]??0)+t}for(let e of Object.keys(i))i[e]=Math.round(Math.min(1,Math.max(0,i[e]))*1e9)/1e9;return{point:i}}function Zs(e,t,n,r){if(/^\[[\s\S]*\]$/.test(e))return Xs(e,t,n);if(/^&[A-Za-z_][A-Za-z0-9_]*$/.test(e)){let i=t.get(e.slice(1));if(!i)return`style=${e}: no style of that name in styles`;let a=r?.get(e.slice(1)),o=a?Ks(a,n):void 0;return o&&Object.keys(o).length?{point:Ks(i,n),reach:o}:{point:Ks(i,n)}}let i=/^&\(\s*map=style\s+([\s\S]*)\)$/.exec(e);if(!i)return`style=${e}: a style, &funk, an inline one, &(map=style sync=.3 bite=.55), or a sum, [&acid + &(map=style bite=.1)]`;let a=i[1].trim(),o=a.split(/\s+/);if(o.length===K.length&&o.every(e=>qs.test(e)))return{point:Object.fromEntries(K.map((e,t)=>[e,parseFloat(o[t])]))};let s={},c={},l=/([A-Za-z_]+)=(-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+))(?:\s*(?:±|\+-)\s*([0-9]+(?:\.[0-9]+)?|\.[0-9]+)|\s*\.\.\s*(-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)))?/y,u=0;for(;u<a.length;){for(;a[u]===` `;)u++;if(u>=a.length)break;l.lastIndex=u;let t=l.exec(a);if(!t)return`style=${e}: an axis by name, sync=.3, or an area on it, bite=0.45..0.65 (or bite=.55 ± .1)`;let[,n,r,i,o]=t;if(!K.includes(n))return`style=${e}: ${n} is no axis (the axes: ${K.join(` `)})`;if(n in s)return`style=${e}: ${n}= twice`;if(o!==void 0){let[t,i]=[parseFloat(r),parseFloat(o)];if(!(t<=i))return`style=${e}: ${n}=${r}..${o}: an area's ends run low to high`;[s[n],c[n]]=dr(t,i)}else s[n]=parseFloat(r);i!==void 0&&(c[n]=parseFloat(i)),u=l.lastIndex}return Object.keys(s).length?Object.keys(c).length?{point:s,reach:c}:{point:s}:`style=${e}: a point names an axis at least`}function Qs(e,t,n,r){let i=/^\(([\s\S]*)\)$/.exec(e),a=i?$s(i[1],`|`):[e],o=[];for(let i of a){let a=/^([\s\S]*?)(?:\s*\*\s*(-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)))?$/.exec(i.trim()),s=Zs(a[1].trim(),t,n,r);if(typeof s==`string`)return s;let c=a[2]===void 0?1:parseFloat(a[2]);if(!(c>0))return`style=${e}: a weight is a number above 0`;o.push({...s,weight:c})}return o}function $s(e,t){let n=[],r=0,i=0;for(let a=0;a<e.length;a++){let o=e[a];o===`(`||o===`[`?r++:o===`)`||o===`]`?r--:o===t&&r===0&&(n.push(e.slice(i,a)),i=a+1)}return n.push(e.slice(i)),n}function ec(e,t){let n=Ys(e);if(n===null)return null;let r=[],i=null,a=t.facet,o={};for(let e=0;e<n.length;e++){let s=n[e],c=s.indexOf(`=`);if(c<0){r.push(`${s}: an attribute, name=value`);continue}let l=s.slice(0,c),u=s.slice(c+1);l===`style`&&n[e+1]===`*`&&qs.test(n[e+2]??``)&&(u=`${u} * ${n[e+2]}`,e+=2),l===`style`?i=u:l===`facet`?a=u:t.template?/^[A-Za-z0-9_.#:/+*(),"' -]+$/.test(u)&&!/[&=]/.test(u)?o[l]=u:r.push(`${l}=${u}: an argument is a value (a word, a number, 8n:2/3, meter("7/8"))`):r.push(`${l}=: a collection's declaration has no arguments (style= and facet= only)`)}let s={...a===void 0?{}:{facet:a},...Object.keys(o).length?{args:o}:{}};if(i===null)return{points:[{point:{},weight:1,...s}],problems:r};let c=Qs(i,t.styles,a,t.areas);return typeof c==`string`?{points:[],problems:[...r,c]}:{points:c.map(({point:e,weight:t,reach:n})=>({point:e,weight:t,...s,...n?{reach:n}:{}})),problems:r}}function tc(e,t){let n=e.split(`
`).map(e=>jr(e)[0].trim()),r=n.some(e=>Ys(e)!==null&&!e.startsWith(`*`)),i=[],a=[],o=!1,s=!1;for(let e of n){let n=ec(e,{...t,template:r});n&&(o=!0,(e.startsWith(`*`)||Ys(e).length)&&(s=!0),i.push(...n.points),a.push(...n.problems))}return o?{association:i,problems:a,explicit:s}:null}let nc=(e,t)=>`${e}(${Object.entries(t).map(([e,t])=>`${e}=${t}`).join(`, `)})`;function rc(e,t){let n=Fa(e);if(!n)throw Error(`boundText: a template's arguments, but the text has no signature`);let r=Object.keys(t).map(e=>`&${e}`);for(let e of r)if(!n.optional.includes(e))throw Error(`boundText: ${e} is none of the signature's optional parameters (${n.optional.join(`, `)})`);let i=n.optional.filter(e=>!r.includes(e)),a=`${n.names.join(`, `)} from ${i.length?`(${i.join(`, `)}) `:``}${n.main??``}`.trimEnd(),o=new Set(r.filter(t=>RegExp(`base=${t}(?![A-Za-z0-9_])`).test(e))),s=!1;return e.split(`
`).flatMap(e=>{if(/^\s*(?:&[A-Za-z_]\w*\s*,\s*)*&[A-Za-z_]\w*\s+from(?:\s|$)/.test(e)&&Fa(e))return s?[]:(s=!0,[a]);let n=r.find(t=>RegExp(`^\\s*${t}(?![A-Za-z0-9_])`).test(e));return n?o.has(n)?[`${n} ${t[n.slice(1)]}`]:[]:[Object.entries(t).reduce((e,[t,n])=>o.has(`&${t}`)?e:e.replace(RegExp(`&${t}(?![A-Za-z0-9_])`,`g`),n),e)]}).join(`
`)}function ic(e){if(!e.association.some(e=>e.args))return[e];let t=e.association.filter(e=>!e.args),n=/* @__PURE__ */ new Map;for(let t of e.association){if(!t.args)continue;let r=nc(e.id,t.args),{args:i,...a}=t;n.set(r,{args:t.args,points:[...n.get(r)?.points??[],a]})}return[...t.length?[{...e,association:t}]:[],...[...n].map(([t,{args:n,points:r}])=>({id:t,text:rc(e.text,n),association:r}))]}let ac=/* @__PURE__ */ new Map([[`creeping bass`,`creeping_bass`],[`walking bass`,`walking_bass`],[`eighths bass`,`eighths_bass`],[`funk bass`,`funk_bass`],[`pumping bass`,`pumping_bass`],[`root bass`,`root_bass`],[`tiptoe bass`,`tiptoe_bass`],[`lead performer`,`lead_performer`],[`stab performer`,`stab_performer`],[`pad performer`,`pad_performer`],[`drums performer`,`drums_performer`],[`bass performer`,`bass_performer`],[`Charleston stabs`,`charleston_stabs`],[`Synth-pop drums`,`synth_pop_drums`],[`Funk drums`,`funk_drums`],[`Spooky drums`,`spooky_drums`],[`Lo-fi hip hop drums`,`lo_fi_hip_hop_drums`],[`Ghost drums`,`ghost_drums`],[`rumba clave 3-2`,`rumba_clave_3_2`],[`bossa nova clave`,`bossa_nova_clave`],[`Techno drums`,`techno_drums`],[`Kinderlied drums`,`kinderlied_drums`],[`Bossa nova drums`,`bossa_nova_drums`],[`Deep house drums`,`deep_house_drums`],[`son clave 3-2`,`son_clave_3_2`],[`Swing jazz drums`,`swing_jazz_drums`],[`son clave 2-3`,`son_clave_2_3`],[`bossa nova clave (one bar)`,`bossa_nova_clave_one_bar`],[`Ambient drums`,`ambient_drums`],[`Electro swing drums`,`electro_swing_drums`],[`7/8`,`odd_meter(meter="7/8")`],[`4/4 leaning lightly on 16n`,`funk_meter`],[`3/4`,`bar(meter="3/4")`],[`6/8`,`bar(meter="6/8")`],[`4/4 alla breve`,`bar(meter="4/4 in 2")`],[`4/4 swung on 8n`,`swing_meter`],[`10/8`,`odd_meter(meter="10/8")`],[`2/4`,`bar(meter="2/4")`],[`4/4`,`bar`],[`12/8`,`bar(meter="12/8")`],[`5/4`,`odd_meter`],[`4/4 leaning on 16n`,`lofi_meter`],[`vamp to the seventh`,`vamp_to_the_seventh`],[`vamp to the fifth`,`vamp_to_the_fifth`],[`vamp to the sixth`,`vamp_to_the_sixth`],[`tonic vamp`,`tonic_vamp`],[`vamp to the fourth`,`vamp_to_the_fourth`],[`haunted progression`,`haunted_progression`],[`dark cadence`,`dark_cadence`],[`muted trumpet`,`muted_trumpet`],[`round bass`,`round_bass`],[`haunted pad`,`haunted_pad`],[`brass stab`,`brass_stab`],[`upright bass`,`upright_bass`],[`bell and scale`,`bell_and_scale`],[`harmonic minor`,`harmonic_minor`],[`rounded binary`,`rounded_binary`],[`call and answer`,`call_and_answer`],[`meter_7_8`,`odd_meter(meter="7/8")`],[`meter_4_4_leaning_lightly_on_16n`,`funk_meter`],[`meter_3_4`,`bar(meter="3/4")`],[`meter_6_8`,`bar(meter="6/8")`],[`meter_4_4_alla_breve`,`bar(meter="4/4 in 2")`],[`meter_4_4_swung_on_8n`,`swing_meter`],[`meter_10_8`,`odd_meter(meter="10/8")`],[`meter_2_4`,`bar(meter="2/4")`],[`meter_4_4`,`bar`],[`meter_12_8`,`bar(meter="12/8")`],[`meter_5_4`,`odd_meter`],[`meter_4_4_leaning_on_16n`,`lofi_meter`],[`aeolian`,`diatonic(mode=aeolian)`],[`dorian`,`diatonic(mode=dorian)`],[`ionian`,`diatonic(mode=ionian)`],[`mixolydian`,`diatonic(mode=mixolydian)`],[`phrygian`,`diatonic(mode=phrygian)`],[`lydian`,`diatonic(mode=lydian)`],[`locrian`,`diatonic(mode=locrian)`]]);Object.freeze({filed:Object.freeze([]),points:Object.freeze([]),together:Object.freeze([])});let oc=e=>typeof e==`number`&&Number.isFinite(e);function sc(e,t){return typeof e!=`object`||!e?[`${t}: not a style point`]:Object.entries(e).flatMap(([e,n])=>oc(n)?[]:[`${t}: ${e} is ${String(n)}, not a number`])}function cc(e){let t=[],{id:n,text:r,association:i}=e;typeof n==`string`&&n.trim()||t.push(`no id`);let a=typeof n==`string`&&n.trim()?n:`(no id)`;return typeof r==`string`&&r.trim()||t.push(`${a}: no text`),!Array.isArray(i)||!i.length?t.push(`${a}: no style point in its association`):i.forEach((e,n)=>t.push(...lc(e,`${a}: point ${n+1}`))),t}function lc(e,t){let n=[];(!e||!oc(e.weight)||e.weight<=0)&&n.push(`${t}: weight ${String(e?.weight)}, not a number > 0`);let r=e?.facet;r===void 0||typeof r==`string`&&r.trim()||n.push(`${t}: facet ${String(r)}, not a name`),n.push(...sc(e?.point,t));let i=e?.reach;if(i!==void 0){if(typeof i!=`object`||!i)n.push(`${t}: its reach is not a map of axes`);else for(let[r,a]of Object.entries(i))!oc(a)||a<0?n.push(`${t}: its reach on ${r} is ${String(a)}, not a number ≥ 0`):typeof e?.point==`object`&&e.point!==null&&!Object.hasOwn(e.point,r)&&n.push(`${t}: a reach on ${r}, which its point doesn't name`)}return n}new Map([...ac].reverse().map(([e,t])=>[t,e]));let uc=[`id`,`association`],dc=[`point`,`weight`,`facet`,`args`],fc=(e,t)=>e.entries.find(e=>e.key===t);function pc(e,t){return e.kind===`list`?e.items.map((e,n)=>{let r=`point ${n+1}`;if(e.kind!==`map`)return t.push({line:e.line,message:`${r} is a map (point, weight, facet)`}),{point:{},weight:0};for(let n of e.entries)dc.includes(n.key)||t.push({line:n.line,message:`${r}: ${n.key} is none of point, weight, facet, args`});let i={},a=fc(e,`point`);if(!a)fc(e,`facet`)||t.push({line:e.line,message:`${r} has no point and no facet: a fragment of no style names the facet it is found as`});else if(a.value.kind!==`map`||!a.value.entries.length)t.push({line:a.line,message:`${r}: its point is a map of axes to numbers`});else for(let e of a.value.entries)e.value.kind===`scalar`&&typeof e.value.value==`number`?i[e.key]=e.value.value:t.push({line:e.line,message:`${r}: ${e.key} is ${JSON.stringify(J(e.value))}, not a number`});let o=fc(e,`weight`),s=o?.value.kind===`scalar`?o.value.value:!o&&!a?1:void 0;typeof s!=`number`&&t.push({line:o?.line??e.line,message:`${r}: ${o?`its weight is ${JSON.stringify(J(o.value))}, not a number`:`no weight`}`});let c=fc(e,`facet`),l=c?.value.kind===`scalar`?c.value.value:void 0;c&&typeof l!=`string`&&t.push({line:c.line,message:`${r}: its facet is ${JSON.stringify(J(c.value))}, not a name`});let u=fc(e,`args`),d={};if(u&&(u.value.kind!==`map`||!u.value.entries.length))t.push({line:u.line,message:`${r}: its args are a map of parameters to values`});else if(u&&u.value.kind===`map`)for(let e of u.value.entries){let n=e.value.kind===`scalar`?e.value.value:void 0;typeof n==`string`&&/^[A-Za-z0-9_.#:/+*(),"' -]+$/.test(n)&&!/[&=]/.test(n)||typeof n==`number`?d[e.key]=String(n):t.push({line:e.line,message:`${r}: its arg ${e.key} is ${JSON.stringify(J(e.value))}, not a value (a word, a number, 8n:2/3, meter("7/8"))`})}return{point:i,weight:typeof s==`number`?s:0,...typeof l==`string`?{facet:l}:{},...Object.keys(d).length?{args:d}:{}}}):(t.push({line:e.line,message:"the association is a list of points (`- point: …`)"}),[])}function mc(e,t={}){let n=e.split(/\r?\n/);if(n[0]!==`---`)return{problems:[{line:1,message:"no frontmatter: a fragment file starts with a line `---`"}]};let r=Ra(e);if(`problems`in r)return{problems:r.problems.map(e=>/^the frontmatter is a map/.test(e.message)?{...e,message:"the frontmatter is a map (`id: …`, `association: …`)"}:e)};let i=n.indexOf(`---`,1),a=wi(n.slice(1,i).join(`
`),2).node,o=[],s=fc(a,`id`),c=s?.value.kind===`scalar`?s.value.value:void 0;s?typeof c!=`string`&&o.push({line:s.line,message:`the id is ${JSON.stringify(J(s.value))}, not a string: quote it`}):o.push({line:1,message:`no id in the frontmatter`});let l=fc(a,`association`),u=tc(r.text,{...t.facet===void 0?{}:{facet:t.facet},styles:t.styles??/* @__PURE__ */ new Map,...t.areas?{areas:t.areas}:{}}),d=(r.map?.[0]?.line??i+2)-1;l&&u?.explicit?o.push({line:l.line,message:`the association is written twice: in the frontmatter and in the text’s declarations (decision 089): keep the declarations`}):!l&&!u&&o.push({line:1,message:"no association: no declaration in the text (`* from style=…`, a signature with style=) and none in the frontmatter"}),u&&!l&&o.push(...u.problems.map(e=>({line:d,message:e})));let f=l?pc(l.value,o):u?.association??[];if(o.length)return{problems:o.sort((e,t)=>e.line-t.line)};let p={id:c,text:r.text,association:f},m=cc(p);return m.length?{problems:m.map(e=>{let t=/point (\d+)/.exec(e);return{line:t&&l?l.value.items[Number(t[1])-1].line:/no text/.test(e)?(r.map?.[0]?.line??i+2)-1:s.line,message:e}})}:{fragment:p,meta:Object.fromEntries(Object.entries(r.frontmatter).filter(([e])=>!uc.includes(e))),prose:r.prose,layout:r.layout}}function hc(e){let t=[],n=[],r=/* @__PURE__ */ new Map,i=gc(e),a=_c(e);for(let[o,s]of Object.entries(e)){let e=Ws[o.split(`/`)[0]],c=mc(s,{...e===void 0||!o.includes(`/`)?{}:{facet:e},styles:i,areas:a});if(`problems`in c){n.push(...c.problems.map(e=>`${o}:${e.line}: ${e.message}`));continue}let{id:l}=c.fragment,u=r.get(l);u===void 0?r.set(l,o):n.push(`${o}:${s.split(`
`).findIndex(e=>/^id:/.test(e))+1}: the id ${l} is given twice (first in ${u})`),t.push({path:o,...c})}return n.length?{problems:n}:{files:t}}function gc(e){return new Map(vc(e).map(e=>[e.name,e.point]))}function _c(e){return new Map(vc(e).flatMap(e=>e.reach?[[e.name,e.reach]]:[]))}function vc(e){for(let t of Object.values(e)){if(!/^id: styles$/m.test(t.slice(0,t.indexOf(`
---`,3)+1)))continue;let e=Ra(t);return`problems`in e?[]:cs(e.text).cells.flatMap(e=>{let t=e.braid.kind===`list`?e.braid.tokens.map(e=>e.atom.kind===`note`?e.atom.value:NaN):[];return e.map?.kind===`style`&&t.length===K.length&&t.every(Number.isFinite)?[{name:e.name,point:Object.fromEntries(K.map((e,n)=>[e,t[n]])),...e.reach?{reach:{...e.reach}}:{}}]:[]})}return[]}let yc={"bands/01-band":"---\nid: band\nsource: seed\n---\n\n```cells\n&band, &drums, &bass, &pad, &stab, &lead, &drumsOut, &bassOut, &padOut, &stabOut, &leadOut, &clickOut, &bassV, &padV, &keysV, &leadV, &sound, &midi from (&drumlines, &bassline, &padline, &stabline, &leadline, &clickline, &bassLevel, &padLevel, &stabLevel, &leadLevel, &clickLevel, &style, &intensity) style=&(map=style sync=.5 harm=.5 bite=.5)\n&band &drums &bass &pad &stab &lead\n&drums, &drumsOut from drums_performer(drumsDrive=&drumsDrive) &drumlines\n&bass, &bassOut from bass_performer(bassLevel=&bassLevel, bassV=&bassV, bassDrive=&bassDrive, style=&style) &bassline\n&pad, &padOut from pad_performer(padLevel=&padLevel, padV=&padV, style=&style) &padline\n&stab, &stabOut from stab_performer(stabLevel=&stabLevel, keysV=&keysV, stabDrive=&stabDrive, style=&style) &stabline\n&lead, &leadOut from lead_performer(leadLevel=&leadLevel, leadV=&leadV, style=&style) &leadline\n&bassV from bass(style=&style)\n&padV from pad(style=&style)\n&keysV from keys(style=&style)\n&leadV from lead(style=&style)\n&clickOut [&clickline * &clickLevel]\n&bassLevel map=amp .8\n&padLevel map=amp .8\n&stabLevel map=amp .8\n&leadLevel map=amp .8\n&clickLevel map=amp .8\n&energy [&intensity * (&intensity > 0) * (&intensity < 1) + (&intensity >= 1)]\n&drumsDrive [&energy * .35 + .65]\n&bassDrive [&energy * .25 + .75]\n&stabDrive [&energy * .2222 + .7778]\n&sound map=sample [&drumsOut, &bassOut * .8, &padOut * .35, &stabOut * .4, &leadOut * .45]\n&midi map=midi &leadOut &bassOut [&padOut, &stabOut] ~!6 &drumsOut ~!5 &clickOut\n&drumlines step=1m ~\n&bassline step=1m ~\n&padline step=1m ~\n&stabline step=1m ~\n&leadline step=1m ~\n&clickline step=1m ~\n&style map=style sync=.5 harm=.5 bite=.5 mood=.5\n&intensity 1\n```\n\nThe default band (decision 063 §1, #391): who plays a score, on what, and where it goes out. A score ends in `* from band(…)`, the same line on every client, and each client's resolver answers `band` with its own; this is the one cells' library holds.\n\n**Its signature** (decision 065; decision 075, #560): its heads, `&band` and the roles, the gates, the voices and the cards, keep their names in the score; its inputs are optional parameters, `(&drumlines, &bassline, &padline, &stabline, &leadline, &clickline, &bassLevel, &padLevel, &stabLevel, &leadLevel, &clickLevel, &style, &intensity)`. A score passes what it writes, `* from band(bassline=&bassline, …, style=&style)` (`bandLine(score)`, `src/repository/band.ts`). A part it doesn't pass is a tacet, `&bassline step=1m ~`, and says nothing; a level it doesn't pass is .8; a style it doesn't pass is the centre of style space, `&style map=style sync=.5 harm=.5 bite=.5 mood=.5`. A score that took them by name before passes them now, and Migrate writes it.\n\n**Its head, `&band`,** is decision 061's table of performers: the five role cells, `&drums`, `&bass`, `&pad`, `&stab` and `&lead`, so a score's selector over the band (`&form over=&band step=1m …`) reads the client's players. Who plays when is the score's; who they are, the band's.\n\n**The performers** are the seed library's five (decisions 058 and 061), each a copy taken by its signature (decision 065): its role and its gate, `&bass, &bassOut from bass_performer(bassLevel=&bassLevel, bassV=&bassV, style=&style) &bassline`. The pitched four take the band's `&style` too, as their instruments do (the drummer has none: its sounds are its kit's, and style reaches its drums through the score's lines). The part each plays is the score's, passed as the band's argument (`bassline=&bassline`), and so are its levels (`bassLevel=&bassLevel`). A level the score doesn't pass is the band's own, one level of .8, the performers' default. A part it doesn't pass rests (decision 063 §4).\n\n**The click** (decision 110, #964): a member outside the table, `&clickOut [&clickline * &clickLevel]`, the line a score passes (`clickline=&clickline`, the count it takes, `&clickline=count from click &bar`) at its level, .8 where the score passes none, as every level. A score that passes no line has its tacet, as every part, so the click rests unless a score asks for it. It stands outside `&band` because a form arranges the band by that table (an intro plays `[0,1,2,3]`), and a click sounds through every section, whoever plays: its own line places it. It plays as written, no performer's feel on it (a metronome isn't felt), and goes out on the MIDI card alone, on channel 16, which no other part uses: a click is the players', routed apart, to their headphones, not the room's mix, so the sound card doesn't hear it.\n\n**Its intensity** (decision 096): `&intensity`, an optional parameter, the section's from 0 to 1 (the song's plus its kind's offset, a sum the score writes: `&intensity [&song + -.45]` for a breakdown), its own 1. The band holds it to 0 to 1, `&energy`, with two comparisons (#1306): at 0 below 0 and at 1 above 1, since a sum isn't held where it is written (decision 151) and a drop in a loud song says more than 1. It drives three of its performers by that, each a sum on the velocity's scale, Jambot's dynamics lifted (yggi/jambot `packages/engine/src/dynamics.ts` @ 602cb26, `baseVelocityOf`): the drums `[&energy * .35 + .65]`, the bass `[&energy * .25 + .75]`, the stab `[&energy * .2222 + .7778]` (its 70 + 20e over 90). The pad's velocity reads the bite beside the energy, and the lead's no energy, so neither is driven. At its own 1 every drive is 1: a score that writes no intensity plays its levels as written.\n\n**The instruments** are the performers' own (`bass`, `keys`, `pad`, `lead`, and 13 of `gm_kit`'s voices), each with a sound. The band takes each pitched one itself, `&bassV from bass(style=&style)`, and passes it to its performer (`bassV=&bassV`), so a score's own `&bassV` is the one played, and `bandAt` replaces the band's line for it. They read the score's style, `&style` (decision 063 §3), passed by the band, which declares it (#560), where Jambot's `timbreOf` reads it (yggi/jambot `packages/engine/src/sound.ts` @ 227aa74): the bass's cutoff opens with bite; the lead blends from a triangle to a square as bite rises, its cutoff opening with it; the chords' attack and release shorten as bite rises (decision 066, #411). The section's style is the composer's: the score writes it and passes it; the band's own `&style` is only its default, the centre.\n\n**Which instrument a performer plays at a style** is the band's choice, made by a query at resolution, not by a line: `resolveBand(score)` answers `band` with this text, each pitched voice the first instrument the library ranks at the score's style that defines it, within 0.3 (`INSTRUMENT_REACH`, #540), where that isn't the performer's own (`bandAt`, `src/repository/band.ts`; yggi/jambot#527's rule, moved here). At Synth-pop's, Techno's, Deep house's, Lo-fi hip hop's and Bossa nova's points that is the performer's own instrument, so the band plays as written; at Ambient's the sine bass, at Funk's the brass stab, at Swing jazz's the upright bass and the muted trumpet (#540); at Electro swing's point the upright bass, the brass stab and the clarinet, at Spooky's the round bass, the organ, the celesta and the theremin (#366). Each holds its default's register, so MIDI out sends the same notes. Each is voiced for its own point and reads no `&style`: where one plays, the style moves no cutoff of that voice, as it does the default bass's and lead's. The instruments are found at the score's style where it starts, so a section that glides into or out of Electro swing plays the instruments of its first end throughout. A line can't make that choice: a voice reads a style as a moving parameter, and a wave or a set of envelopes is no such parameter.\n\n**The cards:** a sound card that hears every gate, the drums at full, the bass at .8, the lead at .45 and the chords under it (the pad at .35, the stab at .4), as Jambot's synth balances its parts (`PEAK`, yggi/jambot `apps/web/src/audio/voices.ts` @ 227aa74, its chords' several notes each quieter), and a MIDI card on Jambot's channels: 1 the lead, 2 the bass, 3 the pad and the stab, 10 the drums, 16 the click. A person with a fifth synth gives the stab its own channel in their band.\n\nA score played on this band sends the MIDI Jambot's section text sends on its single card (channel, note, velocity, onset and end): its twenty sections at the ten presets, seeds 1 and 2, 0 mismatched (`band.slow.test.ts`).\n\nAssociated once as the facet `band` at the centre of style space, at weight 1: it plays every style, reading the style it is given.\n","bass/01-root-bass":"---\nid: root_bass\nsource: seed\nlifted: yggi/jambot packages/engine/src/bass.ts @ 1037a80\n---\n\n```cells\n&bassline from &harm style=(&(map=style sync=0 harm=.3 bite=0 mood=.9) | &synthPop | &deepHouse | &ambient | &kinderlied | &pop)\n&bassline over=&harm step=2n 0 0\n```\n\nJambot's bass pattern `root`: the root of the chord in force on one and on three, the bar's downbeat and its half (`bass.ts` weighs them 1 and 0.6).\nIts own lines read the host's `&harm` (`over=&harm`: each index a tone of the chord sounding) and tap the host's main meter, so it fits any workbench whose `&bar` and `&harm` are written first; it has no card (#291): it is the part the bass performer plays (`&bassline`, decision 058), and the workbench's card sends it.\n\nAt the point where the root is all `bass.ts` plays: there its blend weighs the pump, the eighths and the funk line 0 (no sync, no energy, legato), so the root's share is 1.\nOf the points where it is 1, this is the nearest to Ambient's, the preset where the root's share is greatest (0.68): Ambient's harmony, its sync and energy at 0.\nIt is also at the three presets where the root is what `bass.ts` plays most, as the meters are at theirs (#209): Synth-pop's (0.32, the funk line 0.27), Deep house's (0.31, tied with the funk line, which the root takes as first in `bass.ts`'s order) and Ambient's (0.68). And at Pop's (#947), the root on each chord a pop song's bass plays. A preset plays a blend, and its nearest pattern's point needn't be the pattern it plays most.\n\nWhat `bass.ts` adds that a fixed line doesn't: on three it plays the fifth one section in five and an octave up one in four, by a draw per section and step; it thins the line by the energy (each step sounds when a held draw falls under its weight times 0.55 + 0.6 × energy); the octave, the voice leading and the velocity are the performer's.\n\n**Its signature** (decision 065): `&bassline from &harm`. `&bassline from root_bass &harm` takes a copy of it, `&harm` its main argument.\n","bass/02-pumping-bass":"---\nid: pumping_bass\nsource: seed\nlifted: yggi/jambot packages/engine/src/bass.ts @ 1037a80\n---\n\n```cells\n&bassline from &harm style=(&(map=style sync=0 harm=0 bite=1 mood=.825) | &techno | &happyHardcore)\n&bassline over=&harm step=8n ~ 0 ~ 0 ~ 0 ~ 0\n```\n\nJambot's bass pattern `pump`: the root of the chord in force on the eighth after each beat, and nothing on the beat, not even on a chord change (`bass.ts` plays the new root on a change only while the pump weighs under 0.45).\nIts own lines read the host's `&harm` and tap the host's main meter; it has no card (#291): it is the part the bass performer plays (`&bassline`, decision 058), and the workbench's card sends it.\n\nAt the one point where the pump's share of `bass.ts`'s blend is greatest, 0.74: a static vamp, staccato, no sync (each a factor of the pump: `(1 − harm) × artic × (1 − sync)`), and no energy, which would bring in the eighths.\nThat is Techno's harmony and articulation, its sync and energy at 0.\nIt is also at Techno's, the preset where the pump is what `bass.ts` plays most (0.50), as the meters are at theirs (#209).\n\nWhat `bass.ts` adds that a fixed line doesn't: the fifth one step in five and an octave up one in four, by a draw per section and step; the thinning by the energy (here 0.55: each offbeat sounds about one section in two); the octave, the voice leading and the velocity, the performer's.\n\n**Its signature** (decision 065): `&bassline from &harm`. `&bassline from pumping_bass &harm` takes a copy of it, `&harm` its main argument.\n\nAlso at Happy hardcore's point (sync .25, harm .45, bite .8, mood .9), weight 1: the eurodance bass of [Hypercell](../../examples/hypercell.md), the root on every offbeat eighth, is this line (#572).\n","bass/03-eighths-bass":"---\nid: eighths_bass\nsource: seed\nlifted: yggi/jambot packages/engine/src/bass.ts @ 1037a80\n---\n\n```cells\n&bassline from &harm style=&(map=style sync=0 harm=.3 bite=0 mood=.45)\n&bassline over=&harm step=8n 0!8\n```\n\nJambot's bass pattern `eight`: the root of the chord in force on every eighth (`bass.ts` weighs the downbeat 1, the bar's half 0.9, the others 0.8).\nIts own lines read the host's `&harm` and tap the host's main meter; it has no card (#291): it is the part the bass performer plays (`&bassline`, decision 058), and the workbench's card sends it.\n\nAt a point where the eighths' share of `bass.ts`'s blend is greatest, 0.63: full energy and no sync (the eighths weigh `0.6 × energy × (1 − funk)`, the funk line weighs the sync), and no pump (legato, or a harmony that moves fully).\nThe eighths are what `bass.ts` plays most at no preset, so unlike the others they sit at no preset's point (#209).\nTechno, the preset where their share is greatest (0.24), is as near two of those points (Techno legato, and Techno with its harmony moving), so it sits at the root bass's point with the energy at 1: there `bass.ts` moves from the root alone to the eighths by the energy alone.\n\nWhat `bass.ts` adds that a fixed line doesn't: the fifth one step in five and an octave up one in four, off the downbeat; the thinning by the energy (here 1.15: each eighth sounds but about one in twelve); the octave, the voice leading and the velocity, the performer's.\n\n**Its signature** (decision 065): `&bassline from &harm`. `&bassline from eighths_bass &harm` takes a copy of it, `&harm` its main argument.\n","bass/04-funk-bass":"---\nid: funk_bass\nsource: seed\nlifted: yggi/jambot packages/engine/src/bass.ts @ 1037a80\n---\n\n```cells\n&bassline from &harm style=(&funk | &lofi | &bossaNova)\n&bassline over=&harm step=16n 0 ~ ~ 0 ~ ~ 0 0 ~ ~ 0 0 ~ &bassNext &bassNext ~\n&bassNext over=&harm[>>] 0\n```\n\nJambot's bass pattern `funk`, its line on 4/4's sixteen steps, every step it weighs (`bass.ts`'s `FUNK`: 1, 0.7, 0.8, 0.4, 0.7, 0.5, 0.3, 0.8): the root of the chord in force, and on the bar's last two sixteenths the next chord's root, anticipated (`&bassNext`, over `&harm[>>]`).\nIts own lines read the host's `&harm` and tap the host's main meter; it has no card (#291): it is the part the bass performer plays (`&bassline`, decision 058), and the workbench's card sends it.\n\nAt Funk's point: there the funk line's share of `bass.ts`'s blend is the greatest it gets, 0.74 (full sync weighs it 1 and the pump and the eighths 0), and Funk is the preset where its share is greatest.\nIt is also at the two other presets where the funk line is what `bass.ts` plays most, as the meters are at theirs (#209): Lo-fi hip hop's (0.48) and Bossa nova's (0.63).\nAt full sync `bass.ts` anticipates the next chord nine times in ten on a step of the bar's last three that isn't a change (`0.9 × sync`), so this line plays the anticipation.\n\nWhat `bass.ts` adds that a fixed line doesn't: the tenth time, the root or the fifth there; the fifth one step in five and an octave up one in four elsewhere off the downbeat; the thinning by each step's weight and the energy (here 1: the 0.3 and the 0.4 sound about one section in three); the octave, the voice leading and the velocity, the performer's.\n\n**Its signature** (decision 065): `&bassline from &harm`. `&bassline from funk_bass &harm` takes a copy of it, `&harm` its main argument.\n","bass/05-walking-bass":"---\nid: walking_bass\nsource: seed\nlifted: yggi/jambot packages/engine/src/bass.ts @ 1037a80\n---\n\n```cells\n&bassline from &harm style=(&swingJazz | &electroSwing)\n&bassline over=&harm step=4n 0 1 2 &bassNext^$-1\n&bassNext over=&harm[>>] 0\n```\n\nJambot's bass pattern `walk`, a note on every beat: the root of the chord in force on one, its third and its fifth, and on the last beat the next chord's root a semitone below (`&bassNext^$-1`: the next chord's root, `over=&harm[>>]`, moved a step of the grid, a semitone).\nThe semitone can't be an index: over the chord in force an accidental moves a degree of the key, so `0b` over `&harm[>>]` is a semitone only where the key's degree below the next root is one.\nIts own lines read the host's `&harm` and tap the host's main meter; it has no card (#291): it is the part the bass performer plays (`&bassline`, decision 058), and the workbench's card sends it.\n\nAt Swing jazz's point, under its meter swung on `8n` (`swing_meter`): `bass.ts` walks only where the meter swings its eighths (`eighthSwing`) and the harmony moves (`harm ≥ 2/3`), and there the walk's share of its blend is the greatest it gets, 0.74, the funk line, the pump and the eighths all 0.\nThe swing is the meter's, not a style axis, so the point says only the harmony.\nSwing jazz is the only preset where the walk is what `bass.ts` plays most, and this point is Swing jazz's (#209); at the presets whose harmony moves but whose meter doesn't swing, the pattern played most is associated there and is found before the walk.\n\nWhat `bass.ts` draws that a fixed line chooses: the second and third beats each the third, the fifth or the seventh (the fifth twice over where the chord has none), a third each, so this line is one walk it plays, up through the chord; the approach from below or above, half each, so this one from below. Under a harmony that changes on the bar's half it leads into that change too. The octave, the voice leading and the velocity are the performer's.\nAlso at the point proposed for an Electro swing preset (#349), weight 1: the walk [Electro swing, in pieces](../../examples/electroswing.md) plays. It is placed by hand, not by `bass.ts`'s blend, which has no such preset.\n\n**Its signature** (decision 065): `&bassline from &harm`. `&bassline from walking_bass &harm` takes a copy of it, `&harm` its main argument.\n","bass/06-creeping-bass":"---\nid: creeping_bass\nsource: seed\n---\n\n```cells\n&bassline from &harm style=&spooky\n&bassline over=&harm step=4n 0@2 &creep^$1 0\n&creep over=&harm 0\n```\n\nA bass that creeps: the root of the chord in force held two beats, then a semitone above it, and back (`&creep^$1`: the root moved a step of the grid, a semitone, as the walking bass's approach moves `&bassNext`), the shark's two notes slowed to a walk on tiptoe.\nIts line reads the host's `&harm` and taps the host's main meter; it has no card (#291): it is the part the bass performer plays (`&bassline`, decision 058). It is four beats long, so in 5/4 it turns against the bar, the semitone landing a beat later each time round.\nWritten by hand for the point proposed for a Spooky preset (sync .2, harm .9, bite .3, mood .3; #349), weight 1, Jambot's to adopt (decision 041).\n\n**Its signature** (decision 065): `&bassline from &harm`. `&bassline from creeping_bass &harm` takes a copy of it, `&harm` its main argument.\n","bass/07-tiptoe-bass":"---\nid: tiptoe_bass\nsource: seed\n---\n\n```cells\n&bassline from &harm style=&(map=style sync=.2 harm=.9 bite=.25 mood=.3)\n&bassline over=&harm step=4n 0 ~ -1 ~\n```\n\nA bass on tiptoe: the root of the chord in force, a beat's silence, the fifth below it, and silence again, plucked short, as a cartoon villain sneaks down a corridor.\nIts line reads the host's `&harm` and taps the host's main meter; it has no card (#291): it is the part the bass performer plays (`&bassline`, decision 058). It is four beats long, so in 5/4 it turns against the bar, the root landing on a different beat each time round, as `creeping_bass` does.\nNear Spooky's point (sync .2, harm .9, bite .3, mood .3; yggi/jambot#517), 0.05 lower in bite, weight 1, as the facet `bass`: what the bass plays when `creeping_bass` has tired.\n\n**Its signature** (decision 065): `&bassline from &harm`. `&bassline from tiptoe_bass &harm` takes a copy of it, `&harm` its main argument.\n","bass/08-acid-bass":`---
id: acid_bass
source: seed
lifted: yggi/cells examples/acid.md @ 014c4c73
---

\`\`\`cells
&bassline from &harm style=&acid
&bassline over=&harm step=16n 0 0 &r^$12 0 ~ 0 &r^$7 0 &r^$10 ~ 0 &r^$12 0 &r^$3 &r^$5 &r^$7
&r over=&harm 0
\`\`\`

The riff of [Acid-Cell](../../examples/acid.md), its first bar of sixteenths: the root, its octave, the fifth, the minor seventh, the minor third and the fourth, with two rests that let the filter breathe.
The example writes it in A minor's degrees; here it is in semitones above the chord's root (\`&r^$12\` an octave up), so it plays over whatever chord the harmony holds, as a minor riff.
It is the part the bass performer plays (\`&bassline\`, decision 058); its holes are \`&harm\` and a meter.

At Acid's point (sync .45, harm .05, bite .85, mood .35), weight 1, as the facet \`bass\` (#572).
`,"bass/10-octave-bass":`---
id: octave_bass
source: seed
lifted: yggi/cells examples/zell.md @ 014c4c73
---

\`\`\`cells
&bassline from &harm style=(&elektro | &chiptune)
&bassline over=&harm step=8n 0 3 0 3 0 3 0 3
\`\`\`

The bass of [Zelluläre Aktivität](../../examples/zell.md): the root of the chord in force and its octave, eighth by eighth (\`3\`, a triad's fourth tone, is its root an octave up).
It is the part the bass performer plays (\`&bassline\`, decision 058).

At Elektro's point (sync .15, harm .5, bite .85, mood .45), weight 1, as the facet \`bass\` (#572).
`,"bass/11-drone-bass":`---
id: drone_bass
source: seed
lifted: yggi/cells examples/ghosts.md @ a8de625f
---

\`\`\`cells
&bassline from &harm style=&darkAmbient
&bassline over=&harm step=1m 0
\`\`\`

The low drone of [Ghost-Cells](../../examples/ghosts.md) as a bass line: the root of the chord in force, held the whole bar.
It is the part the bass performer plays (\`&bassline\`, decision 058).

At Dark ambient's point (sync .35, harm .15, bite .4, mood .1), weight 1, as the facet \`bass\` (#572).
`,"bass/12-continuo-bass":`---
id: continuo_bass
source: seed
---

\`\`\`cells
&bassline from &harm style=&baroque
&bassline over=&harm step=8n 0 1 2 1 0 1 2 1
\`\`\`

A continuo's broken chord in eighths: the root, the third, the fifth and back, twice a bar, the left hand that keeps a baroque piece moving under its upper voices.
It is the part the bass performer plays (\`&bassline\`, decision 058).

At Baroque's point (sync 0.15, harm 0.8, bite 0.5, mood 0.85), weight 1, as the facet \`bass\` (#542).
`,"bass/13-blues-walk":`---
id: blues_walk
source: seed
lifted: yggi/cells examples/jazz.md @ b3c0acea
---

\`\`\`cells
&bassline from &harm style=&bluesShuffle
&bassline over=&harm step=4n 0 1 2 3
\`\`\`

The bass of [Swing blues](../../examples/jazz.md): the chord in force walked up, root, third, fifth and seventh, a beat each, moved bar by bar with the changes.
It is the part the bass performer plays (\`&bassline\`, decision 058).

At Blues shuffle's point (sync 0.65, harm 0.55, bite 0.45, mood 0.65), weight 1, as the facet \`bass\` (#542).
`,"bass/14-quarter-bass":`---
id: quarter_bass
source: seed
lifted: yggi/cells examples/sailor.md @ 014c4c73
---

\`\`\`cells
&bassline from &harm style=&seaShanty
&bassline over=&harm step=4n 0 0 0 0
\`\`\`

The root of the chord in force on every beat, the stamping bass of a shanty sung on deck, as [Drunken Sailor](../../examples/sailor.md) plays it.
It is the part the bass performer plays (\`&bassline\`, decision 058).

At Sea shanty's point (sync 0.1, harm 0.25, bite 0.7, mood 0.65), weight 1, as the facet \`bass\` (#542).
`,"bass/15-tumbao-bass":`---
id: tumbao_bass
source: seed
---

\`\`\`cells
&bassline from &harm style=&salsa
&bassline over=&harm step=8n ~ ~ ~ 2 ~ ~ 0 ~
\`\`\`

The tumbao: the bass rests on the downbeat, plays the fifth on the and of two and the root on four, held across the bar line: the anticipated bass of son and salsa, which leaves the one to the clave.
It is the part the bass performer plays (\`&bassline\`, decision 058).

At Salsa's point (sync 0.9, harm 0.5, bite 0.7, mood 0.75), weight 1, as the facet \`bass\` (#542).
`,"bass/16-waltz-bass":`---
id: waltz_bass
source: seed
---

\`\`\`cells
&bassline from &harm style=&waltz
&bassline over=&harm step=4n 0 ~ ~
\`\`\`

The waltz's "oom": the root on the first beat of each bar of 3/4, the two light beats left to the chords.
It is the part the bass performer plays (\`&bassline\`, decision 058).

At Waltz's point (sync 0, harm 0.7, bite 0.3, mood 0.9), weight 1, as the facet \`bass\` (#542).
`,"bass/17-oom-pah-bass":`---
id: oom_pah_bass
source: seed
---

\`\`\`cells
&bassline from &harm style=&march
&bassline over=&harm step=4n 0 2
\`\`\`

The tuba's oom-pah: the root on one, the fifth on two, a march's bass in 2/4.
It is the part the bass performer plays (\`&bassline\`, decision 058).

At March's point (sync 0, harm 0.1, bite 0.75, mood 0.7), weight 1, as the facet \`bass\` (#542).
`,"bass/18-dub-bass":`---
id: dub_bass
source: seed
---

\`\`\`cells
&bassline from &harm style=&tripHop
&bassline over=&harm step=8n 0@4 ~ 0 2@2
\`\`\`

A dub bass: the root held for half the bar, struck again off the beat and falling back to the fifth, deep and slow under the beat.
It is the part the bass performer plays (\`&bassline\`, decision 058).

At Trip-hop's point (sync 0.7, harm 0.2, bite 0.2, mood 0.25), weight 1, as the facet \`bass\` (#542).
`,"codes/01-morse":`---
id: morse
source: seed
---

\`\`\`cells
* from
&morse &morseA &morseB &morseC &morseD &morseE &morseF &morseG &morseH &morseI &morseJ &morseK &morseL &morseM &morseN &morseO &morseP &morseQ &morseR &morseS &morseT &morseU &morseV &morseW &morseX &morseY &morseZ &morse1 &morse2 &morse3 &morse4 &morse5 &morse6 &morse7 &morse8 &morse9 &morse0 &morseWord
&morseNames "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z 1 2 3 4 5 6 7 8 9 0 /"
&morseA 0 ~ 0@3 ~ ~
&morseB 0@3 ~ 0 ~ 0 ~ 0 ~ ~
&morseC 0@3 ~ 0 ~ 0@3 ~ 0 ~ ~
&morseD 0@3 ~ 0 ~ 0 ~ ~
&morseE 0 ~ ~
&morseF 0 ~ 0 ~ 0@3 ~ 0 ~ ~
&morseG 0@3 ~ 0@3 ~ 0 ~ ~
&morseH 0 ~ 0 ~ 0 ~ 0 ~ ~
&morseI 0 ~ 0 ~ ~
&morseJ 0 ~ 0@3 ~ 0@3 ~ 0@3 ~ ~
&morseK 0@3 ~ 0 ~ 0@3 ~ ~
&morseL 0 ~ 0@3 ~ 0 ~ 0 ~ ~
&morseM 0@3 ~ 0@3 ~ ~
&morseN 0@3 ~ 0 ~ ~
&morseO 0@3 ~ 0@3 ~ 0@3 ~ ~
&morseP 0 ~ 0@3 ~ 0@3 ~ 0 ~ ~
&morseQ 0@3 ~ 0@3 ~ 0 ~ 0@3 ~ ~
&morseR 0 ~ 0@3 ~ 0 ~ ~
&morseS 0 ~ 0 ~ 0 ~ ~
&morseT 0@3 ~ ~
&morseU 0 ~ 0 ~ 0@3 ~ ~
&morseV 0 ~ 0 ~ 0 ~ 0@3 ~ ~
&morseW 0 ~ 0@3 ~ 0@3 ~ ~
&morseX 0@3 ~ 0 ~ 0 ~ 0@3 ~ ~
&morseY 0@3 ~ 0 ~ 0@3 ~ 0@3 ~ ~
&morseZ 0@3 ~ 0@3 ~ 0 ~ 0 ~ ~
&morse1 0 ~ 0@3 ~ 0@3 ~ 0@3 ~ 0@3 ~ ~
&morse2 0 ~ 0 ~ 0@3 ~ 0@3 ~ 0@3 ~ ~
&morse3 0 ~ 0 ~ 0 ~ 0@3 ~ 0@3 ~ ~
&morse4 0 ~ 0 ~ 0 ~ 0 ~ 0@3 ~ ~
&morse5 0 ~ 0 ~ 0 ~ 0 ~ 0 ~ ~
&morse6 0@3 ~ 0 ~ 0 ~ 0 ~ 0 ~ ~
&morse7 0@3 ~ 0@3 ~ 0 ~ 0 ~ 0 ~ ~
&morse8 0@3 ~ 0@3 ~ 0@3 ~ 0 ~ 0 ~ ~
&morse9 0@3 ~ 0@3 ~ 0@3 ~ 0@3 ~ 0 ~ ~
&morse0 0@3 ~ 0@3 ~ 0@3 ~ 0@3 ~ 0@3 ~ ~
&morseWord ~ ~ ~
\`\`\`

International Morse code (ITU-R M.1677-1) as a table \`spell(…)\` reads (#968): \`&morse\`, a table of one cell per character, A to Z, 1 to 0, and \`/\` a word's gap, and \`&morseNames\`, the characters in the table's order, a text cell (decision 101). A piece takes both and spells a text: \`&morse, &morseNames from morse\`, then \`&sos step=16n spell("SOS/SOS", &morse, &morseNames)\`.

Each character is a cell of its marks, a dit \`0\` one step and a dah \`0@3\` three, a step's gap between them, and two rests after, so with the rest \`spell\` adds after each character letters are three steps apart; \`&morseWord\` is three rests, so a word's gap is seven: the ITU's 1, 3 and 7, a unit being one step of the line that spells. A spliced cell plays at that line's step (#968, #973), so \`step=\` sets the speed: at 60 bpm, \`16n\` is a unit of 250 ms, about 5 words a minute. The text is spelled as written, so its letters are capitals; a character not among the names (a space, a lower-case letter) rests two steps.

It plays 0, the note the line's voice plays: a tone at one pitch, as a telegraph's. Its kind is \`code\`, with no style, taken by its name (decision 090).
`,"counts/01-click":"---\nid: click\nsource: seed\n---\n\n```cells\n&count, &accent from (&tick) &bar style=(&ambient | &darkAmbient | &spooky | &kinderlied | &baroque | &waltz | &seaShanty)\n&tick=lowwoodblock from gm_kit\n&accent [.9 + &bar * -.3]\n&clicks step=beat &tick\n&count [&clicks * &accent]\n```\n\nA click track from the meter, a metronome (#720): a click on every beat, each as strong as the meter's grouping makes it. The meter is a table of levels, one a step, its tiers from the bar down (`meter(\"7/8\")` is 0 3 3 1 3 1 3: the bar, then its groups, 3+2+2, then the eighths); `&accent` reads them as values (decision 079), the bar .9, a group's or a half bar's start .6, a beat below it .3, an eighth nothing, and `&clicks` taps the meter's beats (`step=beat`), so each click sounds at its beat's accent. 4/4 clicks .9 .3 .6 .3, the half bar marked; 7/8 its three groups, .9 .6 .6; 6/8 its two dotted quarters, .9 .6; 12/8 .9 .3 .6 .3. Each where the meter's tree places it, swing and bends included (decision 080): a reading of the meter, not a clock of its own, as Jambot's metronome is (`metronome.ts`, yggi/jambot packages/engine/src).\n\n**`&accent` is a head of its own:** the meter's accents as a level line, which any line can be played at, `&hat * &accent`, as a groove's euclid is played at `metric_accent`'s.\n\nIt takes the meter, `&bar`, its main argument (`&count from click &bar`), and its sound is optional, the General MIDI kit's low wood block by default (`&tick=lowwoodblock from gm_kit`, decision 075): `click(tick=&cb)` rings the cowbell.\n\nAt the styles with no drummer to count, or none who would (Ambient, Dark ambient, Spooky, Kinderlied, Baroque, Waltz and Sea shanty), weight 1, as the facet `count`. The other counts are this click on a player's sound: the sticks (`stick_count`), the hi-hat's pedal (`hat_count`) and the claves (`clave_count`).\n\n**A layer, placed by the form.** The click plays every bar; a piece places it by a level line at the bar's rate, as a groove places its euclid's hits by `&euclidLevel` one level down: a count-in is its first bar, `[&count * &countIn]` with `&countIn map=amp step=1m 1 0@1000`; a click through the piece is the line alone.\n\n**Its signature** (decision 065): `&count, &accent from (&tick) &bar`. `&count from click &bar` takes the click; `&accent from click &bar` its accents alone.\n","counts/02-stick-count":"---\nid: stick_count\nsource: seed\n---\n\n```cells\n&count from (&stick) &bar style=(&synthPop | &techno | &deepHouse | &lofi | &funk | &acid | &happyHardcore | &elektro | &chiptune | &tripHop | &march | &pop)\n&stick=rim from gm_kit\n&count from click(tick=&stick) &bar\n```\n\nThe drummer's count: the sticks clicked together on each beat, the General MIDI side stick (`&stick=rim`), a bar of the meter's beats before the band comes in (#720). It is the click (`click`) on the player's sound: a click on every beat, each as strong as the meter's grouping makes it, so it counts any meter the piece writes, 7/8's three groups as 4/4's four beats.\n\nAt the styles whose drums are a kit played with sticks, the band's pop, electronic, hip-hop and funk, Pop itself among them (#947) (and March's snare line, which counts off on its rims), weight 1, as the facet `count`. A count is a bar, placed by the form: `[&count * &countIn]` with `&countIn map=amp step=1m 1 0@1000`, or before the piece by a frontend, as Jambot's count-in is (`countIn`, yggi/jambot packages/engine/src/ending.ts: one bar of the opening meter's beats at the opening tempo).\n\n**Its signature** (decision 065): `&count from (&stick) &bar`, the meter its main argument. `&count from stick_count &bar` takes a copy of it; `stick_count(stick=&mine)` clicks a sound of the piece's own.\n","counts/03-hat-count":"---\nid: hat_count\nsource: seed\n---\n\n```cells\n&count from (&hat) &bar style=(&swingJazz | &electroSwing | &bluesShuffle)\n&hat=ph from gm_kit\n&count from click(tick=&hat) &bar\n```\n\nThe jazz drummer's count: the hi-hat's pedal on each beat (`&hat=ph`, the General MIDI pedal hi-hat), a bar of the meter's beats before the band comes in (#720). It is the click (`click`) on the pedal, its accents the meter's grouping.\n\nAt the swing styles, Swing jazz, Electro swing and Blues shuffle, weight 1, as the facet `count`, where the drummer keeps time with the foot. A count is a bar, placed by the form: `[&count * &countIn]`, `&countIn map=amp step=1m 1 0@1000` (`click` says more).\n\n**Its signature** (decision 065): `&count from (&hat) &bar`, the meter its main argument. `&count from hat_count &bar` takes a copy of it; `hat_count(hat=&mine)` clicks a sound of the piece's own.\n","counts/04-clave-count":"---\nid: clave_count\nsource: seed\n---\n\n```cells\n&count from (&clave) &bar style=(&salsa | &bossaNova)\n&clave=claves from gm_kit\n&count from click(tick=&clave) &bar\n```\n\nThe Latin count: the claves on each beat (`&clave=claves`), a bar of the meter's beats before the band comes in (#720). It is the click (`click`) on the claves, its accents the meter's grouping; the clave pattern itself comes in with the groove.\n\nAt Salsa and Bossa nova, weight 1, as the facet `count`. A count is a bar, placed by the form: `[&count * &countIn]`, `&countIn map=amp step=1m 1 0@1000` (`click` says more).\n\n**Its signature** (decision 065): `&count from (&clave) &bar`, the meter its main argument. `&count from clave_count &bar` takes a copy of it; `clave_count(clave=&mine)` clicks a sound of the piece's own.\n","endings/01-finale":"---\nid: finale\nsource: seed\nlifted: yggi/jambot packages/engine/src/ending.ts @ b98e69f\n---\n\n```cells\n&cadence, &finaleBass, &finalePad, &finaleLead, &finaleDrums from (&half, &bd, &sd, &hh, &rd) &key style=(&synthPop | &techno | &deepHouse | &ambient | &lofi | &funk | &bossaNova | &swingJazz | &electroSwing | &spooky | &waltz | &march | &pop)\n&half step=1m*2 0\n&bd, &sd, &hh, &rd from gm_kit\n&cadence over=&key step=&half [4,4####,4#######,4##########] [0,2,4]@3\n&finaleBass over=&cadence step=&half 0 3@2 ~\n&finalePad over=&cadence step=&half [0,1,2,3] [2,3,4]@2 ~\n&finaleLead over=&key step=&half 1 0@2 ~\n&kick role=kick step=&half*8 &bd:0:.6 ~!7 &bd:0:.7 ~!23\n&backbeat role=backbeat step=&half*8 ~!4 &sd:0:.45 ~ &sd:0:.5 ~ &sd:0:.65 ~!23\n&hat role=hat step=&half*8 &hh:0:.3 ~ &hh:0:.3 ~ &hh:0:.3 ~ &hh:0:.3 ~ &rd:0:.5 ~!23\n&finaleDrums [&kick, &backbeat, &hat]\n```\n\nA song's last bar, as Jambot's band ends one (`cadence` and `finale`, yggi/jambot packages/engine/src/ending.ts @ b98e69f, #720): the dominant seventh on the key's fifth for the bar's first half, then everything lands together on the tonic at the half bar, and the tonic rings on a bar from the landing, so the song ends on a chord left to die away, not on a cut. Two bars: the last bar, then the ring and a half bar's silence.\n\n- **`&cadence`, the chords.** The dominant seventh is written on the key's fifth degree and three tones above it by semitones, an accidental a semitone (`4####` is four above the fifth, its major third): the same chord over every mode, as Jambot's is (a major third and a minor seventh over the fifth, a leading tone in a minor key too), where the key's own degrees (`[4,6,8,10]`) would give a minor seventh chord in aeolian. Then the key's triad, `[0,2,4]`, the tonic, in force to the end.\n- **`&finaleBass`**: the dominant's root, then the tonic's a fourth above it (`3`, the tonic chord's root a lap up: the nearer of the two, as Jambot's bass takes the nearest).\n- **`&finalePad`**: the dominant seventh, then the tonic in the voicing nearest it (its fifth, root and third, `[2,3,4]`), as Jambot's pad moves to the voicing that moves least.\n- **`&finaleLead`**: the key's second degree over the dominant, resolving down a step to the tonic.\n- **`&finaleDrums`**: hats on the eighths and a backbeat leaning in, a snare an eighth before the half, then kick, snare and ride together on it, `finale`'s hits (as `landing`'s, which is the same bar as a layer of its own).\n\n**Its clock is an argument, `&half`**, two steps a bar (`step=1m*2`, the bar's halves, by default): every line steps by it, the drums eight to its step, so the landing is the half bar in any meter, as Jambot's is (`slotStepOn`). A score passes the clock of its ending's section (decision 016: a tap of the meter's bus switched by the selector), so the ending starts with its section, wherever that falls (one step of the plan, held two bars: a section stepped again starts over):\n\n```text\n&parts step=2n &songHalf &endHalf\n&plan over=&parts step=1m 0@30 1@2\n&cadence, &finaleBass, &finalePad, &finaleLead, &finaleDrums from finale(half=&endHalf) &key\n```\n\n**A song's last section.** The ending is what the outro's end plays (the section kind `outro`, #810): a score gives it two bars, the last bar and the ring, and its parts play these lines there. Jambot plays it in place of the band's own last bar, through its performers, so each part keeps its instrument and its register.\n\nAt Jambot's ten presets, weight 1, as the facet `ending`, where Jambot ends so (#720's bound), and at Waltz and March, whose idiom is the same V–I, and at Pop, whose song ends on it too (#947); the other styles find an ending of their own: the stop on the one (`stop`), the tierce de Picardie (`picardy`), the amen (`plagal`), the blues' seventh (`blues_ending`) and the held drone (`drone_out`). Each has this one's heads and signature, so a score changes its ending by its name alone.\n\n**Its signature** (decision 065): `&cadence, &finaleBass, &finalePad, &finaleLead, &finaleDrums from (&half, &bd, &sd, &hh, &rd) &key`, the drums optional, each the General MIDI kit's by default. `&cadence, &finaleBass from finale &key` takes the chords and the bass line.\n","endings/02-stop":`---
id: stop
source: seed
---

\`\`\`cells
&cadence, &finaleBass, &finalePad, &finaleLead, &finaleDrums from (&half, &bd, &cr) &key style=(&acid | &happyHardcore | &elektro | &chiptune | &salsa)
&half step=1m*2 0
&bd, &cr from gm_kit
&cadence over=&key step=&half [0,2,4]@4
&finaleBass over=&cadence step=&half*4 0 ~!15
&finalePad over=&cadence step=&half*4 [0,1,2] ~!15
&finaleLead over=&cadence step=&half*4 3 ~!15
&kick role=kick step=&half*8 &bd:0:.8 ~!31
&crash role=hat step=&half*8 &cr:0:.7 ~!31
&finaleDrums [&kick, &crash]
\`\`\`

The stop on the one: the band plays the downbeat together, the tonic chord an eighth long, the kick and a crash under it, and then nothing (#720). No cadence: the groove's last bar was the approach, and the ending is the bar after it, cut, the crash left to ring. The tonic is \`[0,2,4]\`, the key's triad, the lead on its root an octave up (\`3\`).

Where a dance track ends so, or a band ends on a hit: Acid, Happy hardcore, Elektro and Chiptune (the game's last note), and Salsa, whose cierre lands on the one; weight 1, as the facet \`ending\`.

**Its signature** (decision 065): the ending's, \`&cadence, &finaleBass, &finalePad, &finaleLead, &finaleDrums from (…) &key\`, its clock \`&half\` (the bar's halves by default) and its drums optional: a score that takes \`finale\` takes this one by changing the name alone (\`finale\` says how one is placed).
`,"endings/03-picardy":`---
id: picardy
source: seed
---

\`\`\`cells
&cadence, &finaleBass, &finalePad, &finaleLead, &finaleDrums from (&half, &drum) &key style=&baroque
&half step=1m*2 0
&drum=lt from gm_kit
&cadence over=&key step=&half [4,4####,4#######,4##########] [0,0####,4]@3
&finaleBass over=&cadence step=&half 0 3@2 ~
&finalePad over=&cadence step=&half [0,1,2,3] [2,3,4]@2 ~
&finaleLead over=&key step=&half 1 0@2 ~
&timpani role=kick step=&half*8 &drum:0:.5 ~!7 &drum:0:.7 ~!23
&finaleDrums [&timpani]
\`\`\`

The tierce de Picardie: the dominant seventh, then a major tonic chord, its third raised a semitone over a minor key (\`[0,0####,4]\`: the tonic, four semitones above it, the fifth), as a baroque piece in a minor key ends (#720). Over a major key it is \`finale\`'s cadence, the tonic already major. The bass, the pad and the lead move as \`finale\`'s do, and the timpani (the General MIDI kit's low tom) strike the one and the landing.

At Baroque's point, weight 1, as the facet \`ending\`.

**Its signature** (decision 065): the ending's, \`&cadence, &finaleBass, &finalePad, &finaleLead, &finaleDrums from (…) &key\`, its clock \`&half\` (the bar's halves by default) and its drums optional: a score that takes \`finale\` takes this one by changing the name alone (\`finale\` says how one is placed).
`,"endings/04-plagal":`---
id: plagal
source: seed
---

\`\`\`cells
&cadence, &finaleBass, &finalePad, &finaleLead, &finaleDrums from (&half, &bd) &key style=(&seaShanty | &kinderlied)
&half step=1m*2 0
&bd from gm_kit
&cadence over=&key step=&half [3,5,7] [0,2,4]@3
&finaleBass over=&cadence step=&half 0 0@2 ~
&finalePad over=&cadence step=&half [0,1,2] [1,2,3]@2 ~
&finaleLead over=&key step=&half 5 4@2 ~
&stomp role=kick step=&half*8 &bd:0:.6 ~!7 &bd:0:.7 ~!23
&finaleDrums [&stomp]
\`\`\`

The amen: the fourth's chord, then the tonic's (IV, I), the plagal cadence a hymn and a song sung together end on (#720). The bass falls a fourth to the tonic's root, the pad keeps the common tone (the tonic, the fourth's fifth) and moves the others a step (\`[1,2,3]\`: the tonic chord's third, fifth and root), and the tune falls from the sixth to the fifth, the amen's own line. A stomp on the one and on the landing.

Where a song is sung together: Sea shanty and Kinderlied, weight 1, as the facet \`ending\`.

**Its signature** (decision 065): the ending's, \`&cadence, &finaleBass, &finalePad, &finaleLead, &finaleDrums from (…) &key\`, its clock \`&half\` (the bar's halves by default) and its drums optional: a score that takes \`finale\` takes this one by changing the name alone (\`finale\` says how one is placed).
`,"endings/05-blues-ending":`---
id: blues_ending
source: seed
---

\`\`\`cells
&cadence, &finaleBass, &finalePad, &finaleLead, &finaleDrums from (&half, &bd, &sd, &hh, &rd) &key style=&bluesShuffle
&half step=1m*2 0
&bd, &sd, &hh, &rd from gm_kit
&cadence over=&key step=&half [4,4####,4#######,4##########] [0,0####,0#######,0##########]@3
&finaleBass over=&cadence step=&half 0 4@2 ~
&finalePad over=&cadence step=&half [0,1,2,3] [1,2,3,4]@2 ~
&finaleLead over=&cadence step=&half 2 4@2 ~
&kick role=kick step=&half*8 &bd:0:.6 ~!7 &bd:0:.7 ~!23
&backbeat role=backbeat step=&half*8 ~!4 &sd:0:.45 ~ &sd:0:.5 ~ &sd:0:.65 ~!23
&hat role=hat step=&half*8 &hh:0:.3 ~ &hh:0:.3 ~ &hh:0:.3 ~ &hh:0:.3 ~ &rd:0:.5 ~!23
&finaleDrums [&kick, &backbeat, &hat]
\`\`\`

The blues ends on a seventh: the dominant seventh, then the tonic's seventh chord, the tonic with its flat seventh (\`[0,0####,0#######,0##########]\`: the root, four, seven and ten semitones above it), left hanging, as a blues does (#720). The bass rises a fourth to the tonic's root (\`4\`: over a chord of four, its root a lap up) and the drums land as \`finale\`'s do; the pad moves to the tonic seventh's nearest voicing (its third, fifth, seventh and root); the lead falls a step from the dominant's fifth to the tonic.

At Blues shuffle's point, weight 1, as the facet \`ending\`.

**Its signature** (decision 065): the ending's, \`&cadence, &finaleBass, &finalePad, &finaleLead, &finaleDrums from (…) &key\`, its clock \`&half\` (the bar's halves by default) and its drums optional: a score that takes \`finale\` takes this one by changing the name alone (\`finale\` says how one is placed).
`,"endings/06-drone-out":`---
id: drone_out
source: seed
---

\`\`\`cells
&cadence, &finaleBass, &finalePad, &finaleLead, &finaleDrums from (&half, &rd) &key style=(&darkAmbient | &tripHop)
&half step=1m*2 0
&rd from gm_kit
&cadence over=&key step=&half [0,2,4]@4
&finaleBass over=&cadence step=&half 0@3 ~
&finalePad over=&cadence step=&half [0,1,2]@3 ~
&finaleLead over=&cadence step=&half 2@3 ~
&ride role=hat step=&half*8 &rd:0:.25 ~!31
&finaleDrums [&ride]
\`\`\`

No cadence: the tonic held a bar and a half, the bass and the pad on it, the lead on its fifth, and the drums gone but a ride's last touch on the one (#720). The piece doesn't close, it stops moving and is left to the room, as a drone or a dark loop ends.

Where a piece is held rather than resolved: Dark ambient and Trip-hop, weight 1, as the facet \`ending\`.

**Its signature** (decision 065): the ending's, \`&cadence, &finaleBass, &finalePad, &finaleLead, &finaleDrums from (…) &key\`, its clock \`&half\` (the bar's halves by default) and its drums optional: a score that takes \`finale\` takes this one by changing the name alone (\`finale\` says how one is placed).
`,"expression/01-vibrato":`---
id: vibrato
source: seed
---

\`\`\`cells
&vibrato from
&vibrato ramp loop=5 0 .1 0 -.1 0
\`\`\`

A singer's or a string player's vibrato (#196): the pitch rising a tenth of a semitone above the note and falling as far below, five times a second, a voice's \`pitch=\` (\`&lead s=saw loop=C4 pitch=&vibrato\`).
It is the vibrato the examples wrote out most, \`pitch=&(ramp loop=5 0 .1 0 -.1 0)\` in bossa, BWV 847 and pop and near it in six more (five to six a second, eight to fifteen hundredths of a semitone), which take it from here.
A drift that takes seconds to come round, a flutter, or a vibrato wider or slower on purpose is a piece's own: it writes its own cell, as spooky, baustelle and electroswing do.

It defines a cell and uses nothing, so it fits any workbench. Associated as the facet \`expression\` with no point: what a voice does to its notes is no style's, so no query finds it: a piece takes it by its name (decision 090).
`,"expression/02-envelopes":"---\nid: envelopes\nsource: seed\n---\n\n```cells\n* from\n&click map=adsr 0 .03 0 .02\n&tap map=adsr 0 .08 0 .04\n&snap map=adsr 0 .12 0 .05\n&thump map=adsr 0 .3 0 .05\n&strike map=adsr .005 .15 .5 .05\n&pluck map=adsr .005 .25 .5 .1\n&swell map=adsr .02 .3 .5 .3\n```\n\nThe shapes a note's level takes, by name (#196): a voice's `env=` (`&hh s=white hpf=8000 env=&click`), each attack, decay, sustain and release in seconds and a level, as `map=adsr` reads them.\nThey are the seven the examples wrote out most, each from its most common spelling:\n- **Struck, nothing held:** `&click` (a hat, a rim, a tick, 30 ms), `&tap` (80 ms), `&snap` (a snare, 120 ms), `&thump` (a kick, 300 ms).\n- **Held:** `&strike` (a stab, struck and held at half), `&pluck` (a plucked string, a quarter second to half), `&swell` (a pad: a soft attack, a long release).\n\nAn envelope near one of them, each value within a fifth of it, became it in the examples (the owner, #196: \"collapse … minimal differences … as long as the 'spirit and style of the piece' is preserved\"); one that is a piece's own, slower, longer or shaped otherwise, stays as the piece writes it.\nThe names are no performer's (`&stab`, `&pad`, `&lead`, `&keys` are role cells, decision 061), so a piece that plays those parts takes these too.\n\nIt defines cells and uses nothing, so it fits any workbench. Associated as the facet `expression` with no point, as `vibrato` is (#540).\n","expression/03-metric-accent":"---\nid: metric_accent\nsource: seed\n---\n\n```cells\n&accent from (&density, &sync, &peak, &floor, &meter)\n&accent [&floor * (&weight >= &cut) + &weight * &peak * (&weight >= &cut) + &weight * &floor * -1 * (&weight >= &cut)]\n&weight [&grade + &grade * &sync * -1 + &next * &sync]\n&grade [1 + &meter * -.2]\n&next [1 + &meter[>>1] * -.2]\n&cut [1 + &density * -1]\n&density 1\n&sync 0\n&peak .8\n&floor .2\n&meter meter(\"4/4\", 16n) step=16n\n```\n\nA bar's accents from its metric weights (#799): a line of levels a role multiplies its hits by, the downbeat strongest, then the half bar, the beats and the finest steps (`&euclid * &euclidLevel`). **Plain cells** (decision 144, #1248): a sum of the meter's grades, read a sixteenth a step, as a voiceless mix writes one (decision 079), so its copy is lines like any template's, and a frontend that reads a groove's lines alone reads them written out (`answered`).\n\n**Its weights are the bar's meter's** (#906): its grades, one a step, as the family's meter contract writes them (yggi/music-commons `contracts/meter`, version 2), the `meter` cell's levels, each weighed by how high it stands, `&grade`: the downbeat 1, a group's or the half bar's start .8, a beat between .6, an eighth .4, a sixteenth .2. So 3/4 stresses its beats, 6/8 its two dotted quarters, 7/8 its groups (3+2+2), and 5/4 its 3+2.\n\nIts arguments: `meter`, a meter line stepped a sixteenth a step, 4/4 by default, or the piece's own, `metric_accent(meter=&grades)` with `&grades meter(\"7/8\", 16n) step=16n`; `density`, 0 to 1, which steps play (1 every one, 0 the downbeat alone): a step plays where its weight is at least `1 - density`, a comparison, `(&weight >= &cut)` (#1258); `sync`, 0 to 1, how far each step leans toward the weight of the step after it (an anticipation), `&meter[>>1]` its next step's grade (#1257); and `peak` and `floor`, the downbeat's level and the lightest step's. A bar of 4/4 at the defaults is `.8 .32 .44 .32 .56 .32 .44 .32 .68 .32 .44 .32 .56 .32 .44 .32`.\n\nIt has no style: a bar's weights are every style's, so no query finds it, and a fragment takes it by its name (decision 090), as the funk, lo-fi and bossa grooves take their euclid's levels: `&euclidLevel from metric_accent(floor=.23, peak=.3)`.\n","fills/01-snare-run":"---\nid: snare_run\nsource: seed\n---\n\n```cells\n&fill from (&sd)\n&sd from gm_kit\n&fill role=fill step=16n ~!12 &sd:0:.3 &sd:0:.37 &sd:0:.44 &sd:0:.5\n```\n\nJambot's own fill: the snare in sixteenths from three quarters through a 4/4 bar to its end, rising (`drums.ts`: from `lateOf(steps)`, 12 of 16; yggi/jambot packages/engine/src @ b98e69f), the run its drummer plays at a section's end at a chance of 0.35 + 0.3 × sync (#718). The levels are new: Jambot's band sets a fill's velocity by its role.\n\nOne bar, its line `&fill` (role `fill`); a piece places it on a section's last bar by a level line at the bar's rate: `[&groove, &fill * &fillAt]` with `&fillAt map=amp step=1m%8 0!7 1`, the last of every eight. A drum track is layers, each a line by its role, and a fill is one more, placed by the form as a groove places its euclid's hits by `&euclidLevel` one level down.\n\nNo style: Jambot plays it at every style, so no query finds it, and a text takes it by its name (decision 090); the fills of the facet are each style's own.\n\n**Its signature** (decision 065): `&fill from (&sd)`. `&fill from snare_run` takes a copy; `snare_run(sd=&mine)` runs another drum.\n","fills/02-build-run":"---\nid: build_run\nsource: seed\n---\n\n```cells\n&fill from (&sd)\n&sd from gm_kit\n&fill role=fill step=16n ~!8 &sd:0:.25 &sd:0:.28 &sd:0:.31 &sd:0:.34 &sd:0:.38 &sd:0:.42 &sd:0:.46 &sd:0:.5\n```\n\nThe build's fill: the snare in sixteenths from the half bar to the end of a 4/4 bar, rising, as Jambot's drummer ends a build (`drums.ts`: from `halfOf(steps)` in a build's last bar; yggi/jambot packages/engine/src @ b98e69f, #718). Twice the length of `snare_run`, the run a build's lift needs.\n\nOne bar, its line `&fill` (role `fill`), placed by the form on a build's last bar (`snare_run` says how). No style: a section kind, not a style, asks for it (a build), so a text takes it by its name (decision 090).\n\n**Its signature** (decision 065): `&fill from (&sd)`. `&fill from build_run` takes a copy.\n","fills/03-abanico":"---\nid: abanico\nsource: seed\n---\n\n```cells\n&fill from (&high) style=&salsa\n&high=hightimbale from gm_kit\n&fill role=fill step=16n ~!12 &high:0:.4 &high:0:.45 &high:0:.5 &high:0:.58\n```\n\nThe timbalero's roll into the next downbeat, the abanico's run: the high timbale in sixteenths through the last beat of a 4/4 bar, rising (#718). In salsa the timbales, not a snare, mark a section's end.\n\nAt Salsa's point, weight 1, as the facet `fill`. One bar, its line `&fill` (role `fill`), placed by the form on a section's last bar (`snare_run` says how).\n\n**Its signature** (decision 065): `&fill from (&high)`. `&fill from abanico` takes a copy; `abanico(high=&mine)` rolls another drum.\n","fills/04-tom-run":"---\nid: tom_run\nsource: seed\n---\n\n```cells\n&fill from (&high, &mid, &low) style=&spooky\n&high=ht, &mid=mt, &low=lt from gm_kit\n&fill role=fill step=16n ~!16 &high:0:.45 &mid:0:.5 &low:0:.55 &low:0:.62\n```\n\nDown the toms through the last beat of a bar of 5/4: high, middle, low, low, rising (#718). Spooky's bar is five beats (`odd_meter`), twenty sixteenths, so its fill starts on the sixteenth sixteen; over 4/4 it would sound in the bar's middle, and the fit leaves it out (it laps 5/4 only).\n\nAt Spooky's point, weight 1, as the facet `fill`: the toms of a horror film's drums, low and hollow. One bar, its line `&fill` (role `fill`), placed by the form on a section's last bar (`snare_run` says how).\n\n**Its signature** (decision 065): `&fill from (&high, &mid, &low)`. `&fill from tom_run` takes a copy.\n","fills/05-waltz-fill":"---\nid: waltz_fill\nsource: seed\n---\n\n```cells\n&fill from (&sd) style=&waltz\n&sd from gm_kit\n&fill role=fill step=16n ~!8 &sd:0:.22 &sd:0:.26 &sd:0:.3 &sd:0:.35\n```\n\nThe snare in sixteenths through the third beat of a bar of 3/4, soft and rising, into the next bar's one (#718). A bar of 3/4 is twelve sixteenths, so the run starts on the ninth.\n\nAt Waltz's point, weight 1, as the facet `fill`. One bar, its line `&fill` (role `fill`), placed by the form on a section's last bar (`snare_run` says how).\n\n**Its signature** (decision 065): `&fill from (&sd)`. `&fill from waltz_fill` takes a copy.\n","fills/06-march-roll":"---\nid: march_roll\nsource: seed\n---\n\n```cells\n&fill from (&sd) style=&march\n&sd from gm_kit\n&fill role=fill step=16n ~!4 &sd:0:.35 &sd:0:.4 &sd:0:.46 &sd:0:.55\n```\n\nThe snare's roll-off on the second beat of a bar of 2/4, rising into the next bar's one, as a marching snare line leads into a strain (#718). A bar of 2/4 is eight sixteenths, so the roll starts on the fifth.\n\nAt March's point, weight 1, as the facet `fill`. One bar, its line `&fill` (role `fill`), placed by the form on a section's last bar (`snare_run` says how).\n\n**Its signature** (decision 065): `&fill from (&sd)`. `&fill from march_roll` takes a copy.\n","fills/07-timpani-roll":"---\nid: timpani_roll\nsource: seed\n---\n\n```cells\n&fill from (&drum) style=&baroque\n&drum=lt from gm_kit\n&fill role=fill step=16n ~!12 &drum:0:.25 &drum:0:.3 &drum:0:.36 &drum:0:.44\n```\n\nA roll on the low tom through the last beat of a 4/4 bar, rising: the timpani's roll that closes a baroque phrase, on the nearest drum the General MIDI kit has (#718).\n\nAt Baroque's point, weight 1, as the facet `fill`. One bar, its line `&fill` (role `fill`), placed by the form on a section's last bar (`snare_run` says how).\n\n**Its signature** (decision 065): `&fill from (&drum)`. `&fill from timpani_roll` takes a copy.\n","fills/08-landing":"---\nid: landing\nsource: seed\nlifted: yggi/jambot packages/engine/src/ending.ts @ b98e69f\n---\n\n```cells\n&kick, &backbeat, &hat, &landing from (&bd, &sd, &hh, &rd)\n&bd, &sd, &hh, &rd from gm_kit\n&kick role=kick step=16n &bd:0:.6 ~!7 &bd:0:.7 ~!7\n&backbeat role=backbeat step=16n ~!4 &sd:0:.45 ~ &sd:0:.5 ~ &sd:0:.65 ~!7\n&hat role=hat step=16n &hh:0:.3 ~ &hh:0:.3 ~ &hh:0:.3 ~ &hh:0:.3 ~ &rd:0:.5 ~!7\n&landing [&kick, &backbeat, &hat]\n```\n\nThe drums of a song's last bar, as Jambot's band ends (`finale`, yggi/jambot packages/engine/src/ending.ts @ b98e69f, #720): hats on the eighths and a backbeat leaning toward the bar's half, a snare an eighth before it, then kick, snare and ride together on the third beat, the landing, and nothing after: the chord rings on over silence. A bar of 4/4, its landing on the half bar (`slotStepOn`'s step 8 of 16); its hits are `finale`'s, step for step and drum for drum. The levels are new: Jambot's band sets a velocity by the role.\n\nEach line is a head by its role, as a groove's are, and `&landing` their mix. It is the last layer of a drum track, placed by the form on the song's last bar, in place of the groove: `[&groove * &playing, &landing * &end]`, `&playing` 1 until the last bar and `&end` 1 on it (`snare_run` says how a level line at the bar's rate places a layer).\n\nNo style: Jambot ends the same way at every style (#720 asks for an ending found by style, the cadence and the ring included, a rung of its own), so a text takes it by its name (decision 090).\n\n**Its signature** (decision 065): `&kick, &backbeat, &hat, &landing from (&bd, &sd, &hh, &rd)`. `&landing from landing` takes its mix.\n","forms/01-call-and-answer":'---\nid: call_and_answer\nsource: seed\n---\n\n```cells\n&phrase from (&answer) &call style=&(map=style sync=.75 harm=.35 bite=.65)\n&phrase step=8n &call &answer\n&answer step=8n &call^-2\n```\n\nThe call and its answer: the call, then the call two degrees down, as blues and West African music answer a call, and as Jambot\'s lead lifts a line (an operator on the call, decision 052). Its hole is `&call`; `&answer` is its helper, an operator on the call by default, which a piece overrides by naming it (`use &phrase, &answer from call_and_answer`, decision 059).\nWith a one-bar call it is 2 bars, with a two-bar call 4.\nIt taps the host\'s meter by the eighth (`step=8n`), and a splice plays its whole line at the splicing braid\'s rate, so a motif written in eighths keeps its rhythm in it. It has no voice and no card (#291): the lead performer plays it as its `&leadline` (`&leadline step=8n &phrase`), or a piece splices it where it likes.\nAt `sync .75 harm .35 bite .65`, as the facet `form`, weight 1: where its idiom is, a syncopated groove over a harmony that hardly moves, struck, as in funk, the blues, West African music and dance (#371; the owner, 2026-11-09: "form follows idiom"). It names no mood: a form fits any. Of `styles`, Funk and Acid find it first (`npm run coverage -- --facet form`).\n\n**Its signature** (decision 065): `&phrase from (&answer) &call`. `&phrase from call_and_answer &motif` takes a copy of it, `&call` its main argument; `&answer` an optional parameter, its line its default (`"call_and_answer"(answer=…)`).\n',"forms/02-sentence":"---\nid: sentence\nsource: seed\n---\n\n```cells\n&sentence from (&continuation) &call style=&(map=style sync=.2 harm=.55 bite=.5)\n&sentence step=8n &call &call^1 &continuation\n&continuation step=8n inverse(&call) &call[::-1]\n```\n\nCaplin's sentence: a presentation, the idea and the idea moved a degree up, then a continuation as long, here the idea mirrored (`inverse(&call)`) and the idea backwards (`&call[::-1]`), the material broken up as a continuation does. Its hole is `&call`; `&continuation` is its helper, a piece's to override by naming it.\nWith a one-bar call it is 4 bars, with a two-bar call 8.\nIt taps the host's meter by the eighth (`step=8n`), and a splice plays its whole line at the splicing braid's rate, so a motif written in eighths keeps its rhythm in it. It has no voice and no card (#291): the lead performer plays it as its `&leadline` (`&leadline step=8n &sentence`), or a piece splices it where it likes.\nAt `sync .2 harm .55 bite .5`, as the facet `form`, weight 1: where its idiom is, on the beat, over a harmony that moves on in its continuation, neither legato nor struck, as in a classical theme and a pop verse built on a riff (#371; the owner, 2026-11-09: \"form follows idiom\"). It names no mood: a form fits any. Of `styles`, Synth-pop, Techno, Deep house, Happy hardcore and Elektro find it first (Techno 0.43 away, past Jambot's miss distance of 0.3; `npm run coverage -- --facet form`).\n\n**Its signature** (decision 065): `&sentence from (&continuation) &call`. `&sentence from sentence &motif` takes a copy of it, `&call` its main argument; `&continuation` an optional parameter, its line its default (`sentence(continuation=…)`).\n","forms/03-period":"---\nid: period\nsource: seed\n---\n\n```cells\n&period from (&antecedent, &consequent) &call style=&(map=style sync=.15 harm=.4 bite=.3)\n&period step=8n &antecedent &consequent\n&antecedent step=8n &call &call^1\n&consequent step=8n &call &call^-1\n```\n\nA period: an antecedent and a consequent, the same start, a different end. The antecedent ends a degree above the call (open), the consequent a degree below (closed). Its hole is `&call`; `&antecedent` and `&consequent` are its helpers, a piece's to override by naming them.\nWith a one-bar call it is 4 bars, with a two-bar call 8.\nIt taps the host's meter by the eighth (`step=8n`), and a splice plays its whole line at the splicing braid's rate, so a motif written in eighths keeps its rhythm in it. It has no voice and no card (#291): the lead performer plays it as its `&leadline` (`&leadline step=8n &period`), or a piece splices it where it likes.\nAt `sync .15 harm .4 bite .3`, as the facet `form`, weight 1: where its idiom is, on the beat, a half cadence answered by a full one, sung legato, as in a classical period, a folk song and a lullaby (#371; the owner, 2026-11-09: \"form follows idiom\"). It names no mood: a form fits any. Of `styles`, Ambient and Dark ambient find it first (`npm run coverage -- --facet form`).\n\n**Its signature** (decision 065): `&period from (&antecedent, &consequent) &call`. `&period from period &motif` takes a copy of it, `&call` its main argument; `&antecedent`, `&consequent` optional parameters, their lines their defaults (`period(antecedent=…)`).\n","forms/04-aaba":"---\nid: AABA\nsource: seed\n---\n\n```cells\n&chorus from (&b) &a style=&(map=style sync=.45 harm=.85 bite=.4)\n&chorus step=8n &a &a &b &a\n&b step=8n &a^3\n```\n\nThe thirty-two-bar song form, AABA, in its letters: an A three times, the bridge before the last. Its holes are `&a`, not `&call`, because an A is often a phrase itself (`&a step=8n &phrase`, the call and answer), and the bridge `&b` is its helper, A moved a fourth up by default, a piece's to override by naming it (`use &chorus, &b from AABA`).\nWith a one-bar A it is 4 bars, with a two-bar A 8.\nIt taps the host's meter by the eighth (`step=8n`), and a splice plays its whole line at the splicing braid's rate, so a motif written in eighths keeps its rhythm in it. It has no voice and no card (#291): the lead performer plays it as its `&leadline` (`&leadline step=8n &chorus`), or a piece splices it where it likes.\nAt `sync .45 harm .85 bite .4`, as the facet `form`, weight 1: where its idiom is, a moving, rich harmony, swung a little and played smoothly, as in the jazz standards and the songs of Tin Pan Alley (#371; the owner, 2026-11-09: \"form follows idiom\"). It names no mood: a form fits any. Of `styles`, Lo-fi hip hop, Bossa nova, Swing jazz, Electro swing and Spooky find it first (`npm run coverage -- --facet form`).\n\n**Its signature** (decision 065): `&chorus from (&b) &a`. `&chorus from AABA &motif` takes a copy of it, `&a` its main argument; `&b` an optional parameter, its line its default (`AABA(b=…)`).\n","forms/05-ternary":"---\nid: ternary\nsource: seed\n---\n\n```cells\n&ternary from (&answer, &bridge) &call style=&(map=style sync=.1 harm=.12 bite=.5) * .5\n&ternary step=8n &call &answer &bridge &bridge &call &answer\n&answer step=8n &call^-2\n&bridge step=8n &answer^1\n```\n\nThe ternary song, A B A, as Twinkle has it: the call and its answer, the bridge twice, then the call and its answer again. Its hole is `&call`; `&answer` is its helper, the call two degrees down by default, and `&bridge` the answer a step up, as Twinkle's middle line is its second a step up. A piece names them to override them: `&twinkleSong from ternary(answer=&wonder) &twinkle` is Twinkle whole, its bridge *up above the world so high*.\nWith a one-bar call it is 6 bars, with a two-bar call 12.\nIt taps the host's meter by the eighth (`step=8n`), and a splice plays its whole line at the splicing braid's rate, so a motif written in eighths keeps its rhythm in it. It has no voice and no card (#291): the lead performer plays it as its `&leadline` (`&leadline step=8n &ternary`), or a piece splices it where it likes.\nAt the tune's own point, not the centre of style space (#371): a children's song's form, as the facet `form`, at weight 0.5, so its distance counts double and it is found first only near the tune, not at a preset's point the centre's forms are nearer to (Techno, Ambient).\n\n**Its signature** (decision 065): `&ternary from (&answer, &bridge) &call`. `&tune from ternary &motif` takes a copy of it, `&call` its main argument; &answer, &bridge optional parameters, their lines their defaults.\n","forms/06-rounded-binary":"---\nid: rounded_binary\nsource: seed\n---\n\n```cells\n&rounded_binary from (&answer, &close, &bridge) &call style=&(map=style sync=.1 harm=.12 bite=.6) * .5\n&rounded_binary step=8n &call &answer &call &close &bridge &bridge^1 &call &close\n&answer step=8n &call^1\n&close step=8n &call^-2\n&bridge step=8n &call^-3\n```\n\nThe rounded binary song, A A′ B A′, as Hänschen klein has it: the call and its open answer, the call and its closing answer, a bridge and the bridge a step up, then the call and its close again. Its hole is `&call`; `&answer` (the call a step up), `&close` (two degrees down) and `&bridge` (three down) are its helpers. A piece names them to override them: `&haenschenSong from rounded_binary(answer=&hinein, close=&heim, bridge=&weinet) &haenschen` is Hänschen klein whole.\nWith a one-bar call it is 8 bars, with a two-bar call 16.\nIt taps the host's meter by the eighth (`step=8n`), and a splice plays its whole line at the splicing braid's rate, so a motif written in eighths keeps its rhythm in it. It has no voice and no card (#291): the lead performer plays it as its `&leadline` (`&leadline step=8n &rounded_binary`), or a piece splices it where it likes.\nAt the tune's own point, not the centre of style space (#371): a children's song's form, as the facet `form`, at weight 0.5, so its distance counts double and it is found first only near the tune, not at a preset's point the centre's forms are nearer to (Techno, Ambient).\n\n**Its signature** (decision 065): `&rounded_binary from (&answer, &close, &bridge) &call`. `&tune from rounded_binary &motif` takes a copy of it, `&call` its main argument; &answer, &close, &bridge optional parameters, their lines their defaults.\n","generators/01-progression":"---\nid: progression\nruntime: builtin\nsource: seed\nlifted: yggi/jambot packages/engine/src/themes.ts @ 7ad2f5d\n---\n\n```cells\n&harm from (&mode, &kind, &harmony, &entropy, &seed, &section, &avoid) &key\n&harm over=&key step=1m%8 fill()\n&mode aeolian\n&kind 0\n&harmony .5\n&entropy 0\n&seed 0\n&section 0\n&avoid -1\n```\n\nThe harmony facet's default generator (#1217, decision 144): eight bars of `&harm` written from a style's harmony and entropy, a mode, the kind of section and a seed. **A built-in plugin-fragment** (decision 085, 090): its one fill is a braid, answered once when a `from` line takes it, so the piece's copy holds the chords as written (`src/engine/themes.ts`, `runtime: builtin`). It is what plays where no harmony fragment lies near the style: a frontend that finds none takes this one by its name, `&harm from progression(mode=dorian, harmony=.6, seed=3) &key`, and plays no table of its own.\n\n**What it writes** is Jambot's theme, lifted draw for draw from `buildTheme` (yggi/jambot `themes.ts`): the same arguments lay the chords Jambot's band laid there.\n\n- Under `harmony` .33, a vamp: one of the mode's vamps, drawn (the ones `tonic_vamp` and its siblings were lifted from); under .15 its first chord four bars and its second four, from .15 two bars each, twice over.\n- From .33, a progression of four bars walked through the mode's table of which degree follows which, flattened by `entropy`; more motion by fifths as `harmony` rises past .4; the fourth bar a cadence to the mode's dominant (mixolydian's ♭VII, phrygian's and locrian's ♭II).\n- Past .7, a bar may lead into the next through its secondary dominant on its second half (`[[0,2,4] [1,3#,5#,7]]` in aeolian), or the fourth bar become a ii–V. The second four bars repeat the first, their last drawn again with a chance that grows with entropy.\n\nIts arguments: `mode`, one of the seven church modes, the key's (aeolian by default); `kind`, the section's, by its name or its place: `a` (0, the default) its groove's own, `b` (1) a contrast that starts away from the tonic, `build` (2) one that starts on the fourth degree; `harmony` and `entropy`, the style's harmony axis and its reach, 0 to 1; `seed` and `section`, a whole number each, which key its draws, so a frontend's song and section draw their own lap and draw it again alike; `avoid`, a vamp a contrast moves off (its A theme's, by its place among the mode's), −1 for none.\n\nIt has no style: it is every style's last resort, found by rule where a query misses (decision 144), never by distance (decision 090). Its fuel is 64 draws.\n\n**Its signature** (decision 065): `&harm from (&mode, &kind, &harmony, &entropy, &seed, &section, &avoid) &key`. `&harm from progression &key` takes it at its defaults, `&key` its main argument.\n","guides/01-tonic-guide":"---\nid: tonic_guide\nsource: seed\n---\n\n```cells\n&guide from &key style=&(map=style sync=.5 harm=.5 bite=.5)\n&guide over=&key step=1m 0\n```\n\nThe key's tonic, one note a bar, held the bar (yggi/jambot#784, #1035): a guide for a transposing sequencer or an arpeggiator outside the band, which follows the key the score states. Its degree 0 over the key, struck on each bar's first step and held to the next, in any meter the score writes, swing and bends included: the bar is the meter's (`step=1m`).\n\n**A guide** (decision 112): a line a frontend plays beside the score it is given, never in it, on a MIDI card of its own (`withGuides`, `src/repository/guides.ts`). The frontend says which cell of the score it reads, its main argument: `&tonic=guide from tonic_guide &key`. Its note is a pitch class: `withGuides` plays it on a voice at C4, so the tonic goes out as 60 to 71, and the frontend's output places the octave its device reads.\n\nAt the centre of style space, weight 1, as the facet `guide`: a guide is a player's choice, not a style's, so every style finds each guide alike.\n\n**Its signature** (decision 065): `&guide from &key`, the key its main argument.\n","guides/02-chord-guide":"---\nid: chord_guide\nsource: seed\n---\n\n```cells\n&guide from &harm style=&(map=style sync=.5 harm=.5 bite=.5)\n&guide over=&harm step=&harm [0,1,2]\n```\n\nThe chord in force, its root, third and fifth, held each step of the harmony (yggi/jambot#784, #1035): a guide for an arpeggiator outside the band, which follows the harmony the score states. It reads the chord in force at its start (`over=&harm`, its first three tones) and steps at the harmony's own rate (`step=&harm`), so a chord that changes each bar is struck each bar and held to the next, and one that changes on the half bar, twice a bar. A chord written for two steps (`[0,2,4]@2`), or twice, is struck on each; a frontend that wants it held until the chord changes, for an arpeggiator, passes the guide with `hold: true` and reads its notes through `holdGuides` (decision 112 §7).\n\n**A guide** (decision 112): a line a frontend plays beside the score it is given, on a MIDI card of its own (`withGuides`). Its main argument is the score's harmony, the table its parts read their chords from (`over=&harm`): `&chord=guide from chord_guide &harm`. Its notes are where the key places the chord over C4: the root above the key's tonic, the third and the fifth over it; the frontend's output places the octave its device reads.\n\nAt the centre of style space, weight 1, as the facet `guide`.\n\n**Its signature** (decision 065): `&guide from &harm`, the harmony its main argument.\n","guides/03-root-guide":"---\nid: root_guide\nsource: seed\n---\n\n```cells\n&guide from &harm style=&(map=style sync=.5 harm=.5 bite=.5)\n&guide over=&harm step=&harm 0\n```\n\nThe chord's root, one note each step of the harmony, held the step (yggi/jambot#784, #1035): a guide for a transposing sequencer that follows the harmony rather than the key. It reads the chord in force at its start (`over=&harm`, degree 0) and steps at the harmony's own rate (`step=&harm`), so where the harmony changes a bar it strikes once a bar, and where it changes on the half bar, twice. A chord written for two steps (`[0,2,4]@2`), or twice, is struck on each; a frontend that wants it held until the chord changes, for an arpeggiator, passes the guide with `hold: true` and reads its notes through `holdGuides` (decision 112 §7).\n\n**A guide** (decision 112): a line a frontend plays beside the score it is given, on a MIDI card of its own (`withGuides`): `&root=guide from root_guide &harm`. Its note is a pitch class, where the key places the root over C4; the frontend's output places the octave.\n\nAt the centre of style space, weight 1, as the facet `guide`.\n\n**Its signature** (decision 065): `&guide from &harm`, the harmony its main argument.\n","guides/04-phrase-guide":"---\nid: phrase_guide\nsource: seed\n---\n\n```cells\n&guide from (&bars) &key style=&(map=style sync=.5 harm=.5 bite=.5)\n&guide over=&key step=1m%&bars 0 ~!&rest\n&rest [&bars + -1]\n&bars 4\n```\n\nThe first bar of each phrase of four, the key's tonic held the bar (yggi/jambot#784, #1035): a guide for hardware that starts its own pattern again with the band's phrase, a sequencer restarted on a note or a looper. It is the tonic guide (`tonic_guide`) on a phrase's first bar and silent on the rest; a phrase is `&bars` bars, four where the frontend passes none, as Jambot's sections build them, counted from where the score starts. The line is the tonic and `&bars` less one bars of rest (`~!&rest`, `&rest [&bars + -1]`, read as the piece is built, decision 105), coming round after `&bars` bars (`step=1m%&bars`), so a phrase of any length from two bars is one number: `phrase_guide(bars=8)`, a guide's `args: { bars: 8 }`. A phrase of one bar is the tonic guide.\n\n**A guide** (decision 112): a line a frontend plays beside the score it is given, on a MIDI card of its own (`withGuides`): `&phrase=guide from phrase_guide &key`, or of eight bars `&phrase=guide from phrase_guide(bars=8) &key`. Its note is a pitch class, the tonic over C4; the frontend's output places the octave.\n\nAt the centre of style space, weight 1, as the facet `guide`.\n\n**Its signature** (decision 065): `&guide from (&bars) &key`, the key its main argument, the phrase's length in bars optional (4).\n","guides/05-held-arp":"---\nid: held_arp\nsource: seed\n---\n\n```cells\n&guide from &held style=&(map=style sync=.5 harm=.5 bite=.5)\n&guide over=&held gaps step=16n up(1)\n```\n\nAn arpeggiator over the keys a player holds (decision 128, #1053): the notes held now, up in the order struck, a sixteenth each, round again from the first. It reads the stack in force (`over=&held`), the line a host writes at each key struck or let go (`withHeldNotes`), and rests where none is held (`gaps`), so it starts with the hands and stops with them, within a window (43 ms).\nThrough the player, the keys loaded otherwise start it again from its lowest note on the next step (#1222); a host that plans its windows itself says where with `struckAnew`.\n\n**A guide** (decision 112): a line a frontend plays beside the score it is given, on a MIDI card of its own (`withGuides`), here over the score's `&held` (`{ name: 'arp', id: 'held_arp', over: 'held' }`). Its notes are where the held keys were: the guide's voice at C4 places a stack's 0 at 60.\n\nAt the centre of style space, weight 1, as the facet `guide`.\n\n**Its signature** (decision 065): `&guide from &held`, the held notes its main argument.\n","harmony/01-tonic-vamp":"---\nid: tonic_vamp\nsource: seed\nlifted: yggi/jambot packages/engine/src/themes.ts @ 0a56da9\n---\n\n```cells\n&harm from &key style=(&techno | &funk | &acid * .4 | &darkAmbient * .4)\n&harm over=&key step=1m%8 [0,2,4]!8\n```\n\nA vamp of Jambot's themes (`themes.ts`, `VAMPS`), eight bars over the host's key: the triad on the key's first degree for all eight bars: the vamp `[0]`, a stack of degrees `&key` reads (the chord in force a bass or a comp reads, `over=&harm`).\nIt defines `&harm` and uses the host's `&key` and main meter, so it fits any workbench that writes those first; it has no card, and plays only through what reads it.\nThe mode is the host key's, so one text is every mode's vamp that has these degrees: `aeolian`, `dorian`.\n\nThe layout is `buildTheme`'s under harm 0.15, one chord per four bars: the first four bars the vamp's first chord, the second four its second (`chords[1 % n]`, the first again for a vamp of one).\nFrom 0.15 to 0.33 it lays the same chords two bars each, twice over (`[0, 0, c, c]`), and over 0.33 it walks the mode's transition table instead, which stays Jambot's generator on a miss.\n\nAt the points where `buildTheme` plays it: aeolian at Techno's point; dorian at Funk's point. A mode's vamps are drawn alike (`next() · vamps.length`), so each weighs 1, and a query for the harmony at a mode's point finds all of that mode's vamps at distance 0.\n\n**Its signature** (decision 065): `&harm from &key`. `&harm from tonic_vamp &key` takes a copy of it, `&key` its main argument.\n\nAlso at Acid's point (sync .45, harm .05, bite .85, mood .35), weight 0.4: Acid holds one chord, and at weight 1 the vamp would be Synth-pop's first harmony, 0.272 away (#572). Likewise at Dark ambient's (sync .35, harm .15, bite .4, mood .1), weight 0.4: its drone holds one chord.\n","harmony/02-vamp-to-the-seventh":"---\nid: vamp_to_the_seventh\nsource: seed\nlifted: yggi/jambot packages/engine/src/themes.ts @ 0a56da9\n---\n\n```cells\n&harm from &key style=(&techno | &funk | &seaShanty * .4)\n&harm over=&key step=1m%8 [0,2,4]!4 [6,8,10]!4\n```\n\nA vamp of Jambot's themes (`themes.ts`, `VAMPS`), eight bars over the host's key: the triad on the key's first degree for four bars, then the one on its seventh (degree 6) for four: the vamp `[0, 6]`, a stack of degrees `&key` reads (the chord in force a bass or a comp reads, `over=&harm`).\nIt defines `&harm` and uses the host's `&key` and main meter, so it fits any workbench that writes those first; it has no card, and plays only through what reads it.\nThe mode is the host key's, so one text is every mode's vamp that has these degrees: `aeolian`, `dorian`, `mixolydian`. No preset of Jambot's is mixolydian, so mixolydian gives it no point of its own.\n\nThe layout is `buildTheme`'s under harm 0.15, one chord per four bars: the first four bars the vamp's first chord, the second four its second (`chords[1 % n]`, the first again for a vamp of one).\nFrom 0.15 to 0.33 it lays the same chords two bars each, twice over (`[0, 0, c, c]`), and over 0.33 it walks the mode's transition table instead, which stays Jambot's generator on a miss.\n\nAt the points where `buildTheme` plays it: aeolian at Techno's point; dorian at Funk's point. A mode's vamps are drawn alike (`next() · vamps.length`), so each weighs 1, and a query for the harmony at a mode's point finds all of that mode's vamps at distance 0.\n\n**Its signature** (decision 065): `&harm from &key`. `&harm from vamp_to_the_seventh &key` takes a copy of it, `&key` its main argument.\n\nAlso at Sea shanty's point (sync .1, harm .25, bite .7, mood .65), weight 0.4: *Drunken Sailor* turns on the same two chords, i and VII; at weight 1 the vamp would be Synth-pop's first harmony (#542).\n","harmony/03-vamp-to-the-fourth":"---\nid: vamp_to_the_fourth\nsource: seed\nlifted: yggi/jambot packages/engine/src/themes.ts @ 0a56da9\n---\n\n```cells\n&harm from &key style=(&techno | &funk | &(map=style sync=.05 harm=.12 bite=0 mood=.9))\n&harm over=&key step=1m%8 [0,2,4]!4 [3,5,7]!4\n```\n\nA vamp of Jambot's themes (`themes.ts`, `VAMPS`), eight bars over the host's key: the triad on the key's first degree for four bars, then the one on its fourth (degree 3) for four: the vamp `[0, 3]`, a stack of degrees `&key` reads (the chord in force a bass or a comp reads, `over=&harm`).\nIt defines `&harm` and uses the host's `&key` and main meter, so it fits any workbench that writes those first; it has no card, and plays only through what reads it.\nThe mode is the host key's, so one text is every mode's vamp that has these degrees: `aeolian`, `dorian`, `ionian`, `mixolydian`. No preset of Jambot's is mixolydian, so mixolydian gives it no point of its own.\n\nThe layout is `buildTheme`'s under harm 0.15, one chord per four bars: the first four bars the vamp's first chord, the second four its second (`chords[1 % n]`, the first again for a vamp of one).\nFrom 0.15 to 0.33 it lays the same chords two bars each, twice over (`[0, 0, c, c]`), and over 0.33 it walks the mode's transition table instead, which stays Jambot's generator on a miss.\n\nAt the points where `buildTheme` plays it: aeolian at Techno's point; dorian at Funk's point; ionian at Ambient's point with its harmony at 0.12. A mode's vamps are drawn alike (`next() · vamps.length`), so each weighs 1, and a query for the harmony at a mode's point finds all of that mode's vamps at distance 0.\n\n**Its signature** (decision 065): `&harm from &key`. `&harm from vamp_to_the_fourth &key` takes a copy of it, `&key` its main argument.\n","harmony/04-vamp-to-the-sixth":"---\nid: vamp_to_the_sixth\nsource: seed\nlifted: yggi/jambot packages/engine/src/themes.ts @ 0a56da9\n---\n\n```cells\n&harm from &key style=(&techno | &(map=style sync=.05 harm=.12 bite=0 mood=.9) | &tripHop * .4)\n&harm over=&key step=1m%8 [0,2,4]!4 [5,7,9]!4\n```\n\nA vamp of Jambot's themes (`themes.ts`, `VAMPS`), eight bars over the host's key: the triad on the key's first degree for four bars, then the one on its sixth (degree 5) for four: the vamp `[0, 5]`, a stack of degrees `&key` reads (the chord in force a bass or a comp reads, `over=&harm`).\nIt defines `&harm` and uses the host's `&key` and main meter, so it fits any workbench that writes those first; it has no card, and plays only through what reads it.\nThe mode is the host key's, so one text is every mode's vamp that has these degrees: `aeolian`, `ionian`.\n\nThe layout is `buildTheme`'s under harm 0.15, one chord per four bars: the first four bars the vamp's first chord, the second four its second (`chords[1 % n]`, the first again for a vamp of one).\nFrom 0.15 to 0.33 it lays the same chords two bars each, twice over (`[0, 0, c, c]`), and over 0.33 it walks the mode's transition table instead, which stays Jambot's generator on a miss.\n\nAt the points where `buildTheme` plays it: aeolian at Techno's point; ionian at Ambient's point with its harmony at 0.12. A mode's vamps are drawn alike (`next() · vamps.length`), so each weighs 1, and a query for the harmony at a mode's point finds all of that mode's vamps at distance 0.\n\n**Its signature** (decision 065): `&harm from &key`. `&harm from vamp_to_the_sixth &key` takes a copy of it, `&key` its main argument.\n\n**At Trip-hop's point too** (#542), weight 0.4: in a minor key, i to VI, the two chords trip-hop leans on.\n","harmony/05-vamp-to-the-fifth":"---\nid: vamp_to_the_fifth\nsource: seed\nlifted: yggi/jambot packages/engine/src/themes.ts @ 0a56da9\n---\n\n```cells\n&harm from &key style=(&(map=style sync=.05 harm=.12 bite=0 mood=.9) | &kinderlied * .5 | &waltz * .4 | &march * .4)\n&harm over=&key step=1m%8 [0,2,4]!4 [4,6,8]!4\n```\n\nA vamp of Jambot's themes (`themes.ts`, `VAMPS`), eight bars over the host's key: the triad on the key's first degree for four bars, then the one on its fifth (degree 4) for four: the vamp `[0, 4]`, a stack of degrees `&key` reads (the chord in force a bass or a comp reads, `over=&harm`).\nIt defines `&harm` and uses the host's `&key` and main meter, so it fits any workbench that writes those first; it has no card, and plays only through what reads it.\nThe mode is the host key's, so one text is every mode's vamp that has these degrees: `ionian`.\n\nThe layout is `buildTheme`'s under harm 0.15, one chord per four bars: the first four bars the vamp's first chord, the second four its second (`chords[1 % n]`, the first again for a vamp of one).\nFrom 0.15 to 0.33 it lays the same chords two bars each, twice over (`[0, 0, c, c]`), and over 0.33 it walks the mode's transition table instead, which stays Jambot's generator on a miss.\n\nAt the points where `buildTheme` plays it: ionian at Ambient's point with its harmony at 0.12. A mode's vamps are drawn alike (`next() · vamps.length`), so each weighs 1, and a query for the harmony at a mode's point finds all of that mode's vamps at distance 0.\nAt `KINDERLIED` too (`styles`): the tonic and the dominant of a children's song, under Twinkle's and Hänschen klein's motifs, with ionian there (yggi/jambot#547, the owner, 2026-11-04). There at weight 0.5, so its distance counts double: at weight 1 Deep house's point would find it first within 0.3, which the fence of #404 (`library.test.ts`) forbids.\n\n**Its signature** (decision 065): `&harm from &key`. `&harm from vamp_to_the_fifth &key` takes a copy of it, `&key` its main argument.\n\n**At Waltz's and March's points too** (#542), weight 0.4: the tonic and the dominant, four bars each, is the harmony of both.\n","harmony/06-dark-cadence":"---\nid: dark_cadence\nsource: seed\n---\n\n```cells\n&harm from &key style=&spooky * .4\n&harm over=&key step=1m%4 [0,2,4] [5,7,9] [3,5,7] [4,6,8]\n```\n\nFour bars over the host's key, a chord a bar: the tonic, the sixth, the fourth, the fifth (i, ♭VI, iv, V in a minor key), then round again, the fifth pulling back to the tonic.\nIn harmonic minor, the key the point finds, the fifth is major (A C♯ E over D), a dominant, and the sixth (B♭ D F) sits a semitone above the fifth's root, so the bass falls B♭, G, A and the chords lean in by semitones.\nIt defines `&harm` and uses the host's `&key` and main meter, so it fits any workbench that writes those first; it has no card, and plays only through what reads it.\nIts lap is four bars, not the vamps' eight: Jambot's composer reads only progressions of eight (yggi/jambot `packages/engine/src/harmony-query.ts`), so it doesn't take this one yet, and where no harmony is near one of its presets (Synth-pop, Deep house, Lo-fi hip hop, Bossa nova, Swing jazz) it generates its harmony as before: this is the nearest there, but beyond the miss distance.\nWritten by hand for the point proposed for a Spooky preset (sync .2, harm .9, bite .3, mood .3; #349), Jambot's to adopt (decision 041), at weight 0.4: at weight 1 it was the nearest harmony to five other presets, all within Jambot's miss distance (0.3), so a composer that read four-bar laps would play it there (#404); at 0.4 every other preset is beyond it.\n\n**Its signature** (decision 065): `&harm from &key`. `&harm from dark_cadence &key` takes a copy of it, `&key` its main argument.\n","harmony/07-haunted-progression":"---\nid: haunted_progression\nsource: seed\n---\n\n```cells\n&harm from &key style=([&spooky + &(map=style bite=-.05)] * .4 | [&darkAmbient + &(map=style bite=.1)] * .5)\n&harm over=&key step=1m%8 [0,2,4] [2,4,6] [3,5,7] [4,6,8] [5,7,9] [1,3,5] [4,6,8] [0,2,4]\n```\n\nEight bars over the host's key, a chord a bar: the tonic, the third, the fourth, the fifth, the sixth, the second, the fifth again and home (i, III+, iv, V, ♭VI, ii°, V, i in a minor key).\nIn harmonic minor, the key Spooky's point finds, the third is an augmented triad (F A C♯ over D), the ghost-house chord that leans nowhere, and the second a diminished one (E G B♭), so the progression passes through both of the key's unstable triads before the dominant brings it home.\nIt is eight bars long, a section's, so Jambot's composer reads it as a progression (`packages/engine/src/harmony-query.ts`), unlike the four bars of `dark_cadence`; its chords are all the key's own triads, the only kind a progression's slot holds there.\nIt defines `&harm` and uses the host's `&key` and main meter; it has no card, and plays only through what reads it.\nNear Spooky's point (sync .2, harm .9, bite .3, mood .3; yggi/jambot#517), 0.05 lower in bite (its energy offset, #572), as the facet `harmony`, at weight 0.4, as `dark_cadence` is, so it is found within Jambot's miss distance (0.3) of Spooky alone, and behind `dark_cadence` wherever both are farther: at weight 1 it was the nearest harmony to Synth-pop, Lo-fi hip hop, Bossa nova and Swing jazz (0.18 to 0.3), which find none of their own there and would have played it (#404).\n\n**Its signature** (decision 065): `&harm from &key`. `&harm from haunted_progression &key` takes a copy of it, `&key` its main argument.\n\n**Shared** (#540): near Dark ambient's point, a second harmony behind the tonic vamp.\n","harmony/08-axis-progression":`---
id: axis_progression
source: seed
---

\`\`\`cells
&harm from &key style=(&happyHardcore * .4 | &elektro * .4 | &synthPop * .4)
&harm over=&key step=1m%4 [0,2,4] [5,7,9] [2,4,6] [6,8,10]
\`\`\`

A minor key's i, VI, III and VII, a bar each: in A minor, A F C G, the progression [Hypercell](../../examples/hypercell.md) and [Zelluläre Aktivität](../../examples/zell.md) both turn on (the axis progression begun on its minor chord, vi IV I V of the relative major).

At Happy hardcore's point (sync .25, harm .45, bite .8, mood .9) and Elektro's (sync .15, harm .5, bite .85, mood .45), weight 0.4 (a weight of 1 would make it the first harmony within the miss distance at Synth-pop, Deep house and Electro swing, #572), as the facet \`harmony\` (#572): two styles that share a progression and part on bite and mood.

**At Synth-pop's point too** (#540), weight 0.4: i VI III VII is the synth-pop progression as much as it is eurodance's.
`,"harmony/09-fifths-sequence":`---
id: fifths_sequence
source: seed
---

\`\`\`cells
&harm from &key style=&baroque * .4
&harm over=&key step=1m%8 [0,2,4] [3,5,7] [6,8,10] [2,4,6] [5,7,9] [1,3,5] [4,6,8] [0,2,4]
\`\`\`

The baroque sequence of falling fifths: I IV vii° iii vi ii V I, a bar each, every root a fifth below the last, the progression under countless preludes, chaconnes and concerto episodes, Bach's among them ([Bach, Prelude in C](../../examples/prelude.md) moves through it in its middle bars).

At Baroque's point (sync 0.15, harm 0.8, bite 0.5, mood 0.85), weight 0.4, as the facet \`harmony\` (#542): at 1 it would be the first harmony within the miss distance at styles it was not placed for.
`,"harmony/10-twelve-bar":`---
id: twelve_bar
source: seed
lifted: yggi/cells examples/jazz.md @ b3c0acea
---

\`\`\`cells
&harm from &key style=&bluesShuffle * .4
&harm over=&key step=1m%12 [0,2,4,6]!4 [3,5,7,9]!2 [0,2,4,6]!2 [4,6,8,10] [3,5,7,9] [0,2,4,6] [4,6,8,10]
\`\`\`

The 12-bar blues of [Swing blues: 12 bars in C](../../examples/jazz.md): I I I I · IV IV I I · V IV I V, a bar each, every chord with its seventh. In a mixolydian key the I and the IV are dominant sevenths, as the blues plays them; the V is the key's own, minor.

At Blues shuffle's point (sync 0.65, harm 0.55, bite 0.45, mood 0.65), weight 0.4, as the facet \`harmony\` (#542): at 1 it would be the first harmony within the miss distance at styles it was not placed for.
`,"harmony/11-korobeiniki-changes":`---
id: korobeiniki_changes
source: seed
lifted: yggi/cells examples/korobeiniki.md @ a8de625f
---

\`\`\`cells
&harm from &key style=&chiptune * .4
&harm over=&key step=1m%8 [0,2,4] [0,2,4] [4,6,8] [0,2,4] [3,5,7] [0,2,4] [4,6,8] [0,2,4]
\`\`\`

The changes of [Korobeiniki](../../examples/korobeiniki.md): i i V i iv i V i, a bar each. In a harmonic minor key its V is major, the leading tone the tune leans on.

At Chiptune's point (sync 0.3, harm 0.7, bite 1, mood 0.55), weight 0.4, as the facet \`harmony\` (#542): at 1 it would be the first harmony within the miss distance at Synth-pop, Deep house and Electro swing.
`,"harmony/12-montuno":`---
id: montuno
source: seed
---

\`\`\`cells
&harm from &key style=&salsa * .4
&harm over=&key step=1m%4 [0,2,4] [3,5,7] [4,6,8] [3,5,7]
\`\`\`

The montuno's vamp: I IV V IV, a bar each, round and round under the soloists and the coro.

At Salsa's point (sync 0.9, harm 0.5, bite 0.7, mood 0.75), weight 0.4, as the facet \`harmony\` (#542).
`,"harmony/13-ninth-vamp":`---
id: ninth_vamp
source: seed
---

\`\`\`cells
&harm from &key style=&deepHouse
&harm over=&key step=1m%4 [0,2,4,6,8]!2 [3,5,7,9,11]!2
\`\`\`

Deep house's vamp: the tonic's ninth chord for two bars, then the fourth's for two, round and round. In a dorian key, D, it is Dm9 to G9, the minor ninth over the dorian's major fourth: the warm, unresolved sway of a deep house pad.

At Deep house's point (sync 0.35, harm 0.55, bite 0.65, mood 0.65), weight 1, as the facet \`harmony\` (#540).
`,"harmony/14-ninth-loop":`---
id: ninth_loop
source: seed
---

\`\`\`cells
&harm from &key style=(&lofi | &(map=style sync=.7 harm=.2 bite=.3 mood=.25) * .5)
&harm over=&key step=1m%4 [0,2,4,6,8] [5,7,9,11,13] [3,5,7,9,11] [4,6,8,10]
\`\`\`

A lo-fi hip hop loop of ninths: i9, VImaj9, iv9 and v7, a bar each. In A minor, Am9 Fmaj9 Dm9 Em7: the soft, jazzy colour a sampled Rhodes loop gives a beat (the fifth stays a seventh, since its ninth would be a flat ninth in the minor key).

At Lo-fi hip hop's point (sync 0.5, harm 0.75, bite 0.35, mood 0.5), weight 1, as the facet \`harmony\` (#540).

**Shared** (#540): near Trip-hop's point, a second harmony behind its i–VI.
`,"harmony/15-turnaround":`---
id: turnaround
source: seed
---

\`\`\`cells
&harm from &key style=&swingJazz
&harm over=&key step=2n%2m [0,2,4,6,8] [5,7,9,11,13] [1,3,5,7,9] [4,6,8,10,12]
\`\`\`

The jazz turnaround: I, vi, ii and V, two to the bar, each a ninth chord. In C, Cmaj9 Am9 Dm9 G9, the changes that close a chorus and lead back to its top, a swing band's harmony moving at its fastest.

At Swing jazz's point (sync 0.35, harm 1, bite 0.3, mood 0.85), weight 1, as the facet \`harmony\` (#540).
`,"harmony/16-ii-v-i":`---
id: ii_v_i
source: seed
---

\`\`\`cells
&harm from &key style=&bossaNova
&harm over=&key step=1m%4 [1,3,5,7,9] [4,6,8,10,12] [0,2,4,6,8]!2
\`\`\`

The ii–V–I in ninths, a bar each and the tonic held for two: in C, Dm9 G9 Cmaj9 Cmaj9. Bossa nova's cadence, its guitar's soft chords moving by fifths to rest.

At Bossa nova's point (sync 0.75, harm 0.85, bite 0.45, mood 0.9), weight 1, as the facet \`harmony\` (#540).
`,"harmony/17-minor-swing":`---
id: minor_swing
source: seed
---

\`\`\`cells
&harm from &key style=&electroSwing
&harm over=&key step=1m%8 [0,2,4]!2 [3,5,7]!2 [0,2,4]!2 [4,6,8,10]!2
\`\`\`

Gypsy jazz's minor swing: i and iv, two bars each, then i and the dominant seventh, as Django Reinhardt's *Minor Swing* turns (in A, Am Dm Am E7 in a harmonic minor key). Electro swing's harmony, sampled from the hot club records it loops.

At Electro swing's point (sync 0.55, harm 0.75, bite 0.6, mood 0.5), weight 1, as the facet \`harmony\` (#540).
`,"harmony/18-authentic-cadence":`---
id: authentic_cadence
source: seed
---

\`\`\`cells
&harm from &key style=&pop
&harm over=&key step=1m%4 [0,2,4] [3,5,7] [4,6,8] [0,2,4]
\`\`\`

The key's I, IV, V and I, a bar each: in C, C F G C, the authentic cadence (#947).
Every pop song's first changes, as a hymn's, a folk song's and a rock and roll song's: out from the tonic, to the subdominant, to the dominant, and home.
In a minor key it is i, iv, v and i, the dominant minor as the key's own degrees give it.

At Pop's point (sync .3, harm .4, bite .5, mood .7), weight 1, as the facet \`harmony\`: Pop's first.
`,"harmony/19-four-chord-pop":`---
id: four_chord_pop
source: seed
---

\`\`\`cells
&harm from &key style=[&pop + &(map=style mood=-.1)]
&harm over=&key step=1m%4 [0,2,4] [4,6,8] [5,7,9] [3,5,7]
\`\`\`

The key's I, V, vi and IV, a bar each: in C, C G Am F, the four chords of a thousand pop songs (#947).
The axis progression begun on its major chord: \`axis_progression\` is the same four from its vi.

Beside Pop's point, 0.1 lower in mood (the vi's bittersweet turn), weight 1, as the facet \`harmony\`: Pop's second, after the authentic cadence, and no tie at Pop.
`,"harmony/20-pachelbel-canon":`---
id: pachelbel_canon
source: seed
---

\`\`\`cells
&harm from &key style=[&baroque + &(map=style mood=-.1)] * .4
&harm over=&key step=1m%8 [0,2,4] [4,6,8] [5,7,9] [2,4,6] [3,5,7] [0,2,4] [3,5,7] [4,6,8]
\`\`\`

Pachelbel's canon: I V vi iii IV I IV V, a bar each, in C, C G Am Em F C F G, the ground bass under the canon and under a long line of songs since.
Its roots fall a fourth and rise a second by turns, where the fifths sequence falls a fifth each bar.

Beside Baroque's point, 0.1 lower in mood (sync 0.15, harm 0.8, bite 0.5, mood 0.75), weight 0.4, as the facet \`harmony\` (#947): at Baroque itself it would tie the fifths sequence at distance 0, and Jambot's composer would offer it there.
`,"harmony/21-bebop-ii-v-i":`---
id: bebop_ii_v_i
source: seed
---

\`\`\`cells
&harm from &key style=[&swingJazz + &(map=style sync=.1 bite=.1)] * .4
&harm over=&key step=1m%4 [1,3,5,7] [4,6,8,10] [0,2,4,6]!2
\`\`\`

The ii–V–I in sevenths, a bar each and the tonic held for two: in C, Dm7 G7 Cmaj7 Cmaj7, bebop's cadence, the changes a soloist runs through at speed.
Where \`ii_v_i\` is Bossa nova's in soft ninths, this one is the plain sevenths a horn spells.

Beside Swing jazz's point, 0.1 higher in sync and in bite (bebop's push), weight 0.4, as the facet \`harmony\` (#947): at Swing jazz itself it would tie the turnaround at distance 0.
`,"harmony/22-quick-change":`---
id: quick_change
source: seed
---

\`\`\`cells
&harm from &key style=[&bluesShuffle + &(map=style harm=.05)] * .4
&harm over=&key step=1m%12 [0,2,4,6] [3,5,7,9] [0,2,4,6]!2 [3,5,7,9]!2 [0,2,4,6]!2 [4,6,8,10] [3,5,7,9] [0,2,4,6] [4,6,8,10]
\`\`\`

The quick-change blues: the 12-bar blues ([twelve_bar](10-twelve-bar.md)) with the IV in its second bar, I IV I I · IV IV I I · V IV I V, a bar each, every chord with its seventh, as Chicago and jazz blues turn it (*Sweet Home Chicago*, *Billie's Bounce*). It is the blues' other chorus, so a head beside twelve_bar's solos has a contrast of its own kind.

At Blues shuffle's point a little higher on harmony (sync 0.65, harm 0.6, bite 0.45, mood 0.65), weight 0.4, as the facet \`harmony\`: near enough twelve_bar to be on offer with it at Blues shuffle, and not tied with it.
`,"instruments/01-gm-kit":`---
id: gm_kit
source: seed
---

\`\`\`cells
* from style=(&swingJazz | &bossaNova | &funk | &bluesShuffle | &march | &waltz | &salsa | &kinderlied | &seaShanty | &lofi)
&acousticbassdrum note=35 s=sine loop=G1 pitch=0..24 * &(map=adsr 0 .05 0 0) env=&(map=adsr 0 .4 0 .05)
&bd note=36 s=sine loop=A1 pitch=0..30 * &(map=adsr 0 .04 0 0) env=&(map=adsr 0 .3 0 .05)
&rim note=37 s=sine loop=E5 env=&(map=adsr 0 .03 0 .02)
&sd note=38 s=white hpf=1500 env=&(map=adsr 0 .12 0 .05)
&cp note=39 s=white hpf=1000 env=&(map=adsr 0 .08 0 .05)
&electricsnare note=40 s=white hpf=2500 env=&(map=adsr 0 .09 0 .04)
&lt note=41 s=sine loop=G2 pitch=0..12 * &(map=adsr 0 .05 0 0) env=&(map=adsr 0 .25 0 .05)
&hh note=42 s=white hpf=8000 env=&(map=adsr 0 .04 0 .02)
&highfloortom note=43 s=sine loop=A2 pitch=0..12 * &(map=adsr 0 .05 0 0) env=&(map=adsr 0 .23 0 .05)
&ph note=44 s=white hpf=9000 env=&(map=adsr 0 .03 0 .01)
&mt note=45 s=sine loop=C3 pitch=0..12 * &(map=adsr 0 .05 0 0) env=&(map=adsr 0 .2 0 .05)
&oh note=46 s=white hpf=7000 env=&(map=adsr 0 .25 0 .1)
&lowmidtom note=47 s=sine loop=D3 pitch=0..12 * &(map=adsr 0 .05 0 0) env=&(map=adsr 0 .18 0 .05)
&ht note=48 s=sine loop=F3 pitch=0..12 * &(map=adsr 0 .05 0 0) env=&(map=adsr 0 .15 0 .05)
&cr note=49 s=white hpf=5000 env=&(map=adsr 0 .8 0 .3)
&hightom note=50 s=sine loop=A3 pitch=0..12 * &(map=adsr 0 .05 0 0) env=&(map=adsr 0 .13 0 .05)
&rd note=51 s=white hpf=9000 env=&(map=adsr 0 .4 0 .2)
&chinesecymbal note=52 s=white hpf=3000 distort=.3 env=&(map=adsr 0 .6 0 .2)
&ridebell note=53 s=tri loop=E6 env=&(map=adsr 0 .5 0 .2)
&tb note=54 s=white hpf=6000 env=&(map=adsr 0 .15 0 .05)
&splashcymbal note=55 s=white hpf=6000 env=&(map=adsr 0 .35 0 .1)
&cb note=56 s=square loop=G5 lpf=2500 env=&(map=adsr 0 .1 0 .03)
&crashcymbaltwo note=57 s=white hpf=4000 env=&(map=adsr 0 .9 0 .3)
&vibraslap note=58 s=white hpf=2000 crush=6 env=&(map=adsr 0 .6 0 .2)
&ridecymbaltwo note=59 s=white hpf=8000 env=&(map=adsr 0 .5 0 .2)
&hibongo note=60 s=sine loop=E4 pitch=0..7 * &(map=adsr 0 .02 0 0) env=&(map=adsr 0 .1 0 .03)
&lowbongo note=61 s=sine loop=A3 pitch=0..7 * &(map=adsr 0 .02 0 0) env=&(map=adsr 0 .12 0 .03)
&mutehiconga note=62 s=sine loop=C4 env=&(map=adsr 0 .05 0 .02)
&openhiconga note=63 s=sine loop=C4 pitch=0..5 * &(map=adsr 0 .03 0 0) env=&(map=adsr 0 .2 0 .05)
&lowconga note=64 s=sine loop=G3 pitch=0..5 * &(map=adsr 0 .03 0 0) env=&(map=adsr 0 .25 0 .05)
&hightimbale note=65 s=tri loop=D5 env=&(map=adsr 0 .15 0 .05)
&lowtimbale note=66 s=tri loop=A4 env=&(map=adsr 0 .18 0 .05)
&highagogo note=67 s=tri loop=A5 env=&(map=adsr 0 .2 0 .05)
&lowagogo note=68 s=tri loop=E5 env=&(map=adsr 0 .2 0 .05)
&cabasa note=69 s=white hpf=5000 env=&(map=adsr 0 .06 0 .03)
&sh note=70 s=white hpf=4000 env=&(map=adsr 0 .04 0 .03)
&shortwhistle note=71 s=sine loop=B6 env=&(map=adsr .01 .08 0 .03)
&longwhistle note=72 s=sine loop=B6 env=&(map=adsr .01 .1 .8 .1)
&shortguiro note=73 s=white hpf=2500 lpf=5000 crush=4 env=&(map=adsr 0 .08 0 .02)
&longguiro note=74 s=white hpf=2500 lpf=5000 crush=4 env=&(map=adsr 0 .3 0 .05)
&claves note=75 s=sine loop=D7 env=&(map=adsr 0 .06 0 .03)
&hiwoodblock note=76 s=sine loop=G5 env=&(map=adsr 0 .04 0 .02)
&lowwoodblock note=77 s=sine loop=C5 env=&(map=adsr 0 .05 0 .02)
&mutecuica note=78 s=sine loop=A4 pitch=0..7 * &(map=adsr 0 .08 0 0) env=&(map=adsr 0 .1 0 .03)
&opencuica note=79 s=sine loop=A4 pitch=0..12 * &(map=adsr .05 .2 0 0) env=&(map=adsr 0 .3 0 .05)
&mutetriangle note=80 s=sine loop=A6 env=&(map=adsr 0 .08 0 .03)
&opentriangle note=81 s=sine loop=A6 env=&(map=adsr 0 1.2 0 .4)
\`\`\`

General MIDI's drum kit (decision 054, #225): a voice for each of its 47 percussion notes, 35 to 81, in General MIDI's order, each under its kit name (\`GM_KIT\` in \`src/engine/midi.ts\`), and each writing its note, \`note=36\` (decision 075: a name gives none), so MIDI out sends each on its own note, and a member taken under another name (\`&kick=bd from gm_kit\`, once #560's rung 3 lands) sends it still.
The names are Strudel's short names where Strudel has one (\`&bd\`, \`&sd\`, \`&hh\`, \`&oh\`, \`&cp\`, \`&rim\`, \`&lt\`, \`&mt\`, \`&ht\`, \`&cr\`, \`&rd\`, \`&cb\`, \`&tb\`, \`&sh\`), else General MIDI's, spelled as one word (\`&lowmidtom\`, \`&crashcymbaltwo\`); General MIDI's names for the first are aliases (\`kick\`, \`cowbell\`), which name the same note.

It defines voices and uses nothing, so it fills the holes a groove leaves (\`&bd &sd &hh\`), fits any workbench, and sounds only what a piece plays through it. Each sound is a first pass in cells' own parameters: a sine dropping in pitch for the drums and toms, filtered noise for the snares, hats and cymbals, a tuned sine or triangle for the hand percussion.
A piece takes the voices it needs by name, so a groove need not bring in 47: \`use &bd, &sd, &hh from gm_kit\`. The drummer takes 13 so (\`drums_performer\`); a kit of its own, the core kit, did that before \`use\` could name what it takes, and is retired (#196).

A kit is style-neutral in what it holds; where it is found is the styles that play an acoustic kit (below), at weight 1.

**Where it is found** (#540): on the points of the styles a drummer plays an acoustic kit in, which General MIDI's kit is: Swing jazz, Bossa nova, Funk, Blues shuffle, March, Waltz, Salsa, Kinderlied, Sea shanty and Lo-fi hip hop (its sampled breaks). It stood at the centre for "any style".
`,"instruments/03-bass":"---\nid: bass\nsource: seed\n---\n\n```cells\n&bassV from (&style) style=(&synthPop * .25 | &deepHouse * .25 | &lofi * .25 | &bossaNova * .25 | &techno * .25 | &funk * .25 | &pop * .25)\n&bassV s=saw loop=C2 lpf=450..900 * &style[bite] lpq=4 env=&(map=adsr .005 .2 .7 .05)\n&style map=style sync=.5 harm=.5 bite=.5 mood=.5\n```\n\nThe voice the bass lines play through (decision 054, rung 7's first; #244): `&bassV`, whose `loop=C2` sets the register, so the lines' MIDI notes on Jambot's bass channel are the notes they were when each line carried its own `&bassV loop=C2`.\nIts sound is Jambot's bass (`timbreOf`, yggi/jambot `packages/engine/src/sound.ts` @ 227aa74, and the synth that plays it, `apps/web/src/audio/voices.ts`): a saw through a resonant low-pass (`lpq=4`) that opens with the section's bite, from 450 Hz where it is paddy to 900 Hz where it is stabby (`lpf=450..900 * &style[bite]`), struck with a short attack and held (#391).\nIt reads the section's style, `&style`, the composer's, and declares it (decision 075, #560): its signature, `&bassV from (&style)`, makes it an optional parameter, its default the centre of style space, 675 Hz, so the bass heard alone plays there. A performer passes its own (`&bassV from bass(style=&style)`).\nIt sounds within the renderer's first stage (decision 062, R1): a wave, a filter and an envelope. A sound changes no note it sends: MIDI out sends the notes it sent with no sound, and a MIDI card alone says the sound isn't sent (decision 064).\nIt defines the one voice the five bass lines read and reads nothing it doesn't declare, so it fills their hole on any workbench; the lines no longer carry a voice of their own.\n\nAssociated as the facet `instrument` at a quarter of the kit's weight; the composer asks for the bass by its id.\n\n**Where it is found** (#540): on the points of Synth-pop, Deep house, Lo-fi hip hop and Bossa nova, where the centre point it had found it first, and of Techno and Funk, a synth bass's styles, and of Pop, the default band's genre (#947); weight 0.25. It read `&style[bite]`, so it plays each style's bite. It stood at the centre, `.5 .5 .5 .5`, for \"any style\", and was found nearest Synth-pop and farthest from Techno for no musical reason.\n","instruments/04-keys":"---\nid: keys\nsource: seed\n---\n\n```cells\n&keysV from (&style) style=(&synthPop * .25 | &deepHouse * .25 | &lofi * .25 | &bossaNova * .25 | &swingJazz * .25 | &funk * .25 | &pop * .25)\n&keysV s=tri loop=C3 env=&(map=adsr attack=.3..0.01 * &style[bite] decay=0 sustain=1 release=.7..0.12 * &style[bite])\n&style map=style sync=.5 harm=.5 bite=.5 mood=.5\n```\n\nThe voice Jambot's comp plays its stabs through, and any keyboard part: `&keysV`, whose `loop=C3` sets the register, where Jambot's section text sounds its comp (`PIN_VOICES.comp`, yggi/jambot `packages/score/src/section-text.ts` @ 24a528b), so a stab played on it sends the MIDI notes it sends today, with no move on its gate.\nIts sound is Jambot's chords (`timbreOf`, yggi/jambot `packages/engine/src/sound.ts` @ 227aa74): a triangle whose attack shortens from .3 s where the style is paddy to .01 s where it is stabby and its release from .7 s to .12 s, its envelope's slots read from the section's style at each note's start (`attack=.3..0.01 * &style[bite]`, decision 066; #391, #411). Where no line writes the style, the centre's: .155 s and .41 s.\nIt sounds within the renderer's first stage (decision 062, R1), and changes no note MIDI out sends.\nIts register is its own (decision 058): a performer that plays it higher or lower says so on its gate (`play=&part^$12`).\n\nIt declares the style it reads, as `bass` does: `(&style)`, its default the centre (decision 075, #560).\n\nAssociated as `bass` is, as the facet `instrument` at a quarter of the kit's weight; a performer asks for it by its id.\n\n**Where it is found** (#540): on the points of Synth-pop, Deep house, Lo-fi hip hop and Bossa nova, where the centre point it had found it first, and of Swing jazz and Funk, where keys comp, and of Pop, the default band's genre (#947); weight 0.25.\n","instruments/05-pad":"---\nid: pad\nsource: seed\n---\n\n```cells\n&padV from (&style) style=(&synthPop * .25 | &deepHouse * .25 | &lofi * .25 | &bossaNova * .25 | &techno * .25 | &ambient * .25 | &pop * .25)\n&padV s=tri loop=C3 env=&(map=adsr attack=.3..0.01 * &style[bite] decay=0 sustain=1 release=.7..0.12 * &style[bite])\n&style map=style sync=.5 harm=.5 bite=.5 mood=.5\n```\n\nThe voice Jambot's pad plays through: `&padV`, whose `loop=C3` sets the register, where Jambot's section text sounds its comp, pad and stab alike (`PIN_VOICES.comp`, yggi/jambot `packages/score/src/section-text.ts` @ 24a528b), so a pad played on it sends the MIDI notes it sends today, with no move on its gate. It is a voice of its own beside `keys`, though the two sit at one register, so a sound given to one (a pad's slow attack) isn't the other's.\nIts sound is the one Jambot gives its pad and its stab alike (`timbreOf`, yggi/jambot `packages/engine/src/sound.ts` @ 227aa74): a triangle that swells in over .3 s where the style is paddy and .01 s where it is stabby and dies over .7 s to .12 s, as `keys` does, its envelope's slots read from the section's style at each note's start (decision 066; #391, #411); the centre's .155 s and .41 s where no line writes the style. A band that wants its pad slower than its stabs gives it its own envelope.\nIt sounds within the renderer's first stage (decision 062, R1), and changes no note MIDI out sends.\nIts register is its own (decision 058): a performer that plays it higher or lower says so on its gate (`play=&part^$12`).\n\nIt declares the style it reads, as `bass` does: `(&style)`, its default the centre (decision 075, #560).\n\nAssociated as `bass` is, as the facet `instrument` at a quarter of the kit's weight; a performer asks for it by its id.\n\n**Where it is found** (#540): on the points of Synth-pop, Deep house, Lo-fi hip hop and Bossa nova, where the centre point it had found it first, and of Techno and Ambient, a pad's styles, and of Pop, the default band's genre (#947); weight 0.25.\n","instruments/06-lead":"---\nid: lead\nsource: seed\n---\n\n```cells\n&leadV from (&style) style=(&synthPop * .25 | &deepHouse * .25 | &lofi * .25 | &bossaNova * .25 | &techno * .25 | &ambient * .25 | &funk * .25 | &pop * .25)\n&leadV s=tri..square * &style[bite] loop=C4 lpf=1400..3600 * &style[bite] env=&(map=adsr attack=.04..0.006 * &style[bite] decay=0 sustain=1 release=.08)\n&style map=style sync=.5 harm=.5 bite=.5 mood=.5\n```\n\nThe voice Jambot's lead plays through: `&leadV`, whose `loop=C4` sets the register, where Jambot's section text sounds its lead (`PIN_VOICES.lead`, E35's C4: yggi/jambot `packages/score/src/section-text.ts` @ 24a528b), so a lead played on it sends the MIDI notes it sends today, with no move on its gate.\nIts sound is Jambot's lead (`timbreOf`, yggi/jambot `packages/engine/src/sound.ts` @ 227aa74): a soft triangle where the style is paddy blending to a bright square where it is stabby (`s=tri..square * &style[bite]`, decision 066), through a low-pass that opens with the section's bite (energy until decision 076; a reading of intensity may take it, #571), from 1400 Hz to 3600 Hz (`lpf=1400..3600 * &style[bite]`), its attack sharpening from 40 ms to 6 ms as bite rises (#391, #411). Jambot weights its triangle 1.8 against the square; the blend holds each wave at its own peak.\nIt reads the section's style, `&style`, the composer's, and declares it (decision 075, #560): `&leadV from (&style)`, its default the centre of style space (a blend halfway, 2500 Hz, 23 ms). A performer passes its own (`&leadV from lead(style=&style)`).\nIt sounds within the renderer's first stage (decision 062, R1), and changes no note MIDI out sends.\nIts register is its own (decision 058): a performer that plays it higher or lower says so on its gate (`play=&part^$12`).\n\nAssociated as `bass` is, as the facet `instrument` at a quarter of the kit's weight; a performer asks for it by its id.\n\n**Where it is found** (#540): on the points of Synth-pop, Deep house, Lo-fi hip hop and Bossa nova, where the centre point it had found it first, and of Techno, Ambient and Funk, a synth lead's styles, and of Pop, the default band's genre (#947); weight 0.25.\n","instruments/07-upright-bass":"---\nid: upright_bass\nsource: seed\nlifted: yggi/cells examples/electroswing.md @ 6d1bfa7\n---\n\n```cells\n&bassV from style=(&electroSwing * .125 | &swingJazz * .125 | &bluesShuffle * .125 | &(map=style sync=.75 harm=.85 bite=.55 mood=.9) * .5)\n&bassV s=saw loop=C2 lpf=700 env=&(map=adsr .005 .3 .25 .08)\n```\n\nElectro swing's bass, plucked and dark: a saw closed down to 700 Hz with a short decay and a low sustain, so each note thumps and fades as a slapped string does.\nIt defines `&bassV`, the voice the bass performer plays (`&bassV from bass`), so it fills the same hole as the default `bass` and can stand in for it.\nIt is [Electro swing, in pieces](../../examples/electroswing.md)'s `&bassV` but for its register: `loop=C2`, the default instrument's, so a bass line played on it sends the MIDI notes it sends on `bass` (the example's `loop=C3` is the piece's own).\nIt sounds within the renderer's first stage (decision 062, R1): a wave, a low-pass filter and an envelope.\n\nAssociated at Electro swing's point (`ELECTRO_SWING`: sync .55, harm .75, bite .6, mood .5; yggi/jambot#517) as the facet `instrument`, at half the default instruments' weight (0.125), so a query for an instrument finds it first at that point, and the kit and the defaults first at each of the eight presets (#350).\n\n**Shared** (#540): on Swing jazz's and Blues shuffle's points, whose bass is an upright, and near Bossa nova's (0.1 off), a second choice behind its own.\n","instruments/08-brass-stab":"---\nid: brass_stab\nsource: seed\nlifted: yggi/cells examples/electroswing.md @ 6d1bfa7\n---\n\n```cells\n&keysV from style=(&electroSwing * .125 | &funk * .125 | &salsa * .125)\n&keysV s=saw loop=C3 lpf=1800 env=&(map=adsr .01 .12 .25 .1)\n```\n\nElectro swing's stabs, a short brassy chord: a saw opened to 1800 Hz, a fast attack and a quick fall to a low sustain, so the Charleston's chords bite and get out of the way.\nIt defines `&keysV`, the voice the stab performer plays (`use &keysV from keys`), so it fills the same hole as the default `keys`.\nIt is [Electro swing, in pieces](../../examples/electroswing.md)'s `&keysV` word for word, at the default's register (`loop=C3`), so a stab played on it sends the MIDI notes it sends on `keys`.\nIt sounds within the renderer's first stage (decision 062, R1).\n\nAssociated at Electro swing's point (`ELECTRO_SWING`: sync .55, harm .75, bite .6, mood .5; yggi/jambot#517) as the facet `instrument`, at half the default instruments' weight (0.125), so a query for an instrument finds it first at that point, and the kit and the defaults first at each of the eight presets (#350).\n\n**Shared** (#540): on Funk's and Salsa's points, their horn section's hits.\n","instruments/09-clarinet":"---\nid: clarinet\nsource: seed\nlifted: yggi/cells examples/electroswing.md @ 6d1bfa7\n---\n\n```cells\n&leadV from style=(&electroSwing * .125 | &(map=style sync=.35 harm=1 bite=.4 mood=.85) * .5)\n&leadV s=square loop=C4 lpf=2400 env=&(map=adsr .02 .2 .7 .15) pitch=&(ramp loop=5.5 0 .12 0 -.12 0)\n```\n\nElectro swing's lead: a square wave, the odd harmonics a clarinet's bore gives, softened by a low-pass at 2400 Hz, with a breath of attack and a vibrato of an eighth of a semitone five and a half times a second.\nIt defines `&leadV`, the voice the lead performer plays (`use &leadV from lead`), so it fills the same hole as the default `lead`.\nIt is [Electro swing, in pieces](../../examples/electroswing.md)'s `&leadV` word for word, at the default's register (`loop=C4`), so a line played on it sends the MIDI notes it sends on `lead`.\nIt sounds within the renderer's first stage (decision 062, R1): a wave, a filter, an envelope and a pitch's shape.\n\nAssociated at Electro swing's point (`ELECTRO_SWING`: sync .55, harm .75, bite .6, mood .5; yggi/jambot#517) as the facet `instrument`, at half the default instruments' weight (0.125), so a query for an instrument finds it first at that point, and the kit and the defaults first at each of the eight presets (#350).\n\n**Shared** (#540): near Swing jazz's point, a second lead behind the muted trumpet.\n","instruments/10-muted-trumpet":"---\nid: muted_trumpet\nsource: seed\nlifted: yggi/cells examples/electroswing.md @ 6d1bfa7\n---\n\n```cells\n&leadV from style=(&electroSwing * .125 | &swingJazz * .125 | &(map=style sync=.65 harm=.55 bite=.55 mood=.65) * .5)\n&leadV s=saw loop=C4 lpf=1400 lpq=6 env=&(map=adsr .03 .1 .6 .12) pitch=&(ramp loop=4.5 0 .08 0 -.08 0)\n```\n\nElectro swing's second lead, the trumpet with a mute in it: a saw through a resonant low-pass (1400 Hz, `lpq=6`), the mute's nasal peak, with a slower, narrower vibrato than the clarinet's.\nIt defines `&leadV`, the voice the lead performer plays, so it is the other instrument a lead player at this point may take; at the point the two are equally near, and a query lists the clarinet first, by id. A piece with both, as the example, gives the second player a voice of its own.\nIt is [Electro swing, in pieces](../../examples/electroswing.md)'s `&trumpetV`, named for the hole it fills, at the default lead's register (`loop=C4`), so a line played on it sends the MIDI notes it sends on `lead`.\nIt sounds within the renderer's first stage (decision 062, R1).\n\nAssociated at Electro swing's point (`ELECTRO_SWING`: sync .55, harm .75, bite .6, mood .5; yggi/jambot#517) as the facet `instrument`, at half the default instruments' weight (0.125), so a query for an instrument finds it first at that point, and the kit and the defaults first at each of the eight presets (#350).\n\n**Shared** (#540): on Swing jazz's point, its lead, and near Blues shuffle's, a second choice behind its horn.\n","instruments/11-round-bass":"---\nid: round_bass\nsource: seed\nlifted: yggi/cells examples/spooky.md @ 6d1bfa7\n---\n\n```cells\n&bassV from style=&spooky * .125\n&bassV s=tri loop=C2 lpf=500 env=&(map=adsr .01 .3 .6 .2)\n```\n\nSpooky's bass, soft and round under the creep: a triangle closed down to 500 Hz, with a held sustain and a slow release, so the root and the semitone above it blur into each other.\nIt defines `&bassV`, the voice the bass performer plays (`use &bassV from bass`), so it fills the same hole as the default `bass`.\nIt is [Spooky, in pieces](../../examples/spooky.md)'s `&bassV` but for its register: `loop=C2`, the default instrument's, so a bass line played on it sends the MIDI notes it sends on `bass` (the example's `loop=C3` is the piece's own).\nIt sounds within the renderer's first stage (decision 062, R1).\n\nAssociated at Spooky's point (`SPOOKY`: sync .2, harm .9, bite .3, mood .3; yggi/jambot#517) as the facet `instrument`, at half the default instruments' weight (0.125), so a query for an instrument finds it first at that point, and the kit and the defaults first at each of the eight presets (#350).\n","instruments/12-organ":"---\nid: organ\nsource: seed\nlifted: yggi/cells examples/spooky.md @ 6d1bfa7\n---\n\n```cells\n&padV from style=(&spooky * .125 | &bluesShuffle * .125)\n&padV s=square loop=C3 lpf=1100 env=&(map=adsr .25 .2 .8 .6)\n```\n\nSpooky's pad, a church organ in an empty nave: a square, the reedy stop, filtered to 1100 Hz, swelling in over a quarter of a second and hanging on after the chord is let go.\nIt defines `&padV`, the voice the pad performer plays (`use &padV from pad`), so it fills the same hole as the default `pad`.\nIt is [Spooky, in pieces](../../examples/spooky.md)'s `&padV` word for word, at the default's register (`loop=C3`), so a chord played on it sends the MIDI notes it sends on `pad`.\nIt sounds within the renderer's first stage (decision 062, R1).\n\nAssociated at Spooky's point (`SPOOKY`: sync .2, harm .9, bite .3, mood .3; yggi/jambot#517) as the facet `instrument`, at half the default instruments' weight (0.125), so a query for an instrument finds it first at that point, and the kit and the defaults first at each of the eight presets (#350).\n\n**Shared** (#540): on Blues shuffle's point, its Hammond.\n","instruments/13-theremin":"---\nid: theremin\nsource: seed\nlifted: yggi/cells examples/spooky.md @ 6d1bfa7\n---\n\n```cells\n&leadV from style=&spooky * .125\n&leadV s=sine loop=C4 env=&(map=adsr .15 .2 .9 .4) pitch=&(ramp loop=5 0 .25 0 -.25 0)\n```\n\nSpooky's lead, the theremin of a hundred horror films: a pure sine, fading in and out as a hand nears and leaves the antenna, with a wide vibrato of a quarter of a semitone five times a second.\nIt defines `&leadV`, the voice the lead performer plays (`use &leadV from lead`), so it fills the same hole as the default `lead`.\nIt is [Spooky, in pieces](../../examples/spooky.md)'s `&leadV` word for word, at the default's register (`loop=C4`), so a line played on it sends the MIDI notes it sends on `lead`.\nIt sounds within the renderer's first stage (decision 062, R1).\n\nAssociated at Spooky's point (`SPOOKY`: sync .2, harm .9, bite .3, mood .3; yggi/jambot#517) as the facet `instrument`, at half the default instruments' weight (0.125), so a query for an instrument finds it first at that point, and the kit and the defaults first at each of the eight presets (#350).\n","instruments/14-celesta":"---\nid: celesta\nsource: seed\nlifted: yggi/cells examples/spooky.md @ 6d1bfa7\n---\n\n```cells\n&keysV from style=(&spooky * .125 | &baroque * .125)\n&keysV s=sine loop=C3 env=&(map=adsr .002 .7 0 .5)\n```\n\nSpooky's bell, a celesta's struck tone: a sine that starts at once and dies away over most of a second with nothing held, the music box in the attic.\nIt defines `&keysV`, the voice the stab performer plays (`use &keysV from keys`), so it fills the same hole as the default `keys`.\nIt is [Spooky, in pieces](../../examples/spooky.md)'s `&keysV` but for its register: `loop=C3`, the default instrument's, so a stab played on it sends the MIDI notes it sends on `keys`. The example plays it at `loop=C5`, where a celesta sits; a player who wants it there says so on its gate (`play=&stabline^$24`, decision 058).\nIt sounds within the renderer's first stage (decision 062, R1).\n\nAssociated at Spooky's point (`SPOOKY`: sync .2, harm .9, bite .3, mood .3; yggi/jambot#517) as the facet `instrument`, at half the default instruments' weight (0.125), so a query for an instrument finds it first at that point, and the kit and the defaults first at each of the eight presets (#350).\n\n**Shared** (#540): on Baroque's point, where it stands in for the harpsichord.\n","instruments/15-haunted-pad":"---\nid: haunted_pad\nsource: seed\n---\n\n```cells\n&padV from style=[&spooky + &(map=style bite=-.05)] * .125\n&padV s=tri loop=C3 env=&(map=adsr 1.5 .5 .8 2) pitch=&(ramp loop=3 0 .1 0 -.1 0)\n```\n\nSpooky's pad: a soft triangle that swells in over a second and a half and fades over two, wavering a tenth of a semitone three times a second, so a held chord rises out of the silence and sinks back into it, the sound a ghost house opens with.\nIt defines `&padV`, the voice the pad performer plays, so it fills the same hole as the default `pad`, at the default's register (`loop=C3`), and sends the MIDI notes it sends.\nAssociated 0.05 below Spooky’s point in bite (its energy offset, #572) (Spooky: sync .2, harm .9, bite .3, mood .3; yggi/jambot#517) as the facet `instrument`, at half the default instruments' weight (0.125), as `theremin` and `celesta` are: at Spooky's point itself it would tie with `organ`, which defines `&padV` there too, and take its place by id, so the organ plays at Spooky and this pad as the style grows quieter.\n","instruments/16-ensemble-kit":`---
id: ensemble_kit
source: seed
---

\`\`\`cells
&kick, &snare, &hat from (&tone, &snap)
&kick note=36 gain=.8 s=sine loop=A1 pitch=0..24 * &(map=adsr 0 .05 0 0) env=&(map=adsr 0 .3 0 .05)
&snare seed=0 note=38 gain=.4 s=white bpf=400..6000 * &snap bpq=1.5 lpf=1000..16000 * &tone env=&(map=adsr 0 .14 0 .05)
&hat seed=1 note=42 gain=.25 s=white hpf=6000 lpf=1000..16000 * &tone env=&(map=adsr 0 .04 0 .02)
&tone .5
&snap .5
\`\`\`

The ensemble's kit (decision 123 item 5, #1086): a kick, a snare and a hat, the drums of the conformance case. Its panel is two knobs: \`&tone\` opens a low-pass over the snare and the hat together, from 1 kHz to 16 kHz (dark to bright), \`&snap\` moves the snare's band from a thud at 400 Hz to a crack at 6 kHz. Both multiply a filter, so both are live (decision 123 item 3).
A piece takes the three by name (\`&kick, &snare, &hat from ensemble_kit\`) and plays them as voices in its drum part, as gm_kit's are.

An instrument with no point (decision 090): what an ensemble plays on is no style's, so no query finds it; a piece takes it by its name.
`,"instruments/16-sine-bass":`---
id: sine_bass
source: seed
lifted: yggi/cells examples/kinderlied.md @ a8de625f
---

\`\`\`cells
&bassV from style=(&kinderlied * .125 | &ambient * .125)
&bassV s=sine loop=C2 env=&(map=adsr .005 .4 .4 .1)
\`\`\`

The round, soft bass of [Kinderlieder, in pieces](../../examples/kinderlied.md): a sine struck at once, falling to under half in four tenths of a second, as a toy piano's left hand, at the default bass's register (\`loop=C2\`; the example plays it an octave up), so it sends the MIDI notes \`bass\` sends.
It defines \`&bassV\`, the voice the bass performer plays, so it fills the same hole as the default \`bass\`.

Associated at Kinderlied's point (sync .1, harm .12, bite .5, mood .95) as the facet \`instrument\`, at half the default instruments' weight (0.125), as Spooky's and Electro swing's own are (#350), so a query for an instrument finds it first there (#572).

**Shared** (#540): on Ambient's point, its soft low end.
`,"instruments/17-ensemble-bass":`---
id: ensemble_bass
source: seed
---

\`\`\`cells
&bass from (&cutoff, &res)
&bass s=saw loop=C2 range=E1..G3 lpf=60..3000 * &cutoff lpq=1..12 * &res env=&(map=adsr .005 .2 .7 .05)
&cutoff .4
&res .3
\`\`\`

The ensemble's bass (decision 123 item 5, #1086): a saw through a resonant low-pass, its reference C2 and its range E1 to G3. Its panel is two knobs, \`&cutoff\` (60 Hz to 3 kHz) and \`&res\` (a Q of 1 to 12), both live.
A piece plays an absolute part on it by the copy's \`loop=\` (\`&bass loop=D2 from ensemble_bass\`).

An instrument with no point (decision 090): no query finds it; a piece takes it by its name.
`,"instruments/17-recorder":`---
id: recorder
source: seed
lifted: yggi/cells examples/kinderlied.md @ a8de625f
---

\`\`\`cells
&leadV from style=(&kinderlied * .125 | &(map=style sync=.15 harm=.8 bite=.6 mood=.85) * .5)
&leadV s=tri loop=C4 env=&(map=adsr .005 .3 .3 .2)
\`\`\`

The lead of [Kinderlieder, in pieces](../../examples/kinderlied.md): a triangle, plain and breathy, a child's recorder, at the default lead's register (\`loop=C4\`; the example plays it an octave up), so it sends the MIDI notes \`lead\` sends.
It defines \`&leadV\`, the voice the lead performer plays, so it fills the same hole as the default \`lead\`.

Associated at Kinderlied's point (sync .1, harm .12, bite .5, mood .95) as the facet \`instrument\`, at half the default instruments' weight (0.125) (#350, #572).

**Shared** (#540): near Baroque's point, a second lead behind the moog.
`,"instruments/18-ensemble-keys":`---
id: ensemble_keys
source: seed
---

\`\`\`cells
&keys from (&bright, &bite)
&keys range=C3..C6 [&keysBody * .5, &keysShine * .2]
&keysBody s=tri loop=C4 lpf=300..6000 * &bright lpq=1..10 * &bite room=.3 env=&(map=adsr .01 .4 .5 .3)
&keysShine s=saw loop=C5 lpf=300..6000 * &bright lpq=1..10 * &bite room=.3 env=&(map=adsr .01 .25 .3 .3)
&bright .5
&bite .2
\`\`\`

The ensemble's keys (decision 123 item 5, #1086): an instrument of two voices (item 4, #1085), a triangle body and a saw an octave up for shine, mixed on its head. Its reference is its first voice's, C4, and the copy's \`loop=\` moves both by the same interval, so the octave between them stays. Its range is C3 to C6. Its panel is two knobs, \`&bright\` (both voices' low-pass, 300 Hz to 6 kHz) and \`&bite\` (the low-pass's resonance, a bark at the cutoff), both live.

An instrument with no point (decision 090): no query finds it; a piece takes it by its name.
`,"instruments/18-tb303":`---
id: tb303
source: seed
lifted: yggi/cells examples/acid.md @ 014c4c73
---

\`\`\`cells
&bassV from style=(&acid * .0625 | &(map=style sync=.12 harm=0 bite=.9 mood=.4) * .5)
&bassV s=saw loop=C2 lpf=110..3800 * &(map=adsr .003 .18 .1 .06) lpq=12 env=&(map=adsr .005 .15 .5 .05)
\`\`\`

The 303 of [Acid-Cell](../../examples/acid.md): a saw through a resonant low-pass (\`lpq=12\`) that opens on every note, 3 ms up and 180 ms down (its filter envelope, written in place).
It defines \`&bassV\`, the voice the bass performer plays, so the acid line is played on it as any bass line is.
The example's knobs, which turn the cutoff and the resonance over 16 and 32 bars so the squeal comes and goes, and its accents are its own, a piece's hands on the instrument: an instrument is one voice that sounds alone.

Associated at Acid's point (sync .45, harm .05, bite .85, mood .35) as the facet \`instrument\`, at a quarter of the default instruments' weight (0.0625), so it stays Acid's and Techno, 0.185 away, keeps the default bass (#350, #572).

**Shared** (#540): near Techno's point, a second bass behind the default saw.
`,"instruments/19-ensemble-lead":`---
id: ensemble_lead
source: seed
---

\`\`\`cells
&lead from (&cutoff, &echo)
&lead s=square loop=C5 range=C4..C7 lpf=400..8000 * &cutoff delay=0..1 * &echo delaytime=.25 delayfeedback=.35 env=&(map=adsr .02 .2 .7 .2)
&cutoff .5
&echo .3
\`\`\`

The ensemble's lead (decision 123 item 5, #1086): a square through a low-pass, its reference C5 and its range C4 to C7. Its panel is two knobs, \`&cutoff\` (400 Hz to 8 kHz) and \`&echo\` (a quarter-second echo's send), both live.

An instrument with no point (decision 090): no query finds it; a piece takes it by its name.
`,"instruments/19-rave-lead":`---
id: rave_lead
source: seed
lifted: yggi/cells examples/hypercell.md @ 014c4c73
---

\`\`\`cells
&leadV from style=&happyHardcore * .125
&leadV s=saw loop=C4 lpf=5200 room=.3 env=&(map=adsr .01 .2 .7 .2)
\`\`\`

The hook's saw of [Hypercell](../../examples/hypercell.md): a bright saw, its filter open, a short room on it. The example plays the hook on two, one detuned a few cents against the other; one is what a voice is.
It defines \`&leadV\`, the voice the lead performer plays.

Associated at Happy hardcore's point (sync .25, harm .45, bite .8, mood .9) as the facet \`instrument\`, at half the default instruments' weight (0.125) (#350, #572).
`,"instruments/20-square-bass":`---
id: square_bass
source: seed
lifted: yggi/cells examples/zell.md @ 014c4c73
---

\`\`\`cells
&bassV from style=(&elektro * .125 | &chiptune * .125)
&bassV s=square loop=C2 lpf=600 env=&(map=adsr .005 .15 .5 .05)
\`\`\`

The bass of [Zelluläre Aktivität](../../examples/zell.md): a square through a closed low-pass, struck and held at half, the machine bass of German electronic music of the late 1970s.
It defines \`&bassV\`, the voice the bass performer plays, at the default bass's register (\`loop=C2\`; the example's sits a third lower, on A1).

Associated at Elektro's point (sync .15, harm .5, bite .85, mood .45) as the facet \`instrument\`, at half the default instruments' weight (0.125) (#350, #572).

**Shared** (#540): on Chiptune's point, a sound chip's square bass.
`,"instruments/21-prepared-piano":`---
id: prepared_piano
source: seed
lifted: yggi/cells examples/ghosts.md @ a8de625f
---

\`\`\`cells
&leadV from style=&darkAmbient * .125
&leadV s=tri loop=C4 lpf=3000 room=.45 env=&(map=adsr .002 1.6 0 1.8) pitch=&(ramp loop=.19 0 .05 0 -.05 0)
\`\`\`

The piano of [Ghost-Cells](../../examples/ghosts.md): a triangle struck at once and left to ring for two seconds and more, its pitch wavering a twentieth of a semitone either way, a prepared piano heard in a large room.
It defines \`&leadV\`, the voice the lead performer plays, at the default lead's register (\`loop=C4\`; the example plays it on D4 and panned, with an echo in time).

At Dark ambient's point (sync .35, harm .15, bite .4, mood .1) as the facet \`instrument\`, at half the default instruments' weight (0.125) (#350, #572).
`,"instruments/22-drone-pad":`---
id: drone_pad
source: seed
lifted: yggi/cells examples/ghosts.md @ a8de625f
---

\`\`\`cells
&padV from style=(&darkAmbient * .125 | &(map=style sync=.05 harm=.3 bite=.1 mood=.9) * .5)
&padV s=saw loop=C3 distort=.8 lpf=120..600 * &(ramp loop=.0435 .15 .7 .3 .15) lpq=3 env=&(map=adsr 4 2 .9 6)
\`\`\`

The drone of [Ghost-Cells](../../examples/ghosts.md): a saw distorted hard, its low-pass breathing between 120 and 600 Hz over 23 seconds, swelling in over four seconds and fading over six.
It defines \`&padV\`, the voice the pad performer plays, at the default pad's register (\`loop=C3\`; the example's drone sits two octaves lower, on D1).

At Dark ambient's point (sync .35, harm .15, bite .4, mood .1) as the facet \`instrument\`, at half the default instruments' weight (0.125) (#350, #572).

**Shared** (#540): near Ambient's point, a second pad behind the default.
`,"instruments/23-moog":`---
id: moog
source: seed
lifted: yggi/cells examples/prelude.md @ a8de625f
---

\`\`\`cells
&leadV from style=&baroque * .125
&leadV s=saw loop=C4 lpf=1600 lpq=7 env=&(map=adsr .002 .3 .4 .25)
\`\`\`

The synthesizer of [Bach, Prelude in C: for Wendy](../../examples/prelude.md): a sawtooth through a resonant low-pass (\`lpq=7\`), struck and half held, the sound of Bach played on an old modular synthesizer. The example doubles it with a square an octave down; one is what a voice is.
It defines \`&leadV\`, the voice the lead performer plays, at the default lead's register.

At Baroque's point (sync 0.15, harm 0.8, bite 0.5, mood 0.85) as the facet \`instrument\`, at half the default instruments' weight (0.125) (#350, #542).
`,"instruments/24-blues-horn":`---
id: blues_horn
source: seed
lifted: yggi/cells examples/jazz.md @ b3c0acea
---

\`\`\`cells
&leadV from style=&bluesShuffle * .125
&leadV s=saw loop=C4 lpf=1600 room=.3 env=&(map=adsr .02 .15 .6 .12)
\`\`\`

The horn of [Swing blues](../../examples/jazz.md): a saw softened by a low-pass, a little room on it, a brass line's attack.
It defines \`&leadV\`, the voice the lead performer plays.

At Blues shuffle's point (sync 0.65, harm 0.55, bite 0.45, mood 0.65) as the facet \`instrument\`, at half the default instruments' weight (0.125) (#350, #542).
`,"instruments/25-fiddle":`---
id: fiddle
source: seed
lifted: yggi/cells examples/sailor.md @ 014c4c73
---

\`\`\`cells
&leadV from style=(&seaShanty * .125 | &(map=style sync=0 harm=.7 bite=.4 mood=.9) * .5)
&leadV s=saw loop=C4 lpf=3000 env=&(map=adsr .01 .15 .5 .1)
\`\`\`

The fiddle of [Drunken Sailor](../../examples/sailor.md): a bright saw bowed short, at the default lead's register (\`loop=C4\`; the example plays it an octave up).
It defines \`&leadV\`, the voice the lead performer plays.

At Sea shanty's point (sync 0.1, harm 0.25, bite 0.7, mood 0.65) as the facet \`instrument\`, at half the default instruments' weight (0.125) (#350, #542).

**Shared** (#540): near Waltz's point, a second lead behind the accordion.
`,"instruments/26-pulse-lead":`---
id: pulse_lead
source: seed
lifted: yggi/cells examples/korobeiniki.md @ a8de625f
---

\`\`\`cells
&leadV from style=&chiptune * .125
&leadV s=pulse loop=C4 env=&(map=adsr .002 .05 .8 .05)
\`\`\`

The lead of [Korobeiniki, in Tetris form](../../examples/korobeiniki.md): a pulse wave, struck and held, the voice of an 8-bit console's sound chip. The example draws a pulse of a quarter's width from a braid of its own; \`s=pulse\` is the voice's.
It defines \`&leadV\`, the voice the lead performer plays.

At Chiptune's point (sync 0.3, harm 0.7, bite 1, mood 0.55) as the facet \`instrument\`, at half the default instruments' weight (0.125) (#350, #542).
`,"instruments/27-montuno-piano":`---
id: montuno_piano
source: seed
---

\`\`\`cells
&leadV from style=(&salsa * .125 | &(map=style sync=.75 harm=.85 bite=.55 mood=.9) * .5)
&leadV s=square loop=C4 lpf=2800 env=&(map=adsr .002 .3 .15 .2)
\`\`\`

A bright, struck piano for the montuno: a square wave through an open filter, quick to start and quick to fade.
It defines \`&leadV\`, the voice the lead performer plays.

At Salsa's point (sync 0.9, harm 0.5, bite 0.7, mood 0.75), weight 0.125, as the facet \`instrument\` (#542), at half the default instruments' weight (#350).

**Shared** (#540): near Bossa nova's point, a second lead behind the default.
`,"instruments/28-accordion":`---
id: accordion
source: seed
---

\`\`\`cells
&leadV from style=(&waltz * .125 | &(map=style sync=.1 harm=.25 bite=.8 mood=.65) * .5)
&leadV s=square loop=C4 lpf=2200 env=&(map=adsr .03 .1 .9 .15) pitch=&(ramp loop=6 0 .06 0 -.06 0)
\`\`\`

A musette accordion: a reedy square, held while the bellows push, with the slight beating of its detuned reeds as a shallow vibrato.
It defines \`&leadV\`, the voice the lead performer plays.

At Waltz's point (sync 0, harm 0.7, bite 0.3, mood 0.9), weight 0.125, as the facet \`instrument\` (#542), at half the default instruments' weight (#350).

**Shared** (#540): near Sea shanty's point, a second lead behind the fiddle.
`,"instruments/29-brass-band":`---
id: brass_band
source: seed
---

\`\`\`cells
&leadV from style=(&march * .125 | &(map=style sync=.9 harm=.5 bite=.8 mood=.75) * .5)
&leadV s=saw loop=C4 lpf=2000 lpq=2 env=&(map=adsr .03 .1 .8 .1)
\`\`\`

A brass band's cornet: a saw through a filter half open, its attack a breath slower than a stab's, held for the march's tune.
It defines \`&leadV\`, the voice the lead performer plays.

At March's point (sync 0, harm 0.1, bite 0.75, mood 0.7), weight 0.125, as the facet \`instrument\` (#542), at half the default instruments' weight (#350).

**Shared** (#540): near Salsa's point, a second lead behind the montuno piano.
`,"instruments/30-electric-piano":`---
id: electric_piano
source: seed
---

\`\`\`cells
&leadV from style=(&tripHop * .125 | &(map=style sync=.5 harm=.75 bite=.45 mood=.5) * .5 | &(map=style sync=.35 harm=.55 bite=.75 mood=.65) * .5)
&leadV s=sine loop=C4 room=.5 env=&(map=adsr .01 .8 .3 .6)
\`\`\`

An electric piano in a large room: a sine struck softly that rings and fades, the Rhodes of a trip-hop record.
It defines \`&leadV\`, the voice the lead performer plays.

At Trip-hop's point (sync 0.7, harm 0.2, bite 0.2, mood 0.25), weight 0.125, as the facet \`instrument\` (#542), at half the default instruments' weight (#350).

**Shared** (#540): near Lo-fi hip hop's and Deep house's points, a second lead behind the default.
`,"instruments/31-drumkit":"---\nid: drumkit\nsource: seed\n---\n\n```cells\n&bd, &sd, &hh, &cp, &sn, &tick from (&punch, &snare, &hats, &space)\n&bd note=36 gain=.8 s=sine loop=A1 pitch=0..40 * &punch * &(map=adsr 0 .05 0 0) env=&(map=adsr 0 .3 0 .05)\n&sd seed=0 note=38 gain=.35 s=white hpf=0..3000 * &snare env=&(map=adsr 0 .12 0 .05)\n&hh seed=1 note=42 gain=.2 s=white hpf=0..10000 * &hats env=&(map=adsr 0 .03 0 .02)\n&cp seed=3 note=39 gain=.35 oneshot=1 s=white hpf=1400 room=0..1 * &space env=&(map=adsr 0 .12 0 .05)\n&sn seed=2 gain=.25 s=white hpf=900 env=&(map=adsr 0 .08 0 .04)\n&tick seed=4 s=square loop=A7 hpf=5000 env=&(map=adsr 0 .03 0 .02)\n&punch .6\n&snare .4\n&hats .8\n&space .2\n```\n\nThe seed's drum engine: six voices on General MIDI's names, a sine kick with a pitch drop (`bd`), a noise snare (`sd`), a hat (`hh`), a clap in a room (`cp`), a short snare for rolls (`sn`) and a square tick high up (`tick`). Its parameters: `punch` (the kick's drop, 0 to 40 semitones, read as the piece is built), `snare` and `hats` (each one's high-pass, live), `space` (the clap's room, live). Its defaults are Zelluläre Aktivität's kit, and Hypercell's hat, clap and roll.\n\nAn engine (decision 131, #1129): its signature is its parameter set, and a patch takes it with its settings. It has no style point (decision 090): a piece or a patch takes it by its name.\n","instruments/32-synthbass":`---
id: synthbass
source: seed
---

\`\`\`cells
&bass from (&cutoff, &res)
&bass s=saw loop=C2 range=E1..G3 lpf=0..6000 * &cutoff lpq=1..21 * &res env=&(map=adsr .005 .15 .5 .05)
&cutoff .15
&res .15
\`\`\`

The seed's bass engine: an oscillator through a resonant low-pass, at C2, sounding from E1 to G3. Its parameters: \`cutoff\` (0 to 6 kHz) and \`res\` (a Q of 1 to 21), both live. Its defaults are Hypercell's bass; a patch sets its wave on the copy (\`zell_bass\` a square, \`brothers_sub\` a sine).

An engine (decision 131, #1129): its signature is its parameter set, and a patch takes it with its settings. It has no style point (decision 090): a piece or a patch takes it by its name.
`,"instruments/33-acidbass":`---
id: acidbass
source: seed
---

\`\`\`cells
&acid from (&cutoff, &res, &accent)
&acid s=saw loop=C2 range=E1..G3 lpf=120..3600 * &cutoff * &(map=adsr .003 .17 .1 .06) * &accent lpq=1..21 * &res distort=.3 env=&(map=adsr .005 .15 .5 .05)
&cutoff 1
&res .65
&accent 1
\`\`\`

The seed's acid engine: a saw whose low-pass opens on every note (an envelope from 120 Hz up to 3.6 kHz), further on the accents, with a resonance that rings and a little drive. Its parameters: \`cutoff\` (how far the filter opens, live), \`res\` (its Q, 1 to 21, live) and \`accent\` (a cell of accents a piece passes by reference: \`from acidbass(accent=&accent)\`). Its defaults are Cellular Brothers' acid line.

An engine (decision 131, #1129): its signature is its parameter set, and a patch takes it with its settings. It has no style point (decision 090): a piece or a patch takes it by its name.
`,"instruments/34-synthlead":`---
id: synthlead
source: seed
---

\`\`\`cells
&lead from (&cutoff, &echo, &space, &time)
&lead s=saw loop=C4 range=C3..C7 lpf=0..8000 * &cutoff delay=0..1 * &echo delaytime=&time delayfeedback=.3 room=0..1 * &space env=&(map=adsr .01 .2 .7 .2)
&cutoff .65
&echo .2
&space .3
&time step=160bpm 0
\`\`\`

The seed's lead engine: a saw through a low-pass, with an echo and a room, at C4, sounding from C3 to C7. Its parameters: \`cutoff\` (0 to 8 kHz), \`echo\` (the echo's send), \`space\` (the room's send), all live, and \`time\` (the echo's time, a cell that keeps time, passed by reference: \`time=&bar\`). Its defaults are Hypercell's hook.

An engine (decision 131, #1129): its signature is its parameter set, and a patch takes it with its settings. It has no style point (decision 090): a piece or a patch takes it by its name.
`,"instruments/35-synthstab":`---
id: synthstab
source: seed
---

\`\`\`cells
&stab from (&cutoff, &res, &space)
&stab s=square loop=C4 range=C3..C6 lpf=300..4000 * &cutoff lpq=1..13 * &res room=0..1 * &space env=&(map=adsr .002 .14 .1 .1)
&cutoff .5
&res 0
&space .25
\`\`\`

The seed's stab engine: a square through a low-pass, short and in a room, at C4, sounding from C3 to C6. Its parameters: \`cutoff\` (300 Hz to 4 kHz), \`res\` (a Q of 1 to 13) and \`space\` (the room), all live.

An engine (decision 131, #1129): its signature is its parameter set, and a patch takes it with its settings. It has no style point (decision 090): a piece or a patch takes it by its name.
`,"instruments/36-synthpad":`---
id: synthpad
source: seed
---

\`\`\`cells
&pad from (&cutoff, &space, &attack)
&pad s=saw loop=C4 range=C3..C6 lpf=0..8000 * &cutoff room=0..1 * &space env=&(map=adsr attack=0..4 * &attack decay=.5 sustain=.8 release=1.5)
&cutoff .2
&space .5
&attack .2
\`\`\`

The seed's pad engine: a saw that swells through a low-pass into a large room, at C4, sounding from C3 to C6. Its parameters: \`cutoff\` (0 to 8 kHz) and \`space\` (the room), live, and \`attack\` (0 to 4 s, read as the piece is built). Its defaults are Hypercell's pad.

An engine (decision 131, #1129): its signature is its parameter set, and a patch takes it with its settings. It has no style point (decision 090): a piece or a patch takes it by its name.
`,"instruments/37-synthfx":"---\nid: synthfx\nsource: seed\n---\n\n```cells\n&riser, &siren from (&tone, &res, &rise, &echo, &time)\n&riser seed=3 s=white lpf=300..9000 * &tone * &rise lpq=1..11 * &res env=&(map=adsr 1 .5 .9 .5)\n&siren s=sine loop=C5 range=C4..C7 delay=0..1 * &echo delaytime=&time delayfeedback=.35 env=&(map=adsr .3 .5 .9 .6)\n&tone 1\n&res .5\n&rise 1\n&echo .3\n&time step=160bpm 0\n```\n\nThe seed's effects engine, two voices: a noise riser whose low-pass a piece's own cell opens (`rise`, passed by reference: `from synthfx(rise=&up)`), and a sine siren with an echo. Its parameters: `tone` (the riser's top, live), `res` (its Q, live), `rise`, `echo` (the siren's echo send, live) and `time` (the echo's time, a cell that keeps time). Its defaults are Hypercell's riser.\n\nAn engine (decision 131, #1129): its signature is its parameter set, and a patch takes it with its settings. It has no style point (decision 090): a piece or a patch takes it by its name.\n","instruments/38-zell-bass":`---
id: zell_bass
source: seed
---

\`\`\`cells
&bass from (&cutoff, &res)
&bass s=square from synthbass(cutoff=&cutoff, res=&res)
&cutoff .1
&res 0
\`\`\`

Zelluläre Aktivität's bass: the bass engine as a square, its filter low at 600 Hz, no resonance. Its panel: \`cutoff\` and \`res\`.

A patch of \`synthbass\` (decision 131, #1129): the engine with its settings, its own signature its panel. It has no style point: a piece takes it by its name.
`,"instruments/39-zell-arp":`---
id: zell_arp
source: seed
---

\`\`\`cells
&stab from (&cutoff, &res, &space)
&stab env=&(map=adsr .002 .1 .2 .05) from synthstab(cutoff=&cutoff, res=&res, space=&space)
&cutoff .5
&res .25
&space 0
\`\`\`

Zelluläre Aktivität's arpeggio: the stab engine, shorter, with a ringing filter (a Q of 4) and no room. Its panel: \`cutoff\` (the piece passes its slow sweep: \`from zell_arp(cutoff=&sweep)\`), \`res\` and \`space\`.

A patch of \`synthstab\` (decision 131, #1129): the engine with its settings, its own signature its panel. It has no style point: a piece takes it by its name.
`,"instruments/40-zell-lead":"---\nid: zell_lead\nsource: seed\n---\n\n```cells\n&lead from (&cutoff, &echo, &space, &time)\n&lead env=&(map=adsr .03 .2 .7 .2) from synthlead(cutoff=&cutoff, echo=&echo, space=&space, time=&time)\n&cutoff .275\n&echo .3\n&space .2\n&time step=160bpm 0\n```\n\nZelluläre Aktivität's melody: the lead engine with a slower attack, its filter at 2.2 kHz, an echo a bar long (`time=&bar`) and a little room. Its panel: `cutoff`, `echo`, `space` and `time`.\n\nA patch of `synthlead` (decision 131, #1129): the engine with its settings, its own signature its panel. It has no style point: a piece takes it by its name.\n","instruments/41-hypercell-kit":`---
id: hypercell_kit
source: seed
---

\`\`\`cells
&bd, &sd, &hh, &cp, &sn, &tick from (&punch, &snare, &hats, &space)
&bd oneshot=1 distort=.2, &sd, &hh, &cp, &sn, &tick from drumkit(punch=&punch, snare=&snare, hats=&hats, space=&space)
&punch .75
&snare .4
&hats .8
&space .2
\`\`\`

Hypercell's kit: the drum engine with a deeper kick drop (30 semitones), its kick distorted a little and played to its end. Its panel: \`punch\`, \`snare\`, \`hats\` and \`space\`.

A patch of \`drumkit\` (decision 131, #1129): the engine with its settings, its own signature its panel. It has no style point: a piece takes it by its name.
`,"instruments/42-hypercell-stab":`---
id: hypercell_stab
source: seed
---

\`\`\`cells
&stab from (&cutoff, &res, &space)
&stab from synthstab(cutoff=&cutoff, res=&res, space=&space)
&cutoff .6757
&res 0
&space .25
\`\`\`

Hypercell's rave stab: the stab engine as it is, its filter at 2.8 kHz. Its panel: \`cutoff\`, \`res\` and \`space\`.

A patch of \`synthstab\` (decision 131, #1129): the engine with its settings, its own signature its panel. It has no style point: a piece takes it by its name.
`,"instruments/43-hypercell-hook":`---
id: hypercell_hook
source: seed
---

\`\`\`cells
&hook from (&cutoff, &echo, &space, &time)
&hook [&hookA * .5, &hookB * .5]
&hookA loop=C5 from synthlead(cutoff=&cutoff, echo=&echo, space=&space, time=&time)
&hookB loop=527.4 from synthlead(cutoff=&cutoff, echo=0, space=&space, time=&time)
&cutoff .65
&echo .2
&space .3
&time step=160bpm 0
\`\`\`

Hypercell's hook: two copies of the lead engine mixed on one head (decision 123 item 4), the second 13.6 cents above the first and with no echo: a detuned pair of saws. The copy's \`loop=\` tunes both. Its panel: \`cutoff\`, \`echo\`, \`space\` and \`time\`, each passed to both.

A patch of \`synthlead\` (decision 131, #1129): the engine with its settings, its own signature its panel. It has no style point: a piece takes it by its name.
`,"instruments/44-brothers-kit":`---
id: brothers_kit
source: seed
---

\`\`\`cells
&bd, &sd, &hh, &cp, &sn, &tick from (&punch, &snare, &hats, &space)
&bd oneshot=1 gain=1 distort=.5, &sd gain=1 distort=.6 crush=7, &hh gain=1 crush=6, &cp, &sn gain=1 hpf=1000 distort=.4 env=&(map=adsr 0 .06 0 .03), &tick from drumkit(punch=&punch, snare=&snare, hats=&hats, space=&space)
&punch .6
&snare .3
&hats .7
&space .2
\`\`\`

Cellular Brothers' kit: the drum engine distorted and crushed, the kick played to its end, the roll's snare shorter. Its panel: \`punch\`, \`snare\`, \`hats\` and \`space\`.

A patch of \`drumkit\` (decision 131, #1129): the engine with its settings, its own signature its panel. It has no style point: a piece takes it by its name.
`,"instruments/45-brothers-stab":`---
id: brothers_stab
source: seed
---

\`\`\`cells
&stab from (&cutoff, &res, &space)
&stab distort=.9 env=&(map=adsr .003 .2 .3 .1) from synthstab(cutoff=&cutoff, res=&res, space=&space)
&cutoff .6216
&res 0
&space .2
\`\`\`

Cellular Brothers' riff: the stab engine, heavily distorted, a little longer. Its panel: \`cutoff\`, \`res\` and \`space\`.

A patch of \`synthstab\` (decision 131, #1129): the engine with its settings, its own signature its panel. It has no style point: a piece takes it by its name.
`,"instruments/46-brothers-sub":`---
id: brothers_sub
source: seed
---

\`\`\`cells
&bass from (&cutoff, &res)
&bass s=sine env=&(map=adsr .005 .4 .6 .1) from synthbass(cutoff=&cutoff, res=&res)
&cutoff 1
&res 0
\`\`\`

Cellular Brothers' sub: the bass engine as a sine, its filter open, a longer decay. Its panel: \`cutoff\` and \`res\`.

A patch of \`synthbass\` (decision 131, #1129): the engine with its settings, its own signature its panel. It has no style point: a piece takes it by its name.
`,"instruments/47-brothers-fx":`---
id: brothers_fx
source: seed
---

\`\`\`cells
&riser, &siren from (&tone, &res, &rise, &echo, &time)
&riser crush=8, &siren from synthfx(tone=&tone, res=&res, rise=&rise, echo=&echo, time=&time)
&tone .885057
&res .4
&rise 1
&echo .3
&time step=160bpm 0
\`\`\`

Cellular Brothers' riser and siren: the effects engine, the riser crushed and its top at 8 kHz. Its panel: \`tone\`, \`res\`, \`rise\`, \`echo\` and \`time\`.

A patch of \`synthfx\` (decision 131, #1129): the engine with its settings, its own signature its panel. It has no style point: a piece takes it by its name.
`,"instruments/48-wales-kit":`---
id: wales_kit
source: seed
---

\`\`\`cells
&bd, &sd, &hh, &cp, &sn, &tick from (&punch, &snare, &hats, &space)
&bd oneshot=1 distort=.4, &sd distort=.3 crush=6, &hh crush=5, &cp, &sn crush=7, &tick from drumkit(punch=&punch, snare=&snare, hats=&hats, space=&space)
&punch .9
&snare .3
&hats .9
&space .15
\`\`\`

42 Wales's kit: the drum engine crushed and driven, its kick dropping 36 semitones, its hats bright. Its panel: \`punch\`, \`snare\`, \`hats\` and \`space\`.

A patch of \`drumkit\` (decision 131, #1129): the engine with its settings, its own signature its panel. It has no style point: a piece takes it by its name.
`,"instruments/49-wales-bleep":`---
id: wales_bleep
source: seed
---

\`\`\`cells
&lead from (&cutoff, &echo, &space, &time)
&lead s=tri env=&(map=adsr .003 .12 .3 .1) from synthlead(cutoff=&cutoff, echo=&echo, space=&space, time=&time)
&cutoff .6
&echo .35
&space .25
&time step=160bpm 0
\`\`\`

42 Wales's bleeps: the lead engine as a triangle, plucked short, with a long echo. Its panel: \`cutoff\`, \`echo\`, \`space\` and \`time\`.

A patch of \`synthlead\` (decision 131, #1129): the engine with its settings, its own signature its panel. It has no style point: a piece takes it by its name.
`,"laws/01-five-to-twelve":"---\nid: five_to_twelve\nruntime: builtin\nsource: seed\n---\n\n```cells\n&cycle from &day\n&cycle [&notes * &level]\n&notes over=&key pan=&space step=1 fill()\n&level map=amp step=1 fill()\n&space ramp edge step=1 fill()\n&key from diatonic(mode=&mode) &tonic\n&mode fill()\n&tonic fill()\n```\n\nThe 5 to 12 cycle (decision 085): a day of music, anchored to the clock at 11:55, every note computed by a law. A piece takes it from the clock it reads, its main argument: `&cycle from five_to_twelve &day`, where `&day` is a day meter (`&day scan(1!24) loop=1d anchor=11.55`). Its head's attributes before `from` are the piece's (`&cycle label=\"the law: a day\" from five_to_twelve &day`).\n\n**A built-in plugin-fragment** (decision 090): a fragment file like any, its code a module of cells (`src/engine/fiveto12.ts`, `runtime: builtin`, its law's word `fiveto12`; the id is `five_to_twelve`, since the example *5 to 12* is `fiveto12` and pieces and fragments share one namespace), which writes its fills as braid text: degrees over its key, chords stacked in thirds, its levels and places as cells, its sections the day's twelve blocks. Its head is notes with their levels (decision 087), played on the piece's voice; its place is its notes line's `pan=` (#739). A `from` line copies its cells into the piece, each fill carrying its first lap as its braid (`fill(five_to_twelve, mode, &day) ionian`), and realize plays the laps one by one (#792).\n\nIts kind is `law`, and it has no style: a day of every mode is no style's, so no query finds it, and a piece takes it by its name (decision 090).\n","melodic/01-plain":"---\nid: plain\nsource: seed\n---\n\n```cells\n&melo from &key style=(&synthPop | &techno | &deepHouse | &ambient | &lofi | &funk | &bossaNova | &swingJazz | &electroSwing | &spooky | &acid | &happyHardcore | &elektro | &darkAmbient | &baroque | &seaShanty | &chiptune | &salsa | &waltz | &march | &tripHop | &pop)\n&melo over=&key even(7, 7)\n```\n\nThe melodic scale that is the key's own: all seven of its degrees, `even(7, 7)` of them, so a line over `&melo` plays as a line over `&key` does, note for note, in any mode. It is the scale a lead walks where nothing narrower is asked for (#719), Jambot's `plain` (`MELODIC_SCALES`, yggi/jambot packages/engine/src/key.ts).\n\nA melodic scale is a table over the key, a level of it as the triad is (`&triad over=&key[>>k] even(3, 7)`, decision 072, #508): the twelve, the key's seven in them, the melodic scale's in those. The pentatonic is five of the seven (`pentatonic`), the blues a necklace of its own on the key's tonic (`blues`).\n\nAt every style of `styles` but two, Pop's among them (#947), weight 1, as the facet `melodic`: Jambot's lead keeps the key's own scale at every style unless its players wish for another (`melodicDefault`, licence.ts there), so a query at any of its presets finds this one first, at distance 0. The two: Blues shuffle, where `blues` is found, and Kinderlied, where `pentatonic` is.\n\n**Its signature** (decision 065): `&melo from &key`. `&melo from plain &key` takes a copy of it, `&key` its main argument.\n","melodic/02-pentatonic":"---\nid: pentatonic\nsource: seed\n---\n\n```cells\n&melo from (&phase) &key style=&kinderlied phase=0\n&melo from (&phase) &key style=&(map=style sync=.5 harm=.775 bite=.375 mood=.75) phase=3\n&melo over=&key even(5, 7, &phase)\n&phase 0\n```\n\nFive of the key's seven degrees, as evenly as five go: the pentatonic taken on the key (#719). Its phase says which five, as `even(5, 12, phase)`'s does in the twelve: 0 the major pentatonic's (degrees 0 1 2 4 5: C D E G A in C major, G A B D E in G mixolydian), 3 the minor's (0 2 3 4 6: A C D E G in A minor, D F G A C in D dorian). Over a key with a major third take phase 0, over one with a minor third phase 3, as Jambot's lead does (`melodicHelix`, yggi/jambot packages/engine/src/key.ts); a key with a diminished fifth, the locrian, has neither, and keeps `plain`.\nWhatever the phase and whatever the key's mode, every note is one of the key's: the pentatonic never leaves the key, so it needs no tonic of its own.\n\nAt Kinderlied's point, its phase 0, weight 1: the major pentatonic of the children's song, the scale Orff's Schulwerk teaches children to sing and play on. Its phase 3, the minor pentatonic, at the point halfway between Swing jazz and Blues shuffle (each axis their mean), where no preset is: the turnaround of [Swing blues](../../examples/jazz.md) and the tune of [Five](../../examples/five.md), which \"builds on the blues\", play it. Each preset keeps its own first: `plain` at Swing jazz and `blues` at Blues shuffle, at distance 0.\n\n**Its signature** (decision 065): `&melo from (&phase) &key`. `&melo from pentatonic &key` is the major pentatonic of the key; `&melo from pentatonic(phase=3) &key` the minor. The phase is a number (decision 093): a mode word names a phase of `even(7, 12)` only, so `phase=aeolian` is an error that says so.\n","melodic/03-blues":"---\nid: blues\nsource: seed\n---\n\n```cells\n&melo from &tonic style=&bluesShuffle\n&melo scale(blues, &tonic)\n```\n\nThe blues scale on the key's tonic, 3 2 1 1 3 2 up the twelve (C E♭ F F♯ G B♭ on C): the minor pentatonic with the flat fifth between its fourth and fifth. The scale of the riff of [Swing blues](../../examples/jazz.md), which plays it over a dominant blues in C.\n\n**It leaves the key** (#719): its flat fifth is in no diatonic mode but the lydian, where it is the raised fourth, and over a key with a major third (Blues shuffle's mixolydian, `diatonic`) its flat third isn't either. So it isn't written over the key's degrees, as `plain` and `pentatonic` are, but as a necklace of its own on the key's tonic: it reads `&tonic`, the cell the key's own fragment reads (`diatonic`), not `&key`. A line over `&melo` is then in the blues, whatever the key's mode; the harmonies go on reading the key.\n\nAt Blues shuffle's point, weight 1, as the facet `melodic`, where Swing blues' riff was cut from (`styles`). Over a key with a major third Jambot's lead walks the major blues instead (`major_blues`), as its own table says; the blues over a dominant is the idiom of Swing blues, and Blues shuffle is no preset of Jambot's prototype, so Jambot's lead plays the key's own scale there today unless its players wish for this one.\n\n**Its signature** (decision 065): `&melo from &tonic`. `&melo from blues &tonic` takes a copy of it, `&tonic` its main argument.\n","melodic/04-major-blues":"---\nid: major_blues\nsource: seed\n---\n\n```cells\n&melo from &tonic\n&blues scan(3 2 1 1 3 2)\n&melo scale(&blues[<<1], &tonic)\n```\n\nThe major blues on the key's tonic, 2 1 1 3 2 3 up the twelve (C D E♭ E G A on C): the major pentatonic with the flat third between its second and third. It is the blues' necklace (`blues`, 3 2 1 1 3 2) from its second note, the relative minor's blues heard from the major's tonic, and is written so: the blues' table turned once, `&blues[<<1]`, the tonic kept (#942).\nThe blues Jambot's lead walks over a key with a major third (`MELODIC_DEGREES`' major side, yggi/jambot packages/engine/src/key.ts @ b98e69f); like `blues` it leaves the key, so it is a necklace of its own on the tonic and reads `&tonic`.\n\nNo style: no query finds it, and a text takes it by its name (decision 090), as a player's wish for the blues over a major key does.\n\n**Its signature** (decision 065): `&melo from &tonic`. `&melo from major_blues &tonic` takes a copy of it, `&tonic` its main argument.\n","meters/bar":`---
id: bar
source: seed
---

\`\`\`cells
&bar from (&meter) &tempo style=(&synthPop | &techno | &ambient | &bossaNova | &kinderlied | &acid | &happyHardcore | &elektro | &darkAmbient | &baroque | &seaShanty | &chiptune | &salsa | &tripHop)
&bar from (&meter) &tempo style=(&waltz * .75 | [&spooky + &(map=style bite=.08)] * .75) meter="3/4"
&bar from (&meter) &tempo style=(&march * .75 | &(map=style sync=0 harm=.1 bite=.6) * .75) meter="2/4"
&bar from (&meter) &tempo style=(&(map=style sync=.3 harm=.2 bite=.2) * .75 | [&spooky + &(map=style bite=-.08)] * .75) meter="6/8"
&bar from (&meter) &tempo style=&(map=style sync=.7 harm=.6 bite=0) * .75 meter="12/8"
&bar from (&meter) &tempo style=&(map=style sync=.2 harm=.6 bite=.9) * .75 meter="4/4 in 2"
&bar meter(&meter) step=&tempo
&meter "4/4"
\`\`\`

The bar: the common meters, straight (#902, decision 103). \`&bar\` is the meter its text argument writes (\`meter(&meter)\`, a text cell, decision 101) at the text's tempo: \`&bar from bar &tempo\` is 4/4, \`&bar from bar(meter="3/4") &tempo\` a waltz's bar, \`&bar from bar(meter="4/4 in 2") &tempo\` alla breve (decision 102). Its swing is the head's, set where a use writes it (\`&bar swing=8n:2/3 from bar &tempo\`, decision 065 §4); a style's own feel is a fragment of its own that takes this one (\`funk_meter\`, \`swing_meter\`, \`lofi_meter\`), and the odd groupings are \`odd_meter\`.

**Its signature** (decision 065): \`&bar from (&meter) &tempo\`, \`&tempo\` its main argument, \`meter=\` a text, any \`meter("…")\` reads.

Its points name the styles it is at (decision 099: a meter's \`&funk\` is Funk's sync, harm and bite), so the style space's straight 4/4 is the fourteen styles of the first line, Ambient's among them, its sixteenths' lean of 31/60 dropped (the owner, 2026-11-23). 3/4 is at Waltz's point and beside Spooky's (+.08 bite), 6/8 at a point of its own and beside Spooky's (−.08), 2/4 at March's and its own, 12/8 and alla breve at points of their own.

The meters placed for their own sake, and those beside a style, weigh 0.75, so each is still first where it was placed, and between two presets a preset's own meter is: on decision 076's axes a meter has three, and at weight 1 they crowded that space; at 0.5 they were chosen so rarely that their use stopped settling over a set (\`lockin.slow.test.ts\`) (#572).
`,"meters/funk_meter":`---
id: funk_meter
source: seed
---

\`\`\`cells
&bar from &tempo style=(&deepHouse | &funk | [&acid + &(map=style bite=.1)] * .5)
&bar meter("4/4") step=&tempo swing=16n:.6
\`\`\`

Funk's feel: the bar of 4/4, its sixteenths leaning, the second of each pair 60 % through their eighth (#902, decision 103). It is \`bar\`'s 4/4 with its swing written, \`&bar swing=16n:.6 from bar &tempo\` as one line (decision 065 §4), so its text holds itself: a host that reads it alone (a workbench, Jambot's meter reader) needs no library, and it is one cell.

At Deep house's and Funk's points, and beside Acid's (+.1 bite, its energy offset, #572) at half weight, so Acid's own straight bar stays first there.

**Its signature**: \`&bar from &tempo\`.
`,"meters/lofi_meter":`---
id: lofi_meter
source: seed
---

\`\`\`cells
&bar from &tempo style=&lofi
&bar meter("4/4") step=&tempo swing=16n:.65
\`\`\`

Lo-fi hip hop's feel: the bar of 4/4, its sixteenths leaning late, 65 % through their eighth, the lazy push of a beat played behind the grid (#902, decision 103). It is \`bar\`'s 4/4 with its swing written, \`&bar swing=16n:.65 from bar &tempo\` as one line (decision 065 §4), so its text holds itself: a host that reads it alone (a workbench, Jambot's meter reader) needs no library, and it is one cell.

At Lo-fi hip hop's point.

**Its signature**: \`&bar from &tempo\`.
`,"meters/odd_meter":`---
id: odd_meter
source: seed
---

\`\`\`cells
&bar from (&meter) &tempo style=(&(map=style sync=.4 harm=.9 bite=.5) * .75 | &spooky)
&bar from (&meter) &tempo style=&(map=style sync=.8 harm=.6 bite=1) * .75 meter="7/8"
&bar from (&meter) &tempo style=&(map=style sync=.6 harm=.9 bite=.8) * .75 meter="10/8"
&bar meter(&meter) step=&tempo
&meter "5/4"
\`\`\`

The odd meters: five beats, and the aksak's sevens and tens, their groups of 3 and 2 (#902, decision 103). Its head is \`bar\`'s, written out so its text holds itself (a host that reads it alone needs no library): \`&bar from odd_meter &tempo\` is 5/4, \`odd_meter(meter="7/8")\` the 3+2+2. An aksak swung on its pairs sets its swing on the head, its threes straight (decision 071): \`&bar swing=8n:2/3 from odd_meter(meter="7/8") &tempo\`.

5/4 is at Spooky's point, and at a point of its own at 0.75; 7/8 and 10/8 at points of their own, 0.75, as the meters placed for their own sake in \`bar\` are: no style holds them yet.

**Its signature**: \`&bar from (&meter) &tempo\`, \`meter=\` a text, as \`bar\`'s.
`,"meters/swing_meter":`---
id: swing_meter
source: seed
---

\`\`\`cells
&bar from &tempo style=(&bluesShuffle | &swingJazz | &electroSwing)
&bar meter("4/4") step=&tempo swing=8n:2/3
\`\`\`

Jazz's feel: the bar of 4/4, its eighths in triplet swing, the second of each pair two thirds through their beat (#902, decision 103; a group of three straight, decision 071). It is \`bar\`'s 4/4 with its swing written, \`&bar swing=8n:2/3 from bar &tempo\` as one line (decision 065 §4), so its text holds itself: a host that reads it alone (a workbench, Jambot's meter reader) needs no library, and it is one cell.

At Blues shuffle's, Swing jazz's and Electro swing's points.

**Its signature**: \`&bar from &tempo\`.
`,"modes/01-diatonic":"---\nid: diatonic\nsource: seed\n---\n\n```cells\n&key from (&mode) &tonic style=(&synthPop | &techno | &lofi | &acid | &happyHardcore | &elektro | &darkAmbient | &tripHop) mode=aeolian\n&key from (&mode) &tonic style=(&deepHouse | &funk | &seaShanty) mode=dorian\n&key from (&mode) &tonic style=(&ambient | &bossaNova | &swingJazz | &kinderlied | &baroque | &waltz | &march | &pop) mode=ionian\n&key from (&mode) &tonic style=(&(map=style sync=.875 harm=.485 bite=.65 mood=.75) | &bluesShuffle | &salsa) mode=mixolydian\n&key from (&mode) &tonic style=(&(map=style sync=.6 harm=.6 bite=.7 mood=.375) | &(map=style sync=.35 harm=.15 bite=.5 mood=.1) * .5) mode=phrygian\n&key from (&mode) &tonic style=&(map=style sync=.15 harm=.6 bite=.15 mood=.9) mode=lydian\n&key from (&mode) &tonic style=&(map=style sync=.9 harm=1 bite=.6 mood=.3) mode=locrian\n&key scale(even(7, 12, &mode), &tonic)\n&mode major\n```\n\nThe diatonic key, its mode a parameter: the one source of the seven modes (#363, the owner's ruling B; #387, B1). The mode is a number, darkest to brightest, decision 013's phase (locrian 0, phrygian 1, aeolian or minor 2, dorian 3, mixolydian 4, ionian or major 5, lydian 6), and a mode word reads as its number, as a note name does (`C` is 0). Major unless the use says otherwise.\nIts scale is the diatonic necklace, written as one: `scale(even(7, 12, &mode), &tonic)`, the mode's number even's phase (decisions 072 and 093, #531); the library's names for the modes are generated by `even`, not typed (#507). A mode word is a phase of this necklace only: in another (`even(5, 12, &mode)`) it is an error that says its number.\nIt defines `&key`, the key (decision 060), and reads `&tonic`, its main argument, required: a default tonic plays a wrong key silently (#117). `&mode` is optional, its default `major`.\n\n**Each point says which mode it is** (`args: mode: …`): the mode Jambot's composer plays at a preset's point (`PRESETS`' `mode`, yggi/jambot packages/engine/src/style.ts), weight 1, so a query for the mode at one of them finds that mode first, at distance 0. A query answers with `diatonic(mode=aeolian)`, the fragment with its argument, which is how a `from` line takes it: `&key from diatonic(mode=aeolian) D`. Aeolian, the natural minor, is the mode the band opens in (`INITIAL_KEY`, A aeolian). Ionian is at Pop's point too (#947): a pop song is major. These were the seven mode fragments (`aeolian` … `locrian`), which read for one minor version as these (#387).\n\n**Its signature** (decision 065): `&key from (&mode) &tonic`. `&key from diatonic C` is C major; `&key from diatonic(mode=dorian) D` is D dorian; with the piece's own cells, `&key from diatonic(mode=&mode) &tonic` binds both, so a host's slider on either keeps working. A stepped mode changes at the bar lines (`&mode step=1m major dorian`: each bar the mode in force at its line, the tonic staying; decision 093 §5).\n","modes/05-bell-and-scale":"---\nid: bell_and_scale\nsource: seed\n---\n\n```cells\n&key, &bell, &agogo from &tonic style=&(map=style sync=.383 harm=.717 bite=.25 mood=.825)\n&key, &bell, &agogo from &tonic style=&(map=style sync=.8 harm=.1 bite=.9) facet=rhythm\n&key scale(even(7, 12, 5), &tonic) step=1m*7\n&bell step=&key:pulse &highagogo &highagogo:0:.5 &highagogo:0:.7 &highagogo:0:.5 &highagogo:0:.6 &highagogo:0:.5 &highagogo:0:.7\n&agogo [&bell * .5]\n```\n\nThe West African standard bell pattern, x.x.xx.x.x.x, seven strokes over twelve pulses, has the major scale's intervals, 2 2 1 2 2 2 1 (the example `bell_and_scale`): both are `even(7, 12, 5)`, the diatonic necklace at the ionian's phase (decision 072; `even.test.ts`).\nSo one cell is both, written as the necklace, `scale(even(7, 12, 5), &tonic)` (decision 093): `&key` is the major scale, the piece's main key, and stepped seven times a bar, each step as long as its interval, it is the bell's timeline, which `&bell` strikes (`step=&key:pulse`).\nThe repository's first fragment of two facets, a `mode`, ionian, and a `rhythm`, the bell, each at a place of its own: \"the bell is a world-music associated rhythm-facet and a western music associated harmony / scale-facet\" (the owner, decision 046).\n\nA stepped key that nothing plays doesn't turn, so a line over it (`over=&key`) reads the major scale as `&key scale(ionian, &tonic)` does, note for note; the tonic is left to the text that uses it, `&tonic`, as the mode fragments leave it (#290).\n`step=1m*7` lays the bell over the bar of any meter, as twelve twelfths: over 12/8 they are its pulses, the bell as it is played.\n\nSeven strokes of a high agogô (`&highagogo`, General MIDI's 67, a hole the General MIDI kit fills with its line), the example's accents, at half the level; its mix, `&agogo` (the level, no card: where its notes go is the workbench's, #291), is none of the drum bars' or the claves', so it layers on any of them.\nAs a rhythm its point is a timeline's: off the beat (sync 0.8), over one static chord (harm 0.1), struck (artic 0.9), steady and fairly dense (energy 0.6), where no preset is.\nAs a mode it is where the major is played: the centroid of the three presets that play ionian, Ambient's, Bossa nova's and Swing jazz's (each axis their mean, to three decimals), where no preset is, so at each of them the plain `ionian` is found first, at distance 0.\n\n**Its signature** (decision 065): `&key, &bell, &agogo from &tonic`. `&key, &bell, &agogo from bell_and_scale D` takes a copy of it, `&tonic` its main argument.\n","modes/06-harmonic-minor":"---\nid: harmonic_minor\nsource: seed\nlifted: yggi/cells examples/electroswing.md @ 2c120d4\n---\n\n```cells\n&key from &tonic style=(&electroSwing | &spooky | &chiptune)\n&key scale(harmonic, &tonic)\n```\n\nThe minor with a raised seventh: the gypsy jazz key of [Electro swing, in pieces](../../examples/electroswing.md), whose vamp's fifth is then a major chord, a dominant (`[4,6,8]` over D is A C♯ E), and whose line over it is the fifth's phrygian dominant.\nIt defines `&key`, the key (decision 047's interface name, decision 056, named since decision 060), and uses `&tonic`, a cell holding the key's tonic (`&tonic D`, #290), so it fits any workbench that has no key yet and gives the tonic; the harmonies and the bass lines read it (`over=&key`, then `over=&harm`).\nThe tonic is left to the text that uses it, a hole, as the other modes leave theirs.\n\nAt a point proposed for an Electro swing preset (sync .55, harm .75, bite .6, mood .5), weight 1, Jambot's to adopt (decision 041); Jambot's composer has no harmonic minor among its modes yet (`COMPOSER_MODES`, yggi/jambot packages/engine/src/key.ts).\nAlso at the point proposed for a Spooky preset (sync .2, harm .9, bite .3, mood .3; #349), weight 1: the key of [Spooky, in pieces](../../examples/spooky.md), its augmented second between the sixth and the seventh the sound of a horror film's minor.\n\n**Its signature** (decision 065): `&key from &tonic`. `&key from harmonic_minor D` takes a copy of it, `&tonic` its main argument.\n","modules/01-osc":"---\nid: osc\nsource: seed\n---\n\n```cells\n&osc from (&pitch)\n&osc s=saw loop=C3 pitch=&pitch\n&pitch 0\n```\n\nAn oscillator, a modular's VCO (decision 067 §3): a voice, and its jack is its pitch.\nA voice is an oscillator already (`&saw s=saw loop=C2`); this fragment gives it a panel, so that every module of a patch is written, and drawn, alike.\n\n**Its jack**, `&pitch` (default `0`, no bend): a voice's own pitch on every note, in semitones (`pitch=`, sound.md), the input a modular's exponential FM is. Patch a slow wave into it for a drift or a vibrato: `osc(pitch=&(ramp loop=cycle(&bar) 0 .12 0))`, or the seed's `vibrato`.\n**Its wave and its register** are its head's: a saw on C3 where the use says nothing, and the use's own attributes before `from` where it does (decision 065 §4), `&sub s=square loop=C1 from osc(pitch=&drift)`. A wave is a word, not a cell, so it is no jack.\nIts notes come from the product that plays it, as any voice's do (`[&tune * &osc]`): a modular's 1 V/oct and gate are the melody's pitch and onsets ([nets.md](../../docs/notes/nets.md)).\n\n**Its signature** (decision 065): `&osc from (&pitch)`, no main parameter. `&lead from osc` takes a copy of it, named `&lead`.\n\nAssociated as the facet `module` with no point: a module is no style's, so no query finds it: a piece takes it by its name (decision 090). In a patch it is the VCO.\n","modules/02-lowpass":"---\nid: lowpass\nsource: seed\n---\n\n```cells\n&lowpass from (&cutoff, &res, &eg) &in\n&lowpass lpf=70..4800 * &eg * &cutoff lpq=4..16 * &res [&in]\n&cutoff ramp .5\n&res ramp .3\n&eg map=adsr 0 0 1 0\n```\n\nA resonant low-pass filter, a modular's VCF (decision 067 §3): an instrument whose sound parameters act on what its voices play, in series after each voice's own (decision 067 §1), so one filter follows a mix of oscillators.\n\n**Its input**, the main parameter `&in`: what it filters, a voice or a mix written in place, `&vcf from lowpass [&saw, &sub * .5]`.\n**Its jacks**, each a knob at its default when nothing is patched in, each a share from 0 to 1 of its range:\n- `&cutoff` (default `.5`): where the cutoff sits, from 70 Hz to 4800 Hz. Patch a slow wave in for a sweep (`cutoff=&sweep`, with `&sweep loop=cycle(&bar)/4 from lfo`).\n- `&res` (default `.3`): the resonance, from 4 to 16 (`lpq=`, Web Audio's Q in dB): at the top it rings at the cutoff.\n- `&eg` (default held at 1, no contour): an envelope that opens it on every note, a modular's contour generator (`eg=&contour`, with `&contour map=adsr .002 .2 .1 .1`, or one of the seed's `envelopes`).\nThe three multiply, as a moving parameter's cells do (sound.md): an envelope scaled by the knob, the knob moved by the LFO.\n\n**Its signature** (decision 065): `&lowpass from (&cutoff, &res, &eg) &in`. A cable is a reference argument, the piece's own cell, so a slider on it keeps working through the filter. Patched into nothing, a jack is its knob.\nIts own attributes, before `from`, are the head's: `&vcf delay=.3 delaytime=&bar*3/16 from lowpass …` sends what it filters to an echo.\n\nAssociated as the facet `module` with no point: no style's (#540); in a patch it is the VCF.\n","modules/03-highpass":`---
id: highpass
source: seed
---

\`\`\`cells
&highpass from (&cutoff, &res, &eg) &in
&highpass hpf=20..2400 * &eg * &cutoff hpq=1..12 * &res [&in]
&cutoff ramp .5
&res ramp .1
&eg map=adsr 0 0 1 0
\`\`\`

A resonant high-pass filter (decision 067 §3), the low-pass's mirror: it takes away the lows of what its voices play, in series after each voice's own (decision 067 §1). A hat from white noise, a thin lead, the low end cleared from a pad.

**Its input**, the main parameter \`&in\`: what it filters, a voice or a mix written in place.
**Its jacks**, each a knob at its default when nothing is patched in, each a share from 0 to 1 of its range:
- \`&cutoff\` (default \`.5\`): from 20 Hz to 2400 Hz.
- \`&res\` (default \`.1\`): the resonance, from 1 to 12 (\`hpq=\`), nearly flat where nothing is patched.
- \`&eg\` (default held at 1): an envelope that moves the cutoff on every note.

**Its signature** (decision 065): \`&highpass from (&cutoff, &res, &eg) &in\`. A kind of filter is a word, and a parameter is a cell, so each kind is a fragment of its own (decision 067 §3), not one filter with a mode.

Associated as the facet \`module\` with no point: no style's (#540); in a patch, the high-pass (HPF).
`,"modules/04-amp":"---\nid: amp\nsource: seed\n---\n\n```cells\n&amp from (&eg, &level) &in\n&amp [&eg * &level * &in]\n&eg map=adsr .005 .2 .7 .1\n&level map=amp 1\n```\n\nAn amplifier, a modular's VCA (decision 067 §3): an instrument with an envelope and a level, the volumes that act on what it plays acting on each of its voices (mix.md: a pitch or a volume on a mix acts on each voice).\nIt is what an instrument with an envelope always was, `[&(map=adsr …) * &saw]`, with jacks.\n\n**Its input**, the main parameter `&in`: what it shapes, a voice, a filter, a mix.\n**Its jacks**:\n- `&eg` (default a struck and held shape: 5 ms up, a fall over .2 s to .7, a release of .1 s): the envelope on every note. An inline one is a cell of its own, `amp(eg=&(map=adsr .002 .3 .5 .06))`, its slots changed where it says; or one of the seed's `envelopes`, `amp(eg=&pluck)`.\n- `&level` (default `1`): a level over time, a volume (`map=amp`, `ramp`, `map=db`): accents, a swell, a tremolo from a fast LFO.\n\n**Its signature** (decision 065): `&amp from (&eg, &level) &in`.\n\nAssociated as the facet `module` with no point: no style's (#540); in a patch it is the VCA.\n","modules/05-lfo":"---\nid: lfo\nsource: seed\n---\n\n```cells\n&lfo from\n&lfo ramp edge loop=.5 sin(12, 0..1)\n```\n\nA low-frequency oscillator, a modular's LFO (decision 067 §3): a sine, ramped (`ramp`) through its twelve points, turning once every two seconds, laid within 0 to 1 (`sin(12, 0..1)`, Strudel's `sine.range(0, 1)`): a share a jack reads, its middle at .5.\nAn LFO is a braid turned slowly, as a voice is one turned fast (sound.md): patched into a jack, it moves what the jack moves (`lowpass(cutoff=&sweep)`, `osc(pitch=&wobble)`).\n\n**Its rate** is its head's `loop=`, as any cell's: a use sets it before `from` (decision 065 §4), in seconds a lap or as a clock, so it keeps time with the piece: `&sweep loop=cycle(&bar)/4 from lfo` comes round once every four bars, whatever the meter, and `&wobble loop=cycle(&bar)*4 from lfo` four times a bar (`cycle(&bar)` is a lap of the bar; `loop=&bar` would be a lap of each of its steps, its beats). Its shape is its braid; a use that wants another writes its own cell. A wave that runs below 0 (`saw(8)`, `tri(4)`) is cut off at 0 where a jack reads it, as any value is: lay it within a range, `saw(8, 0..1)`.\n\n**Its signature** (decision 065): `&lfo from`, the head alone. `&sweep from lfo` takes a copy of it, named `&sweep`.\n\nAssociated as the facet `module` with no point: no style's (#540); in a patch it is the LFO.\n","modules/06-sh":"---\nid: sh\nsource: seed\n---\n\n```cells\n&sh from\n&sh seed=4759538916879628 step=8n [0|.25|.5|.75|1]\n```\n\nA sample and hold, a modular's S&H (decision 067 §3): on every eighth a value from 0 to 1 is taken at random and held until the next, patched into a jack, `lowpass(res=&jitter)` with `&jitter from sh`.\nIts randomness is the language's own chance (decision 031): a choice `[a|b|c]`, drawn each lap, keyed on the seed, the cell, the lap and the step, so a piece plays the same each time it is played, and `seed=` gives another sequence. A level or a parameter draws it as a melody does (#457).\n\n**Its clock** is its head's `step=`: a use sets it before `from`, `&jitter step=16n from sh`, or patches a clock in by tapping another meter. Its five values are its braid: a use that wants others writes its own cell.\n\n**Its signature** (decision 065): `&sh from`, the head alone.\n\nAssociated as the facet `module` with no point: no style's (#540); in a patch it is the S&H.\n","modules/07-bandpass":"---\nid: bandpass\nsource: seed\n---\n\n```cells\n&bandpass from (&cutoff, &res, &eg) &in\n&bandpass bpf=100..5000 * &eg * &cutoff bpq=.5..12 * &res [&in]\n&cutoff ramp .5\n&res ramp .3\n&eg map=adsr 0 0 1 0\n```\n\nA band-pass filter (decision 074): it lets a band around its centre through and takes away what is above and below it, the third of superdough's filters after the low-pass and the high-pass. An instrument, as the `lowpass` module is (decision 067), in series after each voice's own filters.\n\n**Its input**, the main parameter `&in`: what it filters, a voice or a mix written in place, `&vcf from bandpass [&saw, &noise * .3]`.\n**Its jacks**, each a share from 0 to 1 of its range, at its default when nothing is patched in:\n- `&cutoff` (default `.5`): the band's centre, from 100 Hz to 5000 Hz. Patch a slow wave in for a sweep, a wah (`cutoff=&sweep`).\n- `&res` (default `.3`): its Q, from .5 to 12 (`bpq=`, read linearly as Web Audio's band-pass reads it: the centre over the bandwidth). Higher is a narrower band.\n- `&eg` (default held at 1): an envelope that moves the centre on every note.\n\n**Its signature** (decision 065): `&bandpass from (&cutoff, &res, &eg) &in`, as the `lowpass` module's.\n\nAssociated as the facet `module` with no point: no style's (#540).\n","modules/08-lowpass24":"---\nid: lowpass24\nsource: seed\n---\n\n```cells\n&lowpass24 from (&cutoff, &res, &eg) &in\n&lowpass24 lpf=70..4800 * &eg * &cutoff lpq=4..16 * &res [&stage]\n&stage lpf=70..4800 * &eg * &cutoff lpq=4..16 * &res [&in]\n&cutoff ramp .5\n&res ramp .3\n&eg map=adsr 0 0 1 0\n```\n\nA 24 dB low-pass (decision 074): two of the `lowpass` module's stages in series, each at the same cutoff and resonance, so it falls twice as steeply above its cutoff and rings harder at it. That is superdough's `24db` exactly, written out: two filters in a row are two stages (decision 067), so a steeper slope is a composition, not a new kind of filter.\n\n**Its input**, the main parameter `&in`: what it filters, `&vcf from lowpass24 [&saw, &sub * .5]`.\n**Its jacks** are the `lowpass` module's: `&cutoff` (default `.5`, 70 Hz to 4800 Hz), `&res` (default `.3`, 4 to 16, Web Audio's Q in dB, on each stage) and `&eg` (default held at 1). One cable moves both stages alike.\n**`&stage`** is its first stage, its own: each use of it has its own.\n\n**Its signature** (decision 065): `&lowpass24 from (&cutoff, &res, &eg) &in`, as the `lowpass` module's.\n\nAssociated as the facet `module` with no point: no style's (#540).\n","modules/09-wander":"---\nid: wander\nsource: seed\n---\n\n```cells\n&wander from (&clock, &seed)\n&wander [&o0 * .015873 + &o1 * .031746 + &o2 * .063492 + &o3 * .126984 + &o4 * .253968 + &o5 * .507937]\n&clock step=.05hz 0\n&seed 0\n&s0 [&seed * 8 + 1]\n&s1 [&seed * 8 + 2]\n&s2 [&seed * 8 + 3]\n&s3 [&seed * 8 + 4]\n&s4 [&seed * 8 + 5]\n&s5 [&seed * 8 + 6]\n&o0 ramp edge seed=&s0 step=&clock [0|.25|.5|.75|1]!256\n&o1 ramp edge seed=&s1 step=&clock/2 [0|.25|.5|.75|1]!256\n&o2 ramp edge seed=&s2 step=&clock/4 [0|.25|.5|.75|1]!256\n&o3 ramp edge seed=&s3 step=&clock/8 [0|.25|.5|.75|1]!256\n&o4 ramp edge seed=&s4 step=&clock/16 [0|.25|.5|.75|1]!256\n&o5 ramp edge seed=&s5 step=&clock/32 [0|.25|.5|.75|1]!256\n```\n\nA slow wander, a noise with a memory (#571 step 4, #576, measured in `docs/notes/radio-walkers-measured.md`): six noises an octave apart, each a value from 0 to 1 drawn afresh at its step and ramped (`ramp`) to the next, summed (decision 079) with the slowest weighing most, 1, 2, 4, 8, 16 and 32 parts of 63, so it moves a little each bar and a lot over an hour, and never leaves its range. A weight an octave doubled is a noise whose power falls as 1 / f², a random walk's, cut off at the slowest octave; equal weights would be pink noise, 1 / f (Voss and McCartney).\nPatched into a jack or read by a style's axis, `bite=.55 ± .35 * &drift` with `&drift from wander(clock=&section)`, it is a bounded offset around where a hand or a host has set the centre: over 3 hours, its largest change a bar is .012 of the axis at a window of ±.35 on a section's clock, and it remembers itself 136 sections of 8 bars.\n\n**Its clock** is the jack `&clock`, the rate of its fastest octave: a cell with a step, a draw every 20 seconds (`.05hz`) by default, and the other five run at its half, quarter, eighth, sixteenth and thirty-second, so the slowest turns every ten minutes. A piece ties it to its bars with a clock of its own, `&section step=1m/8 0` and `wander(clock=&section)`: a draw a section of eight bars, the slowest every 256 bars. Each noise is a lap of 256 draws, so its ramp meets a step (the language's rule, a braid's last value holds, #931) once in 256 steps, an hour or more at a section.\n**Its seed** is the jack `&seed`, a number (0 by default), and the six noises' seeds are derived from it, `&seed * 8 + 1` to `&seed * 8 + 6` (decision 105: a number read as the piece is built may be a cell, and a sum of numbers alone is one), so two wanders with seeds 0 and 1 share none and draw apart: `&dx from wander(seed=&sx)` and `&dy from wander(seed=&sy)` for two axes that must not move together. A copy given no seed is the module's own, 0, which draws what the module drew before it took one (decision 098 §4: cells that write the same seed draw alike).\n\n**Its signature** (decision 065): `&wander from (&clock, &seed)`, the head the sum and a jack each for its clock and its seed.\n\nAssociated as the facet `module` with no point: no style's (#540); in a patch it is a slow random source beside `lfo` and `sh`.\n","modules/10-lane":"---\nid: lane\nsource: seed\n---\n\n```cells\n&lane from (&clock, &root, &voice)\n&lane [(&root + &notes + &shift) * &velocity * &voice]\n&clock step=16n 0\n&root 0\n&voice loop=C4\n&shift free(0, -48..48)\n&notes step=&clock legato=&gate chance=&chance free(0*&ratchet? ~ ~ ~ 0*&ratchet? ~ ~ ~ 0*&ratchet? ~ ~ ~ 0*&ratchet? ~ ~ ~)\n&velocity map=amp step=&clock free(1!16)\n&gate step=&clock free(.5!16)\n&chance step=&clock free(0!16)\n&ratchet step=&clock free(1!16)\n```\n\nA lane, a sequencer's track (decision 143: a lane is the unit, a clock and the lines it steps): its notes over a root, each step's velocity, gate, chance and ratchet, each a braid left free, so a device edits a step as a performer does a slider.\n\n**Its notes**, `&notes`: a braid left free on its clock, its length its own (a lap of four beats of sixteenths where the use says nothing), a rest where nothing strikes, `x@n` or `_` a step tied over the next. Each hit is written `x*&ratchet?`: its ratchet's count read at the step (`x*&r`), and dropped with the chance read there (`chance=&chance`, decision 143's point 3). A step a device adds writes the same.\n**Its sliders are each copy's controls** (#1264), by the copy's name (`kick_notes/braid`): kept, a moved one is written on the copy's own line as a keyword, `&kick from lane(clock=&tick, voice=&bd, notes=free(0 ~ 0 ~))`: any of the lane's cells but `&lane` itself may be passed by name.\n**Each step's** velocity (`&velocity`, a level), gate (`legato=&gate`, a share of the step), chance (`&chance`, 0 never dropped) and ratchet (`&ratchet`, the hits in the step), one entry a step; its transpose, `&shift`, in semitones.\n\n**Its signature** (decision 065): `&lane from (&clock, &root, &voice)`. `&clock`, the line it steps on (sixteenths where the use passes none); `&root`, the pitch its notes stand on (the chord in force's root, in the Sequencer); `&voice`, what plays it (a drum by its name, `voice=&bd`). A kit is a lane a sound, `&kick from lane(clock=&clock, voice=&bd)`, as many as it has: no bound (decision 143). Written in, a copy plays as its lines do (law L9).\n\nAssociated as the facet `module` with no point: no style's (#540); in a processor it is a track (processors.md).\n","motifs/01-hook":"---\nid: hook\nsource: seed\n---\n\n```cells\n&hook from &key style=(&synthPop | &pop)\n&hook over=&key step=8n 4 4 3 2@2 ~ 0 2\n```\n\nA pop hook: the fifth twice, stepping down to the third and held, a breath, then the tonic and up a step, so it asks to come round again. Written by hand for Synth-pop's minor (aeolian), its sung, fairly short notes.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&hook`), so `use &hook` takes it; a form reads it as its `&call` (`&call step=8n &hook`), the line the form moves and answers.\n\nAt Synth-pop's point (`styles`) and at Pop's (#947), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&hook from &key`. `&hook from hook &key` takes a copy of it, `&key` its main argument.\n","motifs/02-octaves":"---\nid: octaves\nsource: seed\n---\n\n```cells\n&octaves from &key style=&techno\n&octaves over=&key step=8n 0 ~ 7 ~ 0 0 ~ 7\n```\n\nThe tonic and its octave, struck short on and off the beat: the line a techno track rides a filter over, its pitch all in two notes. Written by hand for Techno, where the harmony stands still and every note is staccato.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&octaves`), so `use &octaves` takes it; a form reads it as its `&call` (`&call step=8n &octaves`), the line the form moves and answers.\n\nAt Techno's point (`styles`), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&octaves from &key`. `&octaves from octaves &key` takes a copy of it, `&key` its main argument.\n","motifs/03-sigh":"---\nid: sigh\nsource: seed\n---\n\n```cells\n&sigh from &key style=&deepHouse\n&sigh over=&key step=8n 4@3 3 2@2 ~ ~\n```\n\nA sigh: the fifth held, falling by step to the third and held again, then two beats of air. Written by hand for Deep house's dorian, a vocal hook's shape over a vamp.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&sigh`), so `use &sigh` takes it; a form reads it as its `&call` (`&call step=8n &sigh`), the line the form moves and answers.\n\nAt Deep house's point (`styles`), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&sigh from &key`. `&sigh from sigh &key` takes a copy of it, `&key` its main argument.\n","motifs/04-rising":"---\nid: rising\nsource: seed\n---\n\n```cells\n&rising from &key style=&ambient\n&rising over=&key step=8n 0@2 2@2 4@4\n```\n\nThe triad rising slowly, tonic, third, fifth, the last held half the bar: the owner's own example of a motif's name (#288). Written by hand for Ambient, legato and sparse.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&rising`), so `use &rising` takes it; a form reads it as its `&call` (`&call step=8n &rising`), the line the form moves and answers.\n\nAt Ambient's point (`styles`), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&rising from &key`. `&rising from rising &key` takes a copy of it, `&key` its main argument.\n","motifs/05-lazy":"---\nid: lazy\nsource: seed\n---\n\n```cells\n&lazy from &key style=&lofi\n&lazy over=&key step=8n ~ 2 4 ~ 3@2 2 0\n```\n\nLate in, up to the fifth, then down by step to the tonic, the fourth held: a lazy line behind the beat. Written by hand for Lo-fi hip hop's minor, its swung eighths.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&lazy`), so `use &lazy` takes it; a form reads it as its `&call` (`&call step=8n &lazy`), the line the form moves and answers.\n\nAt Lo-fi hip hop's point (`styles`), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&lazy from &key`. `&lazy from lazy &key` takes a copy of it, `&key` its main argument.\n","motifs/06-riff":"---\nid: riff\nsource: seed\n---\n\n```cells\n&riff from &key style=&funk\n&riff over=&key step=8n 0 ~ 3 0 ~ 4 3 ~\n```\n\nA funk riff: the tonic, the fourth and the fifth, all off and on the beat in short strokes. Written by hand for Funk's dorian, at its most syncopated and staccato.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&riff`), so `use &riff` takes it; a form reads it as its `&call` (`&call step=8n &riff`), the line the form moves and answers.\n\nAt Funk's point (`styles`), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&riff from &key`. `&riff from riff &key` takes a copy of it, `&key` its main argument.\n","motifs/07-tresillo":"---\nid: tresillo\nsource: seed\n---\n\n```cells\n&tresillo from &key style=&bossaNova\n&tresillo over=&key step=8n 4@3 2@3 0@2\n```\n\nThe fifth, the third and the tonic falling on the tresillo's 3 + 3 + 2. Written by hand for Bossa nova, its melody on the clave's long-long-short.\nIts durations, 3 3 2 eighths, are `even(3, 8, 2)`, three as even as three go over eight (decision 072; `even.test.ts`); the cinquillo is its five, `even(5, 8, 2)`.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&tresillo`), so `use &tresillo` takes it; a form reads it as its `&call` (`&call step=8n &tresillo`), the line the form moves and answers.\n\nAt Bossa nova's point (`styles`), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&tresillo from &key`. `&tresillo from tresillo &key` takes a copy of it, `&key` its main argument.\n","motifs/08-bebop":"---\nid: bebop\nsource: seed\n---\n\n```cells\n&bebop from &key style=&swingJazz\n&bebop over=&key step=8n 0 2 4 6 7@2 6 4\n```\n\nUp the seventh chord to the octave, held, and back down through the seventh: a bebop arpeggio. Written by hand for Swing jazz, where the harmony moves most.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&bebop`), so `use &bebop` takes it; a form reads it as its `&call` (`&call step=8n &bebop`), the line the form moves and answers.\n\nAt Swing jazz's point (`styles`), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&bebop from &key`. `&bebop from bebop &key` takes a copy of it, `&key` its main argument.\n","motifs/09-gypsy":"---\nid: gypsy\nsource: seed\nlifted: yggi/cells examples/electroswing.md @ 7622a87\n---\n\n```cells\n&gypsy from &key style=&electroSwing\n&gypsy over=&key step=8n 4 5 6 7@2 6 4@2\n```\n\nThe clarinet's call of [Electro swing, in pieces](../../examples/electroswing.md): A B♭ C♯ D and back to A in D harmonic minor, the fifth climbing through the minor sixth and the leading note to the octave, gypsy jazz's run.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&gypsy`), so `use &gypsy` takes it; a form reads it as its `&call` (`&call step=8n &gypsy`), the line the form moves and answers.\n\nAt the point proposed for an Electro swing preset (sync 0.55, harm 0.75, bite 0.6, mood 0.5), as the example's other seeds are: Jambot's to adopt (decision 041).\n\n**Its signature** (decision 065): `&gypsy from &key`. `&gypsy from gypsy &key` takes a copy of it, `&key` its main argument.\n","motifs/10-dies-irae":"---\nid: diesIrae\nsource: seed\n---\n\n```cells\n&diesIrae from &key style=&spooky\n&diesIrae over=&key step=8n 2 1 2 0 1 -1 0@2\n```\n\nThe head of the *Dies irae*, the plainchant of the day of wrath, which Berlioz, Liszt, Saint-Saëns and a century of horror films quote: the third, the second, the third, the tonic, the second, the note below the tonic, and the tonic held (F E F D E C D in D minor; C♯ in harmonic minor, which makes it darker still). The chant is in the public domain.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&diesIrae`), so `use &diesIrae` takes it; a form reads it as its `&call` (`&call step=8n &diesIrae`), the line the form moves and answers.\nAt the point proposed for a Spooky preset (sync .2, harm .9, bite .3, mood .3; #349), weight 1, Jambot's to adopt (decision 041).\n\n**Its signature** (decision 065): `&diesIrae from &key`. `&diesIrae from diesIrae &key` takes a copy of it, `&key` its main argument.\n","motifs/11-refrain":"---\nid: refrain\nsource: seed\n---\n\n```cells\n&refrain from &key style=[&synthPop + &(map=style bite=.1)]\n&refrain over=&key step=8n 2 2 2 4@2 3 2 0\n```\n\nThe refrain under the hook: the third three times, up to the fifth and held, then stepping down home. Written by hand for Synth-pop's minor (aeolian), a sung line that lands where the hook only asks.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&refrain`), so `use &refrain` takes it; a form reads it as its `&call` (`&call step=8n &refrain`), the line the form moves and answers.\n\nNear Synth-pop's point, 0.1 higher in bite (its energy offset, #572), so a query there finds `hook` first and this one 0.05 away (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&refrain from &key`. `&refrain from refrain &key` takes a copy of it, `&key` its main argument.\n","motifs/12-pulse":"---\nid: pulse\nsource: seed\n---\n\n```cells\n&pulse from &key style=[&techno + &(map=style bite=-.1)]\n&pulse over=&key step=8n 0 ~ 0 ~ 2 ~ 0 ~\n```\n\nThe tonic struck on every beat and the third once, all short: a line that is mostly rhythm, as a techno lead is. Written by hand for Techno, where the harmony stands still.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&pulse`), so `use &pulse` takes it; a form reads it as its `&call` (`&call step=8n &pulse`), the line the form moves and answers.\n\nNear Techno's point, 0.1 lower in bite (its energy offset, #572, the other way: Techno's bite is 1), so a query there finds `octaves` first and this one 0.05 away (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&pulse from &key`. `&pulse from pulse &key` takes a copy of it, `&key` its main argument.\n","motifs/13-soul":"---\nid: soul\nsource: seed\n---\n\n```cells\n&soul from &key style=[&deepHouse + &(map=style bite=.1)]\n&soul over=&key step=8n 4 ~ 4 3 4@2 2@2\n```\n\nThe fifth twice, a turn through the fourth and back, then down to the third and held: a vocal ad lib over a vamp. Written by hand for Deep house's dorian.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&soul`), so `use &soul` takes it; a form reads it as its `&call` (`&call step=8n &soul`), the line the form moves and answers.\n\nNear Deep house's point, 0.1 higher in bite (its energy offset, #572), so a query there finds `sigh` first and this one 0.05 away (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&soul from &key`. `&soul from soul &key` takes a copy of it, `&key` its main argument.\n","motifs/14-drift":"---\nid: drift\nsource: seed\n---\n\n```cells\n&drift from &key style=[&ambient + &(map=style bite=.1)]\n&drift over=&key step=8n 4@4 3@4\n```\n\nTwo notes, the fifth and the fourth, half a bar each: a line that barely moves, legato and sparse. Written by hand for Ambient.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&drift`), so `use &drift` takes it; a form reads it as its `&call` (`&call step=8n &drift`), the line the form moves and answers.\n\nNear Ambient's point, 0.1 higher in bite (its energy offset, #572), so a query there finds `rising` first and this one 0.05 away (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&drift from &key`. `&drift from drift &key` takes a copy of it, `&key` its main argument.\n","motifs/15-dusty":"---\nid: dusty\nsource: seed\n---\n\n```cells\n&dusty from &key style=[&lofi + &(map=style bite=.1)]\n&dusty over=&key step=8n ~ 0 2 ~ 4 2@3\n```\n\nLate in on the tonic, up through the third to the fifth and back to the third, held to the bar's end: a line that sits behind the beat. Written by hand for Lo-fi hip hop's minor and its swung eighths.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&dusty`), so `use &dusty` takes it; a form reads it as its `&call` (`&call step=8n &dusty`), the line the form moves and answers.\n\nNear Lo-fi hip hop's point, 0.1 higher in bite (its energy offset, #572), so a query there finds `lazy` first and this one 0.05 away (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&dusty from &key`. `&dusty from dusty &key` takes a copy of it, `&key` its main argument.\n","motifs/16-slap":"---\nid: slap\nsource: seed\n---\n\n```cells\n&slap from &key style=[&funk + &(map=style bite=.1)]\n&slap over=&key step=8n 0 0 ~ 6 0 ~ 4 ~\n```\n\nThe tonic twice, the flat seventh off the beat, the tonic, then the fifth: short and syncopated, the bass player's lick taken up by the lead. Written by hand for Funk's dorian.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&slap`), so `use &slap` takes it; a form reads it as its `&call` (`&call step=8n &slap`), the line the form moves and answers.\n\nNear Funk's point, 0.1 higher in bite (its energy offset, #572), so a query there finds `riff` first and this one 0.05 away (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&slap from &key`. `&slap from slap &key` takes a copy of it, `&key` its main argument.\n","motifs/17-saudade":"---\nid: saudade\nsource: seed\n---\n\n```cells\n&saudade from &key style=[&bossaNova + &(map=style bite=.1)]\n&saudade over=&key step=8n 2 ~ 3 2 ~ 1 0@2\n```\n\nThe third, the fourth and back, then falling by step to the tonic and held: a sigh between the guitar's chords. Written by hand for Bossa nova.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&saudade`), so `use &saudade` takes it; a form reads it as its `&call` (`&call step=8n &saudade`), the line the form moves and answers.\n\nNear Bossa nova's point, 0.1 higher in bite (its energy offset, #572), so a query there finds `tresillo` first and this one 0.05 away (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&saudade from &key`. `&saudade from saudade &key` takes a copy of it, `&key` its main argument.\n","motifs/18-blue":"---\nid: blue\nsource: seed\n---\n\n```cells\n&blue from &key style=[&swingJazz + &(map=style bite=.1)]\n&blue over=&key step=8n 4 3 2 1 0@2 -2@2\n```\n\nDown the scale from the fifth to the tonic and on to the sixth below, held: the line that ends a chorus on the sixth. Written by hand for Swing jazz.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&blue`), so `use &blue` takes it; a form reads it as its `&call` (`&call step=8n &blue`), the line the form moves and answers.\n\nNear Swing jazz's point, 0.1 higher in bite (its energy offset, #572), so a query there finds `bebop` first and this one 0.05 away (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&blue from &key`. `&blue from blue &key` takes a copy of it, `&key` its main argument.\n","motifs/19-lindy":"---\nid: lindy\nsource: seed\n---\n\n```cells\n&lindy from &key style=[&electroSwing + &(map=style bite=.1)]\n&lindy over=&key step=8n 0@3 4@3 2@2\n```\n\nThe tonic, the fifth and the third on the Charleston's 3 + 3 + 2, as a Lindy hop dances it: the swing era's dance, which electro swing samples. Written by hand for Electro swing's harmonic minor.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&lindy`), so `use &lindy` takes it; a form reads it as its `&call` (`&call step=8n &lindy`), the line the form moves and answers.\n\nNear Electro swing's point, 0.1 higher in bite (its energy offset, #572), so a query there finds `gypsy` first and this one 0.05 away (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&lindy from &key`. `&lindy from lindy &key` takes a copy of it, `&key` its main argument.\n","motifs/20-toll":"---\nid: toll\nsource: seed\n---\n\n```cells\n&toll from &key style=[&spooky + &(map=style bite=.1)]\n&toll over=&key step=8n 0@4 -3@4\n```\n\nA bell tolling: the tonic, then the fifth below, half a bar each. Written by hand for Spooky, the knell before the chant.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&toll`), so `use &toll` takes it; a form reads it as its `&call` (`&call step=8n &toll`), the line the form moves and answers.\n\nNear Spooky's point, 0.1 higher in bite (its energy offset, #572), so a query there finds `diesIrae` first and this one 0.05 away (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&toll from &key`. `&toll from toll &key` takes a copy of it, `&key` its main argument.\n","motifs/21-waltz":"---\nid: waltzBar\nsource: seed\n---\n\n```cells\n&waltzBar from &key style=&waltz\n&waltzBar over=&key step=8n 0@2 2 4 4@2\n```\n\nThe tonic held on the downbeat, then the third and the fifth, the fifth held into the next bar: a waltz's long first beat and its two light ones.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 3/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&waltzBar`), so `&waltzBar from waltzBar &key` takes it; a form reads it as its `&call` (`&call step=8n &waltzBar`), the line the form moves and answers.\n\nAt 3/4's first point (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&waltzBar from &key`. `&waltzBar from waltzBar &key` takes a copy of it, `&key` its main argument.\n","motifs/22-music-box":"---\nid: musicBox\nsource: seed\n---\n\n```cells\n&musicBox from &key style=&(map=style sync=.2 harm=.9 bite=.38 mood=.3)\n&musicBox over=&key step=8n 4 3 4 1 2@2\n```\n\nThe fifth, the fourth and the fifth again, then down to the second and the third held: a music box running down, in three. Near Spooky, where 3/4 is found.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 3/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&musicBox`), so `use &musicBox` takes it; a form reads it as its `&call` (`&call step=8n &musicBox`), the line the form moves and answers.\n\nAt 3/4's point near Spooky (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&musicBox from &key`. `&musicBox from musicBox &key` takes a copy of it, `&key` its main argument.\n","motifs/23-rocking":"---\nid: rocking\nsource: seed\n---\n\n```cells\n&rocking from &key style=&(map=style sync=.3 harm=.2 bite=.2 mood=.825)\n&rocking over=&key step=8n 0@2 2 4@2 2\n```\n\nLong, short, long, short: a cradle's rock in two groups of three, from the tonic to the fifth and back to the third.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 6/8: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&rocking`), so `use &rocking` takes it; a form reads it as its `&call` (`&call step=8n &rocking`), the line the form moves and answers.\n\nAt 6/8's first point (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&rocking from &key`. `&rocking from rocking &key` takes a copy of it, `&key` its main argument.\n","motifs/24-sway":"---\nid: sway\nsource: seed\n---\n\n```cells\n&sway from &key style=&(map=style sync=.2 harm=.9 bite=.22 mood=.3)\n&sway over=&key step=8n 0@3 -1 -2 -1\n```\n\nThe tonic held for half the bar, then a slow wobble down a step, two steps and back: a candle's flame in 6/8. Near Spooky, where 6/8 is found.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 6/8: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&sway`), so `use &sway` takes it; a form reads it as its `&call` (`&call step=8n &sway`), the line the form moves and answers.\n\nAt 6/8's point near Spooky (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&sway from &key`. `&sway from sway &key` takes a copy of it, `&key` its main argument.\n","motifs/25-fivefold":"---\nid: fivefold\nsource: seed\n---\n\n```cells\n&fivefold from &key style=&(map=style sync=.4 harm=.9 bite=.5 mood=.3)\n&fivefold over=&key step=8n 0 2 4@4 3 2 1@2\n```\n\nUp the triad to the fifth and held, the bar's first three beats, then down by step through its last two: five beats grouped 3 + 2.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 5/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&fivefold`), so `use &fivefold` takes it; a form reads it as its `&call` (`&call step=8n &fivefold`), the line the form moves and answers.\n\nAt 5/4's first point (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&fivefold from &key`. `&fivefold from fivefold &key` takes a copy of it, `&key` its main argument.\n","motifs/26-limp":"---\nid: limp\nsource: seed\n---\n\n```cells\n&limp from &key style=&(map=style sync=.8 harm=.6 bite=1 mood=.375)\n&limp over=&key step=8n 0 ~ 4 ~ 3 2 0\n```\n\nThe tonic, the fifth, then a run down to the tonic: short notes in 7/8's 2 + 2 + 3, the last group the long one.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 7/8: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&limp`), so `use &limp` takes it; a form reads it as its `&call` (`&call step=8n &limp`), the line the form moves and answers.\n\nAt 7/8's point (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&limp from &key`. `&limp from limp &key` takes a copy of it, `&key` its main argument.\n","motifs/27-dancer":"---\nid: dancer\nsource: seed\n---\n\n```cells\n&dancer from &key style=&(map=style sync=.6 harm=.9 bite=.8 mood=.5)\n&dancer over=&key step=8n 0 ~ 2 4 ~ 5 4 2 1 0\n```\n\nTen eighths as 3 + 3 + 2 + 2: a leap up to the sixth in the threes, then stepping home in the twos.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 10/8: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&dancer`), so `use &dancer` takes it; a form reads it as its `&call` (`&call step=8n &dancer`), the line the form moves and answers.\n\nAt 10/8's point (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&dancer from &key`. `&dancer from dancer &key` takes a copy of it, `&key` its main argument.\n","motifs/28-shuffle":"---\nid: shuffle\nsource: seed\n---\n\n```cells\n&shuffle from &key style=&(map=style sync=.7 harm=.6 bite=0 mood=.825)\n&shuffle over=&key step=8n 0@2 2 3@2 4 4@2 2 0@2 ~\n```\n\nLong, short four times over the bar's four beats: the tonic, the third, the fourth, the fifth and back, a slow blues shuffle in 12/8.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 12/8: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&shuffle`), so `use &shuffle` takes it; a form reads it as its `&call` (`&call step=8n &shuffle`), the line the form moves and answers.\n\nAt 12/8's point (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&shuffle from &key`. `&shuffle from shuffle &key` takes a copy of it, `&key` its main argument.\n","motifs/29-march":"---\nid: march\nsource: seed\n---\n\n```cells\n&march from &key style=(&(map=style sync=0 harm=.1 bite=.6 mood=.45) | &march)\n&march over=&key step=8n 4 4 0 ~\n```\n\nThe fifth twice, then the tonic, and a rest: a march's call, two beats to the bar.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 2/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&march`), so `use &march` takes it; a form reads it as its `&call` (`&call step=8n &march`), the line the form moves and answers.\n\nAt 2/4's point (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&march from &key`. `&march from march &key` takes a copy of it, `&key` its main argument.\n\n**At March's point too** (#542), weight 1, so the style finds it first.\n","motifs/30-fanfare":"---\nid: fanfare\nsource: seed\n---\n\n```cells\n&fanfare from &key style=&(map=style sync=.2 harm=.6 bite=.9 mood=.6)\n&fanfare over=&key step=8n 0 0 0 2@2 4@2 ~\n```\n\nThe tonic three times, then the third and the fifth held: a fanfare's call, in two half-note beats.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4 alla breve: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&fanfare`), so `use &fanfare` takes it; a form reads it as its `&call` (`&call step=8n &fanfare`), the line the form moves and answers.\n\nAt 4/4 alla breve's point (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&fanfare from &key`. `&fanfare from fanfare &key` takes a copy of it, `&key` its main argument.\n","motifs/31-question":"---\nid: question\nsource: seed\n---\n\n```cells\n&question from &key style=&(map=style sync=.75 harm=.35 bite=.65)\n&question over=&key step=8n 0 1 2@2 4@4\n```\n\nUp by step to the third, then a leap to the fifth held half the bar: a phrase that ends open, asking for an answer.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&question`), so `use &question` takes it; a form reads it as its `&call` (`&call step=8n &question`), the line the form moves and answers.\n\nWeight 1, as the facet `motif`, where call and answer is (below).\n\n**Its signature** (decision 065): `&question from &key`. `&question from question &key` takes a copy of it, `&key` its main argument.\n\n**Where it is found** (#540): where call and answer's idiom is (its form's point, #655: offbeat, little harmony, struck; naming no mood), since it is a call. It stood at the centre, `.5 .5 .5 .5`, for \"any style\".\n","motifs/32-reply":"---\nid: reply\nsource: seed\n---\n\n```cells\n&reply from &key style=&(map=style sync=.5 harm=.5 bite=.5 mood=.45)\n&reply over=&key step=8n 4 3 2@2 0@4\n```\n\nDown by step from the fifth to the third, then home to the tonic held half the bar: the closed answer to `question`. General-purpose.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&reply`), so `use &reply` takes it; a form reads it as its `&call` (`&call step=8n &reply`), the line the form moves and answers.\n\nAt the centre, 0.2 lower in energy (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&reply from &key`. `&reply from reply &key` takes a copy of it, `&key` its main argument.\n","motifs/33-arpeggio":"---\nid: arpeggio\nsource: seed\n---\n\n```cells\n&arpeggio from &key style=&(map=style sync=.5 harm=.3 bite=.5 mood=.5)\n&arpeggio over=&key step=8n 0 2 4 7 4 2 0 ~\n```\n\nUp the triad to the octave and back down: the plainest line a chord gives. General-purpose, for plainer harmony.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&arpeggio`), so `use &arpeggio` takes it; a form reads it as its `&call` (`&call step=8n &arpeggio`), the line the form moves and answers.\n\nAt the centre, 0.2 lower in harmony (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&arpeggio from &key`. `&arpeggio from arpeggio &key` takes a copy of it, `&key` its main argument.\n","motifs/34-run":"---\nid: run\nsource: seed\n---\n\n```cells\n&run from &key style=&(map=style sync=.5 harm=.7 bite=.5 mood=.5)\n&run over=&key step=8n 0 1 2 3 4 5 6 7\n```\n\nThe scale from the tonic to the octave, one note an eighth: in each mode it walks that mode. General-purpose, for richer harmony.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&run`), so `use &run` takes it; a form reads it as its `&call` (`&call step=8n &run`), the line the form moves and answers.\n\nAt the centre, 0.2 higher in harmony (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&run from &key`. `&run from run &key` takes a copy of it, `&key` its main argument.\n","motifs/35-neighbour":"---\nid: neighbour\nsource: seed\n---\n\n```cells\n&neighbour from &key style=&(map=style sync=.5 harm=.5 bite=.3 mood=.5)\n&neighbour over=&key step=8n 0 1 0 -1 0@4\n```\n\nThe tonic, the note above, the tonic, the note below, and the tonic held: the neighbour notes round one pitch. General-purpose, legato.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&neighbour`), so `use &neighbour` takes it; a form reads it as its `&call` (`&call step=8n &neighbour`), the line the form moves and answers.\n\nAt the centre, 0.2 lower in articulation (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&neighbour from &key`. `&neighbour from neighbour &key` takes a copy of it, `&key` its main argument.\n","motifs/36-leap":"---\nid: leap\nsource: seed\n---\n\n```cells\n&leap from &key style=&(map=style sync=.5 harm=.5 bite=.7 mood=.65)\n&leap over=&key step=8n 0@2 4@2 3 2 1 0\n```\n\nThe tonic, a leap to the fifth, then stepping back down the scale: a leap balanced by steps. General-purpose, short notes.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&leap`), so `use &leap` takes it; a form reads it as its `&call` (`&call step=8n &leap`), the line the form moves and answers.\n\nAt the centre, 0.2 higher in articulation (#369), weight 1, as the facet `motif`.\n\n**Its signature** (decision 065): `&leap from &key`. `&leap from leap &key` takes a copy of it, `&key` its main argument.\n","motifs/37-wail":"---\nid: wail\nsource: seed\n---\n\n```cells\n&wail from &key style=[&spooky + &(map=style bite=-.03)]\n&wail over=&key step=8n 4@3 3#@2 3@3\n```\n\nA held note that sags: the fifth held, then a semitone lower and a semitone lower again, as a ghost's moan bends down (A, G♯, G in D harmonic minor).\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&wail`), so `use &wail` takes it; a form reads it as its `&call` (`&call step=8n &wail`), the line the form moves and answers.\nNear Spooky's point (sync .2, harm .9, bite .3, mood .3; yggi/jambot#517), 0.03 lower in bite (#674: its energy offset, #572, would put it on `lament`'s point, 0.05 lower; its articulation above `lament`'s keeps them apart, as on the old axes), weight 1, as the facet `motif`: one of the ghost-house idioms, a gesture of the genre and no quotation of any tune.\n\n**Its signature** (decision 065): `&wail from &key`. `&wail from wail &key` takes a copy of it, `&key` its main argument.\n","motifs/38-haunt":"---\nid: haunt\nsource: seed\n---\n\n```cells\n&haunt from &key style=&(map=style sync=.15 harm=.9 bite=.25 mood=.3)\n&haunt over=&key step=8n 2 4 6 9 6 4 2@2\n```\n\nThe augmented triad on the third, up and back: the third, the fifth, the seventh, the third an octave up, and down again, each step a major third, so no note sounds like home. It is augmented only over a key that raises its seventh: in D harmonic minor it is F A C♯ F C♯ A F; over aeolian (D minor) the seventh is C, and it is a plain major triad, F A C. The line writes degrees (2 4 6), so the raise is the key's, not the line's. It is also `arpeggio`'s shape two degrees up (`0 2 4 7 4 2 0 ~`), its last note held where the arpeggio rests; the two are told apart by the recogniser (each is recognised as itself at distance 0), and `haunt` is placed for Spooky, where the key is harmonic minor.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&haunt`), so `use &haunt` takes it; a form reads it as its `&call` (`&call step=8n &haunt`), the line the form moves and answers.\nNear Spooky's point (sync .2, harm .9, bite .3, mood .3; yggi/jambot#517), 0.05 lower in sync and bite, weight 1, as the facet `motif`: one of the ghost-house idioms, a gesture of the genre and no quotation of any tune.\n\n**Its signature** (decision 065): `&haunt from &key`. `&haunt from haunt &key` takes a copy of it, `&key` its main argument.\n","motifs/39-lament":"---\nid: lament\nsource: seed\n---\n\n```cells\n&lament from &key style=&(map=style sync=.2 harm=.9 bite=.25 mood=.3)\n&lament over=&key step=8n 4 3# 3 2# 2 1 0@2\n```\n\nA chromatic descent from the fifth to the tonic, semitone by semitone where the key allows (A G♯ G F♯ F E D in D harmonic minor): the lament's falling line, made to creep.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&lament`), so `use &lament` takes it; a form reads it as its `&call` (`&call step=8n &lament`), the line the form moves and answers.\nNear Spooky's point (sync .2, harm .9, bite .3, mood .3; yggi/jambot#517), 0.05 lower in bite, weight 1, as the facet `motif`: one of the ghost-house idioms, a gesture of the genre and no quotation of any tune.\n\n**Its signature** (decision 065): `&lament from &key`. `&lament from lament &key` takes a copy of it, `&key` its main argument.\n","motifs/40-peek":"---\nid: peek\nsource: seed\n---\n\n```cells\n&peek from &key style=[&spooky + &(map=style sync=.1)]\n&peek over=&key step=8n ~ 0 1b 0 ~ ~ -1 0\n```\n\nSomething peeks and hides: a rest, the tonic and the flat second above it and back, a silence, then the leading note below and the tonic (D E♭ D, C♯ D): the semitones on either side of home, the boo that comes when the back is turned.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&peek`), so `use &peek` takes it; a form reads it as its `&call` (`&call step=8n &peek`), the line the form moves and answers.\nIts two rests are written apart (`~ ~`), not held (`~@2`), which plays the same: cells' vary reads no line with a held rest, so it would offer no variation of it, and the recogniser no answer.\nNear Spooky's point (sync .2, harm .9, bite .3, mood .3; yggi/jambot#517), 0.1 higher in sync (its bite Spooky's own: the energy offset of #572 its prose once named isn't in its numbers, which are kept), weight 1, as the facet `motif`: one of the ghost-house idioms, a gesture of the genre and no quotation of any tune.\n\n**Its signature** (decision 065): `&peek from &key`. `&peek from peek &key` takes a copy of it, `&key` its main argument.\n","motifs/47-rave-hook":`---
id: raveHook
source: seed
lifted: yggi/cells examples/hypercell.md @ 014c4c73
---

\`\`\`cells
&raveHook from &key style=&happyHardcore
&raveHook over=&key step=8n 11!2 13 11 10 9 10@2
\`\`\`

The hook of [Hypercell](../../examples/hypercell.md), its first bar: an upper note struck twice, a leap a third up, and down by step to rest a beat. The example writes it in semitones over C; here it is in the degrees of a minor key, so it sits in any key it is given.

At Happy hardcore's point (sync .25, harm .45, bite .8, mood .9), weight 1, as the facet \`motif\` (#572).
`,"motifs/48-sequencer":`---
id: sequencer
source: seed
lifted: yggi/cells examples/zell.md @ 014c4c73
---

\`\`\`cells
&sequencer from &key style=&elektro
&sequencer over=&key step=8n 0 2 4 7 0 2 4 7
\`\`\`

The sequencer arpeggio of [Zelluläre Aktivität](../../examples/zell.md): the triad and its octave, up, twice a bar in eighths, the sequencer's figure (the example runs it in sixteenths, four times a bar; a motif is a bar of eighths, as every form reads it).

At Elektro's point (sync .15, harm .5, bite .85, mood .45), weight 1, as the facet \`motif\` (#572).
`,"motifs/49-melodie":`---
id: melodie
source: seed
lifted: yggi/cells examples/zell.md @ 014c4c73
---

\`\`\`cells
&melodie from &key style=&(map=style sync=.15 harm=.5 bite=.75 mood=.45)
&melodie over=&key step=8n 4@2 2 1 0@4
\`\`\`

The melody of [Zelluläre Aktivität](../../examples/zell.md), its first bar: the fifth held, down by step to the tonic, held half the bar, plain over the arpeggio.

Near Elektro's point, 0.1 lower in bite (sync .15, harm .5, bite .75, mood .45), weight 1, as the facet \`motif\`, so a query there finds \`sequencer\` first and this one 0.05 away (#572).
`,"motifs/50-ghost-phrase":`---
id: ghostPhrase
source: seed
lifted: yggi/cells examples/ghosts.md @ a8de625f
---

\`\`\`cells
&ghostPhrase from &key style=&darkAmbient
&ghostPhrase over=&key step=8n 0 4 3 ~ 7 5 ~ ~
\`\`\`

The piano's phrase of [Ghost-Cells](../../examples/ghosts.md): the tonic, the fifth, the fourth, the octave and the sixth, with rests between. The example plays it seven eighths long over a bar of eight, so it comes round a step later each bar; as a motif it is one bar of eighths, its eighth a rest, as every form reads one.

At Dark ambient's point (sync .35, harm .15, bite .4, mood .1), weight 1, as the facet \`motif\` (#572).
`,"motifs/51-royal-theme":`---
id: royalTheme
source: seed
lifted: yggi/cells examples/ricercar.md @ 3504291b
---

\`\`\`cells
&royalTheme from &key style=&baroque
&royalTheme over=&key step=8n 0@2 2@2 4@2 5@2
\`\`\`

The King's theme of [Ricercar](../../examples/ricercar.md), its first bar: the tonic, the third, the fifth and the sixth, a quarter each, rising, the subject Frederick the Great gave Bach for the *Musical Offering*. Public domain.

At Baroque's point (sync 0.15, harm 0.8, bite 0.5, mood 0.85), weight 1, as the facet \`motif\` (#542).
`,"motifs/52-blues-riff":`---
id: bluesRiff
source: seed
lifted: yggi/cells examples/jazz.md @ b3c0acea
---

\`\`\`cells
&bluesRiff from &key style=&bluesShuffle
&bluesRiff over=&key step=8n 0 2 3 4 ~ 6 4 ~
\`\`\`

The riff of [Swing blues](../../examples/jazz.md), its first bar: up from the tonic to the fifth, a leap to the seventh and back. The example plays it on the blues scale, its blue notes included; here it is in the key's degrees, so a mixolydian key gives it its flat seventh.

At Blues shuffle's point (sync 0.65, harm 0.55, bite 0.45, mood 0.65), weight 1, as the facet \`motif\` (#542).
`,"motifs/53-drunken-sailor":`---
id: drunkenSailor
source: seed
lifted: yggi/cells examples/sailor.md @ 014c4c73
---

\`\`\`cells
&drunkenSailor from &key style=&seaShanty
&drunkenSailor over=&key step=8n 4 4 4 4 4 4 0 2
\`\`\`

The tune of [Drunken Sailor](../../examples/sailor.md), its first bar: the fifth struck six times, *what shall we do with the*, then down to the tonic and up a third. A traditional sea shanty, public domain, in its dorian key.

At Sea shanty's point (sync 0.1, harm 0.25, bite 0.7, mood 0.65), weight 1, as the facet \`motif\` (#542).
`,"motifs/54-korobeiniki":`---
id: korobeinikiBar
source: seed
lifted: yggi/cells examples/korobeiniki.md @ a8de625f
---

\`\`\`cells
&korobeinikiBar from &key style=&chiptune
&korobeinikiBar over=&key step=8n 7@2 2 3 5@2 3 2
\`\`\`

The tune of [Korobeiniki](../../examples/korobeiniki.md), its first bar: the octave held, a leap down to the third, up by step to the fifth and back. A Russian folk song, public domain, known to many from a falling-blocks video game.

At Chiptune's point (sync 0.3, harm 0.7, bite 1, mood 0.55), weight 1, as the facet \`motif\` (#542).
`,"motifs/55-guajeo":"---\nid: guajeo\nsource: seed\n---\n\n```cells\n&guajeo from &key style=&salsa\n&guajeo over=&key step=8n ~ 2 4 ~ 2 4 ~ 7\n```\n\nA guajeo, the piano's ostinato in a montuno: the third and the fifth off the beat, twice, and the octave on the last off-beat, every downbeat left out.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&guajeo`), so `use &guajeo` takes it; a form reads it as its `&call` (`&call step=8n &guajeo`), the line the form moves and answers.\n\nAt Salsa's point (sync 0.9, harm 0.5, bite 0.7, mood 0.75), weight 1, as the facet `motif` (#542).\n\n**Its signature** (decision 065): `&guajeo from &key`. `&guajeo from guajeo &key` takes a copy of it, `&key` its main argument.\n","motifs/56-smoke":"---\nid: smoke\nsource: seed\n---\n\n```cells\n&smoke from &key style=&tripHop\n&smoke over=&key step=8n 4@3 3 2@2 0 ~\n```\n\nA slow line falling through the minor key, the fifth held, then the fourth, the third and the tonic, and a breath: trip-hop's sung lament.\nIt is a line of degrees of the key (`over=&key`), in eighths, one bar of 4/4: its hole is `&key`, and it taps the host's meter (`step=8n`), with no `&bar`, no voice and no card (#291).\nIts head is named for it (`&smoke`), so `use &smoke` takes it; a form reads it as its `&call` (`&call step=8n &smoke`), the line the form moves and answers.\n\nAt Trip-hop's point (sync 0.7, harm 0.2, bite 0.2, mood 0.25), weight 1, as the facet `motif` (#542).\n\n**Its signature** (decision 065): `&smoke from &key`. `&smoke from smoke &key` takes a copy of it, `&key` its main argument.\n","performers/01-drums":"---\nid: drums_performer\nsource: seed\n---\n\n```cells\n&drums, &drumsOut from (&kit, &drumsDrive) &drumlines style=(&(map=style sync=.3 harm=.45 bite=.55) | &(map=style sync=.12 harm=0 bite=1) | &(map=style sync=.35 harm=.55 bite=.65) | &(map=style sync=.05 harm=.3 bite=0) | &(map=style sync=.5 harm=.75 bite=.35) | &(map=style sync=1 harm=.12 bite=.85) | &(map=style sync=.75 harm=.85 bite=.45) | &(map=style sync=.35 harm=1 bite=.3))\n&bd, &rim, &sd, &cp, &lt, &hh, &ph, &mt, &oh, &ht, &cr, &rd, &claves from gm_kit\n&kit &bd &rim &sd &cp &lt &hh &ph &mt &oh &ht &cr &rd &claves\n&drumsOut play=&drumlines level=&drumsDrive*&drumsDrive &kit\n&drums map=role &drumsOut\n&drumsDrive map=amp 1\n```\n\nThe drummer (decisions 058 and 061, #287): a gate, `&drumsOut` (named as Jambot's section text names its gates), whose role is `drums` (`&drums map=role &drumsOut`), playing the part `&drumlines` on 13 of the General MIDI kit's voices, which it takes by name.\nThe part is a stack of lines, one per role, as Jambot's section text writes its drums (yggi/jambot `packages/score/src/section-text.ts` @ 24a528b, `drumLines`): `&drumlines [&kick, &backbeat, &fill, &ghost, &hat, &euclid * &euclidLevel]`.\nA gate plays a stack line by line, each as if it were its one line, so every hit still says which line struck it (`kit:voices:kick:…`), the drum role the feel reads (`contracts/feel` v1.1).\nEach line names its own voices, and a hit its level either way, as Strudel has it: its own gain (`&bd:0:.645 ~ ~ &bd`, `s(\"bd:0:.645 ~ ~ bd\")`), or the line times a line of levels in the stack (`&euclid * &euclidLevel`, `s(\"rim(7,16)\").gain(\"…\")`), read at each note's written step, so a straight Euclid under a swung meter keeps its levels, and a number (`&clave * .5`). So the drummer has no level of its own, and its one hole is the score's: `&drumlines`.\nIts kit is the drummer's own set-up of those 13 voices, the kick, the side stick, the snare, the clap, three toms, the closed, pedal and open hats, the crash, the ride and the claves, a table (`&kit`): a line that strikes a voice the kit doesn't hold is an error.\n\nAssociated as the facet `performer` at each of Jambot's eight presets' points (`styles`), at weight 1: every preset's section text plays its drums the same way, on these 13 voices on channel 10, so the eight share this one drummer, and what a preset's drums sound like is its lines, not its player.\n\n**Its signature** (decision 065): `&drums, &drumsOut from (&kit, &drumsDrive) &drumlines`. `&drums from drums_performer &groove` takes a copy of it, `&drumlines` its main argument; `&kit` an optional parameter, its line its default (`\"drums_performer\"(kit=…)`).\n\n**Its drive** (decision 096): `&drumsDrive`, an optional parameter, its default 1, a factor of every hit on the velocity's scale: the gate's level reads it twice (`level=…*&drumsDrive*&drumsDrive`), since MIDI out sends a level's square root as its velocity (`velocityOf`). The band passes it, a sum of the score's `&intensity` (`fragments/bands/01-band.md`), so a section's intensity scales every hit as Jambot's dynamics scale it.\n","performers/02-bass":"---\nid: bass_performer\nsource: seed\n---\n\n```cells\n&bass, &bassOut from (&bassLevel, &bassV, &style, &bassDrive) &bassline style=(&(map=style sync=.3 harm=.45 bite=.55) | &(map=style sync=.12 harm=0 bite=1) | &(map=style sync=.35 harm=.55 bite=.65) | &(map=style sync=.05 harm=.3 bite=0) | &(map=style sync=.5 harm=.75 bite=.35) | &(map=style sync=1 harm=.12 bite=.85) | &(map=style sync=.75 harm=.85 bite=.45) | &(map=style sync=.35 harm=1 bite=.3))\n&bassV from bass(style=&style)\n&bassOut play=&bassline^$-12 level=&bassLevel*&bassDrive*&bassDrive &bassV\n&bass map=role part=bass &bassOut\n&bassLevel map=amp .8\n&bassDrive map=amp 1\n&style map=style sync=.5 harm=.5 bite=.5 mood=.5\n```\n\nThe bass player (decisions 058 and 061): a gate, `&bassOut` (Jambot's section text's name for it), whose role is `bass` (`&bass map=role &bassOut`), playing the part `&bassline` on the `bass` instrument an octave down.\nThe instrument holds the register, `&bassV loop=C2`, and Jambot's section text sounds its bass at C1 (`PIN_VOICES.bass`, yggi/jambot `packages/score/src/section-text.ts` @ 24a528b), so the gate moves the part 12 grid steps down (`^$-12`), and the bass sends the MIDI notes it sends today.\nIts two inputs are the score's (decision 065: the line its main parameter, the level an optional one, one level of .8 by default): `&bassline`, the line (degrees over the chord in force or the key, held and shared as the section text writes them), and `&bassLevel`, its velocities as written: a line of levels (`map=amp step=16n`), or one level where they are all one (`&bassLevel map=amp .8`).\n\nAssociated as the facet `performer` at each of Jambot's eight presets' points (`styles`), at weight 1: every preset's section text plays this part the same way (yggi/jambot `packages/score/src/section-text.ts` @ 24a528b: one voice, one register and one channel for all eight), so the eight share this one performer, and what a preset sounds like is its parts, not its players.\n\n**Its signature** (decision 065): `&bass, &bassOut from (&bassLevel, &bassV, &style, &bassDrive) &bassline`. `&bass from bass_performer &line` takes a copy of it, `&bassline` its main argument; `&bassLevel` an optional parameter, its line its default (`\"bass_performer\"(bassLevel=…)`).\nIts instrument and the style it plays at are optional parameters too (decision 075, #560): `&bassV` its default `&bassV from bass(style=&style)`, the `bass` instrument, and `&style` the centre of style space. A piece passes its own (`bass_performer(bassV=&bassV, style=&style)`), where it took them by their names before; Migrate writes it.\n\n**Its drive** (decision 096): `&bassDrive`, an optional parameter, its default 1, a factor of its levels on the velocity's scale: the gate's level reads it twice (`level=…*&bassDrive*&bassDrive`), since MIDI out sends a level's square root as its velocity (`velocityOf`). The band passes it, a sum of the score's `&intensity` (`fragments/bands/01-band.md`), so a section's intensity scales its levels as Jambot's dynamics scale it.\n","performers/03-pad":"---\nid: pad_performer\nsource: seed\n---\n\n```cells\n&pad, &padOut from (&padLevel, &padV, &style) &padline style=(&(map=style sync=.3 harm=.45 bite=.55) | &(map=style sync=.12 harm=0 bite=1) | &(map=style sync=.35 harm=.55 bite=.65) | &(map=style sync=.05 harm=.3 bite=0) | &(map=style sync=.5 harm=.75 bite=.35) | &(map=style sync=1 harm=.12 bite=.85) | &(map=style sync=.75 harm=.85 bite=.45) | &(map=style sync=.35 harm=1 bite=.3))\n&padV from pad(style=&style)\n&padOut play=&padline level=&padLevel &padV\n&pad map=role part=pad &padOut\n&padLevel map=amp .8\n&style map=style sync=.5 harm=.5 bite=.5 mood=.5\n```\n\nThe pad player (decisions 058 and 061): a gate, `&padOut` (Jambot's section text's name for it), whose role is `pad` (`&pad map=role &padOut`), playing the part `&padline` on the `pad` instrument, at its register (`&padV loop=C3`, where Jambot's section text sounds its comp: `PIN_VOICES.comp`, yggi/jambot `packages/score/src/section-text.ts` @ 24a528b), so with no move.\nIts two inputs are the score's (decision 065: the line its main parameter, the level an optional one, one level of .8 by default): `&padline`, the line, and `&padLevel`, its velocities as written, a line of levels or one level.\n\nAssociated as the facet `performer` at each of Jambot's eight presets' points (`styles`), at weight 1: every preset's section text plays this part the same way (yggi/jambot `packages/score/src/section-text.ts` @ 24a528b: one voice, one register and one channel for all eight), so the eight share this one performer, and what a preset sounds like is its parts, not its players.\n\n**Its signature** (decision 065): `&pad, &padOut from (&padLevel, &padV, &style) &padline`. `&pad from pad_performer &line` takes a copy of it, `&padline` its main argument; `&padLevel` an optional parameter, its line its default (`\"pad_performer\"(padLevel=…)`).\nIts instrument and the style it plays at are optional parameters too (decision 075, #560): `&padV` its default `&padV from pad(style=&style)`, the `pad` instrument, and `&style` the centre of style space. A piece passes its own (`pad_performer(padV=&padV, style=&style)`), where it took them by their names before; Migrate writes it.\n","performers/04-stab":"---\nid: stab_performer\nsource: seed\n---\n\n```cells\n&stab, &stabOut from (&stabLevel, &keysV, &style, &stabDrive) &stabline style=(&(map=style sync=.3 harm=.45 bite=.55) | &(map=style sync=.12 harm=0 bite=1) | &(map=style sync=.35 harm=.55 bite=.65) | &(map=style sync=.05 harm=.3 bite=0) | &(map=style sync=.5 harm=.75 bite=.35) | &(map=style sync=1 harm=.12 bite=.85) | &(map=style sync=.75 harm=.85 bite=.45) | &(map=style sync=.35 harm=1 bite=.3))\n&keysV from keys(style=&style)\n&stabOut play=&stabline level=&stabLevel*&stabDrive*&stabDrive &keysV\n&stab map=role part=stab &stabOut\n&stabLevel map=amp .8\n&stabDrive map=amp 1\n&style map=style sync=.5 harm=.5 bite=.5 mood=.5\n```\n\nThe stab player (decisions 058 and 061): a gate, `&stabOut` (Jambot's section text's name for it), whose role is `stab` (`&stab map=role &stabOut`), playing the part `&stabline` on the `keys` instrument, at its register (`&keysV loop=C3`, where Jambot's section text sounds its comp: `PIN_VOICES.comp`, yggi/jambot `packages/score/src/section-text.ts` @ 24a528b), so with no move.\nIts two inputs are the score's (decision 065: the line its main parameter, the level an optional one, one level of .8 by default): `&stabline`, the line, and `&stabLevel`, its velocities as written, a line of levels or one level. Jambot sends the pad and the stab on one channel, 3: the score's card puts both gates in one entry (`[&padOut, &stabOut]`).\n\nAssociated as the facet `performer` at each of Jambot's eight presets' points (`styles`), at weight 1: every preset's section text plays this part the same way (yggi/jambot `packages/score/src/section-text.ts` @ 24a528b: one voice, one register and one channel for all eight), so the eight share this one performer, and what a preset sounds like is its parts, not its players.\n\n**Its signature** (decision 065): `&stab, &stabOut from (&stabLevel, &keysV, &style, &stabDrive) &stabline`. `&stab from stab_performer &line` takes a copy of it, `&stabline` its main argument; `&stabLevel` an optional parameter, its line its default (`\"stab_performer\"(stabLevel=…)`).\nIts instrument and the style it plays at are optional parameters too (decision 075, #560): `&keysV` its default `&keysV from keys(style=&style)`, the `keys` instrument, and `&style` the centre of style space. A piece passes its own (`stab_performer(keysV=&keysV, style=&style)`), where it took them by their names before; Migrate writes it.\n\n**Its drive** (decision 096): `&stabDrive`, an optional parameter, its default 1, a factor of its levels on the velocity's scale: the gate's level reads it twice (`level=…*&stabDrive*&stabDrive`), since MIDI out sends a level's square root as its velocity (`velocityOf`). The band passes it, a sum of the score's `&intensity` (`fragments/bands/01-band.md`), so a section's intensity scales its levels as Jambot's dynamics scale it.\n","performers/05-lead":"---\nid: lead_performer\nsource: seed\n---\n\n```cells\n&lead, &leadOut from (&leadLevel, &leadV, &style) &leadline style=(&(map=style sync=.3 harm=.45 bite=.55) | &(map=style sync=.12 harm=0 bite=1) | &(map=style sync=.35 harm=.55 bite=.65) | &(map=style sync=.05 harm=.3 bite=0) | &(map=style sync=.5 harm=.75 bite=.35) | &(map=style sync=1 harm=.12 bite=.85) | &(map=style sync=.75 harm=.85 bite=.45) | &(map=style sync=.35 harm=1 bite=.3))\n&leadV from lead(style=&style)\n&leadOut play=&leadline level=&leadLevel &leadV\n&lead map=role part=lead &leadOut\n&leadLevel map=amp .8\n&style map=style sync=.5 harm=.5 bite=.5 mood=.5\n```\n\nThe lead player (decisions 058 and 061): a gate, `&leadOut` (Jambot's section text's name for it), whose role is `lead` (`&lead map=role &leadOut`), playing the part `&leadline` on the `lead` instrument, at its register (`&leadV loop=C4`, where Jambot's section text sounds its lead: `PIN_VOICES.lead`, yggi/jambot `packages/score/src/section-text.ts` @ 24a528b), so with no move.\nIts two inputs are the score's (decision 065: the line its main parameter, the level an optional one, one level of .8 by default): `&leadline`, the line (degrees over the melodic scale or the key), and `&leadLevel`, its velocities as written, a line of levels or one level.\n\nAssociated as the facet `performer` at each of Jambot's eight presets' points (`styles`), at weight 1: every preset's section text plays this part the same way (yggi/jambot `packages/score/src/section-text.ts` @ 24a528b: one voice, one register and one channel for all eight), so the eight share this one performer, and what a preset sounds like is its parts, not its players.\n\n**Its signature** (decision 065): `&lead, &leadOut from (&leadLevel, &leadV, &style) &leadline`. `&lead from lead_performer &line` takes a copy of it, `&leadline` its main argument; `&leadLevel` an optional parameter, its line its default (`\"lead_performer\"(leadLevel=…)`).\nIts instrument and the style it plays at are optional parameters too (decision 075, #560): `&leadV` its default `&leadV from lead(style=&style)`, the `lead` instrument, and `&style` the centre of style space. A piece passes its own (`lead_performer(leadV=&leadV, style=&style)`), where it took them by their names before; Migrate writes it.\n","processors/01-chord-root":"---\nid: chord_root\nsource: seed\n---\n\n```cells\n&root from &in\n&root over=&in gaps step=&in 0\n```\n\nThe root of the chord in force: the first tone it was struck with, once at each change of it, a rest where nothing is held (`gaps`).\n\nA sequencer plays over it. There it bends the hits and starts none of its own, which its copy says: `&root hold=1 from chord_root &in`, as `step_sequencer` and `euclid_sequencer` write it.\n\n**Takes a harmony**, a line of notes or chords, and gives a line: `through chord_root` on a voice, or `&x from chord_root &chords`, played `&x * &voice`.\n\nThe facet `processor`, with no style: taken by its name (decisions 090, 150).\n","processors/02-harmonizer":'---\nid: harmonizer\nsource: seed\n---\n\n```cells\n&chord from (&key, &shape, &each) &in\n&chord over=&key on=&in step=&in each=&each &shape\n&key scale(ionian)\n&shape free([0,2,4])\n&each free(0, 0..1, "lowest each", label="chord on")\n```\n\nA chord of the key on the note held (`on=&in`, #1221): the degrees of `&shape` counted from it, struck at each change.\n\n**Its arguments:** `key`, the scale it reads (C major); `shape`, the chord as degrees, a braid left free (`[0,2,4]` a triad, `[0,2,4,6]` a seventh); `each`, 0 for one chord on the lowest note held, 1 for one on every note (#1245).\n\nIt leads no voices and turns no chord: those are `voice_leading` and `voicing`, after it. A copy may lead by itself with the word on its line, `&chord lead=1 from harmonizer &in`.\n\n**Takes a harmony**, a line of notes or chords, and gives a line: `through harmonizer` on a voice, or `&x from harmonizer &chords`, played `&x * &voice`.\n\nThe facet `processor`, with no style: taken by its name (decisions 090, 150).\n',"processors/03-voice-leading":"---\nid: voice_leading\nsource: seed\n---\n\n```cells\n&led from &in\n&led step=&in lead &in\n```\n\nEach chord as it comes, each of its tones in the octave that moves the voices least from the chord before (`lead`, #1243). The first chord plays as written.\n\nIt knows no key and no shape: any chords go in, a harmony's, `harmonizer`'s or the keys held.\n\n**Takes a harmony**, a line of notes or chords, and gives a line: `through voice_leading` on a voice, or `&x from voice_leading &chords`, played `&x * &voice`.\n\nThe facet `processor`, with no style: taken by its name (decisions 090, 150).\n","processors/04-voicing":'---\nid: voicing\nsource: seed\n---\n\n```cells\n&voiced from (&turn, &open) &in\n&voiced step=&in spread(invert(&in, &turn), &open)\n&turn free(1, -3..3, label="inversion")\n&open free(0, 0..2, label="spread")\n```\n\nA chord\'s tones moved by octaves (#1247): turned over `turn` times (`invert`: its lowest tone up an octave each time, or below 0 its highest down), then opened by `open` octaves (`spread`: every other tone up).\n\n**Takes a harmony**, a line of notes or chords, and gives a line: `through voicing` on a voice, or `&x from voicing &chords`, played `&x * &voice`.\n\nThe facet `processor`, with no style: taken by its name (decisions 090, 150).\n',"processors/05-arpeggiator":'---\nid: arpeggiator\nsource: seed\n---\n\n```cells\n&arp from (&clock, &gate, &order, &octaves, &gaps) &in\n&arp over=&in gaps=&gaps step=&clock legato=&gate figure(&order, &octaves)\n&clock step=4n*free(4, 1..8, label="rate") 0\n&gate free(.5, .1..1, label="gate")\n&order free(0, 0..4, "up down updown played pick", label="order")\n&octaves free(2, 1..4, label="octaves")\n&gaps free(1, 0..1, "latch gaps", label="latch")\n```\n\nThe chord in force played a note at a time.\n\n**Its arguments:** `clock`, a line it steps by (`clock=step=16n`; four a beat by default, the rate left free); `gate`, each note\'s share of its step; `order`, 0 up, 1 down, 2 up and down, 3 as played, 4 drawn (`figure`, #1219); `octaves`, how many it climbs, 1 to 8; `gaps`, 1 to rest where nothing is held, 0 to play on over the last chord.\n\n**Takes a harmony**, a line of notes or chords, and gives a line: `through arpeggiator` on a voice, or `&x from arpeggiator &chords`, played `&x * &voice`.\n\nThe facet `processor`, with no style: taken by its name (decisions 090, 150).\n',"processors/06-first-accent":`---
id: first_accent
source: seed
---

\`\`\`cells
&accent from &hits
&accent map=amp over=&levels hold step=&hits &hits.hit
&levels map=amp free(1 .6)
\`\`\`

A level for each hit of a line: the first of its lap at the first of \`&levels\`, every other at the last (#1261). It counts hits, not steps, so the accent stays on the first hit wherever a turn of the pattern puts it.

A line of levels, multiplied in: \`[(&root + &hits) * &accent * &voice]\`. More levels accent the hits after the first, \`first_accent(levels=1 .8 .6)\`.

**Takes a line of hits** and gives a line for another to read. It is a part to build with, not one for a voice's \`through\`.

The facet \`processor\`, with no style: taken by its name (decisions 090, 150).
`,"processors/07-lap-walk":"---\nid: lap_walk\nsource: seed\n---\n\n```cells\n&walk from (&amount, &seed) &hits\n&walk step=cycle(&hits) seed=&seed brown(16, &amount, 0..15)\n&amount free(.05, .01..1)\n&seed free(1, 0..99)\n```\n\nA whole number from 0 to 15 that takes a step each time a line comes round: a slow, drawn walk (`brown`), for an argument that moves at a pattern's lap (decision 143, point 3). `amount` is how far a step goes, a share of the range, and `seed` says which walk.\n\n`&rotation from lap_walk &hits` turns `&hits step=16n euclid(5, 16, &rotation)` a little each bar.\n\n**Takes a line of hits** and gives a line for another to read. It is a part to build with, not one for a voice's `through`.\n\nThe facet `processor`, with no style: taken by its name (decisions 090, 150).\n","processors/08-transposer":"---\nid: transposer\nsource: seed\n---\n\n```cells\n&moved from (&shift) &in\n&moved [&in * &shift]\n&shift hold step=1 free(0, -48..48)\n```\n\nWhat sounds, moved by `shift` semitones: the pitch held on the mix moves every voice in it (decision 006), each note keeping its start, its length and its level.\n\nA line may move it, `transposer(shift=&steps)`, with `hold` on it so that it starts no notes: `&steps hold step=1m 0 5`.\n\n**Takes what sounds**, a mix, and gives a mix: `through transposer` on a voice, or `&x from transposer [&tune * &voice]`.\n\nThe facet `processor`, with no style: taken by its name (decisions 090, 150).\n","processors/09-scale-lock":'---\nid: scale_lock\nsource: seed\n---\n\n```cells\n&locked from (&key, &snap) &in\n&locked over=&key snap=&snap [&in]\n&key scale(aeolian)\n&snap free(0, 0..3, "nearest down up off")\n```\n\nWhat sounds, each note moved onto the key (`snap=`, #1246). `key` is the scale (C minor), `snap` how: 0 to the nearest degree, a tie going down, 1 to the one below, 2 above, 3 off.\n\n**Takes what sounds**, a mix, and gives a mix: `through scale_lock` on a voice, or `&x from scale_lock [&tune * &voice]`.\n\nThe facet `processor`, with no style: taken by its name (decisions 090, 150).\n',"processors/10-tape-echo":"---\nid: tape_echo\nsource: seed\n---\n\n```cells\n&echo from (&time, &wet) &in\n&echo [&in, &back * &wet]\n&time step=free(150bpm, 40..600) 0\n&wet ramp free(.5, 0..1)\n&tape write=&in length=&time erase=free(.5, .1..1) tone=4500 drive=.3 hiss=.002\n&back read=&tape at=&time wander=.0005 wanderhz=.7\n```\n\nWhat sounds, and after it an echo of it from a loop of tape: `time` how long after (a rate, `time=step=8n.`; .4 s by default), `wet` how loud. Each pass under the head erases half of what is there (`erase`), so an echo comes back softer each time, and the tape wears it as it goes.\n\n**Takes what sounds**, a mix, and gives a mix: `through tape_echo` on a voice, or `&x from tape_echo [&tune * &voice]`.\n\nThe facet `processor`, with no style: taken by its name (decisions 090, 150).\n","processors/11-step-sequencer":"---\nid: step_sequencer\nsource: seed\n---\n\n```cells\n&steps from (&clock, &voice) &in\n&steps [&track]\n&clock step=4n*free(4, 1..8, label=\"rate\") 0\n&voice loop=C4\n&root hold=1 from chord_root &in\n&track from lane(clock=&clock, root=&root, voice=&voice)\n```\n\nA sequencer of one track over the chord in force: the seed's `lane` on the root `chord_root` gives, and nothing else.\n\nIts steps are the lane's braids, each left free, the copy's own controls (`&<name>_track_notes`, `_velocity`, `_gate`, `_chance`, `_ratchet`). `clock` is what steps it, sixteen steps of a sixteenth by default. A sequencer of several tracks is a `lane` each on one clock and one root ([processors.md](../../docs/language/processors.md#sequencer)).\n\n**Takes a harmony** and gives a mix, on its own voice: `through step_sequencer` on a voice, or `&x from step_sequencer(voice=&v) &chords`.\n\nThe facet `processor`, with no style: taken by its name (decisions 090, 150).\n","processors/12-euclid-sequencer":"---\nid: euclid_sequencer\nsource: seed\n---\n\n```cells\n&euclid from (&clock, &pulses, &rotation, &gate, &voice) &in\n&euclid [(&root + &hits) * &accent * &voice]\n&clock step=16n 0\n&pulses free(5, 0..16)\n&gate free(.5, .1..1, label=\"gate\")\n&voice loop=C4\n&hits step=&clock legato=&gate euclid(&pulses, 16, &rotation)\n&rotation from lap_walk &hits\n&root hold=1 from chord_root &in\n&accent from first_accent &hits\n```\n\n`pulses` hits spread as evenly as they go over 16 steps, on the root of the chord in force: a line of its own, `&hits`, and three small fragments. `chord_root` gives the note, `lap_walk` the pattern's turn at each lap, `first_accent` the levels.\n\n**Its arguments:** `clock`, a sixteenth a step; `pulses`; `rotation`, a number where the turn stays put (`rotation=0`), a line stepped at the lap where it moves; `gate`, each hit's share of its step. `voice` is the sound it plays on, the piece's own where it stands on a voice's `through`.\n\n**Takes a harmony** and gives a mix, on its own voice: `through euclid_sequencer` on a voice, or `&x from euclid_sequencer(voice=&v) &chords`.\n\nThe facet `processor`, with no style: taken by its name (decisions 090, 150).\n","rhythms/01-synth-pop-drums":"---\nid: synth_pop_drums\nsource: seed\nlifted: yggi/jambot packages/score/experiments/drums-in-cells.ts @ 327d6a8\n---\n\n```cells\n&kick, &backbeat, &fill, &ghost, &hat, &groove from (&bd, &sd, &hh) style=(&(map=style sync=.3 harm=.45 bite=.55) | &pop)\n&bd, &sd, &hh from gm_kit\n&kick, &backbeat, &fill, &ghost, &hat, &groove from (&bd, &sd, &hh) style=(&(map=style sync=.3 harm=.45 bite=.55) | &chiptune | &kinderlied | &seaShanty | &pop) facet=fill\n&kick role=kick step=16n &bd:0:.547833 ~ ~ ~ ~ ~ ~ ~ &bd:0:.536239 ~ ~ ~ ~ ~ ~ ~\n&backbeat role=backbeat step=16n ~ ~ ~ ~ &sd:0:.458553 ~ ~ ~ ~ ~ ~ ~ &sd:0:.469279 ~ ~ ~\n&fill role=fill step=16n ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ &sd:0:.161262 &sd:0:.303801 &sd:0:.386943\n&ghost role=ghost step=16n ~ ~ ~ ~ ~ ~ ~ &sd:0:.048608 ~ ~ ~ ~ ~ ~ ~ ~\n&hat role=hat step=16n ~ ~ ~ ~ &hh:0:.278319 ~ ~ ~ &hh:0:.270073 ~ ~ ~ &hh:0:.253953 ~ &hh:0:.201438 ~\n&groove [&kick, &backbeat, &fill, &ghost, &hat]\n```\n\nJambot's E31 bar for Synth-pop (yggi/jambot#317): the band's drum part as cells text, without its `&bar` line and its stand-in voices (`&bd s=white` …: the kit fills them, decision 054, rung 2) and its card (its mix is `&groove`, with no `map=midi(10)`: where its notes go is the workbench's and the drummer's, #291), so the host's `&bar`, written first, sets its meter and tempo. At Synth-pop's point, and at Pop's, its genre's (#947): a backbeat with eighths on the hat.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&bd`, `&sd`, `&hh`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&bd, &sd, &hh from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `synth_pop_drums(bd=&mine)`.\n\n**Its fill is found on its own** (#718): a second declaration places the groove as the facet `fill` too, at its own point and at chiptune, kinderlied, seaShanty, and at Pop, Synth-pop's genre (#947), so a query for a fill there returns it and a text takes its fill alone, by its head: `&fill from synth_pop_drums`. The groove itself plays its fill every bar, as Jambot's E31 bar wrote it (`&groove` holds `&fill`), which is why Jambot's band leaves it out (#718); a piece that wants it at a section's end takes the line alone and places it (`snare_run` says how).\n","rhythms/02-techno-drums":"---\nid: techno_drums\nsource: seed\nlifted: yggi/jambot packages/score/experiments/drums-in-cells.ts @ 327d6a8\n---\n\n```cells\n&kick, &backbeat, &fill, &hat, &groove from (&bd, &sd, &hh, &oh) style=&(map=style sync=.12 harm=0 bite=1)\n&bd, &sd, &hh, &oh from gm_kit\n&kick, &backbeat, &fill, &hat, &groove from (&bd, &sd, &hh, &oh) style=(&(map=style sync=.12 harm=0 bite=1) | &acid | &happyHardcore | &elektro) facet=fill\n&kick role=kick step=16n &bd:0:.763904 ~ ~ ~ &bd:0:.536239 ~ ~ ~ ~ ~ ~ ~ &bd:0:.524769 ~ ~ ~\n&backbeat role=backbeat step=16n ~ ~ ~ ~ &sd:0:.607663 ~ ~ ~ ~ ~ ~ ~ &sd:0:.696633 ~ ~ ~\n&fill role=fill step=16n ~ ~ ~ ~ ~ ~ ~ ~ &sd:0:.155 &sd:0:.201438 &sd:0:.261951 &sd:0:.321409 ~ &sd:0:.469279 &sd:0:.571393 &sd:0:.632463\n&hat role=hat step=16n &hh:0:.367599 &hh:0:.148862 &oh:0:.270073 &hh:0:.148862 &hh:0:.377209 &hh:0:.148862 &oh:0:.278319 &hh:0:.155 &hh:0:.367599 &hh:0:.148862 &oh:0:.278319 &hh:0:.148862 &hh:0:.377209 &hh:0:.148862 &oh:0:.270073 &hh:0:.148862\n&groove [&kick, &backbeat, &fill, &hat]\n```\n\nJambot's E31 bar for Techno (yggi/jambot#317): the band's drum part as cells text, without its `&bar` line and its stand-in voices (`&bd s=white` …: the kit fills them, decision 054, rung 2) and its card (its mix is `&groove`, with no `map=midi(10)`: where its notes go is the workbench's and the drummer's, #291), so the host's `&bar`, written first, sets its meter and tempo. At Techno's point.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&bd`, `&sd`, `&hh`, `&oh`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&bd, &sd, &hh, &oh from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `techno_drums(bd=&mine)`.\n\n**Its fill is found on its own** (#718): a second declaration places the groove as the facet `fill` too, at its own point and at acid, happyHardcore, elektro, so a query for a fill there returns it and a text takes its fill alone, by its head: `&fill from techno_drums`. The groove itself plays its fill every bar, as Jambot's E31 bar wrote it (`&groove` holds `&fill`), which is why Jambot's band leaves it out (#718); a piece that wants it at a section's end takes the line alone and places it (`snare_run` says how).\n","rhythms/03-deep-house-drums":"---\nid: deep_house_drums\nsource: seed\nlifted: yggi/jambot packages/score/experiments/drums-in-cells.ts @ 327d6a8\n---\n\n```cells\n&kick, &backbeat, &fill, &ghost, &hat, &groove from (&bd, &sd, &hh) style=&(map=style sync=.35 harm=.55 bite=.65)\n&bd, &sd, &hh from gm_kit\n&kick, &backbeat, &fill, &ghost, &hat, &groove from (&bd, &sd, &hh) style=&(map=style sync=.35 harm=.55 bite=.65) facet=fill\n&kick role=kick step=16n &bd:0:.595449 ~ ~ ~ ~ ~ ~ ~ &bd:0:.571393 ~ ~ ~ ~ ~ ~ ~\n&backbeat role=backbeat step=16n ~ ~ ~ ~ &sd:0:.502201 ~ ~ ~ ~ ~ ~ ~ &sd:0:.491103 ~ ~ ~\n&fill role=fill step=16n ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ &sd:0:.161262 &sd:0:.339513 &sd:0:.406783\n&ghost role=ghost step=16n ~ ~ ~ ~ ~ ~ ~ &sd:0:.048608 ~ ~ ~ ~ ~ ~ ~ ~\n&hat role=hat step=16n &hh:0:.321409 ~ &hh:0:.253953 ~ &hh:0:.303801 ~ ~ ~ &hh:0:.286689 ~ ~ ~ &hh:0:.261951 &hh:0:.094302 &hh:0:.230702 ~\n&groove [&kick, &backbeat, &fill, &ghost, &hat]\n```\n\nJambot's E31 bar for Deep house (yggi/jambot#317): the band's drum part as cells text, without its `&bar` line and its stand-in voices (`&bd s=white` …: the kit fills them, decision 054, rung 2) and its card (its mix is `&groove`, with no `map=midi(10)`: where its notes go is the workbench's and the drummer's, #291), so the host's `&bar`, written first, sets its meter and tempo. At Deep house's point.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&bd`, `&sd`, `&hh`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&bd, &sd, &hh from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `deep_house_drums(bd=&mine)`.\n\n**Its fill is found on its own** (#718): a second declaration places the groove as the facet `fill` too, at its own point, so a query for a fill there returns it and a text takes its fill alone, by its head: `&fill from deep_house_drums`. The groove itself plays its fill every bar, as Jambot's E31 bar wrote it (`&groove` holds `&fill`), which is why Jambot's band leaves it out (#718); a piece that wants it at a section's end takes the line alone and places it (`snare_run` says how).\n","rhythms/04-ambient-drums":"---\nid: ambient_drums\nsource: seed\nlifted: yggi/jambot packages/score/experiments/drums-in-cells.ts @ 327d6a8\n---\n\n```cells\n&kick, &backbeat, &fill, &hat, &groove from (&bd, &sd, &hh) style=&(map=style sync=.05 harm=.3 bite=0)\n&bd, &sd, &hh from gm_kit\n&kick, &backbeat, &fill, &hat, &groove from (&bd, &sd, &hh) style=(&(map=style sync=.05 harm=.3 bite=0) | &darkAmbient) facet=fill\n&kick role=kick step=16n &bd:0:.513423 ~ ~ ~ ~ ~ ~ ~ &bd:0:.502201 ~ ~ ~ ~ ~ ~ ~\n&backbeat role=backbeat step=16n ~ ~ ~ ~ &sd:0:.386943 ~ ~ ~ ~ ~ ~ ~ &sd:0:.458553 ~ ~ ~\n&fill role=fill step=16n ~ ~ ~ ~ ~ ~ ~ ~ &sd:0:.0992 &sd:0:.136958 &sd:0:.167648 &sd:0:.194432 ~ &sd:0:.303801 &sd:0:.416889 &sd:0:.396801\n&hat role=hat step=16n &hh:0:.238328 ~ &hh:0:.174158 ~ &hh:0:.261951 ~ ~ ~ &hh:0:.230702 ~ &hh:0:.201438 ~ &hh:0:.261951 ~ &hh:0:.2232 ~\n&groove [&kick, &backbeat, &fill, &hat]\n```\n\nJambot's E31 bar for Ambient (yggi/jambot#317): the band's drum part as cells text, without its `&bar` line and its stand-in voices (`&bd s=white` …: the kit fills them, decision 054, rung 2) and its card (its mix is `&groove`, with no `map=midi(10)`: where its notes go is the workbench's and the drummer's, #291), so the host's `&bar`, written first, sets its meter and tempo. At Ambient's point.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&bd`, `&sd`, `&hh`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&bd, &sd, &hh from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `ambient_drums(bd=&mine)`.\n\n**Its fill is found on its own** (#718): a second declaration places the groove as the facet `fill` too, at its own point and at darkAmbient, so a query for a fill there returns it and a text takes its fill alone, by its head: `&fill from ambient_drums`. The groove itself plays its fill every bar, as Jambot's E31 bar wrote it (`&groove` holds `&fill`), which is why Jambot's band leaves it out (#718); a piece that wants it at a section's end takes the line alone and places it (`snare_run` says how).\n","rhythms/05-lo-fi-hip-hop-drums":"---\nid: lo_fi_hip_hop_drums\nsource: seed\nlifted: yggi/jambot packages/score/experiments/drums-in-cells.ts @ 327d6a8\n---\n\n```cells\n&kick, &backbeat, &fill, &ghost, &hat, &euclid, &euclidLevel, &groove from (&bd, &rim, &sd, &hh) style=&(map=style sync=.5 harm=.75 bite=.35)\n&bd, &rim, &sd, &hh from gm_kit\n&kick, &backbeat, &fill, &ghost, &hat, &euclid, &euclidLevel, &groove from (&bd, &rim, &sd, &hh) style=(&(map=style sync=.5 harm=.75 bite=.35) | &tripHop) facet=fill\n&kick role=kick step=16n &bd:0:.524769 ~ ~ &bd:0:.286689 ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~\n&backbeat role=backbeat step=16n ~ ~ ~ ~ &sd:0:.458553 ~ ~ ~ ~ ~ ~ ~ &sd:0:.416889 ~ ~ ~\n&fill role=fill step=16n ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ &sd:0:.12555 &sd:0:.321409 &sd:0:.358113\n&ghost role=ghost step=16n ~ ~ ~ ~ ~ ~ ~ &sd:0:.041912 ~ ~ ~ ~ ~ ~ ~ ~\n&hat role=hat step=16n ~ ~ ~ ~ &hh:0:.278319 ~ ~ ~ &hh:0:.253953 ~ ~ ~ &hh:0:.2232 ~ &hh:0:.215822 ~\n&euclid role=euclid step=1m &rim(5,16,4)\n&euclidLevel from metric_accent(floor=.16, peak=.23)\n&groove [&kick, &backbeat, &fill, &ghost, &hat, &euclid * &euclidLevel]\n```\n\nJambot's E31 bar for Lo-fi hip hop (yggi/jambot#317): the band's drum part as cells text, without its `&bar` line and its stand-in voices (`&bd s=white` …: the kit fills them, decision 054, rung 2) and its card (its mix is `&groove`, with no `map=midi(10)`: where its notes go is the workbench's and the drummer's, #291), so the host's `&bar`, written first, sets its meter and tempo. At Lo-fi hip hop's point. The rim's Euclid taps `1m`, and under a swung meter its strokes lean on the sixteenths the meter leans, as the band's rim does (#121).\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&bd`, `&rim`, `&sd`, `&hh`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&bd, &rim, &sd, &hh from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `lo_fi_hip_hop_drums(bd=&mine)`.\n\n**Its euclid's levels** are the bar's metric accents (`&euclidLevel from metric_accent(floor=.16, peak=.23)`, #799), the downbeat strongest: written by a built-in plugin-fragment, no longer the velocities Jambot's band wrote in E31's bar, which lay between the same two. The rest of the bar is E31's word for word.\n\n**Its fill is found on its own** (#718): a second declaration places the groove as the facet `fill` too, at its own point and at tripHop, so a query for a fill there returns it and a text takes its fill alone, by its head: `&fill from lo_fi_hip_hop_drums`. The groove itself plays its fill every bar, as Jambot's E31 bar wrote it (`&groove` holds `&fill`), which is why Jambot's band leaves it out (#718); a piece that wants it at a section's end takes the line alone and places it (`snare_run` says how).\n","rhythms/06-funk-drums":"---\nid: funk_drums\nsource: seed\nlifted: yggi/jambot packages/score/experiments/drums-in-cells.ts @ 327d6a8\n---\n\n```cells\n&kick, &backbeat, &fill, &ghost, &hat, &euclid, &euclidLevel, &groove from (&bd, &rim, &sd, &hh, &oh) style=&(map=style sync=1 harm=.12 bite=.85)\n&bd, &rim, &sd, &hh, &oh from gm_kit\n&kick, &backbeat, &fill, &ghost, &hat, &euclid, &euclidLevel, &groove from (&bd, &rim, &sd, &hh, &oh) style=&(map=style sync=1 harm=.12 bite=.85) facet=fill\n&kick role=kick step=16n &bd:0:.645049 ~ ~ &bd:0:.386943 ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~\n&backbeat role=backbeat step=16n ~ ~ ~ ~ &sd:0:.536239 ~ ~ ~ ~ ~ ~ ~ &sd:0:.536239 ~ ~ ~\n&fill role=fill step=16n ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ &sd:0:.180792 &sd:0:.367599 &sd:0:.447951\n&ghost role=ghost step=16n ~ ~ ~ ~ ~ ~ ~ &sd:0:.089528 ~ ~ ~ ~ ~ ~ ~ ~\n&hat role=hat step=16n &hh:0:.348751 ~ &oh:0:.253953 ~ &hh:0:.330399 &hh:0:.114638 &oh:0:.230702 ~ &hh:0:.312543 ~ ~ ~ &hh:0:.286689 &hh:0:.104222 &oh:0:.215822 ~\n&euclid role=euclid step=1m &rim(7,16,0)\n&euclidLevel from metric_accent(floor=.23, peak=.3)\n&groove [&kick, &backbeat, &fill, &ghost, &hat, &euclid * &euclidLevel]\n```\n\nJambot's E31 bar for Funk (yggi/jambot#317): the band's drum part as cells text, without its `&bar` line and its stand-in voices (`&bd s=white` …: the kit fills them, decision 054, rung 2) and its card (its mix is `&groove`, with no `map=midi(10)`: where its notes go is the workbench's and the drummer's, #291), so the host's `&bar`, written first, sets its meter and tempo. At Funk's point. The rim's Euclid taps `1m`, and under a swung meter its strokes lean on the sixteenths the meter leans, as the band's rim does (#121).\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&bd`, `&rim`, `&sd`, `&hh`, `&oh`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&bd, &rim, &sd, &hh, &oh from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `funk_drums(bd=&mine)`.\n\n**Its euclid's levels** are the bar's metric accents (`&euclidLevel from metric_accent(floor=.23, peak=.3)`, #799), the downbeat strongest: written by a built-in plugin-fragment, no longer the velocities Jambot's band wrote in E31's bar, which lay between the same two. The rest of the bar is E31's word for word.\n\n**Its fill is found on its own** (#718): a second declaration places the groove as the facet `fill` too, at its own point, so a query for a fill there returns it and a text takes its fill alone, by its head: `&fill from funk_drums`. The groove itself plays its fill every bar, as Jambot's E31 bar wrote it (`&groove` holds `&fill`), which is why Jambot's band leaves it out (#718); a piece that wants it at a section's end takes the line alone and places it (`snare_run` says how).\n","rhythms/07-bossa-nova-drums":"---\nid: bossa_nova_drums\nsource: seed\nlifted: yggi/jambot packages/score/experiments/drums-in-cells.ts @ 327d6a8\n---\n\n```cells\n&kick, &backbeat, &fill, &ghost, &hat, &euclid, &euclidLevel, &groove from (&bd, &rim, &sd, &hh) style=&(map=style sync=.75 harm=.85 bite=.45)\n&bd, &rim, &sd, &hh from gm_kit\n&kick, &backbeat, &fill, &ghost, &hat, &euclid, &euclidLevel, &groove from (&bd, &rim, &sd, &hh) style=&(map=style sync=.75 harm=.85 bite=.45) facet=fill\n&kick role=kick step=16n &bd:0:.502201 ~ ~ &bd:0:.312543 ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~\n&backbeat role=backbeat step=16n ~ ~ ~ ~ &sd:0:.416889 ~ ~ ~ ~ ~ ~ ~ &sd:0:.427119 ~ ~ ~\n&fill role=fill step=16n ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ &sd:0:.148862 &sd:0:.278319 &sd:0:.348751\n&ghost role=ghost step=16n ~ ~ ~ ~ ~ ~ ~ &sd:0:.063488 ~ ~ ~ ~ ~ ~ ~ ~\n&hat role=hat step=16n ~ ~ ~ ~ ~ ~ ~ ~ &hh:0:.246078 ~ ~ ~ &hh:0:.230702 ~ &hh:0:.18755 ~\n&euclid role=euclid step=1m &rim(5,16,4)\n&euclidLevel from metric_accent(floor=.18, peak=.22)\n&groove [&kick, &backbeat, &fill, &ghost, &hat, &euclid * &euclidLevel]\n```\n\nJambot's E31 bar for Bossa nova (yggi/jambot#317): the band's drum part as cells text, without its `&bar` line and its stand-in voices (`&bd s=white` …: the kit fills them, decision 054, rung 2) and its card (its mix is `&groove`, with no `map=midi(10)`: where its notes go is the workbench's and the drummer's, #291), so the host's `&bar`, written first, sets its meter and tempo. At Bossa nova's point.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&bd`, `&rim`, `&sd`, `&hh`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&bd, &rim, &sd, &hh from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `bossa_nova_drums(bd=&mine)`.\n\n**Its euclid's levels** are the bar's metric accents (`&euclidLevel from metric_accent(floor=.18, peak=.22)`, #799), the downbeat strongest: written by a built-in plugin-fragment, no longer the velocities Jambot's band wrote in E31's bar, which lay between the same two. The rest of the bar is E31's word for word.\n\n**Its fill is found on its own** (#718): a second declaration places the groove as the facet `fill` too, at its own point, so a query for a fill there returns it and a text takes its fill alone, by its head: `&fill from bossa_nova_drums`. The groove itself plays its fill every bar, as Jambot's E31 bar wrote it (`&groove` holds `&fill`), which is why Jambot's band leaves it out (#718); a piece that wants it at a section's end takes the line alone and places it (`snare_run` says how).\n","rhythms/08-swing-jazz-drums":"---\nid: swing_jazz_drums\nsource: seed\nlifted: yggi/jambot packages/score/experiments/drums-in-cells.ts @ 327d6a8\n---\n\n```cells\n&kick, &backbeat, &fill, &ghost, &hat, &pedal, &groove from (&bd, &sd, &ph, &rd) style=&(map=style sync=.35 harm=1 bite=.3)\n&bd, &sd, &ph, &rd from gm_kit\n&kick, &backbeat, &fill, &ghost, &hat, &pedal, &groove from (&bd, &sd, &ph, &rd) style=(&(map=style sync=.35 harm=1 bite=.3) | &electroSwing | &bluesShuffle) facet=fill\n&kick role=kick step=16n &bd:0:.559551 ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~\n&backbeat role=backbeat step=16n ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ &sd:0:.416889 ~ ~ ~\n&fill role=fill step=16n ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ &sd:0:.109368 &sd:0:.386943 &sd:0:.367599\n&ghost role=ghost step=16n ~ ~ ~ ~ ~ ~ ~ &sd:0:.030008 &sd:0:.0558 ~ ~ ~ ~ ~ ~ ~\n&hat role=hat step=16n &rd:0:.295183 ~ ~ ~ &rd:0:.278319 ~ ~ ~ &rd:0:.230702 ~ ~ ~ &rd:0:.253953 ~ &rd:0:.215822 ~\n&pedal role=pedal step=16n ~ ~ ~ ~ &ph:0:.161262 ~ ~ ~ ~ ~ ~ ~ &ph:0:.201438 ~ ~ ~\n&groove [&kick, &backbeat, &fill, &ghost, &hat, &pedal]\n```\n\nJambot's E31 bar for Swing jazz (yggi/jambot#317): the band's drum part as cells text, without its `&bar` line and its stand-in voices (`&bd s=white` …: the kit fills them, decision 054, rung 2) and its card (its mix is `&groove`, with no `map=midi(10)`: where its notes go is the workbench's and the drummer's, #291), so the host's `&bar`, written first, sets its meter and tempo. At Swing jazz's point.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&bd`, `&sd`, `&ph`, `&rd`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&bd, &sd, &ph, &rd from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `swing_jazz_drums(bd=&mine)`.\n\n**Its fill is found on its own** (#718): a second declaration places the groove as the facet `fill` too, at its own point and at electroSwing, bluesShuffle, so a query for a fill there returns it and a text takes its fill alone, by its head: `&fill from swing_jazz_drums`. The groove itself plays its fill every bar, as Jambot's E31 bar wrote it (`&groove` holds `&fill`), which is why Jambot's band leaves it out (#718); a piece that wants it at a section's end takes the line alone and places it (`snare_run` says how).\n","rhythms/09-son-clave-3-2":"---\nid: son_clave_3_2\nsource: seed\n---\n\n```cells\n&clave, &percussion from (&claves) style=&(map=style sync=.875 harm=.485 bite=.65)\n&claves from gm_kit\n&clave role=clave step=16n%2m &claves ~!5 &claves ~!5 &claves ~!7 &claves ~!3 &claves ~!7\n&percussion [&clave * .5]\n```\n\nThe son clave, 3-2: x..x..x. ..x.x... over two bars of eighths. It is where the bossa nova clave and Funk's Bo Diddley beat come from, and sits halfway between Bossa nova and Funk.\n\nIt is not maximally even: no phase of `even(5, 16)` is it (its gaps run from 2 to 4 eighths), which is what sets it apart from the bossa nova clave (`even.test.ts`).\n\nFive strokes of a clave (`&claves`, General MIDI's 75), a sound of its own beside the drum bar's rim, at half the level (velocity 90). `&claves` is the General MIDI kit's own line by default, the line this fragment used to carry word for word (decision 054, rung 2: #244; a parameter since #637). Its other names (`&clave`, `&percussion`, its mix at that level, with no card: where its notes go is the workbench's, #291) are none of the drum bars', so it layers on any of them in one text.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&claves`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&claves from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `son_clave_3_2(claves=&mine)`.\n","rhythms/10-son-clave-2-3":"---\nid: son_clave_2_3\nsource: seed\n---\n\n```cells\n&clave, &percussion from (&claves) style=&(map=style sync=.95 harm=.35 bite=.75)\n&claves from gm_kit\n&clave role=clave step=16n%2m ~!4 &claves ~!3 &claves ~!7 &claves ~!5 &claves ~!5 &claves ~!3\n&percussion [&clave * .5]\n```\n\nThe son clave from its other bar, 2-3: it starts off the downbeat, so it sits a step from 3-2 toward Funk, more off the beat and plainer.\n\nIt is not maximally even: no phase of `even(5, 16)` is it (its gaps run from 2 to 4 eighths), which is what sets it apart from the bossa nova clave (`even.test.ts`).\n\nFive strokes of a clave (`&claves`, General MIDI's 75), a sound of its own beside the drum bar's rim, at half the level (velocity 90). `&claves` is the General MIDI kit's own line by default, the line this fragment used to carry word for word (decision 054, rung 2: #244; a parameter since #637). Its other names (`&clave`, `&percussion`, its mix at that level, with no card: where its notes go is the workbench's, #291) are none of the drum bars', so it layers on any of them in one text.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&claves`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&claves from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `son_clave_2_3(claves=&mine)`.\n","rhythms/11-rumba-clave-3-2":"---\nid: rumba_clave_3_2\nsource: seed\n---\n\n```cells\n&clave, &percussion from (&claves) style=&(map=style sync=1 harm=.2 bite=.75)\n&claves from gm_kit\n&clave role=clave step=16n%2m &claves ~!5 &claves ~!7 &claves ~!5 &claves ~!3 &claves ~!7\n&percussion [&clave * .5]\n```\n\nThe rumba clave, 3-2: the son's third stroke an eighth later, off the beat; drums and voices over a static harmony, short and dense: near Funk.\n\nIt is not maximally even: no phase of `even(5, 16)` is it (its gaps run from 2 to 4 eighths), which is what sets it apart from the bossa nova clave (`even.test.ts`).\n\nFive strokes of a clave (`&claves`, General MIDI's 75), a sound of its own beside the drum bar's rim, at half the level (velocity 90). `&claves` is the General MIDI kit's own line by default, the line this fragment used to carry word for word (decision 054, rung 2: #244; a parameter since #637). Its other names (`&clave`, `&percussion`, its mix at that level, with no card: where its notes go is the workbench's, #291) are none of the drum bars', so it layers on any of them in one text.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&claves`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&claves from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `rumba_clave_3_2(claves=&mine)`.\n","rhythms/12-bossa-nova-clave":"---\nid: bossa_nova_clave\nsource: seed\n---\n\n```cells\n&clave, &percussion from (&claves) style=&(map=style sync=.8 harm=.85 bite=.35)\n&claves from gm_kit\n&clave role=clave step=8n%2m &claves(even(5,16,2))@16\n&percussion [&clave * .5]\n```\n\nThe bossa nova clave: the son's last stroke an eighth later. Bossa nova's harmony and articulation, a little more off the beat and sparser than its drum bar: five strokes in two bars.\n\nIts five strokes are `even(5, 16, 2)`, as even as five go over sixteen (here sixteen eighths over two bars), struck so: `&claves(even(5,16,2))@16`, one step held over sixteen eighths, two bars (`step=8n%2m`), each stroke an eighth long (decision 093 §6). A maximally even necklace, as the cinquillo is over eight and the son and rumba claves are not (decision 072; `even.test.ts`).\n\nFive strokes of a clave (`&claves`, General MIDI's 75), a sound of its own beside the drum bar's rim, at half the level (velocity 90). `&claves` is the General MIDI kit's own line by default, the line this fragment used to carry word for word (decision 054, rung 2: #244; a parameter since #637). Its other names (`&clave`, `&percussion`, its mix at that level, with no card: where its notes go is the workbench's, #291) are none of the drum bars', so it layers on any of them in one text.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&claves`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&claves from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `bossa_nova_clave(claves=&mine)`.\n","rhythms/13-bossa-nova-clave-one-bar":"---\nid: bossa_nova_clave_one_bar\nsource: seed\n---\n\n```cells\n&clave, &percussion from (&claves) style=&(map=style sync=.8 harm=.85 bite=.45)\n&claves from gm_kit\n&clave role=clave step=16n &claves(even(5,16,2))@16\n&percussion [&clave * .5]\n```\n\nThe bossa nova clave in one bar of sixteenths, x..x..x...x..x..: as dense as Bossa nova's drum bar, written in the same sixteenths, so at Bossa nova's energy; off the beat as the two-bar one. Which of the two fits a composition is the fit's to choose (#144), not the association's.\n\nIts five strokes are `even(5, 16, 2)`, as even as five go over sixteen, struck so: `&claves(even(5,16,2))@16`, one step held over sixteen sixteenths (`step=16n`), each stroke a sixteenth (decision 093 §6). A maximally even necklace, as the cinquillo is over eight and the son and rumba claves are not (decision 072; `even.test.ts`).\n\nFive strokes of a clave (`&claves`, General MIDI's 75), a sound of its own beside the drum bar's rim, at half the level (velocity 90). `&claves` is the General MIDI kit's own line by default, the line this fragment used to carry word for word (decision 054, rung 2: #244; a parameter since #637). Its other names (`&clave`, `&percussion`, its mix at that level, with no card: where its notes go is the workbench's, #291) are none of the drum bars', so it layers on any of them in one text.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&claves`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&claves from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `bossa_nova_clave_one_bar(claves=&mine)`.\n","rhythms/14-cinquillo":"---\nid: cinquillo\nsource: seed\n---\n\n```cells\n&clave, &percussion from (&claves) style=&(map=style sync=.85 harm=.6 bite=.6)\n&claves from gm_kit\n&clave role=clave step=8n &claves(even(5,8,2))@8\n&percussion [&clave * .5]\n```\n\nThe cinquillo, x.xx.xx. over one bar of eighths: the Cuban danzón's rhythm, the habanera's and the tresillo's kin, five strokes as even as five go over eight, `even(5, 8, 2)` (2 1 2 1 2; decision 072). The tresillo is its three, `even(3, 8, 2)`, and the bossa nova clave its five over sixteen, `even(5, 16, 2)`: one generator, three timelines (#507).\nIt is struck so, `&claves(even(5,8,2))@8`, one step held over eight eighths (`step=8n`): five of eight parts, at even's phase 2, each stroke an eighth long (decision 093 §6, #531); `even.test.ts` checks the places.\n\nWhere it sits: no preset is Cuban. It is placed by hand beside the son clave, which grew out of the danzón (off the beat, sync 0.85), a little more harmonic (the danzón's ballroom chords, harm 0.6), and denser than a two-bar clave, five strokes in one bar (energy 0.6).\n\nFive strokes of a clave (`&claves`, General MIDI's 75), a sound of its own beside the drum bar's rim, at half the level (velocity 90), as the other claves: `&claves` is a hole the General MIDI kit fills (decision 054, rung 2: #244). Its other names (`&clave`, `&percussion`) are none of the drum bars', so it layers on any of them in one text.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&claves`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&claves from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `cinquillo(claves=&mine)`.\n","rhythms/15-electro-swing-drums":"---\nid: electro_swing_drums\nsource: seed\nlifted: yggi/cells examples/electroswing.md @ 2c120d4\n---\n\n```cells\n&kick, &clap, &hats, &ticks, &ghosts, &groove from (&bd, &sd, &cp, &hh, &oh) style=&(map=style sync=.55 harm=.75 bite=.6)\n&bd, &sd, &cp, &hh, &oh from gm_kit\n&kick role=kick step=4n &bd!4\n&clap role=backbeat step=4n ~ &cp:0:.6 ~ &cp:0:.6\n&hats role=hat step=8n ~ &oh:0:.4 ~ &oh:0:.4 ~ &oh:0:.4 ~ &oh:0:.4\n&ticks seed=4350651875936865 role=hat step=16n &hh:0:.2 &hh:0:.2? &hh:0:.2 &hh:0:.2?.7 &hh:0:.2 &hh:0:.2? &hh:0:.2 &hh:0:.2\n&ghosts role=ghost step=16n ~ ~ ~ ~ ~ ~ ~ &sd:0:.03\n&groove [&kick, &clap, &hats, &ticks, &ghosts]\n```\n\nThe electro swing beat of [Electro swing, in pieces](../../examples/electroswing.md): house's four on the floor and its clap on two and four, under a jazz record's swung eighths, the open hat on every off-beat and a sixteenth hat with some strokes left to chance (`?`, keyed on the seed: decision 031) and a ghost of the snare on the last, a line of its own (`&ghosts`, `role=ghost`) so that every line says its role: the clap the backbeat, the hats and the ticks the hat (#508, #717).\nIt holds no `&bar`, so the host's meter swings it: under `swing_meter` (or the example's lighter `swing=8n:.64`) the open hats fall late, the kick and the clap stay on the beat.\nIts lines strike the kit's names (`&bd` `&cp` `&oh` `&hh` `&sd`), holes the General MIDI kit fills, and carry no card (#291): `&groove` is the mix, its levels in the hits.\nA piece arranging it takes its limbs by name (`&kick, &clap, &hats, &ticks, &ghosts from electro_swing_drums`), as the example does, each under a level of its own.\n\nAt a point proposed for an Electro swing preset (sync .55, harm .75, bite .6, mood .5), weight 1: no preset of Jambot's sits there yet, and the axes are Jambot's (decision 041), so the point is this file's, Jambot's to adopt.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&bd`, `&sd`, `&cp`, `&hh`, `&oh`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&bd, &sd, &cp, &hh, &oh from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `electro_swing_drums(bd=&mine)`.\n","rhythms/16-spooky-drums":"---\nid: spooky_drums\nsource: seed\n---\n\n```cells\n&kick, &hat, &euclid, &groove from (&bd, &rim, &rd) style=&(map=style sync=.2 harm=.9 bite=.3)\n&bd, &rim, &rd from gm_kit\n&kick role=kick step=16n &bd:0:.55 &bd:0:.3 ~ ~\n&hat role=hat step=4n &rd:0:.12\n&euclid role=euclid step=1m [~ &rim]\n&groove [&kick, &hat, &euclid * .25]\n```\n\nA heartbeat, a clock and a knock: the beat of [Spooky, in pieces](../../examples/spooky.md).\nThe kick is a heartbeat on every beat, its second stroke a sixteenth after the first and softer (lub-dub); the ride ticks each beat, faint, a clock; the rim knocks once, at the middle of the bar, where the heart is between beats in a bar of an odd number of them.\nEvery line fits any meter and lands on its sixteenths: the kick and the ride cycle on a beat (`step=16n` four long, `step=4n` one long), and the rim halves the bar (`step=1m [~ &rim]`), and half of every bar the library's meters make is a whole number of sixteenths (6 in 3/4, 10 in 5/4, 7 in 7/8), so in 5/4 the heart beats five times and the knock falls between the third beat's strokes.\nA Euclid spread over the bar (`step=1m &rim(3,8)`, v0.12.0's) put the knocks between the sixteenths of any bar but 4/4's and 12/8's, where a reader on the bar's sixteenths, as Jambot's drummer is, can't play them; a line on eighths (`step=8n`) lands on them but laps a bar of 4/4, which the fit refuses under the other meters.\nIts lines are named by Jambot's drum roles (`kick`, `hat`, `euclid`) and strike only voices its kit holds (`&bd` 36, `&rd` 51, `&rim` 37), so the drummer plays it as it is; they strike the kit's names, holes the General MIDI kit fills, and carry no card (#291): `&groove` is the mix.\nWritten by hand for the point proposed for a Spooky preset (sync .2, harm .9, bite .3, mood .3; #349), weight 1: no preset of Jambot's sits there yet, and the axes are Jambot's (decision 041), so the point is this file's, Jambot's to adopt.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&bd`, `&rim`, `&rd`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&bd, &rim, &rd from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `spooky_drums(bd=&mine)`.\n","rhythms/17-ghost-drums":"---\nid: ghost_drums\nsource: seed\n---\n\n```cells\n&kick, &hat, &euclid, &groove from (&bd, &rim, &rd) style=&(map=style sync=.1 harm=.9 bite=.3)\n&bd, &rim, &rd from gm_kit\n&kick role=kick step=1m &bd:0:.45\n&hat role=hat step=4n &rd:0:.08\n&euclid role=euclid step=1m [~ &rim]\n&groove [&kick, &hat, &euclid * .2]\n```\n\nAlmost no drums, as a ghost house has: one soft heartbeat at the head of the bar, a clock ticking each beat at the edge of hearing, and a knock at the middle of the bar.\nIt is `spooky_drums` thinned for a quieter, stiller point: the heart beats once a bar, not every beat, so the bar is mostly air.\nEvery line fits any meter and lands on its sixteenths, as `spooky_drums`' do: the kick and the rim on the bar and its half, the ride on the beat.\nIts lines are named by Jambot's drum roles (`kick`, `hat`, `euclid`) and strike only voices its kit holds (`&bd` 36, `&rd` 51, `&rim` 37); they carry no card (#291): `&groove` is the mix.\nNear Spooky's point (sync .2, harm .9, bite .3, mood .3; yggi/jambot#517), 0.1 lower in sync, weight 1, as the facet `rhythm`.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&bd`, `&rim`, `&rd`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&bd, &rim, &rd from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `ghost_drums(bd=&mine)`.\n","rhythms/18-kinderlied-drums":"---\nid: kinderlied_drums\nsource: seed\n---\n\n```cells\n&kick, &backbeat, &hat, &groove from (&bd, &sd, &hh) style=&(map=style sync=.1 harm=.12 bite=.5) * .25\n&bd, &sd, &hh from gm_kit\n&kick role=kick step=2n &bd:0:.5\n&backbeat role=backbeat step=2n [~ &sd:0:.35]\n&hat role=hat step=4n &hh:0:.18\n&groove [&kick, &backbeat, &hat]\n```\n\nThe plainest beat there is, for a children's song: the kick on one and three, the snare on two and four, a closed hat on every beat, nothing off it.\nThe kick and the snare cycle on a half note and the hat on a beat, so in 4/4 it is one bar, and in 3/4 or 5/4 the kick and the snare take turns on the halves of each bar; it fits every meter of the library's.\nIts lines are named by Jambot's drum roles (`kick`, `backbeat`, `hat`) and strike only voices its kit holds (`&bd` 36, `&sd` 38, `&hh` 42), so the drummer plays it as it is; they strike the kit's names, holes the General MIDI kit fills, and carry no card (#291): `&groove` is the mix.\nWritten by hand for the point proposed for a Kinderlied preset (`KINDERLIED`, `styles`: sync .1, harm .12, bite .5, mood .95), where Twinkle's and Hänschen klein's motifs sit; no preset of Jambot's sits there yet, and the axes are Jambot's (decision 041).\nAt weight 0.25, as the dark cadence is weighted down (#404): its distance counts four times, so a query finds it within Jambot's miss distance (0.3) only within 0.075 of its point, where a Kinderlied preset finds it at distance 0.\nIts weight was chosen against cells' lock-in bound when it was absolute, points added (#533 made it relative, and whether the weight goes back to 1 is #544's): both bounds on lock-in over rhythms (`lockin.slow.test.ts`) sat at their edge without it, 4.99 points against 5 and a spread of 2.48 against 2.5, so a rhythm that the walk away from the presets finds and learns crosses one or the other: at weight 1 the share learning adds rose to 5.55 points; at 0.5, 0.4 and 0.3 it was 5.06, 5.02 and 4.98, the last with a spread of 2.52; at 0.25 4.95 and 2.46. Three beats near it (this one, a march and a swaying one) raised it to 5.98, so this one stands alone.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&bd`, `&sd`, `&hh`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&bd, &sd, &hh from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `kinderlied_drums(bd=&mine)`.\n","rhythms/19-acid-drums":"---\nid: acid_drums\nsource: seed\nlifted: yggi/cells examples/acid.md @ 014c4c73\n---\n\n```cells\n&kick, &clap, &hat, &groove from (&bd, &cp, &hh, &oh) style=&(map=style sync=.45 harm=.05 bite=.85)\n&bd, &cp, &hh, &oh from gm_kit\n&kick role=kick step=4n &bd:0:.8\n&clap role=backbeat step=2n [~ &cp:0:.35]\n&hat role=hat step=8n [&hh:0:.3 &oh:0:.5]\n&groove [&kick, &clap, &hat]\n```\n\nThe beat of [Acid-Cell](../../examples/acid.md): the kick on every beat, the clap on two and four, the closed hat on the beat and the open hat on the and.\n\nAt Acid's point (sync .45, harm .05, bite .85, mood .35), weight 1, as the facet `rhythm` (#572).\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&bd`, `&cp`, `&hh`, `&oh`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&bd, &cp, &hh, &oh from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `acid_drums(bd=&mine)`.\n","rhythms/20-happy-hardcore-drums":`---
id: happy_hardcore_drums
source: seed
lifted: yggi/cells examples/hypercell.md @ 014c4c73
---

\`\`\`cells
&kick, &clap, &hat, &groove from (&bd, &cp, &hh) style=&(map=style sync=.25 harm=.45 bite=.8)
&bd, &cp, &hh from gm_kit
&kick role=kick step=4n &bd:0:.8
&clap role=backbeat step=2n [~ &cp:0:.35]
&hat role=hat step=8n [~ &hh:0:.2]
&groove [&kick, &clap, &hat]
\`\`\`

The beat of [Hypercell](../../examples/hypercell.md): four on the floor, the clap on two and four, the closed hat between the kicks.

At Happy hardcore's point (sync .25, harm .45, bite .8, mood .9), weight 1, as the facet \`rhythm\` (#572).

**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (\`&bd\`, \`&cp\`, \`&hh\`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (\`&bd, &cp, &hh from gm_kit\`). A piece takes its lines by their names, or renamed (\`&kick2=kick\`), and passes its own drum where it has one: \`happy_hardcore_drums(bd=&mine)\`.
`,"rhythms/21-elektro-drums":`---
id: elektro_drums
source: seed
lifted: yggi/cells examples/zell.md @ 014c4c73
---

\`\`\`cells
&kick, &backbeat, &tick, &groove from (&bd, &sd, &hh) style=&(map=style sync=.15 harm=.5 bite=.85)
&bd, &sd, &hh from gm_kit
&kick role=kick step=2n &bd:0:.8
&backbeat role=backbeat step=2n [~ &sd:0:.35]
&tick role=hat step=8n &hh:0:.12
&groove [&kick, &backbeat, &tick]
\`\`\`

The beat of [Zelluläre Aktivität](../../examples/zell.md): the kick on one and three, the snare on two and four, a light metallic tick on every eighth.

At Elektro's point (sync .15, harm .5, bite .85, mood .45), weight 1, as the facet \`rhythm\` (#572).

**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (\`&bd\`, \`&sd\`, \`&hh\`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (\`&bd, &sd, &hh from gm_kit\`). A piece takes its lines by their names, or renamed (\`&kick2=kick\`), and passes its own drum where it has one: \`elektro_drums(bd=&mine)\`.
`,"rhythms/22-industrial-drums":`---
id: industrial_drums
source: seed
lifted: yggi/cells examples/ghosts.md @ a8de625f
---

\`\`\`cells
&kick, &metal, &groove from (&bd, &hh) style=&(map=style sync=.35 harm=.15 bite=.4)
&bd, &hh from gm_kit
&kick role=kick step=8n &bd:0:.8 ~ ~ ~ ~ ~ &bd:0:.6 ~
&metal role=hat step=16n ~ ~ &hh:0:.15 ~ ~ ~ ~ &hh:0:.12 ~ ~ ~ &hh:0:.15 ~ ~ ~ ~
&groove [&kick, &metal]
\`\`\`

The percussion of [Ghost-Cells](../../examples/ghosts.md), made plain: a heavy kick on one and on the seventh eighth, and metal ticks scattered over the sixteenths. The example draws its last kick and its ticks by chance, and adds glitches; here each is where it falls most.

At Dark ambient's point (sync .35, harm .15, bite .4), weight 1, as the facet \`rhythm\` (#572).

**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (\`&bd\`, \`&hh\`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (\`&bd, &hh from gm_kit\`). A piece takes its lines by their names, or renamed (\`&kick2=kick\`), and passes its own drum where it has one: \`industrial_drums(bd=&mine)\`.
`,"rhythms/23-ride-shuffle":`---
id: ride_shuffle
source: seed
lifted: yggi/cells examples/jazz.md @ b3c0acea
---

\`\`\`cells
&ride, &kick, &groove from (&bd, &rd) style=&(map=style sync=.65 harm=.55 bite=.45)
&bd, &rd from gm_kit
&ride role=hat step=8n &rd:0:.9 ~ &rd:0:.6 &rd:0:.5 &rd:0:.9 ~ &rd:0:.6 &rd:0:.5
&kick role=kick step=2n &bd:0:.5
&groove [&ride, &kick]
\`\`\`

The ride of [Swing blues](../../examples/jazz.md): ding, ding-a ding, ding-a, on a swung meter the long and the short of each beat, a light kick under one and three.

At Blues shuffle's point (sync 0.65, harm 0.55, bite 0.45), weight 1, as the facet \`rhythm\` (#542).

**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (\`&bd\`, \`&rd\`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (\`&bd, &rd from gm_kit\`). A piece takes its lines by their names, or renamed (\`&ride2=ride\`), and passes its own drum where it has one: \`ride_shuffle(bd=&mine)\`.
`,"rhythms/24-shanty-drums":`---
id: shanty_drums
source: seed
lifted: yggi/cells examples/sailor.md @ 014c4c73
---

\`\`\`cells
&kick, &snare, &hat, &groove from (&bd, &sd, &hh) style=&(map=style sync=.1 harm=.25 bite=.7)
&bd, &sd, &hh from gm_kit
&kick role=kick step=2n &bd:0:.8
&snare role=backbeat step=2n [~ &sd:0:.5]
&hat role=hat step=8n [~ &hh:0:.3]
&groove [&kick, &snare, &hat]
\`\`\`

The kit of [Drunken Sailor](../../examples/sailor.md): the kick on one and three, the snare on two and four, the hat on every offbeat eighth.

At Sea shanty's point (sync 0.1, harm 0.25, bite 0.7), weight 1, as the facet \`rhythm\` (#542).

**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (\`&bd\`, \`&sd\`, \`&hh\`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (\`&bd, &sd, &hh from gm_kit\`). A piece takes its lines by their names, or renamed (\`&kick2=kick\`), and passes its own drum where it has one: \`shanty_drums(bd=&mine)\`.
`,"rhythms/25-chip-drums":`---
id: chip_drums
source: seed
lifted: yggi/cells examples/korobeiniki.md @ a8de625f
---

\`\`\`cells
&kick, &hats, &groove from (&bd, &hh) style=&(map=style sync=.3 harm=.7 bite=1)
&bd, &hh from gm_kit
&kick role=kick step=2n &bd:0:.6
&hats role=hat step=8n &hh:0:.5 &hh:0:.15 &hh &hh:0:.15 &hh:0:.5 &hh:0:.15 &hh &hh:0:.15
&groove [&kick, &hats]
\`\`\`

The drums of [Korobeiniki](../../examples/korobeiniki.md): its noise channel's hats, loud on the beat and soft between, with a kick under one and three.

At Chiptune's point (sync 0.3, harm 0.7, bite 1), weight 1, as the facet \`rhythm\` (#542).

**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (\`&bd\`, \`&hh\`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (\`&bd, &hh from gm_kit\`). A piece takes its lines by their names, or renamed (\`&kick2=kick\`), and passes its own drum where it has one: \`chip_drums(bd=&mine)\`.
`,"rhythms/26-quiet-pulse":`---
id: quiet_pulse
source: seed
---

\`\`\`cells
&tick, &groove from (&claves) style=&(map=style sync=.15 harm=.8 bite=.5)
&claves from gm_kit
&tick role=clave step=4n &claves:0:.2
&groove [&tick]
\`\`\`

A quiet pulse, the claves softly on every beat: what keeps a band together where the music has no drums, a baroque ensemble's beat felt more than heard.

At Baroque's point (sync .15, harm .8, bite .5), weight 1, as the facet \`rhythm\`, so a band at Baroque plays this and no other style's kit (#542).

**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (\`&claves\`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (\`&claves from gm_kit\`). A piece takes its lines by their names, or renamed (\`&tick2=tick\`), and passes its own drum where it has one: \`quiet_pulse(claves=&mine)\`.
`,"rhythms/27-salsa-drums":`---
id: salsa_drums
source: seed
---

\`\`\`cells
&clave, &tumbao, &cascara, &groove from (&claves, &ht, &lt, &mt, &rd) style=&(map=style sync=.9 harm=.5 bite=.7)
&claves, &ht, &lt, &mt, &rd from gm_kit
&clave role=clave step=16n%2m &claves:0:.5 ~!5 &claves:0:.5 ~!5 &claves:0:.5 ~!7 &claves:0:.5 ~!3 &claves:0:.5 ~!7
&tumbao role=ostinato step=8n &mt:0:.3 &mt:0:.2 &ht:0:.5 &mt:0:.2 &mt:0:.3 &mt:0:.2 &lt:0:.6 &lt:0:.5
&cascara role=hat step=4n &rd:0:.45
&groove [&clave, &tumbao, &cascara]
\`\`\`

A salsa's percussion on a drum kit's voices: the son clave, 3-2, over two bars (as \`son_clave_3_2\` writes it); the conga's tumbao on the toms (the mid tom's muted strokes, the high tom's slap on two, the low tom's two open tones on four and its off-beat); and the bell's quarters on the ride, as a kit drummer plays the cáscara. It strikes only the 13 voices the drummer takes (#244).
At Salsa's point (sync 0.9, harm 0.5, bite 0.7), weight 1, as the facet \`rhythm\` (#542).
Each line says what it does (decision 075): the clave a \`clave\`, the tumbao an \`ostinato\`, a pitched figure repeated on the toms (feel version 3, minor 1: #717), and the cáscara a \`hat\`.
`,"rhythms/28-waltz-drums":`---
id: waltz_drums
source: seed
---

\`\`\`cells
&kick, &chick, &groove from (&bd, &ph) style=&(map=style sync=0 harm=.7 bite=.3)
&bd, &ph from gm_kit
&kick role=kick step=4n &bd:0:.5 ~ ~
&chick role=pedal step=4n ~ &ph:0:.3 &ph:0:.25
&groove [&kick, &chick]
\`\`\`

A waltz's oom-pah-pah: the kick on one, the pedal hat on two and three, a little softer on three.
At Waltz's point (sync 0, harm 0.7, bite 0.3), weight 1, as the facet \`rhythm\` (#542).
`,"rhythms/29-march-drums":`---
id: march_drums
source: seed
---

\`\`\`cells
&kick, &snare, &groove from (&bd, &sd) style=&(map=style sync=0 harm=.1 bite=.75)
&bd, &sd from gm_kit
&kick role=kick step=4n &bd:0:.7 &bd:0:.5
&snare role=backbeat step=16n &sd:0:.7 ~ &sd:0:.3 &sd:0:.3 &sd:0:.6 ~ &sd:0:.3 &sd:0:.3
&groove [&kick, &snare]
\`\`\`

A march's drums in 2/4: the bass drum on both beats, the snare's strokes and its soft doubles between them, the field drum's rudiment.
At March's point (sync 0, harm 0.1, bite 0.75), weight 1, as the facet \`rhythm\` (#542).
`,"rhythms/30-trip-hop-drums":`---
id: trip_hop_drums
source: seed
---

\`\`\`cells
&kick, &snare, &hat, &groove from (&bd, &sd, &hh) style=&(map=style sync=.7 harm=.2 bite=.2)
&bd, &sd, &hh from gm_kit
&kick role=kick step=16n &bd:0:.8 ~ ~ ~ ~ ~ ~ &bd:0:.5 ~ ~ &bd:0:.6 ~ ~ ~ ~ ~
&snare role=backbeat step=2n ~ &sd:0:.7
&hat role=hat step=8n &hh:0:.2 &hh:0:.35 &hh:0:.2 &hh:0:.35 &hh:0:.2 &hh:0:.35 &hh:0:.2 &hh:0:.35
&groove [&kick, &snare, &hat]
\`\`\`

A trip-hop beat, slow and heavy: the kick on one, its echoes off the beat after it, a hard snare on three (the half-time backbeat), the hats leaning on their off-beats.
At Trip-hop's point (sync 0.7, harm 0.2, bite 0.2), weight 1, as the facet \`rhythm\` (#542): it is first at Trip-hop's point.
It weighs 1, as a seed point does: lock-in's witness that the walk files fragments of its own stands on a library with no rhythms (#706, #768), so it no longer needs this corner's far edges left missed, as it did at 0.5 (#774). No style's first rhythm changes at 1 against 0.5; between Blues shuffle and Trip-hop it is now first, tied with the ride shuffle, and second between Ambient and Funk, Dark ambient and Trip-hop, and Trip-hop and Pop.
`,"rhythms/31-aksak-drums":"---\nid: aksak_drums\nsource: seed\n---\n\n```cells\n&kick, &ghost, &backbeat, &hat, &groove from (&bd, &sd, &hh) style=&(map=style sync=.8 harm=.6 bite=1) * .75\n&bd, &sd, &hh from gm_kit\n&kick role=kick step=beat &bd:0:.6 ~ ~\n&ghost role=ghost step=beat ~ &sd:0:.12 ~\n&backbeat role=backbeat step=beat ~ ~ &sd:0:.5\n&hat role=hat step=pulse &hh:0:.3\n&groove [&kick, &ghost, &backbeat, &hat]\n```\n\nA drum bar for an aksak, a bar of three unequal beats, twos and a three: the kick on the first beat, a ghost of the snare on the second, the snare on the third, and the hat on every eighth.\nIt is written in the meter's counts, `step=beat` and `step=pulse`, so it lays itself out in whatever grouping the host's meter has: in 7/8 as the family reads it, `meter(\"7/8\")`, 3 + 2 + 2, the snare falls on the sixth eighth and the kick's beat is the long one; in `meter(\"2+2+3\")`, the grouping of the motif `limp`, the snare falls on the fifth and the long beat is the snare's.\nUnder a meter that swings its eighths (`swing=8n:2/3`), the hats of each two lean and those of the three stay even (decision 071); the beats never move.\nIts lines are named by Jambot's drum roles (`kick`, `ghost`, `backbeat`, `hat`) and strike only voices its kit holds (`&bd` 36, `&sd` 38, `&hh` 42), so the drummer plays it as it is; they strike the kit's names, holes the General MIDI kit fills, and carry no card (#291): `&groove` is the mix.\nIts three-beat lines lap a bar of three beats, so it fits the meters of three beats (7/8, 3/4) and no other.\nWritten by hand for [Aksak: twos and a three](../../examples/aksak.md), at 7/8's point (sync .8, harm .6, bite 1), weight 0.75 as the meter's own point there, as the facet `rhythm` (#646): where the meter fragment answers 7/8 (`odd_meter(meter=\"7/8\")`), this is its drum bar.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&bd`, `&sd`, `&hh`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&bd, &sd, &hh from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `aksak_drums(bd=&mine)`.\n","rhythms/32-twelve-eight-drums":"---\nid: twelve_eight_drums\nsource: seed\n---\n\n```cells\n&kick, &backbeat, &hat, &groove from (&bd, &sd, &rd) style=&(map=style sync=.7 harm=.6 bite=0)\n&bd, &sd, &rd from gm_kit\n&kick role=kick step=beat &bd:0:.6 ~ &bd:0:.45 ~\n&backbeat role=backbeat step=beat ~ &sd:0:.5 ~ &sd:0:.5\n&hat role=hat step=8n &rd:0:.35 &rd:0:.18 &rd:0:.24\n&groove [&kick, &backbeat, &hat]\n```\n\nA slow blues in 12/8: four beats a bar, each a dotted quarter of three eighths; the kick on one and three, the snare on two and four, and the ride on every eighth, the first of each three the loudest, the second the softest.\nThe kick and the snare tap the beats (`step=beat`); the ride's three eighths make one beat of a compound meter, so it fits 12/8 alone of the library's meters (in 6/8 its four beats are two bars).\nUnder a meter bent on its eighths (`bend=8n:&lean`, decision 080), the ride leans as the bend says, within each beat; the beats never move.\nIts lines are named by Jambot's drum roles (`kick`, `backbeat`, `hat`, the ride its hat as in `swing_jazz_drums`) and strike only voices its kit holds (`&bd` 36, `&sd` 38, `&rd` 51), so the drummer plays it as it is; they strike the kit's names, holes the General MIDI kit fills, and carry no card (#291): `&groove` is the mix.\nWritten by hand for [Twelve-eight: the lean of three](../../examples/twelve.md), at 12/8's point (sync .7, harm .6, bite 0), as the facet `rhythm` (#646): where the meter fragment answers 12/8 (`bar(meter=\"12/8\")`), this is its drum bar.\nIt weighs 1, as a seed point does: lock-in's witness that the walk files fragments of its own stands on a library with no rhythms, a gap no placement fills (#706), so it no longer needs this corner left empty, as it did when it weighed 0.25 (#646). No style's first rhythm changes at 1 against 0.25; between Trip-hop and Ambient, Lo-fi hip hop, Swing jazz or Blues shuffle it is now third.\n\n**Its signature** (decision 075, #637): its lines are its heads, and the drums it strikes (`&bd`, `&sd`, `&rd`) are optional parameters, each the General MIDI kit's own line by default, taken inside it (`&bd, &sd, &rd from gm_kit`). A piece takes its lines by their names, or renamed (`&kick2=kick`), and passes its own drum where it has one: `twelve_eight_drums(bd=&mine)`.\n","rhythms/33-breathing-drums":"---\nid: breathing_drums\nsource: seed\n---\n\n```cells\n&kick, &hat, &hatLevel, &groove from (&bd, &hh) style=&(map=style sync=.15 harm=.35 bite=.1)\n&bd, &hh from gm_kit\n&kick role=kick step=16n &bd:0:.45 ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~\n&hatLevel from metric_accent(density=.75, sync=.2, peak=.3, floor=.12)\n&hat role=hat step=16n &hh\n&groove [&kick, &hat * &hatLevel]\n```\n\nA breathing pulse beside Ambient (#799): one soft kick a bar, and hats whose levels are the bar's metric weights (`metric_accent`, a built-in plugin-fragment), not written by hand: the downbeat and the half bar strongest, the beats lighter, each leaning a little toward the step before it (`sync=.2`), the off-eighths and the sixteenth before each beat played, the other sixteenths left out (`density=.75`).\n\n**Its signature** (decision 075): its lines are its heads, and the drums it strikes (`&bd`, `&hh`) are optional parameters, each the General MIDI kit's own line by default (`&bd, &hh from gm_kit`). `&hatLevel` is the accent line, a head of its own, the groove plays the hat's hits at its levels (`&hat * &hatLevel`), as the funk groove plays its euclid's, and a piece can lay it over another line (`&myHat * &hatLevel`).\n","sections/01-intro":"---\nid: intro\nsource: seed\n---\n\n```cells\n&intro, &introPlays from &song\n&intro [&song + -.3]\n&introPlays [0,1,2,3]\n```\n\nAn intro: the song's intensity less 0.3, the lead resting.\n\nA section kind (#810, decisions 096 and 097): what a section of this kind holds, by name, for a section plan to splice.\n- **`&intro`**, its intensity: the song's, its main parameter `&song`, plus its offset, a sum of values (decision 096), held to 0…1 where it is read. A plan lists the kinds a section a step, `&intensity step=1m/8 &intro &verse &chorus …` (decision 097).\n- **`&introPlays`**, who plays: the band's entries, by `&band`'s order (`fragments/bands/01-band.md`): 0 the drums, 1 the bass, 2 the pad, 3 the stab, 4 the lead. A plan splices it into a selector over the band, `&form over=&band step=1m/8 &introPlays &versePlays …` (decision 061).\n\nLifted from yggi/jambot packages/engine/src/form.ts @ c472cf7: `ENERGY_OFFSET.intro` −0.3; the lead rests in an intro (`lead.ts`, `rests`). A song's first section, which Jambot's chain only starts with (`appeal`: 0 after it).\n\nIt has no style: a kind is taken by its name, inside a song form that has one (decision 090), so no query returns it.\n\n**Its signature** (decision 065): `&intro, &introPlays from &song`. `&intro, &introPlays from intro &song` takes a copy of it, `&song` its main argument, the song's intensity: a cell that is one number (`&song .55`), or a line that moves.\n","sections/02-verse":"---\nid: verse\nsource: seed\n---\n\n```cells\n&verse, &versePlays from &song\n&verse [&song + -.1]\n&versePlays [0,1,2,4]\n```\n\nA verse: the song's intensity less 0.1, the lead over the drums, the bass and the pad, the stab resting.\n\nA section kind (#810, decisions 096 and 097): what a section of this kind holds, by name, for a section plan to splice.\n- **`&verse`**, its intensity: the song's, its main parameter `&song`, plus its offset, a sum of values (decision 096), held to 0…1 where it is read. A plan lists the kinds a section a step, `&intensity step=1m/8 &intro &verse &chorus …` (decision 097).\n- **`&versePlays`**, who plays: the band's entries, by `&band`'s order (`fragments/bands/01-band.md`): 0 the drums, 1 the bass, 2 the pad, 3 the stab, 4 the lead. A plan splices it into a selector over the band, `&form over=&band step=1m/8 &introPlays &versePlays …` (decision 061).\n\nJambot has no verse: its numbers are chosen here (#810 rung 2). It sits where Jambot's bridge sits on intensity (−0.1), below the chorus it leads to, and leaves the stab out so the line it carries is heard over a lighter comp, as a verse's arrangement leaves room for its words.\n\nIt has no style: a kind is taken by its name, inside a song form that has one (decision 090), so no query returns it.\n\n**Its signature** (decision 065): `&verse, &versePlays from &song`. `&verse, &versePlays from verse &song` takes a copy of it, `&song` its main argument, the song's intensity: a cell that is one number (`&song .55`), or a line that moves.\n","sections/03-chorus":"---\nid: chorus\nsource: seed\n---\n\n```cells\n&chorus, &chorusPlays from &song\n&chorus [&song + .15]\n&chorusPlays [0,1,2,3,4]\n```\n\nA chorus: the song's intensity and 0.15 more, everyone playing.\n\nA section kind (#810, decisions 096 and 097): what a section of this kind holds, by name, for a section plan to splice.\n- **`&chorus`**, its intensity: the song's, its main parameter `&song`, plus its offset, a sum of values (decision 096), held to 0…1 where it is read. A plan lists the kinds a section a step, `&intensity step=1m/8 &intro &verse &chorus …` (decision 097).\n- **`&chorusPlays`**, who plays: the band's entries, by `&band`'s order (`fragments/bands/01-band.md`): 0 the drums, 1 the bass, 2 the pad, 3 the stab, 4 the lead. A plan splices it into a selector over the band, `&form over=&band step=1m/8 &introPlays &versePlays …` (decision 061).\n\nJambot has no chorus: its numbers are chosen here (#810 rung 2). It lies between a groove (0) and a drop (+0.3), a lift a verse–chorus song returns to, not a drop's peak: 0.25 above the verse, about as far as a build climbs in half its bars.\n\nIt has no style: a kind is taken by its name, inside a song form that has one (decision 090), so no query returns it.\n\n**Its signature** (decision 065): `&chorus, &chorusPlays from &song`. `&chorus, &chorusPlays from chorus &song` takes a copy of it, `&song` its main argument, the song's intensity: a cell that is one number (`&song .55`), or a line that moves.\n","sections/04-groove":"---\nid: groove\nsource: seed\n---\n\n```cells\n&groove, &groovePlays from &song\n&groove [&song + 0]\n&groovePlays [0,1,2,3,4]\n```\n\nA groove: the song's own intensity, everyone playing.\n\nA section kind (#810, decisions 096 and 097): what a section of this kind holds, by name, for a section plan to splice.\n- **`&groove`**, its intensity: the song's, its main parameter `&song`, plus its offset, a sum of values (decision 096), held to 0…1 where it is read. A plan lists the kinds a section a step, `&intensity step=1m/8 &intro &verse &chorus …` (decision 097).\n- **`&groovePlays`**, who plays: the band's entries, by `&band`'s order (`fragments/bands/01-band.md`): 0 the drums, 1 the bass, 2 the pad, 3 the stab, 4 the lead. A plan splices it into a selector over the band, `&form over=&band step=1m/8 &introPlays &versePlays …` (decision 061).\n\nLifted from yggi/jambot packages/engine/src/form.ts @ c472cf7: `ENERGY_OFFSET.groove` 0. The section Jambot's chain stays in where entropy is low.\n\nIt has no style: a kind is taken by its name, inside a song form that has one (decision 090), so no query returns it.\n\n**Its signature** (decision 065): `&groove, &groovePlays from &song`. `&groove, &groovePlays from groove &song` takes a copy of it, `&song` its main argument, the song's intensity: a cell that is one number (`&song .55`), or a line that moves.\n","sections/05-bridge":"---\nid: bridge\nsource: seed\n---\n\n```cells\n&bridge, &bridgePlays from &song\n&bridge [&song + -.1]\n&bridgePlays [0,1,2,3,4]\n```\n\nA bridge: the song's intensity less 0.1, everyone playing.\n\nA section kind (#810, decisions 096 and 097): what a section of this kind holds, by name, for a section plan to splice.\n- **`&bridge`**, its intensity: the song's, its main parameter `&song`, plus its offset, a sum of values (decision 096), held to 0…1 where it is read. A plan lists the kinds a section a step, `&intensity step=1m/8 &intro &verse &chorus …` (decision 097).\n- **`&bridgePlays`**, who plays: the band's entries, by `&band`'s order (`fragments/bands/01-band.md`): 0 the drums, 1 the bass, 2 the pad, 3 the stab, 4 the lead. A plan splices it into a selector over the band, `&form over=&band step=1m/8 &introPlays &versePlays …` (decision 061).\n\nLifted from yggi/jambot packages/engine/src/form.ts @ c472cf7: `ENERGY_OFFSET.bridge` −0.1.\n\nIt has no style: a kind is taken by its name, inside a song form that has one (decision 090), so no query returns it.\n\n**Its signature** (decision 065): `&bridge, &bridgePlays from &song`. `&bridge, &bridgePlays from bridge &song` takes a copy of it, `&song` its main argument, the song's intensity: a cell that is one number (`&song .55`), or a line that moves.\n","sections/06-build":"---\nid: build\nsource: seed\n---\n\n```cells\n&build, &buildPlays from &song\n&build [&song + -.15 + &buildRise * .45]\n&buildRise step=1m%8 0 .142857142857 .285714285714 .428571428571 .571428571429 .714285714286 .857142857143 1\n&buildPlays [0,1,2,3,4]\n```\n\nA build: the song's intensity from 0.15 below it to 0.3 above it, rising by the bar over its eight bars, everyone playing.\n\nA section kind (#810, decisions 096 and 097): what a section of this kind holds, by name, for a section plan to splice.\n- **`&build`**, its intensity: the song's, its main parameter `&song`, plus its offset, a sum of values (decision 096), held to 0…1 where it is read. A plan lists the kinds a section a step, `&intensity step=1m/8 &intro &verse &chorus …` (decision 097).\n- **`&buildPlays`**, who plays: the band's entries, by `&band`'s order (`fragments/bands/01-band.md`): 0 the drums, 1 the bass, 2 the pad, 3 the stab, 4 the lead. A plan splices it into a selector over the band, `&form over=&band step=1m/8 &introPlays &versePlays …` (decision 061).\n\nLifted from yggi/jambot packages/engine/src/form.ts @ c472cf7: `barEnergy`'s build, −0.15 + 0.45 · bar / 7. Its ramp is `&buildRise`, a line by the bar from 0 to 1 over eight bars (k/7 to twelve places, its lap eight bars: `step=1m%8`), so a build that starts on a section's first bar, a multiple of eight, climbs from its first bar to its last. Jambot's drummer fills its last bar from the half (`drums.ts`): notes, the composer's.\n\nIt has no style: a kind is taken by its name, inside a song form that has one (decision 090), so no query returns it.\n\n**Its signature** (decision 065): `&build, &buildPlays from &song`. `&build, &buildPlays from build &song` takes a copy of it, `&song` its main argument, the song's intensity: a cell that is one number (`&song .55`), or a line that moves.\n","sections/07-drop":"---\nid: drop\nsource: seed\n---\n\n```cells\n&drop, &dropPlays from &song\n&drop [&song + .3]\n&dropPlays [0,1,2,3,4]\n```\n\nA drop: the song's intensity and 0.3 more, everyone playing.\n\nA section kind (#810, decisions 096 and 097): what a section of this kind holds, by name, for a section plan to splice.\n- **`&drop`**, its intensity: the song's, its main parameter `&song`, plus its offset, a sum of values (decision 096), held to 0…1 where it is read. A plan lists the kinds a section a step, `&intensity step=1m/8 &intro &verse &chorus …` (decision 097).\n- **`&dropPlays`**, who plays: the band's entries, by `&band`'s order (`fragments/bands/01-band.md`): 0 the drums, 1 the bass, 2 the pad, 3 the stab, 4 the lead. A plan splices it into a selector over the band, `&form over=&band step=1m/8 &introPlays &versePlays …` (decision 061).\n\nLifted from yggi/jambot packages/engine/src/form.ts @ c472cf7: `ENERGY_OFFSET.drop` +0.3. Jambot's build always drops (`FOLLOWERS.build`).\n\nIt has no style: a kind is taken by its name, inside a song form that has one (decision 090), so no query returns it.\n\n**Its signature** (decision 065): `&drop, &dropPlays from &song`. `&drop, &dropPlays from drop &song` takes a copy of it, `&song` its main argument, the song's intensity: a cell that is one number (`&song .55`), or a line that moves.\n","sections/08-breakdown":"---\nid: breakdown\nsource: seed\n---\n\n```cells\n&breakdown, &breakdownPlays from &song\n&breakdown [&song + -.45]\n&breakdownPlays [0,1,2]\n```\n\nA breakdown: the song's intensity less 0.45, the drums, the bass and the pad playing, the stab and the lead resting.\n\nA section kind (#810, decisions 096 and 097): what a section of this kind holds, by name, for a section plan to splice.\n- **`&breakdown`**, its intensity: the song's, its main parameter `&song`, plus its offset, a sum of values (decision 096), held to 0…1 where it is read. A plan lists the kinds a section a step, `&intensity step=1m/8 &intro &verse &chorus …` (decision 097).\n- **`&breakdownPlays`**, who plays: the band's entries, by `&band`'s order (`fragments/bands/01-band.md`): 0 the drums, 1 the bass, 2 the pad, 3 the stab, 4 the lead. A plan splices it into a selector over the band, `&form over=&band step=1m/8 &introPlays &versePlays …` (decision 061).\n\nLifted from yggi/jambot packages/engine/src/form.ts @ c472cf7: `ENERGY_OFFSET.breakdown` −0.45; the lead rests (`lead.ts`), and the comp pads only, no stab (`comp.ts`: `stabDensity` 0 where `quiet`). How the others play there is notes, the composer's: the drums hats alone and a snare fill in its last bar (`drums.ts`), the bass each chord's root held (`bass.ts`).\n\nIt has no style: a kind is taken by its name, inside a song form that has one (decision 090), so no query returns it.\n\n**Its signature** (decision 065): `&breakdown, &breakdownPlays from &song`. `&breakdown, &breakdownPlays from breakdown &song` takes a copy of it, `&song` its main argument, the song's intensity: a cell that is one number (`&song .55`), or a line that moves.\n","sections/09-outro":"---\nid: outro\nsource: seed\n---\n\n```cells\n&outro, &outroPlays from &song\n&outro [&song + &outroFall * -.45]\n&outroFall step=1m%8 0 .142857142857 .285714285714 .428571428571 .571428571429 .714285714286 .857142857143 1\n&outroPlays [0,1,2,3]\n```\n\nAn outro: the song's intensity falling by the bar to 0.45 below it over its eight bars, the lead resting.\n\nA section kind (#810, decisions 096 and 097): what a section of this kind holds, by name, for a section plan to splice.\n- **`&outro`**, its intensity: the song's, its main parameter `&song`, plus its offset, a sum of values (decision 096), held to 0…1 where it is read. A plan lists the kinds a section a step, `&intensity step=1m/8 &intro &verse &chorus …` (decision 097).\n- **`&outroPlays`**, who plays: the band's entries, by `&band`'s order (`fragments/bands/01-band.md`): 0 the drums, 1 the bass, 2 the pad, 3 the stab, 4 the lead. A plan splices it into a selector over the band, `&form over=&band step=1m/8 &introPlays &versePlays …` (decision 061).\n\nJambot has no outro (its song never ends: yggi/jambot#547 rung 5): its numbers are chosen here (#810 rung 2). It is a build turned round, its ramp `&outroFall` from 0 to 1 by the bar (k/7), the song's intensity falling to a breakdown's (−0.45) by its last bar, and the lead resting as in an intro, the song closing as it opened.\n\nIt has no style: a kind is taken by its name, inside a song form that has one (decision 090), so no query returns it.\n\n**Its signature** (decision 065): `&outro, &outroPlays from &song`. `&outro, &outroPlays from outro &song` takes a copy of it, `&song` its main argument, the song's intensity: a cell that is one number (`&song .55`), or a line that moves.\n","sections/10-solo":"---\nid: solo\nsource: seed\n---\n\n```cells\n&solo, &soloPlays from &song\n&solo [&song + .05]\n&soloPlays [0,1,3,4]\n```\n\nA solo: the lead blows over the changes and the rhythm section comps under it, the pad laying out to leave it room; the song's intensity and 0.05 more, a groove's lifted by the soloist. Jambot has none: its numbers are chosen here, a jazz chorus of solos (the stab the comping piano or guitar, the lead the horn). Taken by the jazz song form, `head_solos_head`, for its three choruses of solos.\n\nA section kind (#810, decisions 096 and 097): what a section of this kind holds, by name, for a section plan to splice (`chorus` says how): **`&solo`**, its intensity, the song's plus its offset; **`&soloPlays`**, who plays, the band's entries by `&band`'s order (0 the drums, 1 the bass, 2 the pad, 3 the stab, 4 the lead).\n\nIt has no style: a kind is taken by its name, inside a song form that has one (decision 090), so no query returns it; the song forms that take it are found by style.\n\n**Its signature** (decision 065): `&solo, &soloPlays from &song`. `&solo, &soloPlays from solo &song` takes a copy of it, `&song` its main argument.\n","sections/11-coro":"---\nid: coro\nsource: seed\n---\n\n```cells\n&coro, &coroPlays from &song\n&coro [&song + .2]\n&coroPlays [0,1,2,3,4]\n```\n\nA coro: salsa's second half, its montuno section, the coro answered by the singer's pregón over the piano's montuno, everyone playing and the band at its hottest but for the mambo; the song's intensity and 0.2 more, between a chorus and a drop. Jambot has none: its numbers are chosen here. Taken by the salsa song form, `son_montuno`.\n\nA section kind (#810, decisions 096 and 097): what a section of this kind holds, by name, for a section plan to splice (`chorus` says how): **`&coro`**, its intensity, the song's plus its offset; **`&coroPlays`**, who plays, the band's entries by `&band`'s order (0 the drums, 1 the bass, 2 the pad, 3 the stab, 4 the lead).\n\nIt has no style: a kind is taken by its name, inside a song form that has one (decision 090), so no query returns it; the song forms that take it are found by style.\n\n**Its signature** (decision 065): `&coro, &coroPlays from &song`. `&coro, &coroPlays from coro &song` takes a copy of it, `&song` its main argument.\n","sections/12-mambo":"---\nid: mambo\nsource: seed\n---\n\n```cells\n&mambo, &mamboPlays from &song\n&mambo [&song + .25]\n&mamboPlays [0,1,3]\n```\n\nA mambo: the horns' section, their riffs (the stab) over the drums and the bass, the pad and the lead out, the band's peak before the last coro; the song's intensity and 0.25 more. Jambot has none: its numbers are chosen here. Taken by the salsa song form, `son_montuno`.\n\nA section kind (#810, decisions 096 and 097): what a section of this kind holds, by name, for a section plan to splice (`chorus` says how): **`&mambo`**, its intensity, the song's plus its offset; **`&mamboPlays`**, who plays, the band's entries by `&band`'s order (0 the drums, 1 the bass, 2 the pad, 3 the stab, 4 the lead).\n\nIt has no style: a kind is taken by its name, inside a song form that has one (decision 090), so no query returns it; the song forms that take it are found by style.\n\n**Its signature** (decision 065): `&mambo, &mamboPlays from &song`. `&mambo, &mamboPlays from mambo &song` takes a copy of it, `&song` its main argument.\n","songs/01-verse-chorus":`---
id: verse_chorus
source: seed
---

\`\`\`cells
&verseChorus, &verseChorusPlays from &song style=(&synthPop | &chiptune | &electroSwing | &pop)
&verseChorus &intro &verse &chorus &verse &chorus &bridge &chorus &outro
&verseChorusPlays &introPlays &versePlays &chorusPlays &versePlays &chorusPlays &bridgePlays &chorusPlays &outroPlays
&intro, &introPlays from intro &song
&verse, &versePlays from verse &song
&chorus, &chorusPlays from chorus &song
&bridge, &bridgePlays from bridge &song
&outro, &outroPlays from outro &song
\`\`\`

A verse–chorus song: an intro, two verses each answered by its chorus, a bridge, the chorus once more, and an outro.

A song form (#810): its sections in order, each a section kind taken by name (\`fragments/sections/\`), 8 sections, 64 bars at eight bars a section.
- **\`&verseChorus\`**, the song's intensity section by section: each step a kind's (\`&verse\` …), the song's plus the kind's offset (decision 096). A score splices it a section a step, \`&intensity step=1m/8 &verseChorus\`, and passes it to the band (decision 097).
- **\`&verseChorusPlays\`**, who plays section by section: each step a kind's entries over the band. A score splices it into its selector over the band, \`&form over=&band step=1m/8 &verseChorusPlays\` (decision 061).

It ends where its last section ends, and comes round: a song is its form's length, so a new one starts at a section boundary (yggi/jambot#547 rung 5).

Where pop's idiom is: Pop itself (#947), Synth-pop, Chiptune (a game's title tune written as a pop song) and Electro swing (vocal swing remade as a pop single), the song a radio plays whole. Each of those styles finds it first, at its own point (\`npm run coverage -- --facet song\`; the owner, 2026-11-09: "form follows idiom. same for sections").

**Its signature** (decision 065): \`&verseChorus, &verseChorusPlays from &song\`. \`&verseChorus, &verseChorusPlays from verse_chorus &song\` takes a copy of it, \`&song\` its main argument, the song's intensity (\`&song .55\`).
`,"songs/02-build-drop":`---
id: build_drop
source: seed
---

\`\`\`cells
&buildDrop, &buildDropPlays from &song style=(&techno | &acid | &happyHardcore | &elektro)
&buildDrop &intro &groove &build &drop &breakdown &build &drop &outro
&buildDropPlays &introPlays &groovePlays &buildPlays &dropPlays &breakdownPlays &buildPlays &dropPlays &outroPlays
&intro, &introPlays from intro &song
&groove, &groovePlays from groove &song
&build, &buildPlays from build &song
&drop, &dropPlays from drop &song
&breakdown, &breakdownPlays from breakdown &song
&outro, &outroPlays from outro &song
\`\`\`

A build and a drop, twice: an intro, a groove, a build that drops, a breakdown, a second build and drop, and an outro.

A song form (#810): its sections in order, each a section kind taken by name (\`fragments/sections/\`), 8 sections, 64 bars at eight bars a section.
- **\`&buildDrop\`**, the song's intensity section by section: each step a kind's (\`&verse\` …), the song's plus the kind's offset (decision 096). A score splices it a section a step, \`&intensity step=1m/8 &buildDrop\`, and passes it to the band (decision 097).
- **\`&buildDropPlays\`**, who plays section by section: each step a kind's entries over the band. A score splices it into its selector over the band, \`&form over=&band step=1m/8 &buildDropPlays\` (decision 061).

It ends where its last section ends, and comes round: a song is its form's length, so a new one starts at a section boundary (yggi/jambot#547 rung 5).

Where the dance floor's idiom is: Techno, Acid, Happy hardcore and Elektro, the tension and release Jambot's own chain plays at high energy (a build always drops, \`FOLLOWERS.build\`). Each of those styles finds it first, at its own point (\`npm run coverage -- --facet song\`; the owner, 2026-11-09: "form follows idiom. same for sections").

**Its signature** (decision 065): \`&buildDrop, &buildDropPlays from &song\`. \`&buildDrop, &buildDropPlays from build_drop &song\` takes a copy of it, \`&song\` its main argument, the song's intensity (\`&song .55\`).
`,"songs/03-groove-breakdown":`---
id: groove_breakdown
source: seed
---

\`\`\`cells
&grooveBreakdown, &grooveBreakdownPlays from &song style=(&deepHouse | &ambient | &darkAmbient | &tripHop | &lofi | &spooky)
&grooveBreakdown &intro &groove &groove &breakdown &groove &groove &outro
&grooveBreakdownPlays &introPlays &groovePlays &groovePlays &breakdownPlays &groovePlays &groovePlays &outroPlays
&intro, &introPlays from intro &song
&groove, &groovePlays from groove &song
&breakdown, &breakdownPlays from breakdown &song
&outro, &outroPlays from outro &song
\`\`\`

A groove and its breakdown: an intro, a long groove, a breakdown in the middle, the groove again, and an outro.

A song form (#810): its sections in order, each a section kind taken by name (\`fragments/sections/\`), 7 sections, 56 bars at eight bars a section.
- **\`&grooveBreakdown\`**, the song's intensity section by section: each step a kind's (\`&verse\` …), the song's plus the kind's offset (decision 096). A score splices it a section a step, \`&intensity step=1m/8 &grooveBreakdown\`, and passes it to the band (decision 097).
- **\`&grooveBreakdownPlays\`**, who plays section by section: each step a kind's entries over the band. A score splices it into its selector over the band, \`&form over=&band step=1m/8 &grooveBreakdownPlays\` (decision 061).

It ends where its last section ends, and comes round: a song is its form's length, so a new one starts at a section boundary (yggi/jambot#547 rung 5).

Where a groove is the song: Deep house, Ambient, Dark ambient, Trip hop, Lo-fi hip hop and Spooky, music that holds one state and thins it once rather than climbing to a peak. Each of those styles finds it first, at its own point (\`npm run coverage -- --facet song\`; the owner, 2026-11-09: "form follows idiom. same for sections").

**Its signature** (decision 065): \`&grooveBreakdown, &grooveBreakdownPlays from &song\`. \`&grooveBreakdown, &grooveBreakdownPlays from groove_breakdown &song\` takes a copy of it, \`&song\` its main argument, the song's intensity (\`&song .55\`).
`,"songs/04-head-solos-head":"---\nid: head_solos_head\nsource: seed\n---\n\n```cells\n&headSolosHead, &headSolosHeadPlays from &song style=(&swingJazz | &bossaNova | &bluesShuffle)\n&headSolosHead &intro &chorus &solo &solo &solo &chorus &outro\n&headSolosHeadPlays &introPlays &chorusPlays &soloPlays &soloPlays &soloPlays &chorusPlays &outroPlays\n&intro, &introPlays from intro &song\n&chorus, &chorusPlays from chorus &song\n&solo, &soloPlays from solo &song\n&outro, &outroPlays from outro &song\n```\n\nHead, solos, head: an intro, the head (the tune, `&chorus`, everyone playing), three choruses of solos over the changes (`&solo`: the lead blowing, the rhythm section comping, the pad out), the head again, and an outro.\n\nA song form (#810): its sections in order, each a section kind taken by name (`fragments/sections/`), 7 sections, 56 bars at eight bars a section.\n- **`&headSolosHead`**, the song's intensity section by section: each step a kind's (`&verse` …), the song's plus the kind's offset (decision 096). A score splices it a section a step, `&intensity step=1m/8 &headSolosHead`, and passes it to the band (decision 097).\n- **`&headSolosHeadPlays`**, who plays section by section: each step a kind's entries over the band. A score splices it into its selector over the band, `&form over=&band step=1m/8 &headSolosHeadPlays` (decision 061).\n\nIt ends where its last section ends, and comes round: a song is its form's length, so a new one starts at a section boundary (yggi/jambot#547 rung 5).\n\nWhere jazz's idiom is: Swing jazz, Bossa nova and a Blues shuffle, a tune stated, blown over, and stated again. A jazz \"chorus\" is one pass through the tune; here the head is the section kind `chorus`, the solos `solo`. Each of those styles finds it first, at its own point (`npm run coverage -- --facet song`; the owner, 2026-11-09: \"form follows idiom. same for sections\").\n\n**Its signature** (decision 065): `&headSolosHead, &headSolosHeadPlays from &song`. `&headSolosHead, &headSolosHeadPlays from head_solos_head &song` takes a copy of it, `&song` its main argument, the song's intensity (`&song .55`).\n","songs/05-strophic":`---
id: strophic
source: seed
---

\`\`\`cells
&strophic, &strophicPlays from &song style=(&kinderlied | &seaShanty | &waltz)
&strophic &intro &verse &verse &verse &verse &outro
&strophicPlays &introPlays &versePlays &versePlays &versePlays &versePlays &outroPlays
&intro, &introPlays from intro &song
&verse, &versePlays from verse &song
&outro, &outroPlays from outro &song
\`\`\`

A strophic song: an intro, the same verse four times, and an outro.

A song form (#810): its sections in order, each a section kind taken by name (\`fragments/sections/\`), 6 sections, 48 bars at eight bars a section.
- **\`&strophic\`**, the song's intensity section by section: each step a kind's (\`&verse\` …), the song's plus the kind's offset (decision 096). A score splices it a section a step, \`&intensity step=1m/8 &strophic\`, and passes it to the band (decision 097).
- **\`&strophicPlays\`**, who plays section by section: each step a kind's entries over the band. A score splices it into its selector over the band, \`&form over=&band step=1m/8 &strophicPlays\` (decision 061).

It ends where its last section ends, and comes round: a song is its form's length, so a new one starts at a section boundary (yggi/jambot#547 rung 5).

Where a song is sung verse after verse to one tune: Kinderlied, a Sea shanty and a Waltz. The tune keeps its own form inside each verse (the owner, 2026-11-11: "tunes own form beats the style"): Twinkle's ternary is the verse's, not the song's. Each of those styles finds it first, at its own point (\`npm run coverage -- --facet song\`; the owner, 2026-11-09: "form follows idiom. same for sections").

**Its signature** (decision 065): \`&strophic, &strophicPlays from &song\`. \`&strophic, &strophicPlays from strophic &song\` takes a copy of it, \`&song\` its main argument, the song's intensity (\`&song .55\`).
`,"songs/06-vamp":"---\nid: vamp\nsource: seed\n---\n\n```cells\n&vamp, &vampPlays from &song style=&funk\n&vamp &intro &groove &groove &bridge &groove &breakdown &groove &outro\n&vampPlays &introPlays &groovePlays &groovePlays &bridgePlays &groovePlays &breakdownPlays &groovePlays &outroPlays\n&intro, &introPlays from intro &song\n&groove, &groovePlays from groove &song\n&bridge, &bridgePlays from bridge &song\n&breakdown, &breakdownPlays from breakdown &song\n&outro, &outroPlays from outro &song\n```\n\nA vamp with its breaks: an intro, the groove vamped, a bridge, the groove, a breakdown (the band drops out to the rhythm), the groove again, and an outro.\n\nA song form (#810): its sections in order, each a section kind taken by name (`fragments/sections/`), 8 sections, 64 bars at eight bars a section.\n- **`&vamp`**, the song's intensity section by section: each step a kind's (`&verse` …), the song's plus the kind's offset (decision 096). A score splices it a section a step, `&intensity step=1m/8 &vamp`, and passes it to the band (decision 097).\n- **`&vampPlays`**, who plays section by section: each step a kind's entries over the band. A score splices it into its selector over the band, `&form over=&band step=1m/8 &vampPlays` (decision 061).\n\nIt ends where its last section ends, and comes round: a song is its form's length, so a new one starts at a section boundary (yggi/jambot#547 rung 5).\n\nWhere the vamp is the song: Funk, one groove held long, broken by a bridge and a breakdown (funk's break); Salsa finds its own form, `son_montuno`. Funk finds it first, at its own point (`npm run coverage -- --facet song`; the owner, 2026-11-09: \"form follows idiom. same for sections\").\n\n**Its signature** (decision 065): `&vamp, &vampPlays from &song`. `&vamp, &vampPlays from vamp &song` takes a copy of it, `&song` its main argument, the song's intensity (`&song .55`).\n","songs/07-binary":"---\nid: binary\nsource: seed\n---\n\n```cells\n&binary, &binaryPlays from &song style=(&baroque | &march)\n&binary &verse &verse &bridge &bridge\n&binaryPlays &versePlays &versePlays &bridgePlays &bridgePlays\n&verse, &versePlays from verse &song\n&bridge, &bridgePlays from bridge &song\n```\n\nA binary form, A A B B: its first strain twice (`&verse`), its second twice (`&bridge`).\n\nA song form (#810): its sections in order, each a section kind taken by name (`fragments/sections/`), 4 sections, 32 bars at eight bars a section.\n- **`&binary`**, the song's intensity section by section: each step a kind's (`&verse` …), the song's plus the kind's offset (decision 096). A score splices it a section a step, `&intensity step=1m/8 &binary`, and passes it to the band (decision 097).\n- **`&binaryPlays`**, who plays section by section: each step a kind's entries over the band. A score splices it into its selector over the band, `&form over=&band step=1m/8 &binaryPlays` (decision 061).\n\nIt ends where its last section ends, and comes round: a song is its form's length, so a new one starts at a section boundary (yggi/jambot#547 rung 5).\n\nWhere a dance or a march is the song: Baroque (a suite's dance in two repeated halves) and a March (its strains, each repeated). Each of those styles finds it first, at its own point (`npm run coverage -- --facet song`; the owner, 2026-11-09: \"form follows idiom. same for sections\").\n\n**Its signature** (decision 065): `&binary, &binaryPlays from &song`. `&binary, &binaryPlays from binary &song` takes a copy of it, `&song` its main argument, the song's intensity (`&song .55`).\n","songs/08-son-montuno":"---\nid: son_montuno\nsource: seed\n---\n\n```cells\n&sonMontuno, &sonMontunoPlays from &song style=&salsa\n&sonMontuno &intro &verse &verse &coro &mambo &coro &outro\n&sonMontunoPlays &introPlays &versePlays &versePlays &coroPlays &mamboPlays &coroPlays &outroPlays\n&intro, &introPlays from intro &song\n&verse, &versePlays from verse &song\n&coro, &coroPlays from coro &song\n&mambo, &mamboPlays from mambo &song\n&outro, &outroPlays from outro &song\n```\n\nSalsa's form: an intro, the song itself (its verses, the son), then the montuno section (the kind `coro`: the coro answered by the singer over the piano's figure), the mambo, the horns' riffs at the band's peak, the coro again, and an outro (#720's bonus: section kinds of a style's own).\n\nA song form (#810): its sections in order, each a section kind taken by name (`fragments/sections/`), 7 sections, 56 bars at eight bars a section.\n- **`&sonMontuno`**, the song's intensity section by section: each step a kind's, the song's plus the kind's offset (decision 096). A score splices it a section a step, `&intensity step=1m/8 &sonMontuno`, and passes it to the band (decision 097).\n- **`&sonMontunoPlays`**, who plays section by section. A score splices it into its selector over the band, `&form over=&band step=1m/8 &sonMontunoPlays` (decision 061).\n\nIt ends where its last section ends, and comes round (yggi/jambot#547 rung 5). Where its idiom is: Salsa, which finds it first, at its own point (`npm run coverage -- --facet song`; the owner, 2026-11-09: \"form follows idiom. same for sections\"); Salsa found `vamp` before.\n\n**Its signature** (decision 065): `&sonMontuno, &sonMontunoPlays from &song`. `&sonMontuno, &sonMontunoPlays from son_montuno &song` takes a copy of it, `&song` its main argument, the song's intensity (`&song .55`).\n","stab/01-charleston-stabs":"---\nid: charleston_stabs\nsource: seed\nlifted: yggi/cells examples/electroswing.md @ 2c120d4\n---\n\n```cells\n&stabline from &harm style=&electroSwing * .4\n&stabline step=8n%4m &charleston!3 &push\n&charleston over=&harm step=8n [0,1,2] ~ ~ [0,1,2] ~@4\n&push over=&harm step=8n [0,1,2] ~ ~ [0,1,2] ~ [0,1,2] ~ &ahead\n&ahead over=&harm[>>] [1,2,3]\n```\n\nThe stabs of [Electro swing, in pieces](../../examples/electroswing.md): the Charleston, a chord on one and on the and of two, three bars, and a fourth that pushes: its last stab, on the and of four, is the next chord, its third and fifth with its root on top (`&ahead over=&harm[>>]`, as the funk bass anticipates with `&bassNext`).\nIt is the part the stab performer plays (`&stabline`, decision 058), the first of the facet `stab`, as the bass lines are the bass performer's: its chords are indices into the chord in force (`over=&harm`), so its holes are `&harm` and a meter, and its velocities are the performer's (`&stabLevel`).\n`&charleston`, `&push` and `&ahead` are its helpers: `use &stabline from charleston_stabs` takes them.\nIt is the example's line at the commit it was lifted from, but for that last stab, which there read the chord in force (the owner's review of #305).\n\nAt a point proposed for an Electro swing preset (sync .55, harm .75, bite .6, mood .5), weight 0.4, so no other preset finds it within Jambot's miss distance (0.3; at weight 1 it was the first stab of five, #404): no preset of Jambot's sits there yet, and the axes are Jambot's (decision 041), so the point is this file's, Jambot's to adopt.\n\n**Its signature** (decision 065): `&stabline from &harm`. `&stabline from charleston_stabs &harm` takes a copy of it, `&harm` its main argument.\n","stab/02-spooky-stabs":"---\nid: spooky_stabs\nsource: seed\nlifted: yggi/cells examples/spooky.md @ a8de625f\n---\n\n```cells\n&stabline from &harm style=&spooky * .4\n&stabline over=&harm step=8n ~ [0,1,2] ~ ~ ~ ~ [0,1,2] ~ ~ ~\n```\n\nThe stabs of [Spooky, in pieces](../../examples/spooky.md): a chord on the second eighth of a bar of five beats and another on the seventh, so they fall off the heartbeat and never twice in the same place in the beat.\nIt is the part the stab performer plays (`&stabline`, decision 058): its chords are indices into the chord in force (`over=&harm`), so its holes are `&harm` and a meter of five beats, and its velocities are the performer's (`&stabLevel`).\n\nAt Spooky's point (sync .2, harm .9, bite .3, mood .3), weight 0.4, so no other preset finds it within the miss distance (Lo-fi hip hop at weight 1, #572), as the facet `stab`: Spooky's own stab, as `charleston_stabs` is Electro swing's (#572, its parts by facet).\n","stab/03-rave-stabs":`---
id: rave_stabs
source: seed
lifted: yggi/cells examples/hypercell.md @ 014c4c73
---

\`\`\`cells
&stabline from &harm style=&happyHardcore * .4
&stabline over=&harm step=8n ~ [0,1,2] ~ [0,1,2] ~ [0,1,2] ~ [0,1,2]
\`\`\`

The rave stabs of [Hypercell](../../examples/hypercell.md): the chord in force on every offbeat eighth, against the four-on-the-floor kick, as 90s happy hardcore and eurodance stab.
It is the part the stab performer plays (\`&stabline\`, decision 058): indices into the chord in force (\`over=&harm\`), its velocities the performer's.

At Happy hardcore's point (sync .25, harm .45, bite .8, mood .9), weight 0.4, so no other preset finds it within the miss distance (Synth-pop, Deep house and Kinderlied at weight 1, #572), as the facet \`stab\` (#572).
`,"styles/01-styles":`---
id: styles
source: seed
---

\`\`\`cells
* from style=(&synthPop | &techno | &deepHouse | &ambient | &lofi | &funk | &bossaNova | &swingJazz | &electroSwing | &spooky | &kinderlied | &acid | &happyHardcore | &elektro | &darkAmbient | &baroque | &bluesShuffle | &seaShanty | &chiptune | &salsa | &waltz | &march | &tripHop | &pop)
&synthPop map=style label="Synth-pop" step=108bpm [&pop + &(map=style harm=.05 bite=.05 mood=-.2)] ± .1
&techno map=style label="Techno" step=130bpm sync=.12 harm=0 bite=1 mood=.4
&deepHouse map=style label="Deep house" step=122bpm sync=.35 harm=.55 bite=.65 mood=.65
&ambient map=style label="Ambient" step=72bpm sync=.05 harm=.3 bite=0 mood=.9
&lofi map=style label="Lo-fi hip hop" step=84bpm sync=.5 harm=.75 bite=.35 mood=.5
&funk map=style label="Funk" step=104bpm sync=1 harm=.12 bite=.85 mood=.65
&bossaNova map=style label="Bossa nova" step=132bpm sync=.75 harm=.85 bite=.45 mood=.9
&swingJazz map=style label="Swing jazz" step=148bpm sync=.35 harm=1 bite=.3 mood=.85
&electroSwing map=style label="Electro swing" step=124bpm sync=.55 harm=.75 bite=.6 mood=.5
&spooky map=style label="Spooky" step=100bpm sync=.2 harm=.9 bite=.3 mood=.3
&kinderlied map=style label="Kinderlied" step=96bpm sync=.1 harm=.12 bite=.5 mood=.95
&acid map=style label="Acid" step=126bpm sync=.45 harm=.05 bite=.85 mood=.35
&happyHardcore map=style label="Happy hardcore" step=160bpm sync=.25 harm=.45 bite=.8 mood=.9
&elektro map=style label="Elektro" step=112bpm sync=.15 harm=.5 bite=.85 mood=.45
&darkAmbient map=style label="Dark ambient" step=76bpm sync=.35 harm=.15 bite=.4 mood=.1
&baroque map=style label="Baroque" step=90bpm sync=.15 harm=.8 bite=.5 mood=.85
&bluesShuffle map=style label="Blues shuffle" step=120bpm sync=.65 harm=.55 bite=.45 mood=.65
&seaShanty map=style label="Sea shanty" step=112bpm sync=.1 harm=.25 bite=.7 mood=.65
&chiptune map=style label="Chiptune" step=144bpm sync=.3 harm=.7 bite=1 mood=.55
&salsa map=style label="Salsa" step=180bpm sync=.9 harm=.5 bite=.7 mood=.75
&waltz map=style label="Waltz" step=150bpm sync=0 harm=.7 bite=.3 mood=.9
&march map=style label="March" step=120bpm sync=0 harm=.1 bite=.75 mood=.7
&tripHop map=style label="Trip-hop" step=80bpm sync=.7 harm=.2 bite=.2 mood=.25
&pop map=style label="Pop" step=116bpm sync=0.15..0.45 harm=0.2..0.6 bite=0.25..0.75 mood=0.4..1
\`\`\`

The library of styles (decision 063 §3, #391, #537): the twenty-four preset styles, each a \`map=style\` cell at its point, its axes by name (cells' table of axes, \`AXES\`), its display name its \`label=\` and its default tempo its \`step=\`. They are Jambot's eight from the prototype, then Electro swing and Spooky (#349), then Kinderlied (yggi/jambot#547), whose 96 bpm is Twinkle's, then four read from the examples (#572, #542): Acid, from *Acid-Cell* (its 303, its riff and its beat), Happy hardcore, from *Hypercell*, and Elektro, from *Zelluläre Aktivität*. Their moods are placed by hand: Acid's minor hypnotic and tense (.35), Happy hardcore's euphoric though it turns on A minor (.9: the mood goes beyond the mode), Elektro's cool (.45). Dark ambient, from *Ghost-Cells*, is the bottom of the mood axis (.1): a minor drone made menacing. Then four more cut from the examples (#542): Baroque, from the Bach pieces, Blues shuffle, from *Swing blues*, Sea shanty, from *Drunken Sailor*, and Chiptune, from *Korobeiniki*; and four placed by hand, with parts written for them (#542): Salsa (the clave's off-beats, the tumbao, mixolydian), Waltz (where 3/4 and the \`waltz\` motif already sat), March (2/4, stamping and bright) and Trip-hop (.7 .2 .2 .25, the offbeat, static, paddy and dark corner no style held).

Then Pop (#947, decision 108), the first with a breadth: an area on each axis, how far the genre spreads, written by its ends (\`sync=0.15..0.45\`, decision 132; \`sync=.3 ± .15\` is its sugar, its centre and half its width). Its centre is mostly straight, triads and a seventh, middling bite and bright; its breadth runs from the ballad to dance pop on sync and bite, and from the bittersweet to the euphoric on mood; its 116 bpm is a pop song's middle. Synth-pop is its sub-genre, written as Pop plus an offset with an area of its own (decision 146): it follows Pop wherever Pop moves, its point where it was, the centre of an area .2 wide on each axis, inside Pop's (\`within\`). Deep house, a point, lies inside Pop's area too. A query at a style reads its point, the centre, alone; a fragment's own area is what a query reads (decision 132).

This file is the presets' one source: \`STYLES\` (\`src/repository/styles.ts\`) reads each as \`{ id, name, point, tempo }\`, and its \`reach\` where it writes one, in this order, and a frontend takes its presets from there. Only the library reads the \`step=\`: \`style=\` and a query read the point, so a style has no tempo (decision 037, D6).

A score names its section's style by one of them where the section sits exactly on it, and by its numbers or a mix of them where it doesn't:

\`\`\`text
&funk from styles
&style label="Funk" style=&funk
\`\`\`

The default band reads the style through \`&style\` (\`band\`: its bass's and its lead's cutoff), and so does its choice of instruments (\`resolveBand\`): Spooky's, named, plays the round bass, the organ, the celesta and the theremin, as its numbers do.

The points were lifted from yggi/jambot \`packages/engine/src/style.ts\` @ 7b078e8, with their tempos @ dcc414d. Associated once at each of them, as the facet \`style\`, at weight 1: the style nearest a point is a query (\`{ facet: 'style' }\`), and a test holds the association to the cells' points.
`};function bc(){let e=hc(yc);if(`problems`in e)throw Error(`The seed library doesn't read: ${e.problems.join(`; `)}`);return e.files}let xc=bc(),Sc=e=>ic(e.fragment),Cc=e=>xc.filter(t=>t.path.startsWith(`${e}/`)).flatMap(Sc),wc=Cc(`instruments`);Object.fromEntries(ba.map(e=>[e.note,e.name]));let Tc=Object.fromEntries(wc.find(e=>e.id===`gm_kit`).text.split(`
`).flatMap(e=>{let t=/^&(\w+) (.*)$/.exec(e);return t?[[t[1],t[2]]]:[]}));[...Object.keys(Tc)];let Ec=/* @__PURE__ */ `oscillator.tone.rests.semitones.twovoices.steps.clock.voice.effects.band-pass.compressor.transpose.twinkle.chords.figures.rhythm.drums.swing.advanced-meter.digits.strudel.breve.canon.mirrors.variations.chance.fifths.cycle.circle.arrangement.stereo.waveforms.moving.ramps.helix.noises.style.grids.metronome.fm.musicbox.automaton.kalimba.sympathy.harmonograph.echotape.worn.pipes.dtmf.telegraph.daytime.gate.play-in.midi-out.midi-knobs.lullaby.jazz.funk.drumtrack.ending.ensemble.twelve.five.aksak.waltz.sailor.royal.pertonos.ricercar.korobeiniki.coltrane.bossa.bell.prelude.pachelbel.pop.idm.alpha.studie.just.bwv847.acid.patchbay.zell.cellscape.cellscape2.baustelle.focus.hypercell.onemore.electroswing.spooky.kinderlied.radio.song.brothers.42wales.ghosts.tines.phase.in-c.tape.soundtape.testtones.forks.resonanz.fiveto12`.split(`.`),Dc={"42wales":`---
title: 42 Wales
tags: [genre:electronic, artist:Aphex Twin, chromatic, arrangement]
description: "Drill'n'bass, an original in the manner of Aphex Twin's 54 Cymru Beats: a break that chops and stutters, an acid line, bleeps with echoes, about two minutes forty, then it ends."
trim: 0.82
---

In the manner of Aphex Twin's *54 Cymru Beats*, an original. Everything plays on the seed's engines and their patches (decision 131): the kit crushed and driven (\`wales_kit\`), the acid engine as it is, the lead engine as a plucked triangle (\`wales_bleep\`), the pad, the stab and the riser engines turned by their knobs on the copy's line. Each part's head writes its \`loop=\` alone. D minor, at 168.

\`\`\`cells
&breakNote label="A break that chops: a bar, the bar backwards, ratchets that roll into a stutter, some hits drawn by chance." about=(&break &b1 &b2)
&acidNote label="An acid line in D, moved a fourth up and a tone down." about=(&acid &riff)
&bleepNote label="Bleeps in triplets, a long echo behind them." about=(&bleeps &tune)
&padNote label="Under it, Dm7 – Cmaj7 – Fmaj7 – B♭maj7, two bars each." about=&held
&songNote label="Fourteen sections of eight bars: two minutes forty, then it ends." about=&song
# 42 Wales — everything in semitones from D.
&bar from bar &tempo
&tempo step=free(168bpm, 140..190)

# ---- the break: a bar of sixteenths, a second that rolls into a stutter, its chance hits drawn anew each lap
&b1 tags="break" &bd ~ &hh &hh*3? &sd ~ &bd &hh*3 ~ &bd &sd &cp? ~ &bd*2 &sd*4 &hh
&b2 tags="break" &bd &bd ~ &sd*3 ~ &hh &bd? ~ &sd ~ &bd*2 &tick? &sd*2 ~ &sd*8 &sd*8
&break tags="break" seed=42 step=&breakBar*4 label="the break: a bar, backwards, again, the roll" &b1 &b1[::-1] &b1 &b2
&ticks tags="break" step=&breakBar*3 &tick ~ &tick &tick ~ ~        # triplet ticks over the sixteenths

# ---- the acid: a riff, a fourth up, a tone down
&riff tags="acid" 0 0 12 0 3 ~ 0 7 0 10 ~ 0 15 3 0 5
&acid tags="acid" step=&acidBar*4 label="the acid" &riff!2 &riff^$5 &riff^$-2
&accent tags="acid" map=amp step=16n 1 .5 .8 .5 0 .5 1 0 .6 .5 .9 0 .7 .5 0 1

# ---- the bleeps, in triplets, and the chords under them
&tune tags="bleeps" 12 ~ 15 19 ~ 22 ~ 19 ~ 24 ~ 17
&bleeps tags="bleeps" step=&bleepBar*3 label="bleeps" &tune &tune^$-2 &tune^$3 &tune^$-4
&bleepEcho tags="bleeps" step=pulse*4/3 0
&held tags="pad" step=&padBar/8 label="Dm7 – Cmaj7 – Fmaj7 – B♭maj7" [0,3,7,10] [-2,2,5,9] [3,7,10,14] [-4,0,3,7]
&stabs tags="stabs" step=&stabBar*4 [0,7,12] ~ ~ [0,7,12] ~ ~ [3,10,15] ~ ~ ~ [0,7,12] ~ [5,12,17] ~ ~ ~

# ---- the rise into each drop
&lift tags="rise" step=&riseBar/32 0
&up tags="rise" ramp loop=cycle(&bar)/8 0 .3 1 0

# ---- the instruments: patches and engines, each part's head its loop= alone
&bd tags="break", &sd tags="break", &hh tags="break", &cp tags="break", &tick tags="break" from wales_kit
&acidV tags="acid" loop=D2 from acidbass(accent=&accent, cutoff=.8, res=.7)
&bleepV tags="bleeps" loop=D5 from wales_bleep(time=&bleepEcho)
&padV tags="pad" loop=D4 from synthpad(cutoff=.15, space=.6, attack=.3)
&stabV tags="stabs" loop=D3 from synthstab(cutoff=.55, res=.3, space=.3)
&riser tags="rise" from synthfx(rise=&up)

# ---- the form: eight bars a step
&sections step=4n &breakBar &acidBar &bleepBar &padBar &stabBar &riseBar
&song over=&sections step=1m/8 laps=1 label="pad · bleeps · break · acid · stabs · breakdown · rise · drop · drop · acid · break · rise · all · out" [
      3] [2,3] [0,2,3] [0,1,2] [0,1,4] [2,3] [0,5] [0,1,2,4] [0,1,2,3,4] [0,1] [0,3] [0,5] [0,1,2,3,4] [3]

&out map=sample [&break * .7, &ticks * .6,
                       &acid * &accent * &acidV * .4,
                       &bleeps * &bleepV * .75,
                       &held * &padV * .22,
                       &stabs * &stabV * .35,
                       &lift * &riser * .17]
\`\`\`

The break draws its chance hits anew each lap (\`&hh*3?\`, \`&bd?\`, \`&cp?\`), from the seed \`&break\` writes (the outer braid's, which the throws are keyed on: #1134): it never repeats exactly, and it plays the same every time.
`,acid:`---
title: "Acid-Cell: everybody needs a 303"
tags: [genre:electronic, chromatic, sound]
description: "Acid-Cell — everybody needs a 303: a saw through a resonant filter that opens on every note."
trim: 1.13
---

An original acid line: a saw through a resonant low-pass whose envelope opens on every note, further on the accents, while a hand turns the cutoff and the resonance, slowly (all of it \`lpf=… * &cell\`). The echo is a dotted eighth.

\`\`\`cells
* from style=&acid
&filterNote label="Every note opens the filter (&fenv); accents open it further, and play louder (&accent)." about=(&fenv &accent)
&knobsNote label="Two knobs turn slowly, the cutoff and the resonance: listen to the squeal as they meet." about=(&knob &res)
&bar from bar &tempo
&strike, &thump, &snap, &click from envelopes
&tempo step=free(126bpm, 100..150)
&minor scan(2 1 2 2 1 2 2)                                   # A minor (the voices sit on A)

&riff 0 0 7 0 ~ 0 4 0 6 ~ 0 7 0 2 3 4                      # a bar of sixteenths
&turn 0 0 7 0 ~ 7 6 4 2 ~ 0 4 6 7 9 7                      # … and its answer
&line over=&minor step=16n &riff &turn &riff &riff^$-2      # the last bar a whole tone down
&accent map=amp step=16n 1 .4 .8 .4 0 .4 1 .4 .6 0 .4 1 .4 .5 .4 .4
&fenv map=adsr .003 .18 .1 .06 label="filter envelope"
&knob ramp loop=cycle(&bar)/4 .2 1 .35 .2 label="cutoff knob"
&res ramp loop=cycle(&bar)/8 6 19 6 label="resonance knob"

&b1 [&bd,&hh:0:.3] &hh:0:.2 [&hh:0:.5,&oh:0:.5] &hh:0:.2                    # a beat: the kick, the closed hat's accents, the open hat on the and
&b2 [&bd,&cp,&hh:0:.3] &hh:0:.2 [&hh:0:.5,&oh:0:.5] &hh:0:.2                # … with the clap
&beat step=16n &b1 &b2 &b1 &b2

&tb303 s=saw loop=A2 lpf=110..3800 * &fenv * &accent * &knob lpq=&res delaytime=&bar*4/3 delay=.22 delayfeedback=.35 env=&strike
&bd note=36 gain=.8 oneshot=1 s=sine loop=A1 pitch=0..30 * &(map=adsr 0 .04 0 0) env=&thump
&cp seed=0 note=39 gain=.35 oneshot=1 s=white hpf=1500 env=&snap room=.2
&hh seed=1 note=42 gain=.25 s=white hpf=8000 env=&click
&oh seed=2 note=46 gain=.2 oneshot=1 s=white hpf=7000 env=&(map=adsr 0 .2 0 .1)

&mix map=sample [&line * &accent * &tb303 * .45, &beat]
\`\`\`
`,"advanced-meter":`---
title: "Advanced meter: a bent bar, a leaning three"
tags: [tutorial, rhythm]
tier: 4
description: "A 7/8 of two, two and three whose three leans long, short, short: a bend gives the eighths the lengths of a table, and the bar stays as long as it was."
trim: 1.52
---

Not every bar is made of equal beats.
In the dances of the Balkans and Turkey a bar of seven is counted *short, short, long*: two beats of two eighths and one of three.
This piece is in that seven, and then does to its long beat what swing can't.

\`\`\`cells
&leanNote label="A table of seven numbers, one a eighth: the twos are 3 3 and 3 3, even, the three 4 3 3, long, short, short. bend=8n:&lean gives the eighths those lengths; the bar is as long as before." about=&lean
&depthNote label="The bend's depth is a slider after the table: 0 even, 1 as written, 2 twice as far. Drag it and the three leans more or less, the bar as long as it was." about=&bar
&bar meter("2+2+3") step=&tempo bend=8n:&lean:free(1, 0..2)
&tempo step=free(150bpm, 100..200)
&lean 3 3 3 3 4 3 3

\`\`\`

## Two, two and three

\`meter("2+2+3")\` writes [a bar by its groups](../docs/language/time.md#meters): seven eighths in beats of two, two and three.
Its bpm counts the beats, three to a bar, the last half as long again as the others.
(\`meter("7/8")\` is a seven too, with the three first: 3+2+2.)

A line taps this bar as it taps any other.
\`step=8n\` is seven steps to the bar and \`step=beat\` three, unequal, and neither would have to change if the meter did.

## A three that leans

[Swing](swing.md) leans pairs, and it leaves a group of three even: there is no second of a pair to be late.
So the long beat needs another tool, a **bend**.
[\`bend=8n:&lean\`](../docs/language/foundations.md#feel-on-the-meter) gives the eighths of the bar the numbers of a table as their lengths, in turn.
\`&lean 3 3 3 3 4 3 3\` is one number an eighth: the twos are 3 and 3, even, and the three is 4, 3, 3, long, short, short.

The numbers are shares of the bar, so the bar stays as long as it was, and what one eighth gains the others give.
Here they add up to 22, and the long beat has 10 of them, a little more than its three sevenths: at this tempo it starts about 30 milliseconds early, and the two short beats are shorter by as much between them.
To lean inside the three and leave every beat where it was, the groups have to add up to 2 : 2 : 3, as in \`10 10 10 10 12 9 9\`: 20, 20 and 30, and the 12, 9, 9 are the same 4 : 3 : 3.

After the table comes a second colon and a **depth**, how far to apply it: 0 is even, 1 as written, and 2 squares the ratios (16 : 9 : 9 in the three).
It is a slider here, so you can lean the bar while it plays.

## Three lines on it

\`\`\`cells
&line over=scale(minor) step=8n 0 2 4 2 4 5 4
&roots over=scale(minor) step=beat 0 0 -3
&beat step=beat &bd ~ &hh

\`\`\`

A tune in eighths, seven to the bar, so it comes round with it.
The bass and the drums tap the beats: a root on each, the kick on one, a hat on the long beat.
Listen to those two for the *short, short, long*, and to the tune for the lean.

\`\`\`cells
&bd, &hh from gm_kit
&pluck s=tri loop=C4 env=&(map=adsr .005 .3 .1 .2)
&bass s=saw loop=C2 lpf=500 env=&(map=adsr .01 .25 .4 .15)
&out map=sample [&line * &pluck * .3, &roots * &bass * .4, &beat * .5]
\`\`\`

Try the depth at 0, then at 2.
With the depth back at 1, try \`10 10 10 10 12 9 9\` for \`&lean\`: the bass is as even as the bar allows, and only the tune's last three notes lean.
Try \`10 10 10 10 9 9 12\`, which leans them the other way, short, short, long.
Try the other seven, \`meter("3+2+2")\` with \`&lean 12 9 9 10 10 10 10\`: the long beat comes first, and the tune's own notes are heard in new groups.
Or take the bend out and write \`swing=8n:2/3\` in its place: the pairs lean and the three doesn't.

A bar of twos and threes from the library, with a band on it, is [Aksak](aksak.md); a slow blues whose every beat is a leaning three is [Twelve-eight](twelve.md).
Next, [Digits](digits.md) asks the bar where it is.
`,aksak:`---
title: "Aksak: twos and a three"
tags: [genre:world, rhythm]
description: "A 7/8 of two, two and three in D harmonic minor: the pairs swing, the three stays even, and the band is the library's."
trim: 0.772
---

An aksak ("limping", in Turkish) is a bar of unequal beats, twos and threes: 7/8 as 2 + 2 + 3, 9/8 as 2 + 2 + 2 + 3.
The library's bar takes the grouping as its argument, \`bar(meter="2+2+3")\`; \`meter("7/8")\` alone is the family's 3 + 2 + 2.
Its bpm counts the beats, three a bar, the last half again as long as the others.

Swing it, and only the twos lean: of each pair of eighths the second comes late, while a group of three plays even (decision 071), as a band swinging a mixed meter does.
The beats never move, so the bar keeps its length and its limp.

\`\`\`cells
&swingNote label="swing=8n leans the pairs: in 2 + 2 + 3 the first two beats swing, the three stays even. The beats, the long one too, never move." about=&swing
&bar swing=&swing from bar(meter="2+2+3") &tempo
&tempo step=free(150bpm, 100..200)
&swing swing=8n:free(.6, 1/2..2/3)
\`\`\`

## The band

The drums are the library's 7/8 bar (\`aksak_drums\`), written in the meter's own counts, beats and pulses, so they lay themselves out in this grouping as in the family's 3 + 2 + 2.
The tune is the motif \`limp\`, the tonic, the fifth, then a run down to the tonic in the long beat; the form \`call_and_answer\` answers it two degrees down.
The bass plays the tonic on the first beat and the fifth on the long one.

\`\`\`cells
&kick, &ghost, &backbeat, &hat, &groove from aksak_drums
&key from harmonic_minor D
&limp from limp &key
&phrase from call_and_answer &call
&call step=8n &limp
&bassline over=&key step=beat 0 ~ 4
&hatNote label="The hat on every eighth: in the twos the second leans late, in the three all three are even." about=&hat
&limpNote label="limp: 0 ~ | 4 ~ | 3 2 0, its run in the three, which stays straight however hard the twos swing." about=&limp
\`\`\`

## The sound

\`\`\`cells
&bassV from upright_bass
&leadV from clarinet
&out map=sample [&groove, &bassline * &bassV * .6, &phrase * &leadV * .45]
\`\`\`
`,alpha:`---
title: "Alpha: Carlos' scale without octaves"
tags: [genre:experimental, artist:Wendy Carlos, microtonal, tuning]
description: "Wendy Carlos' alpha scale: nine equal steps to a pure fifth, and no octave at all."
trim: 0.948
---

\`\`\`cells
&vibrato from vibrato
# Wendy Carlos' alpha scale: equal steps of about 78 cents, nine to a pure fifth —
# and no octave at all. Five steps make a near-pure major third (5:4), four a minor
# third (6:5), so triads ring true: 0 5 9 is major, 0 4 9 minor.
&bar from bar &tempo
&tempo step=free(84bpm, 50..120)
&alpha map=ed(9, 3/2)                               # nine equal steps to 3:2

&chords over=&alpha step=1m [0,5,9] [4,8,13] [9,14,18] [5,9,14]       # major · minor · major · minor
&tune over=&alpha step=8n 9 14 18 14 13 8 4 8 18 23 27 23 22 18 14 9 14 18 23 18 14 13 9@2 5 9 14 18 14 9@3

&brass s=saw loop=C4 lpf=2200 lpq=3 env=&(map=adsr .04 .2 .7 .3) pitch=&vibrato
&pad s=tri loop=C3 env=&(map=adsr .4 .3 .8 .8)

&mix map=sample [&tune * &brass * .35, &chords * &pad * .3]
\`\`\`
`,arrangement:`---
title: "Arrangement: parts and a song"
tags: [tutorial, arrangement]
tier: 5
description: "Three parts, and a song that picks which of them play: an intro, a verse, a chorus, an end."
trim: 2.58
---

\`\`\`cells
&partsNote label="A part is a section stepped by the bar: &sections names them (step=4n), and what a section steps plays while &song picks it, four bars a step, from its top: a number picks one section, a chord several." about=(&sections &song)
&lapsNote label="laps=1: the song plays once, then ends. off switches a cell off, and everything that plays it: take it from &click to hear the beat." about=&song
&bar from bar &tempo
&tempo step=free(moderato)
&key scale(major)

&chords over=&key step=&keysBar/4 [0,2,4] [3,5,7] [4,6,8] [0,2,4]
&tune over=&key step=&tuneBar*2 4 4 5 7 7 5 4 2 0 0 2 4 4@2 2@2
&kick role=kick step=&drumBar &bd ~ &bd ~
&click off step=&drumBar 12 0!3                       # a click on the beat, switched off

&keys s=tri loop=C4 env=&(map=adsr .01 .5 .3 .3)
&lead s=square loop=C5 lpf=2500 env=&(map=adsr .01 .2 .5 .2)
&rim from gm_kit
&thump from envelopes
&bd note=36 gain=.6 s=sine loop=A1 pitch=0..24 * &(map=adsr 0 .04 0 0) env=&thump

&sections step=4n &keysBar &tuneBar &drumBar
&song over=&sections step=1m/4 laps=1 label="intro · verse · chorus · end" 0 [0,2] [0,1,2] 0
&out map=sample [&chords * &keys * .15, &tune * &lead * .2,
                         &kick, &click * &rim * .1]   # a long line can go on: it ends with a comma
\`\`\`
`,automaton:`---
title: Automaton
tags: [tutorial, genre:experimental, rhythm, sound, stereo]
tier: 7
description: "A mechanical band on belts, all turned by one drum: bells, a drummer and a woodblock, each on a belt of different give."
trim: 1.17
---

\`\`\`cells
&thump, &tap, &click from envelopes
&drumMotorNote label="The drum (the meter, a motor) turns them all." about=&bar
&bellsNote label="The bells on a taut belt, exact." about=&bells
&drummerNote label="The drummer's arm on a slack belt, lagging and swinging." about=&drums
&woodNote label="The woodblock's arm slips when the drum jerks, a step behind for good." about=&wood
&shoveNote label="Grab the big drum and shove it: watch the belts stretch, hear the arms drag and the woodblock slip." about=&bar
# Automaton — one motor, belts of different give. belt= stiffness (taut 3000, slack 25),
# mass= the arm, damping= how soon it stops swinging (3 is what it is anyway: a little bounce), slip= its grip: past it the belt slips and the arm falls behind for good.
&bar meter("4/4") step=&tempo motor=4 mass=1 friction=.2
&tempo step=104bpm
&major scan(2 2 1 2 2 2 1) label="{mode} on {tonic}"
&bells over=&major step=8n belt=3000 label="the bells: a taut belt" 0 4 7 4 9 7 4 2 0 4 7 9 11 9 7 4
&drums step=16n belt=25 mass=1 damping=3 label="the drummer" &bd ~ &sd &bd ~ &bd &sd ~ &bd ~ &sd &bd ~ &bd &sd &sd
&wood step=8n belt=400 mass=1.5 slip=.4 label="the woodblock: it slips" 0 0 ~ 0 0 ~ 0 ~

&bell pan=.36 s=sine loop=C5 fm=&bm index=.3..2 * &(map=adsr .001 .1 .1 .1) room=.3 env=&(map=adsr .002 .9 0 .6)
&bm s=sine ratio=3.5
&bd note=36 s=sine loop=A1 pitch=0..20 * &(map=adsr 0 .05 0 0) env=&thump
&sd seed=0 note=38 s=white hpf=1200 env=&tap
&blk pan=.64 s=square loop=C6 hpf=900 lpf=3000 env=&click

&out map=sample [&bells * &bell * .14, &drums * .6, &wood * &blk * .07]
\`\`\`
`,"band-pass":`---
title: "A band-pass: letting a band through"
tags: [tutorial, sound]
tier: 2
description: "A saw through a band-pass whose centre steps up and down the spectrum, against the same filter in two stages: bpf=, bpq= and ftype=."
trim: 10.3
---

A low-pass lets the lows through and a high-pass the highs ([Filters and effects](effects.md)).
A **band-pass** lets one band through, around a centre, and turns down what is on either side.
A telephone does it to a voice; a wah pedal does it to a guitar, its centre moved by a foot.
This piece is the pedal.

\`\`\`cells
&bandNote label="bpf= is the band-pass's centre in Hz, bpq= how narrow the band is (its Q): the saw is heard only around the centre, which &sweep moves between 300 and 3000 Hz." about=(&wah &sweep)
&stagesNote label="ftype=24db puts two stages in series: the same sweep, a steeper skirt. &wah is one stage, 12db, the default." about=&wah24
&bar from bar &tempo
&tempo step=free(moderato)

&tune step=8n 0 0 7 0 3 0 5 7 0 0 7 0 3 5 3 ~
&line step=2n 0 7 5 3
&sweep hold loop=&bar*2 0 .15 .4 .7 1 .7 .4 .15

\`\`\`

\`&sweep\` is the foot: eight values that rise from 0 to 1 and fall back.
\`loop=&bar*2\` turns it twice a beat, so once for each eighth of the tune, and \`hold\` makes it a value to be read, not notes to be played, as the [vibrato](effects.md#filters) was.

\`\`\`cells
&wah s=saw loop=C3 bpf=300..3000 * &sweep bpq=4 env=&(map=adsr .005 .2 .5 .15)
&wah24 s=saw loop=C3 bpf=300..3000 * &sweep bpq=4 ftype=24db env=&(map=adsr .01 .3 .6 .3)
\`\`\`

\`bpf=\` is the centre, in Hz.
\`300..3000 * &sweep\` is a range scaled by a cell ([Parameters as cells](../docs/language/sound.md#parameters-as-cells)): 300 where \`&sweep\` is 0, 3000 where it is 1, and in between in proportion.
So the band opens and closes within every note of the tune, once an eighth, and four times in each half note of \`&line\`.

\`bpq=\` is how narrow the band is, its **Q**: the centre divided by the band's width, so at 4 a band around 1000 Hz is 250 Hz wide.
1 is wide and mild; 8 is narrow, and rings.

\`ftype=\` is the filter's model.
\`12db\`, one stage, is what you get without it; \`24db\` runs the sound through the same filter twice, so whatever one pass turns down is turned down again, and the edges of the band are twice as steep.
(\`ladder\` is the third, a low-pass after the filter of the old analogue synths; [Voices](../docs/language/sound.md#voices) has all three.)
The two voices are otherwise the same saw through the same sweep: listen for the slow line sounding thinner than the tune.

\`\`\`cells
&out map=sample [&tune * &wah * .3, &line * &wah24 * .3]
\`\`\`

Try \`bpq=1\` and \`bpq=12\`.
Try \`loop=&bar/2\` on \`&sweep\`: one sweep over two beats, so each note of the tune catches the band somewhere else.
Try \`lpf=\` in place of \`bpf=\` on \`&wah\` (and take its \`bpq=\` away): the lows stay, and the pedal is a synth's filter instead.
Filters that glide rather than step, or open afresh on every note, are in tier 6, [Moving parameters](moving.md).
Next, [A compressor](compressor.md) evens out how loud a voice is.
`,baustelle:`---
title: Baustelle
tags: [genre:experimental, genre:electronic, genre:industrial, artist:Neubauten, microtonal, arrangement]
description: "An original in the manner of Einstürzende Neubauten: struck metal and a scream; it builds, breaks, comes back harder, and collapses."
trim: 0.53
---

\`\`\`cells
&strike from envelopes
&metalsNote label="Beams, pipes and plates struck and tuned to their own partials." about=(&beams &pipes &plates)
&springNote label="A giant bass spring." about=(&feder &bassfeder)
&toolsNote label="A grinder and a drill." about=(&grind &drill)
&screamNote label="A scream." about=&schrei
&lowEndNote label="Sub-bass under a gritty riff." about=(&sub &riff)
# Baustelle — a building site, played. Metal is inharmonic: a free steel beam rings at
# 1 : 2.76 : 5.40 : 8.93, so each metal gets a grid of its own partials (map=ratios), and
# a hit is a chord of them. Some hits fall only sometimes (?), some choose ([a|b]):
# the percussionist's hand. Under it: a sub-bass kick, a crushed riff, the Bassfeder.
&bar from bar &tempo
&tempo step=free(118bpm, 90..150)

# ---- the metals: their partials (the last number is just where each grid repeats)
&beam tags="metal" map=ratios 1 2.756 5.404 8.933 16 label="beam: 1 : 2.76 : 5.40 : 8.93"
&pipe tags="metal" map=ratios 1 2.42 4.37 6.71 8 label="pipe"
&plate tags="metal" map=ratios 1 1.59 2.14 2.30 2.65 2.92 4 label="plate"
&beams seed=6622608107367484 tags="metal" over=&beam step=&metalBar*4 [0,1,2,3] ~!2 [0,1,2,3]? ~!2 [0,1,2,3] ~!3 [0,1,2,3] ~ [0,2]? ~ [0,1,2,3] [1,3]?.7
&pipes seed=352379644757011 tags="metal" over=&pipe step=&metalBar*4 ~ ~ [0,1,2,3] ~ [1|2]? [0,1,2,3] ~ [0,1,2,3]? ~ ~ [0,1,2,3] ~ ~ [1,2,3]? [0,1,2,3] ~
&plates tags="metal" over=&plate step=&plateBar ~ [0,1,2,3,4,5] ~ [0,1,2,3,4,5]

# ---- the low end: a sub-bass kick, four on the floor; a crushed riff on E; the Bassfeder
&kick tags="low" step=&subBar 0!4
&riff tags="low" step=&riffBar*4 0 0 1 0 ~ 0 7 0 6 ~ 0 1 0 ~ 3 -2
&accent tags="low" map=amp step=16n 1 .5 .8 .5 0 .6 1 .5 .9 0 .6 .8 .5 0 1 .7
&feder seed=327647601126874 tags="low" step=&federBar*2 0 ~ ~ 0? 0 ~ [0|-5] ~

# ---- tools: the grinder (noise that swells, now it can), the drill (a whine that wobbles)
&grind seed=8042777887391054 tags="tools" step=&grindBar/2 0 0?.4
&swell tags="tools" map=amp step=8n .2 .5 1 .7
&drill seed=3791443339696003 tags="tools" step=&drillBar 0? ~!3 0?.7 ~ 7? ~
&edge tags="tools" ramp edge loop=.37 .2 1 .4
# ---- the scream: a saw sliding, and breath, through filters moving between vowels
&schrei seed=6564991197536049 tags="scream" step=&schreiBar/2 0 ~ 0?.5 ~
&slide tags="scream" ramp loop=&bar/2 0 7 12 9 -2 0
&vowel tags="scream" ramp loop=.83 .3 1 .55 .8 .3

# ---- the last crash
&fall tags="metal" over=&beam step=&einsturzBar/4 [0,1,2,3]
&crashPlate tags="metal" over=&plate step=&einsturzBar/4 [0,1,2,3,4,5]
&rubble step=&einsturzBar/4 0

&beamv tags="metal" s=sine loop=110 room=.3 env=&(map=adsr 0 .5 0 .9)
&pipev tags="metal" s=sine loop=233 room=.25 env=&(map=adsr 0 .3 0 .6)
&platev tags="metal" s=sine loop=415 room=.4 distort=.2 env=&(map=adsr 0 .25 0 1.4)
&sub tags="low" s=sine loop=E1 pitch=0..14 * &(map=adsr 0 .07 0 0) distort=.15 env=&(map=adsr .002 .45 .5 .15)
&grit tags="low" s=saw loop=E1 distort=.85 crush=6 lpf=90..2200 * &(map=adsr .003 .18 .15 .08) * &accent lpq=7 env=&strike
&bassfeder tags="low" s=saw loop=A1 pitch=0..9 * &(map=adsr 0 .09 0 0) distort=.6 lpf=160..1300 * &(map=adsr .002 .3 .1 .3) lpq=9 delaytime=.019 delay=.55 delayfeedback=.84 env=&(map=adsr .002 .6 .2 .5)
&grinder seed=0 tags="tools" s=white distort=.7 lpf=900..7000 * &edge hpf=500 lpq=3 env=&(map=adsr .05 .4 .8 .3)
&drillv tags="tools" s=saw loop=E4 distort=1 crush=8 lpf=4000 env=&(map=adsr .02 .1 .9 .1) pitch=&(ramp loop=23 0 .7 0 -.7 0)
&voice tags="scream" s=saw loop=A3 distort=1.2 crush=7 lpf=500..2600 * &vowel lpq=11 hpf=300 env=&(map=adsr .08 .3 .9 .6)
&breath seed=1 tags="scream" s=white distort=.9 lpf=600..3000 * &vowel lpq=8 hpf=900 env=&(map=adsr .05 .3 .8 .5)
&crash seed=2 s=white distort=.5 lpf=9000 room=.6 env=&(map=adsr 0 3 0 4)

# ---- the parts, and the site's day: four bars a step; laps=1: it ends
&metalPart [&beams * &beamv * .09, &pipes * &pipev * .07]
&einsturz [&fall * &beamv * .14, &crashPlate * &platev * .08, &rubble * &crash * .25, &rubble * &sub * .6]
&teile step=4n &metalBar &plateBar &subBar &riffBar &federBar &grindBar &drillBar &schreiBar &einsturzBar
&tag over=&teile step=1m/4 laps=1 label="metal · grinder · spring · groove · drill · scream · break · spring · groove · all · all · collapse · Einsturz" [0] [
     0,5] [0,2,4] [0,1,2,3,4] [0,1,2,3,4,6] [0,1,2,3,4,5,7] [4,5,7] [4] [0,1,2,3,4,5] [0,1,2,3,4,5,6,7]!2 [5,7] 8

&out map=sample [&metalPart, &plates * &platev * .05, &kick * &sub * .55,
                           &riff * &accent * &grit * .2, &feder * &bassfeder * .3,
                           &grind * &swell * &grinder * .14, &drill * &drillv * .06,
                           (&schrei + &slide) * &voice * .1, &schrei * &breath * .06, &einsturz]
\`\`\`
`,bell:`---
title: "Bell and scale: 12/8, one scan for both"
tags: [genre:world, diatonic, rhythm]
description: "The bell, x.x.xx.x.x.x, has the major scale's intervals: 2 2 1 2 2 2 1."
trim: 1.35
---

\`\`\`cells
&tap, &click from envelopes
# The West African standard bell pattern — seven strokes over twelve pulses,
# x.x.xx.x.x.x — has the same intervals as the major scale: 2 2 1 2 2 2 1.
# So one cell is both: the melody steps with the bell, and reads it as its scale.
&oneScanNote label="One scan is both — the melody steps with it, and reads it as its scale." about=(&bell &song)
&beat meter("12/8") step=free(100bpm, 70..140)      # four dotted-quarter beats
&bell label="{mode} · x.x.xx.x.x.x" scan(2 2 1 2 2 2 1) step=pulse*7/12            # seven strokes a bar, over the twelve pulses

&strokes step=&bell:pulse &gankogui &gankogui:0:.5 &gankogui:0:.7 &gankogui:0:.5 &gankogui:0:.6 &gankogui:0:.5 &gankogui:0:.7 # the bell, as a rhythm
&song over=&bell step=&bell:pulse 4 4 5 4 2 1 0 2 2 1 2 0 ~ ~ # … and as a scale: C major
&drums step=8n [&dundun,&shekere:0:.5] &shekere:0:.2 &shekere:0:.3 [&dundun:0:.5,&shekere:0:.5] &shekere:0:.2 &shekere:0:.3 [
       &dundun:0:.8,&shekere:0:.5] &shekere:0:.2 &shekere:0:.3 [&dundun:0:.5,&shekere:0:.5] &shekere:0:.2 &shekere:0:.3   # the twelve pulses, the low drum on the beats

&gankogui gain=.25 s=square loop=C6 lpf=4000 env=&tap
&voice s=tri loop=C4 env=&(map=adsr .02 .2 .6 .2)
&dundun gain=.7 oneshot=1 s=sine loop=C2 pitch=0..12 * &(map=adsr 0 .04 0 0) env=&(map=adsr 0 .25 0 .1)
&shekere seed=0 gain=.15 s=white hpf=6000 env=&click

&mix map=sample [&strokes, &song * &voice * .45, &drums]
\`\`\`
`,bossa:`---
title: "Bossa nova: the clave"
tags: [genre:world, genre:jazz, tonal, rhythm]
description: A bossa nova whose guitar strums on the clave's five strokes, over Dm9 and G13.
trim: 0.675
---

\`\`\`cells
* from style=&bossaNova
&vibrato from vibrato
# Bossa nova. The clave is a meter: five strokes over a bar of sixteenths,
# scan(3 3 4 3 3) — x..x..x...x..x.. — and the guitar strums on its strokes.
&bar from bar &tempo
&tempo step=free(128bpm, 90..170)
&clave scan(3 3 4 3 3) step=pulse*5/4                 # five strokes a bar
&dorian scan(2 1 2 2 2 1 2)                            # D Dorian (the voices sit on D)

&rim step=&clave:pulse &click &click:0:.8 &click:0:.9 &click &click:0:.8
&strum step=&clave:pulse [3,7,10,14]!3 [3,9,14]!2                          # Dm9 · G13, on the clave
&bassline step=4n 0 7 -7 0                             # root and fifth: D A under Dm9, G D under G13
&shaker step=16n &shh:0:.5 &shh:0:.2 &shh:0:.3 &shh:0:.2
&melody over=&dorian step=8n 4@3 3 2@2 ~@2 0 1 2@3 ~@3

&guitar s=tri loop=D3 lpf=2200 env=&(map=adsr .003 .5 .15 .3)
&bass s=sine loop=D2 env=&(map=adsr .01 .4 .5 .2)
&flute glide=.08 s=sine loop=D4 env=&(map=adsr .06 .2 .7 .4) pitch=&vibrato
&click seed=0 gain=.3 s=white hpf=2500 env=&(map=adsr 0 .03 0 .02)
&shh seed=1 gain=.12 s=white hpf=6000 env=&(map=adsr 0 .03 0 .02)

&mix map=sample [&strum * &guitar * .25, &bassline * &bass * .7, &melody * &flute * .4,
                                  &rim, &shaker]
\`\`\`
`,breve:`---
title: Alla breve and sixteenths
tags: [tutorial, rhythm]
tier: 4
description: Alla breve, 2/2 a step a quarter, counts a bar in halves, and pulse=16n gives a scan's entries a sixteenth each.
trim: 1.76
---

How fast is a piece?
It depends on what you count.
A march written in quarter notes at 120 to the minute can as well be conducted in halves at 60: the notes come just as fast, and the hand moves half as often.
Counting the halves is called **alla breve**, or cut time, and it makes quick music feel broad.

\`\`\`cells
&bar meter("2/2", 2) step=60bpm      # alla breve: two beats a bar, bpm counts half notes, its steps quarters
\`\`\`

\`meter("2/2", 2)\` is a bar of two half notes, and the \`2\` after it gives the meter two steps to each, quarters ([Meters](../docs/language/time.md#meters)).
A tempo counts [beats](../docs/language/foundations.md#the-tempo), and the beat here is a half note, so \`60bpm\` is a half a second: a bar of two seconds, the bar of 4/4 at 120.

## A clock with note values of its own

\`\`\`cells
&sixteenths scan(1 1 1 1) pulse=16n step=pulse*4   # a scan whose entries are sixteenths

\`\`\`

\`&sixteenths\` is a second meter that runs on the first.
\`step=pulse*4\` gives it four steps for each pulse of the bar, a pulse of 2/2 being a half note.

A scan's entries are quarters unless it says otherwise, and [\`pulse=16n\`](../docs/language/time.md#meters) says otherwise: each is a sixteenth, so the four together make one quarter.
But a quarter of *this* clock.
Its lap lasts a half note of \`&bar\`, so everything on it goes at half the speed the names suggest, and its sixteenths are as long as the bar's eighths.
A note value is always a share of the meter that is tapped, never a length in seconds.

## Two lines, two clocks

\`\`\`cells
&low step=&bar:beat 0 4
&run over=scale(minor) step=&sixteenths:16n 0 2 4 2

\`\`\`

\`&low\` taps the main bar by its beat, one long note a half.
\`&run\` taps the other clock, [\`step=&sixteenths:16n\`](../docs/language/time.md#taps), a note for each of its entries, so it plays four notes to each of the low ones.

The low line reads no table, so its \`4\` is four semitones, C♯, while the run is in A minor, which has a C.
They rub against each other on every second beat.
Give \`&low\` the run's table, \`over=scale(minor)\`, and its \`4\` is the fifth degree, E: the rub is gone.

\`\`\`cells
&bell s=sine loop=A2 env=&(map=adsr 0 .3 0 .1)
&out map=sample [&low * &bell * .6, &run * &bell * .3]
\`\`\`

Try \`meter("4/4") step=120bpm\` for the bar.
The quarters go by as fast as they did, but now they are the beats, so the low notes come twice as often, and the run with them.
Try \`step=16n\` for \`&run\`, the main bar's own sixteenths, twice as fast as the other clock's.
Try \`scan(3 1 3 1)\`: a clock can be uneven, and then the run goes long, short, long, short.

That is tier 4: a bar bent and leaning, drums and their fills, swing, unequal beats, steps that change from lap to lap, and the bar read as numbers.
Next, tier 5 is about development, what a piece can do with a theme once it has one: [Canon](canon.md) sings *Frère Jacques* against itself.
How a line finds its place in a bar is in [Taps](../docs/language/time.md#taps) in full.
`,brothers:`---
title: Cellular Brothers
tags: [genre:electronic, genre:dance, artist:Chemical Brothers, modal, arrangement]
description: "Big beat, an original in the manner of the Chemical Brothers: gritty and crushed, about two and a half minutes, then it ends."
trim: 0.489
---

\`\`\`cells
&breakNote label="A gritty, crushed breakbeat." about=&break
&acidNote label="An acid line." about=&acid
&riffNote label="A distorted stab riff in E minor." about=(&riff &stab)
&sirenNote label="A siren." about=&siren
&buildsNote label="Builds with snare rolls and a riser." about=(&roll &riser)
# Cellular Brothers — the break is a bar of voices in sixteenths; the acid line opens its filter
# on every note, further on the accents. Everything in semitones from E.
&bar from bar &tempo
&tempo step=free(112bpm, 96..132)
&b1 tags="break" &bd ~ &hh ~ &sd ~ &hh &bd ~ &bd &sd ~ &hh &bd &sd &hh
&b2 tags="break" &bd ~ &hh &bd &sd ~ &hh ~ &bd &bd ~ &hh &sd ~ &sd*2 &hh
&break tags="break" step=&breakBar*4 label="the break" &b1 &b2
&acid tags="acid" step=&acidBar*4 label="the acid" 0 0 12 0 3 0 ~ 0 7 0 10 ~ 0 12 3 5
&accent tags="acid" map=amp step=16n 1 .5 .9 .5 .8 .5 0 .5 1 .5 .8 0 .5 1 .7 .9
&riff tags="riff" step=&riffBar*2 label="the riff" [0,7] ~ [0,7] [3,10] ~ [5,12] ~ [3,10]
&siren tags="siren" step=&sirenBar/8 0
&wail tags="siren" ramp loop=&bar 0 12 0
&sub seed=4356969851792802 tags="sub" step=&subBar 0 ~ 0 [-2|0]
&roll tags="build" step=&buildBar 0!4 0*2!4 0*4!4 0*8!4
&lift tags="build" step=&buildBar/32 0
&up tags="build" ramp loop=cycle(&bar)/8 0 .3 1 0

&bd tags="break", &sd tags="break", &hh tags="break", &sn tags="build" from brothers_kit
&tb tags="acid" loop=E2 from acidbass(accent=&accent)
&stab tags="riff" loop=E3 from brothers_stab
&sirenEcho tags="siren" step=pulse*4/3 0
&riser tags="build", &siren1=siren tags="siren" loop=E5 from brothers_fx(rise=&up, time=&sirenEcho)
&subv tags="sub" loop=E1 from brothers_sub

&sections step=4n &acidBar &riffBar &breakBar &sirenBar &buildBar &subBar
&song over=&sections step=1m/8 laps=1 label="break · bass · acid · build · riff · all · siren · build · all" [2] [2,5] [0,2,5] 4 [0,1,2,5] [0,1,2,3,5] [0,3] 4 [0,1,2,3,5]

&out map=sample [&break * .7,
                          &acid * &accent * &tb * .3,
                          &riff * &stab * .1,
                          (&siren + &wail) * &siren1 * .08,
                          &roll * &sn * .3, &lift * &riser * .14,
                          &sub * &subv * .5]
&tracker scope=waterfall label="the break, as a tracker" &break
\`\`\`
`,bwv847:`---
title: "Bach, Prelude and Fugue in C minor: for Wendy"
tags: [genre:classical, genre:electronic, artist:Bach, artist:Wendy Carlos, tonal, counterpoint, stereo]
description: "Prelude and Fugue in C minor, BWV 847 — in full: a prelude of one figure, then a fugue in three voices."
trim: 1.75
---

\`\`\`cells
&vibrato from vibrato
&pluck from envelopes
# J. S. Bach, Prelude and Fugue in C minor, BWV 847 (The Well-Tempered Clavier I),
# in full — on an old-school synthesizer, after Wendy Carlos' Switched-On Bach.
# The notes: the CCARH Humdrum encoding (Bach-Gesellschaft edition, vol. xiv), as semitones from C4, a sixteenth a
# step; tools/bwv847.reference.json holds them, and a test plays this text against them, note for note.
# Written by hand as its structure (#177): the form a selector over its voices, each entry a copy of the subject.
&preludeFigureNote label="The prelude: one figure, twice a bar in both hands, through 24 bars of changing chords." about=(&rhFigure &lhFigure)
&preludeBreaksNote label="Then it breaks free — *Presto*, *Adagio*, *Allegro*." about=(&rhPresto &rhAdagio &rhAllegro)
&formNote label="The form: a voice plays while the selector has it on — the prelude's two hands, then the fugue's three voices, one by one." about=&form
&fugueEntriesNote label="The fugue, in three voices: the subject enters in the alto, is answered by the soprano, then the bass — and returns, in every voice, through the keys." about=(&alto &soprano &bass)

# one tempo map for both: a sixteenth a step, each section at its pace; laps=1 — the piece ends with the fugue
&tempo scan(1!432 .72!96 2!17 .86!64 1.6!15 1.5!496) pulse=16n step=free(89bpm, 60..120) laps=1 label="tempo map: ♩=108 · *Presto* · *Adagio* · *Allegro* · fugue ♩=72"

# ---- the prelude
&figure tags="figuration" 0 1 2 1 3 1 2 1                          # the figure: top, middle, low, middle, bottom, middle, low, middle
&rhShapes tags="figuration" step=pulse/16 show=notes label="right hand: four notes a bar" [12,3,2,0] [8,5,4,0] [11,5,3,2] [12,7,5,3] [15,8,7,3] [14,6,4,2] [
          14,7,6,2] [12,4,2,0] [12,5,4,0] [10,5,3,2] [10,7,5,3] [8,7,5,3] [8,2,0,-2] [7,-2,-4,3] [5,0,-2,-3] [5,2,0,-1] [5,2,0,-1] [3,0,-1,-5] [-7,3,2,5] [
          -6,0,-1,3] [3,0,-1,-5] [6,0,-1,-3] [7,0,-1,2] [8,0,-1,2]
&lhShapes tags="figuration" step=pulse/16 show=notes label="left hand: four notes a bar" [-12,-5,-7,-9] [-12,-4,-5,-7] [-12,-4,-5,-7] [-12,-9,-10,-5] [
          -12,0,-2,-4] [-12,-3,-5,-6] [-14,-2,-3,-5] [-14,-5,-7,-8] [-16,-4,-5,-7] [-16,-10,-12,-7] [-17,-9,-10,-5] [-12,-9,-10,-4] [-10,-7,-9,-4] [
          -9,-5,-7,-4] [-9,-3,-5,-7] [-10,-7,-9,-4] [-12,-7,-8,-4] [-12,-9,-10,-7] [-16,-12,-13,-10] [-15,-9,-10,-12] [-17,-9,-10,-7] [-17,-9,-10,-12] [
          -17,-9,-10,-7] [-17,-9,-10,-7]
&rhFigure tags="right hand" over=&rhShapes label="bars 1–24, right hand: the figure, twice a bar" &figure!48
&lhFigure tags="left hand" over=&lhShapes label="bars 1–24, left hand" &figure!48
# the *Presto*'s runs and the broken chords of bars 25–27, each played twice
&presto1 label="the *Presto*: a run of the figure down, the left hand following a bar later, an octave down" 14 12 14 15 12 11 12 9 12 11 12 14 11 9 11 7 11 9 11 12
&presto2 label="… and again from a sixth higher" 19 17 19 20 17 15 17 14 17 15 17 19 15 14 15 12 15 14 15 17 14 12 14
&arpeggio label="bars 25–27: the left hand alone, a broken chord, a fifth higher in the third bar" -7 -4 -7 -8 -7 -1 -7 2 -1 -4 -7 -8 -7
&rhPresto tags="right hand" label="right hand · *Presto*" ~ &presto1 9 7 9 6 9 7 9 11 7 6 7 2 &presto2 11 14 12 14 15 12 11 12 7 12 11 12 8 17 15 17 7 15 14 15 5 14 12 14 3 12 11 12 8 5 3 5 7 3 2 3 5 2 0 2
&rhAdagio tags="right hand" label="right hand · *Adagio*" -8 1 -2 -5 0 -4 -7 -4 -5 -2 -5 -8 -4 -7 -10 -7 ~
&rhAllegro tags="right hand" label="right hand · *Allegro*, to the end" ~ -24@15 ~@24 -24@24
&lhBars tags="left hand" label="left hand · bars 25–27" -17 -13 -10 &arpeggio -17 -12 -9 -5 0 -5 -6 -5 3 0 7 3 0 -4 -5 -4 -17 -15 -6 &arpeggio^$7
&lhPresto tags="left hand" label="left hand · *Presto*" -17@17 &presto1^$-12 -4 -5 -4 -7 -3 -5 -3 -1 -5 -7 -5 -9 &presto2^$-12 3 0 -1 0 2 -1 -3 -1 0 3 2 3 -7 2 0 2 -9 0 -1 0 -10 -1 -3 -1
&lhAdagio tags="left hand" label="left hand · *Adagio*" -12@4 ~@4 -12@4 ~@5
&rh tags="right hand" step=&rhTime label="prelude · right hand" &rhFigure &rhPresto &rhAdagio &rhAllegro
&lh tags="left hand" step=&lhTime label="prelude · left hand" &lhFigure &lhBars &lhPresto &lhAdagio

# ---- the fugue: its subject and countersubject (as the alto first has them), and each entry a copy of one of them,
#      transposed (^$n: semitones) and bent where Bach bends it (base=: = keeps a step, a value changes it);
#      exact entries in place (&answer^$-12: the answer, an octave down, in the alto at bar 15)
&subject tags="subject" show=notes label="the subject" 12 11 12@2 7@2 8@2 12 11 12@2 14@2 7@2 12 11 12@2 14@2 5 7 8@4 7 5 3
&counter tags="subject" show=notes label="the countersubject" 11 9 7 5 3 2 0@2 15@2 14@2 12@2 10@2 9@2 10@2 12@2 6@2 7@2
&answer base=&subject^$7 tags="soprano" label="bar 3 · **answer**\\nsoprano, a fifth up: its fourth note C, not D (a tonal answer), its last held" =!3 12@2 =!15 10@2
&counter2 base=&counter^$5 tags="soprano" label="bar 7 · **countersubject**\\nsoprano, a fourth up, its first note a semitone lower" 15
&inEflat base=&subject^$3 tags="soprano" label="bar 11 · **subject**\\nsoprano, in E♭ major (three notes bent to the key)" =!4 12@2 =!11 12@4 =!2 7
&returns base=&subject tags="soprano" label="bar 20 · **subject**\\nsoprano, as first heard, its last held" =!19 3@2
&inBass base=&subject^$-24 tags="bass" label="bar 26 · **subject**\\nbass, two octaves down, its last held" =!19 =@4
&last base=&subject tags="soprano" label="bar 29 · **subject**\\nsoprano, the last time: its ninth note a chord, its last E♮ (a Picardy third), held to the end" =!8 [11,14]@2 =!10 4@8
#      the episodes: what the free voices play more than once, in turn and transposed
&scales tags="episode" label="a run up, three times, each from a step higher" 2 4 6 7 9 10@3 4 5 7 9 10 12@3 6 7 9 10@2
&head tags="episode" label="the subject's head, then a step lower" 12 11 12@2 7@2 8@4 ~@2 9@2 10@2 10 9 10@2 5@2 7@4
&climb tags="episode" label="the head's turn, climbing a step at a time" 3 2 3@2 -5@2 -4@2 5 3 5@2 -3@2 -2@2 7 5 7@2 -1@2
&walk tags="episode" label="the bass walking down" -10 -9 -10 &down -2 -4 &down^$7 -14 -12 -10 &down -21 -4
&fall tags="episode" label="the bass falling by steps" -12@2 -14@2 -15@2 ~@2 -9@2 -10@2 -12@2 -10@2 -12 -14 -12@2 -10@2
&turn tags="episode" label="a line falling, then turning" 17@2 15@2 14@2 ~@2 8@2 7@2 5@2 7@2 5 3 5@2 2@2
&sigh tags="episode" label="a sigh, three times a step higher, twice" 0 -2 0@2 ~@4
&down tags="episode" label="five notes down the scale" -12 -14 -16 -17 -19
&soprano1 tags="soprano" label="soprano · free, bars 5–7" &climb^$12 12@2 14 15 17@6
&soprano2 tags="soprano" label="soprano · free, bars 8–11" 14@2 11@2 12@2 &head^$7 ~@2 14@2 15@2
&soprano3 tags="soprano" label="soprano · free, bars 13–15" 3 5 7 8 10 12 14 15 14 12 14 15 17 19 21 22 5 7 8 10 12 14 16 17 15 14 15 17 19 21 23 24@2
&soprano4 tags="soprano" label="soprano · free, bars 15–20" 23 21 19 17 15 14 12@2 15@2 14@2 12@2 10@2 9@2 10@2 12@2 6@2 7@2 9@2 6@2 7@2 &sigh^$14 &sigh^$16 &sigh^$18 &sigh^$7 &sigh^$9 &sigh^$11
&soprano5 tags="soprano" label="soprano · free, bars 22–26" &head ~@2 7@4 8 10 12 11 12 8 5@10 14 12 14@2 5@2 3@2 15 14 15@2 7@2 5@2 17 15 17@2 8@2 7 17
&soprano6 tags="soprano" label="soprano · free, bars 26–29" 15 14 12 11 9 7 12@2 &turn 8@2 7@2 ~@2 9@2 11@2 12@2 5 3 2 0 0@2
&alto2 tags="alto" label="alto · free, bars 4–7" 9@2 6@2 7@4 ~ 0 2 3 5 7 8@3 2 3 5 7 9 10@3 3 5 7 8 7 5 3 2@2 12 11 12@4
&alto3 tags="alto" label="alto · free, bars 7–11" ~@6 &turn 7@4 ~@2 11@2 12@2 &head
&alto4 tags="alto" label="alto · free, bars 11–15" ~@2 7@2 8@2!2 7@2 5@2 ~@2 -4@2 -2@2 0@2 ~@2 -4 -5 -4@2 -7@2 -2@2 0@2 -2@2 -4@2 -2@2 -5@2 -7@2 -9@2 -7@2 1@2 0@2 -2@2 0@2 -4@2 -5@2 -7@2 -5@2
&alto5 tags="alto" label="alto · free, bars 17–20" ~@3 &scales &climb 0 5
&alto6 tags="alto" label="alto · free, bars 21–26" 2@2 -1@2 0@4 ~@2 4@2 5@2 5 4 5@2 0@2 2@4 ~@2 2@2 3@2 3 2 3@2 -2@2 0@10 2 3 5 3 5 2 -1@2 ~@4 -1@2 0@2 ~@4 3@2 2@2 ~@4 5@4
&alto7 tags="alto" label="alto · free, bars 26–29" ~@4 5@2 3@2 8@2 7@2 5@2 3@2 2@2 3@2 5@2 -1@2 0@2 2@2 -1@2!2 0@2 ~@2 0@2 5 2 3 0@3 -1@2 0@4
&alto8 tags="alto" label="alto · free, bars 29–31" ~@2 4@2 5@4 ~@2 [5,8]@2 5@2 3 2 3@2 [5,8]@2 [-1,2]@2 ~@2 [-1,2]@2 ~@2 [-5,0]@8
&bass1 tags="bass" label="bass · free, bars 9–11" 0 -1 -3 &down^$7 &walk
&bass2 tags="bass" label="bass · free, bars 11–15" -5 &down^$5 -16@2 0@2 -2@2 -4@2 -5@2 -7@2 -5@2 -4@2 -10@2 -9@2 -7@2 -10@2 -9@2 -4@2 -5@2 -7@2 -5@2 -9@2 -10@2 -12@2 -10@2 -2@2 -4@2 -5@2 -4@2 -7@2 -9@2 -10@2 -9@2
&bass3 tags="bass" label="bass · free, bars 15–20" ~@8 &fall -17@2 &climb^$-5 -5@4 ~ &scales^$-19
&bass4 tags="bass" label="bass · free, bars 20–26" ~@4 -8@2 -7@2 &fall^$-7 -12 &walk &down^$7 -14 -16 -14 &down -21 -22 &down^$7 -13 -15 -17@4 ~@5 -17 -15 -13 -12 -10 -9 -7 -5 -7 -4 &down^$7 -13@2
&bass5 tags="bass" label="bass · free, bars 28–31" ~@2 -9@2 -10@2 -12@2 -5@2 -17@2 [-24,-12]@40
&soprano tags="soprano" step=&sopranoTime label="fugue · soprano" &answer &soprano1 &counter2 &soprano2 &inEflat &soprano3 &soprano4 &returns &soprano5 &soprano6 &last
&alto tags="alto" step=&altoTime label="fugue · alto" &subject 12 &counter &alto2 &alto3 &alto4 &answer^$-12 &alto5 &counter2^$-12 &alto6 &alto7 &alto8
&bass part=bass tags="bass" step=&bassTime label="fugue · bass" &subject^$-12 &bass1 &bass2 &bass3 &bass4 &inBass &bass5

# the synthesizer: a voice for each line, as Carlos gave each its own patch
&saw pan=.2 s=saw loop=C4 lpf=2600 lpq=6 env=&(map=adsr .002 .15 .45 .12)
&pulse pan=.8 loop=C4 lpf=1800 env=&(map=adsr .002 .15 .5 .1) 0 0 0 1
&reed pan=.2 s=square loop=C4 lpf=2000 env=&(map=adsr .01 .2 .6 .15) pitch=&vibrato
&brass pan=.73 s=saw loop=C4 lpf=1500 lpq=4 env=&(map=adsr .02 .2 .7 .15)
&moog pan=.67 s=saw loop=C4 lpf=700 lpq=10 env=&pluck

# the form: who plays when. Each voice is a section (decision 016) and each step of the selector a section of the
# piece: the figuration, bars 25–27 (the left hand alone), *Presto*, *Adagio*, *Allegro* (the right hand alone), a
# breath, then the fugue's voices entering one by one. restart=resume: a voice switched off waits, and goes on where
# it stopped — no voice counts rests while the others play.
&sections step=pulse &rhTime &lhTime &sopranoTime &altoTime &bassTime
&form over=&sections step=pulse laps=1 restart=resume label="figuration · bars 25–27 · *Presto* · *Adagio* · *Allegro* · a breath · alto · soprano · bass" [0,1]@384 1@48 [0,1]@96 [0,1]@17 0@64 ~@15 ~@2 3@32 [2,3]@64 [2,3,4]@398

&out map=sample [&rh * &saw * .3, &lh * &pulse * .3, &soprano * &reed * .25, &alto * &brass * .22, &bass * &moog * .3]
\`\`\`
`,canon:`---
title: "Canon: Frère Jacques"
tags: [tutorial, genre:classical, genre:folk, diatonic, canon, stereo]
tier: 5
description: "Frère Jacques as a round: four voices, each two bars behind the last."
trim: 0.532
---

*Are you sleeping, Brother John?* as a round. One theme made of four two-bar units; each voice reads it one unit later: \`&john[<<]\` is the theme shifted back one unit, two bars behind.

\`\`\`cells
&bar from bar &tempo
&tempo step=120bpm
&pluck from envelopes
&a 0@2 1@2 2@2 0@2                     # are you sleep-ing
&b 2@2 3@2 4@4                         # bro-ther John
&c 4 5 4 3 2@2 0@2                     # morn-ing bells are ring-ing
&d 0@2 -3@2 0@4                        # ding, dang, dong
&john over=scale(major) step=8n &a!2 &b!2 &c!2 &d!2          # C Ionian

&v1 s=tri loop=C5 env=&(map=adsr .005 .3 .5 .2)
&v2 s=square loop=C4 lpf=1800 env=&pluck
&v3 s=saw loop=C4 lpf=1200 env=&pluck
&v4 s=sine loop=C3 env=&(map=adsr .005 .4 .6 .1)

&left  [&john * &v1 * 0.6, &john[<<] * &v2 * 0.4, &john[<<2] * &v3 * 0.1, &john[<<3] * &v4 * 0.8]
&right [&john * &v1 * 0.6, &john[<<] * &v2 * 0.1, &john[<<2] * &v3 * 0.4, &john[<<3] * &v4 * 0.8]
&out map=sample &left &right
\`\`\`
`,cellscape:`---
title: Cellscape
tags: [genre:electronic, genre:ambient, modal, canon, arrangement, stereo]
description: A cycle of twelve scenes, each a fifth from the last, and home.
trim: 2.28
---

\`\`\`cells
&droneNote label="A drone that breathes through its filter." about=(&pad &breath)
&sequenceNote label="A sequenced arpeggio under a slow sweep." about=(&arp &sweep)
&canonNote label="A canon at the octave." about=(&melody &canon)
&bellsNote label="Bells drifting out of tune." about=&bells
&pulseNote label="A pulse." about=&pulse
&glassNote label="A glass shimmer." about=&shimmer
&earsNote label="One score of twelve scenes; each layer has its place in stereo." about=&scenes
# Cellscape — an ambient cycle of twelve, after Bach (the canon, the circle of keys)
# and Kraftwerk (the sequence, the filters). Every layer reads one Lydian scale, and
# the scale's key turns a fifth with each scene: C G D A E B F# C# G# D# A# F, and home.
&bar from bar &tempo
&pluck from envelopes
&tempo step=free(72bpm, 50..96)
&key step=1m/8 stride=7 label="**{tonic}**, a fifth each scene"
&lydian over=&key scan(2 2 2 1 2 2 1) label="{mode} on {tonic}"

# slow hands on the filters
&breath tags="drone" ramp loop=cycle(&bar)/6 .1 1 .3 .1
&sweep tags="sequence" ramp loop=cycle(&bar)/4 .1 .9 .2

# the layers
&pad part=pad tags="drone" over=&lydian step=&droneBar/8 label="drone: an open ninth" [0,4,6,9]
&arp tags="sequence" over=&lydian step=&sequenceBar*4 label="the sequence" 0 4 6 9 7 4 2 4
&m1 tags="canon" 0@2 2@2 4@3 6
&m2 tags="canon" 7@2 4@2 6@3 4                           # against &m1: octaves and thirds only (they stay consonant turned upside down)
&melody tags="canon" over=&lydian step=&leaderBar label="canon: the leader" &m1 &m2
&canon tags="canon" over=&lydian step=&followerBar label="canon: the follower, an octave down, two bars behind" &melody[<<]^$-12
&bells tags="bells" over=&lydian step=&chimesBar label="bells" ~@3 11 ~@4 9 ~@3 13 ~@5 11 ~@4 6 ~@6 ~@2
&pulse tags="pulse" over=&lydian step=&pulsesBar*2 label="pulse" 0 ~ 0 0 ~ 0 0 ~
&shimmer tags="glass" over=&lydian step=&shineBar/16 label="glass" [11,13]

&padv tags="drone" s=saw loop=C3 lpf=280..2400 * &breath lpq=3 room=.45 env=&(map=adsr 2 1 .8 3) pitch=&(ramp loop=.13 0 .08 0 -.08 0)
&arpv tags="sequence" pan=.18 s=square loop=C4 lpf=240..3400 * &sweep lpq=7 delaytime=&bar*4/3 delay=.35 delayfeedback=.45 env=&(map=adsr .002 .12 .2 .08)
&voiceA tags="canon" pan=.18 s=tri loop=C5 lpf=2600 room=.35 env=&(map=adsr .05 .3 .7 .6)
&voiceB tags="canon" pan=.82 s=saw loop=C5 lpf=1500 room=.4 env=&(map=adsr .08 .3 .7 .8)
&bell tags="bells" pan=.83 s=sine loop=C5 room=.6 delaytime=&bar*2/3 delay=.4 delayfeedback=.5 env=&(map=adsr .005 1.2 0 2.5) pitch=&(ramp loop=.07 0 .3 0 -.3 0)
&bass tags="pulse" s=tri loop=C2 lpf=400..1400 * &breath env=&pluck
&glass tags="glass" pan=.21 s=sine loop=C5 room=.7 env=&(map=adsr 3 1 .7 4) pitch=&(ramp loop=.11 0 .25 0 -.25 0)

# the score: which layers play in each of the twelve scenes (0 drone 1 sequence 2 leader
# 3 follower 4 bells 5 pulse 6 glass), a barrel turning a scene each 32 bars
&layers step=4n &droneBar &sequenceBar &leaderBar &followerBar &chimesBar &pulsesBar &shineBar
&scenes over=&layers step=1m/8 label="the scenes" [0] [0,4] [0,1,4] [0,1,2] [0,1,2,3] [0,1,2,3,5] [0,2,3,4,5,6] [0,1,2,3,4,5,6] [0,3,4,6] [0,1,5,6] [0,4,6] [0,6]

&out map=sample [&pad * &padv * .14,
                         &arp * &arpv * .14,
                         &melody * &voiceA * .2,
                         &canon * &voiceB * .2,
                         &bells * &bell * .09,
                         &pulse * &bass * .25,
                         &shimmer * &glass * .07]
\`\`\`
`,cellscape2:`---
title: Cellscape II feat. Stockhausen
tags: [genre:experimental, genre:electronic, genre:ambient, artist:Stockhausen, microtonal, stereo]
description: "No octaves, no beat, no instruments: sines and noise on Stockhausen's 25 steps to 5:1."
trim: 2.11
---

\`\`\`cells
&ownTimeNote label="Every layer keeps its own time and a prime number of steps." about=(&constellations &glints &ripples)
&chanceNote label="Chance thins and chooses, a little differently every time round, the same every time you play it." about=(&constellations &glints &ripples)
&glintSliderNote label="The glints' chance is a slider." about=&glints
# Cellscape II, after Stockhausen's Studie II: the scale is 25 equal steps to 5:1 from
# 100 Hz, and never meets an octave. Nothing keeps a beat: each layer has a clock of its
# own (step= in steps a second) and a prime number of steps — 11, 7, 13 — and the slow
# movements are primes in seconds — 17, 19, 23, 29. They meet again only after ages.
&steps map=ed(25, 5) label="25 steps to 5:1, no octave"

# mixtures, Stockhausen's sound: five sines a few steps apart, held long — some, by chance
&constellations seed=5969502722198160 over=&steps step=0.11 label="constellations: 11 mixtures, nine seconds each" [0,1,2,3,4]?.2 ~ [8,10,12,14,16]? [3,6,9,12,15]?.4 ~ [20,25,30,35,40]?.3 [5,7,9,11,13] ~ [12,15,18,21,24]? ~ [1,5,9,13,17]?.4
&mirror seed=6027648193023166 over=&steps step=0.11 label="its retrograde, 8 steps higher" &constellations[::-1]^$8
# high glints: few, chosen — how few is yours (chance=)
&glints seed=5623837928614392 over=&steps step=1.7 chance=free(.82, 0.4..1) label="glints: 7 steps" [50|53|57|61|66]? ~ [44|48|52]? ~ ~ [58|63|70]? ~
# ripples: 13 steps, some chosen, some by chance
&ripples seed=7224192300250191 over=&steps step=2.3 label="ripples: 13 steps" 26 [29|31] 33? 27 [35|38]? 30 ~ 32? [28|36] 34 ~ 31? 37?
# two low sines a step apart, beating; each slides on a prime of its own
&lowA over=&steps step=0.029 -8
&lowB over=&steps step=0.029 -7
# a band of noise, its two edges drifting on primes (19 s, 29 s)
&surf step=0.019 0
&tideA ramp loop=.0526 .1 1 .3 .1
&tideB ramp loop=.0345 .2 .1 .8 .2

&sine s=sine loop=100 room=.6 env=&(map=adsr 3 2 .6 6)
&glint s=sine loop=100 room=.7 delaytime=.73 delay=.4 delayfeedback=.55 env=&(map=adsr .003 .4 0 1.2) pitch=&(ramp loop=.09 0 .4 0 -.4 0)
&ripple s=sine loop=100 room=.5 delaytime=.41 delay=.3 delayfeedback=.4 env=&(map=adsr .01 .25 .2 .3)
&droneA s=sine loop=100 env=&(map=adsr 8 1 1 8) pitch=&(ramp loop=.0588 0 .3 0 -.3 0)
&droneB s=sine loop=100 env=&(map=adsr 8 1 1 8) pitch=&(ramp loop=.0435 0 -.3 0 .3 0)
&noise seed=0 s=white lpf=300..3000 * &tideA hpf=150..1500 * &tideB lpq=4 env=&(map=adsr 12 4 .8 12)

&out map=sample [&constellations * &sine * .05, &glints * &glint * .05, &ripples * &ripple * .03, &lowA * &droneA * .12, &surf * &noise * .03] [
                                  &mirror * &sine * .05, &glints * &glint * .03, &ripples * &ripple * .05, &lowB * &droneB * .12, &surf * &noise * .03]
\`\`\`
`,chance:`---
title: Chance and choice
tags: [tutorial, rhythm]
tier: 5
description: "A line that is never quite the same twice round: steps that may not sound, and choices between notes."
trim: 2.89
---

\`\`\`cells
&chanceNote label="0?.7 is dropped seven times in ten; a bare 0? takes the cell's chance=. It is the same every time you play the piece; seed= picks another sequence." about=(&ghosts &hats)
&choiceNote label="[4|5|7]: one of them, chosen afresh each time round." about=&tune
&bar from bar &tempo
&click, &tap from envelopes
&tempo step=free(moderato)
&key scale(major)

&tune seed=5908040194758744 over=&key step=8n 0 2 [4|5|7] 4 [2|7] 0 [4|9] ~
&hats seed=4974002491104326 step=16n 0 0? 0 0?.7 0 0? 0 0?.2
&ghosts chance=.75 seed=3 step=16n 0?!8

&lead s=tri loop=C5 env=&(map=adsr .005 .2 .3 .2)
&hh seed=0 s=white hpf=8000 env=&click
&sd seed=1 s=white hpf=1500 env=&tap
&out map=sample [&tune * &lead * .3, &hats * &hh * .1, &ghosts * &sd * .1]
\`\`\`
`,chords:`---
title: Chords and a progression
tags: [tutorial, harmony, diatonic]
tier: 3
description: Four chords in A minor, struck on the beat, and the bass that follows them.
trim: 1.13
---

Notes sounded together make a **chord**, and chords one after another a **progression**.
Written in degrees both are simple: take every other note of the scale and you have a chord; start from another degree and you have the next.
This piece is four chords in A minor.

\`\`\`cells
&chordNote label="[0,2,4] is a chord: three steps at once, in the scale the cell reads. 6# raises the seventh a semitone: the dominant E major." about=&chords
&keyNote label="The key from the library: diatonic, a mode (minor) on a tonic. &tonic A names the note it starts on; change it, and every line over &key moves with it." about=(&key &tonic)
&sumNote label="&chords + &strike: a sum of pitches. The finer one, &strike, starts the notes; the chords hold under it and move it." about=&strike
&bar from bar &tempo
&tempo step=free(andante)
&key label="{mode} on {tonic}" from diatonic(mode=minor) &tonic     # A minor: the library's key, on the tonic
&tonic A

\`\`\`

The key comes from the library, as the bar does: [\`diatonic\`](../fragments/modes/01-diatonic.md) is the family of the seven modes, \`mode=minor\` chooses one, and what follows it is the tonic ([The tonic](../docs/language/foundations.md#the-tonic)).
It gives the table that \`scale(minor, A)\` would.
\`&tonic\` has a line of its own so that it can be changed there, or left to a performer.

## Four chords

\`\`\`cells
&chords over=&key step=1m [0,2,4] [3,5,7] [4,6#,8] [0,2,4]         # i – iv – V – i
\`\`\`

Numbers in brackets with commas between them are one step that sounds them all.
\`[0,2,4]\` is the first, third and fifth notes of the scale, A C E: a **triad**, the common chord of three.
\`[3,5,7]\` is the same shape on the fourth degree, D F A, and \`[4,6#,8]\` on the fifth, E G♯ B.

Musicians number chords by the degree they stand on, in Roman numerals, small for a minor chord and capital for a major one.
This is i, iv, V, i.
What makes a triad minor or major is the distance from its first note to its second: three semitones from A to C, minor; four from E to G♯, major.

That G♯ isn't in A minor, which has a G.
The [\`#\`](../docs/language/cell.md) after a degree raises it a semitone, as the old rule for a minor key asks: G♯ is a semitone below A and pulls towards it, so the chord on the fifth degree, the **dominant**, wants to go home, and the last chord lets it.
A move from V to i is a **cadence**, music's full stop.

## Struck on the beat

\`\`\`cells
&strike step=4n 0 0 12 0                                           # on the beat, an octave up on three
\`\`\`

\`&chords\` changes once a bar; \`&strike\` is a rhythm, four beats, with a \`12\` on the third.
The mix below adds the two, [\`&chords + &strike\`](../docs/language/mix.md#the-algebra-of-a-mix): in a sum pitches add up, a chord's notes each moved by the same amount.
The quicker of the two starts the notes, so each chord is struck four times, the third time an octave higher.
\`&strike\` reads through no table, so its 12 is in semitones, an octave.

\`\`\`cells
&roots over=&key step=1m 0 3 4 0

\`\`\`

The bass plays the **root** of each chord, the degree it stands on: 0, 3, 4, 0.
It reads the same key, so it moves when the tonic does.

\`\`\`cells
&keys s=tri loop=C3 env=&(map=adsr .01 .5 .3 .3)
&bass s=sine loop=C3 env=&(map=adsr .01 .6 .6 .2)
&out map=sample [(&chords + &strike) * &keys * .15, (&roots - 24) * &bass * .5]
\`\`\`

\`&roots - 24\` is a sum too: two octaves down.
The parentheses make the sum first, before the voice plays it.

Try \`[4,6,8]\` in place of \`[4,6#,8]\`, the scale's own G: E minor now, and the way home is softer.
Try four notes to a chord, \`[0,2,4,6] [3,5,7,9] [4,6#,8,10] [0,2,4,6]\`: **sevenths**, as in jazz.
Try \`&tonic D\`: every chord and the bass move together.

The hands of a pianist wouldn't jump from chord to chord as these do.
A chord may be played with any of its notes at the bottom, an **inversion**, and \`[0,2,4] [0,3,5] [-1#,1,4] [0,2,4]\` is the same four chords with no note moving more than three semitones.
(Written on \`&chords\`, the word \`lead\` finds that voicing for you: [Voicings and a scale lock](../docs/language/tables.md#voicings-and-a-scale-lock).)

Next, [An arpeggio over the chords](figures.md) plays them a note at a time.
More progressions to take from the library are in its fragments, from [a cadence](../fragments/harmony/18-authentic-cadence.md) to [a twelve-bar blues](../fragments/harmony/10-twelve-bar.md).
`,circle:`---
title: "The diatonic circle: one triad, turned a fourth a bar"
tags: [tutorial, genre:classical, harmony, diatonic, tonal]
tier: 5
description: The Baroque sequence I IV vii° iii vi ii V, its chords one triad turned through the key, not seven written out.
trim: 1.34
---

\`\`\`cells
&triadNote label="&triad is even(3, 7) over the key: every other degree, the chord. Turned with the key's degrees, a fourth each bar, it is each chord of the sequence in turn." about=&triad
&powerNote label="&power is even(2, 3, 1) over the triad: its root and fifth, the bass's notes. Each level of the key is even inside the one above, as a meter's are (decision 072)." about=&power
# The diatonic circle of fifths, the Baroque sequence I IV vii° iii vi ii V: each chord a fourth above the last.
# No chord is written out: the key's degrees turn a fourth a bar (stride=3), the triad reads them, and every part
# reads the triad, so 0 1 2 is the chord of the bar, whichever it is (#508).
&bar from bar &tempo
&tempo step=free(84bpm, 60..120)
&key scale(major, &tonic) label="{mode} on {tonic}"
&tonic C

&degrees over=&key step=1m stride=3 0 1 2 3 4 5 6        # the key from the chord's root: a fourth on, each bar
&triad over=&degrees even(3, 7)                          # the chord: every other degree
&power over=&triad even(2, 3, 1)                         # its root and fifth

&pad part=pad over=&triad step=1m [0,1,2]
&arp over=&triad step=8n 0 1 2 3 2 1 0 1
&bass part=bass over=&power step=4n -2 -1 -2 -1

&keys s=tri loop=C4 env=&(map=adsr .01 .5 .3 .3)
&low s=sine loop=C3 env=&(map=adsr .01 .3 .6 .2)
&out map=sample [&pad * &keys * .1, &arp * &keys * .15, &bass * &low * .4]
\`\`\`

The sequence written out would be seven chords of degree lists, \`[0,2,4] [3,5,7] [6,8,10] [2,4,6] [5,7,9] [1,3,5] [4,6,8]\`, and every part would carry its own copy of them: the arpeggio 56 numbers, the bass 28. Here the chord is a level of the key, as a beat is a level of the meter (#508, decision 072): the triad is \`even(3, 7)\` of the key's degrees, the root and fifth \`even(2, 3, 1)\` of the triad, and the parts read the level they need. It sounds identical to the written-out text and is 84 to its 154 by decision 049's measure (\`npm run structure\`), the test in \`grade.test.ts\` holding both.
`,clock:`---
title: "A clock: one bar drives every part"
tags: [tutorial, rhythm]
tier: 2
description: "A bar sets the tempo, and every part steps with it: on the beat, twice as fast, or once every two beats."
trim: 0.564
---

In tier 1 each part ran at a rate of its own, so many steps a second.
Music is counted instead: a steady **beat**, the one a foot taps, and the beats in groups, the **bars**.
How fast the beats come is the **tempo**, in beats a minute (bpm).
Here one cell counts, and every part steps with it, so a change of tempo moves them all together.

\`\`\`cells
&barNote label="&bar is the clock: a meter of 4/4, four even beats, stepped by &tempo; step=free(andante) a tempo marking, a slider from 76 to 108 beats a minute." about=(&bar &tempo)
&ratesNote label="Each part taps the bar by a note value: step=4n a step a beat (a quarter), 8n two steps a beat, 2n a step every two beats." about=(&tune &eighths &bass)
&bar from bar &tempo  # four beats, andante
&tempo step=free(andante)

\`\`\`

\`&bar\` is the clock, a [meter](../docs/language/foundations.md#the-meter): four beats to the bar, 4/4.
It isn't written out here: [\`from\`](../docs/language/use.md) takes a line from cells' library, the fragment called [\`bar\`](../fragments/meters/bar.md), and what follows it, \`&tempo\`, is the tempo it is to run at.
\`&tempo\` is a rate and nothing else, a [tempo](../docs/language/foundations.md#the-tempo): \`step=92bpm\` would be 92 beats a minute.
[\`free(…)\`](../docs/language/free.md) leaves a number to whoever plays the piece, as a slider: \`andante\`, a walking pace, is one from 76 to 108 that starts in the middle, at 92.
Move it under the last block while the piece plays.

\`\`\`cells
&tune step=4n 0 4 7 4 5 9 7@2 4 7 5 2 0@4       # a step a beat
&eighths step=8n 12 7 16 7 12 7 16 7 12 9 17 9 14 7 12 ~       # two steps a beat
&bass part=bass step=2n -12 -7 -12 -5         # a step every two beats

\`\`\`

A line **taps** the clock by a note value, a share of the bar ([Taps](../docs/language/time.md#taps)): \`4n\` is a quarter of a 4/4 bar, one beat; \`8n\` an eighth, two to a beat; \`2n\` a half, two beats long.
So the three lines run at three speeds, one twice the next, and still meet at every bar line.
The tune is sixteen quarters, four bars; the eighths and the bass are two bars each, so they come round twice while the tune is played once.
\`part=bass\` says which part of a band the line is, for a performer who plays the score with a feel of their own ([The score and the band](../docs/decisions/063-the-score-and-the-band.md)); played as written, it changes nothing.

\`\`\`cells
&high s=sine loop=C5
&low s=sine loop=C3
&out map=sample [&tune * &high * .35, &eighths * &high * .12, &bass * &low * .6]
\`\`\`

Two lines share one voice here, \`&high\`: a voice is a sound, not a player, so any number of lines can play it at once.

Try \`step=8t\` on \`&eighths\`: a **triplet**, three steps to a beat against the tune's one.
Try \`&bar from bar(meter="3/4") &tempo\`: three beats to the bar, and a half note no longer fits twice, so the bass plays a long step and a short one.
Next, [A voice](voice.md) gives each note a shape.
More on tempo and meter in [A piece's ground](../docs/language/foundations.md), and on every rate a line can take in [Time](../docs/language/time.md#step-and-loop).
`,coltrane:`---
title: "Coltrane changes: keys a major third apart"
tags: [genre:jazz, artist:Coltrane, chromatic, tonal, harmony]
description: "The changes of Giant Steps: three keys a major third apart, B, G and E♭, with a line of our own over them."
trim: 0.709
---

\`\`\`cells
&pluck, &snap from envelopes
# The changes of Giant Steps: three keys a major third apart — B, G, Eb — round
# the octave. The key turns down a major third each bar (stride=-4); the line plays
# 1-2-3-5 in it, then the dominant of the next key. The line is our own.
&bar swing=&swing from bar &tempo
&tempo step=free(220bpm, 140..320)
&swing swing=8n:free(2/3, 1/2..3/4)
&key shift=-1 step=1m stride=-4                          # B, then G, then Eb, then B …

&line over=&key step=8n 0 2 4 7 3 7 10 13               # 1 2 3 5 · the next key's V7: 1 3 5 b7
&walk over=&key step=4n 0 4 3 10                         # root, third · the V7's root, its fifth
&comp over=&key step=2n [4,11] [7,13]                    # the maj7 shell · the V7 shell
&ride step=8n &cym:0:.9 ~ &cym:0:.6 &cym:0:.5 &cym:0:.9 ~ &cym:0:.6 &cym:0:.5

&sax s=saw loop=C4 lpf=1800 room=.25 env=&(map=adsr .02 .12 .6 .1)
&bass s=tri loop=C2 env=&pluck
&keys s=sine loop=C4 env=&(map=adsr .005 .3 .3 .2)
&cym seed=0 gain=.22 s=white hpf=8000 env=&snap

&mix map=sample [&line * &sax * .4, &walk * &bass * .8, &comp * &keys * .3, &ride]
\`\`\`
`,compressor:`---
title: "A compressor: evening a voice out"
tags: [tutorial, sound]
tier: 2
description: "The same plucked bass three bars running: as it is, through a compressor that takes hold at once, and through one that lets each attack through first: compressor= in Strudel's one value."
trim: 0.536
---

A plucked note is loud at its start and quiet in its tail, and in a mix the start is all there is room for.
A **compressor** evens that out: it turns a voice down where it is loud and leaves it alone where it is quiet.
Loudness is counted in **decibels** (dB), 0 the loudest there is and everything else below it: 6 dB down is half the level, 20 a tenth, 40 a hundredth.

Here one bass plays the same bar three times: as it is, through a compressor that takes hold at once, and through one that takes hold a moment late.

\`\`\`cells
&pluck from envelopes
&dryNote label="As it is: each note's attack well above its tail." about=&dry
&evenNote label="compressor=-40:6:6:0:.2: above -40 dB a sixth of each dB through, eased in over 6 dB, taking hold at once and letting go over 200 ms." about=&even
&punchNote label="compressor=-40:6:6:.01:.2: the same, taking hold over 10 ms, so each attack is through before it does." about=&punch
&bar from bar &tempo
&tempo step=free(moderato)

&first step=8n 0 0 12 0 7 0 12 5 ~!16
&second step=8n ~!8 0 0 12 0 7 0 12 5 ~!8
&third step=8n ~!16 0 0 12 0 7 0 12 5

\`\`\`

A line for each time: \`~!16\` is a rest played sixteen times ([Rests, holds and repeats](rests.md)), two bars of eighths, so each line plays one bar of the three and is silent for the other two.

\`\`\`cells
&dry s=saw loop=C2 lpf=1600 env=&pluck
&even s=saw loop=C2 lpf=1600 env=&pluck compressor=-40:6:6:0:.2
&punch s=saw loop=C2 lpf=1600 env=&pluck compressor=-40:6:6:.01:.2
\`\`\`

The three voices are one voice but for \`compressor=\`, whose five numbers are, in Strudel's order:

- the **threshold**, \`-40\` dB: below it nothing happens;
- the **ratio**, \`6\`: above it, 6 dB more in is 1 dB more out;
- the **knee**, \`6\`: the dB around the threshold over which the ratio eases in, rather than at a corner;
- the **attack**, \`0\` or \`.01\`: the seconds it takes to take hold;
- the **release**, \`.2\`: the seconds it takes to let go again.

\`compressor=-40\` alone leaves the other four at their defaults, and each has a name of its own, \`compressorRatio=\`, \`compressorKnee=\`, \`compressorAttack=\` and \`compressorRelease=\` ([Dynamics](../docs/language/sound.md#dynamics-a-compressor)).

The attack is the one to listen for.
\`&even\` clamps down the moment a note starts: the notes are flatter, their tails nearer to their starts, and the bass sits still.
\`&punch\` waits 10 milliseconds, so the first click of each note is through before it does: the tails are as even, and every note hits.

\`\`\`cells
&out map=sample [&first * &dry * 1.4, &second * &even * .4, &third * &punch * .4]
\`\`\`

A compressor makes a voice quieter, so this one gives some of it back, a **make-up gain** worked out from its settings: 20 dB here.
For a voice as far below full as this bass that is more than was taken, so it comes out louder; the gains in the mix, 1.4 against .4, make up for it, and the three bars sound about as loud.
(Compare at equal loudness, always: the louder of two sounds seems the better one.)

Try a ratio of \`2\`, then \`20\`; try a threshold of \`-20\`, where only the loudest moments are touched.
A compressor can sit on a whole [mix](../docs/language/mix.md) too, and listen to another one, so that a kick drum pushes a pad down on every beat: [Dynamics](../docs/language/sound.md#dynamics-a-compressor) plays one.

That is tier 2: a clock, and voices with a shape.
Next, tier 3 gives the numbers a key to be read in: [Key and mode](transpose.md).
`,cycle:`---
title: "A table that comes round: % on its clock"
tags: [tutorial, tonal, chromatic]
tier: 5
description: "The same tune over two keys that each rise a whole tone a pass: one comes round after an octave, the other after two, so they part and meet again."
trim: 1.35
---

A turning table, \`step=cycle(&theme) stride=2\`, moves two steps each pass of the tune it turns for. It comes round after its own length: a table of twelve, after twelve turns.
**\`%n\`** on its clock says where else: the clock comes round after n of its own steps, and the table's turns begin again with it, climbing until then. \`%6\` is six passes, two steps each: one lap, the octave, so a key rising a tone a pass is back home after six. \`%12\` is twelve passes, two laps, the second octave.
Here two voices play one tune, each over a key of its own, and the shorter wheel laps the longer: after six passes the high voice is home and the low one has climbed an octave, and they meet again after twelve.

\`\`\`cells
&roundNote label="%6: this key rises a tone a pass for one octave, six passes, and comes round to the start." about=&keyA
&twoNote label="%12: the same turn over two octaves, twelve passes before it comes round. The two voices part when the first comes home, and meet again when this one does." about=&keyB
&bar from bar &tempo
&tempo step=free(moderato)

&theme step=4n 0 2 4 2
&keyA step=cycle(&theme)%6 stride=2
&keyB step=cycle(&theme)%12 stride=2
&high over=&keyA step=4n 0 2 4 2
&low over=&keyB step=4n 0 2 4 2

&bell s=tri loop=C5 env=&(map=adsr .005 .4 .2 .3)
&drone s=sine loop=C3 env=&(map=adsr .01 .4 .5 .3)
&out map=sample [&high * &bell * .3, &low * &drone * .4]
\`\`\`
`,daytime:`---
title: "Clock time: a minute, an hour, a day"
tags: [tutorial, modal, stereo]
tier: 8
description: "Music on the clock on the wall: a tick each second, a chime each minute, a day of music anchored to the time."
trim: 1.32
---

\`\`\`cells
&unitsNote label="Rates in clock time: loop=1min turns once a minute, 1h an hour, 1d a day, 1wk a week." about=(&minute &hour &day &week)
&anchorNote label="anchor=11.55: where the day stands when play starts, at 11:55 (hours.minutes); then it keeps the time." about=&day
&lawNote label="from five_to_twelve &day: notes computed by a law, not written: the 5 to 12 cycle, a day of music read through the day." about=&cycle
&minute scan(1!60) loop=1min label="a minute: sixty seconds"
&hour scan(1!60) loop=1h label="an hour: sixty minutes"
&day scan(1!24) loop=1d anchor=11.55 show=sun label="the day"
&week scan(1!7) loop=1wk label="a week: seven days"

&tick step=&minute:4n 0                                  # each second
&chime step=&hour:4n 12                             # each minute
&daily over=scale(major) step=&week:4n 0 1 2 3 4 5 6    # the chime a step higher each day
&cycle label="the law: a day" from five_to_twelve &day

&click s=sine loop=C6 env=&(map=adsr 0 .01 0 .01)
&bell s=sine loop=C5 env=&(map=adsr .002 2 0 1.5)
&glass s=tri loop=C4 lpf=3200 env=&(map=adsr .004 .9 .25 1.2)
&out map=sample [&cycle * &glass * .3, &tick * &click * .05, (&chime + &daily) * &bell * .2]
\`\`\`
`,digits:`---
title: "Digits: where in the bar"
tags: [tutorial, rhythm]
tier: 4
description: "A 7/8 counted out loud: &bar.beat, &bar.pulse and a line's .step say where the piece is, each a cell, each a semitone higher as it counts."
trim: 2.15
---

Ask a musician where they are in a tune and the answer has several parts: *the third bar, second beat, on the and*.
A clock's time is told the same way, hours, minutes, seconds: each part counts up, starts again, and moves the one before it on.
A piece of cells can read those parts of its own time as numbers, and play with them.
Here they are used in the plainest way there is, to make the bar count itself out loud.

\`\`\`cells
&countNote label="&bar.beat is the beat of the bar, from 0; &bar.pulse the pulse of that beat. Each lifts its tone a semitone a count: listen for 0 1 2 and 0 1 2 0 1 0 1." about=&bar
&walkNote label="&walk.step is which of &walk's entries is playing: here the bar of the four-bar phrase, 0 1 2 3, lifting the bell and the tick with it." about=&walk
&click from envelopes
&bar meter("3+2+2") step=&tempo
&tempo step=free(140bpm, 90..200)
&walk over=scale(minor) step=1m 0 3 4 -1

\`\`\`

The bar is a seven again, this time three, two and two.
\`&walk\` is a bass line, one step a bar over four bars, C, F, G and B♭: a **phrase**, the next thing up from a bar.

## Reading the time

A name after a dot reads [a digit](../docs/language/time.md#a-digit-by-name):

- **\`&bar.beat\`** is the beat the bar is on, counted from 0: \`0 1 2\` in this meter.
- **\`&bar.pulse\`** is the pulse within that beat, the next digit down: \`0 1 2\`, then \`0 1\`, then \`0 1\`.
- **\`&walk.step\`** is which of a line's steps is playing: here the bar of the phrase, \`0 1 2 3\`.

They count from 0, as the steps of a scale do, so the first of anything adds nothing.

\`\`\`cells
&beats step=beat 0
&pulses step=8n 0
\`\`\`

These two lines have a single step each, a \`0\`.
One is struck on every beat and the other on every eighth, and on their own they would be two notes repeated for ever.

\`\`\`cells
&bell s=sine loop=C5 env=&(map=adsr 0 .25 0 .1)
&tick s=sine loop=C6 env=&click
&bass s=saw loop=C2 lpf=400 env=&(map=adsr .01 .4 .5 .2)
&out map=sample [(&beats + &bar.beat + &walk.step) * &bell * .4, (&pulses + &bar.pulse + &walk.step) * &tick * .15, &walk * &bass * .3]
\`\`\`

All the movement is in the mix.
\`&beats + &bar.beat + &walk.step\` is [a sum of pitches](../docs/language/mix.md#the-algebra-of-a-mix), like the chords and their strike in [Chords](chords.md).
A digit starts no note of its own; it is a value, held for as long as its beat or its bar lasts, and it moves the notes that start meanwhile.
So the bell goes up a semitone with each beat and falls back at the bar line, the tick does the same with the pulses of each beat, and \`&walk.step\` lifts both a semitone a bar until the phrase begins again.

Nothing here says "seven".
Try \`meter("6/8")\`: two beats of three, and the count is right at once, \`0 1\` in the bell and \`0 1 2 0 1 2\` in the tick.
Try \`meter("4/4")\`: the bell counts to four, and the tick stands still within the bar, since in 4/4 a beat is a single pulse and there is nothing below it to count.
Try \`&bar.bar\` in place of \`&walk.step\` in the bell's sum: the number of the bar in the whole piece, which never starts again, so the bell climbs from bar to bar for as long as you let it.

A line that knows where it is can do something at the end of a phrase, or grow bar by bar; [Helix](helix.md), in tier 6, climbs that way on purpose.
Next, [Strudel's spelling](strudel.md) has steps that change each time round.
`,drums:`---
title: "Drums: a groove of voices"
tags: [tutorial, rhythm]
tier: 4
description: "A drum part written with the drums' names: a beat, a fill with ratchets and a subsequence, a Euclidean rhythm and a kit."
trim: 1.13
---

[The last piece](rhythm.md) gave each drum a line of levels.
A drummer's part is easier to read the other way round: one line, with the drums as its words.
In cells a voice can stand in a braid as a number can, so a groove is written as it would be spoken, *kick, rest, hat*.

\`\`\`cells
&grooveNote label="A stepped braid of voices plays them: &bd ~ &hh is kick, rest, hat. &beat and &fill are drum motifs, spliced into &groove like any other." about=&groove
&levelNote label="&hh:0:.5 plays that hit at a gain of its own, here half: the hats between the kick and the snare lean back. &hh:0:1.5 would be louder." about=&beat
&ratchetNote label="&sd*3 plays the snare three times in one step: a ratchet. [&sd &sd] squeezes two steps into one: a subsequence." about=&fill
&euclidNote label="euclid(5, 16): five hits spread as evenly as they go over sixteen steps." about=&clave
&hitNote label="oneshot: the hat plays its envelope through, whatever its step: a hit, as on a drum machine." about=&hh
&kitNote label="A braid of voices read with over= is a kit: its numbers pick the voices, 0 the first." about=(&kit &toms)
&bar from bar &tempo
&tempo step=free(moderato)

\`\`\`

The notes say what each line shows; the clock is the library's bar at a moderate pace.

## A beat and a fill

\`\`\`cells
&beat &bd ~ &hh:0:.5 ~ &sd ~ &hh:0:.5 [&bd,&hh]
&fill &sd [&sd &sd] &sd &sd*3
&groove step=8n &beat!3 &bd ~ &hh ~ &fill
\`\`\`

These are motifs, as the lines of [Twinkle Twinkle](twinkle.md) were, only their steps are voices ([Cells](../docs/language/cell.md)).
\`&beat\` is eight steps, and \`&groove\` plays them as eighths, so it is a bar: the kick on one, the snare on three, soft hats between them, and at the end a kick and a hat together, \`[&bd,&hh]\`, a chord of drums.

\`&hh:0:.5\` is a hat at half its level.
The last field is the hit's **gain**; the \`0\` before it is its number in Strudel's spelling, and always 0 for now.

\`&fill\` is what a drummer plays to say that something is about to change.
\`[&sd &sd]\` is a **subsequence**, two steps squeezed into the time of one; \`&sd*3\` is a **ratchet**, one step struck three times within its own length.
So the four steps of the fill are one stroke, two, one and three.

\`&groove\` puts them in order: the beat three times, then a bar that starts like the beat and ends in the fill.
Four bars, and you can hear the fourth coming: that is what a fill is for.

## As even as it goes

\`\`\`cells
&clave step=16n euclid(5, 16)
\`\`\`

\`euclid(5, 16)\` spreads five hits over sixteen steps [as evenly as they go](../docs/language/braid.md#generators).
Sixteen doesn't divide by five, so the gaps can't all be equal: they come out 3, 3, 3, 3 and 4.
Rhythms made like this are called **Euclidean**, after the old method for finding a common divisor, which can compute them, and a surprising number are ones people already play.
\`euclid(3, 8)\` is the tresillo.
\`euclid(5, 8)\` is the cinquillo, its Cuban cousin.
And these five, begun at another of their hits, are the clave of the bossa nova: \`euclid(5, 16, 10)\`, where the third number turns the rhythm so many steps to the right.

## A kit

\`\`\`cells
&kit &lo &mid &hi
&toms over=&kit step=16n ~!12 0 1 2 1

\`\`\`

A braid of voices that nothing plays is a table, and a table of voices is a **kit**.
\`&toms\` reads it with [\`over=&kit\`](../docs/language/tables.md#reading-through-a-table), as a melody reads a scale, so its numbers pick drums: \`0\` the low tom, \`1\` the middle, \`2\` the high.
It rests for twelve sixteenths and runs up and back on the last beat of each bar.
A line of numbers can be turned, reversed or drawn by chance, and with a kit under it all of that works on drums.

## The sound

\`\`\`cells
&bd, &sd, &rim from gm_kit
&click, &thump, &snap from envelopes
&hh note=42 oneshot=1 s=white hpf=8000 env=&click
&lo note=41 s=sine loop=G2 pitch=0..12 * &(map=adsr 0 .05 0 0) env=&thump
&mid note=45 s=sine loop=C3 pitch=0..12 * &(map=adsr 0 .05 0 0) env=&(map=adsr 0 .2 0 .05)
&hi note=48 s=sine loop=F3 pitch=0..12 * &(map=adsr 0 .05 0 0) env=&snap
&out map=sample [&groove * .6, &clave * &rim * .15, &toms * .4]
\`\`\`

The kick, the snare and the rim are the library's [General MIDI kit](../fragments/instruments/01-gm-kit.md); the hat and the toms are made here.
Each tom is the falling sine of the last piece's kick, tuned higher.

[\`oneshot=1\`](../docs/language/sound.md#voices) makes the hat a hit: it plays its envelope to the end however short its step, as a drum machine does.
Otherwise a note lasts as long as its step and no longer, which would cut a ringing drum short on a fast grid (this hat is so brief that you won't hear the difference).
\`note=42\` is the number a [MIDI](../docs/language/midi.md) drum machine knows a closed hat by, for when the piece is played on one; in the browser it changes nothing.

Try the turned rhythm, \`euclid(5, 16, 10)\`, on \`&clave\`, and then \`euclid(7, 16)\`, which is busier.
Try \`&bd &hh:0:.3 &hh:0:.5 &hh:0:.3\` in place of the first four steps of \`&beat\`: the hats run on, and the beat moves forward.
Try \`&sd*4\` at the end of the fill, or \`2!2 1 0\` for the last four steps of \`&toms\`, a run down.

Next, [Swing](swing.md): the same grid, with every second eighth late.
Whole drum parts to take, from techno to salsa, are in the library's fragments, [Funk drums](../fragments/rhythms/06-funk-drums.md) among them.
`,drumtrack:`---
title: "A drum track in layers: the count, the groove and its fills"
tags: [genre:dance, rhythm, arrangement]
description: "A drum track built from layers, each placed by the bar: the sticks count in, the funk groove plays, and a fill ends each phrase."
trim: 1.32
---

A drum track is layers, each a line by its role, and the form places them by the bar: a level line at the bar's rate (\`map=amp step=1m\`) is 1 where a layer plays and 0 where it doesn't, as a groove places its euclid's hits by \`&euclidLevel\` one level down. Three layers here, each a fragment taken by name: the sticks' count-in (\`stick_count\`, its clicks accented by the meter's grouping), the funk groove's lines (\`funk_drums\`, its own fill left out) and Jambot's snare run at the end of each four-bar phrase (\`snare_run\`), here on the electric snare, its drum an argument (\`snare_run(sd=&electricsnare)\`), so it stands out from the groove's backbeat. A song's last bar would be one more, \`landing\`, Jambot's ending drums, placed on that bar in place of the groove.

\`\`\`cells
&bar meter("4/4") step=&tempo laps=9
&tempo step=104bpm

&electricsnare from gm_kit
&count from stick_count &bar
&kick, &backbeat, &ghost, &hat from funk_drums
&beat [&kick, &backbeat, &ghost, &hat]
&fill from snare_run(sd=&electricsnare)

# each layer's bars: the count the first, the groove the eight after, a fill the last of each four
&countIn map=amp step=1m 1 0!8
&playing map=amp step=1m 0 1!8
&fillAt map=amp step=1m 0 0!3 1 0!3 1

&drums map=sample [&count * &countIn, &beat * &playing, &fill * &fillAt]
\`\`\`

The groove under the fill keeps playing: a fill is one more layer, not a bar in place of the groove's. Change a fragment's name and its layer changes, the bars it plays on stay: \`&fill from build_run\` runs from the half bar, \`&count from click &bar\` counts on a metronome, its accents the meter's grouping, \`&count from hat_count &bar\` on the hi-hat's pedal.
`,dtmf:`---
title: "DTMF: a telephone keypad"
tags: [tutorial, genre:electronic, sound]
tier: 8
description: "Every touch-tone phone: a key is two sines at once, its row's and its column's."
trim: 1.52
---

\`\`\`cells
&dialNote label="Type a number and it's dialled — a key, a pause; a space (or anything not on the keypad) a rest — over and over." about=&dial
# DTMF — dual-tone multi-frequency. Rows 697 770 852 941 Hz, columns 1209 1336 1477 1633 Hz:
# eight frequencies (&dtmf, as ratios to 697), sixteen keys a row and a column each (&keys).
# The number is text (free("…"): a field to type in); spell(…) dials it — each character that's a
# key plays &keys[k] (its row and column), then a pause; a space is a rest.
&dtmf map=ratios 1 1.1047 1.2224 1.3501 1.7346 1.9168 2.1191 2.3429 4 label="rows 697 770 852 941 · columns 1209 1336 1477 1633 Hz"
&keys over=&dtmf label="the keypad: a row and a column a key" [0,4] [0,5] [0,6] [0,7] [1,4] [1,5] [1,6] [1,7] [2,4] [2,5] [2,6] [2,7] [3,4] [3,5] [3,6] [3,7]
&dial step=7 label="the number, dialled" spell(free("867 5309 ABCD .#"), &keys, "1 2 3 A 4 5 6 B 7 8 9 C * 0 # D")
&tone s=sine loop=697 env=&(map=adsr .004 .05 1 .008)
&out map=sample [&dial * &tone * .3]
\`\`\`
`,echotape:`---
title: Echo Tape
tags: [tutorial, genre:experimental, genre:electronic, sound, stereo, tape]
tier: 8
description: "A tape loop of notes: a write head records the tune and read heads play it back, echoing."
trim: 3.25
---

\`\`\`cells
&headsNote label="Three read heads play it back .375, .75 and 1.5 tape-seconds on." about=(&near &mid &far)
&ghostNote label="Every pass under the write head erases a little less than half — ghosts of older phrases fade round the loop." about=&tape
&reelNote label="The reel wows; hold it, and the echoes slow and sag in pitch." about=&reel
# Echo Tape — &tape records &tune (write=) onto a loop of 6 tape-seconds (length=); the tape
# moves with &reel, a physical motor (wow, and your hand). The read heads (play=, at=) are cells:
# play them like any melody. erase=.45: each pass keeps 55% — the ghosts.
&reel step=84bpm motor=1.5 mass=1 friction=.1 wow=.015 0
&bar from bar &tempo
&tempo step=84bpm
&major scan(2 2 1 2 2 2 1) label="{mode} on {tonic}"
&tune over=&major step=8n label="the tune" 0 ~ 4 ~ 7 ~!3 11 ~ 9 ~ 7 ~!3 4 ~ 5 ~ 4 2 ~!2 0 ~!7
&tape step=&reel write=&tune length=6 erase=.45 varispeed=1 label="the tape: 6 s, a loop"
&near read=&tape at=.375 label="head 1"
&mid read=&tape at=.75 label="head 2"
&far read=&tape at=1.5 label="head 3"

&m s=sine ratio=3
&bell s=sine loop=G4 fm=&m index=.2..1.4 * &(map=adsr .001 .15 .1 .1) room=.3 env=&(map=adsr .002 1.2 0 .8)
&soft s=tri loop=G4 lpf=1800 room=.5 env=&(map=adsr .004 .9 0 .6)

&out map=sample [&tune * &bell * .22, &near * &soft * .12, &far * &soft * .08] [
                                  &tune * &bell * .22, &mid * &soft * .12, &far * &soft * .08]
\`\`\`
`,effects:`---
title: "Filters and effects: shaping a voice"
tags: [tutorial, sound]
tier: 2
description: "What shapes a voice after its source: filters, a reverb and an echo, grit, and a vibrato."
trim: 0.665
---

A source is raw material.
A **filter** takes part of its spectrum away; a **reverb** and an **echo** put it in a place; **distortion** adds what wasn't there.
The notes here are [the last piece's](voice.md), so what you hear change is the sound alone.

\`\`\`cells
&pluck from envelopes
&filterNote label="lpf= lets the lows through (a cutoff in Hz) and lpq= rings at the cutoff; hpf= and hpq= the same from above." about=(&warm &thin)
&effectsNote label="room= sends to a reverb, delay= to an echo: delaytime= apart, delayfeedback= how long it repeats. distort= and crush= add grit." about=(&glass &grit)
&vibratoNote label="pitch= is a voice's own pitch on every note: here a vibrato, a cell that turns three times a beat, in semitones." about=&warm
&bar from bar &tempo
&tempo step=free(moderato)

&tune step=8n 0 4 7 12 7 4 0 ~ 2 5 9 14 9 5 2 ~
&line step=2n 7 9 5 7
&bass part=bass step=4n 0 0 7 0 2 2 9 2
&sparkle step=1m 12 14

\`\`\`

\`&pluck\` is an envelope of the library's, one of the shapes in the fragment [\`envelopes\`](../fragments/expression/02-envelopes.md).
\`&sparkle\` is new, a high note a bar: \`1m\` is one step a **measure**, another word for a bar.

## Filters

\`\`\`cells
&warm s=saw loop=C4 lpf=1400 lpq=6 env=&(map=adsr .08 .2 .7 .4) pitch=&(hold loop=&bar*3 0 .15 0 -.15)
&thin s=saw loop=C4 hpf=2500 hpq=3 env=&(map=adsr .005 .2 .2 .2)
\`\`\`

Both voices are the same saw on the same C.
\`lpf=1400\` is a **low-pass**: it lets through what is below its cutoff, 1400 Hz, and turns down what is above, more the higher it lies, so the buzz goes and the note stays.
\`hpf=2500\` is a **high-pass**, the other way round: the lows go, the note's own frequency with them, and what is left is thin and bright.
You still hear which note it is, since the harmonics that remain are spaced as that note's are, and the ear fills in the rest.
\`lpq=\` and \`hpq=\` are the **resonance**: how much the filter rings right at its cutoff.
The cutoffs are in Hz; every filter parameter is in the table under [Voices](../docs/language/sound.md#voices).

\`&warm\` also has a **vibrato**, the small wavering of a singer's held note.
\`pitch=\` adds a cell to every note the voice plays, in semitones: this one goes up .15, back, down .15 and back.
\`loop=&bar*3\` turns it three times for each step of the bar, a beat, and [\`hold\`](../docs/language/time.md#step-and-loop) says its values only bend the note: without it each would start a note of its own.

## Space and grit

\`\`\`cells
&glass s=sine loop=C5 room=.6 delay=.4 delaytime=.33 delayfeedback=.5 env=&(map=adsr .01 .8 0 .8)
&grit s=square loop=C2 lpf=900 distort=.3 crush=8 env=&pluck
\`\`\`

\`room=\` and \`delay=\` are **sends**: how much of the voice goes to the reverb and to the echo, from 0 to 1, beside the voice itself.
The reverb is the sound of a room, so many reflections that they blur into a tail.
The echo repeats what it is sent \`delaytime=\` seconds later, and \`delayfeedback=.5\` sends each repeat round again at half its level, until it has died away.
\`distort=\` bends the wave out of shape, which gives it harmonics it didn't have; \`crush=8\` rounds it to 8 bits, the grain of an old sampler.

\`\`\`cells
&out map=sample [&tune * &thin * .2, &line * &warm * .15, &sparkle * &glass * .2, &bass * &grit * .3]
\`\`\`

Try \`lpf=400\` and \`lpf=5000\` on \`&warm\`, then \`lpq=15\`.
Try \`delaytime=8n.\` on \`&glass\`, a dotted eighth, so the echo keeps time with the tempo.
A cutoff written as a slider, \`lpf=free(1400, 200..5000)\`, is one you can move while it plays ([\`free()\`](../docs/language/free.md)).
Next, [A band-pass](band-pass.md), the third filter, with a cutoff that moves.
`,electroswing:`---
title: Electro swing, in pieces
tags: [genre:electronic, genre:dance, genre:jazz, harmony, rhythm, arrangement]
description: "A house kick under a walking bass, Charleston stabs, and a clarinet and a muted trumpet trading a call and its answer in D harmonic minor: the band, the tune and its form are the seed library's."
trim: 0.784
---

Electro swing is a jazz record cut up over a house beat: four on the floor, the eighths swung, a walking bass, brass stabs on the Charleston and a clarinet in a minor key.
Here the band comes from the seed library, taken by name, and so does the tune: the drummer and its kit, the key, an eight-bar vamp, the walking bass Jambot plays at Swing jazz, the bass, stab and lead players, and the beat and the stabs this piece gave the library (\`electro_swing_drums\`, \`charleston_stabs\`); the tune is the motif \`gypsy\`, its call, shaped by two forms, \`call_and_answer\` and \`AABA\`.
The piece writes only what is its own: the tempo and the swing, the key's tonic, the break, who plays when, and the sound of each instrument.

\`\`\`cells
* from style=&electroSwing
&drums, &drumsOut from drums_performer &drumlines
&key from harmonic_minor D
&harm from vamp_to_the_fifth &key
&bassline from walking_bass &harm
&kick, &clap, &hats, &ticks, &ghosts from electro_swing_drums
&stabline from charleston_stabs &harm
&bass, &bassOut from bass_performer(bassLevel=&bassLevel, bassV=&bassV) &bassline
&stab, &stabOut from stab_performer(stabLevel=&stabLevel, keysV=&keysV) &stabline
&leadOut from lead_performer(leadLevel=&leadLevel, leadV=&leadV) &leadline
&useNote label="The band is the library's: each line names what it takes from it. &bassV, &keysV and &leadV are the players' instruments, named so the piece can give each a sound of its own; the drummer plays the core kit as it is." about=(&bassV &keysV &leadV)
\`\`\`

The meter is the library's too, \`swing_meter\`, Jambot's Swing jazz meter, which leaves its tempo to the piece (\`&tempo\`) and swings its eighths by a cell of its own, \`&swing\`, triplets (2/3).
The piece gives its own, an argument of the meter's (\`swing=&swing\`): the eighths a little less than triplets, .64. The tempo and the swing are both sliders.
The key is harmonic minor, from the library, on the tonic its line gives it, D (\`&key from harmonic_minor D\`, decision 065): the vamp's fifth is then A major, four bars of D minor, four of A.

\`\`\`cells
&bar swing=&swing from bar &tempo
&tempo step=free(124bpm, 112..132)
&swing swing=8n:free(.64, .5..0.75)
&swingNote label="Every line taps the meter (step=4n, 8n, 16n), so every line swings: the open hats on the off-beats, the stabs, the clarinet." about=&bar
\`\`\`

## The beat

\`electro_swing_drums\`, used above: a kick on every beat, the clap on two and four, the open hat on every swung off-beat; a sixteenth hat with some strokes left to chance, and a ghost of the snare on the last, a line of its own (\`&ghosts\`).
The piece takes its five limbs by name and hands them to the drummer as a stack, \`&drumlines\`, each times its level in the form below; the fragment's own \`&groove\` mix it leaves.
The crackle is the piece's own, a record's: a tick of noise on a few sixteenths, by chance.

\`\`\`cells
&drumlines [&kick * &kickForm, &clap * &clapForm, &hats, &ticks, &ghosts]
&crackle seed=8623846738299929 step=16n 0?.8!16
&beatNote label="The beat is a fragment: &kick, &clap, &hats, &ticks and &ghosts come from Electro swing drums, their levels in their hits." about=(&kick &clap &hats &ticks &ghosts)
\`\`\`

## The stabs

\`charleston_stabs\`, used above, is the stab player's part: the Charleston, a chord on one and on the and of two, three bars, and a fourth that pushes: its last stab, on the and of four, comes early with the next chord, its third and fifth with its root on top.
The stab player reads the chords in force, \`over=&harm\`, so the same rhythm is D minor in one half of the vamp and A major in the other.

\`\`\`cells
&charlestonNote label="The Charleston: one, and the and of two, a fragment's (Charleston stabs)." about=&stabline
\`\`\`

## The tune: one bar, a call and its answer, in AABA

The tune is one bar from the library, the motif \`gypsy\`: A B♭ C♯ D and back to A, the clarinet's call.
Two forms from the library make a chorus of it.
- **\`call_and_answer\`** makes the A: the call, then its answer, the call two degrees down (\`&call^-2\`), F G A B♭ and back to F.
- **\`AABA\`** makes the chorus of four As, the bridge before the last. Its bridge, by default A a fourth up, is named in its use and moved to where the harmony goes: three degrees down (\`&a^-3\`), over the vamp's A chord, E F G A, A's phrygian dominant.

The break cuts the motif into pieces with picks: its first three notes (\`&gypsy[0:3]\`) and rests, its tail moved, its first two as a stutter (\`&gypsy[0:2]!4\`), its top note hammered (\`&gypsy[3]!4\`).

\`\`\`cells
&gypsy from gypsy &key
&phrase from call_and_answer &call
&chorus from AABA(b=&b) &a
&call step=8n &gypsy
&a step=8n &phrase
&b step=8n &a^-3
&turn over=&key step=8n 6 7 6 5 4@2 ~@2
&chop over=&key step=8n &gypsy[0:3] ~@5 &gypsy[0:3] ~ &gypsy[0:3] ~ &gypsy[3:]^-2 ~@3 &gypsy[0:2]!4
&chopA over=&key step=8n degree(&gypsy[0:3], -3) ~@5 degree(&gypsy[0:3], -3) ~ degree(&gypsy[0:3], -3) ~ &turn &gypsy[3]!4
&leadline step=8n &chorus!2 &chop &chopA &chorus
&callNote label="One bar: the motif gypsy is the call, call and answer makes an A of it (the call, then the call two degrees down), and AABA a chorus, its bridge A moved three degrees down." about=(&call &a &b)
\`\`\`

## Two leads, call and answer

The clarinet calls and a muted trumpet answers: two players of one line, each heard on its own bars.
The trumpet is a second gate on the lead's line, \`&lead2\`; the clarinet is the lead player's gate, \`&leadOut\`. Both play as the lead (\`&lead map=role &leadOut &lead2\`, decision 061), so the piece takes the lead player's gate and writes the role itself.
Each one's level is a two-bar step, \`[.5 0]\` for the clarinet and \`[0 .45]\` for the trumpet, so they trade bar by bar: the call, then the answer; in the bridge, its call, then its answer; in the break, the pieces back and forth.

\`\`\`cells
&lead2 play=&leadline level=&lead2Level &trumpetV
&lead part=lead map=role &leadOut &lead2
&dialogueNote label="The clarinet plays the odd bars, the trumpet the even ones: the call and its answer, traded between two players." about=(&leadOut &lead2)
\`\`\`

## The form: who plays, bar by bar

The song is 32 bars, four times round the vamp: the stabs and the hats alone, then the kick and the bass, the chorus, the break with the kick and the bass out, and the chorus again.
It is written once, as a selector over the players (decision 061): \`&players\` lists the four gates, and each step of \`&form\` names who plays in that bar.
The clarinet and the trumpet trade bars, so a bar of the chorus is \`[0,1,2]\` and the next \`[0,1,3]\`.
A player switched off keeps its time (\`restart=free\`, a performer's default), so every part keeps tapping the swung meter and comes back in where it would have been.
The levels say only how loud each plays when it does: the bass at .8, the clarinet at .5, the trumpet at .45, the stabs at .5 and a little louder, .6, in the last chorus.
The kick and the clap are lines of the drummer's part, not players, so their entries stay levels of their own.

\`\`\`cells
&players &bassOut &stabOut &leadOut &lead2
&form over=&players step=1m 1!4 [0,1]!4 [[0,1,2] [0,1,3]]@2!4 [2 3]@2!4 [[0,1,2] [0,1,3]]@2!4
&bassLevel map=amp .8
&stabLevel map=amp step=1m .5!24 .6!8
&leadLevel map=amp .5
&lead2Level map=amp .45
&kickForm map=amp step=1m 0!4 1!12 0!8 1!8
&clapForm map=amp step=1m 0!8 1!8 .6!8 1!8
&formNote label="The form: intro (4 bars), the band (4), the chorus (8), the break (8), the chorus (8)." about=(&form &kickForm &clapForm)
\`\`\`

## The sound

The instruments the players play are voices with no sound of their own: the piece gives each one.
An upright-ish bass, a brass stab, a clarinet with a slow vibrato, a muted trumpet, darker and with a slower one, and the crackle's noise.
In giving the bass its sound the piece gives it its register too, which is the instrument's (decision 058): the library's \`bass\` sits at C2 and the bass player plays it an octave down, at C1; this \`&bassV\` sits at C3, so the walk sounds at C2, an octave above the library's, where a laptop's speakers still carry it.

\`\`\`cells
&bassV s=saw loop=C3 lpf=700 env=&(map=adsr .005 .3 .25 .08)
&keysV from brass_stab
&leadV from clarinet
&trumpetV s=saw loop=C4 lpf=1400 lpq=6 env=&(map=adsr .03 .1 .6 .12) pitch=&(ramp loop=4.5 0 .08 0 -.08 0)
&vinyl seed=0 s=white hpf=2500 env=&(map=adsr 0 .004 0 .004)

&out map=sample [&drumsOut,
                         &crackle * &vinyl * .04, &bassOut, &stabOut * .4, &leadOut * .5, &lead2 * .5]
\`\`\`
`,ending:`---
title: "A song that ends: eight bars and a finale"
tags: [genre:electronic, harmony, arrangement]
description: "Eight bars of a minor song, then its ending, found by style: the dominant seventh, everyone landing on the tonic at the half bar, and the tonic left to ring."
trim: 1.12
---

A song that ends (#720): eight bars of a progression in D minor, then two bars of its ending, \`finale\`, the ending Synth-pop's style finds (\`npm run coverage -- --facet ending\`): the dominant seventh for half a bar, then the bass, the pad, the lead and the drums landing together on the tonic, which rings a bar.

The song and its ending are two sections of one plan (decision 016): \`&parts\` names their clocks, \`&songHalf\` and \`&endHalf\`, two steps a bar, and \`&plan\` runs the song for eight bars, then the ending for two, each one step held, so each section's lines start with it. The song's lines step by \`&songHalf\`; the ending takes \`&endHalf\` as its clock (\`finale(half=&endHalf)\`). The drums step by the meter, so a level line at the bar's rate stops them where the ending takes over (\`&playing\`); the ending's own drums (\`&finaleDrums\`, Jambot's landing) are left out here for two hits of the song's kit on the one and the landing, \`&land\`, stepped by the ending's clock.

\`\`\`cells
&bar meter("4/4") step=&tempo laps=10
&tempo step=100bpm
&key from diatonic(mode=aeolian) D

&parts step=2n &songHalf &endHalf
&plan over=&parts step=1m 0@8 1@2

&harm over=&key step=&songHalf/2 [0,2,4] [5,7,9] [3,5,7] [4,6,8]
&bassline over=&harm step=&songHalf*2 0 ~ 0 4
&padline over=&harm step=&songHalf/2 [0,1,2]
&tune over=&key step=&songHalf*2 4 ~ 2 3 4@2 2 ~ 0@2 1 2 1@3 ~
&pulse=bd, &snap=sd, &tick=hh from gm_kit
&beat step=8n &pulse ~ &tick ~ &snap ~ &tick ~
&playing map=amp step=1m 1!8 0!2

&cadence, &finaleBass, &finalePad, &finaleLead from finale(half=&endHalf) &key
&land step=&endHalf*8 &pulse ~!7 [&pulse, &snap] ~!23

&bassV s=tri loop=C2 env=&(map=adsr .01 .3 .5 .2)
&padV s=saw loop=C3 lpf=900 gain=.5 env=&(map=adsr .2 .4 .7 .8)
&leadV s=square loop=C4 lpf=2000 env=&(map=adsr .01 .2 .6 .3)

&out map=sample [&bassline * &bassV * .6, &finaleBass * &bassV * .6, &padline * &padV * .25, &finalePad * &padV * .25, &tune * &leadV * .3, &finaleLead * &leadV * .3, &beat * &playing * .5, &land * .5]
\`\`\`

Change the ending's name and the song ends another way, its clock and its parts the same: \`stop\` on the one, \`plagal\`'s amen, \`picardy\`'s major tonic, \`blues_ending\`'s seventh left hanging, \`drone_out\`'s held tonic.
`,ensemble:`---
title: "An ensemble: four parts in a key, four instruments with panels"
tags: [genre:electronic, diatonic, sound]
description: Drums, bass, chords and a lead in D minor, each part played on an instrument taken by name, tuned by its copy's loop= and turned by its knobs.
trim: 1.54
---

The instrument interface's own piece (decision 123, #1086). The parts are absolute: degrees over the key, D minor, which put them in semitones from C. Each is played on an instrument taken by name, and the copy's \`loop=\` says where its C is: the bass's at C2, the keys' at C4, the lead's at C5. An instrument keeps its own keys and a piece tunes the copy, so swapping one for another (\`&lead loop=C5 from ensemble_bass\`) moves no note. Each instrument has a panel of two knobs, its signature's optional parameters: the kit's \`tone\` and \`snap\`, the bass's \`cutoff\` and \`res\`, the keys' \`bright\` and \`bite\`, the lead's \`cutoff\` and \`echo\`. A host turns them live (\`bass.cutoff\`), and Keep writes them into the copy's line (\`from ensemble_bass(cutoff=.7)\`).

\`\`\`cells
&partsNote label="Four parts over the key: degrees of D minor, absolute once a copy's loop= puts its C." about=(&beat &bassline &chords &melody)
&instrumentsNote label="Four instruments taken by name, each copy tuned by its loop=, each with two knobs." about=(&bass &keys &lead &kick)
&bar meter("4/4") step=&tempo laps=4
&tempo step=free(100bpm, 80..120)
&key label="{mode} on {tonic}" from diatonic(mode=minor) &tonic     # D minor
&tonic D

&beat step=8n &kick &hat &snare &hat &kick &kick &snare &hat
&bassline over=&key step=4n 0 0 0 4 5 5 5 2 2 2 2 6 6 6 6 4        # D · B♭ · F · C
&chords over=&key step=1m [0,2,4] [5,7,9] [2,4,6] [6,8,10]
&melody over=&key step=4n 4 3 2 0 2 4 5 4 4 5 6 4 3 2 1 ~

&kick, &snare, &hat from ensemble_kit
&bass loop=C2 from ensemble_bass
&keys loop=C4 from ensemble_keys
&lead loop=C5 from ensemble_lead

&out map=sample [&beat, &bassline * &bass * .5, &chords * &keys * .3, &melody * &lead * .25]
\`\`\`

A knob is live where it multiplies a filter or a send (decision 123 item 3): all eight here are. The keys are an instrument of two voices (item 4), a triangle and a saw an octave above it, and their copy's \`loop=C4\` moves both.
`,fifths:`---
title: "A table that turns: the circle of fifths"
tags: [tutorial, genre:classical, tonal, chromatic, harmony]
tier: 5
description: "A key that turns a fifth each pass: round the circle of fifths and home."
trim: 0.948
---

\`\`\`cells
# &twelve turns once per pass of &tune, a fifth at a time (stride=7): C G D A E …
# After twelve fifths it is home: a table that turns comes round after its own length.
&bar scan(27 23 26 24) step=&tempo
&tempo step=110bpm
&twelve label="key: **{tonic}** — a fifth up each pass" step=cycle(&tune) stride=7
&circle label="the circle, as a table: {notes}" fifths()     # the same twelve in one line; fifths(1) would start on G
&tune over=&twelve step=4n 0 4 7 12 7 4 0@2       # chromatic numbers: a major arpeggio

&pluck s=tri loop=C4 env=&(map=adsr .01 .4 .3 .3)
&mix map=sample [&tune * &pluck]
\`\`\`
`,figures:`---
title: An arpeggio over the chords
tags: [tutorial, harmony, diatonic]
tier: 3
description: Four chords in A minor, each played one note at a time, up two octaves, and a second line that rests where the chords do.
trim: 2.18
---

A chord needn't be struck.
Played one note at a time it is an **arpeggio**, from the Italian for *harp*, and a steady one makes harmony and rhythm out of a single line.
Here two lines play the chords of [the last piece](chords.md) that way, and neither writes down a note of them.

\`\`\`cells
&upNote label="up(2): two octaves of the chord in force, low to high, a note each sixteenth. A new chord starts it again from its lowest note, whatever size the chord is: the seventh's figure is longer than the triads'." about=&arp
&gapsNote label="gaps: where the chords rest, this line rests too. Without it, the chord before a rest stays in force and the line plays on over it." about=&pulse
&bar from bar &tempo
&tempo step=free(andante)
&key label="{mode} on {tonic}" from diatonic(mode=minor) &tonic     # A minor: the library's key, on the tonic
&tonic A

\`\`\`

The clock and the key are the last piece's, A minor on a tonic of its own.

\`\`\`cells
&chords over=&key step=2n [0,2,4] ~ [3,5,7] ~ [4,6#,8,10] [4,6#,8,10] [0,2,4] ~   # i – iv – V7 – i, each struck for half a bar
\`\`\`

Each chord is struck for half a bar and followed by a rest of half a bar, but for the dominant, which is struck twice.
It has a fourth note this time, \`10\`, D: E G♯ B D, the **dominant seventh**, which pulls home harder still.

Nothing plays \`&chords\`.
It is a table, as a key is, with one difference: every step of it is a chord, so a line that reads through it reads [the chord in force](../docs/language/tables.md#the-chord-in-force), whichever is sounding at that moment.
Over A C E, \`0 1 2\` are A, C and E, and \`3\` is A an octave up; once the next chord comes, the same numbers are D F A and D.

## Up, two octaves

\`\`\`cells
&arp over=&chords step=16n up(2)                                   # up two octaves, played on through the rests
\`\`\`

\`up(2)\` is a **figure**: it writes the numbers for you, the notes of the chord from low to high, over two octaves ([Figures over a chord](../docs/language/tables.md#figures-over-a-chord)).
A triad has six notes in two octaves, so in the sixteen sixteenths of a bar the line climbs twice, sets out a third time and is cut short by the next chord, which starts it again from its lowest note.
The seventh has eight, exactly the half bar it is struck for.
A run of six over beats of four: each beat lands on a different note of the run from the beat before, and that is where the ripple comes from.

A chord stays in force through the rest after it, so \`&arp\` never stops.

## There and back, with gaps

\`\`\`cells
&pulse over=&chords gaps step=8n figure(updown, 1)                 # there and back, silent where the chords rest

\`\`\`

\`figure(updown, 1)\` is a figure with its name as an argument: up one octave and down again, the end notes played once.
Over a triad that is four notes, A C E C, half a bar of eighths.
(The seventh would take six, there and back; the chord is struck again after four, so you hear only the climb.)

\`gaps\` has the line rest where the chords do.
So \`&pulse\` says when the chords are struck, and \`&arp\` what they are.

\`\`\`cells
&keys s=tri loop=C4 env=&(map=adsr .005 .2 .3 .2)
&low s=sine loop=C3 env=&(map=adsr .01 .3 .5 .2)
&out map=sample [&arp * &keys * .12, &pulse * &low * .3]
\`\`\`

Try \`down(2)\`, \`updown(2)\`, or \`pick(2)\`, which draws a note of the chord by chance at each step (the same ones each time you play the piece).
Take \`gaps\` away from \`&pulse\`, or give it to \`&arp\`.
Try a figure of your own, \`0 2 1 2\`: the Alberti bass, a pattern nearly as old as the piano, and it fits every chord here as it stands.
Then change a chord in \`&chords\`, and both lines follow.

That is tier 3: a key, motifs, chords, and lines that follow them.
Next, tier 4 is about time, the bar and the groove: [Meter and rhythm](rhythm.md).
How cells reads a harmony is on [Tables](../docs/language/tables.md#the-chord-in-force) in full.
`,five:`---
title: "Five: an original tune in 5/4"
tags: [genre:jazz, modal, rhythm]
description: An original tune in 5/4, felt as 3 + 2, after the groove of Take Five.
trim: 0.747
---

\`\`\`cells
&pluck, &snap from envelopes
# Five: an original tune in 5/4, the bar felt as 3 + 2 — after the groove of Take Five.
# It builds on the blues: the same swing meter, the minor pentatonic (here on Eb).
&bar swing=&swing from bar(meter="5/4") &tempo # five beats
&tempo step=free(172bpm, 120..220)
&swing swing=8n:free(2/3, 1/2..3/4)                # swung eighths, as in the blues: the share free
&penta scan(3 2 2 3 2)                             # Eb Gb Ab Bb Db (the voices sit on Eb)
&harmony step=4n 0!3 -5!2                          # 3 + 2: the minor chord for three beats, the minor fifth for two

&call 4 3 2@2 0 ~ 1 2 ~@2                          # one bar of swung eighths
&tune over=&penta step=8n &call &call^1 &call 4 ~ 3 2 0@6 # the call, answered a step up the scale

&walk step=4n 0 3 7 -5 -2                          # a bass that walks the 3 + 2
&comp step=8n [0,3,7]@3!2 [0,3,10]@3 [0,3,10]
&ride step=8n &cym:0:.9 ~ &cym:0:.6 &cym:0:.5 [&cym:0:.9,&click:0:.7] ~ &cym:0:.6 &cym:0:.5 [&cym:0:.8,&click:0:.5] &cym:0:.4 # the ride, and a click on 3 and 5: the seams of 3 + 2

&horn s=saw loop=Eb4 lpf=1400 room=.3 env=&(map=adsr .02 .15 .6 .15)
&piano s=tri loop=Eb4 env=&(map=adsr .005 .35 .15 .2)
&bass s=tri loop=Eb2 env=&pluck
&cym seed=0 gain=.22 s=white hpf=8000 env=&snap
&click seed=1 gain=.3 oneshot=1 s=white hpf=3000 env=&(map=adsr 0 .03 0 .02)

&mix map=sample [&tune * &horn * .45,
                                  &walk * &bass * .8,
                                  (&comp + &harmony) * &piano * .3,
                                  &ride]
\`\`\`
`,fiveto12:`---
title: 5 to 12
tags: [genre:experimental, artist:Stockhausen, modal, sound, stereo, physics, tape]
description: "A day of music, anchored to the clock: it begins at 11:55 and plays where the day stands."
trim: 1.02
---

\`\`\`cells
&blocksNote label="Twelve blocks of two hours, a mode each — down from Ionian to the Locrian nadir, up again to the Lydian zenith." about=&cycle
&keysNote label="Twelve keys of ten minutes, by fifths going down, by fourths coming up (a new dawn: strange, full of hope)." about=&cycle
&barNote label="Every bar sounds all seven notes, on its mode's 12/8 bell." about=(&cycle &glass)
&dimensionsNote label="Five dimensions in counterpoint — melody, rhythm, harmony, dynamics, space." about=&cycle
# 5 to 12 — the law, taken from its day (from five_to_twelve &day), computes every note of the day: 84 steps a minute, 70 bars of 12/8 to a
# key, each key's row derived from it. Phrase by phrase, the five operations — translation,
# rotation, inversion, retrograde, multiplication (the Apple: ×5 mod 7) — each move their own
# dimension; the second half of every key mirrors the first. &day is the day it reads (over=&day): a
# meter of 24 hours, turning once a day (loop=1d), standing at 11:55 when play starts from the top
# (anchor=11.55: else where the clock stands; Reset: back to 11:55). Drawn as the sun (show=sun):
# stopped, turn it to choose the moment.
&day scan(1!24) loop=1d anchor=11.55 show=sun label="the sun: noon above, midnight below — east, west"
&cycle label="the law: a day" from five_to_twelve &day
&glass s=tri loop=C4 lpf=3200 env=&(map=adsr .004 .9 .25 1.2) label="the voice"
&present [&cycle * &glass * .3]

# memories and messages: a tape of the last two minutes — a head a minute back (seven bars,
# exactly), a head twelve bars back, wandering
&reel step=84bpm 0
&send [&present * .3]
&memory step=&reel write=&send length=120 erase=.3 tone=2200 drive=.3 hiss=.003 label="the tape: memories and messages"
&recall read=&memory at=60 label="a memory: a minute ago"
&message read=&memory at=102.857 wander=.04 wanderhz=.07 label="a message: twelve bars ago"

# reflection and inspiration: strings on every semitone, on one board — the music rings them
# (whatever the key), a hand plays them
&strings body=wire loop=C2 ring=5 hard=.4 board=none excite=&send label="the strings: reflection (tap them: inspiration)"
&light scope=spectrum label="the tonal spectrum: the mode, the key, the harmony" &glass

&out map=sample [&present, &recall * .35, &strings * .3] [&present, &message * .35, &strings * .3]
\`\`\`
`,fm:`---
title: "FM: one voice bends another"
tags: [tutorial, sound, FM]
tier: 7
description: A bell and an electric piano, each a sine whose frequency another sine swings.
trim: 3.18
---

\`\`\`cells
&fmNote label="fm=&bm: &bm swings the bell's frequency. ratio= is the modulator's frequency against the carrier's (3.5: a bell, not a harmonic); index= how far it swings, 0 a plain sine." about=(&bell &bm)
&moveNote label="index= can move: on the piano it falls on every note, bright when struck and a sine as it rings." about=&epiano
&bar from bar &tempo
&tempo step=free(andante)
&key scale(major)

&tune over=&key step=4n 7 4 5 2 4 0 2@2 7 9 8 7 4@4
&chords over=&key step=1m [0,2,4] [3,5,7] [1,3,5] [0,2,4]

&bm s=sine ratio=3.5
&bell s=sine loop=C5 fm=&bm index=3 env=&(map=adsr .001 1.6 0 1.2)
&em s=sine ratio=1
&epiano s=sine loop=C4 fm=&em index=.2..3 * &(map=adsr .001 .4 .1 .3) env=&(map=adsr .002 1 .3 .5)
&out map=sample [&tune * &bell * .15, &chords * &epiano * .1]
\`\`\`
`,focus:`---
title: Cell in Focus
tags: [genre:electronic, genre:ambient, artist:Aphex Twin, diatonic, stereo]
description: "Slow, serene and looping: four soft chords with bells drifting above; nothing hurries."
trim: 1.34
---

\`\`\`cells
&chordsNote label="Four soft chords breathe through a filter." about=(&chords &pad &breath)
&bellsNote label="A bell arpeggio drifts above them, thinning by chance." about=(&arp &bell)
&rootsNote label="A low root under each." about=(&roots &low)
# Cell in Focus — in the spirit of a slow, glowing Aphex Twin loop: an original. D major,
# four chords of four bars: Dmaj7, Bm9, Gmaj7, A6. The arpeggio reads each chord's
# tones an octave up; a few notes rest by chance, differently every time round.
&bar from bar &tempo
&tempo step=free(62bpm, 48..80)
&major scan(2 2 1 2 2 2 1) label="{mode} on {tonic}"
&chords over=&major step=1m/4 label="Dmaj7 · Bm9 · Gmaj7 · A6" [0,2,4,6] [-2,0,2,4,8] [-4,-2,0,2] [-3,-1,1,2]
&roots over=&major step=1m/4 -7 -9 -11 -10
&a1 seed=3354976822747905 7 9? 11 13?.4
&a2 seed=8902845909757633 5 7? 9 11?.4
&a3 seed=2704494309091379 3 5? 7 9?.4
&a4 seed=1113305061577325 4 6? 8 9?.4
&arp seed=3183938156543531 over=&major step=8n label="the bells" &a1!8 &a2!8 &a3!8 &a4!8
&breath ramp loop=cycle(&bar)/6 .15 .8 .35 .15

&pad s=saw loop=D3 lpf=300..1800 * &breath room=.6 env=&(map=adsr 2.5 1 .8 4) pitch=&(ramp loop=.11 0 .06 0 -.06 0)
&bell pan=.31 s=sine loop=D4 room=.7 delaytime=&bar*4/3 delay=.35 delayfeedback=.45 env=&(map=adsr .004 1.4 0 2.2)
&low s=tri loop=D3 lpf=500 env=&(map=adsr 1.5 1 .9 3)

&out map=sample [&chords * &pad * .08, &arp * &bell * .16, &roots * &low * .3]
\`\`\`
`,forks:`---
title: Two Tuning Forks
tags: [genre:experimental, sound, stereo, physics]
description: Two tuning forks on one table, one struck now and then, the other set singing by the table.
trim: 0.159
---

\`\`\`cells
&tableNote label="The second fork, tuned the same, is never struck — but the table carries the vibration, and it begins to sing." about=&forkB
&detuneNote label="Detune it with its slider and they beat." about=&forkB
&touchNote label="Tap a fork to strike it (where you tap is how it rings), hold to damp it, drag across it to bow." about=(&forkA &forkB)
# Two Tuning Forks — resonators (body=): persistent objects with their modes (a fork: its tone, and
# a clang 6.27× higher that dies at once). Notes strike them; a note's value is where (0 … 7).
# couple= sets one ringing from the other, both ways, through the table (coupling= how much).
&bar from bar &tempo
&tempo step=60bpm
&hits step=1m/2 label="a strike, every eight seconds" 4
&forkA pan=.35 body=fork loop=A4 ring=10 hard=.35 board=none couple=&forkB coupling=.1 label="fork A: struck" 0
&forkB pan=.65 body=fork loop=free(440hz, 434..446) ring=10 hard=.35 board=none label="fork B: only the table rings it" 0

&out map=sample [&hits * &forkA * .5, &forkB * .5]
\`\`\`
`,funk:`---
title: "Funk: the sixteenths lean"
tags: [rhythm, modal]
description: "A funk vamp in E dorian, its sixteenths leaning a little and its eighths straight: swing a level finer than jazz's, from the library's band."
trim: 1.09
---

Jazz swings the eighths, hard, near two thirds ([Swing: the long and the short](swing.md)); funk swings the sixteenths, lightly, and keeps its eighths straight.
It is the same lean, written at a finer level: \`swing=16n:.58\` moves the second sixteenth of each eighth a little late, and leaves every eighth where it is.
The share is a slider, from straight (1/2) to a triplet's (2/3).
In the Groove MIDI Dataset's drummers (#19, [the measurements](../docs/notes/groove-measure.md)), the funk performances that swing their sixteenths do so at .56 to .63, a median of .60, and the New Orleans ones at .56 to .59; most funk is played straight.

\`\`\`cells
* from style=&funk
&swingNote label="swing=16n: the sixteenths lean, the second of each pair this share of the way through its eighth (1/2 straight). The eighths stay straight: the level is the difference from jazz's swing=8n:2/3." about=&swing
&bar swing=&swing from bar &tempo
&tempo step=free(100bpm, 80..120)
&swing swing=16n:free(.58, 1/2..2/3)
\`\`\`

## The band

The drums are the library's, Jambot's Funk bar (\`funk_drums\`), and so is the bass (\`funk_bass\`), over a vamp from the library: four bars of E minor, four of A major, the dorian's IV (\`vamp_to_the_fourth\`).
Each taps the meter by the sixteenth, so each leans as the meter does.

\`\`\`cells
&kick, &backbeat, &fill, &ghost, &hat, &euclid, &euclidLevel, &groove from funk_drums
&key from diatonic(mode=dorian) E
&harm from vamp_to_the_fourth &key
&bassline from funk_bass &harm
&hatNote label="The hats on the e and the a of each beat (the second sixteenth of an eighth) come a little late; those on the beats and the ands are straight." about=&hat
\`\`\`

## The guitar

A chord scratched on the sixteenths, its third and its fifth: most of its strokes are on the e and the a, so they lean; the stab on the and of four is an eighth, and keeps its place.

\`\`\`cells
&chank over=&harm step=16n ~ [1,2] ~ [1,2] [1,2] ~ [1,2] ~ ~ [1,2] ~ [1,2] ~ ~ [1,2] ~
&chankNote label="Swing the eighths instead (&swing swing=8n:2/3) and this is a shuffle: the sixteenths then fall even within each long and short eighth, and the funk is gone." about=&chank
&bassV from upright_bass
&guitar s=square loop=C4 lpf=2200 env=&(map=adsr .002 .06 0 .03)
&out map=sample [&groove, &bassline * &bassV * .6, &chank * &guitar * .25]
\`\`\`
`,gate:`---
title: "A gate: a product with a name"
tags: [tutorial, diatonic]
tier: 9
description: "Where notes become sound, named: a gate plays its voices with each note of what it plays."
trim: 0.888
---

\`\`\`cells
&gateNote label="&leadOut is a gate: it plays each note of &tune on the voices in its braid, both of them ([&lead, &bell], a chord), as loud as level= says: &accent per note times .4. It is read as [&tune * &accent * &lead * .4, …]. licence= and accents= say how far its performer plays from what is written, each a share of the feel's: 0 exactly as written, 1 as the feel's. A host's performer reads them; this card plays the notes as written." about=&leadOut
&drumNote label="&drumOut plays a kit: each number of &beat picks the drum, 0 the kick, 1 the snare, 2 the hat, as &beat over=&kit would." about=&drumOut
&roleNote label="&drums is a role: it names the gates that play it, here &drumOut. A reader that knows the role (the feel's drums) plays its gates so; a gate no role names, &leadOut, plays as written. It is no sound: the card sends the gates." about=&drums
&productNote label="The bass is the same thing unnamed: a product in the sound card. &bassLine names its notes with their levels, [&roots * .5], and the card multiplies it by the voice." about=(&bass &bassLine)
&bar from bar &tempo
&strike, &snap, &click from envelopes
&tempo step=free(96bpm, 60..140)
&key scale(major)

&tune over=&key step=8n 0 2 4 2 5 4 2@2 4 5 7 5 4 2 0@2
&accent map=amp step=8n 1 .5 .8 .5
&roots over=&key step=2n 0 3 4 0

&lead s=tri loop=C5 env=&(map=adsr .01 .2 .4 .2)
&bell s=sine loop=C6 env=&(map=adsr 0 .6 0 .3)
&bass s=square loop=C2 lpf=500 env=&strike
&bd note=36 s=sine loop=A1 env=&(map=adsr 0 .3 0 .1)
&sd seed=0 note=38 s=white env=&snap
&hh seed=1 note=42 s=white hpf=7000 env=&click
&kit &bd &sd &hh
&beat step=8n 0 2 1 2

&leadOut play=&tune level=&accent*.4 licence=.5 accents=free(0, 0..1) [&lead, &bell]
&drumOut play=&beat level=.5 &kit
&drums map=role &drumOut
&bassLine [&roots * .5]
&out map=sample [&leadOut, &drumOut, &bassLine * &bass]
\`\`\`
`,ghosts:`---
title: Ghost-Cells
tags: [genre:experimental, genre:electronic, genre:ambient, genre:industrial, artist:Nine Inch Nails, modal, stereo]
description: Dark and looping, in the manner of an instrumental Nine Inch Nails record.
trim: 0.427
---

\`\`\`cells
&pianoNote label="A prepared-piano phrase of seven eighths over a bar of eight, drifting a step each time round." about=(&phrase &piano)
&droneNote label="A distorted drone." about=(&drone &low)
&noiseNote label="Crushed noise drifting on prime periods." about=(&hiss &noise &grit &haze)
&percNote label="Heavy, sparse percussion and glitches, by chance." about=(&kick &metal &glitch)
# Ghost-Cells — D minor. The piano phrase is seven eighths long and the bar eight: it comes
# back a step later every bar, and lines up again only after seven bars.
&bar from bar &tempo
&click from envelopes
&tempo step=free(76bpm, 60..96)
&minor scan(2 1 2 2 1 2 2) label="{mode} on {tonic}"
&phrase over=&minor step=8n label="the piano: seven against eight" 0 4 3 ~ 7 5 ~
&answer over=&minor step=1m/2 label="its shadow, low" -7@2 -5 -4 -7@2 -9 -10
&drone step=1m/4 [0,7]
&grit ramp loop=.0435 .15 .7 .3 .15                       # 23 s
&haze ramp loop=.0345 .1 .5 .9 .1                         # 29 s
&hiss step=1m/4 0
&kick seed=5157375652339238 step=8n 0 ~ ~ 0? ~ ~ 0?.7 ~
&metal seed=8501275419899268 step=16n ~!2 0?.75 ~!4 0?.6 ~!3 0?.8 ~ 0?.7 ~!2
&glitch seed=3984869331103389 step=32n [0|7|12]?.94

&piano pan=.36 s=tri loop=D4 lpf=3000 room=.45 delaytime=&bar*4/3 delay=.2 delayfeedback=.35 env=&(map=adsr .002 1.6 0 1.8) pitch=&(ramp loop=.19 0 .05 0 -.05 0)
&cello pan=.62 s=saw loop=D3 lpf=700 room=.5 env=&(map=adsr .6 1 .8 2)
&low s=saw loop=D1 distort=.8 lpf=120..600 * &grit lpq=3 env=&(map=adsr 4 2 .9 6)
&noise seed=0 s=brown crush=5 lpf=200..2400 * &haze hpf=80 room=.4 env=&(map=adsr 6 2 .8 8)
&bd s=sine loop=D1 pitch=0..20 * &(map=adsr 0 .08 0 0) distort=.9 env=&(map=adsr 0 .5 0 .1)
&tick pan=.7 s=square loop=D6 hpf=4000 crush=4 env=&click
&blip pan=.64 s=sine loop=D6 crush=3 env=&(map=adsr 0 .05 0 .03)

&out map=sample [&phrase * &piano * .22, &answer * &cello * .16, &drone * &low * .18, &hiss * &noise * .25, &kick * &bd * .55, &metal * &tick * .1, &glitch * &blip * .07]
\`\`\`
`,grids:`---
title: "Tuning: three grids"
tags: [tutorial, tuning, microtonal]
tier: 6
description: "One tune on three grids in turn: nineteen equal steps to the octave, a pure fifth cut in seven, and pure ratios."
trim: 2.52
---

\`\`\`cells
&edoNote label="map=edo(19): nineteen equal steps to the octave. map=ed(7, 3/2): seven equal steps to a pure fifth instead." about=(&edo19 &fifths)
&ratiosNote label="map=ratios: the tones as ratios, one period's worth, the last the period: 1 9/8 5/4 … 2." about=&just
&bar from bar &tempo
&tempo step=free(andante)
&edo19 map=edo(19)
&fifths map=ed(7, 3/2)
&just map=ratios 1 9/8 5/4 4/3 3/2 5/3 15/8 2

&a over=&edo19 step=&edoBar*2 0 3 6 8 11 8 6 3 0@4 ~@4
&b over=&fifths step=&fifthsBar*2 0 1 2 3 4 3 2 1 0@4 ~@4
&c over=&just step=&justBar*2 0 2 4 5 4 2 1 0 0@4 ~@4

&pluck s=tri loop=C4 env=&(map=adsr .01 .4 .3 .3)
&grids step=4n &edoBar &fifthsBar &justBar
&turns over=&grids step=2n 0 1 2                      # a grid every two bars, in turn
&out map=sample [&a * &pluck * .3,
                          &b * &pluck * .3,
                          &c * &pluck * .3]
\`\`\`
`,harmonograph:`---
title: Harmonograph
tags: [tutorial, genre:experimental, sound, stereo, physics]
tier: 7
description: "Two tuning forks, struck together, each draw one axis of an oscilloscope: a Lissajous curve."
trim: 0.316
---

\`\`\`cells
&forksNote label="A tonic and its fifth (0 and 7), struck together; the tonic sounds left, the fifth right." about=(&tonic &fifth)
&scopesNote label="A spectrum folds pitches into twelve classes (fold=12), each fork its own (channels=split); a waterfall shows bands (bins=24) as they ring away." about=(&classes &bands)
&figureNote label="Each fork drives one axis of an oscilloscope, x and y, and the figure they draw is a Lissajous curve — 3 : 2, slowly turning (the fifth is tempered), shrinking as they ring away." about=&screen
# Harmonograph — two resonators (forks), struck together every six seconds. &screen is an
# oscilloscope (scope=xy): its first channel across, its second up. A fifth draws a 3 : 2 figure.
&bar from bar &tempo
&tempo step=60bpm
&strike step=pulse/6 label="struck together" 0
&tonic body=fork loop=A3 ring=7 hard=.3 board=none label="the tonic" 0
&fifth body=fork loop=A3 ring=7 hard=.3 board=none label="its fifth" 7
&screen scope=xy label="x: the tonic · y: its fifth" &tonic &fifth
&classes scope=spectrum fold=12 channels=split label="their pitch classes, a ring each" &tonic &fifth
&bands scope=waterfall bins=24 label="their sound, in 24 bands, over time" &tonic &fifth

&out map=sample [&strike * &tonic * .5] [&strike * &fifth * .5]
\`\`\`
`,helix:`---
title: "Helix: each lap a step higher"
tags: [tutorial, motifs]
tier: 6
description: "A sequence that climbs a degree a bar and comes back after four, over a bass that counts the bars, and a saw: helix= on a line, a digit and a wave."
trim: 1.48
---

A line comes round to where it began. **\`helix=span\`** moves each lap span higher than the one before: the same figure a degree up, then two, as a sequence climbs. Written with a restart on its clock, \`step=8n%4m\`, it climbs for four bars and starts again at the bottom. A negative span descends.
A held line on a helix counts: \`&count hold helix=1 step=1m%4 0\` is 0, 1, 2, 3 a bar at a time, then 0 again, and here it lifts a bass a semitone a bar. With no restart it counts for as long as the piece plays, as the digit **\`&bar.bar\`** does, the bar the piece is on, from 0.
A wave ramped on a helix of 12, \`ramp helix=12\` over the twelve of its grid, rises through the whole cycle and falls at once: a saw.

\`\`\`cells
&seqNote label="helix=1 on a figure a bar long: each bar a degree higher, four bars, then back to the bottom (%4m)." about=&seq
&bassNote label="&count is a held 0 on a helix of 1, restarted every four bars: 0 1 2 3, added to the bass, a semitone a bar and back." about=&count
&bar from bar &tempo
&tempo step=free(moderato)
&key from diatonic &tonic
&tonic D

&seq over=&key helix=1 step=8n%4m 0 2 4 2 4 6 4 2
&count hold helix=1 step=1m%4 0
&root over=&key step=2n -7 -3

&saw loop=C3 ramp helix=12 lpf=1800 env=&(map=adsr .01 .2 .5 .2)
&bass s=tri loop=C3 env=&(map=adsr .01 .4 .6 .3)
&out map=sample [&seq * &saw * .3, (&root + &count) * &bass * .4]
\`\`\`
`,hypercell:`---
title: Hypercell
tags: [genre:electronic, genre:dance, artist:Scooter, diatonic, arrangement]
description: "90s happy hardcore and eurodance, an original: three minutes of euphoric drops, then it ends."
trim: 0.749
---

\`\`\`cells
&fourFloorNote label="Four-on-the-floor at 160." about=&beat
&offbeatBassNote label="Offbeat octave bass." about=(&off &bass)
&stabsNote label="Rave stabs." about=(&stabs &stab)
&hookNote label="A euphoric hook on two detuned saws." about=(&hook &hookV)
&dropsNote label="Risers and snare rolls into every drop." about=(&roll &riser)
&songNote label="Fifteen sections of eight bars: three minutes, then it ends." about=&song
# Hypercell — Am F C G, a bar each; everything in semitones from C. The hook is our own.
&bar from bar &tempo
&tempo step=free(160bpm, 140..180)
&prog step=1m tags="bass" 9 5 0 7                                        # A F C G: the bass moves with it
&off tags="bass" step=&bassBar*2 ~ 0 ~ 0 ~ 0 ~ 0                             # the eurodance bass: on the offbeats
&sAm tags="synths" ~ [9,12,16]
&sF tags="synths" ~ [5,9,12]
&sC tags="synths" ~ [0,4,7]
&sG tags="synths" ~ [7,11,14]
&stabs tags="synths" step=&stabBar*2 label="rave stabs" &sAm!4 &sF!4 &sC!4 &sG!4
&hook tags="synths" step=&hookBar*2 label="the hook" 16!2 19 16 14 12 14@2 12!2 16 12 11 9 11@2 12!2 16 19 21 19 16@2 14 12 11 12 14@4
&held tags="synths" step=&padBar/4 [9,12,16] [5,9,12] [0,4,7] [7,11,14]
&beat tags="drums" step=&beatBar*2 &bd &hh [&bd,&cp] &hh &bd &hh [&bd,&cp] &hh   # the kick, the clap on two and four, the hats between
&roll tags="drums" step=&rollBar &sn!8 &sn*2!4 &sn*4!6 &sn*8!13 ~
&lift tags="rise" step=&riseBar/32 0
&up tags="rise" ramp loop=cycle(&bar)/8 0 .2 .45 1 0

&bd tags="drums", &hh tags="drums", &cp tags="drums", &sn tags="drums" from hypercell_kit
&bass tags="bass" loop=C2 from synthbass
&stab tags="synths" loop=C4 from hypercell_stab
&hookEcho tags="synths" step=pulse*8/3 0
&hookV tags="synths" loop=C5 from hypercell_hook(time=&hookEcho)
&padv tags="synths" loop=C4 from synthpad
&riser tags="rise" from synthfx(rise=&up)

# the three mixes the spectrum (&eq) reads; the other parts go straight into the card
&bassPart [(&off + &prog) * &bass * .35]
&hookPart [&hook * &hookV * .26]
&padPart [&held * &padv * .08]
&sections step=4n &bassBar &stabBar &hookBar &padBar &beatBar &rollBar &riseBar
&song over=&sections step=1m/8 laps=1 label="intro · groove · build · drop · drop · break · build · drop · drop · bass · break · build · drop · drop · out" [
      4] [0,4] [0,4,5,6] [0,1,2,4]!2 [2,3] [3,5,6] [0,1,2,4]!2 [0,4] 3 [3,5,6] [0,1,2,4]!2 4

&out map=sample [&beat, &bassPart, &stabs * &stab * .1, &hookPart,
                         &lift * &riser * .12, &padPart, &roll]
&eq scope=spectrum bins=20 label="the whole track, in 20 bands" &beat &bassPart &hookPart &padPart
\`\`\`
`,idm:`---
title: "IDM: drill, after Aphex Twin"
tags: [genre:electronic, artist:Aphex Twin, chromatic, rhythm]
description: A breakbeat backwards every other bar, with ratchets and hats.
trim: 0.622
---

\`\`\`cells
&hatsNote label="The hats run seven against four." about=&hats
&harmonyNote label="One harmony and one breath for pad, acid and lead." about=(&lydian &breath)
# Intelligent dance music, in the manner of Aphex Twin — an original. A breakbeat
# of voices, every other bar its retrograde ([::-1]); ratchets (&hh*3: a
# sixteenth split in three); hats seven against four. One harmony for all: the
# Lydian scale, I for two bars and II for two (^1: a degree up), in pad, acid and lead;
# one breath: a slow filter sweep moves the pad and the lead together.
&bar from bar &tempo
&tap, &click, &strike from envelopes
&tempo step=free(160bpm, 110..200)
&lydian scan(2 2 2 1 2 2 1) label="the harmony: {mode} on {tonic}"     # C, then D: two bars each

&pat &bd ~ &hh &hh*2 &sd ~ &bd &hh ~ &bd &sd &hh*3 ~ &bd &sd*4!2   # a bar of sixteenths
&break step=16n &pat &pat[::-1]                            # … then the same bar backwards
&hats step=pulse*7/4 &tick:0:.6 &tick:0:.3 &tick:0:.4 &tick:0:.3 &tick:0:.5 &tick:0:.3 &tick:0:.4  # seven to the bar
&pad part=pad over=&lydian step=1m/2 [0,2,4,6] [1,3,5,7]   # the chord, I then II
&lead 7 ~ 9 11 ~ 13 ~ 11 ~ ~ 9 ~                            # the lead: the chord's own tones, in triplets
&bleeps over=&lydian step=8t &lead!2 &lead^1!2
&riff 0 0 7 0 ~ 0 14 ~ 0 3 0 ~ 7 0 ~ 10
&acid over=&lydian step=16n &riff!2 &riff^1!2
&accent map=amp step=16n 1 .5 .8 .5 0 .5 1 0 .6 .5 .9 0 .7 .5 0 1      # louder, and brighter

&breath ramp loop=cycle(&bar)/2 .15 1 .15                       # one breath, for pad and lead

&bd note=36 oneshot=1 s=sine loop=A1 pitch=0..36 * &(map=adsr 0 .03 0 0) env=&(map=adsr 0 .2 0 .05)
&sd seed=0 note=38 s=white hpf=900 env=&tap
&hh seed=1 note=42 s=white hpf=9000 env=&click
&tick seed=2 gain=.2 s=white hpf=11000 env=&(map=adsr 0 .015 0 .01)
&bleep s=tri loop=C5 lpf=800..5000 * &breath delaytime=&bar*4/3 delay=.3 delayfeedback=.4 room=.25 env=&(map=adsr .003 .12 .3 .1)
&saw303 s=saw loop=C2 lpf=150..2600 * &(map=adsr .002 .16 .12 .06) * &accent lpq=12 env=&strike
&pad1 s=saw loop=C4 lpf=500..2200 * &breath env=&(map=adsr 1.2 .5 .7 2) pitch=&(ramp loop=.3 0 .15 0 -.15 0)

&mix map=sample [&break * .7, &hats, &bleeps * &bleep * .3,
                                  &acid * &accent * &saw303 * .4, &pad * &pad1 * .14]
\`\`\`
`,"in-c":`---
title: In C, a sketch
tags: [genre:minimal, genre:experimental, arrangement, motifs, rhythm]
description: "After Terry Riley's In C: four of its fifty-three cells, each player repeating a cell until moving on, and a player who sits out comes back where they left off."
trim: 1.52
---

\`\`\`cells
&resumeNote label="restart=resume: a player switched off is not rewound. Take restart=resume off &song (the default, restart) to hear each come back at the top of their score." about=&song
&bar from bar &tempo
&click from envelopes
&tempo step=free(104bpm, 60..140)
&key scale(major)

# the cells (after the score's first four, simplified), in eighths
&c1 0 2 0 2 0 2
&c2 0 2 3 2
&c3 ~ 2 3 2
&c4 ~ 2 3 4

# a player's score: each cell repeated, then on to the next. Each player is a section of &sections and moves at their own pace
&alice over=&key step=&aliceBar*2 &c1!8 &c2!6 &c3!4 &c4!4
&bob over=&key step=&bobBar*2 &c1!6 &c2!6 &c3!6 &c4!2
&carol over=&key step=&carolBar*2 &c2!6 &c3!8 &c4!6

&sections step=4n &aliceBar &bobBar &carolBar
# who plays, a bar a step: Alice from the start, Bob in and out, Carol late, then everyone
&song over=&sections restart=resume step=1m laps=1 0 [0,1]!2 0 [0,2] [0,1,2] [0,1,2] [1,2] [0,1,2] [0,1,2] [0,2] [0,1,2]

&pulse s=sine loop=C6 env=&click
&marimba s=tri loop=C4 env=&(map=adsr .005 .25 0 .15)
&vibes s=sine loop=C5 env=&(map=adsr .005 .5 .1 .3)
&bell s=sine loop=C3 env=&(map=adsr .005 .8 0 .4)
&out map=sample [&alice * &marimba * .35, &bob * &vibes * .3, &carol * &bell * .35]
\`\`\`
`,jazz:`---
title: "Swing blues: 12 bars in C"
tags: [genre:jazz, genre:blues, rhythm]
description: "A 12-bar blues with swung eighths: the blues scale and the minor pentatonic as scans."
trim: 0.812
---

\`\`\`cells
* from style=&swingJazz
&pluck, &snap from envelopes
&swingNote label="The swing is a slider." about=&swing
# A 12-bar blues in C, swung. The bar leans its eighths, long, short: the second of each pair
# at a share of its beat that is free (1/2 straight, 2/3 the triplet swing, 3/4 hard). Two scales, both scans:
# the blues scale for the riff, the minor pentatonic for the turnaround.
&bar swing=&swing from bar &tempo
&tempo step=free(132bpm, 80..220)
&swing swing=8n:free(2/3, 1/2..3/4)                    # two eighths a beat: long, short

&blues scan(3 2 1 1 3 2)                               # C Eb F F# G Bb
&penta scan(3 2 2 3 2)                                 # C Eb F G Bb
&changes step=1m 0!4 5!2 0!2 7 5 0 7                   # I I I I · IV IV I I · V IV I V, a bar each

&riff 0 1 2 3 4 ~ 5 4 ~ ~ 2 1 0 ~@3                    # two bars — it stays put over the IV, as a blues riff does
&turn over=&penta 3 ~ 4 3 2 1 0 ~ 2 ~@3 1 0 ~ ~ 0 ~ 1 2 3 ~ 5 ~ 4 3 2 1 0@4
&lick over=&blues step=8n &riff!4 &turn

&walk step=4n 0 4 7 10                                 # root, 3rd, 5th, flat 7th — moved by the changes
&comp step=8n ~@3 [4,10] ~@3 [4,10]                    # shells (3rd and 7th) on the and of 2 and 4
&ride step=8n &cym:0:.9 ~ &cym:0:.6 &cym:0:.5 &cym:0:.9 ~ &cym:0:.6 &cym:0:.5 # ding, ding-a ding, ding-a

&horn s=saw loop=C4 lpf=1600 room=.3 env=&(map=adsr .02 .15 .6 .12)
&bass s=tri loop=C2 env=&pluck
&keys s=sine loop=C4 env=&(map=adsr .005 .3 .2 .2)
&cym seed=0 gain=.25 s=white hpf=8000 env=&snap

&mix map=sample [&lick * &horn * .5,
                                  (&walk + &changes) * &bass * .8,
                                  (&comp + &changes) * &keys * .35,
                                  &ride]
\`\`\`
`,just:`---
title: "Just intonation: pure and tempered"
tags: [genre:experimental, microtonal, tuning, harmony, stereo]
description: "Just intonation: the same four chords twice, pure on the left and tempered on the right."
trim: 0.867
---

The same chords twice: on the left in just intonation (thirds 5/4, fifths 3/2: pure), on the right in equal temperament. Listen to the right one beat. And in ii (D F A) the just fifth, 40/27, is out of tune, the price of purity.

\`\`\`cells
&justPureNote label="Left: just — thirds 5/4, fifths 3/2." about=(&just &pure)
&temperedBeatsNote label="Right: tempered — listen to it beat." about=(&equal &tempered)
&justFifthNote label="In ii (D F A) the just fifth is 40/27: out of tune." about=&chords
&bar from bar &tempo
&tempo step=free(48bpm, 30..90)
&just label="just: {notes}" map=ratios 1 9/8 5/4 4/3 3/2 5/3 15/8 2        # C major, pure: one octave's tones, then the octave
&equal label="tempered: {notes}" scan(2 2 1 2 2 2 1)                            # C major, in equal steps

&chords [0,2,4] [3,5,7] [1,3,5] [4,6,8]               # I IV ii V, as scale degrees
&pure over=&just step=1m &chords
&tempered over=&equal step=1m &chords

&organ s=saw loop=C3 lpf=1800 env=&(map=adsr .3 .3 .9 .8)
&out map=sample [&pure * &organ * .3] [&tempered * &organ * .3]
\`\`\`
`,kalimba:`---
title: Kalimba
tags: [tutorial, genre:world, sound, physics]
tier: 7
description: "The smallest tuned instrument: one resonator, its braid its tines, eight of them on a shared board."
trim: 0.0672
---

\`\`\`cells
&pluckNote label="A tune reads the tines and plucks them: each note a tine, by its place." about=(&tune &kalimba)
&boardNote label="The board carries every one to the others, which answer faintly." about=&kalimba
&padNote label="Tap the pads round it to play along; hold it to stop it ringing." about=&kalimba
# Kalimba — a resonator's braid is its exciters: 0 2 4 7 9 12 14 16, semitones from its fundamental
# (none written: the twelve). body=tine is what each is; they share a board (board=box: a box, an octave down, as without it)
# and each rings the others through it. The tune reads through the kalimba (over=&kalimba): its tines are
# its table, and a note plucks the tine at its place.
&bar from bar &tempo
&tempo step=92bpm
&tune over=&kalimba step=8n label="the tune" 0 2 4 ~ 3 4 5 ~ 4 2 1 ~ 0 ~!3 5 ~ 4 3 2 ~ 1 2 0 ~!3 7 6 5 ~
&kalimba body=tine loop=C4 ring=3 hard=.3 board=box coupling=.06 label="the kalimba: eight tines on one board" 0 2 4 7 9 12 14 16

&out map=sample [&tune * &kalimba * .5]
\`\`\`
`,kinderlied:`---
title: Kinderlieder, in pieces
tags: [genre:folk, diatonic, motifs, arrangement]
description: Twinkle and Hänschen klein, each tune's lines its own parts, each tune's shape a form, over a vamp of two chords, a root bass and the plainest beat.
trim: 0.997
---

Two children's songs, the kind a learner plays first, made of the seed library's pieces.
Each tune is its lines, each a motif of one bar and a part this file gives (decision 082): Twinkle's call \`&twinkle\` and its answer \`&wonder\`; Hänschen klein's call \`&haenschen\`, its open answer \`&hinein\`, its close \`&heim\` and its bridge \`&weinet\`. Another piece takes one by its head, over its own key: \`&twinkle from kinderlied &key\`.
Each tune's shape is a form: Twinkle's is \`ternary\`, A B A, its bridge the answer a step up; Hänschen klein's is \`rounded_binary\`, A A′ B A′.
The band is the library's too: the plainest beat, \`kinderlied_drums\` (the kick on one and three, the snare on two and four, a closed hat on every beat), a vamp of two chords, the tonic for four bars and the fifth for four, and the root bass under it.

\`\`\`cells
* from style=&kinderlied
&bar from bar &tempo
&tempo step=free(100bpm, 80..120)
&key from diatonic(mode=ionian) C
&harm from vamp_to_the_fifth &key
&bassline from root_bass &harm
&drums, &drumsOut from drums_performer &drumlines
&bass, &bassOut from bass_performer(bassV=&bassV) &bassline
&leadOut from lead_performer(leadV=&leadV) &leadline
&kick, &backbeat, &hat from kinderlied_drums
&drumlines [&kick, &backbeat, &hat]
&bandNote label="The band: the Kinderlied beat, a vamp of the tonic and the fifth, the root bass, all from the library." about=(&drumlines &harm &bassline)
\`\`\`

## The tunes, in pieces

Each tune is a part of this file: its signature (\`&twinkle from &key\`), then its line, a bar of eighths over the key. Opened, the piece plays them over its own \`&key\`; taken, a part plays over the key the taking line gives.
The forms put them together: \`ternary\` takes Twinkle's call and names its answer, and makes its bridge of the answer a step up, *up above the world so high*; \`rounded_binary\` takes Hänschen klein's call and names its open answer, its close and its bridge, which it plays twice, the second time a step up, *hat ja nun kein Hänschen mehr*.

\`\`\`cells
&twinkle from &key style=&(map=style sync=.1 harm=.12 bite=.5 mood=.95) facet=motif
&twinkle over=&key step=8n 0 0 4 4 5 5 4@2
&wonder from &key style=&(map=style sync=.1 harm=.12 bite=.4 mood=.95) facet=motif
&wonder over=&key step=8n 3 3 2 2 1 1 0@2
&haenschen from &key style=&(map=style sync=.1 harm=.12 bite=.65 mood=.95) facet=motif
&haenschen over=&key step=8n 4 2 2@2 3 1 1@2
&hinein from &key style=&(map=style sync=.1 harm=.12 bite=.6 mood=.95) facet=motif
&hinein over=&key step=8n 0 1 2 3 4 4 4@2
&heim from &key style=&(map=style sync=.1 harm=.12 bite=.55 mood=.95) facet=motif
&heim over=&key step=8n 0 2 4 4 0@4
&weinet from &key style=&(map=style sync=.1 harm=.12 bite=.7 mood=.95) facet=motif
&weinet over=&key step=8n 1 1 1 1 1 2 3@2
&twinkleSong from ternary(answer=&wonder) &twinkle
&haenschenSong from rounded_binary(answer=&hinein, close=&heim, bridge=&weinet) &haenschen
&leadline step=8n ~@16 &twinkleSong &haenschenSong
&tuneNote label="Twinkle in 6 bars after a 2-bar intro, then Hänschen klein in 8: each tune its motifs, each shape a form." about=(&twinkleSong &haenschenSong)
\`\`\`

## The sound

A music box for the tune, a soft round bass, and the general MIDI kit for the drums.

\`\`\`cells
&bassV s=sine loop=C3 env=&(map=adsr .005 .4 .4 .1)
&leadV s=tri loop=C5 env=&(map=adsr .005 .3 .3 .2)
&out map=sample [&drumsOut * .7, &bassOut * .8, &leadOut * .6]
\`\`\`
`,korobeiniki:`---
title: "8-bit: Korobeiniki, in Tetris form"
tags: [genre:world, genre:electronic, genre:folk, genre:8-bit, tonal, arrangement]
description: "Korobeiniki, in the form of the puzzle game's music: A · A · B · B · A, and round again."
trim: 0.712
---

The Russian folk song a famous puzzle game made its own, as a 1980s console would play it: pulse waves are braids, the bass a stepped triangle, chords are arpeggios too fast to hear apart. In the game's form: the song (A), then a slower middle section (B, our own), then the song again, and round.

\`\`\`cells
* from style=&chiptune
&formNote label="&tetris picks the parts, eight bars a step." about=&tetris
&sectionsNote label="A is the folk song; B, slower, in half notes, is our own." about=(&tune &chorale)
&bar from bar &tempo
&tempo step=free(144bpm, 100..200)

&a tags="lead" 7@2 2 3 5@2 3 2 0@2 0 3 7@2 5 3                 # in A minor (A = 0); two bars
&b tags="lead" 2@3 3 5@2 7@2
&end tags="lead" 3@2 0@2!2 ~@2                                 # … closes both halves
&c tags="lead" ~ 5@2 8 12@2 10 8 7@3 3 7@2 5 3
&d tags="lead" 2@2 2 3 5@2 7@2
&tune tags="lead" step=&leadABar*2 &a &b &end &c &d &end
&changes tags="harmony" hold loop=cycle(&bar)/8 0 0 -5 0 5 0 -5 0             # Am Am E Am Dm Am E Am — a bar each

&octaves tags="bass" 0 12 0 12 0 12 0 12           # the bass jumps octaves, as they did
&bassAOctaves tags="bass" step=&bassABar*2 &octaves
&bassBOctaves tags="bass" step=&bassBBar*2 &octaves
&hold tags="harmony" 0                                # one chord a bar …
&chordsAHold tags="harmony" step=&chordsABar/4 &hold
&chordsBHold tags="harmony" step=&chordsBBar/4 &hold
&hats tags="drums" step=&drumsBar*2 &noise:0:.5 &noise:0:.15 &noise &noise:0:.15 &noise:0:.5 &noise:0:.15 &noise &noise:0:.15

&pulse tags="lead" loop=A4 0 0 0 1 env=&(map=adsr .002 .05 .8 .05)              # a 25% pulse: the lead
&tri tags="bass" loop=A2 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1 0   # a stepped triangle
&square tags="harmony" loop=A3 0 1 pitch=&(loop=20 0 3 7) env=&(map=adsr .002 .1 .7 .1)   # … arpeggiated, 60 notes a second
&noise seed=0 tags="drums" gain=.2 s=white hpf=5000 env=&(map=adsr 0 .05 0 .02)

# B: half notes over Am and Em — our own (the game's middle section is its composer's)
&chorale tags="lead" step=&leadBBar/2 3 2 0 -2 0 2 3 2 0 3 7 5 3 2 0@2
&changesB tags="harmony" hold loop=cycle(&bar)/8 0 -5 0 -5 0 -5 0 0                  # Am Em Am Em Am Em Am Am
&pulse50 tags="lead" loop=A4 0 1 env=&(map=adsr .01 .1 .8 .2)              # a 50% pulse, softer: for B

# the sections &tetris switches: eight bars a step, A A B B A, round again
&sections step=4n &leadABar &leadBBar &bassABar &bassBBar &chordsABar &chordsBBar &drumsBar
&tetris over=&sections step=1m/8 label="A · A · B · B · A" [0,2] [0,2,4,6] [1,3,5] [1,3,5,6] [0,2,4,6]

&out map=sample [&tune * &pulse * .3,
                         &chorale * &pulse50 * .28,
                         (&bassAOctaves + &changes) * &tri * .6,
                         (&bassBOctaves + &changesB) * &tri * .6,
                         (&chordsAHold + &changes) * &square * .12,
                         (&chordsBHold + &changesB) * &square * .12,
                         &hats]
\`\`\`
`,lullaby:`---
title: "Lullaby: Brahms, Wiegenlied"
tags: [genre:classical, artist:Brahms, tonal, diatonic]
description: Brahms' lullaby on a music box, its notes ringing on.
trim: 0.948
---

\`\`\`cells
# Brahms, Wiegenlied (1868). A music box over a slow 3/4. The second phrase is
# the first a step lower (&rock^-1): a sequence, as Brahms wrote it.
&bar scan(28 37 35) step=&tempo
&tempo step=free(56bpm, 40..72)
&key scale(major)                       # C major

&rock 4@3 2 2@2 4@3 2 4@2                    # lul-la-by and good night
&rise 7@2 6@3 5 5@2 4@2 1 2                  # with ro-ses be-dight
&turn 6@2 5 4@2 6 7@4 0 0
&high 7@3 5 3@2 4@3 2 0@2                    # sung twice
&home 3@2 2@2 1@2 0@4 2 2                    # … and the next pickup
&song over=&key step=8n &rock &rise &rock^-1 &turn &high 3@2 4@2 5@2 4@4 0 0 &high &home

&roots over=&key step=1m 0!3 4!4 0 3 0 4 0 3 0 4 0

&ring ramp edge loop=&song 1 .35 .1           # each note rings and fades away: a ramped volume
&box s=sine loop=C5 room=.5 env=&(map=adsr .005 .1 1 .9)
&low s=tri loop=C3 env=&(map=adsr .05 .6 .4 .6)
&mix map=sample [&song * &ring * &box, &roots * &low * 0.5]
&roll scope=waterfall label="a piano roll: the tune above, its roots below" &song &roots
\`\`\`
`,metronome:`---
title: "Metronome: any meter"
tags: [tutorial, genre:electronic, rhythm]
tier: 6
description: A bar and the clicks it plays, in a meter you choose.
trim: 4.04
---

\`\`\`cells
&tap, &click from envelopes
&chooseNote label="Choose the time signature and the grid — a click on every beat, eighth, sixteenth or triplet — the tempo and the swing." about=&bar
&levelsNote label="The bar's own steps carry their levels (the downbeat, the beats, the subdivisions): the clicks read them through a kit." about=(&bar &clicks)
# The bar is a meter: meter(signature, steps a pulse) writes it as levels — 0 the downbeat (*),
# 1 a beat (+), 2 a half (-), 3 a subdivision (.), 4 finer (,). Its bpm counts beats, however fine
# its steps. Read through &clicks (a kit), each level has its own click: a tonal tick, no noise —
# the downbeat the highest and longest, each finer division lower and shorter.
&bar meter(free(2, 0..7, "2/4 3/4 4/4 5/4 6/8 7/8 9/8 12/8"), free(0, 0..3, "1 2 3 4")) step=&tempo swing=8n:free(.5, .5...75) over=&clicks label="**{tempo}** beats a minute"
&tempo step=free(100bpm, 40..208)
&clicks &down &beatc &half &sub &fine
&down s=sine loop=G6 pitch=0..7 * &(map=adsr 0 .008 0 0) env=&tap
&beatc s=sine loop=D6 pitch=0..5 * &(map=adsr 0 .006 0 0) env=&(map=adsr 0 .05 0 .025)
&half s=sine loop=A5 pitch=0..3 * &(map=adsr 0 .005 0 0) env=&click
&sub s=sine loop=E5 env=&click
&fine s=sine loop=B4 env=&(map=adsr 0 .018 0 .01)
&mix map=sample [&bar * free(.8, 0..1)]
\`\`\`
`,"midi-knobs":`---
title: "MIDI knobs: a patch and a filter on a synth"
tags: [tutorial, genre:electronic, MIDI]
tier: 9
description: "The voice tells the synth what to be: the patch to recall before the first note, and how its knobs stand, a filter that opens and closes over two bars, its resonance set once."
trim: 1.62
---

\`\`\`cells
&patchNote label="program= and bank= recall the synth's patch on the voice's channel, once, before its first note: bank 1, program 12 (a synth that counts from 1 shows 13)." about=&lead
&knobNote label="cc74= is the synth's controller 74, often its cutoff: a share from 0 to 1, sent as 0 to 127. Moved by &open, it is sent each sixteenth it moves; cc71=.4, the resonance on many synths, goes once, as 51." about=&open
&bar from bar &tempo
&tempo step=110bpm

&tune over=scale(minor, A) step=8n 0 2 4 7 4 2 0 ~
&open ramp loop=cycle(&bar)/2 .2 .9

&lead s=saw loop=A2 program=12 bank=1 cc74=&open cc71=.4 env=&(map=adsr .01 .2 .6 .2)

&out map=sample [&tune * &lead * .5]
&synth map=midi [&tune * &lead]
\`\`\`

The synth on channel 1 makes the sound: the piece says which patch, and moves its knob. Here the saw stands in for it.
`,"midi-out":`---
title: "MIDI out: a band on a synth"
tags: [tutorial, genre:electronic, MIDI]
tier: 9
description: "The piece names where its notes go: a melody and a bass on a synth's channels 1 and 2, the drums on 10. The bass is on the synth alone: sent, and heard at its entry's gain."
trim: 0.473
---

\`\`\`cells
&cardNote label="map=midi makes a MIDI card: its entries are channels, in order: the theme on the reed goes out on 1, the bass on the sub on 2; ~ would skip one. &sub is on no sound card: it is sent on 2, and heard as the MIDI card hears it, at its entry's gain." about=&synth
&drumNote label="map=midi(10): the whole card on channel 10, the drums by General MIDI note (bd 36, sd 38, hh 42). map=midi(10, 2) would send it to output slot 2, a device chosen in the MIDI page." about=&drums
&bar from bar &tempo
&tempo step=104bpm

&theme over=scale(minor, A) step=4n 0 2 4 2 3 1 0 ~
&bass part=bass over=scale(minor, A) step=2n 0 5 3 4
&groove step=8n &bd ~ &hh ~ &sd ~ &hh &hh

&reed s=square loop=C4 lpf=1800 env=&(map=adsr .01 .2 .5 .3)
&sub loop=C2
&bd, &sd, &hh from gm_kit

&out map=sample [&theme * &reed * .5, &groove * .6]
&synth map=midi [&theme * &reed] [&bass * &sub]
&drums map=midi(10) &groove
\`\`\`
`,mirrors:`---
title: "Mirrors: backwards, upside down, in pieces"
tags: [tutorial, motifs, counterpoint]
tier: 5
description: One motif heard forwards, backwards, higher, upside down, and taken apart, over a bass that goes there and back.
trim: 1.5
---

\`\`\`cells
&sliceNote label="&m[::-1] is the motif backwards (its retrograde); &m[0:4] its first four steps; &m[-1] its last; &m^$7 all of it seven steps of the grid up (on the twelve, a fifth)." about=&tune
&inverseNote label="inverse(&m) mirrors it within the scale, round its first degree: up becomes down. Played against the tune from the start: a mirror for the motif, and degree(…, 4) for its reverse." about=&answer
&mirrorNote label="mirror plays a line there and back: &arch is four half notes written once, heard up and then down, each end twice (-7 -5 -3 0 0 -3 -5 -7), four bars round." about=&arch
&bar from bar &tempo
&swell from envelopes
&tempo step=free(andante)
&key scale(dorian, &tonic) label="{mode} on {tonic}"
&tonic D

&m 0 1 2 4 3 1 2@2
&tune over=&key step=8n &m &m[::-1] &m^$7 &m[0:4]!2 &m[-1]@4
&arch mirror over=&key step=2n -7 -5 -3 0
&answer over=&key step=8n inverse(&m) degree(inverse(&m), 4) inverse(&m) degree(inverse(&m), 4) 0@8

&flute s=tri loop=C4 env=&swell
&cello s=saw loop=C3 lpf=1200 env=&swell
&bass s=tri loop=C3 env=&swell
&out map=sample [&tune * &flute * .35, &answer * &cello * .25, &arch * &bass * .3]
\`\`\`
`,moving:`---
title: "Moving parameters: a filter that opens"
tags: [tutorial, sound]
tier: 6
description: A bass line whose filter opens on every note and swells over four bars, with accents and a fade.
trim: 3.18
---

\`\`\`cells
&strike from envelopes
&rangeNote label="lpf=150..2800 * &fenv * &swell: the cutoff moves in that range, scaled by an envelope on every note and a slow swell." about=&acid
&dbNote label="map=db: a volume in decibels, 0 as it is, −6 about half." about=&fade
&bar from bar &tempo
&tempo step=free(moderato)

&line step=16n 0 0 12 0 ~ 0 10 0 0 3 0 ~ 7 0 12 ~
&accent map=amp step=16n 1 .5 .9 .5 0 .6 1 .5 .8 .5 .7 0 1 .5 .9 0
&swell ramp loop=cycle(&bar) .2 1 .2
&fade map=db step=1m 0 -3 -6 -3

&acid s=saw loop=C2 lpf=150..2800 * &(map=adsr .002 .15 .1 .05) * &swell lpq=10 env=&strike
&out map=sample [&line * &acid * &accent * &fade * .4]
\`\`\`
`,musicbox:`---
title: Music Box
tags: [tutorial, genre:classical, sound, stereo]
tier: 7
description: "A clockwork music box: wound, it spins up from rest, plays its tune, and as the spring runs down it slows and stops."
trim: 2.01
---

\`\`\`cells
&springNote label="As the spring runs down it slows, and slows, and stops. Physics, not a ritardando." about=&bar
&drumNote label="Turn the drum forward with your finger to push the tune on; hold it, and the box stops under your hand." about=&bar
# Music Box — the meter is a body that turns: a motor (its spring) pulls it to 96 bpm, its
# mass resists, friction drags; over 36 s the spring runs down, and it coasts to a stop.
# Everything it drives slows with it — the tune, the bass, the tick of the escapement.
&bar meter("3/4") step=&tempo motor=6 mass=1.2 friction=.4 wind=36
&tempo step=96bpm
&major scan(2 2 1 2 2 2 1) label="{mode} on {tonic}"
&tune over=&major step=8n label="the comb" 4 2 0 2 4 4 4@2 3 2 1 2 3 1 -1 1 3 3 3@2 2 1 0@2
&low over=&major step=4n label="the bass" -14 -12 -10 -14 -12 -10!2 -8 -6 -10 -8 -6
&tick step=4n label="the escapement" 0!3

&m s=sine ratio=7.1
&comb oneshot=1 pan=.36 s=sine loop=C5 fm=&m index=.2..1.6 * &(map=adsr .001 .06 .1 .1) room=.35 env=&(map=adsr .001 1.1 0 1)
&combLow oneshot=1 pan=.61 s=sine loop=C5 fm=&m index=.1...8 * &(map=adsr .001 .06 .1 .1) env=&(map=adsr .001 1.4 0 1.2)
&tickv seed=0 s=white hpf=6500 env=&(map=adsr 0 .012 0 .01)

&out map=sample [&tune * &comb * .22, &low * &combLow * .18, &tick * &tickv * .05]
\`\`\`
`,noises:`---
title: "Noises: a filter that wanders, accents that jitter"
tags: [tutorial, sound]
tier: 6
description: A bass line whose filter wanders by a brown walk, its accents jittered by white noise and its place drifting by pink, each drawn from its cell's seed.
trim: 1.74
---

A noise can be a braid as a wave can: \`white(n)\`, \`pink(n)\` and \`brown(n, step)\` write n values drawn from the cell's \`seed=\`, from −1 to 1 or within a range after the arguments ([decision 109](https://github.com/yggi/cells/blob/main/docs/decisions/109-noise-as-a-table.md)). White is a new draw at every value, pink moves slowly and quickly alike, and brown is a walk: each value a small step from the last, so the filter wanders rather than jumps, and the walk's lap ends where it starts.

\`\`\`cells
&bar from bar &tempo
&tempo step=free(moderato)

&line step=8n 0 0 7 0 10 0 7 12
&jitter map=amp step=8n seed=1 white(16, .55..1)
&wander ramp step=8n seed=3 brown(64, .08, 0..1)
&space ramp step=1m seed=2 pink(8, .25..0.75)

&bass s=saw loop=C2 lpf=180..2400 * &wander lpq=6 pan=&space
&out map=sample [&line * &bass * &jitter * .4]
\`\`\`
`,onemore:`---
title: One more Cell
tags: [genre:electronic, genre:dance, artist:Daft Punk, diatonic]
description: "French filter house, an original: maj7 chords chopped in a funky rhythm under one long filter sweep."
trim: 1.1
---

\`\`\`cells
&vibrato from vibrato
&strike, &thump, &snap, &click from envelopes
&chordsNote label="Parallel maj7 chords chopped in a funky sixteenth rhythm, F G A B♭." about=(&chop &prog)
&sweepNote label="One long filter sweep, pumping on every beat." about=(&filt &pump)
&discoNote label="Disco octaves and a robotic lead." about=(&disco &robot)
&fourFloorNote label="Four-on-the-floor." about=&beat
&loopNote label="A loop: open it up and let it ride." about=&song
# One more Cell — the chords are one shape (maj7) moved F G A B♭ (&prog): parallel, as the
# filter-house records did. The pump: the chords duck on every beat (a volume stream).
&bar from bar &tempo
&tempo step=free(122bpm, 110..130)
&prog step=1m/2 tags="chords" 0 2 4 5                                        # F G A B♭, two bars each
&c tags="chords" [0,4,7,11]
&chop tags="chords" step=&choppyBar*4 label="the chop" &c ~ &c!2 ~ &c ~ &c ~ &c!2 ~ &c ~ &c!2
&pump tags="chords" map=amp step=4n .35 .55 .75 .95
&disco tags="bass" step=&discBar*2 0 12 0 12 0 12 0 12
&robot tags="robot" step=&robBar*2 label="the robot" ~ 12 14 16 ~ 16 14 12 ~ 14 16 17 ~ 16 14 ~ ~ 12 14 16 ~ 19 17 16 14@2 12@2 9@4
&filt tags="chords" ramp loop=cycle(&bar)/8 .06 .3 1 .7 .06
&beat tags="groove" step=&grooveBar*2 &bd &oh [&bd,&cp] &oh &bd &oh [&bd,&cp] &oh   # four on the floor, the clap on two and four, the open hat between
&shake seed=6514111529935391 tags="groove" step=&grooveBar*4 0? 0?.7 0? 0?.7

&keys tags="chords" s=square loop=F3 lpf=200..6500 * &filt lpq=5 env=&strike
&bass tags="bass" s=square loop=F1 lpf=700 env=&strike
&lead tags="robot" s=square loop=F4 lpf=1400 lpq=9 delaytime=&bar*4/3 delay=.25 delayfeedback=.3 env=&(map=adsr .02 .2 .7 .15) pitch=&vibrato
&bd note=36 tags="groove" gain=.8 oneshot=1 s=sine loop=A1 pitch=0..26 * &(map=adsr 0 .05 0 0) env=&thump
&cp seed=0 note=39 tags="groove" gain=.3 oneshot=1 s=white hpf=1300 room=.25 env=&snap
&oh seed=1 note=46 tags="groove" gain=.15 s=white hpf=7000 env=&(map=adsr 0 .18 0 .08)
&sh seed=2 tags="groove" s=white hpf=10000 env=&click

&sections step=4n &grooveBar &choppyBar &discBar &robBar
&song over=&sections step=1m/8 label="filtered · groove · lead · breakdown" [0,1] [0,1,2] [0,1,2,3] [1,3]

&out map=sample [&beat, &shake * &sh * .1,
                            (&chop + &prog) * &pump * &keys * .07,
                            (&disco + &prog) * &bass * .35,
                            &robot * &lead * .1]
\`\`\`
`,oscillator:`---
title: An oscillator
tags: [tutorial, sound]
tier: 1
description: "The smallest piece that sounds: one cell turning its braid 440 times a second, held, heard through the built-in card."
trim: 1.59
---

Sound is air moving back and forth.
A sound with a pitch is a movement that repeats: its shape comes round so many times a second, its **frequency**, counted in hertz (Hz).
The more often it comes round, the higher it sounds.
A4, the A above middle C, comes round 440 times a second: the note an orchestra tunes to.

The smallest piece of cells is one line:

\`\`\`cells
&a loop=A4
\`\`\`

Every line of cells is a [**cell**](../docs/language/cell.md): its name first, after an \`&\`, then what it does.
\`loop=\` says how fast the cell turns, a whole turn at a time: \`loop=A4\` is once for every period of A4, 440 times a second.
A note's name is a rate, so \`loop=440\` is the same sound, and \`loop=A3\`, an octave down, turns half as fast, 220 times a second.
A cell that turns as fast as this, 20 times a second and more, is heard as a tone rather than as beats.
Alone in a piece, with nothing to say where it goes, it is played through [a sound card the player lends it](../docs/language/mix.md#the-sound-card), so one line is a whole piece: one A, held for as long as you let it play.

Try \`loop=A5\`, \`loop=C4\`, \`loop=100\`: each is a cell turning at another rate, so another pitch.

Next, [A tone](tone.md) writes out what this piece left to the player: a voice, a melody for it to play, and the sound card.
More on rates in [Time](../docs/language/time.md#step-and-loop) and on note names in [Tuning](../docs/language/tuning.md).
`,pachelbel:`---
title: "Pachelbel, Canon in D: a ground and three violins"
tags: [genre:classical, artist:Pachelbel, tonal, diatonic, canon, stereo]
description: Eight bass notes, over and over; three violins play one line, each entering a ground later.
trim: 0.978
---

\`\`\`cells
# Johann Pachelbel, Canon in D. Eight bass notes, over and over (the ground);
# three violins play one line, each entering two bars after the last.
&bar from bar &tempo
&vibrato from vibrato
&tempo step=free(66bpm, 40..100)
&ground step=4n 0 -5 -3 -8 -7 -12 -7 -5                   # D A B F# G D G A — two bars, forever

# the line: three variations of two bars each (D = 0)
&line step=8n show=notes &(16@2 14@2 12@2 11@2 9@2 7@2 9@2 11@2) &(12@2 11@2 9@2 7@2 5@2 4@2 5@2 2@2) &(0 4 7 5 4 0 4 2 0 -3 0 7 5 9 7 5)

&cello s=saw loop=D3 lpf=900 env=&(map=adsr .03 .3 .7 .3)
&violin s=saw loop=D4 lpf=2600 env=&(map=adsr .08 .2 .8 .4) pitch=&vibrato

# the canon: each violin is the line a variation later ([<<]); each enters a ground later
&out map=sample [&ground * &cello * .6,
                                  &line[<<] * &(map=amp step=cycle(&ground) 0 1!11) * &violin * .35,
                                  &line[<<2] * &(map=amp step=cycle(&ground) 0 0 1!10) * &violin * .25] [
                                  &ground * &cello * .6,
                                  &line[<<2] * &(map=amp step=cycle(&ground) 0 0 1!10) * &violin * .25,
                                  &line * &(map=amp step=cycle(&ground) 0 0 0 1!9) * &violin * .35]
&parts scope=spectrum channels=split label="the ground and the canon, each its own" &ground &line
\`\`\`
`,patchbay:`---
title: "Patchbay: a modular patch"
tags: [genre:electronic, sound]
description: "A Berlin-school patch on the modules: two oscillators into one resonant low-pass, its cutoff patched from a contour and a slow LFO, its resonance from a sample and hold, then an amp and an echo."
trim: 1.14
---

A modular synthesizer's patch, each module a line and each cable a reference. Two oscillators an octave apart into one resonant low-pass (a VCF after a mixer: decision 067), its cutoff patched from a contour on every note and a slow LFO, its resonance from a sample and hold; then an amp, and an echo. A sixteen-step sequencer in A minor, moved every two bars, plays it.

\`\`\`cells
&patchNote label="Each module is a fragment: its jacks are its parameters, a knob at its default until a cable (a cell) is patched in: lowpass(eg=&contour, cutoff=&sweep, res=&jitter)." about=(&vcf &vca)
&modNote label="The modulation: a contour on every note (&contour), an LFO once every four bars (&sweep), a value at random each eighth, held (&jitter)." about=(&contour &sweep &jitter)
&bar from bar &tempo
&thump, &click from envelopes
&tempo step=free(116bpm, 90..140)
&key from diatonic(mode=minor) &tonic
&tonic A

&seq over=&key step=16n 0 7 2 7 4 7 2 9 0 7 2 7 4 11 9 7
&changes step=1m/2 0 5 3 -2
&accent map=amp step=16n 1 .4 .6 .4 .9 .4 .6 .4 1 .4 .6 .4 .9 .5 .7 .5

&contour map=adsr .002 .22 .1 .08
&sweep loop=cycle(&bar)/4 from lfo
&jitter from sh
&drift loop=cycle(&bar)/2 ramp 0 .12 0

&saw s=saw loop=C2 from osc
&sub s=square loop=C1 from osc(pitch=&drift)
&vcf delay=.3 delaytime=8n. delayfeedback=.45 from lowpass(eg=&contour, cutoff=&sweep, res=&jitter) [&saw, &sub * .5]
&vca from amp(eg=&(map=adsr .002 .3 .5 .06)) &vcf

&kick note=36 oneshot=1 s=sine loop=A1 pitch=0..30 * &(map=adsr 0 .04 0 0) env=&thump gain=.8
&hat seed=0 oneshot=1 s=white hpf=7500 env=&click gain=.25
&beat step=16n &kick &hat &hat &hat [&kick,&hat] &hat &hat &hat:0:.5

&out map=sample [(&seq + &changes) * &accent * &vca * .35, &beat]
\`\`\`

The note ([docs/notes/modular.md](../docs/notes/modular.md)) writes the same patch flat, the filter and the echo on each oscillator: it plays the same notes, each through the same filter.
`,pertonos:`---
title: "Canon per tonos: rising a tone a pass"
tags: [genre:classical, artist:Bach, tonal, canon, stereo]
description: A canon on the royal theme that rises a whole tone each pass, as in the Musical Offering.
trim: 0.632
---

\`\`\`cells
&vibrato from vibrato
&swell from envelopes
# After Bach, Musical Offering: "Ascendenteque Modulatione ascendat Gloria Regis".
# The royal theme on top; below it a canon at the fifth, one bar apart;
# and every pass the whole piece rises a whole tone: C D E F# G# A# …
# (Bach's design; the inner voices here are written for this example.)
&bar scan(27 23 26 24) step=&tempo
&tempo step=free(72bpm, 56..92)
&key step=cycle(&theme)%12 stride=2       # a whole tone per pass: up two octaves, then round
&scale over=&key scan(2 1 2 2 1 2 2)                  # C minor (Aeolian); 6# is the leading tone

&theme over=&scale step=4n 0@2 2@2 4@2 5@2 6#@2 ~ 7 6# 6 5# 5 4@2 ~@2

# the canon: five one-bar motifs, written in place; the cello reads them a bar later (&alto[<<])
&alto over=&scale step=4n &(4 4 7 7) &(7!4) &(8 4 7 5) &(8 7 5# 3) &(8 4 8 8)

&reed pan=.28 s=saw loop=C4 lpf=2600 lpq=1 room=.35 env=&(map=adsr .03 .4 .6 .3) pitch=&vibrato
&viola pan=.2 loop=C3 lpf=1400 room=.3 env=&swell 0 1
&cello pan=.81 s=tri loop=C2 env=&(map=adsr .01 .5 .6 .3)

# stereo: each voice placed with its own pan= (the reed and the viola left, the cello right)
&out map=sample [&theme * &reed * 0.45, &alto * &viola * 0.3, (&alto[<<] - 7) * &cello * 0.9]   # the cello a bar behind, a fifth below
\`\`\`
`,phase:`---
title: Cell Phase
tags: [genre:experimental, genre:minimal, artist:Steve Reich, modal, rhythm, stereo]
description: "After Steve Reich's Piano Phase, an original: two pianos, one pattern of twelve, slowly slipping apart."
trim: 0.897
---

\`\`\`cells
&tap from envelopes
&driftNote label="The right one plays 81 notes in the time of the left one's 80 — it slips a note ahead every 81, through all twelve alignments, back to unison after 81 rounds." about=(&left &right)
&woodNote label="A quiet euclid(5, 12) on low wood marks the left player's twelve." about=(&wood &left)
# Cell Phase — no tempo is nudged: the drift is a ratio of clocks. &left steps in sixteenths
# (step=16n); &right in pulse*81/20 — a sixteenth times 80/81. Every 81 of its notes, it's one ahead.
&bar from bar(meter="3/4") &tempo
&tempo step=free(144bpm, 100..180)
&minor scan(2 1 2 2 1 2 2) label="{mode} on {tonic}"
&pattern 0 2 4 5 7 5 4 2 1 4 7 9
&left over=&minor step=16n label="left: in time" &pattern
&right over=&minor step=pulse*81/20 label="right: 81 notes to the left's 80" &pattern
&wood step=16n label="euclid(5, 12): the left player's twelve" euclid(5, 12)

&mL s=sine ratio=1
&mR s=sine ratio=1
&pianoL pan=.15 s=sine loop=E4 fm=&mL index=.2..1.6 * &(map=adsr .001 .3 .1 .2) room=.25 env=&(map=adsr .002 .6 .2 .2)
&pianoR pan=.85 s=sine loop=E4 fm=&mR index=.2..1.6 * &(map=adsr .001 .3 .1 .2) room=.25 env=&(map=adsr .002 .6 .2 .2)
&woodv s=sine loop=E2 pitch=0..12 * &(map=adsr 0 .03 0 0) env=&tap

&out map=sample [&left * &pianoL * .2, &right * &pianoR * .2, &wood * &woodv * .1]
\`\`\`
`,pipes:'---\ntitle: "Pipes: one line through small processors"\ntags: [tutorial, sound, harmony, rhythm]\ntier: 8\ndescription: One note a bar, played by three voices. Each sends it through its own chain of small processors, and it comes out as a pad, an arpeggio with an echo and a bass line.\ntrim: 1.1\n---\n\nA **processor** hears what a voice plays and gives out something else.\nEach of the ones here does one small thing, and `through` puts them one after another, so what one gives out the next one hears.\n\nThis is all the piece writes: a key, and one note a bar in it.\n\n```cells\n&bar from bar &tempo\n&tempo step=96bpm\n&key from diatonic(mode=dorian) &tonic\n&tonic D\n&line over=&key step=1m label="one note a bar" 0 3 6 4\n```\n\nThree voices play that same line.\n\n```cells\n&out map=sample [&line * &pad * .22, &line * &arp * .2, &line * &bass * .5]\n```\n\n**The pad** makes a chord of each note, and moves from one chord to the next by the shortest way.\n\n```cells\n&pad s=tri loop=C4 lpf=1600 env=&(map=adsr .2 .3 .8 .5) through harmonizer(key=&key, shape=[0,2,4,6]) through voice_leading through voicing(turn=-1, open=1)\n```\n\n- `harmonizer` builds a chord of the key on the note it hears, `shape=` its degrees counted from that note: here a seventh chord.\n- `voice_leading` puts each tone of a new chord in the octave nearest to where the last chord was.\n- `voicing` turns the chord over, `turn=-1` its top tone an octave down, and `open=1` spreads it out.\n\n**The arpeggio** starts with the same chord, plays its tones one at a time, and goes on into two processors of sound.\n\n```cells\n&sweep ramp loop=cycle(&line) .25 .7\n&arp s=saw loop=C4 env=&(map=adsr .002 .15 .2 .08) through harmonizer(key=&key) through arpeggiator(clock=step=16n, order=2, octaves=2) through lowpass(cutoff=&sweep) through tape_echo(time=step=8n., wet=.4)\n```\n\n- `arpeggiator` plays what is held a note at a time, a sixteenth each: `order=2` is up and down again, over two octaves.\n- `lowpass` is a filter, moved by `&sweep`.\n- `tape_echo` records what comes out of the filter and plays it back later, softer.\n\n**The bass** is one processor, itself made of smaller ones.\n\n```cells\n&bass s=square loop=C2 lpf=500 env=&(map=adsr .004 .12 .4 .06) through euclid_sequencer(pulses=7, rotation=0, gate=.8)\n```\n\n`euclid_sequencer` spreads seven hits as evenly as they go over sixteen steps.\nIt takes its note from `chord_root`, the turn of its pattern from `lap_walk` and its accents from `first_accent`: three processors of a line or two each, which a piece can take on their own.\n\nThe order of a chain is heard.\nTry `through arpeggiator through harmonizer` on `&arp`: now each note of the arpeggio gets a chord of its own.\nThen take `voice_leading` off the pad and hear the chords jump, or put `through transposer(shift=12)` at the end of any of the three.\nWhat each processor here is made of, and how to write one, is on the page [Processors](../docs/language/processors.md).\n',"play-in":`---
title: "Play in: a braid left to the performer"
tags: [tutorial, diatonic]
tier: 9
description: "A riff left to the performer: free(…) around a braid. It plays as written until you play in."
trim: 0.822
---

\`\`\`cells
&recordNote label="Press ● (record) and play one pass of the riff on the keys: a MIDI keyboard, the computer's (a setting) or the on-screen ones. The take is held in its place; Save writes it into the code, Revert goes back." about=&riff
&lengthNote label="Its length is the frame a take fills: sixteen steps here, a bar of sixteenths." about=&riff
&key scan(2 2 1 2 2 2 1)
&bar from bar &tempo
&tempo step=96bpm

&riff over=&key step=16n free(0 2 4 ~ 4 2 0 ~ 0 2 4 ~ 7@2 ~ ~)
&bassline over=&key step=4n 0 3 4 0

&lead s=tri loop=C4 env=&(map=adsr .01 .2 .4 .15)
&bass s=sine loop=C2 env=&(map=adsr .01 .3 .6 .2)
&out map=sample [&riff * &lead * .5, &bassline * &bass * .6]
\`\`\`
`,pop:`---
title: "Pop song: four chords, arranged"
tags: [genre:electronic, diatonic, harmony, arrangement]
description: "I – V – vi – IV, arranged by a selector: intro, verses, choruses, a break, an outro, an end."
trim: 1.02
---

\`\`\`cells
* from style=&synthPop
&vibrato from vibrato
&strike, &thump, &snap, &click from envelopes
# The four chords: I – V – vi – IV, a bar each, in C. Written as scale degrees
# over the major scale, each chord comes out the right kind: C, G, Am, F.
# Arranged: each part is a section stepped by the bar, and &song switches the sections,
# four bars a step — intro, verses, choruses, a break, an outro and an end.
&bar from bar &tempo
&tempo step=free(100bpm, 70..140)
&major scan(2 2 1 2 2 2 1)
&chords tags="keys" over=&major step=&keysBar*2 [0,2,4]!8 [4,6,8]!8 [5,7,9]!8 [3,5,7]!8
&roots tags="bass" over=&major step=&bassBar*2 0!8 4!8 5!8 3!8

&hook tags="hook" 4 4 5 4                                             # the hook …
&tune tags="hook" over=&major step=&hookBar*2 &hook 2@2 0@2 &hook 2@2 ~@2 &hook^1 4@2 2@2 3 3 2 1 0@4           # … a step up in bar 3

&beat tags="drums" step=&beatBar &bd &sd &bd &sd
&hats tags="drums" step=&hatsBar*2 &hh:0:.5 &hh:0:.25 &hh:0:.5 &hh:0:.25 &hh:0:.5 &hh:0:.25 &hh:0:.5 &hh:0:.3

&lead tags="hook" s=square loop=C5 lpf=3000 env=&(map=adsr .01 .2 .6 .2) pitch=&vibrato
&keys tags="keys" s=tri loop=C4 env=&(map=adsr .005 .3 .3 .2)
&bass tags="bass" s=square loop=C2 lpf=500 env=&strike
&bd note=36 tags="drums" gain=.8 s=sine loop=A1 pitch=0..24 * &(map=adsr 0 .04 0 0) env=&thump
&sd seed=0 note=38 tags="drums" gain=.4 s=white hpf=1200 env=&snap
&hh seed=1 note=42 tags="drums" gain=.2 s=white hpf=8000 env=&click

&final tags="keys" over=&major step=&endBar [0,2,4,7]@4                  # the last chord: C

# the sections the song switches: four bars a step — a section
# picked starts from its top; a chord of sections plays them together; laps=1: it ends
&sections step=4n &bassBar &keysBar &hookBar &hatsBar &beatBar &endBar
&song over=&sections step=1m/4 laps=1 label="intro · verse · verse · chorus · chorus · break · chorus · chorus · outro · end" [1,3] [0,1,3,4]!2 [0,1,2,3,4]!2 [1,2] [0,1,2,3,4]!2 [1] 5

&out map=sample [&hats,
                         &beat,
                         &roots * &bass * .5,
                         &chords * &keys * .15,
                         &tune * &lead * .35,
                         &final * &keys * .2]
\`\`\`
`,prelude:`---
title: "Bach, Prelude in C: for Wendy"
tags: [genre:classical, genre:electronic, artist:Bach, artist:Wendy Carlos, tonal]
description: Bach's Prelude in C (bars 1–19) as one figure reading a table of chords, on an old-school synthesizer.
trim: 1.2
---

J. S. Bach, Prelude in C major (Well-Tempered Clavier I), bars 1–19, on an old-school synthesizer, in homage to Wendy Carlos. The whole prelude is one figure reading a braid of chords, one a bar, five notes each.

\`\`\`cells
&bar from bar &tempo
&tempo step=free(66bpm, 40..100)
&chords step=1m [0,4,7,12,16] [0,2,9,14,17] [-1,2,7,14,17] [0,4,7,12,16] [0,4,9,16,21] [0,2,6,9,14] [-1,2,7,14,19] [-1,0,4,7,12] [-3,0,4,7,12] [-10,-3,2,6,12] [
        -5,-1,2,7,11] [-5,-2,4,7,13] [-7,-3,2,9,14] [-7,-4,2,5,11] [-8,-5,0,7,12] [-8,-7,-3,0,5] [-10,-7,-3,0,5] [-17,-10,-5,-1,5] [-12,-8,-5,0,4]
&figure over=&chords step=16n 0 1 2 3 4 2 3 4         # the figure: twice a bar, in sixteenths

&saw s=saw loop=C4 lpf=1600 lpq=7 env=&(map=adsr .002 .3 .4 .25)    # a resonant sawtooth …
&sub s=square loop=C3 lpf=900 env=&(map=adsr .002 .3 .4 .25)       # … and a square an octave down
&moog [&saw, &sub * .35]

&mix map=sample [&figure * &moog * .5]
\`\`\`
`,radio:`---
title: "Radio: a style that drifts"
tags: [genre:dance, arrangement, modal]
description: "A score the default band plays, its style drifting by itself: bite wandering over six octaves of rates (the \`wander\` module), within a window a hand sets; syncopation and harmony left to sliders. The band's instruments follow, in sections: a song form gives each section its intensity and its players."
trim: 0.706
---

A radio station written in cells (#576): a score whose section's style, \`&style\`, moves by itself.
The score is the default band's: it ends in \`* from band(…)\`, passing the band its five parts and its style, and the band's instruments read \`&style\` where they sound, the bass's and the lead's cutoffs and the keys' and the pad's envelopes with bite, from paddy to stabby.

Bite drifts, moved by a cell within a window a hand sets (decision 079): its centre and its reach, \`bite=free(.55, 0..1) ± free(.35, 0..0.5) * &drift\`, the window .2 to .9.
The centre is where the station is tuned; the reach is how far it may wander, decision 076's entropy on this axis.
The drift is the seed's \`wander\` module (\`fragments/modules/\`): six noises an octave apart, from a value drawn each section of eight bars to one drawn every 256 bars (a set of four songs), each ramped to the next, summed (decision 079) with the slowest weighing most, so it moves a little each bar and a lot over an hour, as music's slow fluctuations do, and never leaves its window. It is a bounded wander around where the station is tuned: a host that walks the station itself, as Jambot's radio does, moves the sliders, and this moves the style around them (\`docs/notes/radio-walkers-measured.md\`).
So the band plays the section's style and moves on at the next one: the bass and the lead bite or close, the keys strike or swell.
Syncopation and harmony are left to sliders (\`free(…)\`), for a hand to set, and mood is held at .5, dorian's at a little more tension than its default.

\`\`\`cells
&slidersNote label="The style: syncopation and harmony on sliders, bite wandering around where it is tuned." about=&style
&bar from bar &tempo
&tempo step=104bpm
&key from "diatonic(mode=dorian)" D
&harm over=&key step=1m [0,2,4] [3,5,7]
&kick role=kick step=4n &bd &bd &bd &bd
&drumlines [&kick]
&bassline over=&harm step=8n 0 ~ 0 2 ~ 0 4 ~
&padline over=&harm step=1m [0,1,2]
&stabline over=&harm step=2n ~ [0,2,4]
&leadline over=&key step=8n 4 ~ 3 2 0@4
&mine map=style sync=free(.3, 0..1) harm=free(.45, 0..1) bite=free(.55, 0..1) ± free(.35, 0..0.5) * &drift mood=.5
&section step=1m/8 0
&drift from wander(clock=&section)
&style style=&mine
\`\`\`

The module's weights are the drift's spectrum: how much it moves at each rate (\`docs/notes/571-style-at-every-scale.md\`). The sliders lean it: a hand moves the window, and the radio wanders inside it.

## In sections

A station plays songs, not one loop: the radio plays the song form its style finds, \`verse_chorus\` near Synth-pop (#810, \`npm run coverage -- --facet song\`), eight bars a section, 64 bars a song.
The form gives the intensity and who plays, section by section, each section a kind taken by name (\`fragments/sections/\`): \`&verseChorus\`, the song's level, \`&songLevel\` at .55, plus each kind's offset (decision 096), and \`&verseChorusPlays\`, the band's entries.
The score splices them a section a step (decision 097) into \`&intensity\`, which the band's drums, bass and stabs play at, and into its selector over the band, \`&form\`: the intro without the lead, the verses without the stabs, the choruses louder, the outro falling away into the next song's intro.
So each section is two things at once, as #571 measured: where the style has drifted to, and how hard and by whom it is played.

\`\`\`cells
&songLevel .55
&verseChorus, &verseChorusPlays from verse_chorus &songLevel
&intensity step=1m/8 &verseChorus
&form over=&band step=1m/8 &verseChorusPlays
* from band(drumlines=&drumlines, bassline=&bassline, padline=&padline, stabline=&stabline, leadline=&leadline, style=&style, intensity=&intensity)
\`\`\`
`,ramps:`---
title: Ramps
tags: [tutorial, genre:ambient, sound]
tier: 6
description: One pad, moved four ways by ramps - a swell, a filter sweep, a vibrato and a slow random drift that comes round its lap.
trim: 8.53
---

\`\`\`cells
&rampNote label="ramp: values glide from each to the next instead of holding. As a factor it is a level, in a sum a pitch." about=&swell
&roundNote label="A ramp comes round: its last step ramps to the next lap's first too, so a line glides round instead of jumping. A one-step chance cell drifts, never jumps. (edge would hold its last value instead.)" about=&drift
&bar from bar &tempo
&tempo step=66bpm
&key from diatonic(mode=dorian) &tonic
&tonic D

&chords over=&key step=1m/2 [0,2,4] [3,5,7] [-2,0,2] [1,3,5]

&swell ramp step=1m/2 .3 1 .7 .5
&sweep ramp step=1m/4 0 1
&vibrato ramp loop=5 0 .12 0 -.12 0
&drift ramp step=1m/8 seed=4 [.4|.6|.8|1]

&pad s=saw loop=C3 lpf=200..2400 * &sweep lpq=6 pitch=&vibrato env=&(map=adsr 1.5 .5 .8 2)
&out [&chords * &pad * &swell * &drift * .25]
\`\`\`
`,resonanz:`---
title: "Baustelle II: Resonanz"
tags: [genre:experimental, genre:electronic, genre:industrial, artist:Neubauten, sound, physics, tape]
description: "The building site again, now the metal itself rings: struck plate, beam, wire and spring, and pipes driven by a tape of the site."
trim: 0.142
---

\`\`\`cells
&strikeNote label="A plate is hammered where the pattern says, a beam struck, a low wire plucked, a spring kicked on the accents." about=(&hammer &plate &beam &girder &pluck &wire &kick &spring)
&siteTapeNote label="A tape loop records the site, and its heads drive two pipes — the site resonating with itself." about=(&tape &pipeA &pipeB)
&touchNote label="Tap the metal to strike it, hold to damp, drag across it to bow." about=(&plate &girder &spring &wire)
# Baustelle II: Resonanz — resonators (body=) struck by notes: a note's value is where (0 … 7).
# &site goes onto a tape (write=); its heads, mixed into &echo, drive the pipes (excite=) —
# sound into bodies. The pipes aren't recorded: no loop through the tape and back.
&bar from bar &tempo
&tempo step=104bpm
&reel step=104bpm motor=1.4 mass=1 friction=.1 wow=.02 0
&hammer step=8n label="the hammer: where on the plate" 1 ~ 5 ~ ~ 3 7 ~ 1 ~ ~ 6 ~ 2 ~ 4
&beam step=4n label="the beam" 4 ~ ~ 0 ~ 4 ~ ~
&kick seed=3342005430301331 step=2n label="the spring, kicked" 3 ~ ~ 3?
&pluck step=4n label="the wire" 2 ~ 2 2 ~ ~ 6 ~
&plate body=plate loop=D3 ring=3 hard=.85 board=none 0
&girder body=bar loop=G2 ring=2.5 hard=.9 board=none 0
&spring body=spring loop=100 ring=2.5 hard=.7 board=none 0
&wire body=wire loop=D1 ring=3 hard=.6 board=none 0
&site [&hammer * &plate * .35, &beam * &girder * .4, &kick * &spring * .3, &pluck * &wire * .4]

&send [&hammer * &plate * .1225, &beam * &girder * .16, &kick * &spring * .09, &pluck * &wire * .16]
&tape step=&reel write=&send length=5 erase=.3 tone=2400 drive=.4 hiss=.008 label="the tape: five seconds of the site"
&h1 read=&tape at=1.15 label="head 1"
&h2 read=&tape at=2.3 wander=.05 wanderhz=.11 label="head 2, wandering"
&echo [&h1 * .5, &h2 * .5]
&pipeA body=pipe loop=D2 ring=4 board=none excite=&echo label="a pipe, driven by the tape" 0
&pipeB body=pipe loop=A2 ring=4 board=none excite=&echo label="another" 0

&out map=sample [&site, &pipeA * .4, &h1 * .2] [&site, &pipeB * .4, &h2 * .2]
\`\`\`
`,rests:'---\ntitle: "Rests, holds and repeats: a rhythm on one note"\ntags: [tutorial, rhythm]\ntier: 1\ndescription: "One note, played as a rhythm: some steps rest, some are held, some are played twice."\ntrim: 1.18\n---\n\nA rhythm is time cut into steps, each the same length, and a choice on each step: a note starts, or nothing does.\nA step where nothing starts is a **rest**; a note can also be **held** over the steps after it, so it lasts longer.\nHere one note, the same pitch all through, is played as a rhythm, so you hear nothing but the time.\n\n```cells\n&restsNote label="~ is a rest, @2 holds a step for two, _ holds the one before it a step longer (0 _ _ is 0@3), !2 plays it twice. step=4 moves four steps a second." about=&rhythm\n\n&rhythm step=4 0 ~ 0 ~ 0!2 ~ 0@2 ~ ~ 0 0 ~ 0 _ _   # one note, in time\n```\n\n`step=4` moves `&rhythm` four steps a second, so each step lasts a quarter of a second.\nIts steps, from the left (each mark is in the reference, under [Steps](../docs/language/reference.md#steps) and [Modifiers](../docs/language/reference.md#modifiers)):\n\n- `0 ~ 0 ~`: a note, a rest, a note, a rest.\n- `0!2 ~`: `!2` repeats a step, so this is `0 0`, two notes of a step each, then a rest.\n- `0@2`: `@2` holds the note for two steps, a note twice as long.\n- `~ ~ 0 0 ~`: two rests, two notes, a rest.\n- `0 _ _`: each `_` holds the step before it one step longer, so this is `0@3`, a note three steps long.\n\nWhatever follows a `#` (after a space) is a comment, for the reader: the cell ignores it.\nWhen the braid ends it starts again, so the rhythm loops.\n\n```cells\n&voice s=tri loop=C3\n&out map=sample [&rhythm * &voice * .5]\n```\n\nThe voice is a triangle wave, `s=tri`, a little brighter than a sine, on C3.\nIn the mix, `* .5` is a [gain](../docs/language/mix.md#the-algebra-of-a-mix): a plain number multiplied into a voice scales how loud it is, here by half.\n\nTry moving the `~`s, or writing `0!4` and `0@4`: the same four steps of time, as four notes or as one.\nThe same steps with pitches make a tune: [Steps](steps.md).\nNext, [Semitones](semitones.md) gives the numbers pitches.\nMore on steps and modifiers in [Cells](../docs/language/cell.md).\n',rhythm:`---
title: "Meter and rhythm: the tresillo"
tags: [tutorial, genre:world, rhythm]
tier: 4
description: The tresillo over a meter of its own, with hats, triplets and chords on the beat.
trim: 1.04
---

Tier 2 took its bar from the library, four even beats ([A clock](clock.md)).
Music needn't keep them so: a beat can be lingered on and the next one hurried, as a Viennese orchestra does in every bar of a waltz.
This piece writes its own bar, with the leaning in it, and lays two rhythms over it that count in threes.

\`\`\`cells
&thump, &click from envelopes
# A meter is a scan: the intervals between its beats, adding up to the bar.
# scan(27 23 26 24): beats at 0 27 50 76 % — the first long, the third leaning.
&bar scan(27 23 26 24) step=100bpm             # 4/4, bent
\`\`\`

## A bar that isn't even

\`scan(…)\` listed the distances between the notes of a scale in [Key and mode](transpose.md), and here it lists the distances between the beats of a bar: the [generator](../docs/language/braid.md#generators) is the same, only what it measures has changed.
Its four numbers add up to 100, so read them as hundredths of the bar: the first beat takes 27 of them, the second 23, the third 26 and the last 24.
A cell whose braid is a list of lengths like this is a [meter](../docs/language/time.md#meters), and it can be tapped as the library's bar was, \`step=8n\` or \`step=2n\`.
Whatever taps it bends with it.
\`step=100bpm\` counts the four entries, so a bar lasts 2.4 seconds, as an even one would; only the beats inside it have moved, by a few hundredths of a second.

## The tresillo

\`\`\`cells
&tresillo label="tresillo: **x..x..x.**" scan(3 3 2) step=2t                # x..x..x. — three strokes a bar: its lap (8) is the bar

\`\`\`

Eight steps in groups of three, three and two: \`x..x..x.\`, three strokes to the bar.
This is the **tresillo**, one of the most travelled rhythms there is, heard in the habanera, in New Orleans, and in much of the pop of today.
Its strokes start out as though they were counting in threes, and the short last group brings them home in time for the next bar.

It is a second meter beside \`&bar\`.
\`2t\` is a half-note triplet, three to a bar, and the scan has three entries, so it comes round once a bar.
Its strokes fall at exactly 3/8 and 6/8 of the bar, whatever \`&bar\` does with its beats: the last one comes just ahead of the bent fourth beat, which waits until 76 hundredths.

## A rhythm of levels

\`\`\`cells
# volumes (map=amp) as gates: their steps start the notes, their values set the level
&kick map=amp step=&tresillo:pulse 1
&hats map=amp step=8n 1 .3 .6 .3                    # eighths, accented on the beat
\`\`\`

A drum has no melody to play, so these lines hold no pitches.
[\`map=amp\`](../docs/language/sound.md#volume-streams) says that a cell's numbers are levels, 1 full and 0 silent; in the mix below, each step starts a note and its number is how loud it is.

\`&kick\` strikes once for each entry of the tresillo: [\`step=&tresillo:pulse\`](../docs/language/time.md#taps) names the meter it taps, where a plain \`step=8n\` taps the piece's own.
\`&hats\` are eighths at \`1 .3 .6 .3\`.
The loud ones are the beats and the soft ones fall between, and without those **accents** eight equal ticks would say nothing about where the bar begins.

\`\`\`cells
&shake label="triplets: three against two" map=amp step=4t .5 .2 .2                     # triplets: three per two beats
\`\`\`

\`4t\` is a quarter-note triplet: three steps in the time of two beats.
Three against two is the simplest **polyrhythm**, two counts at once, each steady, that meet only where both begin.
Follow the shaker alone for a bar, then the hats, then try to hear both.

\`\`\`cells
&chord label="chords: {notes}" over=scale(minor) step=2n [0,2,4] [-2,0,2]

\`\`\`

Two chords a bar hold it together, C minor and A♭ major, read through a scale as in [Chords](chords.md).
A degree below 0 counts down from home, so \`-2\` is the A♭ under the C.

## The sound

\`\`\`cells
# each voice with its envelope (env=, map=adsr: attack decay sustain release)
&bd s=sine loop=A1 pitch=0..24 * &(map=adsr 0 .05 0 0) env=&thump
&hh s=white hpf=7000 env=&click
&sh s=white hpf=4000 env=&click
&keys s=saw loop=C4 lpf=900 env=&(map=adsr .02 .4 .3 .3)
&mix map=sample [&kick * &bd, &hats * &hh * 0.4, &shake * &sh * 0.3, &chord * &keys * 0.5]
\`\`\`

A kick drum is a tone that falls: \`&bd\` is a sine on a low A, and [\`pitch=0..24 * &(…)\`](../docs/language/sound.md#envelopes-env-and-pitch) starts each note two octaves higher and drops it to its place in a twentieth of a second.
The hats and the shaker are noise with the lows filtered out, shaped by the library's shortest envelope, \`&click\`.

Try \`scan(1 1 1 1)\` for the bar: the same rhythms, with even beats under them.
Try \`scan(30 20 30 20)\`, which is no longer a lean but a limp.
Try \`.3 1 .3 1\` for the hats, the accents between the beats.
Then try another rhythm for the kick, \`&tresillo scan(3 3 4 2 4) loop=1m\`: five strokes over sixteen, the **son clave** ([\`loop=1m\`](../docs/language/time.md#step-and-loop) fits the whole braid into a bar, however many entries it has).

Next, [Drums](drums.md) writes a groove with the drums themselves as its steps.
What a meter is, beside a key: [The meter](../docs/language/foundations.md#the-meter).
`,ricercar:`---
title: "Ricercar: a study in counterpoint"
tags: [genre:classical, artist:Bach, tonal, counterpoint, stereo]
description: A study in counterpoint on the King's theme, from strict to free, in six passes.
trim: 1.09
---

\`\`\`cells
&vibrato from vibrato
&passesNote label="A pass each: 1 the theme alone · 2 note against note, above · 3 note against note, below · 4 two against one · 5 four against one · 6 free, in three voices." about=(&upper &lower)
&consonanceNote label="On every note of the theme the voices agree (consonances only); between, a dissonance only passes, by step." about=(&theme &upper &lower)

&bar scan(27 23 26 24) step=&tempo laps=30                       # thirty bars: six passes of the theme, then it ends
&tempo step=free(66bpm, 40..96)
&theme over=&scale step=4n label="the King's theme" 0@2 2@2 4@2 5@2 6#@2 ~ 7 6# 6 5# 5 4@2 ~@2
&scale over=&key scan(2 1 2 2 1 2 2)                   # … read in C minor,
&key step=cycle(&theme) stride=free(0, 0..7) label="per tonos · in **{tonic}**"   # raise stride: a key higher each pass

# the counterpoints, in semitones over the key (they transpose with the theme), in eighths
&first over=&key label="1 : 1 above — *first species*" 24@4 22@4 19@4 17@4 20@4 ~@2 19@2 20@2 22@2 24@2 20@2 22@4 ~@4
&under over=&key label="1 : 1 below — the bass" -12@4 -13@4 -12@4 -19@4 -17@4 ~@2 -19@2 -16@2 -17@2 -15@2 -13@2 -12@4 ~@4
&second over=&key label="2 : 1 — *second species*" 19@2 17@2 19@2 20@2 19@2 17@2 15@2 17@2 19@2 21@2 ~@2 19@2 20@2 19@2 21@2 17@2 15@2 14@2 ~@4
&third over=&key label="4 : 1 — *third species*" 19 17 19 20 19 17 19 21 19 20 19 21 23 21 22 24 23 21 22 20 ~@2 19 21 23 21 19 17 21 24 23 21 22 20 22 19 ~@4
&florid over=&key label="free, over the bass" 19 17 19 20 19 17 19 20 19 21 22 24 17 20 22 24 23 24 26 23 ~@2 21 24 23 21 19 22 24 22 20 22 24 22 20 19 ~@4

&upper step=8n ~@40 &first ~@40 &second &third &florid        # a pass each: alone · above · (below) · 2:1 · 4:1 · free
&lower step=8n ~@80 &under ~@80 &under                         # the bass: in pass 3, and again under the free line

&organ loop=C4 ramp 0 1 env=&(map=adsr .03 .25 .7 .6)        # one pipe, one breath: the theme
&flute pan=.28 s=sine loop=C4 env=&(map=adsr .03 .1 .8 .2) pitch=&vibrato
&bourdon pan=.7 s=tri loop=C4 lpf=900 env=&(map=adsr .02 .15 .8 .3)

&out map=sample [&theme * &organ * .5, &upper * &flute * .45, &lower * &bourdon * .5]
\`\`\`
`,royal:`---
title: "Royal theme: all keys and modes"
tags: [genre:classical, artist:Bach, modal, chromatic, harmony]
description: Bach's royal theme through every key in fifths, then every mode.
---

\`\`\`cells
&vibrato from vibrato
# Bach's royal theme. Every pass of &theme moves &key a fifth (C G D A …);
# every full circle of &key (12 passes) moves &scale one degree.
&bar scan(27 23 26 24) step=&tempo                             # the clock: 4/4, bent * . + .
&tempo step=free(84bpm, 60..120)
&key step=cycle(&theme) stride=7            # the 12, a fifth per pass, round the circle
&scale over=&key scan(2 1 2 2 1 2 2) step=cycle(&key)           # Aeolian, a degree per circle, all seven

&theme over=&scale step=4n 0@2 2@2 4@2 5@2 6#@2 ~ 7 6# 6 5# 5 4@2 ~@2
&pedal over=&scale step=2n 0                  # one note every two beats

# voices: loop= is pitch 0 (turns per second); sound in dough notation
&lead s=saw loop=C4 lpf=2200 lpq=2 room=.3 env=&(map=adsr .01 .3 .4 .4) pitch=&vibrato
&bass s=tri loop=C2 env=&(map=adsr .01 .5 .5 .3)

&mix map=sample [&theme * &lead * 0.6, &pedal * &bass * 0.7]                          # the sound card: two channels, the same mix
\`\`\`
`,sailor:`---
title: "Drunken Sailor: D Dorian, with a kit"
tags: [genre:world, genre:folk, modal, rhythm]
description: Drunken Sailor in D Dorian, with a fiddle, a bass and a drum kit.
trim: 0.812
---

\`\`\`cells
* from style=&seaShanty
# D Dorian. The second line is the first, a step lower: &A^-1.
&bar from bar &tempo
&tempo step=free(112bpm, 90..140)
&key from diatonic(mode=dorian) D

&m1 4!4
&m2 4 4 0 2
&m3 3 2 0 0
&m4 0@2!2
&A &m1 &m2
&C &m3 &m4
&tune over=&key step=8n &A &A^-1 &A &C

&bassline over=&key step=4n 4!4 3!4
&drums step=8n &bd &hh &sd &hh!4           # kick, hat, snare, hat

&fiddle s=saw loop=C5 lpf=3000 env=&(map=adsr .01 .15 .5 .1)
&bass s=square loop=C2 lpf=600 env=&thump
&bd note=36 s=sine loop=A1 pitch=0..24 * &(map=adsr 0 .05 0 0) env=&thump
&sd from gm_kit
&thump, &click from envelopes
&hh seed=0 note=42 s=white hpf=7000 env=&click
&mix map=sample [&tune * &fiddle * 0.6, &bassline * &bass * 0.8, &drums * 0.6]
\`\`\`
`,semitones:`---
title: "Semitones: a scale up and down"
tags: [tutorial, diatonic]
tier: 1
description: "A number is a note: so many semitones above the voice's own. Up the C major scale and back."
trim: 0.773
---

A note an **octave** above another comes round exactly twice as often: A4 is 440 Hz, A5 880.
The two sound alike, the same note higher, and music names them the same.
The music of the West cuts the octave into twelve equal steps, the **semitones** (cells can cut it otherwise: [Tuning](../docs/language/tuning.md)): each is a frequency about 1.06 times the one below it (the twelfth root of two), so twelve of them make the doubling.
The twelve are the white and black keys of a piano between one C and the next.

In a melody, a number counts semitones from the voice's own note: \`0\` is the voice's note, \`1\` a semitone above it, \`12\` an octave, and a minus goes below.

\`\`\`cells
&semitonesNote label="0 is the voice's note, 1 a semitone above it, 12 an octave; a minus goes below. The scale skips the semitones between E and F and between B and C." about=&climb

&climb step=6 0 2 4 5 7 9 11 12 11 9 7 5 4 2 0 -5 0@2   # the scale, then G below C and home
\`\`\`

On a voice tuned to C, \`0 2 4 5 7 9 11 12\` is the **major scale**, C D E F G A B C: the white keys.
Its steps are two semitones (a whole tone), except from E to F and from B to C, which are one.
That pattern of whole and half steps, rather than the notes themselves, is what makes it major ([The mode and the key](../docs/language/foundations.md#the-mode-and-the-key)): started on any other note, the same numbers play that note's major scale.
After climbing back down, \`-5\` is the G five semitones below C, and \`0@2\` comes home and stays.

\`\`\`cells
&voice s=sine loop=C4
&out map=sample [&climb * &voice * .5]
\`\`\`

Change the voice to \`loop=D4\` and the same numbers play D major.
Try \`0 2 3 5 7 8 10 12\`, the minor scale, a darker sound: its third, sixth and seventh are a semitone lower.

Counting semitones is the plainest way to write a pitch.
Later a melody reads its numbers through a scale instead, so \`0 1 2\` are its first three degrees, whatever the key ([Key and mode](transpose.md), and [Tables](../docs/language/tables.md)).
Next, [Two voices](twovoices.md) plays one tune on two voices at once.
`,song:`---
title: A song in sections
tags: [genre:electronic, arrangement, harmony, diatonic]
description: "A verse–chorus song the default band plays: its sections from a song form found by style, each section's intensity and who plays from its kind, and a tune a section."
trim: 0.644
---

A song in sections (#810): a score the default band plays, arranged by a song form from the seed library rather than by hand.
Its parts are one bar each, looping; what changes from section to section is how hard the band plays, who plays, and which tune the lead sings.

## The parts

Four chords, I – V – vi – IV in C, a bar each; a four-on-the-floor kick with a backbeat and eighth hats; a bass on the roots with a push into the next bar; a pad holding each chord and stabs on the off-beats.

\`\`\`cells
&bar from bar &tempo
&tempo step=112bpm
&key from "diatonic(mode=ionian)" C
&harm over=&key step=1m [0,2,4] [4,6,8] [5,7,9] [3,5,7]
&kick role=kick step=4n &bd &bd &bd &bd
&backbeat role=backbeat step=4n ~ &sd ~ &sd
&hat role=hat step=8n &hh!8
&drumlines [&kick, &backbeat, &hat]
&bassline over=&harm step=8n 0 ~ 0 ~ 0 2 ~ 4
&padline over=&harm step=1m [0,1,2]
&stabline over=&harm step=4n ~ [0,1,2] ~ [0,1,2]
\`\`\`

## Three tunes, a section each

The lead has three tunes, each two bars long and looping while it is on: the verse's, the chorus's, which climbs to the octave, and the bridge's, which falls.
Each is stepped by a section of its own (\`&verseBar\`, \`&chorusBar\`, \`&bridgeBar\`, decision 016), and \`&sings\` says which tune each section of the song sings: none in the intro and the outro, where the lead rests anyway.
How a kind plays (its tune here) is the composer's, so it is written in the score, not in the section kinds.

\`\`\`cells
&tunes step=4n &verseBar &chorusBar &bridgeBar
&verseTune over=&key step=&verseBar*2 0 1 2 ~ 2 1 0 ~ 4 ~ 2 ~ 1 ~ ~ ~
&chorusTune over=&key step=&chorusBar*2 4 4 5 4 ~ 2 4 ~ 7 ~ 5 4 2 ~ ~ ~
&bridgeTune over=&key step=&bridgeBar*2 5 ~ 4 ~ 3 ~ 2 ~ 1 ~ 2 ~ 4@4
&leadline [&verseTune, &chorusTune, &bridgeTune]
&sings over=&tunes step=1m/8 ~ 0 1 0 1 2 1 ~
\`\`\`

## The song form

\`verse_chorus\` is the song form Synth-pop's style finds (\`npm run coverage -- --facet song\`): an intro, verse, chorus, verse, chorus, a bridge, the chorus again and an outro, eight bars each, 64 bars, then round again.
It gives two lines a section a step, each section a kind taken by name (\`fragments/sections/\`):
- \`&verseChorus\`, the song's intensity, \`&song\` at .55, plus each kind's offset (decision 096): an intro .25, a verse .45, a chorus .7, a bridge .45, an outro falling from .55 to .1;
- \`&verseChorusPlays\`, who plays: everyone in a chorus and the bridge, no stab in a verse, no lead in the intro and the outro.

The score splices them (decision 097) into its \`&intensity\`, which the band's drums, bass and stabs play at, and into its selector over the band, \`&form\`.

\`\`\`cells
&song .55
&verseChorus, &verseChorusPlays from verse_chorus &song
&intensity step=1m/8 &verseChorus
&form over=&band step=1m/8 &verseChorusPlays
&style style=&(map=style sync=.3 harm=.45 bite=.55 mood=.5)
\`\`\`

## The band

The score ends in \`* from band(…)\`, passing its parts, its style and its intensity (decision 063, \`bandLine\`): who plays them, on what, and where they go out is the band's.

\`\`\`cells
* from band(drumlines=&drumlines, bassline=&bassline, padline=&padline, stabline=&stabline, leadline=&leadline, style=&style, intensity=&intensity)
\`\`\`

So the chorus comes back as it was each time, louder than the verse with the stabs in; the bridge drops back to a verse's level with everyone playing; and the outro thins and fades into the intro of the next time round.
`,soundtape:`---
title: Sound on Tape
tags: [genre:experimental, genre:electronic, genre:ambient, sound, tape]
description: "Sound, on a tape loop: a plucked tune and a soft pad go to the speakers and onto a wowing reel of tape."
trim: 5.04
---

\`\`\`cells
&lengthNote label="The tape holds 4 seconds; every lap it comes round darker and warmer, a little hiss under it." about=&tape
&headsNote label="Three heads play the tape back, left, right and between." about=(&left &right &far)
&reelNote label="Hold the reel: the whole tape bends down." about=&reel
# Sound on Tape — &tape records a mix (write=&dry): sound, not notes. Its loop (length=) feeds
# back into itself, keeping 1 − erase each lap, through its loss (tone=, Hz) and saturation
# (drive=), with a little hiss=. The read heads are readers; in a mix they return to the speakers.
# The tape moves with &reel: when the reel slows, the heads' delays stretch and the pitch drops.
&reel step=72bpm motor=1.2 mass=1 friction=.05 wow=.02 0
&bar from bar &tempo
&tempo step=72bpm
&minor scan(2 1 2 2 1 2 2) label="{mode} on {tonic}"
&tune over=&minor step=8n label="the tune" 0 ~ 7 ~!2 4 ~!2 2 ~!7 9 ~ 7 ~ 4 ~!3 2 ~ 0 ~!5
&pad part=pad over=&minor step=1m/2 label="the pad" [0,2,4] [-2,0,2]
&pluck s=tri loop=D4 lpf=2600 env=&(map=adsr .003 .5 0 .4)
&soft s=saw loop=D3 lpf=700 env=&(map=adsr 1.5 1 .8 3)
&dry [&tune * &pluck * .25, &pad * &soft * .05]
&send [&tune * &pluck * .0625, &pad * &soft * .0025]
&tape step=&reel write=&send length=4 erase=.35 tone=3200 drive=.35 hiss=.006 label="the tape: 4 s"
&left read=&tape at=.75 label="head 1"
&right read=&tape at=1.5 label="head 2"
&far read=&tape at=2.75 label="head 3"

&out map=sample [&dry, &left * .5, &far * .35] [&dry, &right * .5, &far * .35]
\`\`\`
`,spooky:`---
title: Spooky, in pieces
tags: [genre:electronic, harmony, rhythm, arrangement, motifs]
description: "A heartbeat in 5/4, a bass that creeps, an organ's i–♭VI–iv–V in D harmonic minor, a celesta, and a theremin singing the Dies irae: the band, the tune and its form are the seed library's."
trim: 0.848
---

Halloween music counts in fives, so the beat never settles; its key is a minor with a raised seventh, and its tune is a chant of the day of wrath.
Here the band comes from the seed library, taken by name, and so does the tune: the drummer and its kit, the key, a four-bar cadence, a bass line, the bass, pad, stab and lead players, and the beat, the bass and the tune Spooky gave the library (\`spooky_drums\`, \`creeping_bass\`, \`dark_cadence\`, \`diesIrae\`).
The piece writes only what is its own: the tempo, the key's tonic, the stabs, who plays when, and the sound of each instrument.

\`\`\`cells
* from style=&spooky
&drums, &drumsOut from drums_performer &drumlines
&key from harmonic_minor D
&harm from dark_cadence &key
&bassline from creeping_bass &harm
&kick, &hat, &euclid from spooky_drums
&bass, &bassOut from bass_performer(bassLevel=&bassLevel, bassV=&bassV) &bassline
&pad, &padOut from pad_performer(padLevel=&padLevel, padV=&padV) &padline
&stab, &stabOut from stab_performer(stabLevel=&stabLevel, keysV=&keysV) &stabline
&leadOut from lead_performer(leadLevel=&leadLevel, leadV=&leadV) &leadline
&useNote label="The band is the library's: each use names what it takes. &bassV, &padV, &keysV and &leadV are the players' instruments, named so the piece can give each a sound of its own." about=(&bassV &padV &keysV &leadV)
\`\`\`

The meter is the library's, \`5/4\`, five beats to the bar, which leaves its tempo to the piece (\`&tempo\`), a slider.
The key is harmonic minor, from the library, on the tonic its line gives it, D (\`&key from harmonic_minor D\`, decision 065): its fifth is then A major, a dominant, and its sixth B♭ sits a semitone above it.

\`\`\`cells
&bar from bar(meter="5/4") &tempo
&tempo step=free(100bpm, 80..120)
&fiveNote label="Five beats a bar: every line taps the meter, so the heart beats five times and the knock falls at the middle of the bar, between the third beat's strokes." about=&bar
\`\`\`

## The beat

\`spooky_drums\`, used above: a heartbeat on every beat, its second stroke a sixteenth late and softer, the ride ticking each beat like a clock, the rim knocking once, at the middle of the bar.
The piece takes its three limbs by name and hands them to the drummer as a stack, \`&drumlines\`, the heart under a level of the form's.

\`\`\`cells
&drumlines [&kick * &heartForm, &hat, &euclid * .25]
&beatNote label="The beat is a fragment: &kick, &hat and &euclid come from Spooky drums." about=(&kick &hat &euclid)
\`\`\`

## The chords, the bass and the stabs

\`dark_cadence\`, used above, is the harmony: D minor, B♭ major, G minor and A major, a bar each.
The organ holds each chord a bar (\`&padline\`); \`creeping_bass\` holds each root two beats, then creeps a semitone up and back, four beats long against the bar's five, so the creep comes a beat later each time round.
The celesta plays the stab player's part, the piece's own: a chord on the and of one and on four, a music box in another room.

\`\`\`cells
&padline over=&harm step=1m [0,1,2]
&stabline over=&harm step=8n ~ [0,1,2] ~ ~ ~ ~ [0,1,2] ~ ~ ~
&creepNote label="The bass is four beats long in a bar of five: its creep comes a beat later each bar." about=&bassline
\`\`\`

## The tune: the Dies irae

The tune is the motif \`diesIrae\`, the chant's head: F E F D E C♯ D, in eighths.
The theremin sings it over D minor, rests over B♭, sings it again three degrees up over G minor, and rests over A: one call a chord, two chords a phrase.

\`\`\`cells
&diesIrae from diesIrae &key
&leadline step=8n &diesIrae ~@2 ~@10 &diesIrae^3 ~@2 ~@10
&tuneNote label="The Dies irae, over D minor, then three degrees up over G minor." about=&leadline
\`\`\`

## The form, in levels

Sixteen bars, four times round the cadence: the heart and the knock alone; then the organ and the bass, and the theremin; then the celesta joins; the heart drops out for the last lap and comes back on the last bar.
Each player's level is a hole its fragment leaves; here it is the form.

\`\`\`cells
&heartForm map=amp step=1m 1!12 0!3 1
&padLevel map=amp step=1m 0!4 .5!12
&bassLevel map=amp step=1m 0!4 .8!12
&stabLevel map=amp step=1m 0!8 .5!8
&leadLevel map=amp step=1m 0!4 .6!12
&formNote label="The form: the heart (4 bars), the band and the theremin (4), the celesta (4), the last lap without the heart (4)." about=(&heartForm &padLevel &bassLevel &stabLevel &leadLevel)
\`\`\`

## The sound

The instruments the players play are voices with no sound of their own: the piece gives each one.
A round bass, an organ, a celesta an octave and more above the stab player's register, and a theremin, a sine with a slow attack and a wide, slow vibrato; and the wind, brown noise swelling once every four bars.

\`\`\`cells
&bassV s=tri loop=C3 lpf=500 env=&(map=adsr .01 .3 .6 .2)
&padV from organ
&keysV s=sine loop=C5 env=&(map=adsr .002 .7 0 .5)
&leadV from theremin
&windline step=1m 0 ~ ~ ~
&howl seed=0 s=brown lpf=700 env=&(map=adsr 2 1 .5 2)

&out map=sample [&drumsOut, &bassOut, &padOut * .25, &stabOut * .3, &leadOut * .5, &windline * &howl * .1]
\`\`\`
`,steps:`---
title: "Steps: a tune on one line"
tags: [tutorial, genre:folk]
tier: 1
description: "Frère Jacques written as steps: numbers, rests, holds and repeats, four steps a second."
trim: 0.8
---

Everything of tier 1 together: *Frère Jacques*, written as steps.
Its numbers are semitones above the voice's C ([Semitones](semitones.md)); its rhythm is notes, rests, holds and repeats ([Rests, holds and repeats](rests.md)).

\`\`\`cells
&stepsNote label="A number is a step: so many semitones above the voice's note. ~ is a rest, @2 holds a step for two, !2 plays it twice." about=&tune
&outNote label="The sound card: map=sample turns what it plays into samples, at the rate the computer plays them (loop=SAMPLE_RATE). One chord in its brackets: one channel, mono." about=&out
# &tune moves at step=4: four steps a second. Its numbers are semitones above the voice's C.
&tune step=4 0 2 4 0 0 2 4 0 4 5 7@2 4 5 7@2 7 9 7 5 4 ~ 0 ~ 7 9 7 5 4 ~ 0 ~ 0!2 -5 0@2 0!2 -5 0@2
\`\`\`

A line that starts with \`#\` is a comment, all of it.
The tune is four phrases, each played twice, as the song sings each line twice:

- \`0 2 4 0 0 2 4 0\`: *Frère Jacques, frère Jacques*, C D E C, twice.
- \`4 5 7@2 4 5 7@2\`: *dormez-vous?*, E F G, the G held for two steps, twice.
- \`7 9 7 5 4 ~ 0 ~ 7 9 7 5 4 ~ 0 ~\`: *sonnez les matines*, quicker notes that fall back to C, a rest after each.
- \`0!2 -5 0@2 0!2 -5 0@2\`: *ding, dang, dong*, C C, the G below, C held, twice.

\`\`\`cells
&voice s=sine loop=C4                           # a voice: a sine, on C4
&out loop=SAMPLE_RATE map=sample [&tune * &voice * .5]
\`\`\`

\`loop=SAMPLE_RATE\` writes out what the other pieces leave unsaid: [the sound card](../docs/language/mix.md#the-sound-card) turns once for every sample, at the rate the computer plays them (48,000 a second, usually).
One chord of the mix in its brackets is one channel, mono.

Try \`step=6\` for a quicker round, or \`loop=G4\` on the voice to sing it a fifth higher.
*Frère Jacques* is a round: the same tune, entering again two bars later over itself. [Canon](canon.md), in tier 5, plays it that way.
Next, tier 2 gives the piece a clock, a bar and a tempo in beats per minute: [A clock](clock.md).
`,stereo:`---
title: "Stereo: Mary Had a Little Lamb"
tags: [tutorial, genre:world, genre:folk, pentatonic, stereo]
tier: 6
description: "Mary Had a Little Lamb across two channels: the bell on the left, the cello on the right."
trim: 0.588
---

\`\`\`cells
&glideNote label="glide=.12: the cello bows its line, each note sliding on from the last in .12 s, its envelope once (no new attack). A rest or a chord would end the run." about=&cello
# pan= places a voice between the sound card's two channels: 0 left, .5 the centre (as
# without it), 1 right; the far side fades. .15: the left full, the right at .3.
&bar scan(27 23 26 24) step=&tempo
&tempo step=92bpm
&high label="*Mary had a little lamb*" over=scale(major) step=4n 2 1 0 1 2 2 2@2
&low over=scale(major) step=2n 0 3 4 0

&bell s=sine loop=C5 pan=.15 env=&(map=adsr .01 .6 .2 .6)
&cello glide=.12 s=saw loop=C3 lpf=900 pan=.85 env=&(map=adsr .03 .4 .6 .4)
&out map=sample [&high * &bell, &low * &cello]
\`\`\`
`,strudel:`---
title: "Strudel's spelling: laps, slow and euclid"
tags: [tutorial, rhythm]
tier: 4
description: "A tune and a beat in Strudel's own spelling: an alternation, a slowed group, a euclid on a step and a note's length as a share."
trim: 1.68
---

[Strudel](https://strudel.cc) is a language for playing music by typing it live, in the browser, and it has a very short way of writing rhythms, its **mini-notation**.
Cells' steps are that notation: a spelling the two share keeps Strudel's meaning, so a pattern written there can be pasted here ([For Strudel users](../docs/language/overview.md#for-strudel-users)).
Rests, holds, repeats and subsequences you know already.
This piece has the ones that change from one time round to the next.

\`\`\`cells
&altNote label="<0 2 4> plays one step each lap of the cell, in turn: the first lap 0, the next 2, then 4. <5 [7 9]> alternates a step with a group." about=&tune
&slowNote label="[0 2]/2 spreads its group over two laps: 0 on the first, 2 on the second." about=&tune
&legatoNote label="legato=.5: every note sounds half its written length, a staccato; 1 would be as written." about=&tune
&euclidNote label="&bd(3,8) is three kicks spread over the eight parts of its step; &hh(5,8,2) five hats, turned two to the right." about=&beat
&bar from bar &tempo
&tempo step=free(moderato)

\`\`\`

## A tune that comes round different

\`\`\`cells
&tune legato=.5 step=4n 0 <2 4 7> [0 2]/2 <5 [7 9]>
\`\`\`

Four steps, a quarter each, so a **lap** of the tune is a bar.
(What cells calls a lap of a line, Strudel calls a cycle.)

- [\`<2 4 7>\`](../docs/language/cell.md) is an **alternation**: one of its steps each lap, in turn. The angle brackets take the time of one step, whatever is inside.
- \`[0 2]/2\` is **slow**: the group stretched over two laps, so \`0\` on one and \`2\` on the next.
- \`<5 [7 9]>\` alternates a single note with a pair.

Written out, the laps are:

| lap | | | | |
|---|---|---|---|---|
| 1 | 0 | 2 | 0 | 5 |
| 2 | 0 | 4 | 2 | 7 9 |
| 3 | 0 | 7 | 0 | 5 |
| 4 | 0 | 2 | 2 | 7 9 |
| 5 | 0 | 4 | 0 | 5 |
| 6 | 0 | 7 | 2 | 7 9 |

One step changes every three bars and two others every two, so it takes six before the tune is where it began: a six-bar melody out of four steps.

\`legato=\` is a line's [articulation](../docs/language/sound.md#articulation), Strudel's too: each note sounds its written length times this share.
At .5 it is **staccato**, half a note and half a silence; 1 is as written, and 1.5 rings on into the next note.

## Euclid on one step

\`\`\`cells
&beat step=2n &bd(3,8) &hh(5,8,2)

\`\`\`

[Drums](drums.md) had \`euclid(5, 16)\` as a line of its own.
\`&bd(3,8)\` puts one inside a single step: three hits spread as evenly as they go over eight parts of it.
The step is a half note here, so its eight parts are sixteenths, and the kick plays the tresillo in half a bar.
A third number turns the hits to the right, as Strudel's \`bd(3,8,2)\` does: the five hats of \`&hh(5,8,2)\` are \`x.xx.xx.\` moved two sixteenths along, and the last of them wraps round to the front, \`x.x.xx.x\`.

\`\`\`cells
&bd, &hh from gm_kit
&pluck s=tri loop=C4 env=&(map=adsr .005 .3 .1 .2)
&out map=sample [&tune * &pluck * .3, &beat * .5]
\`\`\`

Try square brackets for the angle ones, \`[2 4 7]\`: all three notes at once in the time of one step, a triplet.
Try \`[0 2 4 5]/2\`, a pair each lap.
Try \`legato=1.5\`, and hear the notes overlap.
Try \`<&bd(3,8) &bd(5,8)>\` for the kick, a different rhythm every other bar.

A number in this tune is a semitone, since the line reads through no table; give it \`over=scale(minor)\` and the same pattern moves in a key, as \`.scale("C:minor")\` has it do in Strudel.
Next, [Alla breve](breve.md) looks at what a beat is.
Every form a step can take is in the [reference](../docs/language/reference.md#steps).
`,studie:`---
title: "Study after Studie II: 25 steps to 5:1"
tags: [genre:experimental, genre:electronic, artist:Stockhausen, microtonal, tuning, stereo]
description: Sine mixtures on Stockhausen's scale of 25 equal steps to 5:1, with durations from the same series.
trim: 4.19
---

An original study in the system of Stockhausen's Studie II (1954): sine tones on a scale of 25 equal steps to 5:1 from 100 Hz, not octaves, sounding as tone mixtures, five sines a fixed number of steps apart. The durations come from the same series (\`geo\`: 5^(k/25), k = 0 10 5 20 15), the intensities in decibels. One player goes forward, swelling; the other plays it backwards, eight steps higher, fading.

\`\`\`cells
&time scan(geo(5, 25, 0 10 5 20 15)) step=free(24bpm, 12..48)  # five durations: 5^(k/25)
&dyn map=db step=4n 0 -10 -4 -16 -8                              # their intensities, in decibels
&steps map=ed(25, 5)                                             # 25 steps to 5:1

# the five mixtures: five sines, 1 to 5 steps apart …
&m1 label="mixture: 1 step apart" [0,1,2,3,4]
&m2 label="mixture: 2 steps apart" [0,2,4,6,8]
&m3 label="mixture: 3 steps apart" [0,3,6,9,12]
&m4 label="mixture: 4 steps apart" [0,4,8,12,16]
&m5 label="mixture: 5 steps apart" [0,5,10,15,20]
&mixtures &m1 &m2^$30 &m3^$12 &m4^$50 &m5^$20                       # … each on its step of the scale
&forward over=&steps step=4n &mixtures
&backward over=&steps step=4n &mixtures[::-1]^$8                 # retrograde, eight steps higher

&swell pan=.14 s=sine loop=100 env=&(map=adsr 1.5 .5 .8 1.5)            # 100 Hz: the scale's first tone
&fade pan=.86 s=sine loop=100 env=&(map=adsr .01 1.5 .3 1.5)

&out map=sample [&forward * &dyn * &swell * .07, &backward * &fade * .07]
\`\`\`
`,style:`---
title: "Style: a point the voices read"
tags: [tutorial, sound, harmony]
tier: 6
description: "Two styles, one by name and one in order, and the section's style turning between them: the bass bites as the style grows stabby, the lead darkens as its mood does."
trim: 1.31
---

A style is a point: where the accents fall (\`sync\`), how the harmony moves (\`harm\`), how notes start and end (\`bite\`, paddy to stabby) and the mood (\`mood\`, darker to brighter).
A \`map=style\` cell writes one, its axes by name (in order, \`.3 .3 .9 .2\`, reads the same); it doesn't sound, a voice reads it.
\`&style\` is the section's style, and a voice reads one of its axes by name, \`&style[bite]\`, as a factor of a moving parameter.
The tune turns the minor scale's i, VI, III and VII, a bar each, and the bass plays their roots.

\`\`\`cells
&bar from bar &tempo
&strike from envelopes
&tempo step=free(112bpm, 90..140)
&calm map=style sync=.1 harm=.3 bite=.1 mood=.9 label="Calm: on the beat, paddy, bright"
&tense map=style sync=.3 harm=.3 bite=.9 mood=.2 label="Tense: stabby and dark"
&style style=&calm..&tense * &turn
&turn ramp step=1m 0 .25 .5 .75 1 .75 .5 .25
&styleNote label="&style turns between the two styles as &turn says, and &style[bite] and &style[mood] read one axis each: the bass's cutoff opens as the style grows stabby, the lead's closes as its mood darkens." about=(&bassV &leadV)
&levelNote label="A cell that is one number plays as the number: &leadLevel is the lead's level in the mix. &bassLevel is a sum of values, [&leadLevel + .1]: the bass sits a little above the lead, whatever the lead's level is." about=(&leadLevel &bassLevel)
&key scan(2 1 2 2 1 2 2)
&tune over=&key step=8n 4 ~ 2 4 7 4 2 0
&root over=&key step=1m 0 5 2 6
&bassV s=saw loop=A1 lpf=250..1600 * &style[bite] lpq=6 env=&strike
&leadV s=tri loop=A3 lpf=500..4000 * &style[mood] env=&(map=adsr .01 .2 .6 .2)
&leadLevel .4
&bassLevel [&leadLevel + .1]
&out map=sample [&tune * &leadV * &leadLevel, &root * &bassV * &bassLevel]
\`\`\`
`,swing:`---
title: "Swing: the long and the short"
tags: [tutorial, rhythm]
tier: 4
description: "A jazz swing in F: the meter leans its eighths, a slider from straight to hard, and every line that taps it swings."
trim: 0.852
---

Eighth notes are written as halves of a beat, and a swing band doesn't play them so.
The first of each pair is held and the second comes late, long, short, long, short, and that lilt is **swing**.
How late is a matter of taste and tempo, and no notation says it exactly; here it is a number.

Swing is the meter's: \`swing=8n:2/3\` leans one level of it, the eighths, and every line that taps the meter plays through it ([Feel on the meter](../docs/language/foundations.md#feel-on-the-meter)).
Of each pair of eighths the second starts a share of the way through their beat: 1/2 is straight, 2/3 the triplet swing, 3/4 hard.
The beats never move, nor the bar line: only the second eighth of each beat does.
The share here is a slider, 2/3 to start: in the Groove MIDI Dataset (#19, [the measurements](../docs/notes/groove-measure.md)), the jazz drummers who swing their eighths do so at .59 to .71, a median of .65, mostly a little short of the triplet.

\`\`\`cells
&swingNote label="swing=8n: the eighths lean. Of each pair, the second starts this share of the way through the beat: 1/2 straight, 2/3 the triplet swing, 3/4 hard. Jazz drummers swing theirs at .59 to .71, a median of .65 (Groove, #19)." about=&swing
&bar swing=&swing from bar &tempo
&tempo step=free(160bpm, 100..240)
&swing swing=8n:free(2/3, 1/2..3/4)
\`\`\`

The swing has a line of its own, \`&swing\`, as the tempo has, and the bar reads both.
An attribute written before \`from\`, here \`swing=&swing\`, is added to the line the library gives.
[\`free(2/3, 1/2..3/4)\`](../docs/language/free.md) is a slider with a range written out: where it starts, and how far it goes each way.
Move it under the last block while the band plays.

## The band

The drums are the library's, Jambot's Swing jazz bar ([\`swing_jazz_drums\`](../fragments/rhythms/08-swing-jazz-drums.md)): the ride's ding, ding-a ding, ding-a, the pedal hat on two and four, a kick on one, the snare on four with a little fill.
The bass is the library's walking bass (\`walking_bass\`), a note on every beat, over a ii–V–I in F: G minor, C seventh, two bars of F, each chord with its seventh.
Both tap the meter, so both swing; neither writes a swing of its own.

\`\`\`cells
&kick, &backbeat, &fill, &ghost, &hat, &pedal, &groove from swing_jazz_drums
&key from diatonic F
&harm over=&key step=1m [1,3,5,7] [4,6,8,10] [0,2,4,6]!2
&bassline from walking_bass &harm
&rideNote label="The ride's ding-a: its a is the second eighth of beat four, tapped as a sixteenth (step=16n). A sixteenth is even within its eighth, so it falls where the swung eighth does: it leans." about=&hat
&beatNote label="The walk is on the beats, step=4n: the beats never move, however hard the swing. Nor does the pedal hat on two and four." about=(&bassline &pedal)
\`\`\`

The ii–V–I is jazz's cadence, the V–I of [Chords](chords.md) with one more chord to lead into it, and a great many standards are made of little else.
\`&bassline\` reads [the chord in force](../docs/language/tables.md#the-chord-in-force), as an arpeggio does: root, third and fifth, then a note a semitone below the next chord's root, which is what makes the line seem to walk somewhere.

## What leans, and what doesn't

The piano comps on the swung eighths: a shell of the chord, its third and its seventh, on the and of two and on four.
The head is in quarters, a pair of eighths in a beat as \`[a b]\` and a triplet as \`[a b c]\`: the pair leans, the triplet stays in its beat, even, since a triplet divides the beat and not the eighth.

\`\`\`cells
&comp over=&harm step=8n ~ ~ ~ [1,3] ~ ~ [1,3] ~
&head over=&key step=4n ~ [1 3] 5 [4 3] [2 3] 4 [6 4 3] 1 2@2 ~ [0 2] 4 [3 2 1] 0@2
&compNote label="The and of two is a second eighth: it leans late with the swing. Four is a beat: it stays." about=&comp
&headNote label="[1 3] is a pair of eighths in a beat: the second leans. [6 4 3] is a triplet in a beat: three even thirds, whatever the swing." about=&head
\`\`\`

To **comp** is to accompany, chords dropped in where they push the soloist along; the **head** is a jazz tune's melody, played before and after the solos.
At 2/3 the two ways of dividing a beat meet: the late eighth falls exactly where the third note of a triplet does.
That is why this share is called the triplet swing, and why the slider's other settings make the two rub against each other.

## The sound

\`\`\`cells
&bassV from upright_bass
&keys s=sine loop=C4 env=&(map=adsr .005 .3 .2 .2)
&horn s=saw loop=C4 lpf=1600 room=.3 env=&(map=adsr .02 .15 .6 .12)
&out map=sample [&groove, &bassline * &bassV * .6, &comp * &keys * .3, &head * &horn * .4]
\`\`\`

Try the slider at 1/2: the notes are the same and the jazz is gone.
Try 3/4, the dotted rhythm of a march.
Then speed the tempo up to 240 and bring the share down towards .6: fast players swing less, and you can hear why.
Try \`~ [1,3] ~ [1,3] ~ [1,3] ~ [1,3]\` for \`&comp\`, a chord on the and of every beat, so every one of them is late.

Swing a level finer and it is funk's: [Funk: the sixteenths lean](funk.md) leans the sixteenths, lightly, and leaves the eighths straight.
Next, [Advanced meter](advanced-meter.md) has a bar with a group of three in it, which swing leaves alone.
Every form a swing can take is under [Meters](../docs/language/time.md#meters).
`,sympathy:`---
title: "Sympathy: resonators that answer"
tags: [tutorial, sound, physics]
tier: 7
description: A struck fork sets its twin singing, and a harp's strings answer a flute they are never plucked by.
trim: 0.169
---

\`\`\`cells
&coupleNote label="couple=&forkB: the two forks share a table, and coupling= says how strongly; only &forkA is struck." about=(&forkA &forkB)
&exciteNote label="excite=&send: the flute's sound drives the strings, which ring where it meets their notes." about=&strings
&bar from bar &tempo
&tempo step=72bpm
&key from diatonic(mode=minor) &tonic
&tonic A

&hits step=1m/2 0
&tune over=&key step=4n 4 ~ 2 ~ 0@2 ~@2 2 4 7 ~ 4@4

&forkA body=fork loop=A4 ring=8 hard=.35 board=none couple=&forkB coupling=.08 0
&forkB body=fork loop=A4 ring=8 hard=.35 board=none 0
&flute s=tri loop=C4 env=&(map=adsr .05 .3 .6 .4)
&played [&tune * &flute * .2]
&send [&played * .2]
&strings body=wire loop=A2 ring=4 board=none excite=&send 0 7 12 19

&out map=sample [&hits * &forkA * .4, &forkB * .4, &played, &strings * .3]
\`\`\`
`,tape:`---
title: Tape Machine
tags: [genre:electronic, genre:ambient, sound, stereo, tape]
description: "A tape loop on a machine that turns: it spins up from rest, the pitch gliding up with it, and wows gently."
trim: 3.22
---

\`\`\`cells
&click, &thump from envelopes
&capstanNote label="Hold the capstan with your finger: a tape stop, the pitch diving; let go and it spins back up." about=&bar
&slackNote label="The hats ride a slack belt, dragging behind." about=&hats
&springEndNote label="At the end the spring gives out and the tape stops for good." about=&bar
# Tape Machine — the meter is the capstan: a motor (spinning up from rest), a little wow (its
# speed swings 0.55 times a second), varispeed=1 (pitch follows speed, as on tape), and a spring
# that holds for 40 s, then gives out: a tape stop. The hats ride a slack belt: they lag, then swing.
&bar meter("4/4") step=&tempo motor=1.4 mass=1 friction=.3 wow=.012 wind=40 varispeed=1
&tempo step=78bpm
&minor scan(2 1 2 2 1 2 2) label="{mode} on {tonic}"
&loop over=&minor step=8n label="the loop" 4 ~ 2 0 ~ 2 4 7@2 ~ 6 4 2 ~ 4@2 -1 ~
&chords over=&minor step=1m label="i · VI" [0,2,4,6] [-2,0,2,4]
&hats step=8n belt=30 mass=1.5 label="the hats, on a slack belt" ~ 0 ~ 0 ~ 0 ~ 0
&kick step=4n 0 ~ 0 ~

&keys pan=.375 s=tri loop=D4 lpf=2200 room=.4 delaytime=&bar*4/3 delay=.3 delayfeedback=.4 env=&(map=adsr .004 .5 .3 .4)
&pad s=saw loop=D3 lpf=700 room=.6 env=&(map=adsr 1 1 .8 2)
&hh seed=0 pan=.6 s=white hpf=7000 env=&click
&bd s=sine loop=D1 pitch=0..16 * &(map=adsr 0 .05 0 0) env=&thump

&out map=sample [&loop * &keys * .16, &chords * &pad * .05, &hats * &hh * .1, &kick * &bd * .5]
\`\`\`
`,telegraph:`---
title: "Telegraph: a text keyed in Morse"
tags: [tutorial, sound]
tier: 8
description: "International Morse code from the library: each letter a cell of dits and dahs, spelled at the ITU's timing, a unit one step."
trim: 1.97
---

\`\`\`cells
&morseNote label="Type a text in capitals and it's keyed: a dit one step, a dah three, letters three steps apart, words seven (a / between them), over and over." about=&key
# The code is a fragment of the library (morse): &morse, a table of one cell per character,
# and &morseNames, its characters in order. spell(…) plays each character's cell at its own
# length, then a rest; step= is the speed, 10 units a second about 12 words a minute.
&morse, &morseNames from morse
&key step=free(10, 4..30) label="the text, keyed" spell(free("CQ/CQ/DE/CELLS/"), &morse, &morseNames)
&tone s=sine loop=700 env=&(map=adsr .004 .02 1 .008)
&out map=sample [&key * &tone * .3]
\`\`\`
`,testtones:`---
title: Test Tones on Tape
tags: [genre:experimental, genre:electronic, genre:ambient, sound, tape]
description: "For the test bench, in the spirit of Hainbach: old sine generators, a beeping oscillator and a noise sweep, all onto worn tape."
trim: 8
---

\`\`\`cells
&generatorNote label="Old sine generators holding drifting tones on a harmonic dial." about=(&drones &dial &drift)
&beepNote label="A beeping test oscillator." about=&beeps
&swellNote label="Swells from a noise sweep." about=&swells
&wornNote label="Seven seconds of worn tape that hardly erases; hiss, print-through, dropouts. Everything piles up into ghosts." about=&loop
&wanderNote label="Three heads, two of them wandering." about=(&first &second &third)
&reelNote label="Hold the reel to bend it all; at the end the motor dies, and the tape stops." about=&reel
# Test Tones on Tape — an original. The tape (&loop) records the bench (&bench, a mix): 7 tape-
# seconds that keep 84% each lap (erase=.16), worn (tone=), driven, hissing, printing through,
# dropping out. Two heads wander (flying heads). The reel is a motor with wow; its spring
# (wind=) gives out after two and a half minutes: the tape stop is the ending. &scope, the test
# bench's oscilloscope, shows what goes on the tape and what two of its heads read back.
&reel step=60bpm motor=1 mass=1.4 friction=.2 wow=.025 wind=150 0
&bar from bar &tempo
&tempo step=60bpm
&dial map=ratios 1 1.5 2 2.25 3 3.75 4.5 6 8 label="the dial: a harmonic series, on 110 Hz"
&drones over=&dial step=1m label="the sine generator: long tones" 0 ~ [1,4] ~ 2 [0,5] ~ 3 ~ [2,6] ~ ~
&drift ramp loop=.031 0 .08 0 -.11 0
&beeps seed=7036520198142829 over=&dial step=8n label="the test oscillator" 7? ~!3 8?.7 ~!4 6? ~!6
&swells step=1m/2 label="the noise sweep" 0 ~ ~ 0
&sweep ramp loop=.0625 .05 1 .2 .05

&gen s=sine loop=110 env=&(map=adsr 2 1 .9 3)
&osc s=sine loop=110 env=&(map=adsr .005 .18 0 .1)
&noise seed=0 s=pink lpf=200..3000 * &sweep lpq=8 env=&(map=adsr 3 2 .7 4)
&bench [(&drones + &drift) * &gen * .16, &beeps * &osc * .06, &swells * &noise * .12]

&send [(&drones + &drift) * &gen * .00896, &beeps * &osc * .00126, &swells * &noise * .00504]
&loop step=&reel write=&send length=7 erase=.22 tone=1900 drive=.55 hiss=.004 print=.03 printgap=.7 dropout=.25 label="the tape: seven seconds, worn"
&scope scope=split label="the oscilloscope: the bench, the first head, the far one" &bench &first &third
&first read=&loop at=1.1 label="head 1"
&second read=&loop at=2.9 wander=.06 wanderhz=.13 label="head 2, wandering"
&third read=&loop at=5.3 wander=.15 wanderhz=.07 label="head 3, wandering further"

&out map=sample [&bench * .35, &first * .5, &third * .45] [
                                  &bench * .35, &second * .5, &third * .45]
\`\`\`
`,tines:`---
title: Cell Tines
tags: [genre:electronic, diatonic, FM, sound, stereo]
description: "FM, after the DX7: an electric piano, bells and a punchy bass, all made by frequency modulation."
trim: 1.47
---

\`\`\`cells
&pianoNote label="An electric piano of two pairs: a body at 1:1, a tine at 14:1 that barks on the attack." about=(&body &tine)
&bellNote label="Bells at 3.5:1." about=(&tune &bell)
&bassNote label="A punchy FM bass." about=(&fmbass &low)
&indexNote label="Each brightness is an index under an envelope: bright on the attack, mellowing as it rings." about=(&body &tine &bell &fmbass)
&chordNote label="Fmaj7 · Em7 · Dm7 · Cmaj7." about=&comp
# Cell Tines — frequency modulation: a modulator (a voice with ratio=) swings its carrier's
# frequency (fm=&op) by index × its own frequency. Whole-number ratios sound harmonic
# (pianos, basses), others not (bells). The index moves: index=lo..hi * &envelope.
&bar from bar &tempo
&tempo step=free(84bpm, 60..110)
&major scan(2 2 1 2 2 2 1)
&chord [0,2,4,6]@3 [0,2,4,6] ~@2 [0,2,4,6]@2                    # a seventh chord, in its rhythm
&comp over=&major step=8n label="the piano: Fmaj7 · Em7 · Dm7 · Cmaj7" &chord^3 &chord^2 &chord^1 &chord
&tune over=&major step=8n label="the bells" ~@2 9 11 12@4 ~@2 11 9 8@4 ~@2 7 8 9 8 7 5 4@4 ~@4
&low over=&major step=4n -11 ~ -11 -10 -12 ~ -12 -11 -13 ~ -13 -12 -14 ~ -14 -10

&m1 s=sine ratio=1
&m2 s=sine ratio=14
&m3 s=sine ratio=3.5
&m4 s=sine ratio=1
&body s=sine loop=C4 fm=&m1 index=.3..2.6 * &(map=adsr .002 .9 .3 .6) room=.3 env=&(map=adsr .002 1.6 .35 .8)
&tine pan=.33 s=sine loop=C4 fm=&m2 index=0..2.2 * &(map=adsr .001 .1 0 .1) env=&(map=adsr .001 .45 0 .3)
&bell oneshot=1 pan=.38 s=sine loop=C5 fm=&m3 index=.8..6 * &(map=adsr .001 1.4 .15 1.2) room=.5 delaytime=&bar*4/3 delay=.3 delayfeedback=.35 env=&(map=adsr .002 3 0 2.5)
&fmbass s=sine loop=C2 fm=&m4 index=.6..5 * &(map=adsr .001 .18 .15 .1) env=&(map=adsr .003 .4 .5 .1)

&out map=sample [&comp * &body * .055, &comp * &tine * .03, &tune * &bell * .12, &low * &fmbass * .35]
\`\`\`
`,tone:"---\ntitle: \"A tone: one note, one voice\"\ntags: [tutorial, sound]\ntier: 1\ndescription: \"The smallest piece that sounds: a note every second, played by a sine on A4.\"\ntrim: 0.783\n---\n\n[An oscillator](oscillator.md) was a sound with nothing to start or stop it.\nMusic is notes: a sound that starts, lasts a while and stops, then the next.\nIn cells a note takes three cells, each with one job: what to play (a melody), what it sounds like (a voice), and where it is heard (the sound card).\nKeeping them apart is what lets one melody be played by any voice, and one voice play any melody.\n\nThe first block is a note about the piece, and the melody:\n\n```cells\n&toneNote label=\"Three cells make a sound. A melody (&note: step=1, a step a second, its 0 the voice's own note), a voice (&voice: a sine, on A4) and the sound card (&out), which plays the melody through the voice.\" about=(&note &voice &out)\n\n&note step=1 0\n```\n\nA cell with only a `label=` is a note to the reader: it plays nothing, and the graph shows it beside the cells its `about=` names ([Names and notes](../docs/language/display.md#names-and-notes)).\n`&note` is the melody.\nWhat follows its attributes is its **braid**, its steps: here one step, `0`.\n[`step=1`](../docs/language/time.md#step-and-loop) moves it one step a second, so it plays its `0` once a second, again and again.\nA number in a melody is a pitch measured from the voice's own note, so `0` is the voice's note itself.\n\n```cells\n&voice s=sine loop=A4\n```\n\n`&voice` is the voice: [`s=sine`](../docs/language/sound.md#voices) is its source, a sine wave, the plainest sound there is, one frequency and nothing above it.\nA sound parameter such as `s=` is what makes a cell a voice, and a voice's `loop=` is its pitch, A4, as the oscillator's was.\n\n```cells\n&out map=sample postgain=.5 [&note * &voice]\n```\n\n`map=sample` makes `&out` [the sound card](../docs/language/mix.md#the-sound-card): what it holds is turned into samples for the speakers.\nThe brackets hold its **mix**, and `&note * &voice` is the melody acting on the voice: the voice plays the melody's notes, at the melody's pitches.\n`postgain=` is the card's master, a gain on everything it plays: `.5` is half (about −6 dB), and left out it is 1.\nHow loud the piece is beside the others in the library is the loudness check's to say, not yours: it writes its gain into the file's frontmatter, `trim:` ([Display](../docs/language/display.md#loudness-the-loudness-checks-trim)).\n\nTry `step=2` or `step=.5`, `s=saw` or `s=square` (brighter, buzzier waves), or a `7` in place of the `0`, seven semitones up.\nNext, [Rests, holds and repeats](rests.md) gives the one note a rhythm.\nMore on the sound card and the mix in [Mixes and the sound card](../docs/language/mix.md), on voices in [Sound](../docs/language/sound.md).\n",transpose:'---\ntitle: "Key and mode: one theme, two wheels"\ntags: [tutorial, genre:classical, modal, diatonic, harmony]\ntier: 3\ndescription: One theme, read through a mode and a key.\ntrim: 0.844\n---\n\nTiers 1 and 2 counted a melody in semitones, all twelve of them.\nMost music uses fewer: a **scale** picks some of the twelve, seven as a rule, and a tune moves among those.\nWhich steps the scale takes is its **mode**, the note it starts from is its **tonic**, and the two together are the **key**.\nIn cells a scale is a **table**, a list of notes that a melody\'s numbers look themselves up in, so the tune is written once and the key can change under it.\n\n```cells\n&turnNote label="Turn either, and the theme follows." about=(&key &mode)\n# The mechanism on its own: a theme read through two wheels.\n# Change shift= on &key or &mode — the theme follows.\n&bar from bar &tempo\n&tempo step=96bpm\n&swell from envelopes\n\n```\n\nThe first lines are a note, two comments and the clock; `&swell` is an envelope of the library\'s, as `&pluck` was in [Filters and effects](effects.md).\n\n## Two tables, one over the other\n\n```cells\n&key label="key: **{tonic}**" shift=2 size=1.5                # the 12, turned two: D. Turning it transposes\n&mode label="{mode} on {tonic}\\n{notes}" over=&key scan(2 2 1 2 2 2 1) shift=1   # turned one: it walks the modes\n```\n\nNeither cell is played: a tune reads through them.\n\n`&key` writes no steps, and a cell without any holds the twelve semitones of the octave, `0` to `11`.\n[`shift=2`](../docs/language/tables.md#turning-a-table) turns it by two, so it starts on `2`, D (the voice below is tuned to C).\nTurning the twelve moves everything read through them by as many semitones: that is **transposing**.\n\n`&mode` picks seven of them.\n[`scan(2 2 1 2 2 2 1)`](../docs/language/braid.md#generators) lists the distances from each note to the next and adds them up, 0 2 4 5 7 9 11: the pattern of whole and half steps that [Semitones](semitones.md) found in the major scale.\n[`over=&key`](../docs/language/tables.md#reading-through-a-table) says what those numbers count in, entries of `&key`, so the scale starts on D.\nIts own `shift=1` begins the pattern one step along, 2 1 2 2 2 1 2.\nThe seven notes stay D major\'s, but home is now the second of them, E, and the pattern from there is another mode, **dorian**.\n\nTurned from 0 to 6, `&mode` gives the seven modes of the major scale, each with its home a note further up:\n\n| `shift=` | mode | home, over a key on D |\n|---|---|---|\n| 0 | major (ionian) | D |\n| 1 | dorian | E |\n| 2 | phrygian | F♯ |\n| 3 | lydian | G |\n| 4 | mixolydian | A |\n| 5 | minor (aeolian) | B |\n| 6 | locrian | C♯ |\n\n`size=` draws a cell larger in the graph, and the words in braces in a label are filled in from the cell as it stands, so the label renames itself when the key turns ([Names and notes](../docs/language/display.md#names-and-notes)).\n\n```cells\n&fixed label="fixed for a piece, in one line: {mode} on {tonic}" scale(dorian, E)   # the same seven notes: a key and a mode in one, the tonic its argument\n```\n\nMost pieces keep one mode, and need one line for both: [`scale(dorian, E)`](../docs/language/tables.md#scales-by-name) is a mode by its name on a tonic by its name, the same seven notes as the two cells above.\nNothing reads `&fixed` here; it stands beside them for you to compare.\n\n## The theme\n\n```cells\n&theme label="the theme: {notes}" show=notes over=&mode step=4n 0 2 4 7 4 2 0@2\n\n```\n\nA number in `&theme` is now a **degree**, a place in the scale: `0` is home, `2` the third note, `4` the fifth, and `7`, past the seventh note, home an octave up ([Degrees and tables](../docs/language/foundations.md#degrees-and-tables)).\nFollow the `2` down: in `&mode`, turned by one, the third entry is 5; in `&key`, turned by two, the entry 5 is the semitone 7, a G.\nThe whole theme is E G B E, and back.\n[`show=notes`](../docs/language/display.md#show) has the graph write those names on it.\n\n```cells\n&flute s=tri loop=C4 room=.3 env=&swell\n&mix map=sample [&theme * &flute]\n```\n\nTry `shift=3` on `&key`: the same tune a semitone higher.\nTry `shift=0` on `&mode`: the tune now starts on D, and its third is wider, major where it was minor.\n\nTo compare modes on one home, read `over=&fixed` in the theme, and change the name there.\nThis theme touches only the first, third and fifth notes, which dorian, minor and phrygian share, so give it more to walk through first: `0 1 2 4 5 4 2 1`.\nThen `scale(minor, E)` lowers its sixth note, and `scale(phrygian, E)` its second as well.\n\nNext, [Motifs and reuse](twinkle.md) builds a tune from pieces of itself.\nMore on keys in [The mode and the key](../docs/language/foundations.md#the-mode-and-the-key), and on every scale cells knows in [Tables](../docs/language/tables.md#scales-by-name).\n',twelve:`---
title: "Twelve-eight: the lean of three"
tags: [genre:blues, rhythm]
description: "A slow blues in 12/8, four beats of three eighths: swing leans nothing here, so a bend leans each three, long, short, short."
trim: 1.04
---

12/8 is a compound meter: four beats a bar, each a dotted quarter of three eighths, and its bpm counts the beats.
Swing leans pairs, and keeps a group of three even (decision 071): \`swing=8n:2/3\` on 12/8 leans nothing, and says so.
A three leans by a bend instead (decision 080): \`bend=8n:&lean\` gives the eighths the table's numbers as their lengths, in turn, so \`&lean 4 3 3\` plays each three long, short, short, and every beat keeps its length.
Its depth, after a second colon, is a slider: 0 even, 1 as written, 2 the lengths squared (16 : 9 : 9).

\`\`\`cells
* from style=&bluesShuffle
&leanNote label="A lean of three: the eighths of each beat take the lengths 4, 3 and 3, long, short, short; the beats never move. Its depth: 0 even, 1 as written, 2 twice as far." about=&lean
&bar meter("12/8") step=&tempo bend=8n:&lean:free(1, 0..2)
&tempo step=free(60bpm, 45..80)
&lean 4 3 3
\`\`\`

## The band

The drums are the library's 12/8 bar (\`twelve_eight_drums\`): the kick on one and three and the snare on two and four, tapping the beats (\`step=beat\`), and the ride on every eighth, the first of each three the loudest.
The harmony is the library's twelve-bar blues (\`twelve_bar\`), in C mixolydian, every chord a seventh.
The bass is the motif \`shuffle\`, the library's slow blues line in 12/8, read over the chord in force rather than the key: root, fifth, seventh, octave, and back.
The piano plays the chord on every eighth, the slow blues' triplets, and leans with the ride.

\`\`\`cells
&kick, &backbeat, &hat, &groove from twelve_eight_drums
&key from diatonic(mode=mixolydian) C
&harm from twelve_bar &key
&bassline from shuffle &harm
&comp over=&harm step=8n [1,2,3]
&shuffleNote label="shuffle, read over the chord (&harm): 0 2 3 4 is the root, the fifth, the seventh and the octave, long and short over each beat." about=&bassline
&compNote label="The chord on every eighth: under the bend each three is long, short, short." about=(&comp &hat)
\`\`\`

## The sound

\`\`\`cells
&bassV from upright_bass
&keys s=tri loop=C4 env=&(map=adsr .005 .25 .2 .2)
&out map=sample [&groove, &bassline * &bassV * .6, &comp * &keys * .2]
\`\`\`
`,twinkle:'---\ntitle: "Motifs and reuse: Twinkle Twinkle"\ntags: [tutorial, genre:classical, genre:folk, diatonic, motifs]\ntier: 3\ndescription: Twinkle Twinkle from three motifs, one of them read a step up the scale, in solfège.\ntrim: 0.568\n---\n\nA tune is seldom new from end to end.\nIt is made of short figures, **motifs**, that come back, as they were or a little changed, and an ear that has heard one before follows it the second time.\n*Twinkle Twinkle Little Star* has six lines and only three motifs, one of them another moved up a step.\n\n```cells\n# Three motifs make the whole tune. The middle line is &down again,\n# a step up the scale: &down^1.\n&bar from bar &tempo\n&tempo step=96bpm\n&swell from envelopes\n&key label="{mode} on {tonic}" scale(major)                 # C major\n\n```\n\nThe key is one line, C major: [`scale(major)`](../docs/language/tables.md#scales-by-name) with no tonic named is on C.\nWhat reads through it counts in degrees, as [the theme of the last piece](transpose.md) did.\n\n## Three motifs\n\n```cells\n&up label="*twinkle twinkle, little star*" 0 0 4 4 5 5 4@2                    # twin-kle twin-kle lit-tle star\n&down label="*how I wonder what you are*" 3 3 2 2 1 1 0@2                  # how I won-der what you are\n&mid label="*up above the world so high*" &down^1                # up a-bove the world so high\n```\n\n`&up` and `&down` are braids with no rate and no table of their own: material, which plays nothing until a line uses it.\n`&up` goes home, home, fifth, fifth, sixth, sixth, fifth; `&down` walks from the fourth degree back home.\n\n`&mid` is `&down` again.\n[`^1`](../docs/language/braid.md#operations-degrees-and-inversion) moves a cell one degree up the table it is read through, so `3 3 2 2 1 1 0` becomes `4 4 3 3 2 2 1`.\nMoved so, it stays in the key: `&down` is F F E E D D C and `&mid` G G F F E E D, where the step from F to E is a semitone and the one from G to F is two.\nSeven semitone numbers with 2 added to each would have kept the distances and left the key, with an F♯ in it.\nA motif repeated a step higher or lower like this is a **sequence**, one of the oldest ways there is to go on with a tune.\n\n```cells\n&tune over=&key step=4n show=do &up &down &mid!2 &up &down         # show=do: in solfège, motifs and all\n\n```\n\nA cell named among a line\'s steps is **spliced** in: it plays its steps there, at the line\'s rate and through the line\'s table ([Cells](../docs/language/cell.md)).\nSo `&tune` is the whole song, and its form can be read off it: `&up &down`, a middle of `&mid` twice, and `&up &down` again, twelve bars.\nChange a note of `&up` and it changes in both places.\n\n`show=do` has the graph write the notes in **solfège**, the singer\'s names: do do sol sol la la sol.\n\n## The bass\n\n```cells\n&bu 0 0 3 0\n&bd 3 0 4 0\n&roots over=&key step=2n &bu &bd &bu^1!2 &bu &bd       # the bass moves the same way\n\n```\n\nThe bass is built the same way, a note every half bar: two motifs, and `&bu^1!2`, the first of them a degree up and played twice.\nIt makes the same move as the tune in the same bars, so the middle of the song leans away from home in both.\n\n```cells\n&lead s=tri loop=C5 env=&swell\n&bass s=sine loop=C3 env=&(map=adsr .005 .5 .5 .1)\n&mix map=sample [&tune * &lead, &roots * &bass * 0.8]\n```\n\nTry `scale(minor)` on `&key`: the third and the sixth drop a semitone, in the tune and the bass alike, and the motifs are as they were.\nTry `scale(major, G)`, another home.\nTry `&down^-1` for `&mid`, a step down instead of up, or `&down` with no `^` at all, to hear what the step was doing.\n\nNext, [Chords and a progression](chords.md) plays several degrees at once.\nThe other ways to change a motif, backwards, upside down and in pieces, are in tier 5, [Mirrors](mirrors.md); a library of them to start from is in the fragments, [Hook](../fragments/motifs/01-hook.md) the first.\n',twovoices:`---
title: "Two voices: a mix"
tags: [tutorial, sound]
tier: 1
description: "One tune, played by two voices at once: a sine on top and a saw three octaves below it, quieter."
trim: 0.8
---

One melody can be played by more than one voice at once: what the sound card holds is a **mix**, and its voices sound together, each as loud as its gain ([The algebra of a mix](../docs/language/mix.md#the-algebra-of-a-mix)).
Here a tune is played high, on a sine, and three octaves lower, on a saw, quieter.

\`\`\`cells
&twovoicesNote label="A chord in the brackets is a mix: the sound card plays what is in it at once. * .5 and * .25 are gains: how loud each voice is in the mix." about=&out
&tagsNote label="tags= groups cells in the graph, the first tag naming the group: both voices sit in one, the tune beside them." about=(&lead &bass &tune)

&tune tags="melody" step=3 0 4 7 4 0 4 7@2 5 9 12 9 5 9 12@2   # a tune
\`\`\`

The tune moves three steps a second, up and down the notes of two chords: \`0 4 7\` is C E G, the C major triad, and \`5 9 12\` is F A C, the F major triad.
A **triad** is a note with the third and the fifth above it, and these two are the first chords most songs use.

\`\`\`cells
&lead tags="voices" s=sine loop=C5
&bass tags="voices" s=saw loop=C2
\`\`\`

\`&lead\` is a sine on C5, \`&bass\` a saw on C2 (every wave there is: [Voices](../docs/language/sound.md#voices)): three octaves below, so the same numbers sound at an eighth of the frequency.
A saw is rich where a sine is plain: above its note it carries every whole multiple of it (its **harmonics**), which is why it sounds buzzy, and why a bass on a sine would be hard to hear.
\`tags=\` groups cells in the graph: the two voices sit in one group, the tune in another.

\`\`\`cells
&out map=sample [&tune * &lead * .5, &tune * &bass * .25]
\`\`\`

The comma in the brackets separates the mix's members: \`&tune * &lead * .5\` and \`&tune * &bass * .25\` sound at once, the saw at half the sine's gain: its harmonics lie where the ear is keenest, so it sounds louder than its gain says.

Try another tune for the bass: give it a cell of its own, \`&low step=3 0 ~ ~ ~ 5 ~ ~ ~\`, and write \`&low * &bass\` in its place.
Try \`loop=C3\` for the bass, or \`* .5\` for both.
Next, [Steps](steps.md) puts all of tier 1 together in a whole tune.
More on mixes in [Mixes and the sound card](../docs/language/mix.md), on tags in [Display](../docs/language/display.md).
`,variations:`---
title: "Variations: a subject and its copies"
tags: [tutorial, motifs, counterpoint]
tier: 5
description: "One subject entered three times, as a fugue begins: as it is, a fifth up with its leap bent (a tonal answer), and an octave down with its last note held. Each entry after the first is a copy of the subject, written as what changes."
trim: 2.35
---

\`\`\`cells
&copyNote label="base=&subject makes a cell a copy of &subject. = keeps a step as it is there, a value changes it, =!n keeps n of them and =@n keeps one held n; base=&subject^$7 is the copy a fifth up." about=(&answer &low)
&bar from bar &tempo
&swell from envelopes
&tempo step=free(andante)

&subject 0 -1 0@2 -5@2 -4@2 0 -1 0 2 -5@4
&answer base=&subject^$7 =!3 0@2
&low base=&subject^$-12 =!9 =@8

&alto step=16n &subject ~@36
&soprano step=16n ~@16 &answer ~@20
&bass part=bass step=16n ~@32 &low

&flute s=tri loop=C5 env=&swell
&reed s=tri loop=C4 env=&swell
&cello s=saw loop=C3 lpf=1200 env=&swell
&out map=sample [&soprano * &flute * .3, &alto * &reed * .3, &bass * &cello * .25]
\`\`\`
`,voice:`---
title: "A voice: a source and an envelope"
tags: [tutorial, sound]
tier: 2
description: "Four voices, each a source and an envelope: a pluck, a swell, a bass and a breath."
trim: 2.62
---

Two instruments playing the same note at the same loudness still sound different.
Part of it is the wave, how strong each of its harmonics is; as much is how the note's loudness moves, from its start to its end: a plucked string is loud at once and dies away, a bowed one swells.
That movement is the note's **envelope**.
A voice in cells is the two together: a source, \`s=\`, and an envelope, \`env=\`.

\`\`\`cells
&sourceNote label="s= is the source: sine, tri, saw, square, pulse, or a noise (white, pink, brown); loop=C4 is its note." about=(&pluck &pad &low &air)
&envNote label="env= is its volume on every note: map=adsr, attack, decay and release in seconds, sustain a level. Written where it is used, &( … ) is a cell without a name." about=&pluck
&bar from bar &tempo
&tempo step=free(moderato)

&tune step=8n 0 4 7 12 7 4 0 ~ 2 5 9 14 9 5 2 ~
&line step=2n 7 9 5 7
&bass part=bass step=4n 0 0 7 0 2 2 9 2

\`\`\`

The clock is [the last piece's](clock.md), a little faster: \`moderato\` is 108 to 120 beats a minute.
Over it run three lines: a tune in eighths, up and down the chord of C major and then of D minor; a slow line in half notes; and a bass in quarters.
Four voices play them.

\`\`\`cells
&pluck s=tri loop=C4 env=&(map=adsr .005 .3 .1 .2)        # quick to start, quick to fade: a pluck
&pad s=saw loop=C4 env=&(map=adsr .5 .3 .6 .8)            # slow in, held, slow out: a swell
&low s=square loop=C2 env=&(map=adsr .005 .25 .5 .1)
&air s=pink env=&(map=adsr .3 .2 .5 .6)                   # a noise: no note of its own
\`\`\`

[\`map=adsr\`](../docs/language/sound.md#envelopes-env-and-pitch) makes a cell an envelope, and its four numbers are its shape:

- **attack**, the seconds from silence to full;
- **decay**, the seconds from full down to the sustain;
- **sustain**, the level it holds at for as long as the note lasts, from 0 to 1;
- **release**, the seconds it takes to fall silent once the note has ended.

So \`&pluck\` is at full in 5 milliseconds and heading down to a tenth over the next .3 s, and \`&pad\` takes half a second to arrive and .8 s to leave, each note running into the next.
\`&( … )\` is a cell written where it is used, with no name ([Cells](../docs/language/cell.md)); an envelope several voices share gets a line and a name of its own.

The sources are four of the [built-in waves](../docs/language/sound.md#voices).
\`tri\` is soft; \`saw\` has every harmonic, and is bright; \`square\` has only the odd ones, and sounds hollow.
\`pink\` is **noise**: every frequency at once, the low ones stronger, so there is no note to hear, and \`&air\` has no \`loop=\`.
It sounds like breath, or the sea.

\`\`\`cells
&out map=sample [&tune * &pluck * .3, &line * &pad * .06, &bass * &low * .12, &line * &air * .04]
\`\`\`

\`&line\` is played by two voices, the pad and the breath, as [Two voices](twovoices.md) did: the noise gives the pad its air.

Try swapping two envelopes, the pad's on the pluck and the pluck's on the pad: the waves stay, and yet the instruments seem to trade places.
Try a sustain of \`0\` on \`&low\`, or \`s=white\` for the breath.
Next, [Filters and effects](effects.md) shapes a voice after its source.
Waves built by hand are in tier 6, [Sound: voices, waveforms, envelopes](waveforms.md); every sound parameter is in the [reference](../docs/language/reference.md#parameters).
`,waltz:`---
title: "Viennese waltz: oom-pah-pah"
tags: [genre:classical, tonal, rhythm]
description: "A waltz in G: oom on one, pah-pah on two and three, a flute above."
trim: 0.536
---

\`\`\`cells
* from style=&waltz
# scan(28 37 35) pulls beat 2 early: short – long – long
&bar scan(28 37 35) step=&tempo
&tempo step=free(168bpm, 140..200)
&tune over=scale(major, G) step=4n 2 4 7 7@2 6 5@2 4 1@3 1 4 6 6@2 5 4@2 1 0@3      # G major

# oom-pah-pah: motifs with no over= read through whoever plays them
&I 0 ~ ~
&V -3 ~ ~
&oom over=scale(major, G) step=4n &I!3 &V!4 &I
&i ~ [0,2,4]!2
&v ~ [-3,-1,1]!2
&pah over=scale(major, G) step=4n &i!3 &v!4 &i

&flute s=tri loop=C4 room=.4 env=&(map=adsr .03 .2 .6 .3)
&tuba s=sine loop=C2 env=&(map=adsr .005 .4 0 .1)
&strings s=square loop=C4 lpf=1200 room=.5 env=&(map=adsr .02 .15 .3 .2)
&mix map=sample [&tune * &flute, &oom * &tuba, &pah * &strings * free(.4, 0..1)]
&oompah scope=spectrum label="oom-pah: the bass and the chords, one tonal spectrum" &oom &pah
\`\`\`
`,waveforms:`---
title: "Sound: voices, waveforms, envelopes"
tags: [tutorial, genre:electronic, sound]
tier: 6
description: "Voices made of braids: square, triangle, saw and sine, with envelopes and a vibrato."
trim: 0.424
---

\`\`\`cells
# A voice is a cell looped at audio rate: one turn of its braid is one cycle
# of its waveform. Its pitch and its volume are cells too.
&bar from bar &tempo
&tempo step=100bpm
&tune over=scale(major) step=8n 0 2 4 7 4 2 0 ~ 4 5 7 9 7 5 4 ~
&roots over=scale(major) step=1m 0 3 4 0

&square label="square: two values, held" loop=C4 0 1                          # held, lerped to −1…1: a square
&tri label="triangle: the same, ramped" loop=C4 ramp 0 1                     # the same two values, ramped: a triangle
&sine label="sine: sin(12)" loop=C4 sin(12)                        # one cycle of a sine in 12 steps
&saw label="saw: 0…11, ramped on a helix of 12" loop=C2 ramp helix=12 env=&(map=adsr .04 .3 .6 .5)   # no braid: 0…11 of the grid, each cycle ramping on to 12 and falling at once: a saw — with its envelope

&curve 0 1 .3 -1
&shaped label="map=&curve: each value looked up in &curve" loop=262hz map=&curve 0 1 2 3   # 262 times a second: a C
&chip label="step=8k: a braid as samples, eight thousand a second" step=8k 1!2 -1!2    # 2000 Hz, square

&vibrato label="vibrato: ±0.3, gliding" ramp loop=5 0 .3 0 -.3 0         # a pitch, added, gliding
&pluck label="a volume, per note: edge holds its last value, 0, until the next note starts it again" ramp edge loop=&tune 1 .4 0 # a volume, one shape per note of &tune

# an instrument: a mix used like a voice — the saw, and a sine an octave below
&bass [&saw, &(loop=C1 sin(12)) * 0.6]

&mix map=sample [(&tune + &vibrato) * &pluck * &square,                    # try &tri or &sine
                                  &roots * &bass]
\`\`\`
`,worn:`---
title: Sound on a worn tape
tags: [tutorial, sound, tape]
tier: 8
description: A flute recorded onto a worn tape loop and played back by two heads, one of them wandering.
trim: 4
---

\`\`\`cells
&wornNote label="A tape that records a mix records its sound: tone= darkens it each pass, drive= saturates it, hiss= is its noise; print= a faint pre-echo printgap= ahead; dropout= brief gaps." about=&tape
&wanderNote label="wander= lets a head drift either way along the tape, wanderhz= times a second: a flying head." about=&far
&reel step=72bpm motor=1 mass=1 friction=.1 wow=.02 0
&bar from bar &tempo
&tempo step=72bpm
&key from diatonic(mode=minor) &tonic
&tonic D

&tune over=&key step=8n 0 ~ 4 ~ 7 ~!3 6 ~ 4 ~ 2 ~!3 0 ~ 1 2 4 ~!3

&flute s=tri loop=C4 env=&(map=adsr .02 .4 .3 .4)
&dry [&tune * &flute * .3]
&send [&dry * .3]
&tape step=&reel write=&send length=4 erase=.35 tone=2600 drive=.4 hiss=.005 print=.03 printgap=.6 dropout=.2
&near read=&tape at=1
&far read=&tape at=2.5 wander=.08 wanderhz=.15

&out map=sample [&dry, &near * .5] [&dry, &far * .5]
\`\`\`
`,zell:`---
title: Zelluläre Aktivität
tags: [genre:electronic, artist:Kraftwerk, diatonic, arrangement]
description: Zelluläre Aktivität — it builds, layer by layer, and ends.
trim: 1.59
---

In the manner of Kraftwerk, an original. Am – F – C – G, two bars each. The bass's octaves move through the chords by transposing (\`&oct^$-4\`: four semitones down, F); the arpeggio by moving its shape up the scale (\`&shape^5\`: the same shape on its sixth step), chromatic and diatonic side by side. A slow filter sweep over the arpeggio; a plain melody with echoes in time.

\`\`\`cells
&aufbauNote label="It builds, layer by layer: &lied reads the parts, eight bars a step." about=&lied
&progressionNote label="Am – F – C – G." about=(&bassline &arp)
&bassNote label="Bass: octaves, transposed (^n)." about=&bassline
&arpNote label="Arpeggio: one shape, read on the chord's step of the scale." about=(&shape &arp)
&melodyNote label="Melody: plain, with echoes in time (delaytime=&bar)." about=(&melody &lead)
&bar from bar &tempo
&tempo step=free(112bpm, 90..140)
&minor scan(2 1 2 2 1 2 2)                                   # A minor (the voices sit on A)

&oct tags="bass" 0 12 0 12 0 12 0 12                                     # Oktaven: a bar of eighths
&bassline tags="bass" step=&bassBar*2 label="Bass: Oktaven" &oct!2 &oct^$-4!2 &oct^$3!2 &oct^$-2!2   # A · F · C · G

&shape tags="arpeggio" 0 2 4 7                                               # a chord's tones, up (degrees)
&arp tags="arpeggio" over=&minor step=&arpBar*4 label="Arpeggio" &shape!8 &shape^5!8 &shape^2!8 &shape^6!8   # on A, F, C, G
&sweep tags="arpeggio" ramp loop=cycle(&bar)/4 .1 1 .1

&melody tags="melody" over=&minor step=&melodyBar label="Melodie" 4@2 2 1 0@4 5@2 4 2 4@4 2@2 1 0 1@4 6@2 4 3 4@4

&beat tags="beat" step=&beatBar &bd &sd &bd &sd
&ticks tags="beat" map=amp step=&ticksBar*4 .5 .2 .3 .2 .5 .2 .3 .6

&bass tags="bass" loop=A1 from zell_bass
&arpeggio tags="arpeggio" loop=A3 from zell_arp(cutoff=&sweep)
&lead tags="melody" loop=A4 from zell_lead(time=&bar)
&bd tags="beat", &sd tags="beat", &metal=tick tags="beat" from drumkit

# Aufbau: the sections the song stacks — eight bars (the progression) a step
&teile step=4n &beatBar &ticksBar &bassBar &arpBar &melodyBar
&lied over=&teile step=1m/8 laps=1 label="Aufbau: Klick · Bass · Takt · Arpeggio · Melodie · Pause · alles · Klick" 1 [1,2] [0,1,2] [0,1,2,3] [0,1,2,3,4] [2,3] [0,1,2,3,4] 1

&out map=sample [&ticks * &metal * .12,
                         &beat,
                         &bassline * &bass * .5,
                         &arp * &arpeggio * .18,
                         &melody * &lead * .3]
\`\`\`
`},Oc=Object.fromEntries(Ec.map(e=>{let t=Dc[e];if(t===void 0)throw Error(`examples/${e}.md is missing`);let n=Ra(t);if(`problems`in n)throw Error(`examples/${e}.md: ${n.problems.map(e=>`line ${e.line}: ${e.message}`).join(`; `)}`);return[e,{source:n.text,file:t}]})),kc=gc(yc),Ac=_c(yc),jc=[`meters`,`rhythms`,`fills`,`counts`,`guides`,`endings`,`bass`,`harmony`,`instruments`,`expression`,`modes`,`melodic`,`performers`,`stab`,`motifs`,`forms`,`sections`,`songs`,`bands`,`styles`,`modules`,`processors`,`laws`,`generators`,`codes`],Mc=Object.entries(Oc).flatMap(([e,t])=>Pa(t.source).flatMap(n=>{let r=n.slice(1),i=Ma(t.source,r);if(i===null)return[];let a=tc(i.split(`
`).filter(e=>!e.trim().startsWith(`*`)).join(`
`),{styles:kc,areas:Ac});if(!a?.explicit)return[];let o={id:`${e}/${r}`,text:i,association:a.association},s=[...a.problems,...cc(o)];if(s.length)throw Error(`examples/${e}.md, part &${r}: ${s.join(`; `)}`);return[o]})),Nc=[...jc.flatMap(e=>Cc(e)),...Mc],Pc=e=>Nc.filter(t=>t.association.some(t=>t.facet===e)),Fc=new Map([...xc.map(e=>[e.fragment.id,e.fragment.text]),...Nc.map(e=>[e.id,e.text])]),Ic=Object.entries(Oc).map(([e,t])=>[e,t.source]);new Map([...Ic,...Fc]),Nc.filter(e=>e.association.some(e=>e.facet===`section`)).map(e=>e.id),[...new Set(Nc.flatMap(e=>e.association.flatMap(e=>e.facet===void 0?[]:[e.facet])))],new Set(Nc.map(e=>e.id));let Lc=Cc(`styles`);function Rc(e){let t=e.braid.kind===`list`?e.braid.tokens.map(e=>e.atom.kind===`note`?e.atom.value:NaN):[];if(e.map?.kind!==`style`||t.length!==K.length||!t.every(Number.isFinite))throw Error(`styles: &${e.name} is not a style cell with a value on each axis`);if(!e.label)throw Error(`styles: &${e.name} has no label=, its display name`);if(e.step?.kind!==`rate`)throw Error(`styles: &${e.name} has no step= in bpm, its default tempo`);return{id:e.name,name:e.label,point:Object.fromEntries(K.map((e,n)=>[e,t[n]])),tempo:Math.round(e.step.perSecond*60*1e9)/1e9,...e.reach?{reach:{...e.reach}}:{}}}let zc=cs(Lc.find(e=>e.id===`styles`).text).cells.map(Rc);function Q(e){let t=zc.find(t=>t.id===e);if(!t)throw Error(`styles: no style ${e} (there are ${zc.map(e=>e.id).join(`, `)})`);return t.point}Q(`synthPop`),Q(`techno`),Q(`deepHouse`),Q(`ambient`),Q(`lofi`),Q(`funk`),Q(`bossaNova`),Q(`swingJazz`),Q(`electroSwing`),Q(`spooky`),Q(`kinderlied`),Q(`pop`),Cc(`instruments`),Object.fromEntries(G.map((e,t)=>[e.name,ur[t]])),[.../* @__PURE__ */ new Set([...Vs,...Hs,`third`,`dominant`])],Pc(`motif`),Pc(`form`);let Bc=.8;function Vc(e){return{width:e*.88,height:e*.42000000000000004,top:e*.38,bottom:e*Bc}}let Hc=e=>e*Bc,Uc=e=>Hc(e)+30,Wc=e=>Math.max(30,.6*Math.abs(e)),Gc=/* @__PURE__ */ new Set([`voice`,`is`,`env`,`midi`,`mix`,`braid`,`step`,`about`,`base`]),Kc=e=>!e.notes&&!Gc.has(e.port);new Set(Nc.filter(e=>e.association.some(e=>e.facet===`module`)).map(e=>e.id));let qc=/* @__PURE__ */ new Set([`lowpass`,`highpass`,`amp`]),Jc=e=>Yc(e)?.jacks??e.jacks,Yc=e=>e.module,Xc=e=>e.filter(e=>e.patched.length>0||e.knob!==null),Zc=e=>{let t=Vc(e),n=t.bottom-t.top;return{...t,side:n,length:2*n+t.width}},Qc=(e,t,n=`ring`)=>t<=1?e:n===`band`?Math.max(e,44*t*e/Zc(e).length):Math.max(e,44/Math.sin(.9*Math.PI/(t-1)/2));function $c(e,t){let n=Jc(e);return n?Qc(t,Xc(n).length,e.kind===`voice`?`band`:`ring`):t}let el=e=>$c(e,160*(hs(e)?e.cell.size:1)),tl=.15,nl={massRepel:1,netPull:1,placeLast:1,rowOrder:3,trial:250,starts:3,underWeight:.5,start:0,rowOrders:/* @__PURE__ */ new Map,uncross:1,repelRange:380,degreeRepel:.08,collidePad:34,straighten:.15,avoid:.6,contract:.75,partLength:.8,rankPull:.05,upPull:0,heightPull:0,sectionLoom:!1,loomRide:1,loomClear:!1,flatNets:0,upright:0,feedUnder:0,netLead:0,minRise:0,socketsAbove:!1,centre:.004,columnPull:.035,layerGap:130,linkDistance:120,meterRise:0,edgeClear:0,hangRoom:1,charge:-320,live:!0,spread:.5,kindRepel:.6,tagPull:.2,tagRepel:1.5,mux:.8,clusters:!0,seed:0,radius:e=>rl(e)};function rl(e){if(e.kind===`junction`)return 22;if(e.id.startsWith(`socket:`))return 40;let t=e.cell,n=!!e.cell?.kit&&!e.cell?.step,r=(e.kind===`voice`||n?86:e.depth===0?92:68)*(t?.size??1),i=t?.label?Math.min(220,t.label.length*5.5)/2:0,a=t?.frees?.length??0,o=a?24*Math.ceil(a/3):0,s=(e.kind===`voice`?160:128)*(t?.size??1),c=Jc(e)?$c(e,s):s,l=c>s?r+(c-s)/2:0;return Math.max(r,i,l)+(o?10+o*.55:0)}function il(e,t){return Math.min(.2,.08+.02*e.count)*t.contract*(e.muxed?t.mux:1-(1-(e.keep??1))*t.mux)}function al(e,t){let n=$(e,t);return n&&n.x!==void 0&&n.y!==void 0?{x:n.x,y:n.y}:void 0}let $=(e,t)=>e.byId.get(t)??e.junctions.get(t);function ol(e,t){let n=[...t].filter(t=>t.params.play===e.name).map(e=>({name:e.name,at:typeof e.params.at==`number`?e.params.at:0}));return{heads:n,length:typeof e.params.length==`number`&&e.params.length>0?e.params.length:Math.max(1,...n.map(e=>e.at))*1.25}}let sl=(e,t)=>e/t*360;function cl(e){let t=0,n=0;for(let r of e)t+=r.weight*Math.sin(r.angle-r.offset),n+=r.weight*Math.cos(r.angle-r.offset);return Math.hypot(t,n)<1e-9?null:Math.atan2(t,n)}let ll=(e,t)=>t===0?e.y+ml:e.y-fl-(t-1)*pl;function ul(e,t,n){let r=n>1?2*t/(n-1)-1:0;return{x:e.x+(t-(n-1)/2)*gl,y:e.y-_l+vl*r*r}}function dl(e,t,n){let r=e.y+ml+hl,i=(t,n)=>{let i=t&&t.y>r?e.x+(t.x-e.x)*(r-e.y)/(t.y-e.y):e.x+n*yl;return{x:Math.max(e.x-4*yl,Math.min(e.x+4*yl,i)),y:r}},a={meter:i(t,-1),select:i(n,1)};if(Math.abs(a.meter.x-a.select.x)<yl){let e=(a.meter.x+a.select.x)/2;return{meter:{x:e-yl/2,y:r},select:{x:e+yl/2,y:r}}}return a}let fl=58,pl=9,ml=26,hl=12,gl=26,_l=30,vl=8,yl=16;function bl(e,t,n=[],r=dl(e).meter){let i=(e,t,n,r,i,a)=>{let o=i.y<r?i.y+i.r:i.y-i.r,s=[n,{x:n.x,y:r},{x:i.x,y:r},{x:i.x,y:o}],c=s.slice(1).map((e,t)=>[s[t].x,s[t].y,e.x,e.y]);return{bulb:e,section:t,to:i.id,pieces:c,d:xl(a?s:s.slice(0,3))}};return[...n.map(t=>i(``,-1,r,ll(e,0),t,!!t.rise)),...t.flatMap((t,n)=>{if(!t.to.length)return[];let r=ll(e,n+1),a=t.to.reduce((e,n)=>n.y>e.y+1e-6||Math.abs(n.y-e.y)<=1e-6&&Math.abs(n.x-t.from.x)<Math.abs(e.x-t.from.x)?n:e),o=[a],s=[i(t.bulb,n,t.from,r,a,!0)],c=t.to.filter(e=>e!==a);for(;c.length;){let e={i:0,from:o[0],d:1/0};c.forEach((t,n)=>o.forEach(r=>Math.hypot(t.x-r.x,t.y-r.y)<e.d&&(e={i:n,from:r,d:Math.hypot(t.x-r.x,t.y-r.y)})));let[r]=c.splice(e.i,1),i=e.from;s.push({bulb:t.bulb,section:n,to:r.id,join:i.id,pieces:[[i.x,i.y,r.x,r.y]],d:xl([i,r])}),o.push(r)}return s})]}function xl(e){let t=`M${e[0].x.toFixed(1)},${e[0].y.toFixed(1)}`;for(let n=1;n<e.length-1;n++){let[r,i,a]=[e[n-1],e[n],e[n+1]],o=Math.min(8,Math.hypot(i.x-r.x,i.y-r.y)/2,Math.hypot(a.x-i.x,a.y-i.y)/2),s=Sl(i,r,o),c=Sl(i,a,o);t+=` L${s.x.toFixed(1)},${s.y.toFixed(1)} Q${i.x.toFixed(1)},${i.y.toFixed(1)} ${c.x.toFixed(1)},${c.y.toFixed(1)}`}let n=e[e.length-1];return t+` L${n.x.toFixed(1)},${n.y.toFixed(1)}`}let Sl=(e,t,n)=>{let r=Math.hypot(t.x-e.x,t.y-e.y)||1;return{x:e.x+(t.x-e.x)/r*n,y:e.y+(t.y-e.y)/r*n}};function Cl(e,t,n,r,i=16){let a=r.filter(e=>!e.join),o=[...t.map(e=>e.x),n.meter.x,n.select.x,...a.flatMap(e=>e.pieces.map(e=>e[2]))],[s,c]=[Math.min(e.y-i,...a.map(e=>e.pieces[0][3]))-i,n.meter.y],l=(c-s)/2,u=a.flatMap(e=>e.pieces[2]&&e.pieces[2][3]<e.pieces[2][1]?[e.pieces[2][0]]:[]);return{x0:Math.min(Math.min(...o)-i,...u.map(e=>e-l)),x1:Math.max(Math.max(...o)+i,...u.map(e=>e+l)),y0:s,y1:c}}function wl(e){let t=/* @__PURE__ */ new Map;if(!e.opts.sectionLoom)return t;let n=/* @__PURE__ */ new Map;for(let r of e.grounds){if(!r.bulb||!r.at)continue;let[i,a]=[e.byId.get(r.meter),e.byId.get(r.cell)];if(i?.x===void 0||i.y===void 0)continue;let o={x:i.x,y:i.y,r:i.radius*.7},s=t.get(r.meter)??{...o,lane:ll(o,0),top:0,x0:i.x,x1:i.x};for(let e of[i.x+r.at.x,a?.x??i.x])[s.x0,s.x1]=[Math.min(s.x0,e),Math.max(s.x1,e)];n.set(r.meter,(n.get(r.meter)??/* @__PURE__ */ new Set).add(r.bulb)),t.set(r.meter,s)}for(let[e,r]of t)r.top=ll(r,n.get(e).size);return t}function Tl(e,t,n,r,i){for(let a=1;a<8;a++){let[o,s]=[t+(r-t)*a/8,n+(i-n)*a/8];if(o>e.x0&&o<e.x1&&s>e.top&&s<e.y-e.r)return!0}return!1}function El(e,t){let n=t.bulbAt,r=e.turns.get(t.owner);if(!n||r===void 0)return n;let i=r- -90*Math.PI/180,[a,o]=[Math.cos(i),Math.sin(i)];return{x:n.x*a-n.y*o,y:n.x*o+n.y*a,r:n.r}}function Dl(e,t,n=e.edgeEnds){let r=/* @__PURE__ */ new Map,i=e.byId.get(t.owner),a=El(e,t),o=i&&a?{...i,x:(i.x??0)+a.x,y:(i.y??0)+a.y,radius:a.r}:i,s=t.readers.flatMap(t=>{let r=$(e,n.get(t)??``);return r&&r!==i?[{id:t,n:r}]:[]});if(!o||!s.length)return r;let c=[...e.byId.values()].filter(e=>e.role!==`tag`),l=c.map(e=>e.x??0),u=c.map(e=>e.y??0),d=c.map(e=>e.radius*.8),f=(e,t)=>{let[n,r,i,a]=[e.x??0,e.y??0,t.x??0,t.y??0],[o,s]=[i-n,a-r],f=o*o+s*s||1,[p,m,h,g]=[Math.min(n,i),Math.max(n,i),Math.min(r,a),Math.max(r,a)],_=0;for(let i=0;i<c.length;i++){let[a,v,y]=[l[i],u[i],d[i]];if(a<p-y||a>m+y||v<h-y||v>g+y||c[i]===e||c[i]===t)continue;let b=Math.max(0,Math.min(1,((a-n)*o+(v-r)*s)/f)),[x,S]=[n+b*o-a,r+b*s-v];x*x+S*S<y*y&&_++}return Math.max(1,Math.sqrt(f)-e.radius-t.radius)*(1+_)},p=t.port!==`step`;if(t.band===`audio`||t.delayed){for(let e of s)r.set(e.id,{from:o.id,to:e.n.id});return r}let m=[...s],h=wl(e),g=s.flatMap(e=>h.has(e.n.id)?[h.get(e.n.id)]:[]),_=(e,t)=>g.some(n=>Tl(n,e.x??0,e.y??0,t.x??0,t.y??0))?10:1,v=e.opts.loomRide,y=m.map(e=>({cost:f(o,e.n)*_(o,e.n),from:o}));for(;m.length;){let e=y.reduce((e,t,n)=>t.cost<y[e].cost?n:e,0),[t]=m.splice(e,1),[{from:n}]=y.splice(e,1);r.set(t.id,{from:n.id,to:t.n.id}),m.forEach((e,n)=>{p&&y[n].from===o&&(y[n]={cost:1/0,from:o});let r=h.get(t.n.id),i=(e.n.y??0)+e.n.radius*.7;if(r&&i>=r.lane)return;let a=r?(r.lane-i+Math.max(0,r.x0-(e.n.x??0),(e.n.x??0)-r.x1))*v:f(t.n,e.n)*_(t.n,e.n);a<y[n].cost&&(y[n]={cost:a,from:t.n})})}return r}function Ol(e,t){let n=e.opts;if(n.netPull<=0)return;let r=e.nets.filter(e=>!e.delayed).map(t=>({net:t,tree:Dl(e,t)})),i=wl(e);for(let{net:a,tree:o}of r){let r=a.port!==`step`;for(let{from:s,to:c}of o.values()){let[o,l]=[e.byId.get(s),e.byId.get(c)];if(!o||!l)continue;let u=s===a.owner&&El(e,a)||{x:0,y:0},[d,f]=[(l.x??0)-(o.x??0)-u.x,(l.y??0)-(o.y??0)-u.y],p=Math.hypot(d,f)||1,m=(p-e.size*(r?n.linkDistance*n.partLength:n.linkDistance))/p*t*n.netPull*(r?il({count:1},n):tl)/2;if(o.vx=(o.vx??0)+d*m,o.vy=(o.vy??0)+f*m,l.vx=(l.vx??0)-d*m,l.vy=(l.vy??0)-f*m,n.flatNets>0&&s!==a.owner&&!i.has(s)){let e=f*n.flatNets*t*.5;o.vy=(o.vy??0)+e,l.vy=(l.vy??0)-e}}}}function kl(e){let t=/* @__PURE__ */ new Map,n=wl(e);for(let r of e.drawnNets)if(r.port!==`step`)for(let[i,{from:a,to:o}]of Dl(e,r,e.drawnEnds)){if(a===r.owner){t.set(i,null);continue}let s=n.get(a),c=s&&$(e,o);if(s&&c?.x!==void 0){t.set(i,{from:a,x:c.x,y:s.lane,loom:!0});continue}let l=$(e,a);l?.x!==void 0&&t.set(i,{from:a,x:l.x,y:l.y??0})}return t}function Al(e){let t=/* @__PURE__ */ new Map;for(let n of e.drawnNets)if(n.port!==`step`)for(let[r,i]of Dl(e,n,e.drawnEnds))i.from!==n.owner&&t.set(r,i);return t}function jl(e,t){let n=[],r=Al(e);for(let i of e.links){let a=r.get(i.id),[o,s]=a?[a.from,a.to]:[i.source,i.target];if(t(o,s))continue;let c=$(e,o),l=$(e,s);if(c?.x===void 0||l?.x===void 0)continue;let u=(a?void 0:e.bendAt.get(i.id))??{x:((c.x??0)+(l.x??0))/2,y:((c.y??0)+(l.y??0))/2},d=Array.from({length:9},(e,t)=>ws(c.x??0,c.y??0,u.x,u.y,l.x??0,l.y??0,t/8));for(let e=0;e<8;e++)n.push({a:o,b:s,seg:[d[e].x,d[e].y,d[e+1].x,d[e+1].y]})}return n}function Ml(e,t,n,r,i,a,o,s=1/0){let c=e.byId.get(a);if(!c)return s;let[l,u]=[c.x??0,c.y??0],d=Math.hypot(l-t,u-n);if(d<=r+c.radius)return 0;let[f,p]=[(l-t)/d,(u-n)/d],[m,h,g,_]=[t+f*r,n+p*r,l-f*c.radius,u-p*c.radius],[v,y,b,x]=[Math.min(m,g),Math.max(m,g),Math.min(h,_),Math.max(h,_)],S=0;for(let e of o){let t=e.seg;if(!(t[0]<v&&t[2]<v||t[0]>y&&t[2]>y||t[1]<b&&t[3]<b||t[1]>x&&t[3]>x)&&e.a!==a&&e.b!==a&&e.a!==i&&e.b!==i&&Cs(m,h,g,_,t[0],t[1],t[2],t[3])&&++S>=s)return S}for(let t of e.byId.values()){let[e,n,r]=[t.x??0,t.y??0,t.radius+1];if(e<v-r||e>y+r||n<b-r||n>x+r||t.id===a||t.id===i||t.role===`tag`)continue;let o=Math.max(0,Math.min(1,(((t.x??0)-m)*(g-m)+((t.y??0)-h)*(_-h))/((g-m)**2+(_-h)**2||1)));if(Math.hypot(m+o*(g-m)-(t.x??0),h+o*(_-h)-(t.y??0))<t.radius*.8&&(S+=2)>=s)return S}return S}function Nl(e){let t=[];for(let n of e.drawnNets){if(n.port!==`step`||!e.byId.has(n.owner))continue;let r=n.bulb&&n.bulbAt?{bulb:n.bulb,at:n.bulbAt}:{};for(let{from:i,to:a}of Dl(e,n,e.drawnEnds).values())e.byId.has(i)&&e.byId.has(a)&&t.push({id:`net:${i}${n.bulb?`@${n.bulb}`:``}~${a}`,meter:n.owner,a:i,b:a,...r})}return e.net=t,t}function Pl(e){let t=[];for(let n=0;n<e.length;n++)for(let r=n+1;r<e.length;r++){let i=e[n],a=e[r];i.a.id!==a.a.id&&i.a.id!==a.b.id&&i.b.id!==a.a.id&&i.b.id!==a.b.id&&Cs(i.a.x??0,i.a.y??0,i.b.x??0,i.b.y??0,a.a.x??0,a.a.y??0,a.b.x??0,a.b.y??0)&&t.push([i,a])}return t}function Fl(e,t=e=>e){let n=[],r=r=>{let i=e();if(i<=0)return;let a=n.map(e=>({a:e.source,b:e.target,w:e.w??1,kind:e.kind}));for(let[e,n]of Pl(a)){let a=xs(e,n),o=((e.a.x??0)+(e.b.x??0))/2-((n.a.x??0)+(n.b.x??0))/2,s=((e.a.y??0)+(e.b.y??0))/2-((n.a.y??0)+(n.b.y??0))/2,c=Math.hypot(o,s)||1,l=i*a*r*30/c;for(let n of[e.a,e.b]){let e=t(n);e&&(e.vx=(e.vx??0)+o*l*.5/Math.max(e.mass??1,.1),e.vy=(e.vy??0)+s*l*.5/Math.max(e.mass??1,.1))}for(let e of[n.a,n.b]){let n=t(e);n&&(n.vx=(n.vx??0)-o*l*.5/Math.max(n.mass??1,.1),n.vy=(n.vy??0)-s*l*.5/Math.max(n.mass??1,.1))}}};return r.current=()=>n,r.links=e=>(n=e,r),r}function Il(e){if(e.opts.avoid<=0&&e.opts.straighten<=0)return;let t=[...e.byId.values()];for(let n of e.links){let r=$(e,n.source),i=$(e,n.target);if(!r||!i||r.x===void 0||r.y===void 0||i.x===void 0||i.y===void 0)continue;let a=(r.x+i.x)/2,o=(r.y+i.y)/2,s=e.bendAt.get(n.id)??{x:a,y:o};s.x+=(a-s.x)*e.opts.straighten,s.y+=(o-s.y)*e.opts.straighten;let c=Math.hypot(i.x-r.x,i.y-r.y)||1,l=-(i.y-r.y)/c,u=(i.x-r.x)/c;for(let n of t){if(n===r||n===i||n.x===void 0||n.y===void 0)continue;let t=n.radius*(n.role===`tag`?1.1:e.opts.avoid);if(!(t<=0))for(let e of[.25,.5,.75]){let c=ws(r.x,r.y,s.x,s.y,i.x,i.y,e),d=c.x-n.x,f=c.y-n.y,p=Math.hypot(d,f);if(p>=t)continue;let m=d/(p||1),h=f/(p||1);if(p<.001){let e=Math.sign((s.x-a)*l+(s.y-o)*u)||1;m=l*e,h=u*e}let g=(t-p)*(e===.5?.6:.35);s.x+=m*g,s.y+=h*g}}e.bendAt.set(n.id,s)}}function Ll(e,t){let n=e.opts.spread*t;if(n<=0)return;let r=/* @__PURE__ */ new Map;for(let t of e.springs){let n=e.byId.get(t.source),i=e.byId.get(t.target);n&&i&&n!==i&&((r.get(n.id)??r.set(n.id,[]).get(n.id)).push(i),(r.get(i.id)??r.set(i.id,[]).get(i.id)).push(n))}for(let[t,i]of r){if(i.length<2)continue;let r=e.byId.get(t),a=i.map(e=>({n:e,a:Math.atan2((e.y??0)-(r.y??0),(e.x??0)-(r.x??0)),r:Math.hypot((e.x??0)-(r.x??0),(e.y??0)-(r.y??0))||1}));a.sort((e,t)=>e.a-t.a);let o=2*Math.PI/a.length;for(let e=0;e<a.length;e++){let t=a[e],r=a[(e+1)%a.length],i=r.a-t.a;if(i<=0&&(i+=2*Math.PI),i>=o)continue;let s=(o-i)/o*n*6;t.n.vx=(t.n.vx??0)+Math.sin(t.a)*s,t.n.vy=(t.n.vy??0)-Math.cos(t.a)*s,r.n.vx=(r.n.vx??0)-Math.sin(r.a)*s,r.n.vy=(r.n.vy??0)+Math.cos(r.a)*s}}}function Rl(e){let t=[...e.byId.values()],n=t.filter(e=>e.heavy);if(n.length)for(let e of n)for(let n of t){if(n===e)continue;let t=e.radius*1.15+n.radius+24,r=(n.x??0)-(e.x??0),i=(n.y??0)-(e.y??0),a=Math.hypot(r,i)||1;a>=t||n.heavy&&n.fx!=null&&e.fx!=null||(n.x=(e.x??0)+r/a*t,n.y=(e.y??0)+i/a*t,n.vx=0,n.vy=0)}}function zl(e,t){let n=e.opts.kindRepel*t*900;if(n<=0)return;let r=[...e.byId.values()],i=r.filter(e=>e.role===`clock`),a=r.filter(e=>e.role===`audio`);for(let e of i)for(let t of a){let r=(t.x??0)-(e.x??0),i=(t.y??0)-(e.y??0),a=n/Math.max(400,r*r+i*i);e.vx=(e.vx??0)-r*a,e.vy=(e.vy??0)-i*a,t.vx=(t.vx??0)+r*a,t.vy=(t.vy??0)+i*a}}function Bl(e,t){let n=/* @__PURE__ */ new Map;for(let t of e.byId.values())t.group&&(n.get(t.group)??n.set(t.group,[]).get(t.group)).push(t);if(n.size===0)return;let r=[...n].map(([e,t])=>({g:e,ns:t,x:t.reduce((e,t)=>e+(t.x??0),0)/t.length,y:t.reduce((e,t)=>e+(t.y??0),0)/t.length})),i=e.opts.tagPull*t;for(let e of r)for(let t of e.ns)t.vx=(t.vx??0)+(e.x-(t.x??0))*i,t.vy=(t.vy??0)+(e.y-(t.y??0))*i;let a=e.opts.tagRepel*t*6e4;for(let e=0;e<r.length;e++)for(let t=e+1;t<r.length;t++){let n=r[e],i=r[t],o=i.x-n.x,s=i.y-n.y,c=Math.max(900,o*o+s*s),l=a/c/Math.sqrt(c);for(let e of n.ns)e.vx=(e.vx??0)-o*l/n.ns.length,e.vy=(e.vy??0)-s*l/n.ns.length;for(let e of i.ns)e.vx=(e.vx??0)+o*l/i.ns.length,e.vy=(e.vy??0)+s*l/i.ns.length}}function Vl(e){let t=new Map(e.nodes.flatMap(e=>e.kind===`junction`?[[e.id,`cell:${e.voice}`]]:[]));if(!t.size)return e;let n=e=>t.get(e)??e,r=e=>t.has(e.source)||t.has(e.target),i=e.edges.filter(e=>!r(e)),a=new Set(i.map(e=>e.id)),o=e=>e.flatMap(e=>{let t={...e,source:n(e.source),target:n(e.target),from:n(e.from),to:n(e.to)},r=Rn(t.source,t.target);return t.source===t.target||a.has(r)?[]:(a.add(r),[t])}),s=e.edges.filter(e=>e.port===`mix`),c=[...i.filter(e=>e.port!==`mix`),...s.flatMap(e=>r(e)?o([e]):[e]),...o(e.edges.filter(e=>r(e)&&e.port!==`mix`&&e.port!==`is`))],l=e.nodes.filter(e=>e.kind!==`junction`);return{...e,nodes:l,edges:c,nets:_s(l,c)}}let Hl=.5;function Ul(e,t){let n=/* @__PURE__ */ new Map;for(let r of t.nodes){if(r.kind!==`junction`)continue;let i=e.junctions.get(r.id)??{id:r.id,depth:r.depth,radius:0};i.radius=e.opts.radius(r),i.rides=`cell:${r.voice}`;let a=t.nodes.find(e=>e.id===i.rides),o=a?Yc(a):void 0;i.below=(a?.kind===`voice`&&!a.petalOf?Uc(el(a)):a&&o&&qc.has(o.id)?$c(a,128*(hs(a)?a.cell.size:1))/2+39:a?e.opts.radius(a):0)+10+i.radius,n.set(r.id,i)}return n}function Wl(e,t,n){for(let r of n)r.x=(t.x??0)+(e.rims.get(r.id)??0)*(2*r.radius+8)*e.size,r.y=(t.y??0)+(r.below??0)*e.size}function Gl(e){if(!e.junctions.size)return;let t=/* @__PURE__ */ new Map;for(let n of e.junctions.values()){let r=e.byId.get(n.rides??``);!r||r.x===void 0||r.y===void 0?n.x=n.y=void 0:t.set(r,[...t.get(r)??[],n])}let n=/* @__PURE__ */ new Map;for(let t of e.links)for(let[r,i,a]of[[t.target,t.source,1],[t.source,t.target,.35]]){let t=e.junctions.get(r),o=$(e,i);if(!t||!o||o.id===t.rides||o.x===void 0)continue;let s=n.get(t.id)??{x:0,w:0};s.x+=a*o.x,s.w+=a,n.set(t.id,s)}for(let[r,i]of t){let t=t=>{let i=n.get(t.id);return i?.w?i.x/i.w:(r.x??0)+(e.rims.get(t.id)??0)},a=t=>e.rims.get(t.id)??0;[...i].sort((e,n)=>t(e)-t(n)||a(e)-a(n)).forEach((t,n)=>e.rims.set(t.id,n-(i.length-1)/2)),Wl(e,r,i)}}function Kl(e){if(e.junctions.size){Gl(e);for(let t of e.junctions.values())if(t.x!==void 0&&t.y!==void 0)for(let n of e.byId.values()){if(n.id===t.rides||n.role===`tag`||n.x===void 0||n.y===void 0)continue;let r=(t.radius+n.radius+6)*e.size,[i,a]=[n.x-t.x,n.y-t.y],o=Math.hypot(i,a);if(o>=r)continue;let[s,c]=o>1e-6?[i/o,a/o]:[n.x>=(e.byId.get(t.rides??``)?.x??0)?1:-1,0];n.vx=(n.vx??0)+s*(r-o)*Hl,n.vy=(n.vy??0)+c*(r-o)*Hl}}}let ql=e=>{let[t,n,r,i]=[1/0,1/0,-1/0,-1/0];for(let[a,o,s,c]of e)t=Math.min(t,a,s),n=Math.min(n,o,c),r=Math.max(r,a,s),i=Math.max(i,o,c);return[t,n,r,i]},Jl=(e,t)=>e.box[2]<t.box[0]||t.box[2]<e.box[0]||e.box[3]<t.box[1]||t.box[3]<e.box[1];function Yl(e,t=()=>void 0){if(!e.junctions.size)return;Gl(e);let n=[...e.byId.values()].filter(e=>e.role!==`tag`&&e.x!==void 0).map(t=>({x:t.x??0,y:t.y??0,r:t.radius*e.size})),r=(e,t)=>n.some(n=>Math.abs(e-n.x)<n.r&&Math.abs(t-n.y)<n.r&&Math.hypot(e-n.x,t-n.y)<n.r),i=(e,t,n={x:(e.x+t.x)/2,y:(e.y+t.y)/2})=>{let i=Array.from({length:9},(r,i)=>ws(e.x,e.y,n.x,n.y,t.x,t.y,i/8)),a=[];for(let e=0;e<8;e++)r((i[e].x+i[e+1].x)/2,(i[e].y+i[e+1].y)/2)||a.push([i[e].x,i[e].y,i[e+1].x,i[e+1].y]);return a},a=t=>{let n=$(e,t);return n?.x===void 0?void 0:{x:n.x,y:n.y??0}},o=Al(e),s=e=>{let t=o.get(e.id);return t?{a:t.from,b:t.to,hop:!0}:{a:e.source,b:e.target,hop:!1}},c=[...e.links.flatMap(n=>{if(e.junctions.has(n.source)||e.junctions.has(n.target))return[];let{a:r,b:o,hop:c}=s(n),[l,u]=[a(r),a(o)];if(!l||!u)return[];let d=(c?void 0:t(n))??i(l,u,c?void 0:e.bendAt.get(n.id));return[{a:r,b:o,segs:d,box:ql(d)}]}),...e.net.flatMap(e=>{let[t,n]=[a(e.a),a(e.b)];if(!t||!n)return[];let r=i(t,n);return[{a:e.a,b:e.b,segs:r,box:ql(r)}]})],l=/* @__PURE__ */ new Map;for(let t of e.links){let n=s(t);for(let t of/* @__PURE__ */ new Set([n.a,n.b]))e.junctions.has(t)&&l.set(t,[...l.get(t)??[],n])}let u=[...e.junctions.values()].filter(e=>e.x!==void 0),d=/* @__PURE__ */ new Map,f=e=>(l.get(e.id)??[]).flatMap(e=>{let[t,n]=[a(e.a),a(e.b)];if(!t||!n)return[];let r=d.get(e);if(r&&r.p.x===t.x&&r.p.y===t.y&&r.q.x===n.x&&r.q.y===n.y)return[r.line];let o=i(t,n),s={...e,segs:o,box:ql(o)};return d.set(e,{p:t,q:n,line:s}),[s]}),p=(e,t)=>e.a===t.a||e.a===t.b||e.b===t.a||e.b===t.b,m=(e,t)=>!p(e,t)&&!Jl(e,t)&&e.segs.some(e=>t.segs.some(t=>Cs(e[0],e[1],e[2],e[3],t[0],t[1],t[2],t[3]))),h=(t,n)=>{let[r,i,o,s]=[1/0,1/0,-1/0,-1/0];for(let c of t){let t=e.byId.get(c.rides),[u,d]=[t.x??0,t.y??0];[r,i,o,s]=[Math.min(r,u-n),Math.min(i,d-n),Math.max(o,u+n),Math.max(s,d+n)];for(let e of l.get(c.id)??[])for(let t of[e.a,e.b]){let e=t===c.id?void 0:a(t);e&&([r,i,o,s]=[Math.min(r,e.x),Math.min(i,e.y),Math.max(o,e.x),Math.max(s,e.y)])}}let d={a:``,b:``,segs:[],box:[r-1,i-1,o+1,s+1]};return[...c,...u.filter(e=>!t.includes(e)).flatMap(f)].filter(e=>!Jl(e,d))},g=(e,t)=>{let n=e.flatMap(f),r=0;for(let e=0;e<n.length;e++){for(let i of t)m(n[e],i)&&r++;for(let t=e+1;t<n.length;t++)m(n[e],n[t])&&r++}return r},_=/* @__PURE__ */ new Map;for(let e of u)_.set(e.rides,[..._.get(e.rides)??[],e]);for(let[t,n]of _){let r=e.byId.get(t),i=(r.radius+(n[0].below??0)+n.length*(2*n[0].radius+8))*e.size,a=!0;for(let t=0;a&&t<4;t++){a=!1;for(let t=0;t<n.length;t++)for(let o=t+1;o<n.length;o++){let s=[n[t],n[o]],c=h(s,i),[l,u]=[e.rims.get(n[t].id),e.rims.get(n[o].id)],d=g(s,c);e.rims.set(n[t].id,u),e.rims.set(n[o].id,l),Wl(e,r,s),g(s,c)<d?a=!0:(e.rims.set(n[t].id,l),e.rims.set(n[o].id,u),Wl(e,r,s))}}}for(let t of e.links)(e.junctions.has(t.source)||e.junctions.has(t.target))&&e.bendAt.delete(t.id);for(let t=0;t<12;t++)Il(e)}function Xl(e){let t=new Set(e.nodes.filter(e=>Ql(e)===`top`).map(e=>e.id)),n=new Set(e.edges.filter(us).map(e=>e.source));for(let t=!0;t;){t=!1;for(let r of e.edges)r.port===`braid`&&n.has(r.source)&&!n.has(r.target)&&(n.add(r.target),t=!0)}let r=new Map(e.nodes.map(e=>[e.id,e.cell])),i=new Set(e.nodes.filter(e=>r.get(e.id)?.mix&&!r.get(e.id)?.sink).map(e=>e.id));for(let t of e.nodes){let n=e.edges.filter(e=>e.source===t.id&&e.port===`braid`);n.length&&n.every(e=>i.has(e.target))&&i.add(t.id)}let a=[];for(let r of e.edges)r.source!==r.target&&((r.port===`braid`||r.port===`over`)&&i.has(r.target)||r.band===`sync`&&n.has(r.source)?a.push([r.target,r.source]):us(r)||r.port===`mix`?a.push([r.source,r.target]):r.port===`braid`&&t.has(r.source)&&a.push([r.target,r.source]));let o=new Set(a.flat()),s=/* @__PURE__ */ new Map;for(let e of o)s.set(e,0);for(let t=0;t<e.nodes.length;t++){let e=!1;for(let[t,n]of a)s.get(n)<s.get(t)+1&&(s.set(n,s.get(t)+1),e=!0);if(!e)break}let c=new Set(e.edges.filter(e=>e.band===`sync`).map(e=>e.target)),l=/* @__PURE__ */ new Map;for(let[e,t]of a)l.set(e,[...l.get(e)??[],t]);let u=new Set(a.map(([,e])=>e));for(let[e,t]of l)!u.has(e)&&!c.has(e)&&s.set(e,Math.max(0,Math.min(...t.map(e=>s.get(e)))-1));for(let n=0;n<e.nodes.length;n++){let n=!1;for(let r of e.edges)if(!(r.port!==`braid`&&r.port!==`over`||t.has(r.source))&&s.has(r.source)&&!s.has(r.target)){let e=s.get(r.source);s.set(r.target,o.has(r.source)?e-.5:e-(e-Math.floor(e-1e-9))/2),n=!0}if(!n)break}for(let n=0;n<e.nodes.length;n++){let n=!1;for(let r of e.edges){if(r.port!==`braid`&&r.port!==`over`||t.has(r.source)||o.has(r.target)||i.has(r.target))continue;let e=s.get(r.source),a=s.get(r.target),c=r.port===`over`?1:.5;e===void 0||a===void 0||a<=e-c+1e-9||(s.set(r.target,e-c),n=!0)}if(!n)break}let d=Math.max(0,...s.values());for(let t of e.nodes)s.has(t.id)||s.set(t.id,t.cell?.note?d:0);return s}function Zl(e){let t=e.nodes.filter(e=>!e.petalOf),n=t.filter(e=>e.pan!==void 0),r=/* @__PURE__ */ new Map;if(n.length===0)return r;let i=e=>(e.pan??0)<-.05?-1:+((e.pan??0)>.05),a=(e,t)=>(e.pan??0)-(t.pan??0)||(e.order??0)-(t.order??0),o=n.filter(e=>i(e)<0).sort(a),s=n.filter(e=>i(e)>0).sort(a),c=n.filter(e=>i(e)===0).sort((e,t)=>(e.order??0)-(t.order??0)),l=[];c.forEach((e,t)=>t%2==1?l.unshift(e):l.push(e));let u=[...o,...l,...s],d=c.length?u.indexOf(c[0]):(u.length-1)/2;u.forEach((e,t)=>r.set(e.id,t-d));let f=/* @__PURE__ */ new Map,p=(e,t)=>f.set(e,[...f.get(e)??[],t]);for(let t of e.edges)t.port===`braid`||t.port===`over`||t.band===`sync`?p(t.target,t.source):us(t)&&p(t.source,t.target);let m=(e,t=/* @__PURE__ */ new Set)=>r.has(e)&&n.some(t=>t.id===e)?[e]:t.has(e)?[]:(t.add(e),[...new Set((f.get(e)??[]).flatMap(e=>m(e,t)))]);for(let n of t){if(r.has(n.id))continue;let t=m(n.id),i=e.edges.filter(e=>e.port===`mix`&&e.target===n.id).map(e=>e.source),a=t.length?t:i.filter(e=>r.has(e));r.set(n.id,a.length?a.reduce((e,t)=>e+r.get(t),0)/a.length:0)}return r}function Ql(e){return e.cell?.sink||Le(e.cell)?`top`:e.kind===`cell`&&e.isMeter?`bottom`:null}function $l(e){let t=e.nodes.flatMap(e=>e.cell?[e.cell]:[]),n=new Map(e.nodes.flatMap(e=>!e.petalOf&&e.cell?[[e.cell.name,{id:e.id,cell:e.cell}]]:[])),r=[];for(let i of n.values()){let a=i.cell.params.write;if(typeof a!=`string`)continue;let o=n.get(a);o&&r.push({tape:i.id,to:o.id,offset:0,write:!0});let{heads:s,length:c}=ol(i.cell,t);for(let e of s){let t=n.get(e.name);t&&r.push({tape:i.id,to:t.id,offset:sl(e.at,c)*Math.PI/180,write:!1})}for(let t of e.edges)t.bulb&&t.bulbAt&&t.from===i.id&&t.to!==i.id&&r.push({tape:i.id,to:t.to,offset:Math.atan2(t.bulbAt.y,t.bulbAt.x)- -90*Math.PI/180,write:!1})}return r}function eu(e,t){let n=/* @__PURE__ */ new Map,r=/* @__PURE__ */ new Map;for(let t of e.faces)(r.get(t.tape)??r.set(t.tape,[]).get(t.tape)).push(t);for(let[i,a]of r){let r=t(i);if(!r)continue;let o=cl(a.flatMap(n=>{let i=t(n.to);return i?[{angle:Math.atan2(i.y-r.y,i.x-r.x),offset:n.offset,weight:e.degree.get(n.to)??1}]:[]}));n.set(i,o??e.turns.get(i)??-90*Math.PI/180)}return n}function tu(e){return e.faces.map(t=>({from:t.tape,to:t.to,angle:(e.turns.get(t.tape)??0)+t.offset}))}function nu(e,t){if(e.faces.length){e.turns=eu(e,t=>al(e,t));for(let{from:n,to:r,angle:i}of tu(e)){let a=e.byId.get(n),o=e.byId.get(r);if(!a||!o)continue;let s=Math.hypot((o.x??0)-(a.x??0),(o.y??0)-(a.y??0))||1,c=((a.x??0)+Math.cos(i)*s-(o.x??0))*t,l=((a.y??0)+Math.sin(i)*s-(o.y??0))*t,[u,d]=[e.degree.get(a.id)??1,e.degree.get(o.id)??1],f=u/(u+d);o.vx=(o.vx??0)+c*f,o.vy=(o.vy??0)+l*f,a.vx=(a.vx??0)-c*(1-f),a.vy=(a.vy??0)-l*(1-f)}}}function ru(e){return new Map(e.edges.flatMap(e=>e.bulbAt?[[e.to,e.bulbAt.x]]:[]))}function iu(e,t){t.sectionKey||(t={...t,sectionKey:ru(e)});let n=t.sectionKey;if(!t.flat){let n=ou(e,t);if(n)return n}let r=e.nodes.filter(e=>!e.petalOf),i=new Set(r.map(e=>e.id)),a=t.ranks??Xl({nodes:r,edges:e.edges.filter(e=>i.has(e.source)&&i.has(e.target))}),o=[...new Set(r.map(e=>a.get(e.id)??0))].sort((e,t)=>t-e),s=new Map(o.map((e,t)=>[e,t])),c=/* @__PURE__ */ new Map;for(let e of r)c.set(e.id,{id:e.id,layer:s.get(a.get(e.id)??0),dummy:!1,w:2*t.radius(e.id)+t.gapX});let l=[],u=/* @__PURE__ */ new Set;for(let n of e.edges){if(!c.has(n.source)||!c.has(n.target)||n.source===n.target||n.port===`about`)continue;let e=[n.source,n.target].sort().join(`→`);if(u.has(e))continue;u.add(e);let i=r.find(e=>e.id===n.target);if(n.band===`sync`&&i?.isMeter)continue;let a=n.band===`sync`?.25:1,[o,s]=[c.get(n.source),c.get(n.target)];if(o.layer===s.layer)continue;o.layer>s.layer&&([o,s]=[s,o]);let d=n.bulbAt?n.bulbAt.x/30:0,f=e=>e===n.from?d:0,p=o.id;for(let e=o.layer+1;e<s.layer;e++){let r=`·${n.id}·${e}`;c.set(r,{id:r,layer:e,dummy:!0,w:t.gapX*.6}),l.push({a:p,b:r,w:a,offA:f(p),offB:0}),p=r}l.push({a:p,b:s.id,w:a,offA:f(p),offB:f(s.id)})}let d=[];for(let e of c.values())(d[e.layer]??=[]).push(e.id);for(let e=0;e<d.length;e++)d[e]??=[];let f=/* @__PURE__ */ new Map,p=/* @__PURE__ */ new Map;for(let{a:e,b:t,w:n,offA:r,offB:i}of l){let[a,o,s,l]=c.get(e).layer<c.get(t).layer?[e,t,r,i]:[t,e,i,r];(p.get(a)??p.set(a,[]).get(a)).push({id:o,w:n,self:s,other:l}),(f.get(o)??f.set(o,[]).get(o)).push({id:a,w:n,self:l,other:s})}let m=Zl(e),h=e=>{let t=e.flatMap((e,t)=>n.has(e)?[t]:[]),r=t.map(t=>e[t]).sort((e,t)=>n.get(e)-n.get(t));t.forEach((t,n)=>e[t]=r[n])};for(let e of d)e.sort((e,t)=>(m.get(e)??0)-(m.get(t)??0)),h(e);let g=t.rowOrder?au(r,d,c,f,p):null,_=/* @__PURE__ */ new Map,v=()=>d.forEach(e=>e.forEach((e,t)=>_.set(e,t)));v();let y=e=>{if(e+1>=d.length)return 0;let t=[];for(let n of d[e])for(let e of p.get(n)??[])t.push([_.get(n)+e.self,_.get(e.id)+e.other,e.w]);let n=0;for(let e=0;e<t.length;e++)for(let r=e+1;r<t.length;r++)(t[e][0]-t[r][0])*(t[e][1]-t[r][1])<0&&(n+=t[e][2]*t[r][2]);return n},b=()=>d.reduce((e,t,n)=>e+y(n),0),x=new Map(r.flatMap(e=>{let t=e.cell;return!t?.note&&t?.tags?.length?[[e.id,t.tags[0]]]:[]})),S=e=>{let t=/* @__PURE__ */ new Map;for(let[n,r]of x){let i=e.get(n);if(i===void 0)continue;let a=t.get(r)??[0,0];t.set(r,[a[0]+i,a[1]+1])}return new Map([...t].map(([e,[t,n]])=>[e,t/n]))},ee=e=>{let t=[...x].flatMap(([t,r])=>r===e&&n.has(t)?[n.get(t)]:[]);return t.length?t.reduce((e,t)=>e+t,0)/t.length:null},C=[...new Set(x.values())].sort((e,t)=>(ee(e)??0)-(ee(t)??0)||(e<t?-1:+(e>t)));C.length&&t.rowOrder!==1&&t.rowOrder!==2&&(e=>e.forEach(e=>e.sort((e,t)=>(x.has(e)?C.indexOf(x.get(e)):C.length/2)-(x.has(t)?C.indexOf(x.get(t)):C.length/2))))(d),d.forEach(h);let w=(e,t)=>{if(!e?.length)return t;let n=e.reduce((e,t)=>e+t.w,0);return e.reduce((e,t)=>e+(_.get(t.id)+t.other)*t.w,0)/n},T=d.map(e=>[...e]),E=b();g&&(g.forEach((e,t)=>h(d[t]=[...e])),v(),T=d.map(e=>[...e]),E=b());for(let e=0;e<(t.rowOrder===2?0:24)&&E>0;e++){let t=e%2==0,r=t?d.map((e,t)=>t):d.map((e,t)=>d.length-1-t),i=S(_);for(let e of r){let n=d[e],r=(e,t)=>x.has(e)?.55*t+.45*i.get(x.get(e)):t,a=new Map(n.map(e=>[e,r(e,w(t?f.get(e):p.get(e),_.get(e)))]));n.sort((e,t)=>a.get(e)-a.get(t)||_.get(e)-_.get(t)),h(n),n.forEach((e,t)=>_.set(e,t))}for(let e=0;e<d.length;e++){let t=d[e];for(let r=!0,i=0;r&&i<8;i++){r=!1;for(let i=0;i+1<t.length;i++){if(n.has(t[i])&&n.has(t[i+1]))continue;let a=(e?y(e-1):0)+y(e);[t[i],t[i+1]]=[t[i+1],t[i]],_.set(t[i],i),_.set(t[i+1],i+1),(e?y(e-1):0)+y(e)<a?r=!0:([t[i],t[i+1]]=[t[i+1],t[i]],_.set(t[i],i),_.set(t[i+1],i+1))}}}let a=b();a<E&&(E=a,T=d.map(e=>[...e]))}for(let e=0;e<d.length;e++)d[e]=T[e];v();let D=e=>{let t=f.get(e)??[];return t.length?t.reduce((e,t)=>t.w>e.w?t:e).id:e},O=/* @__PURE__ */ new Map,k=/* @__PURE__ */ new Map,te=d.map((e,n)=>{let r=e.filter(e=>!c.get(e).dummy);if(r.length<=9)return 1;let i=[];for(let e of r){let t=i[i.length-1];t&&D(t[0])===D(e)?t.push(e):i.push([e])}if(i.some(e=>e.length>1))return O.set(n,i),i.forEach(e=>e.forEach((e,t)=>k.set(e,Math.floor(t/2)))),Math.max(...i.map(e=>Math.ceil(e.length/2)));let a=Math.min(3,Math.ceil(r.length/9));return r.forEach((e,n)=>{k.set(e,n%a);let r=c.get(e);c.set(e,{...r,w:r.w/a+t.gapX*(a-1)/(2*a)})}),a}),A=/* @__PURE__ */ new Map;for(let e of d){let t=0,n=e.map(e=>{let n=c.get(e).w,r=t+n/2;return t+=n,r}),r=t/2;e.forEach((e,t)=>A.set(e,n[t]-r))}let ne=e=>[...f.get(e)??[],...p.get(e)??[]];for(let e=0;e<40;e++){let t=S(A);for(let n of e%2?[...d].reverse():d){if(!n.length)continue;let e=n.map(e=>{let n=ne(e),r=n.length?n.reduce((e,t)=>e+A.get(t.id)*t.w,0)/n.reduce((e,t)=>e+t.w,0):A.get(e);return .9*(x.has(e)?.55*r+.45*t.get(x.get(e)):r)}),r=[...e];for(let e=1;e<n.length;e++)r[e]=Math.max(r[e],r[e-1]+(c.get(n[e-1]).w+c.get(n[e]).w)/2);let i=[...e];for(let e=n.length-2;e>=0;e--)i[e]=Math.min(i[e],i[e+1]-(c.get(n[e+1]).w+c.get(n[e]).w)/2);let a=r.map((e,t)=>(e+i[t])/2);for(let e=1;e<n.length;e++)a[e]=Math.max(a[e],a[e-1]+(c.get(n[e-1]).w+c.get(n[e]).w)/2);n.forEach((e,t)=>A.set(e,a[t]))}}for(let[,e]of O){let t=e.map(e=>e.reduce((e,t)=>e+A.get(t),0)/e.length),n=e.map(e=>(e.length>1?2:1)*Math.max(...e.map(e=>c.get(e).w))),r=[...t];for(let e=1;e<r.length;e++)r[e]=Math.max(r[e],r[e-1]+(n[e-1]+n[e])/2);let i=r.reduce((e,n,r)=>e+n-t[r],0)/r.length;e.forEach((e,t)=>{let a=n[t]/(e.length>1?2:1);e.forEach((n,o)=>A.set(n,r[t]-i+(e.length>1?(o%2-.5)*a:0)))})}for(let e=0;e<d.length;e++){let t=O.has(e)?O.get(e).map(e=>({ids:e,w:(e.length>1?2:1)*Math.max(...e.map(e=>c.get(e).w))})):d[e].filter(e=>!c.get(e).dummy).map(e=>({ids:[e],w:c.get(e).w}));if(t.length<2)continue;let n=e=>e.ids.reduce((e,t)=>e+A.get(t),0)/e.ids.length;t.sort((e,t)=>n(e)-n(t));let r=t.map(n),i=[...r];for(let e=1;e<t.length;e++){let n=(t[e-1].w+t[e].w)/2;i[e]=i[e-1]+Math.min(r[e]-r[e-1],n*1.6)}let a=r.reduce((e,t)=>e+t,0)/r.length-i.reduce((e,t)=>e+t,0)/i.length;t.forEach((e,t)=>e.ids.forEach(e=>A.set(e,A.get(e)+i[t]+a-r[t])))}let re=r.map(e=>A.get(e.id)),ie=(Math.min(...re)+Math.max(...re))/2,ae=e=>Math.max(0,...d[e].map(e=>t.span?.(e)??0)),j=[],oe=0,se=new Set(r.map(e=>e.id)),ce=(e,n=0)=>Math.max(0,...d[e].map(e=>se.has(e)?t.radius(e)+n*(t.below?.(e)??0):0));for(let e=0;e<d.length;e++)e&&(oe=Math.max(oe+(ae(e-1)+ae(e))/2,j[e-1]+ce(e-1,1)+ce(e))),j[e]=oe,oe+=t.gapY*(1+(te[e]-1)*(O.has(e)?.8:.55));return new Map(r.map(e=>{let n=c.get(e.id);return[e.id,{x:A.get(e.id)-ie,y:j[n.layer]+(k.get(e.id)??0)*t.gapY*(O.has(n.layer)?.8:.55)}]}))}function au(e,t,n,r,i){let a=e=>[...r.get(e)??[],...i.get(e)??[]].sort((e,t)=>t.w-e.w),o=[...t[0]??[]],s=[],c=new Set(o),l=[...o];for(;l.length;){let e=l.shift();s.push(e);for(let t of a(e))c.has(t.id)||(c.add(t.id),l.push(t.id))}for(let e of t)for(let t of e)c.has(t)||s.push(t);let u=t.map(()=>[]),d=/* @__PURE__ */ new Map,f=e=>{if(e<0||e+1>=u.length)return 0;let t=[];for(let n of u[e])for(let e of i.get(n)??[])d.has(e.id)&&t.push([d.get(n),d.get(e.id),e.w]);let n=0;for(let e=0;e<t.length;e++)for(let r=e+1;r<t.length;r++)(t[e][0]-t[r][0])*(t[e][1]-t[r][1])<0&&(n+=t[e][2]*t[r][2]);return n};for(let e of s){let t=n.get(e).layer,r=u[t],i=a(e).filter(e=>d.has(e.id)),o=i.length?i.reduce((e,t)=>e+d.get(t.id)*t.w,0)/i.reduce((e,t)=>e+t.w,0):r.length/2,s={at:0,cost:1/0};for(let n=0;n<=r.length;n++){r.splice(n,0,e),r.forEach((e,t)=>d.set(e,t));let i=f(t-1)+f(t)+Math.abs(n-o)*.001;r.splice(n,1),d.delete(e),i<s.cost&&(s={at:n,cost:i})}r.splice(s.at,0,e),r.forEach((e,t)=>d.set(e,t))}return u}function ou(e,t){let n=e.nodes.filter(e=>!e.petalOf),r=new Map(n.flatMap(e=>{let t=e.cell;return!t?.note&&t?.tags?.length?[[e.id,t.tags[0]]]:[]})),i=/* @__PURE__ */ new Map;for(let[e,t]of r)(i.get(t)??i.set(t,[]).get(t)).push(e);for(let[e,t]of i)t.length<2&&i.delete(e);if(i.size<2)return null;let a=new Set(n.map(e=>e.id)),o=e.edges.filter(e=>a.has(e.source)&&a.has(e.target)),s=t.ranks??Xl({nodes:n,edges:o}),c=/* @__PURE__ */ new Map;for(let[e,t]of i)for(let n of t)c.set(n,`block:${e}`);let l=/* @__PURE__ */ new Map;for(let[r,a]of i){let i=new Set(a),c=iu({...e,nodes:n.filter(e=>i.has(e.id)),edges:o.filter(e=>i.has(e.source)&&i.has(e.target))},{...t,flat:!0,ranks:s}),u=a.map(e=>c.get(e).x),d=a.map(e=>c.get(e).y),[f,p]=[(Math.min(...u)+Math.max(...u))/2,(Math.min(...d)+Math.max(...d))/2];for(let e of a){let t=c.get(e);c.set(e,{x:t.x-f,y:t.y-p})}let m=Math.max(...a.map(e=>Math.abs(c.get(e).x)+t.radius(e)));l.set(`block:${r}`,{at:c,radius:m,span:Math.max(...d)-Math.min(...d)})}let u=e=>c.get(e)??e,d=new Map([...s].filter(([e])=>!c.has(e)));for(let[e,t]of[...i].map(([e,t])=>[`block:${e}`,t])){let n=t.map(e=>s.get(e)??0);d.set(e,(Math.min(...n)+Math.max(...n))/2)}let f=[...l.keys()].map(e=>({id:e,kind:`cell`,depth:0,cell:{name:e,tags:[],params:{}}})),p=new Map(t.sectionKey);for(let[e,n]of i){let r=n.flatMap(e=>t.sectionKey?.has(e)?[t.sectionKey.get(e)]:[]);r.length&&p.set(`block:${e}`,r.reduce((e,t)=>e+t,0)/r.length)}let m=iu({...e,nodes:[...n.filter(e=>!c.has(e.id)),...f],edges:o.filter(e=>u(e.source)!==u(e.target)).map(e=>({...e,source:u(e.source),target:u(e.target),from:u(e.from),to:u(e.to)}))},{...t,sectionKey:p,flat:!0,ranks:d,radius:e=>l.get(e)?.radius??t.radius(e),span:e=>l.get(e)?.span??0}),h=/* @__PURE__ */ new Map;for(let[e,t]of m){let n=l.get(e);if(!n)h.set(e,t);else for(let[e,r]of n.at)h.set(e,{x:t.x+r.x,y:t.y+r.y})}return h}function su(e){if(e.port===`over`)return e.width>=2?Math.min(12,e.width):0;if(e.port!==`braid`)return 0;let t=e.transforms.flatMap(e=>e.flatMap(e=>e.kind===`pick`&&!e.pick.abs?[e.pick]:[]));return t.length>=2?t.length:0}function cu(e){let t=new Map((e.nets??[]).flatMap(e=>e.readers.map(t=>[t,e.id]))),n=/* @__PURE__ */ new Map;for(let r of e.edges){let e=su(r);if(!e)continue;let i=n.get(r.from)??/* @__PURE__ */ new Map;n.set(r.from,i);let a=t.get(r.id)??r.id,o=i.get(a)??{n:e,ids:[]};o.ids.push(r.id),i.set(a,o)}let r=/* @__PURE__ */ new Map,i=/* @__PURE__ */ new Map;for(let[e,t]of n){let n=0;for(let e of[...t.values()].sort((e,t)=>t.n-e.n)){for(let t of e.ids)r.set(t,n);n+=e.n+1}i.set(e,n)}return{inner:r,tracks:i}}function lu(e){return new Map([...cu(e).tracks].map(([e,t])=>[e,(1.5+t)*4+18]))}function uu(e,t){let n=2166136261^t;for(let t=0;t<e.length;t++)n=Math.imul(n^e.charCodeAt(t),16777619);return((n>>>0)/4294967295-.5)*40}let du=e=>e.opts.seed+101*e.start,fu=(e,t)=>e+4*t,pu=e=>({rowOrder:e%4,start:Math.floor(e/4)});function mu(e,t,n,r){e.faces=$l(t);let i=new Map(t.nodes.map(e=>[e.id,e])),a=/* @__PURE__ */ new Map;for(let t of e.opts.hangRoom?e.junctions.values():[])t.rides&&i.has(t.rides)&&a.set(t.rides,Math.max(a.get(t.rides)??0,(t.below??0)+t.radius-e.opts.radius(i.get(t.rides))));let o=pu(r());e.start=o.start;let s=iu(t,{gapX:e.opts.collidePad*1.6,gapY:e.opts.layerGap,radius:t=>e.opts.radius(i.get(t)),below:e=>a.get(e)??0,flat:!e.opts.clusters,rowOrder:o.rowOrder,...e.opts.ranks?{ranks:new Map([...Xl(t)].map(([t,n])=>[t,e.opts.ranks.get(t)??n]))}:{}}),c=[...s.values()].map(e=>e.y),l=(Math.min(...c)+Math.max(...c))/2,u=new Map([...s].map(([e,t])=>[e,{x:t.x,y:t.y-l}])),d=eu(e,e=>u.get(e));for(let t of e.faces){let n=u.get(t.tape);if(t.write||!n||!u.has(t.to))continue;let r=(d.get(t.tape)??0)+t.offset,a=e.opts.radius(i.get(t.tape))+e.opts.radius(i.get(t.to))+e.opts.collidePad;u.set(t.to,{x:n.x+Math.cos(r)*a,y:n.y+Math.sin(r)*a})}return e.colX=new Map([...u].map(([e,t])=>[e,t.x])),e.rankY=new Map([...u].map(([e,t])=>[e,t.y])),{home:u}}function hu(e,t,n,r,{home:i}){let a=/* @__PURE__ */ new Map,o=0,s=new Set((t.nets??[]).map(e=>e.owner)),c=lu(t),l=t=>e.opts.radius(t)+Math.max(c.get(t.id)??0,t.reach?.room??0);t.nodes.forEach(t=>{let u=n?void 0:e.byId.get(t.id);if(!u){o++;let a=e.byId.get(r.get(t.id)??``),s,c;i.has(t.id)&&(n||!a)?(s=i.get(t.id).x,c=i.get(t.id).y):a?.x!==void 0&&a.y!==void 0?(s=a.x+e.opts.layerGap*.6,c=a.y-e.opts.layerGap*.3):(s=0,c=0),u={id:t.id,depth:t.depth,radius:l(t),x:s+uu(t.id,1+2*du(e)),y:c+uu(t.id,2+2*du(e))}}u.depth=t.depth,u.radius=l(t),u.loom=c.get(t.id)??0;let d=t.cell;u.role=t.isMeter?`clock`:t.kind===`voice`||d?.mix||d?.sink?`audio`:`cell`,u.body=t.kind===`voice`&&!t.petalOf?Uc(160*(t.cell.size??1)):void 0,u.wheel=t.kind===`voice`&&!t.petalOf?160*(t.cell.size??1):void 0,u.group=d?.note?void 0:d?.tags?.[0],u.tags=d?.note?void 0:d?.tags;let f=d?.params;u.mass=ys(t,s.has(t.id)),u.heavy=typeof f?.motor==`number`||typeof f?.belt==`number`,a.set(t.id,u)});let u=e=>e.plate,d=new Map(t.nodes.flatMap(e=>[[e.id,u(e)??0]])),f=/* @__PURE__ */ new Map;for(let e of a.values())e.group&&(f.get(e.group)??f.set(e.group,[]).get(e.group)).push(e.id);let p=[];for(let[t,r]of f){if(r.length===1){a.get(r[0]).radius+=Math.max(gu,d.get(r[0])??0)+_u;continue}let i=`tag:${t}`,o=e.byId.get(i);if(!o||n){let n=r.map(e=>a.get(e).x??0),s=r.map(e=>a.get(e).y??0);o={id:i,depth:0,radius:vu(t),x:n.reduce((e,t)=>e+t,0)/r.length+uu(i,1+2*du(e)),y:s.reduce((e,t)=>e+t,0)/r.length+uu(i,2+2*du(e))}}o.role=`tag`,o.radius=vu(t),a.set(i,o);for(let e of r)p.push({id:`${i}~${e}`,source:e,target:i,count:1,part:!1,tag:!0})}return{next:a,added:o,tagLinks:p}}let gu=36,_u=16,vu=e=>40+13*e.length;function yu(e){let t=e.nodes.filter(e=>!e.petalOf),n=vs({...e,nodes:t}),r=2166136261;for(let e=0;e<n.length;e++)r=Math.imul(r^n.charCodeAt(e),16777619);return`${t.length}:${(r>>>0).toString(36)}`}function bu(e){let t=[...new Set(e.grounds.filter(e=>!e.bulb).map(e=>e.meter))];for(let n of t){let t=e.byId.get(n);if(!t||t.fx!=null&&!e.placedMeters.has(n))continue;let r=[...new Set(e.grounds.filter(e=>e.meter===n).map(e=>e.cell))].filter(t=>e.byId.has(t)).map(t=>e.byId.get(t));Gl(e);let i=[...e.junctions.values()].filter(e=>e.x!==void 0),a=[...e.byId.values(),...i].filter(e=>e.id!==n&&e.role!==`tag`);if(!a.length||!r.length)continue;let o=jl(e,(e,t)=>e===n||t===n),s=new Set(e.links.map(e=>[e.source,e.target].sort().join(`|`))),c=r.map(t=>r.map(n=>t===n?0:Math.hypot((t.x??0)-(n.x??0),(t.y??0)-(n.y??0))*(1+2*Ml(e,t.x??0,t.y??0,t.radius,t.id,n.id,o,4))*(s.has([t.id,n.id].sort().join(`|`))?3:1))),l=e.links.filter(e=>e.belt&&e.target===n).map(t=>e.byId.get(t.source)).filter(e=>!!e),u=(r,i)=>l.reduce((s,c)=>{let[l,u]=[c.x??0,c.y??0],d=a.filter(e=>e!==c&&Ts(e.x??0,e.y??0,r,i,l,u)<e.radius).length;return s+Math.hypot(l-r,u-i)*(1+4*(Ml(e,r,i,t.radius,n,c.id,o,4)+d))},0),d=a.map(e=>e.x??0),f=a.map(e=>e.y??0),p=t.radius*2+e.opts.collidePad,[m,h,g,_]=[Math.min(...d)-p,Math.max(...d)+p,Math.min(...f)-p,Math.max(...f)+p],v=Math.max(40,Math.max(h-m,_-g)/40),y=null,b=e.opts.heightPull?void 0:e.opts.heights?.get(n),[x,S]=b===void 0?[g,_]:[b,b];for(let i=x;i<=S;i+=v)for(let s=m;s<=h;s+=v){let l=0,d=!1;for(let n of a){let r=Math.hypot((n.x??0)-s,(n.y??0)-i);r<(t.radius+n.radius)*(e.placedMeters.has(n.id)||e.junctions.has(n.id)?1:.6)&&(d=!0),l+=Math.max(0,t.radius+n.radius+e.opts.collidePad-r)}if(d)continue;let f=[...r.map(r=>Math.hypot((r.x??0)-s,(r.y??0)-i)*(1+2*Ml(e,s,i,t.radius,n,r.id,o,4)))],p=r.map(()=>!1),m=l*2+u(s,i);for(let e=0;e<r.length;e++){let e=-1;for(let t=0;t<r.length;t++)!p[t]&&(e<0||f[t]<f[e])&&(e=t);p[e]=!0,m+=f[e];for(let t=0;t<r.length;t++)p[t]||(f[t]=Math.min(f[t],c[e][t]))}(!y||m<y.cost)&&(y={x:s,y:i,cost:m,crowd:l})}y&&(t.x=t.fx=y.x,t.y=t.fy=y.y,t.vx=t.vy=0,e.placedMeters.add(n),y.crowd>0&&xu(e,n))}Nl(e)}function xu(e,t){let n=[...e.junctions.values()].filter(e=>e.x!==void 0),r=[...e.byId.values(),...n].filter(e=>e.role!==`tag`),i=t=>t.rides?e.byId.get(t.rides)??t:t,a=n=>n.id===t||e.placedMeters.has(n.id)||n.fx!=null,o=(e,t,n)=>{for(let r of/* @__PURE__ */ new Set([e,i(e)]))r.x=(r.x??0)+t,r.y=(r.y??0)+n};for(let t=0;t<60;t++){let t=!1;for(let n=0;n<r.length;n++)for(let s=n+1;s<r.length;s++){let[c,l]=[r[n],r[s]];if(i(c)===i(l))continue;let[u,d]=[a(i(c)),a(i(l))];if(u&&d)continue;let f=(l.x??0)-(c.x??0),p=(l.y??0)-(c.y??0),m=Math.hypot(f,p)||1,h=c.radius+l.radius+e.opts.collidePad-m;if(h<=.5)continue;t=!0;let[g,_]=[f/m,p/m],[v,y]=u?[0,1]:d?[1,0]:[.5,.5];o(c,-g*h*v*.5,-_*h*v*.5),o(l,g*h*y*.5,_*h*y*.5)}if(!t)break;Gl(e)}}let Su=.2;var Cu=class{s;rowChoice=0;sim;settleListeners=[];constructor(e=()=>{},t={}){this.s={opts:{...nl,...t},byId:/* @__PURE__ */ new Map,links:[],springs:[],junctions:/* @__PURE__ */ new Map,rims:/* @__PURE__ */ new Map,rankY:/* @__PURE__ */ new Map,degree:/* @__PURE__ */ new Map,colX:/* @__PURE__ */ new Map,bendAt:/* @__PURE__ */ new Map,size:1,start:0,faces:[],turns:/* @__PURE__ */ new Map,nets:[],edgeEnds:/* @__PURE__ */ new Map,drawnNets:[],drawnEnds:/* @__PURE__ */ new Map,grounds:[],net:[],placedMeters:/* @__PURE__ */ new Set};let n=this.s.opts;this.sim=Oe([]).alphaMin(.01).velocityDecay(.45).force(`link`,xe([]).id(e=>e.id)).force(`charge`,ke()).force(`collide`,ve().strength(.95).iterations(2)).force(`uncross`,Fl(()=>this.s.opts.uncross,e=>e.rides?this.s.byId.get(e.rides):e)).force(`columnX`,Ae(e=>this.s.colX.get(e.id)??0)).force(`rankY`,je(e=>this.s.rankY.get(e.id)??0)).force(`up`,e=>this.stepUp(e)).force(`bends`,()=>Il(this.s)).force(`nets`,e=>Ol(this.s,e)).force(`spread`,e=>Ll(this.s,e)).force(`kinds`,e=>zl(this.s,e)).force(`clusters`,e=>Bl(this.s,e)).force(`aims`,e=>nu(this.s,e)).force(`edgeClear`,e=>this.clearEdges(e)).force(`exclusion`,()=>Rl(this.s)).force(`underVoice`,()=>Kl(this.s)).force(`heights`,e=>this.hold(e)).force(`sockets`,()=>this.above()).force(`strata`,()=>this.strata()).force(`upright`,e=>this.lean(e)).force(`lead`,e=>this.lead(e)).force(`rise`,()=>this.rise()).force(`calm`,()=>this.calm()).on(`tick`,()=>{Gl(this.s),e()}).on(`end`,()=>{this.s.junctions.size&&(Yl(this.s,e=>this.beltRuns(e)),e()),this.settleListeners.forEach(e=>e())}),this.applyOptions(),n.live||this.sim.stop()}tapeTurn(e){let t=this.s.turns.get(e);return t===void 0?void 0:t*180/Math.PI}get options(){return this.s.opts}setOptions(e){Object.keys(e).every(t=>Tu(this.s.opts[t],e[t]))||(this.s.opts={...this.s.opts,...e},this.applyOptions(),this.reheat(.4))}applyOptions(){let e=this.s.opts;this.sim.force(`link`).distance(t=>this.s.size*((t.tag||t.muxed?e.linkDistance*1.6:t.part?e.linkDistance*e.partLength:t.belt?e.linkDistance*.8:e.linkDistance)+(t.source.loom??0)+(t.target.loom??0))).strength(t=>t.tag?.12:t.ground?tl*(1-e.netPull):t.belt?.5:il(t,e)*(t.net?1-e.netPull:1)),this.sim.force(`charge`).strength(t=>this.s.size*(t.role===`tag`?e.charge*3:e.charge*(1+e.degreeRepel*Math.max(0,(this.s.degree.get(t.id)??1)-1))*(1+e.massRepel*((t.mass??1)-1)))).distanceMax(e.repelRange*this.s.size),this.sim.force(`collide`).radius(t=>(t.radius+e.collidePad)*this.s.size),this.sim.force(`columnX`).strength(t=>this.s.colX.has(t.id)?e.columnPull:e.centre),this.sim.force(`rankY`).strength(e.rankPull)}forget(){this.s.byId.clear(),this.s.placedMeters.clear(),this.s.net=[],this.s.bendAt.clear()}rowOrderFor(e){return this.s.opts.rowOrder===3?this.s.opts.rowOrders.get(yu(e))??wu(e,this.s.opts):fu(this.s.opts.rowOrder,this.s.opts.start)}rowTrial(e){if(this.s.opts.rowOrder!==3)return null;let t=Fs(e),n=yu(t);if(this.s.opts.rowOrders.has(n))return null;let{radius:r,rowOrders:i,...a}=this.s.opts;return{key:n,model:t,opts:a}}learnRows(e,t){this.s.opts={...this.s.opts,rowOrders:new Map([...this.s.opts.rowOrders,[e,t]])}}setGraph(e,t=!0,{gentle:n=!1,held:r=!1}={}){let i=Fs(e);this.s.drawnNets=i.nets??[],this.s.drawnEnds=new Map(i.edges.map(e=>[e.id,e.to]));let a=Vl(i);this.s.nets=a.nets??[],this.s.edgeEnds=new Map(a.edges.map(e=>[e.id,e.to])),a={...a,nodes:a.nodes.filter(e=>!e.petalOf)};let o=/* @__PURE__ */ new Map;for(let e of a.edges)o.has(e.target)||o.set(e.target,e.source);let s=js(a),c=e=>s.has(e.id);this.s.degree=/* @__PURE__ */ new Map;for(let e of a.edges)if(e.source!==e.target&&!c(e))for(let t of[e.source,e.target])this.s.degree.set(t,(this.s.degree.get(t)??0)+1);let l=!n&&!r&&a.nodes.filter(e=>!this.s.byId.has(e.id)).length>a.nodes.length/2,u=r?new Set(this.s.byId.keys()):null;l&&this.s.bendAt.clear(),this.calmed=!l,this.cap=n?3:12,this.s.junctions=Ul(this.s,i);let d=mu(this.s,a,l,()=>l?this.rowChoice=this.rowOrderFor(i):this.rowChoice),{next:f,added:p,tagLinks:m}=hu(this.s,a,l,o,d),h=[...this.s.byId.keys()].filter(e=>!f.has(e)).length;this.s.byId.clear();for(let[e,t]of f)this.s.byId.set(e,t);this.hold();let g=new Set(this.s.nets.flatMap(e=>e.port===`step`||e.delayed?[]:e.readers)),_=a.edges.filter(e=>!c(e)&&f.has(e.source)&&f.has(e.target)&&e.source!==e.target).map(e=>({id:e.id,source:e.source,target:e.target,count:e.count,part:e.port===`braid`||e.port===`over`,belt:!!e.belt,strength:bs(e),net:g.has(e.id)}));this.sim.nodes([...f.values()]),this.s.faces=this.s.faces.filter(e=>f.has(e.tape)&&f.has(e.to)),this.s.grounds=a.edges.filter(e=>c(e)&&f.has(e.source)&&f.has(e.target)).map(e=>({id:e.id,meter:e.target,cell:e.source,...e.bulb&&e.bulbAt?{bulb:e.bulb,at:{...e.bulbAt}}:{}})),this.s.net=this.s.net.filter(e=>f.has(e.a)&&f.has(e.b)&&this.s.grounds.some(t=>t.meter===e.meter&&t.bulb===e.bulb)),this.s.turns=eu(this.s,e=>this.position(e));let v=/* @__PURE__ */ new Map;for(let e of this.s.opts.mux>0?_:[]){let[t,n]=[f.get(e.source),f.get(e.target)];if(!t.group==!n.group)continue;let[r,i]=t.group?[n,t]:[t,n];if(r.role===`tag`||!f.has(`tag:${i.group}`))continue;e.keep=0;let a=`${r.id}=>tag:${i.group}`,o=v.get(a)??{id:a,source:r.id,target:`tag:${i.group}`,count:0,part:!1,muxed:!0};o.count+=1,v.set(a,o)}let y=this.s.grounds.map(e=>({id:`${e.id}~ground`,source:e.cell,target:e.meter,count:1,part:!1,ground:!0}));this.sim.force(`link`).links([..._,...m,...y,...v.values()]),this.flows=a.edges.filter(e=>!c(e)&&!e.belt&&f.has(e.from)&&f.has(e.to)&&e.from!==e.to).map(e=>[f.get(e.from),f.get(e.to)]),this.s.springs=_.map(e=>({id:e.id,source:typeof e.source==`object`?e.source.id:e.source,target:typeof e.target==`object`?e.target.id:e.target,belt:e.belt,strength:e.strength}));for(let e of[...this.s.rims.keys()])this.s.junctions.has(e)||this.s.rims.delete(e);let b=e=>f.has(e)||this.s.junctions.has(e);this.s.links=i.edges.filter(e=>!c(e)&&b(e.source)&&b(e.target)&&e.source!==e.target).map(e=>({id:e.id,source:e.source,target:e.target,belt:!!e.belt,strength:bs(e),kind:e.band,is:e.port===`is`,...this.s.byId.get(e.to)?.wheel&&!this.s.junctions.has(e.to)&&Kc(e)?{side:e.to}:{},...e.bulb&&e.bulbAt?{bulbAt:{x:e.bulbAt.x,y:e.bulbAt.y}}:{}})),Gl(this.s),this.sim.force(`uncross`).links(this.s.links.filter(e=>!e.is).map(e=>({source:$(this.s,e.source),target:$(this.s,e.target),w:e.strength??1,kind:e.kind})));for(let e of[...this.s.bendAt.keys()])this.s.links.some(t=>t.id===e)||this.s.bendAt.delete(e);return t&&!u&&this.reheat(l?1:n?.25:p>0||h>0?.7:.3),this.sim.force(`columnX`,this.sim.force(`columnX`).x(e=>this.s.colX.get(e.id)??0)),this.applyOptions(),this.sim.force(`rankY`,this.sim.force(`rankY`).y(e=>this.s.rankY.get(e.id)??0)),u&&this.settleHeld(u,p),{added:p,removed:h,total:f.size,structural:t}}settleHeld(e,t){let n=[];for(let t of this.s.byId.values())e.has(t.id)&&t.x!==void 0&&t.y!==void 0&&(n.push({n:t,fx:t.fx,fy:t.fy}),t.fx=t.x,t.fy=t.y);t>0&&(this.sim.alpha(.7),this.tick(60));for(let{n:e,fx:t,fy:r}of n)e.fx=t,e.fy=r,e.vx=e.vy=0;this.sim.alpha(0),this.sim.stop(),Gl(this.s)}flows=[];stepUp(e){let t=this.s.opts.upPull;if(!t)return;let n=this.s.opts.layerGap*.5;for(let[r,i]of this.flows){let a=(i.y??0)-((r.y??0)-n-r.radius-i.radius);if(a<=0)continue;let o=t*e*a*.5;i.vy=(i.vy??0)-o,r.vy=(r.vy??0)+o}}calmed=!1;cap=12;calm(){if(!this.calmed)return;let e=1-this.sim.velocityDecay(),t=this.cap;for(let n of this.s.byId.values()){let r=Math.hypot(n.vx??0,n.vy??0)*e;r>t&&(n.vx=(n.vx??0)*t/r,n.vy=(n.vy??0)*t/r)}}above(){for(let[e,t]of this.s.opts.between??[]){let n=this.s.byId.get(e),r=t.flatMap(e=>{let t=$(this.s,e);return t?.x===void 0?[]:[t.x]});n&&r.length&&n.fx==null&&(n.x=r.reduce((e,t)=>e+t,0)/r.length,n.vx=0)}for(let{lo:e,hi:t,via:n}of this.s.opts.columns??[]){let[r,i]=[this.s.byId.get(e),this.s.byId.get(t)];if(r?.x===void 0||i?.x===void 0||r.y===void 0||i.y===void 0)continue;let[a,o]=[+(r.fx==null),+(i.fx==null)];if(!a&&!o)continue;let s=n?-1/0:i.y+r.radius+i.radius+30;if(s>r.y&&(!a||s>(this.s.opts.strata?.get(r.id)?.[1]??1/0)))continue;let c=n?this.s.junctions.get(n):void 0,l=c?.x===void 0?0:c.x-i.x,u=a&&o?(r.x+i.x+l)/2:a?i.x+l:r.x,d=((r.vx??0)*a+(i.vx??0)*o)/(a+o);a&&(r.x=u,r.vx=d,r.y=Math.max(r.y,s)),o&&(i.x=u-l,i.vx=d)}if(!this.s.opts.socketsAbove)return;let e=/* @__PURE__ */ new Map;for(let t of this.s.links){let[n,r]=[$(this.s,t.source),$(this.s,t.target)];n&&r?.id.startsWith(`socket:`)&&e.set(n.id,[...e.get(n.id)??[],{n:r,...t.bulbAt?{bulb:t.bulbAt}:{}}])}for(let[t,n]of e){let e=this.s.byId.get(t);if(e?.x===void 0)continue;let r=this.s.turns.get(t);if(r!==void 0&&n.every(e=>e.bulb)){let t=r- -90*Math.PI/180,[i,a]=[Math.cos(t),Math.sin(t)],o=n.map(t=>({n:t.n,x:e.x+t.bulb.x*i-t.bulb.y*a})).sort((e,t)=>e.x-t.x);for(let e=1;e<o.length;e++)o[e].x=Math.max(o[e].x,o[e-1].x+o[e-1].n.radius+o[e].n.radius);for(let e of o)e.n.x=e.x,e.n.vx=0}else n.forEach(({n:t},r)=>{t.x=e.x+(r-(n.length-1)/2)*2*t.radius,t.vx=0})}}strata(){let e=this.s.opts.strata;if(!e)return;let t=1-this.sim.velocityDecay(),n=n=>{let r=e.get(n.id);if(!r||n.y===void 0||n.fy!=null)return;let i=n.y+(n.vy??0)*t,a=Math.min(r[1],Math.max(r[0],i));a!==i&&(n.vy=(a-n.y)/t)};if(this.s.opts.sectionLoom){let t=/* @__PURE__ */ new Map;for(let e of this.s.grounds){if(!e.bulb)continue;let n=t.get(e.meter)??t.set(e.meter,{bulbs:/* @__PURE__ */ new Set,cells:/* @__PURE__ */ new Set}).get(e.meter);n.bulbs.add(e.bulb),n.cells.add(e.cell)}for(let[n,r]of t){let t=this.s.byId.get(n);if(t?.y===void 0)continue;let i=ll({x:t.x??0,y:t.y},r.bulbs.size);for(let n of r.cells){let r=this.s.byId.get(n);if(r?.y===void 0)continue;let a=r.y+r.radius*.7+46-i;if(a<=0)continue;let o=e.get(n)?.[0]??-1/0,s=!this.s.opts.held?.has(n)&&r.fy==null?Math.min(a,r.y-o):0;s>0&&(r.y-=s,r.vy=Math.min(r.vy??0,0)),a-s>0&&t.fy==null&&(t.y+=a-s,t.vy=Math.max(t.vy??0,0))}}}if(this.s.opts.sectionLoom&&this.s.opts.loomClear)for(let[t,n]of wl(this.s)){let r=new Set(this.s.grounds.flatMap(e=>e.meter===t&&e.bulb?[e.cell]:[]));for(let i of this.s.byId.values()){let[a,o]=[i.x,i.y];if(i.id===t||r.has(i.id)||a===void 0||o===void 0||i.fx!=null)continue;let s=i.radius*.7,[c,l,u,d]=[n.x0-16-s,n.x1+16+s,n.top-46-s,n.lane+16+s];if(a<=c||a>=l||o<=u||o>=d)continue;let f=e.get(i.id)??[-1/0,1/0],p=!!this.s.opts.held?.has(i.id);[...!p&&u>=f[0]?[{d:o-u,go:()=>i.y=u}]:[],...!p&&d<=f[1]?[{d:d-o,go:()=>i.y=d}]:[],{d:a-c,go:()=>i.x=c},{d:l-a,go:()=>i.x=l}].reduce((e,t)=>t.d<e.d?t:e).go(),i.vx=0,i.vy=0}}if(this.s.opts.sectionLoom)for(let[e,t]of this.s.opts.aside??[]){let[n,r]=[this.s.byId.get(e),wl(this.s).get(t)];n?.x!==void 0&&r&&n.fx==null&&(n.x=Math.min(n.x,r.x0-16-n.radius*.7-40))}if(this.s.opts.sectionLoom&&this.s.grounds.some(e=>e.bulb))for(let{table:e,pill:t}of this.sectionLooms())for(let n of this.s.links){let[r,i]=[$(this.s,n.source),$(this.s,n.target)];if(!r||!i||r.y===void 0||i.y===void 0||r.id===e||i.id===e)continue;let[a,o]=r.y>i.y?[r,i]:[i,r];if(a.fx!=null||a.x===void 0||a.y<=t.y1||o.y>=t.y0)continue;let[s,c]=[t.x0-16-12,t.x1+16+12],l=(e,t)=>o.x+(e-o.x)*(a.y-o.y)/(t-o.y),u=Math.min(a.x,...[t.y0,t.y1].map(e=>l(s,e))),d=Math.max(a.x,...[t.y0,t.y1].map(e=>l(c,e)));u!==a.x&&d!==a.x&&(a.x=a.x-u<d-a.x?u:d,a.vx=0)}for(let e of this.s.opts.lineUp??[])for(let t=0;t<3;t++)for(let t=1;t<e.length;t++){let[n,r]=[this.s.byId.get(e[t-1]),this.s.byId.get(e[t])];if(n?.x===void 0||r?.x===void 0)continue;let i=n.x+(n.radius+r.radius)*.7+40-r.x;if(i<=0)continue;let[a,o]=[+(n.fx==null),+(r.fx==null)];(a||o)&&(n.x-=i*a/(a+o),r.x+=i*o/(a+o))}let r=this.s.opts.rainbow;if(r){let e=[...r].flatMap(([e,t])=>{let n=this.s.byId.get(e);return n?.x===void 0||n.y===void 0?[]:[{n,k:t}]});for(let t=0;t<2;t++)for(let t of e)for(let n of e){if(t.k>=n.k)continue;let e=(t.n.radius+n.n.radius)*.7+40,r=Math.abs(t.n.y-n.n.y)<e,i=t.n.x+(r?e:0)-n.n.x;if(i<=0)continue;let[a,o]=[+(t.n.fx==null),+(n.n.fx==null)];(a||o)&&(t.n.x-=i*a/(a+o),n.n.x+=i*o/(a+o),a&&(t.n.vx=Math.min(t.n.vx??0,0)),o&&(n.n.vx=Math.max(n.n.vx??0,0)))}}for(let e of this.s.byId.values())n(e)}lean(e){let[t,n]=[this.s.opts.upright,this.s.opts.feedUnder];if(!t&&!n)return;let r=new Set(this.s.nets.flatMap(e=>e.readers));for(let i of this.s.links){if(r.has(i.id))continue;let[a,o]=[$(this.s,i.source),$(this.s,i.target)];if(a?.x===void 0||o?.x===void 0||a.y===void 0||o.y===void 0)continue;let s=(o.x-a.x)*t*e*.5;a.vx=(a.vx??0)+s,o.vx=(o.vx??0)-s;let[c,l]=a.y>o.y?[a,o]:[o,a];n&&c.fx==null&&(c.vx=(c.vx??0)+(l.x-c.x)*n*e)}}rise(){let e=this.s.opts.minRise,t=this.s.opts.held,n=this.s.opts.strata;for(let e of this.s.opts.meterRise?this.s.links:[]){if(e.is)continue;let[r,i]=[$(this.s,e.source),$(this.s,e.target)],[a,o]=r?.rides?[r,i]:i?.rides?[i,r]:[void 0,void 0],s=a&&this.s.byId.get(a.rides);if(!a||!o||!s||o.rides||o===s||a.y===void 0||o.y===void 0)continue;let c=(this.s.opts.meterRise+(a.radius+o.radius)*.7-(o.y-a.y))*Su;c<=0||(!t?.has(o.id)&&o.fy==null?o.y=Math.min(n?.get(o.id)?.[1]??1/0,o.y+c):!t?.has(s.id)&&s.fy==null&&(s.y=Math.max(n?.get(s.id)?.[0]??-1/0,(s.y??0)-c)))}if(!e)return;let r=new Set(this.s.nets.flatMap(e=>e.port===`over`?e.readers:[]));for(let i of this.s.links){if(r.has(i.id)||i.is)continue;let[a,o]=[$(this.s,i.source),$(this.s,i.target)];if(a?.y===void 0||o?.y===void 0||a.y<o.y)continue;let[s,c]=[n?.get(a.id),n?.get(o.id)];if(s&&c&&s[0]===c[0]&&s[1]===c[1])continue;let l=(e+(a.radius+o.radius)*.7-(a.y-o.y))*Su;l<=0||(!t?.has(a.id)&&a.fy==null?a.y=Math.min(n?.get(a.id)?.[1]??1/0,a.y+l):!t?.has(o.id)&&o.fy==null&&(o.y=Math.max(n?.get(o.id)?.[0]??-1/0,o.y-l)))}}lead(e){let t=this.s.opts.netLead;if(t)for(let n of this.s.nets){if(n.port===`step`||n.band===`audio`||n.delayed||n.bulb)continue;let r=this.s.byId.get(n.owner),i=n.readers.flatMap(e=>{let t=$(this.s,this.s.edgeEnds.get(e)??``);return t&&t!==r&&t.x!==void 0&&t.y!==void 0?[t]:[]});if(!r||r.x===void 0||r.y===void 0||i.length<2)continue;let a=Math.min(...i.map(e=>e.x-e.radius*.7))-40-r.radius*.7,o=i.reduce((e,t)=>e+t.y,0)/i.length;r.vx=r.fx==null?(r.vx??0)+(a-r.x)*t*e:r.vx,r.fy==null&&!this.s.opts.held?.has(r.id)&&(r.vy=(r.vy??0)+(o-r.y)*t*e)}}hold(e=1){let t=this.s.opts.heights;if(!t)return;let n=this.s.opts.heightPull;if(n>0)for(let r of this.s.byId.values()){let i=t.get(r.id);i!==void 0&&r.y!==void 0&&(this.s.opts.held?.has(r.id)?(r.y=i,r.vy=0):r.vy=(r.vy??0)+(i-r.y)*n*e)}else for(let e of this.s.byId.values()){let n=t.get(e.id);n!==void 0&&(e.fy=n,e.y=n,e.vy=0)}}sectionLooms(){let e=/* @__PURE__ */ new Map,t=/* @__PURE__ */ new Map;for(let{from:e,to:n}of Al(this.s).values())t.set(e,[...t.get(e)??[],n]);let n=new Set(this.s.grounds.flatMap(e=>e.bulb?[e.meter]:[])),r=/* @__PURE__ */ new Set;for(let e of this.s.net)!e.bulb&&n.has(e.a)&&(t.set(e.a,[...t.get(e.a)??[],e.b]),r.add(`${e.a}~${e.b}`));for(let t of this.s.grounds){if(!t.bulb||!t.at)continue;let n=e.get(t.meter)??e.set(t.meter,/* @__PURE__ */ new Map).get(t.meter),r=n.get(t.bulb)??n.set(t.bulb,{at:t.at,to:[]}).get(t.bulb);r.to.includes(t.cell)||r.to.push(t.cell)}return[...e].flatMap(([e,n])=>{let i=this.s.byId.get(e);if(!i||i.x===void 0||i.y===void 0)return[];let a=[...n].sort((e,t)=>e[1].at.x-t[1].at.x),o={x:i.x,y:i.y},s=a.map((e,t)=>ul(o,t,a.length)),c=a.map(([e,t],n)=>({bulb:e,from:s[n],to:t.to.flatMap(e=>{let t=this.s.byId.get(e);return t&&t.x!==void 0&&t.y!==void 0?[{id:e,x:t.x,y:t.y,r:t.radius*.7}]:[]})})),l=(t.get(e)??[]).flatMap(t=>{let n=$(this.s,t);return n?.x!==void 0&&n.y!==void 0?[{id:t,x:n.x,y:n.y,r:n.radius*.7,rise:r.has(`${e}~${t}`)}]:[]}),u=e=>{let t=e?$(this.s,e):void 0;return t?.x!==void 0&&t.y!==void 0?{x:t.x,y:t.y}:void 0},d=this.s.grounds.find(t=>t.cell===e&&!t.bulb)?.meter,f=this.s.net.find(t=>!t.bulb&&t.meter===d&&(t.a===e||t.b===e)),p=f?f.a===e?f.b:f.a:d,m=this.s.links.map(t=>t.source===e?t.target:t.target===e?t.source:void 0).find(e=>e!==void 0&&e!==d&&($(this.s,e)?.y??-1/0)>i.y),h=dl(o,u(p),u(m)),g=bl({x:i.x,y:i.y,r:i.radius*.7},c,l,h.meter);return[{table:e,strands:g,pill:Cl(o,s,h,g),hub:o,contacts:s,ports:h,feeds:{meter:p,select:m}}]})}loomTables(){return new Set(wl(this.s).keys())}placed(){let e=[...[...this.s.byId.values()].map(e=>({id:e.id,x:e.x??0,y:e.y??0,r:e.radius,tags:e.tags,label:e.role===`tag`})),...[...this.s.byId.values()].flatMap(e=>e.body&&e.x!==void 0?[{id:`${e.id}#body`,x:e.x,y:(e.y??0)+e.body*.55,r:e.body*.45,label:!0,of:e.id}]:[]),...[...this.s.junctions.values()].flatMap(e=>e.x===void 0?[]:[{id:e.id,x:e.x,y:e.y??0,r:e.radius,label:!0,of:e.rides}])],t=Al(this.s),n=wl(this.s),r=new Set(this.s.drawnNets.flatMap(e=>e.readers)),i=this.s.opts.strata?r:null,a=(e,t)=>this.sigmoid(e,t);return{nodes:e,edges:[...this.s.links.flatMap(e=>{let o=t.get(e.id);if(o&&n.has(o.from))return[];if(o)return[{a:o.from,b:o.to,mid:void 0,weight:e.strength,kind:e.kind}];let s=this.beltRuns(e),c=(!s&&e.side&&!r.has(e.id)?this.sideLine(e.side===e.source?e.target:e.source,e.side,this.s.bendAt.get(e.id)):void 0)??(i&&!s&&!i.has(e.id)?a(e.source,e.target):void 0);return[{a:e.source,b:e.target,mid:this.s.bendAt.get(e.id),runs:s,...c?{path:c}:{},weight:e.strength,kind:e.kind}]}),...this.s.opts.sectionLoom?this.sectionLooms().flatMap(e=>e.strands.map(t=>t.join?{a:t.join,b:t.to,path:t.pieces,weight:2,kind:`sync`}:{a:`${e.table}@${t.bulb}`,b:t.to,path:t.pieces,loom:e.table,weight:2,kind:`sync`})):[],...this.s.net.filter(e=>!(this.s.opts.sectionLoom&&(e.bulb||n.has(e.a)))).map(e=>{let t=e.at&&this.s.byId.get(e.a);return t?{a:`${e.a}@${e.bulb}`,b:e.b,from:{x:(t.x??0)+e.at.x,y:(t.y??0)+e.at.y},weight:2,kind:`sync`}:{a:e.a,b:e.b,mid:void 0,weight:2,kind:`sync`}})]}}sigmoid(e,t){let[n,r]=[$(this.s,e),$(this.s,t)];if(!n||!r||n.x===void 0||r.x===void 0||Math.abs((n.y??0)-(r.y??0))<20)return;let[i,a,o,s]=[n.x,n.y??0,r.x,r.y??0],c=(a+s)/2,l=Array.from({length:17},(e,t)=>{let n=t/16,[r,l,u,d]=[(1-n)**3,3*(1-n)**2*n,3*(1-n)*n**2,n**3];return{x:(r+l)*i+(u+d)*o,y:r*a+(l+u)*c+d*s}});return l.slice(1).map((e,t)=>[l[t].x,l[t].y,e.x,e.y])}sideLine(e,t,n){let[r,i]=[$(this.s,e),this.s.byId.get(t)];if(!r||!i||r.x===void 0||i.x===void 0||!i.wheel)return;let[a,o,s,c]=[r.x,r.y??0,i.x,i.y??0],l=a<=s?-1:1,[u,d]=[s+l*i.wheel/2,c],f=n??{x:(a+s)/2,y:(o+c)/2},p=this.s.opts.strata?{x:a,y:(o+d)/2}:{x:2*f.x-(a+s)/2,y:2*f.y-(o+c)/2},m={x:u+l*Wc(u-a),y:d},h=Array.from({length:17},(e,t)=>{let n=t/16,[r,i,s,c]=[(1-n)**3,3*(1-n)**2*n,3*(1-n)*n**2,n**3];return{x:r*a+i*p.x+s*m.x+c*u,y:r*o+i*p.y+s*m.y+c*d}});return[...h.slice(1).map((e,t)=>[h[t].x,h[t].y,e.x,e.y]),[u,d,s,c]]}drawnLines(){let e=Al(this.s),t=new Set(this.s.drawnNets.flatMap(e=>e.readers)),n=this.s.opts.strata?t:null;return this.s.links.flatMap(r=>{if(r.is||r.belt)return[];let i=e.get(r.id),[a,o]=i?[i.from,i.to]:[r.source,r.target],s=!i&&r.side&&!t.has(r.id)?this.sideLine(r.side===r.source?r.target:r.source,r.side,this.s.bendAt.get(r.id)):void 0;if(s)return[{a,b:o,pieces:s}];let c=!i&&n&&!n.has(r.id)?this.sigmoid(a,o):void 0;if(c)return[{a,b:o,pieces:c}];let[l,u]=[$(this.s,a),$(this.s,o)];if(!l||!u||l.x===void 0||u.x===void 0)return[];let[d,f,p,m]=[l.x,l.y??0,u.x,u.y??0],h=(i?void 0:this.s.bendAt.get(r.id))??{x:(d+p)/2,y:(f+m)/2},g=Array.from({length:9},(e,t)=>ws(d,f,h.x,h.y,p,m,t/8));return[{a,b:o,pieces:g.slice(1).map((e,t)=>[g[t].x,g[t].y,e.x,e.y])}]})}clearEdges(e){let t=this.s.opts.edgeClear*e;if(t<=0)return;let n=[...this.s.byId.values()].flatMap(e=>e.role===`tag`||e.x===void 0||e.y===void 0?[]:[{n:e,x:e.x,y:e.y,r:e.radius*.8},...e.body?[{n:e,x:e.x,y:e.y+e.body*.55,r:e.body*.45}]:[]]);for(let e of this.s.junctions.values()){let t=this.s.byId.get(e.rides??``);t&&e.x!==void 0&&e.y!==void 0&&n.push({n:t,x:e.x,y:e.y,r:e.radius})}let r=e=>{let t=$(this.s,e);return t?.rides?this.s.byId.get(t.rides):t};for(let e of this.drawnLines()){let[i,a]=[r(e.a),r(e.b)],[o,s,c,l]=[1/0,1/0,-1/0,-1/0];for(let[t,n,r,i]of e.pieces)[o,s,c,l]=[Math.min(o,t,r),Math.min(s,n,i),Math.max(c,t,r),Math.max(l,n,i)];for(let r of n){if(r.n===i||r.n===a||r.x<o-r.r||r.x>c+r.r||r.y<s-r.r||r.y>l+r.r)continue;let n={d:1/0,x:0,y:0};for(let[t,i,a,o]of e.pieces){let[e,s]=[a-t,o-i],c=Math.max(0,Math.min(1,((r.x-t)*e+(r.y-i)*s)/(e*e+s*s||1))),[l,u]=[t+c*e,i+c*s],d=Math.hypot(r.x-l,r.y-u);d<n.d&&(n={d,x:l,y:u})}if(n.d>=r.r)continue;let[u,d]=n.d>.001?[(r.x-n.x)/n.d,(r.y-n.y)/n.d]:[1,0],f=(r.r-n.d)*t;r.n.vx=(r.n.vx??0)+u*f,r.n.vy=(r.n.vy??0)+d*f;for(let e of[i,a])e&&(e.vx=(e.vx??0)-u*f*.25,e.vy=(e.vy??0)-d*f*.25)}}}beltRuns(e){if(!e.belt)return;let t=this.s.byId.get(e.source),n=this.s.byId.get(e.target);if(!t||!n)return;let[r,i]=Ns(n.radius,t.radius,1);return Ms({x:n.x??0,y:n.y??0},r,{x:t.x??0,y:t.y??0},i)?.map(([e,t])=>[e.x,e.y,t.x,t.y])}layNet(){this.s.opts.placeLast&&this.placeMeters(),this.s.opts.heightPull||this.hold(),Yl(this.s,e=>this.beltRuns(e)),this.meterNet()}placeMeters(){bu(this.s)}meterNet(){return Nl(this.s)}drawnCrossings(){let{nodes:e,edges:t}=this.placed();return Es(e,t)}quality(){let{nodes:e,edges:t}=this.placed();return As(e,t,tu(this.s))}bend(e){let t=this.s.bendAt.get(e);return t?{x:t.x,y:t.y}:void 0}bends(){return new Map([...this.s.bendAt].map(([e,t])=>[e,{x:t.x,y:t.y}]))}netTree(e){return Dl(this.s,e,this.s.drawnEnds)}readers(){return kl(this.s)}reheat(e=.5){this.sim.alpha(Math.max(this.sim.alpha(),e)),this.s.opts.live&&this.sim.restart()}tick(e=1){for(let t=0;t<e;t++)this.sim.tick(1),Gl(this.s)}position(e){return al(this.s,e)}get alpha(){return this.sim.alpha()}dragStart(e,t,n){let r=this.s.byId.get(e);r&&(r.fx=t,r.fy=(this.s.opts.heightPull&&!this.s.opts.held?.has(e)?void 0:this.s.opts.heights?.get(e))??n,this.sim.alphaTarget(.3),this.s.opts.live&&this.sim.restart())}drag(e,t,n){let r=this.s.byId.get(e);r&&(r.fx=t,r.fy=(this.s.opts.heightPull&&!this.s.opts.held?.has(e)?void 0:this.s.opts.heights?.get(e))??n)}dragEnd(e,t=!1){let n=this.s.byId.get(e);this.sim.alphaTarget(0),n&&!t&&(n.fx=null,n.fy=null)}isPinned(e){return this.s.byId.get(e)?.fx!=null}unpin(e){let t=this.s.byId.get(e);t&&(t.fx=null,t.fy=null,this.reheat(.3))}onSettle(e){return this.settleListeners.push(e),()=>this.settleListeners=this.settleListeners.filter(t=>t!==e)}destroy(){this.sim.stop(),this.sim.on(`tick`,null).on(`end`,null),this.settleListeners=[]}};function wu(e,t={}){let n={...nl,...t},r={code:0,crossings:1/0,cost:1/0};for(let t=0;t<Math.max(1,n.starts);t++)for(let i of[0,1]){let a=new Cu(void 0,{...n,live:!1,rowOrder:i,start:t});a.setGraph(e),a.tick(n.trial),a.layNet();let o=a.quality();a.destroy();let s=o.crossings+n.underWeight*o.under;(s<r.crossings||s===r.crossings&&o.cost<r.cost)&&(r={code:fu(i,t),crossings:s,cost:o.cost})}return r.code}function Tu(e,t){if(Object.is(e,t))return!0;if(typeof e!=`object`||typeof t!=`object`||e===null||t===null)return!1;if(e instanceof Map){if(!(t instanceof Map)||e.size!==t.size)return!1;for(let[n,r]of e)if(!t.has(n)||!Tu(r,t.get(n)))return!1;return!0}if(e instanceof Set){if(!(t instanceof Set)||e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}if(Array.isArray(e))return Array.isArray(t)&&e.length===t.length&&e.every((e,n)=>Tu(e,t[n]));if(t instanceof Map||t instanceof Set||Array.isArray(t)||Object.getPrototypeOf(e)!==Object.prototype||Object.getPrototypeOf(t)!==Object.prototype)return!1;let n=Object.keys(e),r=t;return n.length===Object.keys(t).length&&n.every(t=>t in r&&Tu(e[t],r[t]))}self.onmessage=e=>{let{id:t,model:n,opts:r}=e.data;postMessage({id:t,code:wu(n,r)})}})();