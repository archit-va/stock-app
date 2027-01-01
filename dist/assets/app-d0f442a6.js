const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/heic2any-5dedb550.js","assets/index-ad904d0e.js","assets/index-28380189.css","assets/esm-f6718664.js","assets/esm-db8eec43.js","assets/browser-1341f390.js","assets/reports-f5a502b2.js","assets/xl-1d25d35a.js","assets/import-8d9bcd4a.js","assets/backup-230a5f8e.js"])))=>i.map(i=>d[i]);
import{j as f,a as yy,r as b,R as vy,_ as Ir}from"./index-ad904d0e.js";function Yf({className:n=""}){return f.jsxs("span",{className:`text-xs text-slate-400 ${n}`,children:["v","1.28"," · ","1 Jan 2027, 8:44 pm"]})}yy();/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function gi(){return gi=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(n[r]=t[r])}return n},gi.apply(null,arguments)}var jn;(function(n){n.Pop="POP",n.Push="PUSH",n.Replace="REPLACE"})(jn||(jn={}));const Mh="popstate";function wy(n){n===void 0&&(n={});function e(r,s){let{pathname:i,search:o,hash:c}=r.location;return Cc("",{pathname:i,search:o,hash:c},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function t(r,s){return typeof s=="string"?s:Go(s)}return Ey(e,t,null,n)}function Me(n,e){if(n===!1||n===null||typeof n>"u")throw new Error(e)}function Xf(n,e){if(!n){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function Iy(){return Math.random().toString(36).substr(2,8)}function Lh(n,e){return{usr:n.state,key:n.key,idx:e}}function Cc(n,e,t,r){return t===void 0&&(t=null),gi({pathname:typeof n=="string"?n:n.pathname,search:"",hash:""},typeof e=="string"?Is(e):e,{state:t,key:e&&e.key||r||Iy()})}function Go(n){let{pathname:e="/",search:t="",hash:r=""}=n;return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),r&&r!=="#"&&(e+=r.charAt(0)==="#"?r:"#"+r),e}function Is(n){let e={};if(n){let t=n.indexOf("#");t>=0&&(e.hash=n.substr(t),n=n.substr(0,t));let r=n.indexOf("?");r>=0&&(e.search=n.substr(r),n=n.substr(0,r)),n&&(e.pathname=n)}return e}function Ey(n,e,t,r){r===void 0&&(r={});let{window:s=document.defaultView,v5Compat:i=!1}=r,o=s.history,c=jn.Pop,l=null,u=d();u==null&&(u=0,o.replaceState(gi({},o.state,{idx:u}),""));function d(){return(o.state||{idx:null}).idx}function m(){c=jn.Pop;let T=d(),C=T==null?null:T-u;u=T,l&&l({action:c,location:x.location,delta:C})}function g(T,C){c=jn.Push;let j=Cc(x.location,T,C);u=d()+1;let L=Lh(j,u),D=x.createHref(j);try{o.pushState(L,"",D)}catch(V){if(V instanceof DOMException&&V.name==="DataCloneError")throw V;s.location.assign(D)}i&&l&&l({action:c,location:x.location,delta:1})}function _(T,C){c=jn.Replace;let j=Cc(x.location,T,C);u=d();let L=Lh(j,u),D=x.createHref(j);o.replaceState(L,"",D),i&&l&&l({action:c,location:x.location,delta:0})}function v(T){let C=s.location.origin!=="null"?s.location.origin:s.location.href,j=typeof T=="string"?T:Go(T);return j=j.replace(/ $/,"%20"),Me(C,"No window.location.(origin|href) available to create URL for href: "+j),new URL(j,C)}let x={get action(){return c},get location(){return n(s,o)},listen(T){if(l)throw new Error("A history only accepts one active listener");return s.addEventListener(Mh,m),l=T,()=>{s.removeEventListener(Mh,m),l=null}},createHref(T){return e(s,T)},createURL:v,encodeLocation(T){let C=v(T);return{pathname:C.pathname,search:C.search,hash:C.hash}},push:g,replace:_,go(T){return o.go(T)}};return x}var jh;(function(n){n.data="data",n.deferred="deferred",n.redirect="redirect",n.error="error"})(jh||(jh={}));function Ty(n,e,t){return t===void 0&&(t="/"),by(n,e,t)}function by(n,e,t,r){let s=typeof e=="string"?Is(e):e,i=os(s.pathname||"/",t);if(i==null)return null;let o=Zf(n);xy(o);let c=null,l=My(i);for(let u=0;c==null&&u<o.length;++u)c=Vy(o[u],l);return c}function Zf(n,e,t,r){e===void 0&&(e=[]),t===void 0&&(t=[]),r===void 0&&(r="");let s=(i,o,c)=>{let l={relativePath:c===void 0?i.path||"":c,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};l.relativePath.startsWith("/")&&(Me(l.relativePath.startsWith(r),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(r.length));let u=Un([r,l.relativePath]),d=t.concat(l);i.children&&i.children.length>0&&(Me(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),Zf(i.children,e,d,u)),!(i.path==null&&!i.index)&&e.push({path:u,score:ky(u,i.index),routesMeta:d})};return n.forEach((i,o)=>{var c;if(i.path===""||!((c=i.path)!=null&&c.includes("?")))s(i,o);else for(let l of em(i.path))s(i,o,l)}),e}function em(n){let e=n.split("/");if(e.length===0)return[];let[t,...r]=e,s=t.endsWith("?"),i=t.replace(/\?$/,"");if(r.length===0)return s?[i,""]:[i];let o=em(r.join("/")),c=[];return c.push(...o.map(l=>l===""?i:[i,l].join("/"))),s&&c.push(...o),c.map(l=>n.startsWith("/")&&l===""?"/":l)}function xy(n){n.sort((e,t)=>e.score!==t.score?t.score-e.score:Dy(e.routesMeta.map(r=>r.childrenIndex),t.routesMeta.map(r=>r.childrenIndex)))}const Ay=/^:[\w-]+$/,Ry=3,Sy=2,Py=1,Cy=10,Ny=-2,Fh=n=>n==="*";function ky(n,e){let t=n.split("/"),r=t.length;return t.some(Fh)&&(r+=Ny),e&&(r+=Sy),t.filter(s=>!Fh(s)).reduce((s,i)=>s+(Ay.test(i)?Ry:i===""?Py:Cy),r)}function Dy(n,e){return n.length===e.length&&n.slice(0,-1).every((r,s)=>r===e[s])?n[n.length-1]-e[e.length-1]:0}function Vy(n,e,t){let{routesMeta:r}=n,s={},i="/",o=[];for(let c=0;c<r.length;++c){let l=r[c],u=c===r.length-1,d=i==="/"?e:e.slice(i.length)||"/",m=Nc({path:l.relativePath,caseSensitive:l.caseSensitive,end:u},d),g=l.route;if(!m)return null;Object.assign(s,m.params),o.push({params:s,pathname:Un([i,m.pathname]),pathnameBase:Fy(Un([i,m.pathnameBase])),route:g}),m.pathnameBase!=="/"&&(i=Un([i,m.pathnameBase]))}return o}function Nc(n,e){typeof n=="string"&&(n={path:n,caseSensitive:!1,end:!0});let[t,r]=Oy(n.path,n.caseSensitive,n.end),s=e.match(t);if(!s)return null;let i=s[0],o=i.replace(/(.)\/+$/,"$1"),c=s.slice(1);return{params:r.reduce((u,d,m)=>{let{paramName:g,isOptional:_}=d;if(g==="*"){let x=c[m]||"";o=i.slice(0,i.length-x.length).replace(/(.)\/+$/,"$1")}const v=c[m];return _&&!v?u[g]=void 0:u[g]=(v||"").replace(/%2F/g,"/"),u},{}),pathname:i,pathnameBase:o,pattern:n}}function Oy(n,e,t){e===void 0&&(e=!1),t===void 0&&(t=!0),Xf(n==="*"||!n.endsWith("*")||n.endsWith("/*"),'Route path "'+n+'" will be treated as if it were '+('"'+n.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+n.replace(/\*$/,"/*")+'".'));let r=[],s="^"+n.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,c,l)=>(r.push({paramName:c,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return n.endsWith("*")?(r.push({paramName:"*"}),s+=n==="*"||n==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?s+="\\/*$":n!==""&&n!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,e?void 0:"i"),r]}function My(n){try{return n.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Xf(!1,'The URL path "'+n+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),n}}function os(n,e){if(e==="/")return n;if(!n.toLowerCase().startsWith(e.toLowerCase()))return null;let t=e.endsWith("/")?e.length-1:e.length,r=n.charAt(t);return r&&r!=="/"?null:n.slice(t)||"/"}function Ly(n,e){e===void 0&&(e="/");let{pathname:t,search:r="",hash:s=""}=typeof n=="string"?Is(n):n,i;return t?(t=tm(t),t.startsWith("/")?i=Uh(t.substring(1),"/"):i=Uh(t,e)):i=e,{pathname:i,search:Uy(r),hash:By(s)}}function Uh(n,e){let t=e.replace(/\/+$/,"").split("/");return n.split("/").forEach(s=>{s===".."?t.length>1&&t.pop():s!=="."&&t.push(s)}),t.length>1?t.join("/"):"/"}function ic(n,e,t,r){return"Cannot include a '"+n+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function jy(n){return n.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function wl(n,e){let t=jy(n);return e?t.map((r,s)=>s===t.length-1?r.pathname:r.pathnameBase):t.map(r=>r.pathnameBase)}function Il(n,e,t,r){r===void 0&&(r=!1);let s;typeof n=="string"?s=Is(n):(s=gi({},n),Me(!s.pathname||!s.pathname.includes("?"),ic("?","pathname","search",s)),Me(!s.pathname||!s.pathname.includes("#"),ic("#","pathname","hash",s)),Me(!s.search||!s.search.includes("#"),ic("#","search","hash",s)));let i=n===""||s.pathname==="",o=i?"/":s.pathname,c;if(o==null)c=t;else{let m=e.length-1;if(!r&&o.startsWith("..")){let g=o.split("/");for(;g[0]==="..";)g.shift(),m-=1;s.pathname=g.join("/")}c=m>=0?e[m]:"/"}let l=Ly(s,c),u=o&&o!=="/"&&o.endsWith("/"),d=(i||o===".")&&t.endsWith("/");return!l.pathname.endsWith("/")&&(u||d)&&(l.pathname+="/"),l}const tm=n=>n.replace(/\/\/+/g,"/"),Un=n=>tm(n.join("/")),Fy=n=>n.replace(/\/+$/,"").replace(/^\/*/,"/"),Uy=n=>!n||n==="?"?"":n.startsWith("?")?n:"?"+n,By=n=>!n||n==="#"?"":n.startsWith("#")?n:"#"+n;function $y(n){return n!=null&&typeof n.status=="number"&&typeof n.statusText=="string"&&typeof n.internal=="boolean"&&"data"in n}const nm=["post","put","patch","delete"];new Set(nm);const qy=["get",...nm];new Set(qy);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function _i(){return _i=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(n[r]=t[r])}return n},_i.apply(null,arguments)}const ma=b.createContext(null),rm=b.createContext(null),_n=b.createContext(null),pa=b.createContext(null),yn=b.createContext({outlet:null,matches:[],isDataRoute:!1}),sm=b.createContext(null);function zy(n,e){let{relative:t}=e===void 0?{}:e;Es()||Me(!1);let{basename:r,navigator:s}=b.useContext(_n),{hash:i,pathname:o,search:c}=ga(n,{relative:t}),l=o;return r!=="/"&&(l=o==="/"?r:Un([r,o])),s.createHref({pathname:l,search:c,hash:i})}function Es(){return b.useContext(pa)!=null}function Ts(){return Es()||Me(!1),b.useContext(pa).location}function im(n){b.useContext(_n).static||b.useLayoutEffect(n)}function om(){let{isDataRoute:n}=b.useContext(yn);return n?iv():Gy()}function Gy(){Es()||Me(!1);let n=b.useContext(ma),{basename:e,future:t,navigator:r}=b.useContext(_n),{matches:s}=b.useContext(yn),{pathname:i}=Ts(),o=JSON.stringify(wl(s,t.v7_relativeSplatPath)),c=b.useRef(!1);return im(()=>{c.current=!0}),b.useCallback(function(u,d){if(d===void 0&&(d={}),!c.current)return;if(typeof u=="number"){r.go(u);return}let m=Il(u,JSON.parse(o),i,d.relative==="path");n==null&&e!=="/"&&(m.pathname=m.pathname==="/"?e:Un([e,m.pathname])),(d.replace?r.replace:r.push)(m,d.state,d)},[e,r,o,i,n])}const Ky=b.createContext(null);function Wy(n){let e=b.useContext(yn).outlet;return e&&b.createElement(Ky.Provider,{value:n},e)}function ga(n,e){let{relative:t}=e===void 0?{}:e,{future:r}=b.useContext(_n),{matches:s}=b.useContext(yn),{pathname:i}=Ts(),o=JSON.stringify(wl(s,r.v7_relativeSplatPath));return b.useMemo(()=>Il(n,JSON.parse(o),i,t==="path"),[n,o,i,t])}function Hy(n,e){return Qy(n,e)}function Qy(n,e,t,r){Es()||Me(!1);let{navigator:s}=b.useContext(_n),{matches:i}=b.useContext(yn),o=i[i.length-1],c=o?o.params:{};o&&o.pathname;let l=o?o.pathnameBase:"/";o&&o.route;let u=Ts(),d;if(e){var m;let T=typeof e=="string"?Is(e):e;l==="/"||(m=T.pathname)!=null&&m.startsWith(l)||Me(!1),d=T}else d=u;let g=d.pathname||"/",_=g;if(l!=="/"){let T=l.replace(/^\//,"").split("/");_="/"+g.replace(/^\//,"").split("/").slice(T.length).join("/")}let v=Ty(n,{pathname:_}),x=ev(v&&v.map(T=>Object.assign({},T,{params:Object.assign({},c,T.params),pathname:Un([l,s.encodeLocation?s.encodeLocation(T.pathname).pathname:T.pathname]),pathnameBase:T.pathnameBase==="/"?l:Un([l,s.encodeLocation?s.encodeLocation(T.pathnameBase).pathname:T.pathnameBase])})),i,t,r);return e&&x?b.createElement(pa.Provider,{value:{location:_i({pathname:"/",search:"",hash:"",state:null,key:"default"},d),navigationType:jn.Pop}},x):x}function Jy(){let n=sv(),e=$y(n)?n.status+" "+n.statusText:n instanceof Error?n.message:JSON.stringify(n),t=n instanceof Error?n.stack:null,s={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return b.createElement(b.Fragment,null,b.createElement("h2",null,"Unexpected Application Error!"),b.createElement("h3",{style:{fontStyle:"italic"}},e),t?b.createElement("pre",{style:s},t):null,null)}const Yy=b.createElement(Jy,null);class Xy extends b.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error("React Router caught the following error during render",e,t)}render(){return this.state.error!==void 0?b.createElement(yn.Provider,{value:this.props.routeContext},b.createElement(sm.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function Zy(n){let{routeContext:e,match:t,children:r}=n,s=b.useContext(ma);return s&&s.static&&s.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=t.route.id),b.createElement(yn.Provider,{value:e},r)}function ev(n,e,t,r){var s;if(e===void 0&&(e=[]),t===void 0&&(t=null),r===void 0&&(r=null),n==null){var i;if(!t)return null;if(t.errors)n=t.matches;else if((i=r)!=null&&i.v7_partialHydration&&e.length===0&&!t.initialized&&t.matches.length>0)n=t.matches;else return null}let o=n,c=(s=t)==null?void 0:s.errors;if(c!=null){let d=o.findIndex(m=>m.route.id&&(c==null?void 0:c[m.route.id])!==void 0);d>=0||Me(!1),o=o.slice(0,Math.min(o.length,d+1))}let l=!1,u=-1;if(t&&r&&r.v7_partialHydration)for(let d=0;d<o.length;d++){let m=o[d];if((m.route.HydrateFallback||m.route.hydrateFallbackElement)&&(u=d),m.route.id){let{loaderData:g,errors:_}=t,v=m.route.loader&&g[m.route.id]===void 0&&(!_||_[m.route.id]===void 0);if(m.route.lazy||v){l=!0,u>=0?o=o.slice(0,u+1):o=[o[0]];break}}}return o.reduceRight((d,m,g)=>{let _,v=!1,x=null,T=null;t&&(_=c&&m.route.id?c[m.route.id]:void 0,x=m.route.errorElement||Yy,l&&(u<0&&g===0?(ov("route-fallback"),v=!0,T=null):u===g&&(v=!0,T=m.route.hydrateFallbackElement||null)));let C=e.concat(o.slice(0,g+1)),j=()=>{let L;return _?L=x:v?L=T:m.route.Component?L=b.createElement(m.route.Component,null):m.route.element?L=m.route.element:L=d,b.createElement(Zy,{match:m,routeContext:{outlet:d,matches:C,isDataRoute:t!=null},children:L})};return t&&(m.route.ErrorBoundary||m.route.errorElement||g===0)?b.createElement(Xy,{location:t.location,revalidation:t.revalidation,component:x,error:_,children:j(),routeContext:{outlet:null,matches:C,isDataRoute:!0}}):j()},null)}var am=(function(n){return n.UseBlocker="useBlocker",n.UseRevalidator="useRevalidator",n.UseNavigateStable="useNavigate",n})(am||{}),cm=(function(n){return n.UseBlocker="useBlocker",n.UseLoaderData="useLoaderData",n.UseActionData="useActionData",n.UseRouteError="useRouteError",n.UseNavigation="useNavigation",n.UseRouteLoaderData="useRouteLoaderData",n.UseMatches="useMatches",n.UseRevalidator="useRevalidator",n.UseNavigateStable="useNavigate",n.UseRouteId="useRouteId",n})(cm||{});function tv(n){let e=b.useContext(ma);return e||Me(!1),e}function nv(n){let e=b.useContext(rm);return e||Me(!1),e}function rv(n){let e=b.useContext(yn);return e||Me(!1),e}function lm(n){let e=rv(),t=e.matches[e.matches.length-1];return t.route.id||Me(!1),t.route.id}function sv(){var n;let e=b.useContext(sm),t=nv(),r=lm();return e!==void 0?e:(n=t.errors)==null?void 0:n[r]}function iv(){let{router:n}=tv(am.UseNavigateStable),e=lm(cm.UseNavigateStable),t=b.useRef(!1);return im(()=>{t.current=!0}),b.useCallback(function(s,i){i===void 0&&(i={}),t.current&&(typeof s=="number"?n.navigate(s):n.navigate(s,_i({fromRouteId:e},i)))},[n,e])}const Bh={};function ov(n,e,t){Bh[n]||(Bh[n]=!0)}function av(n,e){n==null||n.v7_startTransition,n==null||n.v7_relativeSplatPath}function kc(n){let{to:e,replace:t,state:r,relative:s}=n;Es()||Me(!1);let{future:i,static:o}=b.useContext(_n),{matches:c}=b.useContext(yn),{pathname:l}=Ts(),u=om(),d=Il(e,wl(c,i.v7_relativeSplatPath),l,s==="path"),m=JSON.stringify(d);return b.useEffect(()=>u(JSON.parse(m),{replace:t,state:r,relative:s}),[u,m,s,t,r]),null}function um(n){return Wy(n.context)}function ft(n){Me(!1)}function cv(n){let{basename:e="/",children:t=null,location:r,navigationType:s=jn.Pop,navigator:i,static:o=!1,future:c}=n;Es()&&Me(!1);let l=e.replace(/^\/*/,"/"),u=b.useMemo(()=>({basename:l,navigator:i,static:o,future:_i({v7_relativeSplatPath:!1},c)}),[l,c,i,o]);typeof r=="string"&&(r=Is(r));let{pathname:d="/",search:m="",hash:g="",state:_=null,key:v="default"}=r,x=b.useMemo(()=>{let T=os(d,l);return T==null?null:{location:{pathname:T,search:m,hash:g,state:_,key:v},navigationType:s}},[l,d,m,g,_,v,s]);return x==null?null:b.createElement(_n.Provider,{value:u},b.createElement(pa.Provider,{children:t,value:x}))}function lv(n){let{children:e,location:t}=n;return Hy(Dc(e),t)}new Promise(()=>{});function Dc(n,e){e===void 0&&(e=[]);let t=[];return b.Children.forEach(n,(r,s)=>{if(!b.isValidElement(r))return;let i=[...e,s];if(r.type===b.Fragment){t.push.apply(t,Dc(r.props.children,i));return}r.type!==ft&&Me(!1),!r.props.index||!r.props.children||Me(!1);let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=Dc(r.props.children,i)),t.push(o)}),t}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ko(){return Ko=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(n[r]=t[r])}return n},Ko.apply(null,arguments)}function hm(n,e){if(n==null)return{};var t={};for(var r in n)if({}.hasOwnProperty.call(n,r)){if(e.indexOf(r)!==-1)continue;t[r]=n[r]}return t}function uv(n){return!!(n.metaKey||n.altKey||n.ctrlKey||n.shiftKey)}function hv(n,e){return n.button===0&&(!e||e==="_self")&&!uv(n)}const dv=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],fv=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],mv="6";try{window.__reactRouterVersion=mv}catch{}const pv=b.createContext({isTransitioning:!1}),gv="startTransition",$h=vy[gv];function _v(n){let{basename:e,children:t,future:r,window:s}=n,i=b.useRef();i.current==null&&(i.current=wy({window:s,v5Compat:!0}));let o=i.current,[c,l]=b.useState({action:o.action,location:o.location}),{v7_startTransition:u}=r||{},d=b.useCallback(m=>{u&&$h?$h(()=>l(m)):l(m)},[l,u]);return b.useLayoutEffect(()=>o.listen(d),[o,d]),b.useEffect(()=>av(r),[r]),b.createElement(cv,{basename:e,children:t,location:c.location,navigationType:c.action,navigator:o,future:r})}const yv=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",vv=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,wv=b.forwardRef(function(e,t){let{onClick:r,relative:s,reloadDocument:i,replace:o,state:c,target:l,to:u,preventScrollReset:d,viewTransition:m}=e,g=hm(e,dv),{basename:_}=b.useContext(_n),v,x=!1;if(typeof u=="string"&&vv.test(u)&&(v=u,yv))try{let L=new URL(window.location.href),D=u.startsWith("//")?new URL(L.protocol+u):new URL(u),V=os(D.pathname,_);D.origin===L.origin&&V!=null?u=V+D.search+D.hash:x=!0}catch{}let T=zy(u,{relative:s}),C=Ev(u,{replace:o,state:c,target:l,preventScrollReset:d,relative:s,viewTransition:m});function j(L){r&&r(L),L.defaultPrevented||C(L)}return b.createElement("a",Ko({},g,{href:v||T,onClick:x||i?r:j,ref:t,target:l}))}),dm=b.forwardRef(function(e,t){let{"aria-current":r="page",caseSensitive:s=!1,className:i="",end:o=!1,style:c,to:l,viewTransition:u,children:d}=e,m=hm(e,fv),g=ga(l,{relative:m.relative}),_=Ts(),v=b.useContext(rm),{navigator:x,basename:T}=b.useContext(_n),C=v!=null&&Tv(g)&&u===!0,j=x.encodeLocation?x.encodeLocation(g).pathname:g.pathname,L=_.pathname,D=v&&v.navigation&&v.navigation.location?v.navigation.location.pathname:null;s||(L=L.toLowerCase(),D=D?D.toLowerCase():null,j=j.toLowerCase()),D&&T&&(D=os(D,T)||D);const V=j!=="/"&&j.endsWith("/")?j.length-1:j.length;let G=L===j||!o&&L.startsWith(j)&&L.charAt(V)==="/",A=D!=null&&(D===j||!o&&D.startsWith(j)&&D.charAt(j.length)==="/"),w={isActive:G,isPending:A,isTransitioning:C},I=G?r:void 0,R;typeof i=="function"?R=i(w):R=[i,G?"active":null,A?"pending":null,C?"transitioning":null].filter(Boolean).join(" ");let S=typeof c=="function"?c(w):c;return b.createElement(wv,Ko({},m,{"aria-current":I,className:R,ref:t,style:S,to:l,viewTransition:u}),typeof d=="function"?d(w):d)});var Vc;(function(n){n.UseScrollRestoration="useScrollRestoration",n.UseSubmit="useSubmit",n.UseSubmitFetcher="useSubmitFetcher",n.UseFetcher="useFetcher",n.useViewTransitionState="useViewTransitionState"})(Vc||(Vc={}));var qh;(function(n){n.UseFetcher="useFetcher",n.UseFetchers="useFetchers",n.UseScrollRestoration="useScrollRestoration"})(qh||(qh={}));function Iv(n){let e=b.useContext(ma);return e||Me(!1),e}function Ev(n,e){let{target:t,replace:r,state:s,preventScrollReset:i,relative:o,viewTransition:c}=e===void 0?{}:e,l=om(),u=Ts(),d=ga(n,{relative:o});return b.useCallback(m=>{if(hv(m,t)){m.preventDefault();let g=r!==void 0?r:Go(u)===Go(d);l(n,{replace:g,state:s,preventScrollReset:i,relative:o,viewTransition:c})}},[u,l,d,r,s,t,n,i,o,c])}function Tv(n,e){e===void 0&&(e={});let t=b.useContext(pv);t==null&&Me(!1);let{basename:r}=Iv(Vc.useViewTransitionState),s=ga(n,{relative:e.relative});if(!t.isTransitioning)return!1;let i=os(t.currentLocation.pathname,r)||t.currentLocation.pathname,o=os(t.nextLocation.pathname,r)||t.nextLocation.pathname;return Nc(s.pathname,o)!=null||Nc(s.pathname,i)!=null}var zh={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fm=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},bv=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=n[t++],o=n[t++],c=n[t++],l=((s&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const i=n[t++],o=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},mm={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){const i=n[s],o=s+1<n.length,c=o?n[s+1]:0,l=s+2<n.length,u=l?n[s+2]:0,d=i>>2,m=(i&3)<<4|c>>4;let g=(c&15)<<2|u>>6,_=u&63;l||(_=64,o||(g=64)),r.push(t[d],t[m],t[g],t[_])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(fm(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):bv(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){const i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;const u=s<n.length?t[n.charAt(s)]:64;++s;const m=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||u==null||m==null)throw new xv;const g=i<<2|c>>4;if(r.push(g),u!==64){const _=c<<4&240|u>>2;if(r.push(_),m!==64){const v=u<<6&192|m;r.push(v)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class xv extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Av=function(n){const e=fm(n);return mm.encodeByteArray(e,!0)},Wo=function(n){return Av(n).replace(/\./g,"")},pm=function(n){try{return mm.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rv(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sv=()=>Rv().__FIREBASE_DEFAULTS__,Pv=()=>{if(typeof process>"u"||typeof zh>"u")return;const n=zh.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Cv=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&pm(n[1]);return e&&JSON.parse(e)},_a=()=>{try{return Sv()||Pv()||Cv()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},gm=n=>{var e,t;return(t=(e=_a())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},Nv=n=>{const e=gm(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},_m=()=>{var n;return(n=_a())===null||n===void 0?void 0:n.config},ym=n=>{var e;return(e=_a())===null||e===void 0?void 0:e[`_${n}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kv{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Dv(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},r=e||"demo-project",s=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Wo(JSON.stringify(t)),Wo(JSON.stringify(o)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Vv(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Xe())}function Ov(){var n;const e=(n=_a())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Mv(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Lv(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function jv(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Fv(){const n=Xe();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function vm(){return!Ov()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function wm(){try{return typeof indexedDB=="object"}catch{return!1}}function Uv(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var i;e(((i=s.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bv="FirebaseError";class sn extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=Bv,Object.setPrototypeOf(this,sn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Oi.prototype.create)}}class Oi{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?$v(i,r):"Error",c=`${this.serviceName}: ${o} (${s}).`;return new sn(s,c,r)}}function $v(n,e){return n.replace(qv,(t,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const qv=/\{\$([^}]+)}/g;function zv(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function yi(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const s of t){if(!r.includes(s))return!1;const i=n[s],o=e[s];if(Gh(i)&&Gh(o)){if(!yi(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!t.includes(s))return!1;return!0}function Gh(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mi(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function ei(n){const e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function ti(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Gv(n,e){const t=new Kv(n,e);return t.subscribe.bind(t)}class Kv{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let s;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");Wv(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:r},s.next===void 0&&(s.next=oc),s.error===void 0&&(s.error=oc),s.complete===void 0&&(s.complete=oc);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Wv(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function oc(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ae(n){return n&&n._delegate?n._delegate:n}class Gn{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hr="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hv{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new kv;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:t});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Jv(e))try{this.getOrInitializeService({instanceIdentifier:hr})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=hr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=hr){return this.instances.has(e)}getOptions(e=hr){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[i,o]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(i);r===c&&o.resolve(s)}return s}onInit(e,t){var r;const s=this.normalizeInstanceIdentifier(t),i=(r=this.onInitCallbacks.get(s))!==null&&r!==void 0?r:new Set;i.add(e),this.onInitCallbacks.set(s,i);const o=this.instances.get(s);return o&&e(o,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const s of r)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Qv(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=hr){return this.component?this.component.multipleInstances?e:hr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Qv(n){return n===hr?void 0:n}function Jv(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yv{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Hv(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var me;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(me||(me={}));const Xv={debug:me.DEBUG,verbose:me.VERBOSE,info:me.INFO,warn:me.WARN,error:me.ERROR,silent:me.SILENT},Zv=me.INFO,ew={[me.DEBUG]:"log",[me.VERBOSE]:"log",[me.INFO]:"info",[me.WARN]:"warn",[me.ERROR]:"error"},tw=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),s=ew[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class El{constructor(e){this.name=e,this._logLevel=Zv,this._logHandler=tw,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in me))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Xv[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,me.DEBUG,...e),this._logHandler(this,me.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,me.VERBOSE,...e),this._logHandler(this,me.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,me.INFO,...e),this._logHandler(this,me.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,me.WARN,...e),this._logHandler(this,me.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,me.ERROR,...e),this._logHandler(this,me.ERROR,...e)}}const nw=(n,e)=>e.some(t=>n instanceof t);let Kh,Wh;function rw(){return Kh||(Kh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function sw(){return Wh||(Wh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Im=new WeakMap,Oc=new WeakMap,Em=new WeakMap,ac=new WeakMap,Tl=new WeakMap;function iw(n){const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",o)},i=()=>{t(Bn(n.result)),s()},o=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Im.set(t,n)}).catch(()=>{}),Tl.set(e,n),e}function ow(n){if(Oc.has(n))return;const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",o),n.removeEventListener("abort",o)},i=()=>{t(),s()},o=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",o),n.addEventListener("abort",o)});Oc.set(n,e)}let Mc={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Oc.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Em.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Bn(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function aw(n){Mc=n(Mc)}function cw(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(cc(this),e,...t);return Em.set(r,e.sort?e.sort():[e]),Bn(r)}:sw().includes(n)?function(...e){return n.apply(cc(this),e),Bn(Im.get(this))}:function(...e){return Bn(n.apply(cc(this),e))}}function lw(n){return typeof n=="function"?cw(n):(n instanceof IDBTransaction&&ow(n),nw(n,rw())?new Proxy(n,Mc):n)}function Bn(n){if(n instanceof IDBRequest)return iw(n);if(ac.has(n))return ac.get(n);const e=lw(n);return e!==n&&(ac.set(n,e),Tl.set(e,n)),e}const cc=n=>Tl.get(n);function uw(n,e,{blocked:t,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(n,e),c=Bn(o);return r&&o.addEventListener("upgradeneeded",l=>{r(Bn(o.result),l.oldVersion,l.newVersion,Bn(o.transaction),l)}),t&&o.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{i&&l.addEventListener("close",()=>i()),s&&l.addEventListener("versionchange",u=>s(u.oldVersion,u.newVersion,u))}).catch(()=>{}),c}const hw=["get","getKey","getAll","getAllKeys","count"],dw=["put","add","delete","clear"],lc=new Map;function Hh(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(lc.get(e))return lc.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,s=dw.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(s||hw.includes(t)))return;const i=async function(o,...c){const l=this.transaction(o,s?"readwrite":"readonly");let u=l.store;return r&&(u=u.index(c.shift())),(await Promise.all([u[t](...c),s&&l.done]))[0]};return lc.set(e,i),i}aw(n=>({...n,get:(e,t,r)=>Hh(e,t)||n.get(e,t,r),has:(e,t)=>!!Hh(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fw{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(mw(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function mw(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Lc="@firebase/app",Qh="0.10.13";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mn=new El("@firebase/app"),pw="@firebase/app-compat",gw="@firebase/analytics-compat",_w="@firebase/analytics",yw="@firebase/app-check-compat",vw="@firebase/app-check",ww="@firebase/auth",Iw="@firebase/auth-compat",Ew="@firebase/database",Tw="@firebase/data-connect",bw="@firebase/database-compat",xw="@firebase/functions",Aw="@firebase/functions-compat",Rw="@firebase/installations",Sw="@firebase/installations-compat",Pw="@firebase/messaging",Cw="@firebase/messaging-compat",Nw="@firebase/performance",kw="@firebase/performance-compat",Dw="@firebase/remote-config",Vw="@firebase/remote-config-compat",Ow="@firebase/storage",Mw="@firebase/storage-compat",Lw="@firebase/firestore",jw="@firebase/vertexai-preview",Fw="@firebase/firestore-compat",Uw="firebase",Bw="10.14.1";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jc="[DEFAULT]",$w={[Lc]:"fire-core",[pw]:"fire-core-compat",[_w]:"fire-analytics",[gw]:"fire-analytics-compat",[vw]:"fire-app-check",[yw]:"fire-app-check-compat",[ww]:"fire-auth",[Iw]:"fire-auth-compat",[Ew]:"fire-rtdb",[Tw]:"fire-data-connect",[bw]:"fire-rtdb-compat",[xw]:"fire-fn",[Aw]:"fire-fn-compat",[Rw]:"fire-iid",[Sw]:"fire-iid-compat",[Pw]:"fire-fcm",[Cw]:"fire-fcm-compat",[Nw]:"fire-perf",[kw]:"fire-perf-compat",[Dw]:"fire-rc",[Vw]:"fire-rc-compat",[Ow]:"fire-gcs",[Mw]:"fire-gcs-compat",[Lw]:"fire-fst",[Fw]:"fire-fst-compat",[jw]:"fire-vertex","fire-js":"fire-js",[Uw]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vi=new Map,qw=new Map,Fc=new Map;function Jh(n,e){try{n.container.addComponent(e)}catch(t){mn.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Er(n){const e=n.name;if(Fc.has(e))return mn.debug(`There were multiple attempts to register component ${e}.`),!1;Fc.set(e,n);for(const t of vi.values())Jh(t,n);for(const t of qw.values())Jh(t,n);return!0}function ya(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Jt(n){return n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zw={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},$n=new Oi("app","Firebase",zw);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gw{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Gn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw $n.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dr=Bw;function bl(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r=Object.assign({name:jc,automaticDataCollectionEnabled:!1},e),s=r.name;if(typeof s!="string"||!s)throw $n.create("bad-app-name",{appName:String(s)});if(t||(t=_m()),!t)throw $n.create("no-options");const i=vi.get(s);if(i){if(yi(t,i.options)&&yi(r,i.config))return i;throw $n.create("duplicate-app",{appName:s})}const o=new Yv(s);for(const l of Fc.values())o.addComponent(l);const c=new Gw(t,r,o);return vi.set(s,c),c}function Tm(n=jc){const e=vi.get(n);if(!e&&n===jc&&_m())return bl();if(!e)throw $n.create("no-app",{appName:n});return e}function Kw(){return Array.from(vi.values())}function en(n,e,t){var r;let s=(r=$w[n])!==null&&r!==void 0?r:n;t&&(s+=`-${t}`);const i=s.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const c=[`Unable to register library "${s}" with version "${e}":`];i&&c.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&o&&c.push("and"),o&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),mn.warn(c.join(" "));return}Er(new Gn(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ww="firebase-heartbeat-database",Hw=1,wi="firebase-heartbeat-store";let uc=null;function bm(){return uc||(uc=uw(Ww,Hw,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(wi)}catch(t){console.warn(t)}}}}).catch(n=>{throw $n.create("idb-open",{originalErrorMessage:n.message})})),uc}async function Qw(n){try{const t=(await bm()).transaction(wi),r=await t.objectStore(wi).get(xm(n));return await t.done,r}catch(e){if(e instanceof sn)mn.warn(e.message);else{const t=$n.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});mn.warn(t.message)}}}async function Yh(n,e){try{const r=(await bm()).transaction(wi,"readwrite");await r.objectStore(wi).put(e,xm(n)),await r.done}catch(t){if(t instanceof sn)mn.warn(t.message);else{const r=$n.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});mn.warn(r.message)}}}function xm(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jw=1024,Yw=720*60*60*1e3;class Xw{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new eI(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Xh();return((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i)?void 0:(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(o=>{const c=new Date(o.date).valueOf();return Date.now()-c<=Yw}),this._storage.overwrite(this._heartbeatsCache))}catch(r){mn.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Xh(),{heartbeatsToSend:r,unsentEntries:s}=Zw(this._heartbeatsCache.heartbeats),i=Wo(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return mn.warn(t),""}}}function Xh(){return new Date().toISOString().substring(0,10)}function Zw(n,e=Jw){const t=[];let r=n.slice();for(const s of n){const i=t.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),Zh(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),Zh(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class eI{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return wm()?Uv().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await Qw(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return Yh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return Yh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function Zh(n){return Wo(JSON.stringify({version:2,heartbeats:n})).length}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tI(n){Er(new Gn("platform-logger",e=>new fw(e),"PRIVATE")),Er(new Gn("heartbeat",e=>new Xw(e),"PRIVATE")),en(Lc,Qh,n),en(Lc,Qh,"esm2017"),en("fire-js","")}tI("");function xl(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,r=Object.getOwnPropertySymbols(n);s<r.length;s++)e.indexOf(r[s])<0&&Object.prototype.propertyIsEnumerable.call(n,r[s])&&(t[r[s]]=n[r[s]]);return t}function Am(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const nI=Am,Rm=new Oi("auth","Firebase",Am());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ho=new El("@firebase/auth");function rI(n,...e){Ho.logLevel<=me.WARN&&Ho.warn(`Auth (${Dr}): ${n}`,...e)}function So(n,...e){Ho.logLevel<=me.ERROR&&Ho.error(`Auth (${Dr}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kt(n,...e){throw Al(n,...e)}function tn(n,...e){return Al(n,...e)}function Sm(n,e,t){const r=Object.assign(Object.assign({},nI()),{[e]:t});return new Oi("auth","Firebase",r).create(e,{appName:n.name})}function fn(n){return Sm(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Al(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return Rm.create(n,...e)}function ce(n,e,...t){if(!n)throw Al(e,...t)}function ln(n){const e="INTERNAL ASSERTION FAILED: "+n;throw So(e),new Error(e)}function pn(n,e){n||ln(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Uc(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function sI(){return ed()==="http:"||ed()==="https:"}function ed(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function iI(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(sI()||Lv()||"connection"in navigator)?navigator.onLine:!0}function oI(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Li{constructor(e,t){this.shortDelay=e,this.longDelay=t,pn(t>e,"Short delay should be less than long delay!"),this.isMobile=Vv()||jv()}get(){return iI()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rl(n,e){pn(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pm{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;ln("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;ln("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;ln("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aI={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cI=new Li(3e4,6e4);function Qn(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Jn(n,e,t,r,s={}){return Cm(n,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const c=Mi(Object.assign({key:n.config.apiKey},o)).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);const u=Object.assign({method:e,headers:l},i);return Mv()||(u.referrerPolicy="no-referrer"),Pm.fetch()(Nm(n,n.config.apiHost,t,c),u)})}async function Cm(n,e,t){n._canInitEmulator=!1;const r=Object.assign(Object.assign({},aI),e);try{const s=new uI(n),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw _o(n,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const c=i.ok?o.errorMessage:o.error.message,[l,u]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw _o(n,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw _o(n,"email-already-in-use",o);if(l==="USER_DISABLED")throw _o(n,"user-disabled",o);const d=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(u)throw Sm(n,d,u);Kt(n,d)}}catch(s){if(s instanceof sn)throw s;Kt(n,"network-request-failed",{message:String(s)})}}async function ji(n,e,t,r,s={}){const i=await Jn(n,e,t,r,s);return"mfaPendingCredential"in i&&Kt(n,"multi-factor-auth-required",{_serverResponse:i}),i}function Nm(n,e,t,r){const s=`${e}${t}?${r}`;return n.config.emulator?Rl(n.config,s):`${n.config.apiScheme}://${s}`}function lI(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class uI{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(tn(this.auth,"network-request-failed")),cI.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function _o(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const s=tn(n,e,r);return s.customData._tokenResponse=t,s}function td(n){return n!==void 0&&n.enterprise!==void 0}class hI{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return lI(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}}async function dI(n,e){return Jn(n,"GET","/v2/recaptchaConfig",Qn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function fI(n,e){return Jn(n,"POST","/v1/accounts:delete",e)}async function km(n,e){return Jn(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ci(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function mI(n,e=!1){const t=Ae(n),r=await t.getIdToken(e),s=Sl(r);ce(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:ci(hc(s.auth_time)),issuedAtTime:ci(hc(s.iat)),expirationTime:ci(hc(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function hc(n){return Number(n)*1e3}function Sl(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return So("JWT malformed, contained fewer than 3 sections"),null;try{const s=pm(t);return s?JSON.parse(s):(So("Failed to decode base64 JWT payload"),null)}catch(s){return So("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function nd(n){const e=Sl(n);return ce(e,"internal-error"),ce(typeof e.exp<"u","internal-error"),ce(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ii(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof sn&&pI(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function pI({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gI{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const s=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bc{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=ci(this.lastLoginAt),this.creationTime=ci(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Qo(n){var e;const t=n.auth,r=await n.getIdToken(),s=await Ii(n,km(t,{idToken:r}));ce(s==null?void 0:s.users.length,t,"internal-error");const i=s.users[0];n._notifyReloadListener(i);const o=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?Dm(i.providerUserInfo):[],c=yI(n.providerData,o),l=n.isAnonymous,u=!(n.email&&i.passwordHash)&&!(c!=null&&c.length),d=l?u:!1,m={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:c,metadata:new Bc(i.createdAt,i.lastLoginAt),isAnonymous:d};Object.assign(n,m)}async function _I(n){const e=Ae(n);await Qo(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function yI(n,e){return[...n.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function Dm(n){return n.map(e=>{var{providerId:t}=e,r=xl(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vI(n,e){const t=await Cm(n,{},async()=>{const r=Mi({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=n.config,o=Nm(n,s,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();return c["Content-Type"]="application/x-www-form-urlencoded",Pm.fetch()(o,{method:"POST",headers:c,body:r})});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function wI(n,e){return Jn(n,"POST","/v2/accounts:revokeToken",Qn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ns{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ce(e.idToken,"internal-error"),ce(typeof e.idToken<"u","internal-error"),ce(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):nd(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ce(e.length!==0,"internal-error");const t=nd(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ce(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:s,expiresIn:i}=await vI(e,t);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:s,expirationTime:i}=t,o=new ns;return r&&(ce(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(ce(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(ce(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new ns,this.toJSON())}_performRefresh(){return ln("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sn(n,e){ce(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class un{constructor(e){var{uid:t,auth:r,stsTokenManager:s}=e,i=xl(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new gI(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Bc(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await Ii(this,this.stsTokenManager.getToken(this.auth,e));return ce(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return mI(this,e)}reload(){return _I(this)}_assign(e){this!==e&&(ce(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new un(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){ce(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Qo(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Jt(this.auth.app))return Promise.reject(fn(this.auth));const e=await this.getIdToken();return await Ii(this,fI(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,s,i,o,c,l,u,d;const m=(r=t.displayName)!==null&&r!==void 0?r:void 0,g=(s=t.email)!==null&&s!==void 0?s:void 0,_=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,v=(o=t.photoURL)!==null&&o!==void 0?o:void 0,x=(c=t.tenantId)!==null&&c!==void 0?c:void 0,T=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,C=(u=t.createdAt)!==null&&u!==void 0?u:void 0,j=(d=t.lastLoginAt)!==null&&d!==void 0?d:void 0,{uid:L,emailVerified:D,isAnonymous:V,providerData:G,stsTokenManager:A}=t;ce(L&&A,e,"internal-error");const w=ns.fromJSON(this.name,A);ce(typeof L=="string",e,"internal-error"),Sn(m,e.name),Sn(g,e.name),ce(typeof D=="boolean",e,"internal-error"),ce(typeof V=="boolean",e,"internal-error"),Sn(_,e.name),Sn(v,e.name),Sn(x,e.name),Sn(T,e.name),Sn(C,e.name),Sn(j,e.name);const I=new un({uid:L,auth:e,email:g,emailVerified:D,displayName:m,isAnonymous:V,photoURL:v,phoneNumber:_,tenantId:x,stsTokenManager:w,createdAt:C,lastLoginAt:j});return G&&Array.isArray(G)&&(I.providerData=G.map(R=>Object.assign({},R))),T&&(I._redirectEventId=T),I}static async _fromIdTokenResponse(e,t,r=!1){const s=new ns;s.updateFromServerResponse(t);const i=new un({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Qo(i),i}static async _fromGetAccountInfoResponse(e,t,r){const s=t.users[0];ce(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?Dm(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),c=new ns;c.updateFromIdToken(r);const l=new un({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:o}),u={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Bc(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(l,u),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rd=new Map;function hn(n){pn(n instanceof Function,"Expected a class definition");let e=rd.get(n);return e?(pn(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,rd.set(n,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vm{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Vm.type="NONE";const sd=Vm;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Po(n,e,t){return`firebase:${n}:${e}:${t}`}class rs{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=Po(this.userKey,s.apiKey,i),this.fullPersistenceKey=Po("persistence",s.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?un._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new rs(hn(sd),e,r);const s=(await Promise.all(t.map(async u=>{if(await u._isAvailable())return u}))).filter(u=>u);let i=s[0]||hn(sd);const o=Po(r,e.config.apiKey,e.name);let c=null;for(const u of t)try{const d=await u._get(o);if(d){const m=un._fromJSON(e,d);u!==i&&(c=m),i=u;break}}catch{}const l=s.filter(u=>u._shouldAllowMigration);return!i._shouldAllowMigration||!l.length?new rs(i,e,r):(i=l[0],c&&await i._set(o,c.toJSON()),await Promise.all(t.map(async u=>{if(u!==i)try{await u._remove(o)}catch{}})),new rs(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function id(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(jm(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Om(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Um(e))return"Blackberry";if(Bm(e))return"Webos";if(Mm(e))return"Safari";if((e.includes("chrome/")||Lm(e))&&!e.includes("edge/"))return"Chrome";if(Fm(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Om(n=Xe()){return/firefox\//i.test(n)}function Mm(n=Xe()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Lm(n=Xe()){return/crios\//i.test(n)}function jm(n=Xe()){return/iemobile/i.test(n)}function Fm(n=Xe()){return/android/i.test(n)}function Um(n=Xe()){return/blackberry/i.test(n)}function Bm(n=Xe()){return/webos/i.test(n)}function Pl(n=Xe()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function II(n=Xe()){var e;return Pl(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function EI(){return Fv()&&document.documentMode===10}function $m(n=Xe()){return Pl(n)||Fm(n)||Bm(n)||Um(n)||/windows phone/i.test(n)||jm(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qm(n,e=[]){let t;switch(n){case"Browser":t=id(Xe());break;case"Worker":t=`${id(Xe())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Dr}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class TI{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=i=>new Promise((o,c)=>{try{const l=e(i);o(l)}catch(l){c(l)}});r.onAbort=t,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function bI(n,e={}){return Jn(n,"GET","/v2/passwordPolicy",Qn(n,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xI=6;class AI{constructor(e){var t,r,s,i;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:xI,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(s=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&s!==void 0?s:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,s,i,o,c;const l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(r=l.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(s=l.containsLowercaseLetter)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(i=l.containsUppercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(o=l.containsNumericCharacter)!==null&&o!==void 0?o:!0),l.isValid&&(l.isValid=(c=l.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),l}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class RI{constructor(e,t,r,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new od(this),this.idTokenSubscription=new od(this),this.beforeStateQueue=new TI(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Rm,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=hn(t)),this._initializationPromise=this.queue(async()=>{var r,s;if(!this._deleted&&(this.persistenceManager=await rs.create(this,e),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await km(this,{idToken:e}),r=await un._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Jt(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let s=r,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=s==null?void 0:s._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===c)&&(l!=null&&l.user)&&(s=l.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return ce(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Qo(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=oI()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Jt(this.app))return Promise.reject(fn(this));const t=e?Ae(e):null;return t&&ce(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ce(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Jt(this.app)?Promise.reject(fn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Jt(this.app)?Promise.reject(fn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(hn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await bI(this),t=new AI(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new Oi("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await wI(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&hn(e)||this._popupRedirectResolver;ce(t,this,"argument-error"),this.redirectPersistenceManager=await rs.create(this,[hn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,s){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let o=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(ce(c,this,"internal-error"),c.then(()=>{o||i(this.currentUser)}),typeof t=="function"){const l=e.addObserver(t,r,s);return()=>{o=!0,l()}}else{const l=e.addObserver(t);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ce(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=qm(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);const s=await this._getAppCheckToken();return s&&(t["X-Firebase-AppCheck"]=s),t}async _getAppCheckToken(){var e;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&rI(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function Vr(n){return Ae(n)}class od{constructor(e){this.auth=e,this.observer=null,this.addObserver=Gv(t=>this.observer=t)}get next(){return ce(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let va={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function SI(n){va=n}function zm(n){return va.loadJS(n)}function PI(){return va.recaptchaEnterpriseScript}function CI(){return va.gapiScript}function NI(n){return`__${n}${Math.floor(Math.random()*1e6)}`}const kI="recaptcha-enterprise",DI="NO_RECAPTCHA";class VI{constructor(e){this.type=kI,this.auth=Vr(e)}async verify(e="verify",t=!1){async function r(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,c)=>{dI(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{const u=new hI(l);return i.tenantId==null?i._agentRecaptchaConfig=u:i._tenantRecaptchaConfigs[i.tenantId]=u,o(u.siteKey)}}).catch(l=>{c(l)})})}function s(i,o,c){const l=window.grecaptcha;td(l)?l.enterprise.ready(()=>{l.enterprise.execute(i,{action:e}).then(u=>{o(u)}).catch(()=>{o(DI)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return new Promise((i,o)=>{r(this.auth).then(c=>{if(!t&&td(window.grecaptcha))s(c,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let l=PI();l.length!==0&&(l+=c),zm(l).then(()=>{s(c,i,o)}).catch(u=>{o(u)})}}).catch(c=>{o(c)})})}}async function ad(n,e,t,r=!1){const s=new VI(n);let i;try{i=await s.verify(t)}catch{i=await s.verify(t,!0)}const o=Object.assign({},e);return r?Object.assign(o,{captchaResp:i}):Object.assign(o,{captchaResponse:i}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function $c(n,e,t,r){var s;if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const i=await ad(n,e,t,t==="getOobCode");return r(n,i)}else return r(n,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const o=await ad(n,e,t,t==="getOobCode");return r(n,o)}else return Promise.reject(i)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function OI(n,e){const t=ya(n,"auth");if(t.isInitialized()){const s=t.getImmediate(),i=t.getOptions();if(yi(i,e??{}))return s;Kt(s,"already-initialized")}return t.initialize({options:e})}function MI(n,e){const t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(hn);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function LI(n,e,t){const r=Vr(n);ce(r._canInitEmulator,r,"emulator-config-failed"),ce(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=Gm(e),{host:o,port:c}=jI(e),l=c===null?"":`:${c}`;r.config.emulator={url:`${i}//${o}${l}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:o,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})}),FI()}function Gm(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function jI(n){const e=Gm(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:cd(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:cd(o)}}}function cd(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function FI(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cl{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return ln("not implemented")}_getIdTokenResponse(e){return ln("not implemented")}_linkToIdToken(e,t){return ln("not implemented")}_getReauthenticationResolver(e){return ln("not implemented")}}async function UI(n,e){return Jn(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function BI(n,e){return ji(n,"POST","/v1/accounts:signInWithPassword",Qn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $I(n,e){return ji(n,"POST","/v1/accounts:signInWithEmailLink",Qn(n,e))}async function qI(n,e){return ji(n,"POST","/v1/accounts:signInWithEmailLink",Qn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ei extends Cl{constructor(e,t,r,s=null){super("password",r),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new Ei(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new Ei(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return $c(e,t,"signInWithPassword",BI);case"emailLink":return $I(e,{email:this._email,oobCode:this._password});default:Kt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return $c(e,r,"signUpPassword",UI);case"emailLink":return qI(e,{idToken:t,email:this._email,oobCode:this._password});default:Kt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ss(n,e){return ji(n,"POST","/v1/accounts:signInWithIdp",Qn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zI="http://localhost";class Tr extends Cl{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Tr(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Kt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s}=t,i=xl(t,["providerId","signInMethod"]);if(!r||!s)return null;const o=new Tr(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const t=this.buildRequest();return ss(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,ss(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,ss(e,t)}buildRequest(){const e={requestUri:zI,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Mi(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function GI(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function KI(n){const e=ei(ti(n)).link,t=e?ei(ti(e)).deep_link_id:null,r=ei(ti(n)).deep_link_id;return(r?ei(ti(r)).link:null)||r||t||e||n}class Nl{constructor(e){var t,r,s,i,o,c;const l=ei(ti(e)),u=(t=l.apiKey)!==null&&t!==void 0?t:null,d=(r=l.oobCode)!==null&&r!==void 0?r:null,m=GI((s=l.mode)!==null&&s!==void 0?s:null);ce(u&&d&&m,"argument-error"),this.apiKey=u,this.operation=m,this.code=d,this.continueUrl=(i=l.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(o=l.languageCode)!==null&&o!==void 0?o:null,this.tenantId=(c=l.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){const t=KI(e);try{return new Nl(t)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bs{constructor(){this.providerId=bs.PROVIDER_ID}static credential(e,t){return Ei._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const r=Nl.parseLink(t);return ce(r,"argument-error"),Ei._fromEmailAndCode(e,r.code,r.tenantId)}}bs.PROVIDER_ID="password";bs.EMAIL_PASSWORD_SIGN_IN_METHOD="password";bs.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Km{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fi extends Km{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nn extends Fi{constructor(){super("facebook.com")}static credential(e){return Tr._fromParams({providerId:Nn.PROVIDER_ID,signInMethod:Nn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Nn.credentialFromTaggedObject(e)}static credentialFromError(e){return Nn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Nn.credential(e.oauthAccessToken)}catch{return null}}}Nn.FACEBOOK_SIGN_IN_METHOD="facebook.com";Nn.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kn extends Fi{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Tr._fromParams({providerId:kn.PROVIDER_ID,signInMethod:kn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return kn.credentialFromTaggedObject(e)}static credentialFromError(e){return kn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return kn.credential(t,r)}catch{return null}}}kn.GOOGLE_SIGN_IN_METHOD="google.com";kn.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dn extends Fi{constructor(){super("github.com")}static credential(e){return Tr._fromParams({providerId:Dn.PROVIDER_ID,signInMethod:Dn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Dn.credentialFromTaggedObject(e)}static credentialFromError(e){return Dn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Dn.credential(e.oauthAccessToken)}catch{return null}}}Dn.GITHUB_SIGN_IN_METHOD="github.com";Dn.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vn extends Fi{constructor(){super("twitter.com")}static credential(e,t){return Tr._fromParams({providerId:Vn.PROVIDER_ID,signInMethod:Vn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Vn.credentialFromTaggedObject(e)}static credentialFromError(e){return Vn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return Vn.credential(t,r)}catch{return null}}}Vn.TWITTER_SIGN_IN_METHOD="twitter.com";Vn.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function WI(n,e){return ji(n,"POST","/v1/accounts:signUp",Qn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class br{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,s=!1){const i=await un._fromIdTokenResponse(e,r,s),o=ld(r);return new br({user:i,providerId:o,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const s=ld(r);return new br({user:e,providerId:s,_tokenResponse:r,operationType:t})}}function ld(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jo extends sn{constructor(e,t,r,s){var i;super(t.code,t.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Jo.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,s){return new Jo(e,t,r,s)}}function Wm(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Jo._fromErrorAndOperation(n,i,e,r):i})}async function HI(n,e,t=!1){const r=await Ii(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return br._forOperation(n,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function QI(n,e,t=!1){const{auth:r}=n;if(Jt(r.app))return Promise.reject(fn(r));const s="reauthenticate";try{const i=await Ii(n,Wm(r,s,e,n),t);ce(i.idToken,r,"internal-error");const o=Sl(i.idToken);ce(o,r,"internal-error");const{sub:c}=o;return ce(n.uid===c,r,"user-mismatch"),br._forOperation(n,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&Kt(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Hm(n,e,t=!1){if(Jt(n.app))return Promise.reject(fn(n));const r="signIn",s=await Wm(n,r,e),i=await br._fromIdTokenResponse(n,r,s);return t||await n._updateCurrentUser(i.user),i}async function JI(n,e){return Hm(Vr(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Qm(n){const e=Vr(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function YI(n,e,t){if(Jt(n.app))return Promise.reject(fn(n));const r=Vr(n),o=await $c(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",WI).catch(l=>{throw l.code==="auth/password-does-not-meet-requirements"&&Qm(n),l}),c=await br._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(c.user),c}function ud(n,e,t){return Jt(n.app)?Promise.reject(fn(n)):JI(Ae(n),bs.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&Qm(n),r})}function XI(n,e,t,r){return Ae(n).onIdTokenChanged(e,t,r)}function ZI(n,e,t){return Ae(n).beforeAuthStateChanged(e,t)}function eE(n,e,t,r){return Ae(n).onAuthStateChanged(e,t,r)}function ni(n){return Ae(n).signOut()}const Yo="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jm{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Yo,"1"),this.storage.removeItem(Yo),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tE=1e3,nE=10;class Ym extends Jm{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=$m(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),s=this.localCache[t];r!==s&&e(t,s,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,l)=>{this.notifyListeners(o,l)});return}const r=e.key;t?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!t&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);EI()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,nE):s()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},tE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}Ym.type="LOCAL";const rE=Ym;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xm extends Jm{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}Xm.type="SESSION";const Zm=Xm;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sE(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wa{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;const r=new wa(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:s,data:i}=t.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const c=Array.from(o).map(async u=>u(t.origin,i)),l=await sE(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}wa.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kl(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iE{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((c,l)=>{const u=kl("",20);s.port1.start();const d=setTimeout(()=>{l(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(m){const g=m;if(g.data.eventId===u)switch(g.data.status){case"ack":clearTimeout(d),i=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(g.data.response);break;default:clearTimeout(d),clearTimeout(i),l(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:u,data:t},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nn(){return window}function oE(n){nn().location.href=n}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ep(){return typeof nn().WorkerGlobalScope<"u"&&typeof nn().importScripts=="function"}async function aE(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function cE(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function lE(){return ep()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tp="firebaseLocalStorageDb",uE=1,Xo="firebaseLocalStorage",np="fbase_key";class Ui{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function Ia(n,e){return n.transaction([Xo],e?"readwrite":"readonly").objectStore(Xo)}function hE(){const n=indexedDB.deleteDatabase(tp);return new Ui(n).toPromise()}function qc(){const n=indexedDB.open(tp,uE);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const r=n.result;try{r.createObjectStore(Xo,{keyPath:np})}catch(s){t(s)}}),n.addEventListener("success",async()=>{const r=n.result;r.objectStoreNames.contains(Xo)?e(r):(r.close(),await hE(),e(await qc()))})})}async function hd(n,e,t){const r=Ia(n,!0).put({[np]:e,value:t});return new Ui(r).toPromise()}async function dE(n,e){const t=Ia(n,!1).get(e),r=await new Ui(t).toPromise();return r===void 0?null:r.value}function dd(n,e){const t=Ia(n,!0).delete(e);return new Ui(t).toPromise()}const fE=800,mE=3;class rp{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await qc(),this.db)}async _withRetries(e){let t=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(t++>mE)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return ep()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=wa._getInstance(lE()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await aE(),!this.activeServiceWorker)return;this.sender=new iE(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||cE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await qc();return await hd(e,Yo,"1"),await dd(e,Yo),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>hd(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(r=>dE(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>dd(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=Ia(s,!1).getAll();return new Ui(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),t.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),t.push(s));return t}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),fE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}rp.type="LOCAL";const pE=rp;new Li(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gE(n,e){return e?hn(e):(ce(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dl extends Cl{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ss(e,this._buildIdpRequest())}_linkToIdToken(e,t){return ss(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return ss(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function _E(n){return Hm(n.auth,new Dl(n),n.bypassAuthState)}function yE(n){const{auth:e,user:t}=n;return ce(t,e,"internal-error"),QI(t,new Dl(n),n.bypassAuthState)}async function vE(n){const{auth:e,user:t}=n;return ce(t,e,"internal-error"),HI(t,new Dl(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sp{constructor(e,t,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:r,postBody:s,tenantId:i,error:o,type:c}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:t,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(u){this.reject(u)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return _E;case"linkViaPopup":case"linkViaRedirect":return vE;case"reauthViaPopup":case"reauthViaRedirect":return yE;default:Kt(this.auth,"internal-error")}}resolve(e){pn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){pn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wE=new Li(2e3,1e4);class ts extends sp{constructor(e,t,r,s,i){super(e,t,s,i),this.provider=r,this.authWindow=null,this.pollId=null,ts.currentPopupAction&&ts.currentPopupAction.cancel(),ts.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ce(e,this.auth,"internal-error"),e}async onExecution(){pn(this.filter.length===1,"Popup operations only handle one event");const e=kl();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(tn(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(tn(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,ts.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(tn(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,wE.get())};e()}}ts.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const IE="pendingRedirect",Co=new Map;class EE extends sp{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=Co.get(this.auth._key());if(!e){try{const r=await TE(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}Co.set(this.auth._key(),e)}return this.bypassAuthState||Co.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function TE(n,e){const t=AE(e),r=xE(n);if(!await r._isAvailable())return!1;const s=await r._get(t)==="true";return await r._remove(t),s}function bE(n,e){Co.set(n._key(),e)}function xE(n){return hn(n._redirectPersistence)}function AE(n){return Po(IE,n.config.apiKey,n.name)}async function RE(n,e,t=!1){if(Jt(n.app))return Promise.reject(fn(n));const r=Vr(n),s=gE(r,e),o=await new EE(r,s,t).execute();return o&&!t&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const SE=600*1e3;class PE{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!CE(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!ip(e)){const s=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(tn(this.auth,s))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=SE&&this.cachedEventUids.clear(),this.cachedEventUids.has(fd(e))}saveEventToCache(e){this.cachedEventUids.add(fd(e)),this.lastProcessedEventTime=Date.now()}}function fd(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function ip({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function CE(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return ip(n);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function NE(n,e={}){return Jn(n,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kE=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,DE=/^https?/;async function VE(n){if(n.config.emulator)return;const{authorizedDomains:e}=await NE(n);for(const t of e)try{if(OE(t))return}catch{}Kt(n,"unauthorized-domain")}function OE(n){const e=Uc(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const o=new URL(n);return o.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===r}if(!DE.test(t))return!1;if(kE.test(n))return r===n;const s=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ME=new Li(3e4,6e4);function md(){const n=nn().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function LE(n){return new Promise((e,t)=>{var r,s,i;function o(){md(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{md(),t(tn(n,"network-request-failed"))},timeout:ME.get()})}if(!((s=(r=nn().gapi)===null||r===void 0?void 0:r.iframes)===null||s===void 0)&&s.Iframe)e(gapi.iframes.getContext());else if(!((i=nn().gapi)===null||i===void 0)&&i.load)o();else{const c=NI("iframefcb");return nn()[c]=()=>{gapi.load?o():t(tn(n,"network-request-failed"))},zm(`${CI()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw No=null,e})}let No=null;function jE(n){return No=No||LE(n),No}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const FE=new Li(5e3,15e3),UE="__/auth/iframe",BE="emulator/auth/iframe",$E={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},qE=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function zE(n){const e=n.config;ce(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?Rl(e,BE):`https://${n.config.authDomain}/${UE}`,r={apiKey:e.apiKey,appName:n.name,v:Dr},s=qE.get(n.config.apiHost);s&&(r.eid=s);const i=n._getFrameworks();return i.length&&(r.fw=i.join(",")),`${t}?${Mi(r).slice(1)}`}async function GE(n){const e=await jE(n),t=nn().gapi;return ce(t,n,"internal-error"),e.open({where:document.body,url:zE(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:$E,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=tn(n,"network-request-failed"),c=nn().setTimeout(()=>{i(o)},FE.get());function l(){nn().clearTimeout(c),s(r)}r.ping(l).then(l,()=>{i(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const KE={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},WE=500,HE=600,QE="_blank",JE="http://localhost";class pd{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function YE(n,e,t,r=WE,s=HE){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let c="";const l=Object.assign(Object.assign({},KE),{width:r.toString(),height:s.toString(),top:i,left:o}),u=Xe().toLowerCase();t&&(c=Lm(u)?QE:t),Om(u)&&(e=e||JE,l.scrollbars="yes");const d=Object.entries(l).reduce((g,[_,v])=>`${g}${_}=${v},`,"");if(II(u)&&c!=="_self")return XE(e||"",c),new pd(null);const m=window.open(e||"",c,d);ce(m,n,"popup-blocked");try{m.focus()}catch{}return new pd(m)}function XE(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ZE="__/auth/handler",eT="emulator/auth/handler",tT=encodeURIComponent("fac");async function gd(n,e,t,r,s,i){ce(n.config.authDomain,n,"auth-domain-config-required"),ce(n.config.apiKey,n,"invalid-api-key");const o={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:Dr,eventId:s};if(e instanceof Km){e.setDefaultLanguage(n.languageCode),o.providerId=e.providerId||"",zv(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[d,m]of Object.entries({}))o[d]=m}if(e instanceof Fi){const d=e.getScopes().filter(m=>m!=="");d.length>0&&(o.scopes=d.join(","))}n.tenantId&&(o.tid=n.tenantId);const c=o;for(const d of Object.keys(c))c[d]===void 0&&delete c[d];const l=await n._getAppCheckToken(),u=l?`#${tT}=${encodeURIComponent(l)}`:"";return`${nT(n)}?${Mi(c).slice(1)}${u}`}function nT({config:n}){return n.emulator?Rl(n,eT):`https://${n.authDomain}/${ZE}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dc="webStorageSupport";class rT{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Zm,this._completeRedirectFn=RE,this._overrideRedirectResult=bE}async _openPopup(e,t,r,s){var i;pn((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=await gd(e,t,r,Uc(),s);return YE(e,o,kl())}async _openRedirect(e,t,r,s){await this._originValidation(e);const i=await gd(e,t,r,Uc(),s);return oE(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(pn(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await GE(e),r=new PE(e);return t.register("authEvent",s=>(ce(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(dc,{type:dc},s=>{var i;const o=(i=s==null?void 0:s[0])===null||i===void 0?void 0:i[dc];o!==void 0&&t(!!o),Kt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=VE(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return $m()||Mm()||Pl()}}const sT=rT;var _d="@firebase/auth",yd="1.7.9";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iT{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ce(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oT(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function aT(n){Er(new Gn("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=r.options;ce(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const l={apiKey:o,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:qm(n)},u=new RI(r,s,i,l);return MI(u,t),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),Er(new Gn("auth-internal",e=>{const t=Vr(e.getProvider("auth").getImmediate());return(r=>new iT(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),en(_d,yd,oT(n)),en(_d,yd,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cT=300,lT=ym("authIdTokenMaxAge")||cT;let vd=null;const uT=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>lT)return;const s=t==null?void 0:t.token;vd!==s&&(vd=s,await fetch(n,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function op(n=Tm()){const e=ya(n,"auth");if(e.isInitialized())return e.getImmediate();const t=OI(n,{popupRedirectResolver:sT,persistence:[pE,rE,Zm]}),r=ym("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=uT(i.toString());ZI(t,o,()=>o(t.currentUser)),XI(t,c=>o(c))}}const s=gm("auth");return s&&LI(t,`http://${s}`),t}function hT(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}SI({loadJS(n){return new Promise((e,t)=>{const r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=s=>{const i=tn("internal-error");i.customData=s,t(i)},r.type="text/javascript",r.charset="UTF-8",hT().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});aT("Browser");var wd=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var _r,ap;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(A,w){function I(){}I.prototype=w.prototype,A.D=w.prototype,A.prototype=new I,A.prototype.constructor=A,A.C=function(R,S,P){for(var E=Array(arguments.length-2),Ve=2;Ve<arguments.length;Ve++)E[Ve-2]=arguments[Ve];return w.prototype[S].apply(R,E)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(A,w,I){I||(I=0);var R=Array(16);if(typeof w=="string")for(var S=0;16>S;++S)R[S]=w.charCodeAt(I++)|w.charCodeAt(I++)<<8|w.charCodeAt(I++)<<16|w.charCodeAt(I++)<<24;else for(S=0;16>S;++S)R[S]=w[I++]|w[I++]<<8|w[I++]<<16|w[I++]<<24;w=A.g[0],I=A.g[1],S=A.g[2];var P=A.g[3],E=w+(P^I&(S^P))+R[0]+3614090360&4294967295;w=I+(E<<7&4294967295|E>>>25),E=P+(S^w&(I^S))+R[1]+3905402710&4294967295,P=w+(E<<12&4294967295|E>>>20),E=S+(I^P&(w^I))+R[2]+606105819&4294967295,S=P+(E<<17&4294967295|E>>>15),E=I+(w^S&(P^w))+R[3]+3250441966&4294967295,I=S+(E<<22&4294967295|E>>>10),E=w+(P^I&(S^P))+R[4]+4118548399&4294967295,w=I+(E<<7&4294967295|E>>>25),E=P+(S^w&(I^S))+R[5]+1200080426&4294967295,P=w+(E<<12&4294967295|E>>>20),E=S+(I^P&(w^I))+R[6]+2821735955&4294967295,S=P+(E<<17&4294967295|E>>>15),E=I+(w^S&(P^w))+R[7]+4249261313&4294967295,I=S+(E<<22&4294967295|E>>>10),E=w+(P^I&(S^P))+R[8]+1770035416&4294967295,w=I+(E<<7&4294967295|E>>>25),E=P+(S^w&(I^S))+R[9]+2336552879&4294967295,P=w+(E<<12&4294967295|E>>>20),E=S+(I^P&(w^I))+R[10]+4294925233&4294967295,S=P+(E<<17&4294967295|E>>>15),E=I+(w^S&(P^w))+R[11]+2304563134&4294967295,I=S+(E<<22&4294967295|E>>>10),E=w+(P^I&(S^P))+R[12]+1804603682&4294967295,w=I+(E<<7&4294967295|E>>>25),E=P+(S^w&(I^S))+R[13]+4254626195&4294967295,P=w+(E<<12&4294967295|E>>>20),E=S+(I^P&(w^I))+R[14]+2792965006&4294967295,S=P+(E<<17&4294967295|E>>>15),E=I+(w^S&(P^w))+R[15]+1236535329&4294967295,I=S+(E<<22&4294967295|E>>>10),E=w+(S^P&(I^S))+R[1]+4129170786&4294967295,w=I+(E<<5&4294967295|E>>>27),E=P+(I^S&(w^I))+R[6]+3225465664&4294967295,P=w+(E<<9&4294967295|E>>>23),E=S+(w^I&(P^w))+R[11]+643717713&4294967295,S=P+(E<<14&4294967295|E>>>18),E=I+(P^w&(S^P))+R[0]+3921069994&4294967295,I=S+(E<<20&4294967295|E>>>12),E=w+(S^P&(I^S))+R[5]+3593408605&4294967295,w=I+(E<<5&4294967295|E>>>27),E=P+(I^S&(w^I))+R[10]+38016083&4294967295,P=w+(E<<9&4294967295|E>>>23),E=S+(w^I&(P^w))+R[15]+3634488961&4294967295,S=P+(E<<14&4294967295|E>>>18),E=I+(P^w&(S^P))+R[4]+3889429448&4294967295,I=S+(E<<20&4294967295|E>>>12),E=w+(S^P&(I^S))+R[9]+568446438&4294967295,w=I+(E<<5&4294967295|E>>>27),E=P+(I^S&(w^I))+R[14]+3275163606&4294967295,P=w+(E<<9&4294967295|E>>>23),E=S+(w^I&(P^w))+R[3]+4107603335&4294967295,S=P+(E<<14&4294967295|E>>>18),E=I+(P^w&(S^P))+R[8]+1163531501&4294967295,I=S+(E<<20&4294967295|E>>>12),E=w+(S^P&(I^S))+R[13]+2850285829&4294967295,w=I+(E<<5&4294967295|E>>>27),E=P+(I^S&(w^I))+R[2]+4243563512&4294967295,P=w+(E<<9&4294967295|E>>>23),E=S+(w^I&(P^w))+R[7]+1735328473&4294967295,S=P+(E<<14&4294967295|E>>>18),E=I+(P^w&(S^P))+R[12]+2368359562&4294967295,I=S+(E<<20&4294967295|E>>>12),E=w+(I^S^P)+R[5]+4294588738&4294967295,w=I+(E<<4&4294967295|E>>>28),E=P+(w^I^S)+R[8]+2272392833&4294967295,P=w+(E<<11&4294967295|E>>>21),E=S+(P^w^I)+R[11]+1839030562&4294967295,S=P+(E<<16&4294967295|E>>>16),E=I+(S^P^w)+R[14]+4259657740&4294967295,I=S+(E<<23&4294967295|E>>>9),E=w+(I^S^P)+R[1]+2763975236&4294967295,w=I+(E<<4&4294967295|E>>>28),E=P+(w^I^S)+R[4]+1272893353&4294967295,P=w+(E<<11&4294967295|E>>>21),E=S+(P^w^I)+R[7]+4139469664&4294967295,S=P+(E<<16&4294967295|E>>>16),E=I+(S^P^w)+R[10]+3200236656&4294967295,I=S+(E<<23&4294967295|E>>>9),E=w+(I^S^P)+R[13]+681279174&4294967295,w=I+(E<<4&4294967295|E>>>28),E=P+(w^I^S)+R[0]+3936430074&4294967295,P=w+(E<<11&4294967295|E>>>21),E=S+(P^w^I)+R[3]+3572445317&4294967295,S=P+(E<<16&4294967295|E>>>16),E=I+(S^P^w)+R[6]+76029189&4294967295,I=S+(E<<23&4294967295|E>>>9),E=w+(I^S^P)+R[9]+3654602809&4294967295,w=I+(E<<4&4294967295|E>>>28),E=P+(w^I^S)+R[12]+3873151461&4294967295,P=w+(E<<11&4294967295|E>>>21),E=S+(P^w^I)+R[15]+530742520&4294967295,S=P+(E<<16&4294967295|E>>>16),E=I+(S^P^w)+R[2]+3299628645&4294967295,I=S+(E<<23&4294967295|E>>>9),E=w+(S^(I|~P))+R[0]+4096336452&4294967295,w=I+(E<<6&4294967295|E>>>26),E=P+(I^(w|~S))+R[7]+1126891415&4294967295,P=w+(E<<10&4294967295|E>>>22),E=S+(w^(P|~I))+R[14]+2878612391&4294967295,S=P+(E<<15&4294967295|E>>>17),E=I+(P^(S|~w))+R[5]+4237533241&4294967295,I=S+(E<<21&4294967295|E>>>11),E=w+(S^(I|~P))+R[12]+1700485571&4294967295,w=I+(E<<6&4294967295|E>>>26),E=P+(I^(w|~S))+R[3]+2399980690&4294967295,P=w+(E<<10&4294967295|E>>>22),E=S+(w^(P|~I))+R[10]+4293915773&4294967295,S=P+(E<<15&4294967295|E>>>17),E=I+(P^(S|~w))+R[1]+2240044497&4294967295,I=S+(E<<21&4294967295|E>>>11),E=w+(S^(I|~P))+R[8]+1873313359&4294967295,w=I+(E<<6&4294967295|E>>>26),E=P+(I^(w|~S))+R[15]+4264355552&4294967295,P=w+(E<<10&4294967295|E>>>22),E=S+(w^(P|~I))+R[6]+2734768916&4294967295,S=P+(E<<15&4294967295|E>>>17),E=I+(P^(S|~w))+R[13]+1309151649&4294967295,I=S+(E<<21&4294967295|E>>>11),E=w+(S^(I|~P))+R[4]+4149444226&4294967295,w=I+(E<<6&4294967295|E>>>26),E=P+(I^(w|~S))+R[11]+3174756917&4294967295,P=w+(E<<10&4294967295|E>>>22),E=S+(w^(P|~I))+R[2]+718787259&4294967295,S=P+(E<<15&4294967295|E>>>17),E=I+(P^(S|~w))+R[9]+3951481745&4294967295,A.g[0]=A.g[0]+w&4294967295,A.g[1]=A.g[1]+(S+(E<<21&4294967295|E>>>11))&4294967295,A.g[2]=A.g[2]+S&4294967295,A.g[3]=A.g[3]+P&4294967295}r.prototype.u=function(A,w){w===void 0&&(w=A.length);for(var I=w-this.blockSize,R=this.B,S=this.h,P=0;P<w;){if(S==0)for(;P<=I;)s(this,A,P),P+=this.blockSize;if(typeof A=="string"){for(;P<w;)if(R[S++]=A.charCodeAt(P++),S==this.blockSize){s(this,R),S=0;break}}else for(;P<w;)if(R[S++]=A[P++],S==this.blockSize){s(this,R),S=0;break}}this.h=S,this.o+=w},r.prototype.v=function(){var A=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);A[0]=128;for(var w=1;w<A.length-8;++w)A[w]=0;var I=8*this.o;for(w=A.length-8;w<A.length;++w)A[w]=I&255,I/=256;for(this.u(A),A=Array(16),w=I=0;4>w;++w)for(var R=0;32>R;R+=8)A[I++]=this.g[w]>>>R&255;return A};function i(A,w){var I=c;return Object.prototype.hasOwnProperty.call(I,A)?I[A]:I[A]=w(A)}function o(A,w){this.h=w;for(var I=[],R=!0,S=A.length-1;0<=S;S--){var P=A[S]|0;R&&P==w||(I[S]=P,R=!1)}this.g=I}var c={};function l(A){return-128<=A&&128>A?i(A,function(w){return new o([w|0],0>w?-1:0)}):new o([A|0],0>A?-1:0)}function u(A){if(isNaN(A)||!isFinite(A))return m;if(0>A)return T(u(-A));for(var w=[],I=1,R=0;A>=I;R++)w[R]=A/I|0,I*=4294967296;return new o(w,0)}function d(A,w){if(A.length==0)throw Error("number format error: empty string");if(w=w||10,2>w||36<w)throw Error("radix out of range: "+w);if(A.charAt(0)=="-")return T(d(A.substring(1),w));if(0<=A.indexOf("-"))throw Error('number format error: interior "-" character');for(var I=u(Math.pow(w,8)),R=m,S=0;S<A.length;S+=8){var P=Math.min(8,A.length-S),E=parseInt(A.substring(S,S+P),w);8>P?(P=u(Math.pow(w,P)),R=R.j(P).add(u(E))):(R=R.j(I),R=R.add(u(E)))}return R}var m=l(0),g=l(1),_=l(16777216);n=o.prototype,n.m=function(){if(x(this))return-T(this).m();for(var A=0,w=1,I=0;I<this.g.length;I++){var R=this.i(I);A+=(0<=R?R:4294967296+R)*w,w*=4294967296}return A},n.toString=function(A){if(A=A||10,2>A||36<A)throw Error("radix out of range: "+A);if(v(this))return"0";if(x(this))return"-"+T(this).toString(A);for(var w=u(Math.pow(A,6)),I=this,R="";;){var S=D(I,w).g;I=C(I,S.j(w));var P=((0<I.g.length?I.g[0]:I.h)>>>0).toString(A);if(I=S,v(I))return P+R;for(;6>P.length;)P="0"+P;R=P+R}},n.i=function(A){return 0>A?0:A<this.g.length?this.g[A]:this.h};function v(A){if(A.h!=0)return!1;for(var w=0;w<A.g.length;w++)if(A.g[w]!=0)return!1;return!0}function x(A){return A.h==-1}n.l=function(A){return A=C(this,A),x(A)?-1:v(A)?0:1};function T(A){for(var w=A.g.length,I=[],R=0;R<w;R++)I[R]=~A.g[R];return new o(I,~A.h).add(g)}n.abs=function(){return x(this)?T(this):this},n.add=function(A){for(var w=Math.max(this.g.length,A.g.length),I=[],R=0,S=0;S<=w;S++){var P=R+(this.i(S)&65535)+(A.i(S)&65535),E=(P>>>16)+(this.i(S)>>>16)+(A.i(S)>>>16);R=E>>>16,P&=65535,E&=65535,I[S]=E<<16|P}return new o(I,I[I.length-1]&-2147483648?-1:0)};function C(A,w){return A.add(T(w))}n.j=function(A){if(v(this)||v(A))return m;if(x(this))return x(A)?T(this).j(T(A)):T(T(this).j(A));if(x(A))return T(this.j(T(A)));if(0>this.l(_)&&0>A.l(_))return u(this.m()*A.m());for(var w=this.g.length+A.g.length,I=[],R=0;R<2*w;R++)I[R]=0;for(R=0;R<this.g.length;R++)for(var S=0;S<A.g.length;S++){var P=this.i(R)>>>16,E=this.i(R)&65535,Ve=A.i(S)>>>16,_t=A.i(S)&65535;I[2*R+2*S]+=E*_t,j(I,2*R+2*S),I[2*R+2*S+1]+=P*_t,j(I,2*R+2*S+1),I[2*R+2*S+1]+=E*Ve,j(I,2*R+2*S+1),I[2*R+2*S+2]+=P*Ve,j(I,2*R+2*S+2)}for(R=0;R<w;R++)I[R]=I[2*R+1]<<16|I[2*R];for(R=w;R<2*w;R++)I[R]=0;return new o(I,0)};function j(A,w){for(;(A[w]&65535)!=A[w];)A[w+1]+=A[w]>>>16,A[w]&=65535,w++}function L(A,w){this.g=A,this.h=w}function D(A,w){if(v(w))throw Error("division by zero");if(v(A))return new L(m,m);if(x(A))return w=D(T(A),w),new L(T(w.g),T(w.h));if(x(w))return w=D(A,T(w)),new L(T(w.g),w.h);if(30<A.g.length){if(x(A)||x(w))throw Error("slowDivide_ only works with positive integers.");for(var I=g,R=w;0>=R.l(A);)I=V(I),R=V(R);var S=G(I,1),P=G(R,1);for(R=G(R,2),I=G(I,2);!v(R);){var E=P.add(R);0>=E.l(A)&&(S=S.add(I),P=E),R=G(R,1),I=G(I,1)}return w=C(A,S.j(w)),new L(S,w)}for(S=m;0<=A.l(w);){for(I=Math.max(1,Math.floor(A.m()/w.m())),R=Math.ceil(Math.log(I)/Math.LN2),R=48>=R?1:Math.pow(2,R-48),P=u(I),E=P.j(w);x(E)||0<E.l(A);)I-=R,P=u(I),E=P.j(w);v(P)&&(P=g),S=S.add(P),A=C(A,E)}return new L(S,A)}n.A=function(A){return D(this,A).h},n.and=function(A){for(var w=Math.max(this.g.length,A.g.length),I=[],R=0;R<w;R++)I[R]=this.i(R)&A.i(R);return new o(I,this.h&A.h)},n.or=function(A){for(var w=Math.max(this.g.length,A.g.length),I=[],R=0;R<w;R++)I[R]=this.i(R)|A.i(R);return new o(I,this.h|A.h)},n.xor=function(A){for(var w=Math.max(this.g.length,A.g.length),I=[],R=0;R<w;R++)I[R]=this.i(R)^A.i(R);return new o(I,this.h^A.h)};function V(A){for(var w=A.g.length+1,I=[],R=0;R<w;R++)I[R]=A.i(R)<<1|A.i(R-1)>>>31;return new o(I,A.h)}function G(A,w){var I=w>>5;w%=32;for(var R=A.g.length-I,S=[],P=0;P<R;P++)S[P]=0<w?A.i(P+I)>>>w|A.i(P+I+1)<<32-w:A.i(P+I);return new o(S,A.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,ap=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=u,o.fromString=d,_r=o}).apply(typeof wd<"u"?wd:typeof self<"u"?self:typeof window<"u"?window:{});var yo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var cp,ri,lp,ko,zc,up,hp,dp;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,h,p){return a==Array.prototype||a==Object.prototype||(a[h]=p.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof yo=="object"&&yo];for(var h=0;h<a.length;++h){var p=a[h];if(p&&p.Math==Math)return p}throw Error("Cannot find global object")}var r=t(this);function s(a,h){if(h)e:{var p=r;a=a.split(".");for(var y=0;y<a.length-1;y++){var N=a[y];if(!(N in p))break e;p=p[N]}a=a[a.length-1],y=p[a],h=h(y),h!=y&&h!=null&&e(p,a,{configurable:!0,writable:!0,value:h})}}function i(a,h){a instanceof String&&(a+="");var p=0,y=!1,N={next:function(){if(!y&&p<a.length){var O=p++;return{value:h(O,a[O]),done:!1}}return y=!0,{done:!0,value:void 0}}};return N[Symbol.iterator]=function(){return N},N}s("Array.prototype.values",function(a){return a||function(){return i(this,function(h,p){return p})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},c=this||self;function l(a){var h=typeof a;return h=h!="object"?h:a?Array.isArray(a)?"array":h:"null",h=="array"||h=="object"&&typeof a.length=="number"}function u(a){var h=typeof a;return h=="object"&&a!=null||h=="function"}function d(a,h,p){return a.call.apply(a.bind,arguments)}function m(a,h,p){if(!a)throw Error();if(2<arguments.length){var y=Array.prototype.slice.call(arguments,2);return function(){var N=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(N,y),a.apply(h,N)}}return function(){return a.apply(h,arguments)}}function g(a,h,p){return g=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?d:m,g.apply(null,arguments)}function _(a,h){var p=Array.prototype.slice.call(arguments,1);return function(){var y=p.slice();return y.push.apply(y,arguments),a.apply(this,y)}}function v(a,h){function p(){}p.prototype=h.prototype,a.aa=h.prototype,a.prototype=new p,a.prototype.constructor=a,a.Qb=function(y,N,O){for(var K=Array(arguments.length-2),xe=2;xe<arguments.length;xe++)K[xe-2]=arguments[xe];return h.prototype[N].apply(y,K)}}function x(a){const h=a.length;if(0<h){const p=Array(h);for(let y=0;y<h;y++)p[y]=a[y];return p}return[]}function T(a,h){for(let p=1;p<arguments.length;p++){const y=arguments[p];if(l(y)){const N=a.length||0,O=y.length||0;a.length=N+O;for(let K=0;K<O;K++)a[N+K]=y[K]}else a.push(y)}}class C{constructor(h,p){this.i=h,this.j=p,this.h=0,this.g=null}get(){let h;return 0<this.h?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function j(a){return/^[\s\xa0]*$/.test(a)}function L(){var a=c.navigator;return a&&(a=a.userAgent)?a:""}function D(a){return D[" "](a),a}D[" "]=function(){};var V=L().indexOf("Gecko")!=-1&&!(L().toLowerCase().indexOf("webkit")!=-1&&L().indexOf("Edge")==-1)&&!(L().indexOf("Trident")!=-1||L().indexOf("MSIE")!=-1)&&L().indexOf("Edge")==-1;function G(a,h,p){for(const y in a)h.call(p,a[y],y,a)}function A(a,h){for(const p in a)h.call(void 0,a[p],p,a)}function w(a){const h={};for(const p in a)h[p]=a[p];return h}const I="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function R(a,h){let p,y;for(let N=1;N<arguments.length;N++){y=arguments[N];for(p in y)a[p]=y[p];for(let O=0;O<I.length;O++)p=I[O],Object.prototype.hasOwnProperty.call(y,p)&&(a[p]=y[p])}}function S(a){var h=1;a=a.split(":");const p=[];for(;0<h&&a.length;)p.push(a.shift()),h--;return a.length&&p.push(a.join(":")),p}function P(a){c.setTimeout(()=>{throw a},0)}function E(){var a=oe;let h=null;return a.g&&(h=a.g,a.g=a.g.next,a.g||(a.h=null),h.next=null),h}class Ve{constructor(){this.h=this.g=null}add(h,p){const y=_t.get();y.set(h,p),this.h?this.h.next=y:this.g=y,this.h=y}}var _t=new C(()=>new yt,a=>a.reset());class yt{constructor(){this.next=this.g=this.h=null}set(h,p){this.h=h,this.g=p,this.next=null}reset(){this.next=this.g=this.h=null}}let Z,se=!1,oe=new Ve,H=()=>{const a=c.Promise.resolve(void 0);Z=()=>{a.then(X)}};var X=()=>{for(var a;a=E();){try{a.h.call(a.g)}catch(p){P(p)}var h=_t;h.j(a),100>h.h&&(h.h++,a.next=h.g,h.g=a)}se=!1};function ie(){this.s=this.s,this.C=this.C}ie.prototype.s=!1,ie.prototype.ma=function(){this.s||(this.s=!0,this.N())},ie.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function ae(a,h){this.type=a,this.g=this.target=h,this.defaultPrevented=!1}ae.prototype.h=function(){this.defaultPrevented=!0};var Ke=(function(){if(!c.addEventListener||!Object.defineProperty)return!1;var a=!1,h=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const p=()=>{};c.addEventListener("test",p,h),c.removeEventListener("test",p,h)}catch{}return a})();function Re(a,h){if(ae.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var p=this.type=a.type,y=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=h,h=a.relatedTarget){if(V){e:{try{D(h.nodeName);var N=!0;break e}catch{}N=!1}N||(h=null)}}else p=="mouseover"?h=a.fromElement:p=="mouseout"&&(h=a.toElement);this.relatedTarget=h,y?(this.clientX=y.clientX!==void 0?y.clientX:y.pageX,this.clientY=y.clientY!==void 0?y.clientY:y.pageY,this.screenX=y.screenX||0,this.screenY=y.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:We[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&Re.aa.h.call(this)}}v(Re,ae);var We={2:"touch",3:"pen",4:"mouse"};Re.prototype.h=function(){Re.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var ge="closure_listenable_"+(1e6*Math.random()|0),Je=0;function Ct(a,h,p,y,N){this.listener=a,this.proxy=null,this.src=h,this.type=p,this.capture=!!y,this.ha=N,this.key=++Je,this.da=this.fa=!1}function Qt(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function En(a){this.src=a,this.g={},this.h=0}En.prototype.add=function(a,h,p,y,N){var O=a.toString();a=this.g[O],a||(a=this.g[O]=[],this.h++);var K=Tn(a,h,y,N);return-1<K?(h=a[K],p||(h.fa=!1)):(h=new Ct(h,this.src,O,!!y,N),h.fa=p,a.push(h)),h};function nr(a,h){var p=h.type;if(p in a.g){var y=a.g[p],N=Array.prototype.indexOf.call(y,h,void 0),O;(O=0<=N)&&Array.prototype.splice.call(y,N,1),O&&(Qt(h),a.g[p].length==0&&(delete a.g[p],a.h--))}}function Tn(a,h,p,y){for(var N=0;N<a.length;++N){var O=a[N];if(!O.da&&O.listener==h&&O.capture==!!p&&O.ha==y)return N}return-1}var bn="closure_lm_"+(1e6*Math.random()|0),rr={};function sr(a,h,p,y,N){if(Array.isArray(h)){for(var O=0;O<h.length;O++)sr(a,h[O],p,y,N);return null}return p=kt(p),a&&a[ge]?a.K(h,p,u(y)?!!y.capture:!1,N):Fr(a,h,p,!1,y,N)}function Fr(a,h,p,y,N,O){if(!h)throw Error("Invalid event type");var K=u(N)?!!N.capture:!!N,xe=nt(a);if(xe||(a[bn]=xe=new En(a)),p=xe.add(h,p,y,K,O),p.proxy)return p;if(y=Ur(),p.proxy=y,y.src=a,y.listener=p,a.addEventListener)Ke||(N=K),N===void 0&&(N=!1),a.addEventListener(h.toString(),y,N);else if(a.attachEvent)a.attachEvent(Ee(h.toString()),y);else if(a.addListener&&a.removeListener)a.addListener(y);else throw Error("addEventListener and attachEvent are unavailable.");return p}function Ur(){function a(p){return h.call(a.src,a.listener,p)}const h=He;return a}function U(a,h,p,y,N){if(Array.isArray(h))for(var O=0;O<h.length;O++)U(a,h[O],p,y,N);else y=u(y)?!!y.capture:!!y,p=kt(p),a&&a[ge]?(a=a.i,h=String(h).toString(),h in a.g&&(O=a.g[h],p=Tn(O,p,y,N),-1<p&&(Qt(O[p]),Array.prototype.splice.call(O,p,1),O.length==0&&(delete a.g[h],a.h--)))):a&&(a=nt(a))&&(h=a.g[h.toString()],a=-1,h&&(a=Tn(h,p,y,N)),(p=-1<a?h[a]:null)&&re(p))}function re(a){if(typeof a!="number"&&a&&!a.da){var h=a.src;if(h&&h[ge])nr(h.i,a);else{var p=a.type,y=a.proxy;h.removeEventListener?h.removeEventListener(p,y,a.capture):h.detachEvent?h.detachEvent(Ee(p),y):h.addListener&&h.removeListener&&h.removeListener(y),(p=nt(h))?(nr(p,a),p.h==0&&(p.src=null,h[bn]=null)):Qt(a)}}}function Ee(a){return a in rr?rr[a]:rr[a]="on"+a}function He(a,h){if(a.da)a=!0;else{h=new Re(h,this);var p=a.listener,y=a.ha||a.src;a.fa&&re(a),a=p.call(y,h)}return a}function nt(a){return a=a[bn],a instanceof En?a:null}var Nt="__closure_events_fn_"+(1e9*Math.random()>>>0);function kt(a){return typeof a=="function"?a:(a[Nt]||(a[Nt]=function(h){return a.handleEvent(h)}),a[Nt])}function Se(){ie.call(this),this.i=new En(this),this.M=this,this.F=null}v(Se,ie),Se.prototype[ge]=!0,Se.prototype.removeEventListener=function(a,h,p,y){U(this,a,h,p,y)};function te(a,h){var p,y=a.F;if(y)for(p=[];y;y=y.F)p.push(y);if(a=a.M,y=h.type||h,typeof h=="string")h=new ae(h,a);else if(h instanceof ae)h.target=h.target||a;else{var N=h;h=new ae(y,a),R(h,N)}if(N=!0,p)for(var O=p.length-1;0<=O;O--){var K=h.g=p[O];N=rt(K,y,!0,h)&&N}if(K=h.g=a,N=rt(K,y,!0,h)&&N,N=rt(K,y,!1,h)&&N,p)for(O=0;O<p.length;O++)K=h.g=p[O],N=rt(K,y,!1,h)&&N}Se.prototype.N=function(){if(Se.aa.N.call(this),this.i){var a=this.i,h;for(h in a.g){for(var p=a.g[h],y=0;y<p.length;y++)Qt(p[y]);delete a.g[h],a.h--}}this.F=null},Se.prototype.K=function(a,h,p,y){return this.i.add(String(a),h,!1,p,y)},Se.prototype.L=function(a,h,p,y){return this.i.add(String(a),h,!0,p,y)};function rt(a,h,p,y){if(h=a.i.g[String(h)],!h)return!0;h=h.concat();for(var N=!0,O=0;O<h.length;++O){var K=h[O];if(K&&!K.da&&K.capture==p){var xe=K.listener,ot=K.ha||K.src;K.fa&&nr(a.i,K),N=xe.call(ot,y)!==!1&&N}}return N&&!y.defaultPrevented}function Vs(a,h,p){if(typeof a=="function")p&&(a=g(a,p));else if(a&&typeof a.handleEvent=="function")a=g(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(h)?-1:c.setTimeout(a,h||0)}function F(a){a.g=Vs(()=>{a.g=null,a.i&&(a.i=!1,F(a))},a.l);const h=a.h;a.h=null,a.m.apply(null,h)}class q extends ie{constructor(h,p){super(),this.m=h,this.l=p,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:F(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function le(a){ie.call(this),this.h=a,this.g={}}v(le,ie);var ye=[];function st(a){G(a.g,function(h,p){this.g.hasOwnProperty(p)&&re(h)},a),a.g={}}le.prototype.N=function(){le.aa.N.call(this),st(this)},le.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var lt=c.JSON.stringify,it=c.JSON.parse,on=class{stringify(a){return c.JSON.stringify(a,void 0)}parse(a){return c.JSON.parse(a,void 0)}};function za(){}za.prototype.h=null;function Gu(a){return a.h||(a.h=a.i())}function Ku(){}var Os={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Ga(){ae.call(this,"d")}v(Ga,ae);function Ka(){ae.call(this,"c")}v(Ka,ae);var ir={},Wu=null;function to(){return Wu=Wu||new Se}ir.La="serverreachability";function Hu(a){ae.call(this,ir.La,a)}v(Hu,ae);function Ms(a){const h=to();te(h,new Hu(h))}ir.STAT_EVENT="statevent";function Qu(a,h){ae.call(this,ir.STAT_EVENT,a),this.stat=h}v(Qu,ae);function vt(a){const h=to();te(h,new Qu(h,a))}ir.Ma="timingevent";function Ju(a,h){ae.call(this,ir.Ma,a),this.size=h}v(Ju,ae);function Ls(a,h){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){a()},h)}function js(){this.g=!0}js.prototype.xa=function(){this.g=!1};function Q_(a,h,p,y,N,O){a.info(function(){if(a.g)if(O)for(var K="",xe=O.split("&"),ot=0;ot<xe.length;ot++){var ve=xe[ot].split("=");if(1<ve.length){var ut=ve[0];ve=ve[1];var ht=ut.split("_");K=2<=ht.length&&ht[1]=="type"?K+(ut+"="+ve+"&"):K+(ut+"=redacted&")}}else K=null;else K=O;return"XMLHTTP REQ ("+y+") [attempt "+N+"]: "+h+`
`+p+`
`+K})}function J_(a,h,p,y,N,O,K){a.info(function(){return"XMLHTTP RESP ("+y+") [ attempt "+N+"]: "+h+`
`+p+`
`+O+" "+K})}function Br(a,h,p,y){a.info(function(){return"XMLHTTP TEXT ("+h+"): "+X_(a,p)+(y?" "+y:"")})}function Y_(a,h){a.info(function(){return"TIMEOUT: "+h})}js.prototype.info=function(){};function X_(a,h){if(!a.g)return h;if(!h)return null;try{var p=JSON.parse(h);if(p){for(a=0;a<p.length;a++)if(Array.isArray(p[a])){var y=p[a];if(!(2>y.length)){var N=y[1];if(Array.isArray(N)&&!(1>N.length)){var O=N[0];if(O!="noop"&&O!="stop"&&O!="close")for(var K=1;K<N.length;K++)N[K]=""}}}}return lt(p)}catch{return h}}var no={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Yu={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Wa;function ro(){}v(ro,za),ro.prototype.g=function(){return new XMLHttpRequest},ro.prototype.i=function(){return{}},Wa=new ro;function xn(a,h,p,y){this.j=a,this.i=h,this.l=p,this.R=y||1,this.U=new le(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Xu}function Xu(){this.i=null,this.g="",this.h=!1}var Zu={},Ha={};function Qa(a,h,p){a.L=1,a.v=ao(an(h)),a.m=p,a.P=!0,eh(a,null)}function eh(a,h){a.F=Date.now(),so(a),a.A=an(a.v);var p=a.A,y=a.R;Array.isArray(y)||(y=[String(y)]),mh(p.i,"t",y),a.C=0,p=a.j.J,a.h=new Xu,a.g=kh(a.j,p?h:null,!a.m),0<a.O&&(a.M=new q(g(a.Y,a,a.g),a.O)),h=a.U,p=a.g,y=a.ca;var N="readystatechange";Array.isArray(N)||(N&&(ye[0]=N.toString()),N=ye);for(var O=0;O<N.length;O++){var K=sr(p,N[O],y||h.handleEvent,!1,h.h||h);if(!K)break;h.g[K.key]=K}h=a.H?w(a.H):{},a.m?(a.u||(a.u="POST"),h["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,h)):(a.u="GET",a.g.ea(a.A,a.u,null,h)),Ms(),Q_(a.i,a.u,a.A,a.l,a.R,a.m)}xn.prototype.ca=function(a){a=a.target;const h=this.M;h&&cn(a)==3?h.j():this.Y(a)},xn.prototype.Y=function(a){try{if(a==this.g)e:{const ht=cn(this.g);var h=this.g.Ba();const zr=this.g.Z();if(!(3>ht)&&(ht!=3||this.g&&(this.h.h||this.g.oa()||Ih(this.g)))){this.J||ht!=4||h==7||(h==8||0>=zr?Ms(3):Ms(2)),Ja(this);var p=this.g.Z();this.X=p;t:if(th(this)){var y=Ih(this.g);a="";var N=y.length,O=cn(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){or(this),Fs(this);var K="";break t}this.h.i=new c.TextDecoder}for(h=0;h<N;h++)this.h.h=!0,a+=this.h.i.decode(y[h],{stream:!(O&&h==N-1)});y.length=0,this.h.g+=a,this.C=0,K=this.h.g}else K=this.g.oa();if(this.o=p==200,J_(this.i,this.u,this.A,this.l,this.R,ht,p),this.o){if(this.T&&!this.K){t:{if(this.g){var xe,ot=this.g;if((xe=ot.g?ot.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!j(xe)){var ve=xe;break t}}ve=null}if(p=ve)Br(this.i,this.l,p,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Ya(this,p);else{this.o=!1,this.s=3,vt(12),or(this),Fs(this);break e}}if(this.P){p=!0;let $t;for(;!this.J&&this.C<K.length;)if($t=Z_(this,K),$t==Ha){ht==4&&(this.s=4,vt(14),p=!1),Br(this.i,this.l,null,"[Incomplete Response]");break}else if($t==Zu){this.s=4,vt(15),Br(this.i,this.l,K,"[Invalid Chunk]"),p=!1;break}else Br(this.i,this.l,$t,null),Ya(this,$t);if(th(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),ht!=4||K.length!=0||this.h.h||(this.s=1,vt(16),p=!1),this.o=this.o&&p,!p)Br(this.i,this.l,K,"[Invalid Chunked Response]"),or(this),Fs(this);else if(0<K.length&&!this.W){this.W=!0;var ut=this.j;ut.g==this&&ut.ba&&!ut.M&&(ut.j.info("Great, no buffering proxy detected. Bytes received: "+K.length),rc(ut),ut.M=!0,vt(11))}}else Br(this.i,this.l,K,null),Ya(this,K);ht==4&&or(this),this.o&&!this.J&&(ht==4?Sh(this.j,this):(this.o=!1,so(this)))}else gy(this.g),p==400&&0<K.indexOf("Unknown SID")?(this.s=3,vt(12)):(this.s=0,vt(13)),or(this),Fs(this)}}}catch{}finally{}};function th(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function Z_(a,h){var p=a.C,y=h.indexOf(`
`,p);return y==-1?Ha:(p=Number(h.substring(p,y)),isNaN(p)?Zu:(y+=1,y+p>h.length?Ha:(h=h.slice(y,y+p),a.C=y+p,h)))}xn.prototype.cancel=function(){this.J=!0,or(this)};function so(a){a.S=Date.now()+a.I,nh(a,a.I)}function nh(a,h){if(a.B!=null)throw Error("WatchDog timer not null");a.B=Ls(g(a.ba,a),h)}function Ja(a){a.B&&(c.clearTimeout(a.B),a.B=null)}xn.prototype.ba=function(){this.B=null;const a=Date.now();0<=a-this.S?(Y_(this.i,this.A),this.L!=2&&(Ms(),vt(17)),or(this),this.s=2,Fs(this)):nh(this,this.S-a)};function Fs(a){a.j.G==0||a.J||Sh(a.j,a)}function or(a){Ja(a);var h=a.M;h&&typeof h.ma=="function"&&h.ma(),a.M=null,st(a.U),a.g&&(h=a.g,a.g=null,h.abort(),h.ma())}function Ya(a,h){try{var p=a.j;if(p.G!=0&&(p.g==a||Xa(p.h,a))){if(!a.K&&Xa(p.h,a)&&p.G==3){try{var y=p.Da.g.parse(h)}catch{y=null}if(Array.isArray(y)&&y.length==3){var N=y;if(N[0]==0){e:if(!p.u){if(p.g)if(p.g.F+3e3<a.F)mo(p),ho(p);else break e;nc(p),vt(18)}}else p.za=N[1],0<p.za-p.T&&37500>N[2]&&p.F&&p.v==0&&!p.C&&(p.C=Ls(g(p.Za,p),6e3));if(1>=ih(p.h)&&p.ca){try{p.ca()}catch{}p.ca=void 0}}else cr(p,11)}else if((a.K||p.g==a)&&mo(p),!j(h))for(N=p.Da.g.parse(h),h=0;h<N.length;h++){let ve=N[h];if(p.T=ve[0],ve=ve[1],p.G==2)if(ve[0]=="c"){p.K=ve[1],p.ia=ve[2];const ut=ve[3];ut!=null&&(p.la=ut,p.j.info("VER="+p.la));const ht=ve[4];ht!=null&&(p.Aa=ht,p.j.info("SVER="+p.Aa));const zr=ve[5];zr!=null&&typeof zr=="number"&&0<zr&&(y=1.5*zr,p.L=y,p.j.info("backChannelRequestTimeoutMs_="+y)),y=p;const $t=a.g;if($t){const go=$t.g?$t.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(go){var O=y.h;O.g||go.indexOf("spdy")==-1&&go.indexOf("quic")==-1&&go.indexOf("h2")==-1||(O.j=O.l,O.g=new Set,O.h&&(Za(O,O.h),O.h=null))}if(y.D){const sc=$t.g?$t.g.getResponseHeader("X-HTTP-Session-Id"):null;sc&&(y.ya=sc,Ne(y.I,y.D,sc))}}p.G=3,p.l&&p.l.ua(),p.ba&&(p.R=Date.now()-a.F,p.j.info("Handshake RTT: "+p.R+"ms")),y=p;var K=a;if(y.qa=Nh(y,y.J?y.ia:null,y.W),K.K){oh(y.h,K);var xe=K,ot=y.L;ot&&(xe.I=ot),xe.B&&(Ja(xe),so(xe)),y.g=K}else Ah(y);0<p.i.length&&fo(p)}else ve[0]!="stop"&&ve[0]!="close"||cr(p,7);else p.G==3&&(ve[0]=="stop"||ve[0]=="close"?ve[0]=="stop"?cr(p,7):tc(p):ve[0]!="noop"&&p.l&&p.l.ta(ve),p.v=0)}}Ms(4)}catch{}}var ey=class{constructor(a,h){this.g=a,this.map=h}};function rh(a){this.l=a||10,c.PerformanceNavigationTiming?(a=c.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function sh(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function ih(a){return a.h?1:a.g?a.g.size:0}function Xa(a,h){return a.h?a.h==h:a.g?a.g.has(h):!1}function Za(a,h){a.g?a.g.add(h):a.h=h}function oh(a,h){a.h&&a.h==h?a.h=null:a.g&&a.g.has(h)&&a.g.delete(h)}rh.prototype.cancel=function(){if(this.i=ah(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function ah(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let h=a.i;for(const p of a.g.values())h=h.concat(p.D);return h}return x(a.i)}function ty(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(l(a)){for(var h=[],p=a.length,y=0;y<p;y++)h.push(a[y]);return h}h=[],p=0;for(y in a)h[p++]=a[y];return h}function ny(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(l(a)||typeof a=="string"){var h=[];a=a.length;for(var p=0;p<a;p++)h.push(p);return h}h=[],p=0;for(const y in a)h[p++]=y;return h}}}function ch(a,h){if(a.forEach&&typeof a.forEach=="function")a.forEach(h,void 0);else if(l(a)||typeof a=="string")Array.prototype.forEach.call(a,h,void 0);else for(var p=ny(a),y=ty(a),N=y.length,O=0;O<N;O++)h.call(void 0,y[O],p&&p[O],a)}var lh=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function ry(a,h){if(a){a=a.split("&");for(var p=0;p<a.length;p++){var y=a[p].indexOf("="),N=null;if(0<=y){var O=a[p].substring(0,y);N=a[p].substring(y+1)}else O=a[p];h(O,N?decodeURIComponent(N.replace(/\+/g," ")):"")}}}function ar(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof ar){this.h=a.h,io(this,a.j),this.o=a.o,this.g=a.g,oo(this,a.s),this.l=a.l;var h=a.i,p=new $s;p.i=h.i,h.g&&(p.g=new Map(h.g),p.h=h.h),uh(this,p),this.m=a.m}else a&&(h=String(a).match(lh))?(this.h=!1,io(this,h[1]||"",!0),this.o=Us(h[2]||""),this.g=Us(h[3]||"",!0),oo(this,h[4]),this.l=Us(h[5]||"",!0),uh(this,h[6]||"",!0),this.m=Us(h[7]||"")):(this.h=!1,this.i=new $s(null,this.h))}ar.prototype.toString=function(){var a=[],h=this.j;h&&a.push(Bs(h,hh,!0),":");var p=this.g;return(p||h=="file")&&(a.push("//"),(h=this.o)&&a.push(Bs(h,hh,!0),"@"),a.push(encodeURIComponent(String(p)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),p=this.s,p!=null&&a.push(":",String(p))),(p=this.l)&&(this.g&&p.charAt(0)!="/"&&a.push("/"),a.push(Bs(p,p.charAt(0)=="/"?oy:iy,!0))),(p=this.i.toString())&&a.push("?",p),(p=this.m)&&a.push("#",Bs(p,cy)),a.join("")};function an(a){return new ar(a)}function io(a,h,p){a.j=p?Us(h,!0):h,a.j&&(a.j=a.j.replace(/:$/,""))}function oo(a,h){if(h){if(h=Number(h),isNaN(h)||0>h)throw Error("Bad port number "+h);a.s=h}else a.s=null}function uh(a,h,p){h instanceof $s?(a.i=h,ly(a.i,a.h)):(p||(h=Bs(h,ay)),a.i=new $s(h,a.h))}function Ne(a,h,p){a.i.set(h,p)}function ao(a){return Ne(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function Us(a,h){return a?h?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Bs(a,h,p){return typeof a=="string"?(a=encodeURI(a).replace(h,sy),p&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function sy(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var hh=/[#\/\?@]/g,iy=/[#\?:]/g,oy=/[#\?]/g,ay=/[#\?@]/g,cy=/#/g;function $s(a,h){this.h=this.g=null,this.i=a||null,this.j=!!h}function An(a){a.g||(a.g=new Map,a.h=0,a.i&&ry(a.i,function(h,p){a.add(decodeURIComponent(h.replace(/\+/g," ")),p)}))}n=$s.prototype,n.add=function(a,h){An(this),this.i=null,a=$r(this,a);var p=this.g.get(a);return p||this.g.set(a,p=[]),p.push(h),this.h+=1,this};function dh(a,h){An(a),h=$r(a,h),a.g.has(h)&&(a.i=null,a.h-=a.g.get(h).length,a.g.delete(h))}function fh(a,h){return An(a),h=$r(a,h),a.g.has(h)}n.forEach=function(a,h){An(this),this.g.forEach(function(p,y){p.forEach(function(N){a.call(h,N,y,this)},this)},this)},n.na=function(){An(this);const a=Array.from(this.g.values()),h=Array.from(this.g.keys()),p=[];for(let y=0;y<h.length;y++){const N=a[y];for(let O=0;O<N.length;O++)p.push(h[y])}return p},n.V=function(a){An(this);let h=[];if(typeof a=="string")fh(this,a)&&(h=h.concat(this.g.get($r(this,a))));else{a=Array.from(this.g.values());for(let p=0;p<a.length;p++)h=h.concat(a[p])}return h},n.set=function(a,h){return An(this),this.i=null,a=$r(this,a),fh(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[h]),this.h+=1,this},n.get=function(a,h){return a?(a=this.V(a),0<a.length?String(a[0]):h):h};function mh(a,h,p){dh(a,h),0<p.length&&(a.i=null,a.g.set($r(a,h),x(p)),a.h+=p.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],h=Array.from(this.g.keys());for(var p=0;p<h.length;p++){var y=h[p];const O=encodeURIComponent(String(y)),K=this.V(y);for(y=0;y<K.length;y++){var N=O;K[y]!==""&&(N+="="+encodeURIComponent(String(K[y]))),a.push(N)}}return this.i=a.join("&")};function $r(a,h){return h=String(h),a.j&&(h=h.toLowerCase()),h}function ly(a,h){h&&!a.j&&(An(a),a.i=null,a.g.forEach(function(p,y){var N=y.toLowerCase();y!=N&&(dh(this,y),mh(this,N,p))},a)),a.j=h}function uy(a,h){const p=new js;if(c.Image){const y=new Image;y.onload=_(Rn,p,"TestLoadImage: loaded",!0,h,y),y.onerror=_(Rn,p,"TestLoadImage: error",!1,h,y),y.onabort=_(Rn,p,"TestLoadImage: abort",!1,h,y),y.ontimeout=_(Rn,p,"TestLoadImage: timeout",!1,h,y),c.setTimeout(function(){y.ontimeout&&y.ontimeout()},1e4),y.src=a}else h(!1)}function hy(a,h){const p=new js,y=new AbortController,N=setTimeout(()=>{y.abort(),Rn(p,"TestPingServer: timeout",!1,h)},1e4);fetch(a,{signal:y.signal}).then(O=>{clearTimeout(N),O.ok?Rn(p,"TestPingServer: ok",!0,h):Rn(p,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(N),Rn(p,"TestPingServer: error",!1,h)})}function Rn(a,h,p,y,N){try{N&&(N.onload=null,N.onerror=null,N.onabort=null,N.ontimeout=null),y(p)}catch{}}function dy(){this.g=new on}function fy(a,h,p){const y=p||"";try{ch(a,function(N,O){let K=N;u(N)&&(K=lt(N)),h.push(y+O+"="+encodeURIComponent(K))})}catch(N){throw h.push(y+"type="+encodeURIComponent("_badmap")),N}}function co(a){this.l=a.Ub||null,this.j=a.eb||!1}v(co,za),co.prototype.g=function(){return new lo(this.l,this.j)},co.prototype.i=(function(a){return function(){return a}})({});function lo(a,h){Se.call(this),this.D=a,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}v(lo,Se),n=lo.prototype,n.open=function(a,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=h,this.readyState=1,zs(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const h={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(h.body=a),(this.D||c).fetch(new Request(this.A,h)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,qs(this)),this.readyState=0},n.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,zs(this)),this.g&&(this.readyState=3,zs(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;ph(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function ph(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}n.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var h=a.value?a.value:new Uint8Array(0);(h=this.v.decode(h,{stream:!a.done}))&&(this.response=this.responseText+=h)}a.done?qs(this):zs(this),this.readyState==3&&ph(this)}},n.Ra=function(a){this.g&&(this.response=this.responseText=a,qs(this))},n.Qa=function(a){this.g&&(this.response=a,qs(this))},n.ga=function(){this.g&&qs(this)};function qs(a){a.readyState=4,a.l=null,a.j=null,a.v=null,zs(a)}n.setRequestHeader=function(a,h){this.u.append(a,h)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],h=this.h.entries();for(var p=h.next();!p.done;)p=p.value,a.push(p[0]+": "+p[1]),p=h.next();return a.join(`\r
`)};function zs(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(lo.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function gh(a){let h="";return G(a,function(p,y){h+=y,h+=":",h+=p,h+=`\r
`}),h}function ec(a,h,p){e:{for(y in p){var y=!1;break e}y=!0}y||(p=gh(p),typeof a=="string"?p!=null&&encodeURIComponent(String(p)):Ne(a,h,p))}function Le(a){Se.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}v(Le,Se);var my=/^https?$/i,py=["POST","PUT"];n=Le.prototype,n.Ha=function(a){this.J=a},n.ea=function(a,h,p,y){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);h=h?h.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Wa.g(),this.v=this.o?Gu(this.o):Gu(Wa),this.g.onreadystatechange=g(this.Ea,this);try{this.B=!0,this.g.open(h,String(a),!0),this.B=!1}catch(O){_h(this,O);return}if(a=p||"",p=new Map(this.headers),y)if(Object.getPrototypeOf(y)===Object.prototype)for(var N in y)p.set(N,y[N]);else if(typeof y.keys=="function"&&typeof y.get=="function")for(const O of y.keys())p.set(O,y.get(O));else throw Error("Unknown input type for opt_headers: "+String(y));y=Array.from(p.keys()).find(O=>O.toLowerCase()=="content-type"),N=c.FormData&&a instanceof c.FormData,!(0<=Array.prototype.indexOf.call(py,h,void 0))||y||N||p.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[O,K]of p)this.g.setRequestHeader(O,K);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{wh(this),this.u=!0,this.g.send(a),this.u=!1}catch(O){_h(this,O)}};function _h(a,h){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=h,a.m=5,yh(a),uo(a)}function yh(a){a.A||(a.A=!0,te(a,"complete"),te(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,te(this,"complete"),te(this,"abort"),uo(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),uo(this,!0)),Le.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?vh(this):this.bb())},n.bb=function(){vh(this)};function vh(a){if(a.h&&typeof o<"u"&&(!a.v[1]||cn(a)!=4||a.Z()!=2)){if(a.u&&cn(a)==4)Vs(a.Ea,0,a);else if(te(a,"readystatechange"),cn(a)==4){a.h=!1;try{const K=a.Z();e:switch(K){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var p;if(!(p=h)){var y;if(y=K===0){var N=String(a.D).match(lh)[1]||null;!N&&c.self&&c.self.location&&(N=c.self.location.protocol.slice(0,-1)),y=!my.test(N?N.toLowerCase():"")}p=y}if(p)te(a,"complete"),te(a,"success");else{a.m=6;try{var O=2<cn(a)?a.g.statusText:""}catch{O=""}a.l=O+" ["+a.Z()+"]",yh(a)}}finally{uo(a)}}}}function uo(a,h){if(a.g){wh(a);const p=a.g,y=a.v[0]?()=>{}:null;a.g=null,a.v=null,h||te(a,"ready");try{p.onreadystatechange=y}catch{}}}function wh(a){a.I&&(c.clearTimeout(a.I),a.I=null)}n.isActive=function(){return!!this.g};function cn(a){return a.g?a.g.readyState:0}n.Z=function(){try{return 2<cn(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(a){if(this.g){var h=this.g.responseText;return a&&h.indexOf(a)==0&&(h=h.substring(a.length)),it(h)}};function Ih(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function gy(a){const h={};a=(a.g&&2<=cn(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let y=0;y<a.length;y++){if(j(a[y]))continue;var p=S(a[y]);const N=p[0];if(p=p[1],typeof p!="string")continue;p=p.trim();const O=h[N]||[];h[N]=O,O.push(p)}A(h,function(y){return y.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Gs(a,h,p){return p&&p.internalChannelParams&&p.internalChannelParams[a]||h}function Eh(a){this.Aa=0,this.i=[],this.j=new js,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Gs("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Gs("baseRetryDelayMs",5e3,a),this.cb=Gs("retryDelaySeedMs",1e4,a),this.Wa=Gs("forwardChannelMaxRetries",2,a),this.wa=Gs("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new rh(a&&a.concurrentRequestLimit),this.Da=new dy,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Eh.prototype,n.la=8,n.G=1,n.connect=function(a,h,p,y){vt(0),this.W=a,this.H=h||{},p&&y!==void 0&&(this.H.OSID=p,this.H.OAID=y),this.F=this.X,this.I=Nh(this,null,this.W),fo(this)};function tc(a){if(Th(a),a.G==3){var h=a.U++,p=an(a.I);if(Ne(p,"SID",a.K),Ne(p,"RID",h),Ne(p,"TYPE","terminate"),Ks(a,p),h=new xn(a,a.j,h),h.L=2,h.v=ao(an(p)),p=!1,c.navigator&&c.navigator.sendBeacon)try{p=c.navigator.sendBeacon(h.v.toString(),"")}catch{}!p&&c.Image&&(new Image().src=h.v,p=!0),p||(h.g=kh(h.j,null),h.g.ea(h.v)),h.F=Date.now(),so(h)}Ch(a)}function ho(a){a.g&&(rc(a),a.g.cancel(),a.g=null)}function Th(a){ho(a),a.u&&(c.clearTimeout(a.u),a.u=null),mo(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&c.clearTimeout(a.s),a.s=null)}function fo(a){if(!sh(a.h)&&!a.s){a.s=!0;var h=a.Ga;Z||H(),se||(Z(),se=!0),oe.add(h,a),a.B=0}}function _y(a,h){return ih(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=h.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=Ls(g(a.Ga,a,h),Ph(a,a.B)),a.B++,!0)}n.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;const N=new xn(this,this.j,a);let O=this.o;if(this.S&&(O?(O=w(O),R(O,this.S)):O=this.S),this.m!==null||this.O||(N.H=O,O=null),this.P)e:{for(var h=0,p=0;p<this.i.length;p++){t:{var y=this.i[p];if("__data__"in y.map&&(y=y.map.__data__,typeof y=="string")){y=y.length;break t}y=void 0}if(y===void 0)break;if(h+=y,4096<h){h=p;break e}if(h===4096||p===this.i.length-1){h=p+1;break e}}h=1e3}else h=1e3;h=xh(this,N,h),p=an(this.I),Ne(p,"RID",a),Ne(p,"CVER",22),this.D&&Ne(p,"X-HTTP-Session-Id",this.D),Ks(this,p),O&&(this.O?h="headers="+encodeURIComponent(String(gh(O)))+"&"+h:this.m&&ec(p,this.m,O)),Za(this.h,N),this.Ua&&Ne(p,"TYPE","init"),this.P?(Ne(p,"$req",h),Ne(p,"SID","null"),N.T=!0,Qa(N,p,null)):Qa(N,p,h),this.G=2}}else this.G==3&&(a?bh(this,a):this.i.length==0||sh(this.h)||bh(this))};function bh(a,h){var p;h?p=h.l:p=a.U++;const y=an(a.I);Ne(y,"SID",a.K),Ne(y,"RID",p),Ne(y,"AID",a.T),Ks(a,y),a.m&&a.o&&ec(y,a.m,a.o),p=new xn(a,a.j,p,a.B+1),a.m===null&&(p.H=a.o),h&&(a.i=h.D.concat(a.i)),h=xh(a,p,1e3),p.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),Za(a.h,p),Qa(p,y,h)}function Ks(a,h){a.H&&G(a.H,function(p,y){Ne(h,y,p)}),a.l&&ch({},function(p,y){Ne(h,y,p)})}function xh(a,h,p){p=Math.min(a.i.length,p);var y=a.l?g(a.l.Na,a.l,a):null;e:{var N=a.i;let O=-1;for(;;){const K=["count="+p];O==-1?0<p?(O=N[0].g,K.push("ofs="+O)):O=0:K.push("ofs="+O);let xe=!0;for(let ot=0;ot<p;ot++){let ve=N[ot].g;const ut=N[ot].map;if(ve-=O,0>ve)O=Math.max(0,N[ot].g-100),xe=!1;else try{fy(ut,K,"req"+ve+"_")}catch{y&&y(ut)}}if(xe){y=K.join("&");break e}}}return a=a.i.splice(0,p),h.D=a,y}function Ah(a){if(!a.g&&!a.u){a.Y=1;var h=a.Fa;Z||H(),se||(Z(),se=!0),oe.add(h,a),a.v=0}}function nc(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=Ls(g(a.Fa,a),Ph(a,a.v)),a.v++,!0)}n.Fa=function(){if(this.u=null,Rh(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=Ls(g(this.ab,this),a)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,vt(10),ho(this),Rh(this))};function rc(a){a.A!=null&&(c.clearTimeout(a.A),a.A=null)}function Rh(a){a.g=new xn(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var h=an(a.qa);Ne(h,"RID","rpc"),Ne(h,"SID",a.K),Ne(h,"AID",a.T),Ne(h,"CI",a.F?"0":"1"),!a.F&&a.ja&&Ne(h,"TO",a.ja),Ne(h,"TYPE","xmlhttp"),Ks(a,h),a.m&&a.o&&ec(h,a.m,a.o),a.L&&(a.g.I=a.L);var p=a.g;a=a.ia,p.L=1,p.v=ao(an(h)),p.m=null,p.P=!0,eh(p,a)}n.Za=function(){this.C!=null&&(this.C=null,ho(this),nc(this),vt(19))};function mo(a){a.C!=null&&(c.clearTimeout(a.C),a.C=null)}function Sh(a,h){var p=null;if(a.g==h){mo(a),rc(a),a.g=null;var y=2}else if(Xa(a.h,h))p=h.D,oh(a.h,h),y=1;else return;if(a.G!=0){if(h.o)if(y==1){p=h.m?h.m.length:0,h=Date.now()-h.F;var N=a.B;y=to(),te(y,new Ju(y,p)),fo(a)}else Ah(a);else if(N=h.s,N==3||N==0&&0<h.X||!(y==1&&_y(a,h)||y==2&&nc(a)))switch(p&&0<p.length&&(h=a.h,h.i=h.i.concat(p)),N){case 1:cr(a,5);break;case 4:cr(a,10);break;case 3:cr(a,6);break;default:cr(a,2)}}}function Ph(a,h){let p=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(p*=2),p*h}function cr(a,h){if(a.j.info("Error code "+h),h==2){var p=g(a.fb,a),y=a.Xa;const N=!y;y=new ar(y||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||io(y,"https"),ao(y),N?uy(y.toString(),p):hy(y.toString(),p)}else vt(2);a.G=0,a.l&&a.l.sa(h),Ch(a),Th(a)}n.fb=function(a){a?(this.j.info("Successfully pinged google.com"),vt(2)):(this.j.info("Failed to ping google.com"),vt(1))};function Ch(a){if(a.G=0,a.ka=[],a.l){const h=ah(a.h);(h.length!=0||a.i.length!=0)&&(T(a.ka,h),T(a.ka,a.i),a.h.i.length=0,x(a.i),a.i.length=0),a.l.ra()}}function Nh(a,h,p){var y=p instanceof ar?an(p):new ar(p);if(y.g!="")h&&(y.g=h+"."+y.g),oo(y,y.s);else{var N=c.location;y=N.protocol,h=h?h+"."+N.hostname:N.hostname,N=+N.port;var O=new ar(null);y&&io(O,y),h&&(O.g=h),N&&oo(O,N),p&&(O.l=p),y=O}return p=a.D,h=a.ya,p&&h&&Ne(y,p,h),Ne(y,"VER",a.la),Ks(a,y),y}function kh(a,h,p){if(h&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return h=a.Ca&&!a.pa?new Le(new co({eb:p})):new Le(a.pa),h.Ha(a.J),h}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Dh(){}n=Dh.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function po(){}po.prototype.g=function(a,h){return new Dt(a,h)};function Dt(a,h){Se.call(this),this.g=new Eh(h),this.l=a,this.h=h&&h.messageUrlParams||null,a=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(a?a["X-WebChannel-Content-Type"]=h.messageContentType:a={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.va&&(a?a["X-WebChannel-Client-Profile"]=h.va:a={"X-WebChannel-Client-Profile":h.va}),this.g.S=a,(a=h&&h.Sb)&&!j(a)&&(this.g.m=a),this.v=h&&h.supportsCrossDomainXhr||!1,this.u=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!j(h)&&(this.g.D=h,a=this.h,a!==null&&h in a&&(a=this.h,h in a&&delete a[h])),this.j=new qr(this)}v(Dt,Se),Dt.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Dt.prototype.close=function(){tc(this.g)},Dt.prototype.o=function(a){var h=this.g;if(typeof a=="string"){var p={};p.__data__=a,a=p}else this.u&&(p={},p.__data__=lt(a),a=p);h.i.push(new ey(h.Ya++,a)),h.G==3&&fo(h)},Dt.prototype.N=function(){this.g.l=null,delete this.j,tc(this.g),delete this.g,Dt.aa.N.call(this)};function Vh(a){Ga.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var h=a.__sm__;if(h){e:{for(const p in h){a=p;break e}a=void 0}(this.i=a)&&(a=this.i,h=h!==null&&a in h?h[a]:void 0),this.data=h}else this.data=a}v(Vh,Ga);function Oh(){Ka.call(this),this.status=1}v(Oh,Ka);function qr(a){this.g=a}v(qr,Dh),qr.prototype.ua=function(){te(this.g,"a")},qr.prototype.ta=function(a){te(this.g,new Vh(a))},qr.prototype.sa=function(a){te(this.g,new Oh)},qr.prototype.ra=function(){te(this.g,"b")},po.prototype.createWebChannel=po.prototype.g,Dt.prototype.send=Dt.prototype.o,Dt.prototype.open=Dt.prototype.m,Dt.prototype.close=Dt.prototype.close,dp=function(){return new po},hp=function(){return to()},up=ir,zc={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},no.NO_ERROR=0,no.TIMEOUT=8,no.HTTP_ERROR=6,ko=no,Yu.COMPLETE="complete",lp=Yu,Ku.EventType=Os,Os.OPEN="a",Os.CLOSE="b",Os.ERROR="c",Os.MESSAGE="d",Se.prototype.listen=Se.prototype.K,ri=Ku,Le.prototype.listenOnce=Le.prototype.L,Le.prototype.getLastError=Le.prototype.Ka,Le.prototype.getLastErrorCode=Le.prototype.Ba,Le.prototype.getStatus=Le.prototype.Z,Le.prototype.getResponseJson=Le.prototype.Oa,Le.prototype.getResponseText=Le.prototype.oa,Le.prototype.send=Le.prototype.ea,Le.prototype.setWithCredentials=Le.prototype.Ha,cp=Le}).apply(typeof yo<"u"?yo:typeof self<"u"?self:typeof window<"u"?window:{});const Id="@firebase/firestore";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mt{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}mt.UNAUTHENTICATED=new mt(null),mt.GOOGLE_CREDENTIALS=new mt("google-credentials-uid"),mt.FIRST_PARTY=new mt("first-party-uid"),mt.MOCK_USER=new mt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let xs="10.14.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xr=new El("@firebase/firestore");function Yr(){return xr.logLevel}function B(n,...e){if(xr.logLevel<=me.DEBUG){const t=e.map(Vl);xr.debug(`Firestore (${xs}): ${n}`,...t)}}function $e(n,...e){if(xr.logLevel<=me.ERROR){const t=e.map(Vl);xr.error(`Firestore (${xs}): ${n}`,...t)}}function Ti(n,...e){if(xr.logLevel<=me.WARN){const t=e.map(Vl);xr.warn(`Firestore (${xs}): ${n}`,...t)}}function Vl(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(t){return JSON.stringify(t)})(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Y(n="Unexpected state"){const e=`FIRESTORE (${xs}) INTERNAL ASSERTION FAILED: `+n;throw $e(e),new Error(e)}function ee(n,e){n||Y()}function Q(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const M={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class z extends sn{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qt{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dT{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class fT{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(mt.UNAUTHENTICATED)))}shutdown(){}}class mT{constructor(e){this.t=e,this.currentUser=mt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){ee(this.o===void 0);let r=this.i;const s=l=>this.i!==r?(r=this.i,t(l)):Promise.resolve();let i=new qt;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new qt,e.enqueueRetryable((()=>s(this.currentUser)))};const o=()=>{const l=i;e.enqueueRetryable((async()=>{await l.promise,await s(this.currentUser)}))},c=l=>{B("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit((l=>c(l))),setTimeout((()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?c(l):(B("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new qt)}}),0),o()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(B("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ee(typeof r.accessToken=="string"),new dT(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return ee(e===null||typeof e=="string"),new mt(e)}}class pT{constructor(e,t,r){this.l=e,this.h=t,this.P=r,this.type="FirstParty",this.user=mt.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);const e=this.T();return e&&this.I.set("Authorization",e),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}}class gT{constructor(e,t,r){this.l=e,this.h=t,this.P=r}getToken(){return Promise.resolve(new pT(this.l,this.h,this.P))}start(e,t){e.enqueueRetryable((()=>t(mt.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class _T{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class yT{constructor(e){this.A=e,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(e,t){ee(this.o===void 0);const r=i=>{i.error!=null&&B("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.R;return this.R=i.token,B("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>r(i)))};const s=i=>{B("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.A.onInit((i=>s(i))),setTimeout((()=>{if(!this.appCheck){const i=this.A.getImmediate({optional:!0});i?s(i):B("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(ee(typeof t.token=="string"),this.R=t.token,new _T(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vT(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fp{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=Math.floor(256/e.length)*e.length;let r="";for(;r.length<20;){const s=vT(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<t&&(r+=e.charAt(s[i]%e.length))}return r}}function ue(n,e){return n<e?-1:n>e?1:0}function as(n,e,t){return n.length===e.length&&n.every(((r,s)=>t(r,e[s])))}function mp(n){return n+"\0"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class De{constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new z(M.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new z(M.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<-62135596800)throw new z(M.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new z(M.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return De.fromMillis(Date.now())}static fromDate(e){return De.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor(1e6*(e-1e3*t));return new De(t,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?ue(this.nanoseconds,e.nanoseconds):ue(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ne{constructor(e){this.timestamp=e}static fromTimestamp(e){return new ne(e)}static min(){return new ne(new De(0,0))}static max(){return new ne(new De(253402300799,999999999))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bi{constructor(e,t,r){t===void 0?t=0:t>e.length&&Y(),r===void 0?r=e.length-t:r>e.length-t&&Y(),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return bi.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof bi?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let s=0;s<r;s++){const i=e.get(s),o=t.get(s);if(i<o)return-1;if(i>o)return 1}return e.length<t.length?-1:e.length>t.length?1:0}}class we extends bi{construct(e,t,r){return new we(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new z(M.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((s=>s.length>0)))}return new we(t)}static emptyPath(){return new we([])}}const wT=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Oe extends bi{construct(e,t,r){return new Oe(e,t,r)}static isValidIdentifier(e){return wT.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Oe.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new Oe(["__name__"])}static fromServerFormat(e){const t=[];let r="",s=0;const i=()=>{if(r.length===0)throw new z(M.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let o=!1;for(;s<e.length;){const c=e[s];if(c==="\\"){if(s+1===e.length)throw new z(M.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[s+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new z(M.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,s+=2}else c==="`"?(o=!o,s++):c!=="."||o?(r+=c,s++):(i(),s++)}if(i(),o)throw new z(M.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Oe(t)}static emptyPath(){return new Oe([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class W{constructor(e){this.path=e}static fromPath(e){return new W(we.fromString(e))}static fromName(e){return new W(we.fromString(e).popFirst(5))}static empty(){return new W(we.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&we.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return we.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new W(new we(e.slice()))}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zo{constructor(e,t,r,s){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=s}}function Gc(n){return n.fields.find((e=>e.kind===2))}function dr(n){return n.fields.filter((e=>e.kind!==2))}Zo.UNKNOWN_ID=-1;class Do{constructor(e,t){this.fieldPath=e,this.kind=t}}class xi{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new xi(0,Lt.min())}}function pp(n,e){const t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,s=ne.fromTimestamp(r===1e9?new De(t+1,0):new De(t,r));return new Lt(s,W.empty(),e)}function gp(n){return new Lt(n.readTime,n.key,-1)}class Lt{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new Lt(ne.min(),W.empty(),-1)}static max(){return new Lt(ne.max(),W.empty(),-1)}}function Ol(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=W.comparator(n.documentKey,e.documentKey),t!==0?t:ue(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _p="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class yp{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Yn(n){if(n.code!==M.FAILED_PRECONDITION||n.message!==_p)throw n;B("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class k{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&Y(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new k(((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(r,s)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof k?t:k.resolve(t)}catch(t){return k.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):k.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):k.reject(t)}static resolve(e){return new k(((t,r)=>{t(e)}))}static reject(e){return new k(((t,r)=>{r(e)}))}static waitFor(e){return new k(((t,r)=>{let s=0,i=0,o=!1;e.forEach((c=>{++s,c.next((()=>{++i,o&&i===s&&t()}),(l=>r(l)))})),o=!0,i===s&&t()}))}static or(e){let t=k.resolve(!1);for(const r of e)t=t.next((s=>s?k.resolve(s):r()));return t}static forEach(e,t){const r=[];return e.forEach(((s,i)=>{r.push(t.call(this,s,i))})),this.waitFor(r)}static mapArray(e,t){return new k(((r,s)=>{const i=e.length,o=new Array(i);let c=0;for(let l=0;l<i;l++){const u=l;t(e[u]).next((d=>{o[u]=d,++c,c===i&&r(o)}),(d=>s(d)))}}))}static doWhile(e,t){return new k(((r,s)=>{const i=()=>{e()===!0?t().next((()=>{i()}),s):r()};i()}))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ea{constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.V=new qt,this.transaction.oncomplete=()=>{this.V.resolve()},this.transaction.onabort=()=>{t.error?this.V.reject(new li(e,t.error)):this.V.resolve()},this.transaction.onerror=r=>{const s=Ml(r.target.error);this.V.reject(new li(e,s))}}static open(e,t,r,s){try{return new Ea(t,e.transaction(s,r))}catch(i){throw new li(t,i)}}get m(){return this.V.promise}abort(e){e&&this.V.reject(e),this.aborted||(B("SimpleDb","Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}g(){const e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){const t=this.transaction.objectStore(e);return new ET(t)}}class qn{constructor(e,t,r){this.name=e,this.version=t,this.p=r,qn.S(Xe())===12.2&&$e("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}static delete(e){return B("SimpleDb","Removing database:",e),fr(window.indexedDB.deleteDatabase(e)).toPromise()}static D(){if(!wm())return!1;if(qn.v())return!0;const e=Xe(),t=qn.S(e),r=0<t&&t<10,s=vp(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||r||i)}static v(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)===null||e===void 0?void 0:e.C)==="YES"}static F(e,t){return e.store(t)}static S(e){const t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),r=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(r)}async M(e){return this.db||(B("SimpleDb","Opening database:",this.name),this.db=await new Promise(((t,r)=>{const s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{const o=i.target.result;t(o)},s.onblocked=()=>{r(new li(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{const o=i.target.error;o.name==="VersionError"?r(new z(M.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?r(new z(M.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):r(new li(e,o))},s.onupgradeneeded=i=>{B("SimpleDb",'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);const o=i.target.result;this.p.O(o,s.transaction,i.oldVersion,this.version).next((()=>{B("SimpleDb","Database upgrade to version "+this.version+" complete")}))}}))),this.N&&(this.db.onversionchange=t=>this.N(t)),this.db}L(e){this.N=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,r,s){const i=t==="readonly";let o=0;for(;;){++o;try{this.db=await this.M(e);const c=Ea.open(this.db,e,i?"readonly":"readwrite",r),l=s(c).next((u=>(c.g(),u))).catch((u=>(c.abort(u),k.reject(u)))).toPromise();return l.catch((()=>{})),await c.m,l}catch(c){const l=c,u=l.name!=="FirebaseError"&&o<3;if(B("SimpleDb","Transaction failed with error:",l.message,"Retrying:",u),this.close(),!u)return Promise.reject(l)}}}close(){this.db&&this.db.close(),this.db=void 0}}function vp(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}class IT{constructor(e){this.B=e,this.k=!1,this.q=null}get isDone(){return this.k}get K(){return this.q}set cursor(e){this.B=e}done(){this.k=!0}$(e){this.q=e}delete(){return fr(this.B.delete())}}class li extends z{constructor(e,t){super(M.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}}function Xn(n){return n.name==="IndexedDbTransactionError"}class ET{constructor(e){this.store=e}put(e,t){let r;return t!==void 0?(B("SimpleDb","PUT",this.store.name,e,t),r=this.store.put(t,e)):(B("SimpleDb","PUT",this.store.name,"<auto-key>",e),r=this.store.put(e)),fr(r)}add(e){return B("SimpleDb","ADD",this.store.name,e,e),fr(this.store.add(e))}get(e){return fr(this.store.get(e)).next((t=>(t===void 0&&(t=null),B("SimpleDb","GET",this.store.name,e,t),t)))}delete(e){return B("SimpleDb","DELETE",this.store.name,e),fr(this.store.delete(e))}count(){return B("SimpleDb","COUNT",this.store.name),fr(this.store.count())}U(e,t){const r=this.options(e,t),s=r.index?this.store.index(r.index):this.store;if(typeof s.getAll=="function"){const i=s.getAll(r.range);return new k(((o,c)=>{i.onerror=l=>{c(l.target.error)},i.onsuccess=l=>{o(l.target.result)}}))}{const i=this.cursor(r),o=[];return this.W(i,((c,l)=>{o.push(l)})).next((()=>o))}}G(e,t){const r=this.store.getAll(e,t===null?void 0:t);return new k(((s,i)=>{r.onerror=o=>{i(o.target.error)},r.onsuccess=o=>{s(o.target.result)}}))}j(e,t){B("SimpleDb","DELETE ALL",this.store.name);const r=this.options(e,t);r.H=!1;const s=this.cursor(r);return this.W(s,((i,o,c)=>c.delete()))}J(e,t){let r;t?r=e:(r={},t=e);const s=this.cursor(r);return this.W(s,t)}Y(e){const t=this.cursor({});return new k(((r,s)=>{t.onerror=i=>{const o=Ml(i.target.error);s(o)},t.onsuccess=i=>{const o=i.target.result;o?e(o.primaryKey,o.value).next((c=>{c?o.continue():r()})):r()}}))}W(e,t){const r=[];return new k(((s,i)=>{e.onerror=o=>{i(o.target.error)},e.onsuccess=o=>{const c=o.target.result;if(!c)return void s();const l=new IT(c),u=t(c.primaryKey,c.value,l);if(u instanceof k){const d=u.catch((m=>(l.done(),k.reject(m))));r.push(d)}l.isDone?s():l.K===null?c.continue():c.continue(l.K)}})).next((()=>k.waitFor(r)))}options(e,t){let r;return e!==void 0&&(typeof e=="string"?r=e:t=e),{index:r,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){const r=this.store.index(e.index);return e.H?r.openKeyCursor(e.range,t):r.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}}function fr(n){return new k(((e,t)=>{n.onsuccess=r=>{const s=r.target.result;e(s)},n.onerror=r=>{const s=Ml(r.target.error);t(s)}}))}let Ed=!1;function Ml(n){const e=qn.S(Xe());if(e>=12.2&&e<13){const t="An internal error was encountered in the Indexed Database server";if(n.message.indexOf(t)>=0){const r=new z("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return Ed||(Ed=!0,setTimeout((()=>{throw r}),0)),r}}return n}class TT{constructor(e,t){this.asyncQueue=e,this.Z=t,this.task=null}start(){this.X(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}X(e){B("IndexBackfiller",`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,(async()=>{this.task=null;try{B("IndexBackfiller",`Documents written: ${await this.Z.ee()}`)}catch(t){Xn(t)?B("IndexBackfiller","Ignoring IndexedDB error during index backfill: ",t):await Yn(t)}await this.X(6e4)}))}}class bT{constructor(e,t){this.localStore=e,this.persistence=t}async ee(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",(t=>this.te(t,e)))}te(e,t){const r=new Set;let s=t,i=!0;return k.doWhile((()=>i===!0&&s>0),(()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next((o=>{if(o!==null&&!r.has(o))return B("IndexBackfiller",`Processing collection: ${o}`),this.ne(e,o,s).next((c=>{s-=c,r.add(o)}));i=!1})))).next((()=>t-s))}ne(e,t,r){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next((s=>this.localStore.localDocuments.getNextDocuments(e,t,s,r).next((i=>{const o=i.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next((()=>this.re(s,i))).next((c=>(B("IndexBackfiller",`Updating offset: ${c}`),this.localStore.indexManager.updateCollectionGroup(e,t,c)))).next((()=>o.size))}))))}re(e,t){let r=e;return t.changes.forEach(((s,i)=>{const o=gp(i);Ol(o,r)>0&&(r=o)})),new Lt(r.readTime,r.documentKey,Math.max(t.batchId,e.largestBatchId))}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rt{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ie(r),this.se=r=>t.writeSequenceNumber(r))}ie(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.se&&this.se(e),e}}Rt.oe=-1;function Ta(n){return n==null}function Ai(n){return n===0&&1/n==-1/0}function wp(n){return typeof n=="number"&&Number.isInteger(n)&&!Ai(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Et(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Td(e)),e=xT(n.get(t),e);return Td(e)}function xT(n,e){let t=e;const r=n.length;for(let s=0;s<r;s++){const i=n.charAt(s);switch(i){case"\0":t+="";break;case"":t+="";break;default:t+=i}}return t}function Td(n){return n+""}function Yt(n){const e=n.length;if(ee(e>=2),e===2)return ee(n.charAt(0)===""&&n.charAt(1)===""),we.emptyPath();const t=e-2,r=[];let s="";for(let i=0;i<e;){const o=n.indexOf("",i);switch((o<0||o>t)&&Y(),n.charAt(o+1)){case"":const c=n.substring(i,o);let l;s.length===0?l=c:(s+=c,l=s,s=""),r.push(l);break;case"":s+=n.substring(i,o),s+="\0";break;case"":s+=n.substring(i,o+1);break;default:Y()}i=o+2}return new we(r)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bd=["userId","batchId"];/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vo(n,e){return[n,Et(e)]}function Ip(n,e,t){return[n,Et(e),t]}const AT={},RT=["prefixPath","collectionGroup","readTime","documentId"],ST=["prefixPath","collectionGroup","documentId"],PT=["collectionGroup","readTime","prefixPath","documentId"],CT=["canonicalId","targetId"],NT=["targetId","path"],kT=["path","targetId"],DT=["collectionId","parent"],VT=["indexId","uid"],OT=["uid","sequenceNumber"],MT=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],LT=["indexId","uid","orderedDocumentKey"],jT=["userId","collectionPath","documentId"],FT=["userId","collectionPath","largestBatchId"],UT=["userId","collectionGroup","largestBatchId"],Ep=["mutationQueues","mutations","documentMutations","remoteDocuments","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries"],BT=[...Ep,"documentOverlays"],Tp=["mutationQueues","mutations","documentMutations","remoteDocumentsV14","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries","documentOverlays"],bp=Tp,Ll=[...bp,"indexConfiguration","indexState","indexEntries"],$T=Ll,qT=[...Ll,"globals"];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kc extends yp{constructor(e,t){super(),this._e=e,this.currentSequenceNumber=t}}function et(n,e){const t=Q(n);return qn.F(t._e,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xd(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Or(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function zT(n,e){const t=[];for(const r in n)Object.prototype.hasOwnProperty.call(n,r)&&t.push(e(n[r],r,n));return t}function xp(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ce{constructor(e,t){this.comparator=e,this.root=t||at.EMPTY}insert(e,t){return new Ce(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,at.BLACK,null,null))}remove(e){return new Ce(this.comparator,this.root.remove(e,this.comparator).copy(null,null,at.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return t+r.left.size;s<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){const e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new vo(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new vo(this.root,e,this.comparator,!1)}getReverseIterator(){return new vo(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new vo(this.root,e,this.comparator,!0)}}class vo{constructor(e,t,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?r(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class at{constructor(e,t,r,s,i){this.key=e,this.value=t,this.color=r??at.RED,this.left=s??at.EMPTY,this.right=i??at.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,s,i){return new at(e??this.key,t??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,r),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return at.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return at.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,at.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,at.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw Y();const e=this.left.check();if(e!==this.right.check())throw Y();return e+(this.isRed()?0:1)}}at.EMPTY=null,at.RED=!0,at.BLACK=!1;at.EMPTY=new class{constructor(){this.size=0}get key(){throw Y()}get value(){throw Y()}get color(){throw Y()}get left(){throw Y()}get right(){throw Y()}copy(e,t,r,s,i){return this}insert(e,t,r){return new at(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Te{constructor(e){this.comparator=e,this.data=new Ce(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Ad(this.data.getIterator())}getIteratorFrom(e){return new Ad(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof Te)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new Te(this.comparator);return t.data=e,t}}class Ad{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}function Gr(n){return n.hasNext()?n.getNext():void 0}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class St{constructor(e){this.fields=e,e.sort(Oe.comparator)}static empty(){return new St([])}unionWith(e){let t=new Te(Oe.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new St(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return as(this.fields,e.fields,((t,r)=>t.isEqual(r)))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ap extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ge{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Ap("Invalid base64 string: "+i):i}})(e);return new Ge(t)}static fromUint8Array(e){const t=(function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i})(e);return new Ge(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ue(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Ge.EMPTY_BYTE_STRING=new Ge("");const GT=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function gn(n){if(ee(!!n),typeof n=="string"){let e=0;const t=GT.exec(n);if(ee(!!t),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:ke(n.seconds),nanos:ke(n.nanos)}}function ke(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Kn(n){return typeof n=="string"?Ge.fromBase64String(n):Ge.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jl(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="server_timestamp"}function Fl(n){const e=n.mapValue.fields.__previous_value__;return jl(e)?Fl(e):e}function Ri(n){const e=gn(n.mapValue.fields.__local_write_time__.timestampValue);return new De(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class KT{constructor(e,t,r,s,i,o,c,l,u){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=u}}class Ar{constructor(e,t){this.projectId=e,this.database=t||"(default)"}static empty(){return new Ar("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof Ar&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fn={mapValue:{fields:{__type__:{stringValue:"__max__"}}}},Oo={nullValue:"NULL_VALUE"};function Rr(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?jl(n)?4:Rp(n)?9007199254740991:ba(n)?10:11:Y()}function rn(n,e){if(n===e)return!0;const t=Rr(n);if(t!==Rr(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Ri(n).isEqual(Ri(e));case 3:return(function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=gn(s.timestampValue),c=gn(i.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(s,i){return Kn(s.bytesValue).isEqual(Kn(i.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(s,i){return ke(s.geoPointValue.latitude)===ke(i.geoPointValue.latitude)&&ke(s.geoPointValue.longitude)===ke(i.geoPointValue.longitude)})(n,e);case 2:return(function(s,i){if("integerValue"in s&&"integerValue"in i)return ke(s.integerValue)===ke(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=ke(s.doubleValue),c=ke(i.doubleValue);return o===c?Ai(o)===Ai(c):isNaN(o)&&isNaN(c)}return!1})(n,e);case 9:return as(n.arrayValue.values||[],e.arrayValue.values||[],rn);case 10:case 11:return(function(s,i){const o=s.mapValue.fields||{},c=i.mapValue.fields||{};if(xd(o)!==xd(c))return!1;for(const l in o)if(o.hasOwnProperty(l)&&(c[l]===void 0||!rn(o[l],c[l])))return!1;return!0})(n,e);default:return Y()}}function Si(n,e){return(n.values||[]).find((t=>rn(t,e)))!==void 0}function Wn(n,e){if(n===e)return 0;const t=Rr(n),r=Rr(e);if(t!==r)return ue(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return ue(n.booleanValue,e.booleanValue);case 2:return(function(i,o){const c=ke(i.integerValue||i.doubleValue),l=ke(o.integerValue||o.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1})(n,e);case 3:return Rd(n.timestampValue,e.timestampValue);case 4:return Rd(Ri(n),Ri(e));case 5:return ue(n.stringValue,e.stringValue);case 6:return(function(i,o){const c=Kn(i),l=Kn(o);return c.compareTo(l)})(n.bytesValue,e.bytesValue);case 7:return(function(i,o){const c=i.split("/"),l=o.split("/");for(let u=0;u<c.length&&u<l.length;u++){const d=ue(c[u],l[u]);if(d!==0)return d}return ue(c.length,l.length)})(n.referenceValue,e.referenceValue);case 8:return(function(i,o){const c=ue(ke(i.latitude),ke(o.latitude));return c!==0?c:ue(ke(i.longitude),ke(o.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Sd(n.arrayValue,e.arrayValue);case 10:return(function(i,o){var c,l,u,d;const m=i.fields||{},g=o.fields||{},_=(c=m.value)===null||c===void 0?void 0:c.arrayValue,v=(l=g.value)===null||l===void 0?void 0:l.arrayValue,x=ue(((u=_==null?void 0:_.values)===null||u===void 0?void 0:u.length)||0,((d=v==null?void 0:v.values)===null||d===void 0?void 0:d.length)||0);return x!==0?x:Sd(_,v)})(n.mapValue,e.mapValue);case 11:return(function(i,o){if(i===Fn.mapValue&&o===Fn.mapValue)return 0;if(i===Fn.mapValue)return 1;if(o===Fn.mapValue)return-1;const c=i.fields||{},l=Object.keys(c),u=o.fields||{},d=Object.keys(u);l.sort(),d.sort();for(let m=0;m<l.length&&m<d.length;++m){const g=ue(l[m],d[m]);if(g!==0)return g;const _=Wn(c[l[m]],u[d[m]]);if(_!==0)return _}return ue(l.length,d.length)})(n.mapValue,e.mapValue);default:throw Y()}}function Rd(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return ue(n,e);const t=gn(n),r=gn(e),s=ue(t.seconds,r.seconds);return s!==0?s:ue(t.nanos,r.nanos)}function Sd(n,e){const t=n.values||[],r=e.values||[];for(let s=0;s<t.length&&s<r.length;++s){const i=Wn(t[s],r[s]);if(i)return i}return ue(t.length,r.length)}function cs(n){return Wc(n)}function Wc(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const r=gn(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Kn(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return W.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",s=!0;for(const i of t.values||[])s?s=!1:r+=",",r+=Wc(i);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){const r=Object.keys(t.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${Wc(t.fields[o])}`;return s+"}"})(n.mapValue):Y()}function Pi(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Hc(n){return!!n&&"integerValue"in n}function Ci(n){return!!n&&"arrayValue"in n}function Pd(n){return!!n&&"nullValue"in n}function Cd(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Mo(n){return!!n&&"mapValue"in n}function ba(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="__vector__"}function ui(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return Or(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=ui(r))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=ui(n.arrayValue.values[t]);return e}return Object.assign({},n)}function Rp(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}const Sp={mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{}}}}};function WT(n){return"nullValue"in n?Oo:"booleanValue"in n?{booleanValue:!1}:"integerValue"in n||"doubleValue"in n?{doubleValue:NaN}:"timestampValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in n?{stringValue:""}:"bytesValue"in n?{bytesValue:""}:"referenceValue"in n?Pi(Ar.empty(),W.empty()):"geoPointValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in n?{arrayValue:{}}:"mapValue"in n?ba(n)?Sp:{mapValue:{}}:Y()}function HT(n){return"nullValue"in n?{booleanValue:!1}:"booleanValue"in n?{doubleValue:NaN}:"integerValue"in n||"doubleValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in n?{stringValue:""}:"stringValue"in n?{bytesValue:""}:"bytesValue"in n?Pi(Ar.empty(),W.empty()):"referenceValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in n?{arrayValue:{}}:"arrayValue"in n?Sp:"mapValue"in n?ba(n)?{mapValue:{}}:Fn:Y()}function Nd(n,e){const t=Wn(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?-1:!n.inclusive&&e.inclusive?1:0}function kd(n,e){const t=Wn(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?1:!n.inclusive&&e.inclusive?-1:0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pt{constructor(e){this.value=e}static empty(){return new pt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Mo(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=ui(t)}setAll(e){let t=Oe.emptyPath(),r={},s=[];e.forEach(((o,c)=>{if(!t.isImmediateParentOf(c)){const l=this.getFieldsMap(t);this.applyChanges(l,r,s),r={},s=[],t=c.popLast()}o?r[c.lastSegment()]=ui(o):s.push(c.lastSegment())}));const i=this.getFieldsMap(t);this.applyChanges(i,r,s)}delete(e){const t=this.field(e.popLast());Mo(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return rn(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=t.mapValue.fields[e.get(r)];Mo(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,r){Or(t,((s,i)=>e[s]=i));for(const s of r)delete e[s]}clone(){return new pt(ui(this.value))}}function Pp(n){const e=[];return Or(n.fields,((t,r)=>{const s=new Oe([t]);if(Mo(r)){const i=Pp(r.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)})),new St(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class je{constructor(e,t,r,s,i,o,c){this.key=e,this.documentType=t,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=c}static newInvalidDocument(e){return new je(e,0,ne.min(),ne.min(),ne.min(),pt.empty(),0)}static newFoundDocument(e,t,r,s){return new je(e,1,t,ne.min(),r,s,0)}static newNoDocument(e,t){return new je(e,2,t,ne.min(),ne.min(),pt.empty(),0)}static newUnknownDocument(e,t){return new je(e,3,t,ne.min(),ne.min(),pt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ne.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=pt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=pt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ne.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof je&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new je(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ls{constructor(e,t){this.position=e,this.inclusive=t}}function Dd(n,e,t){let r=0;for(let s=0;s<n.position.length;s++){const i=e[s],o=n.position[s];if(i.field.isKeyField()?r=W.comparator(W.fromName(o.referenceValue),t.key):r=Wn(o,t.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function Vd(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!rn(n.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ni{constructor(e,t="asc"){this.field=e,this.dir=t}}function QT(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cp{}class pe extends Cp{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new JT(e,t,r):t==="array-contains"?new ZT(e,r):t==="in"?new Mp(e,r):t==="not-in"?new eb(e,r):t==="array-contains-any"?new tb(e,r):new pe(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new YT(e,r):new XT(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&this.matchesComparison(Wn(t,this.value)):t!==null&&Rr(this.value)===Rr(t)&&this.matchesComparison(Wn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Y()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Ie extends Cp{constructor(e,t){super(),this.filters=e,this.op=t,this.ae=null}static create(e,t){return new Ie(e,t)}matches(e){return us(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.ae}getFilters(){return Object.assign([],this.filters)}}function us(n){return n.op==="and"}function Qc(n){return n.op==="or"}function Ul(n){return Np(n)&&us(n)}function Np(n){for(const e of n.filters)if(e instanceof Ie)return!1;return!0}function Jc(n){if(n instanceof pe)return n.field.canonicalString()+n.op.toString()+cs(n.value);if(Ul(n))return n.filters.map((e=>Jc(e))).join(",");{const e=n.filters.map((t=>Jc(t))).join(",");return`${n.op}(${e})`}}function kp(n,e){return n instanceof pe?(function(r,s){return s instanceof pe&&r.op===s.op&&r.field.isEqual(s.field)&&rn(r.value,s.value)})(n,e):n instanceof Ie?(function(r,s){return s instanceof Ie&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce(((i,o,c)=>i&&kp(o,s.filters[c])),!0):!1})(n,e):void Y()}function Dp(n,e){const t=n.filters.concat(e);return Ie.create(t,n.op)}function Vp(n){return n instanceof pe?(function(t){return`${t.field.canonicalString()} ${t.op} ${cs(t.value)}`})(n):n instanceof Ie?(function(t){return t.op.toString()+" {"+t.getFilters().map(Vp).join(" ,")+"}"})(n):"Filter"}class JT extends pe{constructor(e,t,r){super(e,t,r),this.key=W.fromName(r.referenceValue)}matches(e){const t=W.comparator(e.key,this.key);return this.matchesComparison(t)}}class YT extends pe{constructor(e,t){super(e,"in",t),this.keys=Op("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class XT extends pe{constructor(e,t){super(e,"not-in",t),this.keys=Op("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function Op(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((r=>W.fromName(r.referenceValue)))}class ZT extends pe{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Ci(t)&&Si(t.arrayValue,this.value)}}class Mp extends pe{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Si(this.value.arrayValue,t)}}class eb extends pe{constructor(e,t){super(e,"not-in",t)}matches(e){if(Si(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&!Si(this.value.arrayValue,t)}}class tb extends pe{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Ci(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>Si(this.value.arrayValue,r)))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nb{constructor(e,t=null,r=[],s=[],i=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=c,this.ue=null}}function Yc(n,e=null,t=[],r=[],s=null,i=null,o=null){return new nb(n,e,t,r,s,i,o)}function Sr(n){const e=Q(n);if(e.ue===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>Jc(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(i){return i.field.canonicalString()+i.dir})(r))).join(","),Ta(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>cs(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>cs(r))).join(",")),e.ue=t}return e.ue}function Bi(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!QT(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!kp(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Vd(n.startAt,e.startAt)&&Vd(n.endAt,e.endAt)}function ea(n){return W.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}function ta(n,e){return n.filters.filter((t=>t instanceof pe&&t.field.isEqual(e)))}function Od(n,e,t){let r=Oo,s=!0;for(const i of ta(n,e)){let o=Oo,c=!0;switch(i.op){case"<":case"<=":o=WT(i.value);break;case"==":case"in":case">=":o=i.value;break;case">":o=i.value,c=!1;break;case"!=":case"not-in":o=Oo}Nd({value:r,inclusive:s},{value:o,inclusive:c})<0&&(r=o,s=c)}if(t!==null){for(let i=0;i<n.orderBy.length;++i)if(n.orderBy[i].field.isEqual(e)){const o=t.position[i];Nd({value:r,inclusive:s},{value:o,inclusive:t.inclusive})<0&&(r=o,s=t.inclusive);break}}return{value:r,inclusive:s}}function Md(n,e,t){let r=Fn,s=!0;for(const i of ta(n,e)){let o=Fn,c=!0;switch(i.op){case">=":case">":o=HT(i.value),c=!1;break;case"==":case"in":case"<=":o=i.value;break;case"<":o=i.value,c=!1;break;case"!=":case"not-in":o=Fn}kd({value:r,inclusive:s},{value:o,inclusive:c})>0&&(r=o,s=c)}if(t!==null){for(let i=0;i<n.orderBy.length;++i)if(n.orderBy[i].field.isEqual(e)){const o=t.position[i];kd({value:r,inclusive:s},{value:o,inclusive:t.inclusive})>0&&(r=o,s=t.inclusive);break}}return{value:r,inclusive:s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class As{constructor(e,t=null,r=[],s=[],i=null,o="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=c,this.endAt=l,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}}function Lp(n,e,t,r,s,i,o,c){return new As(n,e,t,r,s,i,o,c)}function $i(n){return new As(n)}function Ld(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function jp(n){return n.collectionGroup!==null}function hi(n){const e=Q(n);if(e.ce===null){e.ce=[];const t=new Set;for(const i of e.explicitOrderBy)e.ce.push(i),t.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new Te(Oe.comparator);return o.filters.forEach((l=>{l.getFlattenedFilters().forEach((u=>{u.isInequality()&&(c=c.add(u.field))}))})),c})(e).forEach((i=>{t.has(i.canonicalString())||i.isKeyField()||e.ce.push(new Ni(i,r))})),t.has(Oe.keyField().canonicalString())||e.ce.push(new Ni(Oe.keyField(),r))}return e.ce}function Mt(n){const e=Q(n);return e.le||(e.le=Fp(e,hi(n))),e.le}function rb(n){const e=Q(n);return e.he||(e.he=Fp(e,n.explicitOrderBy)),e.he}function Fp(n,e){if(n.limitType==="F")return Yc(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((s=>{const i=s.dir==="desc"?"asc":"desc";return new Ni(s.field,i)}));const t=n.endAt?new ls(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new ls(n.startAt.position,n.startAt.inclusive):null;return Yc(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Xc(n,e){const t=n.filters.concat([e]);return new As(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function na(n,e,t){return new As(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function xa(n,e){return Bi(Mt(n),Mt(e))&&n.limitType===e.limitType}function Up(n){return`${Sr(Mt(n))}|lt:${n.limitType}`}function Xr(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((s=>Vp(s))).join(", ")}]`),Ta(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((s=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(s))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((s=>cs(s))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((s=>cs(s))).join(",")),`Target(${r})`})(Mt(n))}; limitType=${n.limitType})`}function qi(n,e){return e.isFoundDocument()&&(function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):W.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)})(n,e)&&(function(r,s){for(const i of hi(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0})(n,e)&&(function(r,s){return!(r.startAt&&!(function(o,c,l){const u=Dd(o,c,l);return o.inclusive?u<=0:u<0})(r.startAt,hi(r),s)||r.endAt&&!(function(o,c,l){const u=Dd(o,c,l);return o.inclusive?u>=0:u>0})(r.endAt,hi(r),s))})(n,e)}function Bp(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function $p(n){return(e,t)=>{let r=!1;for(const s of hi(n)){const i=sb(s,e,t);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function sb(n,e,t){const r=n.field.isKeyField()?W.comparator(e.key,t.key):(function(i,o,c){const l=o.data.field(i),u=c.data.field(i);return l!==null&&u!==null?Wn(l,u):Y()})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return Y()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zn{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[t]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Or(this.inner,((t,r)=>{for(const[s,i]of r)e(s,i)}))}isEmpty(){return xp(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ib=new Ce(W.comparator);function Vt(){return ib}const qp=new Ce(W.comparator);function si(...n){let e=qp;for(const t of n)e=e.insert(t.key,t);return e}function zp(n){let e=qp;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function Xt(){return di()}function Gp(){return di()}function di(){return new Zn((n=>n.toString()),((n,e)=>n.isEqual(e)))}const ob=new Ce(W.comparator),ab=new Te(W.comparator);function fe(...n){let e=ab;for(const t of n)e=e.add(t);return e}const cb=new Te(ue);function Bl(){return cb}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $l(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Ai(e)?"-0":e}}function Kp(n){return{integerValue:""+n}}function Wp(n,e){return wp(e)?Kp(e):$l(n,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Aa{constructor(){this._=void 0}}function lb(n,e,t){return n instanceof hs?(function(s,i){const o={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&jl(i)&&(i=Fl(i)),i&&(o.fields.__previous_value__=i),{mapValue:o}})(t,e):n instanceof ds?Qp(n,e):n instanceof fs?Jp(n,e):(function(s,i){const o=Hp(s,i),c=jd(o)+jd(s.Pe);return Hc(o)&&Hc(s.Pe)?Kp(c):$l(s.serializer,c)})(n,e)}function ub(n,e,t){return n instanceof ds?Qp(n,e):n instanceof fs?Jp(n,e):t}function Hp(n,e){return n instanceof ms?(function(r){return Hc(r)||(function(i){return!!i&&"doubleValue"in i})(r)})(e)?e:{integerValue:0}:null}class hs extends Aa{}class ds extends Aa{constructor(e){super(),this.elements=e}}function Qp(n,e){const t=Yp(e);for(const r of n.elements)t.some((s=>rn(s,r)))||t.push(r);return{arrayValue:{values:t}}}class fs extends Aa{constructor(e){super(),this.elements=e}}function Jp(n,e){let t=Yp(e);for(const r of n.elements)t=t.filter((s=>!rn(s,r)));return{arrayValue:{values:t}}}class ms extends Aa{constructor(e,t){super(),this.serializer=e,this.Pe=t}}function jd(n){return ke(n.integerValue||n.doubleValue)}function Yp(n){return Ci(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ql{constructor(e,t){this.field=e,this.transform=t}}function hb(n,e){return n.field.isEqual(e.field)&&(function(r,s){return r instanceof ds&&s instanceof ds||r instanceof fs&&s instanceof fs?as(r.elements,s.elements,rn):r instanceof ms&&s instanceof ms?rn(r.Pe,s.Pe):r instanceof hs&&s instanceof hs})(n.transform,e.transform)}class db{constructor(e,t){this.version=e,this.transformResults=t}}class Ye{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new Ye}static exists(e){return new Ye(void 0,e)}static updateTime(e){return new Ye(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Lo(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Ra{}function Xp(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new zi(n.key,Ye.none()):new Rs(n.key,n.data,Ye.none());{const t=n.data,r=pt.empty();let s=new Te(Oe.comparator);for(let i of e.fields)if(!s.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new vn(n.key,r,new St(s.toArray()),Ye.none())}}function fb(n,e,t){n instanceof Rs?(function(s,i,o){const c=s.value.clone(),l=Ud(s.fieldTransforms,i,o.transformResults);c.setAll(l),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()})(n,e,t):n instanceof vn?(function(s,i,o){if(!Lo(s.precondition,i))return void i.convertToUnknownDocument(o.version);const c=Ud(s.fieldTransforms,i,o.transformResults),l=i.data;l.setAll(Zp(s)),l.setAll(c),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()})(n,e,t):(function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,t)}function fi(n,e,t,r){return n instanceof Rs?(function(i,o,c,l){if(!Lo(i.precondition,o))return c;const u=i.value.clone(),d=Bd(i.fieldTransforms,l,o);return u.setAll(d),o.convertToFoundDocument(o.version,u).setHasLocalMutations(),null})(n,e,t,r):n instanceof vn?(function(i,o,c,l){if(!Lo(i.precondition,o))return c;const u=Bd(i.fieldTransforms,l,o),d=o.data;return d.setAll(Zp(i)),d.setAll(u),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((m=>m.field)))})(n,e,t,r):(function(i,o,c){return Lo(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c})(n,e,t)}function mb(n,e){let t=null;for(const r of n.fieldTransforms){const s=e.data.field(r.field),i=Hp(r.transform,s||null);i!=null&&(t===null&&(t=pt.empty()),t.set(r.field,i))}return t||null}function Fd(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&as(r,s,((i,o)=>hb(i,o)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class Rs extends Ra{constructor(e,t,r,s=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class vn extends Ra{constructor(e,t,r,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function Zp(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const r=n.data.field(t);e.set(t,r)}})),e}function Ud(n,e,t){const r=new Map;ee(n.length===t.length);for(let s=0;s<t.length;s++){const i=n[s],o=i.transform,c=e.data.field(i.field);r.set(i.field,ub(o,c,t[s]))}return r}function Bd(n,e,t){const r=new Map;for(const s of n){const i=s.transform,o=t.data.field(s.field);r.set(s.field,lb(i,o,e))}return r}class zi extends Ra{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class eg extends Ra{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zl{constructor(e,t,r,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,t){const r=t.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&fb(i,e,r[s])}}applyToLocalView(e,t){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(t=fi(r,e,t,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(t=fi(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const r=Gp();return this.mutations.forEach((s=>{const i=e.get(s.key),o=i.overlayedDocument;let c=this.applyToLocalView(o,i.mutatedFields);c=t.has(s.key)?null:c;const l=Xp(o,c);l!==null&&r.set(s.key,l),o.isValidDocument()||o.convertToNoDocument(ne.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),fe())}isEqual(e){return this.batchId===e.batchId&&as(this.mutations,e.mutations,((t,r)=>Fd(t,r)))&&as(this.baseMutations,e.baseMutations,((t,r)=>Fd(t,r)))}}class Gl{constructor(e,t,r,s){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=s}static from(e,t,r){ee(e.mutations.length===r.length);let s=(function(){return ob})();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new Gl(e,t,r,s)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kl{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pb{constructor(e,t,r){this.alias=e,this.aggregateType=t,this.fieldPath=r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gb{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qe,_e;function _b(n){switch(n){default:return Y();case M.CANCELLED:case M.UNKNOWN:case M.DEADLINE_EXCEEDED:case M.RESOURCE_EXHAUSTED:case M.INTERNAL:case M.UNAVAILABLE:case M.UNAUTHENTICATED:return!1;case M.INVALID_ARGUMENT:case M.NOT_FOUND:case M.ALREADY_EXISTS:case M.PERMISSION_DENIED:case M.FAILED_PRECONDITION:case M.ABORTED:case M.OUT_OF_RANGE:case M.UNIMPLEMENTED:case M.DATA_LOSS:return!0}}function tg(n){if(n===void 0)return $e("GRPC error has no .code"),M.UNKNOWN;switch(n){case Qe.OK:return M.OK;case Qe.CANCELLED:return M.CANCELLED;case Qe.UNKNOWN:return M.UNKNOWN;case Qe.DEADLINE_EXCEEDED:return M.DEADLINE_EXCEEDED;case Qe.RESOURCE_EXHAUSTED:return M.RESOURCE_EXHAUSTED;case Qe.INTERNAL:return M.INTERNAL;case Qe.UNAVAILABLE:return M.UNAVAILABLE;case Qe.UNAUTHENTICATED:return M.UNAUTHENTICATED;case Qe.INVALID_ARGUMENT:return M.INVALID_ARGUMENT;case Qe.NOT_FOUND:return M.NOT_FOUND;case Qe.ALREADY_EXISTS:return M.ALREADY_EXISTS;case Qe.PERMISSION_DENIED:return M.PERMISSION_DENIED;case Qe.FAILED_PRECONDITION:return M.FAILED_PRECONDITION;case Qe.ABORTED:return M.ABORTED;case Qe.OUT_OF_RANGE:return M.OUT_OF_RANGE;case Qe.UNIMPLEMENTED:return M.UNIMPLEMENTED;case Qe.DATA_LOSS:return M.DATA_LOSS;default:return Y()}}(_e=Qe||(Qe={}))[_e.OK=0]="OK",_e[_e.CANCELLED=1]="CANCELLED",_e[_e.UNKNOWN=2]="UNKNOWN",_e[_e.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",_e[_e.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",_e[_e.NOT_FOUND=5]="NOT_FOUND",_e[_e.ALREADY_EXISTS=6]="ALREADY_EXISTS",_e[_e.PERMISSION_DENIED=7]="PERMISSION_DENIED",_e[_e.UNAUTHENTICATED=16]="UNAUTHENTICATED",_e[_e.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",_e[_e.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",_e[_e.ABORTED=10]="ABORTED",_e[_e.OUT_OF_RANGE=11]="OUT_OF_RANGE",_e[_e.UNIMPLEMENTED=12]="UNIMPLEMENTED",_e[_e.INTERNAL=13]="INTERNAL",_e[_e.UNAVAILABLE=14]="UNAVAILABLE",_e[_e.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yb(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vb=new _r([4294967295,4294967295],0);function $d(n){const e=yb().encode(n),t=new ap;return t.update(e),new Uint8Array(t.digest())}function qd(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new _r([t,r],0),new _r([s,i],0)]}class Wl{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new ii(`Invalid padding: ${t}`);if(r<0)throw new ii(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new ii(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new ii(`Invalid padding when bitmap length is 0: ${t}`);this.Ie=8*e.length-t,this.Te=_r.fromNumber(this.Ie)}Ee(e,t,r){let s=e.add(t.multiply(_r.fromNumber(r)));return s.compare(vb)===1&&(s=new _r([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Te).toNumber()}de(e){return(this.bitmap[Math.floor(e/8)]&1<<e%8)!=0}mightContain(e){if(this.Ie===0)return!1;const t=$d(e),[r,s]=qd(t);for(let i=0;i<this.hashCount;i++){const o=this.Ee(r,s,i);if(!this.de(o))return!1}return!0}static create(e,t,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new Wl(i,s,t);return r.forEach((c=>o.insert(c))),o}insert(e){if(this.Ie===0)return;const t=$d(e),[r,s]=qd(t);for(let i=0;i<this.hashCount;i++){const o=this.Ee(r,s,i);this.Ae(o)}}Ae(e){const t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}}class ii extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gi{constructor(e,t,r,s,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,r){const s=new Map;return s.set(e,Ki.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new Gi(ne.min(),s,new Ce(ue),Vt(),fe())}}class Ki{constructor(e,t,r,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new Ki(r,t,fe(),fe(),fe())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jo{constructor(e,t,r,s){this.Re=e,this.removedTargetIds=t,this.key=r,this.Ve=s}}class ng{constructor(e,t){this.targetId=e,this.me=t}}class rg{constructor(e,t,r=Ge.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=s}}class zd{constructor(){this.fe=0,this.ge=Kd(),this.pe=Ge.EMPTY_BYTE_STRING,this.ye=!1,this.we=!0}get current(){return this.ye}get resumeToken(){return this.pe}get Se(){return this.fe!==0}get be(){return this.we}De(e){e.approximateByteSize()>0&&(this.we=!0,this.pe=e)}ve(){let e=fe(),t=fe(),r=fe();return this.ge.forEach(((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:r=r.add(s);break;default:Y()}})),new Ki(this.pe,this.ye,e,t,r)}Ce(){this.we=!1,this.ge=Kd()}Fe(e,t){this.we=!0,this.ge=this.ge.insert(e,t)}Me(e){this.we=!0,this.ge=this.ge.remove(e)}xe(){this.fe+=1}Oe(){this.fe-=1,ee(this.fe>=0)}Ne(){this.we=!0,this.ye=!0}}class wb{constructor(e){this.Le=e,this.Be=new Map,this.ke=Vt(),this.qe=Gd(),this.Qe=new Ce(ue)}Ke(e){for(const t of e.Re)e.Ve&&e.Ve.isFoundDocument()?this.$e(t,e.Ve):this.Ue(t,e.key,e.Ve);for(const t of e.removedTargetIds)this.Ue(t,e.key,e.Ve)}We(e){this.forEachTarget(e,(t=>{const r=this.Ge(t);switch(e.state){case 0:this.ze(t)&&r.De(e.resumeToken);break;case 1:r.Oe(),r.Se||r.Ce(),r.De(e.resumeToken);break;case 2:r.Oe(),r.Se||this.removeTarget(t);break;case 3:this.ze(t)&&(r.Ne(),r.De(e.resumeToken));break;case 4:this.ze(t)&&(this.je(t),r.De(e.resumeToken));break;default:Y()}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Be.forEach(((r,s)=>{this.ze(s)&&t(s)}))}He(e){const t=e.targetId,r=e.me.count,s=this.Je(t);if(s){const i=s.target;if(ea(i))if(r===0){const o=new W(i.path);this.Ue(t,o,je.newNoDocument(o,ne.min()))}else ee(r===1);else{const o=this.Ye(t);if(o!==r){const c=this.Ze(e),l=c?this.Xe(c,e,o):1;if(l!==0){this.je(t);const u=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Qe=this.Qe.insert(t,u)}}}}}Ze(e){const t=e.me.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=t;let o,c;try{o=Kn(r).toUint8Array()}catch(l){if(l instanceof Ap)return Ti("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new Wl(o,s,i)}catch(l){return Ti(l instanceof ii?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.Ie===0?null:c}Xe(e,t,r){return t.me.count===r-this.nt(e,t.targetId)?0:2}nt(e,t){const r=this.Le.getRemoteKeysForTarget(t);let s=0;return r.forEach((i=>{const o=this.Le.tt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.Ue(t,i,null),s++)})),s}rt(e){const t=new Map;this.Be.forEach(((i,o)=>{const c=this.Je(o);if(c){if(i.current&&ea(c.target)){const l=new W(c.target.path);this.ke.get(l)!==null||this.it(o,l)||this.Ue(o,l,je.newNoDocument(l,e))}i.be&&(t.set(o,i.ve()),i.Ce())}}));let r=fe();this.qe.forEach(((i,o)=>{let c=!0;o.forEachWhile((l=>{const u=this.Je(l);return!u||u.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(i))})),this.ke.forEach(((i,o)=>o.setReadTime(e)));const s=new Gi(e,t,this.Qe,this.ke,r);return this.ke=Vt(),this.qe=Gd(),this.Qe=new Ce(ue),s}$e(e,t){if(!this.ze(e))return;const r=this.it(e,t.key)?2:0;this.Ge(e).Fe(t.key,r),this.ke=this.ke.insert(t.key,t),this.qe=this.qe.insert(t.key,this.st(t.key).add(e))}Ue(e,t,r){if(!this.ze(e))return;const s=this.Ge(e);this.it(e,t)?s.Fe(t,1):s.Me(t),this.qe=this.qe.insert(t,this.st(t).delete(e)),r&&(this.ke=this.ke.insert(t,r))}removeTarget(e){this.Be.delete(e)}Ye(e){const t=this.Ge(e).ve();return this.Le.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}xe(e){this.Ge(e).xe()}Ge(e){let t=this.Be.get(e);return t||(t=new zd,this.Be.set(e,t)),t}st(e){let t=this.qe.get(e);return t||(t=new Te(ue),this.qe=this.qe.insert(e,t)),t}ze(e){const t=this.Je(e)!==null;return t||B("WatchChangeAggregator","Detected inactive target",e),t}Je(e){const t=this.Be.get(e);return t&&t.Se?null:this.Le.ot(e)}je(e){this.Be.set(e,new zd),this.Le.getRemoteKeysForTarget(e).forEach((t=>{this.Ue(e,t,null)}))}it(e,t){return this.Le.getRemoteKeysForTarget(e).has(t)}}function Gd(){return new Ce(W.comparator)}function Kd(){return new Ce(W.comparator)}const Ib={asc:"ASCENDING",desc:"DESCENDING"},Eb={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Tb={and:"AND",or:"OR"};class bb{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function Zc(n,e){return n.useProto3Json||Ta(e)?e:{value:e}}function ps(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function sg(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function xb(n,e){return ps(n,e.toTimestamp())}function Tt(n){return ee(!!n),ne.fromTimestamp((function(t){const r=gn(t);return new De(r.seconds,r.nanos)})(n))}function Hl(n,e){return el(n,e).canonicalString()}function el(n,e){const t=(function(s){return new we(["projects",s.projectId,"databases",s.database])})(n).child("documents");return e===void 0?t:t.child(e)}function ig(n){const e=we.fromString(n);return ee(fg(e)),e}function ra(n,e){return Hl(n.databaseId,e.path)}function yr(n,e){const t=ig(e);if(t.get(1)!==n.databaseId.projectId)throw new z(M.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new z(M.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new W(cg(t))}function og(n,e){return Hl(n.databaseId,e)}function ag(n){const e=ig(n);return e.length===4?we.emptyPath():cg(e)}function tl(n){return new we(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function cg(n){return ee(n.length>4&&n.get(4)==="documents"),n.popFirst(5)}function Wd(n,e,t){return{name:ra(n,e),fields:t.value.mapValue.fields}}function Ab(n,e,t){const r=yr(n,e.name),s=Tt(e.updateTime),i=e.createTime?Tt(e.createTime):ne.min(),o=new pt({mapValue:{fields:e.fields}}),c=je.newFoundDocument(r,s,i,o);return t&&c.setHasCommittedMutations(),t?c.setHasCommittedMutations():c}function Rb(n,e){let t;if("targetChange"in e){e.targetChange;const r=(function(u){return u==="NO_CHANGE"?0:u==="ADD"?1:u==="REMOVE"?2:u==="CURRENT"?3:u==="RESET"?4:Y()})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(u,d){return u.useProto3Json?(ee(d===void 0||typeof d=="string"),Ge.fromBase64String(d||"")):(ee(d===void 0||d instanceof Buffer||d instanceof Uint8Array),Ge.fromUint8Array(d||new Uint8Array))})(n,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&(function(u){const d=u.code===void 0?M.UNKNOWN:tg(u.code);return new z(d,u.message||"")})(o);t=new rg(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=yr(n,r.document.name),i=Tt(r.document.updateTime),o=r.document.createTime?Tt(r.document.createTime):ne.min(),c=new pt({mapValue:{fields:r.document.fields}}),l=je.newFoundDocument(s,i,o,c),u=r.targetIds||[],d=r.removedTargetIds||[];t=new jo(u,d,l.key,l)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=yr(n,r.document),i=r.readTime?Tt(r.readTime):ne.min(),o=je.newNoDocument(s,i),c=r.removedTargetIds||[];t=new jo([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=yr(n,r.document),i=r.removedTargetIds||[];t=new jo([],i,s,null)}else{if(!("filter"in e))return Y();{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new gb(s,i),c=r.targetId;t=new ng(c,o)}}return t}function sa(n,e){let t;if(e instanceof Rs)t={update:Wd(n,e.key,e.value)};else if(e instanceof zi)t={delete:ra(n,e.key)};else if(e instanceof vn)t={update:Wd(n,e.key,e.data),updateMask:Vb(e.fieldMask)};else{if(!(e instanceof eg))return Y();t={verify:ra(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(i,o){const c=o.transform;if(c instanceof hs)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof ds)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof fs)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof ms)return{fieldPath:o.field.canonicalString(),increment:c.Pe};throw Y()})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:xb(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:Y()})(n,e.precondition)),t}function nl(n,e){const t=e.currentDocument?(function(i){return i.updateTime!==void 0?Ye.updateTime(Tt(i.updateTime)):i.exists!==void 0?Ye.exists(i.exists):Ye.none()})(e.currentDocument):Ye.none(),r=e.updateTransforms?e.updateTransforms.map((s=>(function(o,c){let l=null;if("setToServerValue"in c)ee(c.setToServerValue==="REQUEST_TIME"),l=new hs;else if("appendMissingElements"in c){const d=c.appendMissingElements.values||[];l=new ds(d)}else if("removeAllFromArray"in c){const d=c.removeAllFromArray.values||[];l=new fs(d)}else"increment"in c?l=new ms(o,c.increment):Y();const u=Oe.fromServerFormat(c.fieldPath);return new ql(u,l)})(n,s))):[];if(e.update){e.update.name;const s=yr(n,e.update.name),i=new pt({mapValue:{fields:e.update.fields}});if(e.updateMask){const o=(function(l){const u=l.fieldPaths||[];return new St(u.map((d=>Oe.fromServerFormat(d))))})(e.updateMask);return new vn(s,i,o,t,r)}return new Rs(s,i,t,r)}if(e.delete){const s=yr(n,e.delete);return new zi(s,t)}if(e.verify){const s=yr(n,e.verify);return new eg(s,t)}return Y()}function Sb(n,e){return n&&n.length>0?(ee(e!==void 0),n.map((t=>(function(s,i){let o=s.updateTime?Tt(s.updateTime):Tt(i);return o.isEqual(ne.min())&&(o=Tt(i)),new db(o,s.transformResults||[])})(t,e)))):[]}function lg(n,e){return{documents:[og(n,e.path)]}}function Ql(n,e){const t={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=og(n,s);const i=(function(u){if(u.length!==0)return dg(Ie.create(u,"and"))})(e.filters);i&&(t.structuredQuery.where=i);const o=(function(u){if(u.length!==0)return u.map((d=>(function(g){return{field:On(g.field),direction:Nb(g.dir)}})(d)))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);const c=Zc(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(u){return{before:u.inclusive,values:u.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(u){return{before:!u.inclusive,values:u.position}})(e.endAt)),{_t:t,parent:s}}function Pb(n,e,t,r){const{_t:s,parent:i}=Ql(n,e),o={},c=[];let l=0;return t.forEach((u=>{const d="aggregate_"+l++;o[d]=u.alias,u.aggregateType==="count"?c.push({alias:d,count:{}}):u.aggregateType==="avg"?c.push({alias:d,avg:{field:On(u.fieldPath)}}):u.aggregateType==="sum"&&c.push({alias:d,sum:{field:On(u.fieldPath)}})})),{request:{structuredAggregationQuery:{aggregations:c,structuredQuery:s.structuredQuery},parent:s.parent},ut:o,parent:i}}function ug(n){let e=ag(n.parent);const t=n.structuredQuery,r=t.from?t.from.length:0;let s=null;if(r>0){ee(r===1);const d=t.from[0];d.allDescendants?s=d.collectionId:e=e.child(d.collectionId)}let i=[];t.where&&(i=(function(m){const g=hg(m);return g instanceof Ie&&Ul(g)?g.getFilters():[g]})(t.where));let o=[];t.orderBy&&(o=(function(m){return m.map((g=>(function(v){return new Ni(Zr(v.field),(function(T){switch(T){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(v.direction))})(g)))})(t.orderBy));let c=null;t.limit&&(c=(function(m){let g;return g=typeof m=="object"?m.value:m,Ta(g)?null:g})(t.limit));let l=null;t.startAt&&(l=(function(m){const g=!!m.before,_=m.values||[];return new ls(_,g)})(t.startAt));let u=null;return t.endAt&&(u=(function(m){const g=!m.before,_=m.values||[];return new ls(_,g)})(t.endAt)),Lp(e,s,o,i,c,"F",l,u)}function Cb(n,e){const t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Y()}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function hg(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const r=Zr(t.unaryFilter.field);return pe.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=Zr(t.unaryFilter.field);return pe.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Zr(t.unaryFilter.field);return pe.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=Zr(t.unaryFilter.field);return pe.create(o,"!=",{nullValue:"NULL_VALUE"});default:return Y()}})(n):n.fieldFilter!==void 0?(function(t){return pe.create(Zr(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return Y()}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Ie.create(t.compositeFilter.filters.map((r=>hg(r))),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return Y()}})(t.compositeFilter.op))})(n):Y()}function Nb(n){return Ib[n]}function kb(n){return Eb[n]}function Db(n){return Tb[n]}function On(n){return{fieldPath:n.canonicalString()}}function Zr(n){return Oe.fromServerFormat(n.fieldPath)}function dg(n){return n instanceof pe?(function(t){if(t.op==="=="){if(Cd(t.value))return{unaryFilter:{field:On(t.field),op:"IS_NAN"}};if(Pd(t.value))return{unaryFilter:{field:On(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Cd(t.value))return{unaryFilter:{field:On(t.field),op:"IS_NOT_NAN"}};if(Pd(t.value))return{unaryFilter:{field:On(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:On(t.field),op:kb(t.op),value:t.value}}})(n):n instanceof Ie?(function(t){const r=t.getFilters().map((s=>dg(s)));return r.length===1?r[0]:{compositeFilter:{op:Db(t.op),filters:r}}})(n):Y()}function Vb(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function fg(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dn{constructor(e,t,r,s,i=ne.min(),o=ne.min(),c=Ge.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new dn(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new dn(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new dn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new dn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mg{constructor(e){this.ct=e}}function Ob(n,e){let t;if(e.document)t=Ab(n.ct,e.document,!!e.hasCommittedMutations);else if(e.noDocument){const r=W.fromSegments(e.noDocument.path),s=Cr(e.noDocument.readTime);t=je.newNoDocument(r,s),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return Y();{const r=W.fromSegments(e.unknownDocument.path),s=Cr(e.unknownDocument.version);t=je.newUnknownDocument(r,s)}}return e.readTime&&t.setReadTime((function(s){const i=new De(s[0],s[1]);return ne.fromTimestamp(i)})(e.readTime)),t}function Hd(n,e){const t=e.key,r={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:ia(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())r.document=(function(i,o){return{name:ra(i,o.key),fields:o.data.value.mapValue.fields,updateTime:ps(i,o.version.toTimestamp()),createTime:ps(i,o.createTime.toTimestamp())}})(n.ct,e);else if(e.isNoDocument())r.noDocument={path:t.path.toArray(),readTime:Pr(e.version)};else{if(!e.isUnknownDocument())return Y();r.unknownDocument={path:t.path.toArray(),version:Pr(e.version)}}return r}function ia(n){const e=n.toTimestamp();return[e.seconds,e.nanoseconds]}function Pr(n){const e=n.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Cr(n){const e=new De(n.seconds,n.nanoseconds);return ne.fromTimestamp(e)}function mr(n,e){const t=(e.baseMutations||[]).map((i=>nl(n.ct,i)));for(let i=0;i<e.mutations.length-1;++i){const o=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){const c=e.mutations[i+1];o.updateTransforms=c.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}const r=e.mutations.map((i=>nl(n.ct,i))),s=De.fromMillis(e.localWriteTimeMs);return new zl(e.batchId,s,t,r)}function oi(n){const e=Cr(n.readTime),t=n.lastLimboFreeSnapshotVersion!==void 0?Cr(n.lastLimboFreeSnapshotVersion):ne.min();let r;return r=(function(i){return i.documents!==void 0})(n.query)?(function(i){return ee(i.documents.length===1),Mt($i(ag(i.documents[0])))})(n.query):(function(i){return Mt(ug(i))})(n.query),new dn(r,n.targetId,"TargetPurposeListen",n.lastListenSequenceNumber,e,t,Ge.fromBase64String(n.resumeToken))}function pg(n,e){const t=Pr(e.snapshotVersion),r=Pr(e.lastLimboFreeSnapshotVersion);let s;s=ea(e.target)?lg(n.ct,e.target):Ql(n.ct,e.target)._t;const i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:Sr(e.target),readTime:t,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:r,query:s}}function gg(n){const e=ug({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?na(e,e.limit,"L"):e}function fc(n,e){return new Kl(e.largestBatchId,nl(n.ct,e.overlayMutation))}function Qd(n,e){const t=e.path.lastSegment();return[n,Et(e.path.popLast()),t]}function Jd(n,e,t,r){return{indexId:n,uid:e,sequenceNumber:t,readTime:Pr(r.readTime),documentKey:Et(r.documentKey.path),largestBatchId:r.largestBatchId}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mb{getBundleMetadata(e,t){return Yd(e).get(t).next((r=>{if(r)return(function(i){return{id:i.bundleId,createTime:Cr(i.createTime),version:i.version}})(r)}))}saveBundleMetadata(e,t){return Yd(e).put((function(s){return{bundleId:s.id,createTime:Pr(Tt(s.createTime)),version:s.version}})(t))}getNamedQuery(e,t){return Xd(e).get(t).next((r=>{if(r)return(function(i){return{name:i.name,query:gg(i.bundledQuery),readTime:Cr(i.readTime)}})(r)}))}saveNamedQuery(e,t){return Xd(e).put((function(s){return{name:s.name,readTime:Pr(Tt(s.readTime)),bundledQuery:s.bundledQuery}})(t))}}function Yd(n){return et(n,"bundles")}function Xd(n){return et(n,"namedQueries")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sa{constructor(e,t){this.serializer=e,this.userId=t}static lt(e,t){const r=t.uid||"";return new Sa(e,r)}getOverlay(e,t){return Ws(e).get(Qd(this.userId,t)).next((r=>r?fc(this.serializer,r):null))}getOverlays(e,t){const r=Xt();return k.forEach(t,(s=>this.getOverlay(e,s).next((i=>{i!==null&&r.set(s,i)})))).next((()=>r))}saveOverlays(e,t,r){const s=[];return r.forEach(((i,o)=>{const c=new Kl(t,o);s.push(this.ht(e,c))})),k.waitFor(s)}removeOverlaysForBatchId(e,t,r){const s=new Set;t.forEach((o=>s.add(Et(o.getCollectionPath()))));const i=[];return s.forEach((o=>{const c=IDBKeyRange.bound([this.userId,o,r],[this.userId,o,r+1],!1,!0);i.push(Ws(e).j("collectionPathOverlayIndex",c))})),k.waitFor(i)}getOverlaysForCollection(e,t,r){const s=Xt(),i=Et(t),o=IDBKeyRange.bound([this.userId,i,r],[this.userId,i,Number.POSITIVE_INFINITY],!0);return Ws(e).U("collectionPathOverlayIndex",o).next((c=>{for(const l of c){const u=fc(this.serializer,l);s.set(u.getKey(),u)}return s}))}getOverlaysForCollectionGroup(e,t,r,s){const i=Xt();let o;const c=IDBKeyRange.bound([this.userId,t,r],[this.userId,t,Number.POSITIVE_INFINITY],!0);return Ws(e).J({index:"collectionGroupOverlayIndex",range:c},((l,u,d)=>{const m=fc(this.serializer,u);i.size()<s||m.largestBatchId===o?(i.set(m.getKey(),m),o=m.largestBatchId):d.done()})).next((()=>i))}ht(e,t){return Ws(e).put((function(s,i,o){const[c,l,u]=Qd(i,o.mutation.key);return{userId:i,collectionPath:l,documentId:u,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:sa(s.ct,o.mutation)}})(this.serializer,this.userId,t))}}function Ws(n){return et(n,"documentOverlays")}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lb{Pt(e){return et(e,"globals")}getSessionToken(e){return this.Pt(e).get("sessionToken").next((t=>{const r=t==null?void 0:t.value;return r?Ge.fromUint8Array(r):Ge.EMPTY_BYTE_STRING}))}setSessionToken(e,t){return this.Pt(e).put({name:"sessionToken",value:t.toUint8Array()})}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pr{constructor(){}It(e,t){this.Tt(e,t),t.Et()}Tt(e,t){if("nullValue"in e)this.dt(t,5);else if("booleanValue"in e)this.dt(t,10),t.At(e.booleanValue?1:0);else if("integerValue"in e)this.dt(t,15),t.At(ke(e.integerValue));else if("doubleValue"in e){const r=ke(e.doubleValue);isNaN(r)?this.dt(t,13):(this.dt(t,15),Ai(r)?t.At(0):t.At(r))}else if("timestampValue"in e){let r=e.timestampValue;this.dt(t,20),typeof r=="string"&&(r=gn(r)),t.Rt(`${r.seconds||""}`),t.At(r.nanos||0)}else if("stringValue"in e)this.Vt(e.stringValue,t),this.ft(t);else if("bytesValue"in e)this.dt(t,30),t.gt(Kn(e.bytesValue)),this.ft(t);else if("referenceValue"in e)this.yt(e.referenceValue,t);else if("geoPointValue"in e){const r=e.geoPointValue;this.dt(t,45),t.At(r.latitude||0),t.At(r.longitude||0)}else"mapValue"in e?Rp(e)?this.dt(t,Number.MAX_SAFE_INTEGER):ba(e)?this.wt(e.mapValue,t):(this.St(e.mapValue,t),this.ft(t)):"arrayValue"in e?(this.bt(e.arrayValue,t),this.ft(t)):Y()}Vt(e,t){this.dt(t,25),this.Dt(e,t)}Dt(e,t){t.Rt(e)}St(e,t){const r=e.fields||{};this.dt(t,55);for(const s of Object.keys(r))this.Vt(s,t),this.Tt(r[s],t)}wt(e,t){var r,s;const i=e.fields||{};this.dt(t,53);const o="value",c=((s=(r=i[o].arrayValue)===null||r===void 0?void 0:r.values)===null||s===void 0?void 0:s.length)||0;this.dt(t,15),t.At(ke(c)),this.Vt(o,t),this.Tt(i[o],t)}bt(e,t){const r=e.values||[];this.dt(t,50);for(const s of r)this.Tt(s,t)}yt(e,t){this.dt(t,37),W.fromName(e).path.forEach((r=>{this.dt(t,60),this.Dt(r,t)}))}dt(e,t){e.At(t)}ft(e){e.At(2)}}pr.vt=new pr;function jb(n){if(n===0)return 8;let e=0;return n>>4==0&&(e+=4,n<<=4),n>>6==0&&(e+=2,n<<=2),n>>7==0&&(e+=1),e}function Zd(n){const e=64-(function(r){let s=0;for(let i=0;i<8;++i){const o=jb(255&r[i]);if(s+=o,o!==8)break}return s})(n);return Math.ceil(e/8)}class Fb{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Ct(e){const t=e[Symbol.iterator]();let r=t.next();for(;!r.done;)this.Ft(r.value),r=t.next();this.Mt()}xt(e){const t=e[Symbol.iterator]();let r=t.next();for(;!r.done;)this.Ot(r.value),r=t.next();this.Nt()}Lt(e){for(const t of e){const r=t.charCodeAt(0);if(r<128)this.Ft(r);else if(r<2048)this.Ft(960|r>>>6),this.Ft(128|63&r);else if(t<"\uD800"||"\uDBFF"<t)this.Ft(480|r>>>12),this.Ft(128|63&r>>>6),this.Ft(128|63&r);else{const s=t.codePointAt(0);this.Ft(240|s>>>18),this.Ft(128|63&s>>>12),this.Ft(128|63&s>>>6),this.Ft(128|63&s)}}this.Mt()}Bt(e){for(const t of e){const r=t.charCodeAt(0);if(r<128)this.Ot(r);else if(r<2048)this.Ot(960|r>>>6),this.Ot(128|63&r);else if(t<"\uD800"||"\uDBFF"<t)this.Ot(480|r>>>12),this.Ot(128|63&r>>>6),this.Ot(128|63&r);else{const s=t.codePointAt(0);this.Ot(240|s>>>18),this.Ot(128|63&s>>>12),this.Ot(128|63&s>>>6),this.Ot(128|63&s)}}this.Nt()}kt(e){const t=this.qt(e),r=Zd(t);this.Qt(1+r),this.buffer[this.position++]=255&r;for(let s=t.length-r;s<t.length;++s)this.buffer[this.position++]=255&t[s]}Kt(e){const t=this.qt(e),r=Zd(t);this.Qt(1+r),this.buffer[this.position++]=~(255&r);for(let s=t.length-r;s<t.length;++s)this.buffer[this.position++]=~(255&t[s])}$t(){this.Ut(255),this.Ut(255)}Wt(){this.Gt(255),this.Gt(255)}reset(){this.position=0}seed(e){this.Qt(e.length),this.buffer.set(e,this.position),this.position+=e.length}zt(){return this.buffer.slice(0,this.position)}qt(e){const t=(function(i){const o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,i,!1),new Uint8Array(o.buffer)})(e),r=(128&t[0])!=0;t[0]^=r?255:128;for(let s=1;s<t.length;++s)t[s]^=r?255:0;return t}Ft(e){const t=255&e;t===0?(this.Ut(0),this.Ut(255)):t===255?(this.Ut(255),this.Ut(0)):this.Ut(t)}Ot(e){const t=255&e;t===0?(this.Gt(0),this.Gt(255)):t===255?(this.Gt(255),this.Gt(0)):this.Gt(e)}Mt(){this.Ut(0),this.Ut(1)}Nt(){this.Gt(0),this.Gt(1)}Ut(e){this.Qt(1),this.buffer[this.position++]=e}Gt(e){this.Qt(1),this.buffer[this.position++]=~e}Qt(e){const t=e+this.position;if(t<=this.buffer.length)return;let r=2*this.buffer.length;r<t&&(r=t);const s=new Uint8Array(r);s.set(this.buffer),this.buffer=s}}class Ub{constructor(e){this.jt=e}gt(e){this.jt.Ct(e)}Rt(e){this.jt.Lt(e)}At(e){this.jt.kt(e)}Et(){this.jt.$t()}}class Bb{constructor(e){this.jt=e}gt(e){this.jt.xt(e)}Rt(e){this.jt.Bt(e)}At(e){this.jt.Kt(e)}Et(){this.jt.Wt()}}class Hs{constructor(){this.jt=new Fb,this.Ht=new Ub(this.jt),this.Jt=new Bb(this.jt)}seed(e){this.jt.seed(e)}Yt(e){return e===0?this.Ht:this.Jt}zt(){return this.jt.zt()}reset(){this.jt.reset()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gr{constructor(e,t,r,s){this.indexId=e,this.documentKey=t,this.arrayValue=r,this.directionalValue=s}Zt(){const e=this.directionalValue.length,t=e===0||this.directionalValue[e-1]===255?e+1:e,r=new Uint8Array(t);return r.set(this.directionalValue,0),t!==e?r.set([0],this.directionalValue.length):++r[r.length-1],new gr(this.indexId,this.documentKey,this.arrayValue,r)}}function Pn(n,e){let t=n.indexId-e.indexId;return t!==0?t:(t=ef(n.arrayValue,e.arrayValue),t!==0?t:(t=ef(n.directionalValue,e.directionalValue),t!==0?t:W.comparator(n.documentKey,e.documentKey)))}function ef(n,e){for(let t=0;t<n.length&&t<e.length;++t){const r=n[t]-e[t];if(r!==0)return r}return n.length-e.length}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tf{constructor(e){this.Xt=new Te(((t,r)=>Oe.comparator(t.field,r.field))),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.en=e.orderBy,this.tn=[];for(const t of e.filters){const r=t;r.isInequality()?this.Xt=this.Xt.add(r):this.tn.push(r)}}get nn(){return this.Xt.size>1}rn(e){if(ee(e.collectionGroup===this.collectionId),this.nn)return!1;const t=Gc(e);if(t!==void 0&&!this.sn(t))return!1;const r=dr(e);let s=new Set,i=0,o=0;for(;i<r.length&&this.sn(r[i]);++i)s=s.add(r[i].fieldPath.canonicalString());if(i===r.length)return!0;if(this.Xt.size>0){const c=this.Xt.getIterator().getNext();if(!s.has(c.field.canonicalString())){const l=r[i];if(!this.on(c,l)||!this._n(this.en[o++],l))return!1}++i}for(;i<r.length;++i){const c=r[i];if(o>=this.en.length||!this._n(this.en[o++],c))return!1}return!0}an(){if(this.nn)return null;let e=new Te(Oe.comparator);const t=[];for(const r of this.tn)if(!r.field.isKeyField())if(r.op==="array-contains"||r.op==="array-contains-any")t.push(new Do(r.field,2));else{if(e.has(r.field))continue;e=e.add(r.field),t.push(new Do(r.field,0))}for(const r of this.en)r.field.isKeyField()||e.has(r.field)||(e=e.add(r.field),t.push(new Do(r.field,r.dir==="asc"?0:1)));return new Zo(Zo.UNKNOWN_ID,this.collectionId,t,xi.empty())}sn(e){for(const t of this.tn)if(this.on(t,e))return!0;return!1}on(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;const r=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===r}_n(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _g(n){var e,t;if(ee(n instanceof pe||n instanceof Ie),n instanceof pe){if(n instanceof Mp){const s=((t=(e=n.value.arrayValue)===null||e===void 0?void 0:e.values)===null||t===void 0?void 0:t.map((i=>pe.create(n.field,"==",i))))||[];return Ie.create(s,"or")}return n}const r=n.filters.map((s=>_g(s)));return Ie.create(r,n.op)}function $b(n){if(n.getFilters().length===0)return[];const e=il(_g(n));return ee(yg(e)),rl(e)||sl(e)?[e]:e.getFilters()}function rl(n){return n instanceof pe}function sl(n){return n instanceof Ie&&Ul(n)}function yg(n){return rl(n)||sl(n)||(function(t){if(t instanceof Ie&&Qc(t)){for(const r of t.getFilters())if(!rl(r)&&!sl(r))return!1;return!0}return!1})(n)}function il(n){if(ee(n instanceof pe||n instanceof Ie),n instanceof pe)return n;if(n.filters.length===1)return il(n.filters[0]);const e=n.filters.map((r=>il(r)));let t=Ie.create(e,n.op);return t=oa(t),yg(t)?t:(ee(t instanceof Ie),ee(us(t)),ee(t.filters.length>1),t.filters.reduce(((r,s)=>Jl(r,s))))}function Jl(n,e){let t;return ee(n instanceof pe||n instanceof Ie),ee(e instanceof pe||e instanceof Ie),t=n instanceof pe?e instanceof pe?(function(s,i){return Ie.create([s,i],"and")})(n,e):nf(n,e):e instanceof pe?nf(e,n):(function(s,i){if(ee(s.filters.length>0&&i.filters.length>0),us(s)&&us(i))return Dp(s,i.getFilters());const o=Qc(s)?s:i,c=Qc(s)?i:s,l=o.filters.map((u=>Jl(u,c)));return Ie.create(l,"or")})(n,e),oa(t)}function nf(n,e){if(us(e))return Dp(e,n.getFilters());{const t=e.filters.map((r=>Jl(n,r)));return Ie.create(t,"or")}}function oa(n){if(ee(n instanceof pe||n instanceof Ie),n instanceof pe)return n;const e=n.getFilters();if(e.length===1)return oa(e[0]);if(Np(n))return n;const t=e.map((s=>oa(s))),r=[];return t.forEach((s=>{s instanceof pe?r.push(s):s instanceof Ie&&(s.op===n.op?r.push(...s.filters):r.push(s))})),r.length===1?r[0]:Ie.create(r,n.op)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qb{constructor(){this.un=new Yl}addToCollectionParentIndex(e,t){return this.un.add(t),k.resolve()}getCollectionParents(e,t){return k.resolve(this.un.getEntries(t))}addFieldIndex(e,t){return k.resolve()}deleteFieldIndex(e,t){return k.resolve()}deleteAllFieldIndexes(e){return k.resolve()}createTargetIndexes(e,t){return k.resolve()}getDocumentsMatchingTarget(e,t){return k.resolve(null)}getIndexType(e,t){return k.resolve(0)}getFieldIndexes(e,t){return k.resolve([])}getNextCollectionGroupToUpdate(e){return k.resolve(null)}getMinOffset(e,t){return k.resolve(Lt.min())}getMinOffsetFromCollectionGroup(e,t){return k.resolve(Lt.min())}updateCollectionGroup(e,t,r){return k.resolve()}updateIndexEntries(e,t){return k.resolve()}}class Yl{constructor(){this.index={}}add(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t]||new Te(we.comparator),i=!s.has(r);return this.index[t]=s.add(r),i}has(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t];return s&&s.has(r)}getEntries(e){return(this.index[e]||new Te(we.comparator)).toArray()}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wo=new Uint8Array(0);class zb{constructor(e,t){this.databaseId=t,this.cn=new Yl,this.ln=new Zn((r=>Sr(r)),((r,s)=>Bi(r,s))),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.cn.has(t)){const r=t.lastSegment(),s=t.popLast();e.addOnCommittedListener((()=>{this.cn.add(t)}));const i={collectionId:r,parent:Et(s)};return rf(e).put(i)}return k.resolve()}getCollectionParents(e,t){const r=[],s=IDBKeyRange.bound([t,""],[mp(t),""],!1,!0);return rf(e).U(s).next((i=>{for(const o of i){if(o.collectionId!==t)break;r.push(Yt(o.parent))}return r}))}addFieldIndex(e,t){const r=Qs(e),s=(function(c){return{indexId:c.indexId,collectionGroup:c.collectionGroup,fields:c.fields.map((l=>[l.fieldPath.canonicalString(),l.kind]))}})(t);delete s.indexId;const i=r.add(s);if(t.indexState){const o=Wr(e);return i.next((c=>{o.put(Jd(c,this.uid,t.indexState.sequenceNumber,t.indexState.offset))}))}return i.next()}deleteFieldIndex(e,t){const r=Qs(e),s=Wr(e),i=Kr(e);return r.delete(t.indexId).next((()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))).next((()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))))}deleteAllFieldIndexes(e){const t=Qs(e),r=Kr(e),s=Wr(e);return t.j().next((()=>r.j())).next((()=>s.j()))}createTargetIndexes(e,t){return k.forEach(this.hn(t),(r=>this.getIndexType(e,r).next((s=>{if(s===0||s===1){const i=new tf(r).an();if(i!=null)return this.addFieldIndex(e,i)}}))))}getDocumentsMatchingTarget(e,t){const r=Kr(e);let s=!0;const i=new Map;return k.forEach(this.hn(t),(o=>this.Pn(e,o).next((c=>{s&&(s=!!c),i.set(o,c)})))).next((()=>{if(s){let o=fe();const c=[];return k.forEach(i,((l,u)=>{B("IndexedDbIndexManager",`Using index ${(function(L){return`id=${L.indexId}|cg=${L.collectionGroup}|f=${L.fields.map((D=>`${D.fieldPath}:${D.kind}`)).join(",")}`})(l)} to execute ${Sr(t)}`);const d=(function(L,D){const V=Gc(D);if(V===void 0)return null;for(const G of ta(L,V.fieldPath))switch(G.op){case"array-contains-any":return G.value.arrayValue.values||[];case"array-contains":return[G.value]}return null})(u,l),m=(function(L,D){const V=new Map;for(const G of dr(D))for(const A of ta(L,G.fieldPath))switch(A.op){case"==":case"in":V.set(G.fieldPath.canonicalString(),A.value);break;case"not-in":case"!=":return V.set(G.fieldPath.canonicalString(),A.value),Array.from(V.values())}return null})(u,l),g=(function(L,D){const V=[];let G=!0;for(const A of dr(D)){const w=A.kind===0?Od(L,A.fieldPath,L.startAt):Md(L,A.fieldPath,L.startAt);V.push(w.value),G&&(G=w.inclusive)}return new ls(V,G)})(u,l),_=(function(L,D){const V=[];let G=!0;for(const A of dr(D)){const w=A.kind===0?Md(L,A.fieldPath,L.endAt):Od(L,A.fieldPath,L.endAt);V.push(w.value),G&&(G=w.inclusive)}return new ls(V,G)})(u,l),v=this.In(l,u,g),x=this.In(l,u,_),T=this.Tn(l,u,m),C=this.En(l.indexId,d,v,g.inclusive,x,_.inclusive,T);return k.forEach(C,(j=>r.G(j,t.limit).next((L=>{L.forEach((D=>{const V=W.fromSegments(D.documentKey);o.has(V)||(o=o.add(V),c.push(V))}))}))))})).next((()=>c))}return k.resolve(null)}))}hn(e){let t=this.ln.get(e);return t||(e.filters.length===0?t=[e]:t=$b(Ie.create(e.filters,"and")).map((r=>Yc(e.path,e.collectionGroup,e.orderBy,r.getFilters(),e.limit,e.startAt,e.endAt))),this.ln.set(e,t),t)}En(e,t,r,s,i,o,c){const l=(t!=null?t.length:1)*Math.max(r.length,i.length),u=l/(t!=null?t.length:1),d=[];for(let m=0;m<l;++m){const g=t?this.dn(t[m/u]):wo,_=this.An(e,g,r[m%u],s),v=this.Rn(e,g,i[m%u],o),x=c.map((T=>this.An(e,g,T,!0)));d.push(...this.createRange(_,v,x))}return d}An(e,t,r,s){const i=new gr(e,W.empty(),t,r);return s?i:i.Zt()}Rn(e,t,r,s){const i=new gr(e,W.empty(),t,r);return s?i.Zt():i}Pn(e,t){const r=new tf(t),s=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,s).next((i=>{let o=null;for(const c of i)r.rn(c)&&(!o||c.fields.length>o.fields.length)&&(o=c);return o}))}getIndexType(e,t){let r=2;const s=this.hn(t);return k.forEach(s,(i=>this.Pn(e,i).next((o=>{o?r!==0&&o.fields.length<(function(l){let u=new Te(Oe.comparator),d=!1;for(const m of l.filters)for(const g of m.getFlattenedFilters())g.field.isKeyField()||(g.op==="array-contains"||g.op==="array-contains-any"?d=!0:u=u.add(g.field));for(const m of l.orderBy)m.field.isKeyField()||(u=u.add(m.field));return u.size+(d?1:0)})(i)&&(r=1):r=0})))).next((()=>(function(o){return o.limit!==null})(t)&&s.length>1&&r===2?1:r))}Vn(e,t){const r=new Hs;for(const s of dr(e)){const i=t.data.field(s.fieldPath);if(i==null)return null;const o=r.Yt(s.kind);pr.vt.It(i,o)}return r.zt()}dn(e){const t=new Hs;return pr.vt.It(e,t.Yt(0)),t.zt()}mn(e,t){const r=new Hs;return pr.vt.It(Pi(this.databaseId,t),r.Yt((function(i){const o=dr(i);return o.length===0?0:o[o.length-1].kind})(e))),r.zt()}Tn(e,t,r){if(r===null)return[];let s=[];s.push(new Hs);let i=0;for(const o of dr(e)){const c=r[i++];for(const l of s)if(this.fn(t,o.fieldPath)&&Ci(c))s=this.gn(s,o,c);else{const u=l.Yt(o.kind);pr.vt.It(c,u)}}return this.pn(s)}In(e,t,r){return this.Tn(e,t,r.position)}pn(e){const t=[];for(let r=0;r<e.length;++r)t[r]=e[r].zt();return t}gn(e,t,r){const s=[...e],i=[];for(const o of r.arrayValue.values||[])for(const c of s){const l=new Hs;l.seed(c.zt()),pr.vt.It(o,l.Yt(t.kind)),i.push(l)}return i}fn(e,t){return!!e.filters.find((r=>r instanceof pe&&r.field.isEqual(t)&&(r.op==="in"||r.op==="not-in")))}getFieldIndexes(e,t){const r=Qs(e),s=Wr(e);return(t?r.U("collectionGroupIndex",IDBKeyRange.bound(t,t)):r.U()).next((i=>{const o=[];return k.forEach(i,(c=>s.get([c.indexId,this.uid]).next((l=>{o.push((function(d,m){const g=m?new xi(m.sequenceNumber,new Lt(Cr(m.readTime),new W(Yt(m.documentKey)),m.largestBatchId)):xi.empty(),_=d.fields.map((([v,x])=>new Do(Oe.fromServerFormat(v),x)));return new Zo(d.indexId,d.collectionGroup,_,g)})(c,l))})))).next((()=>o))}))}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next((t=>t.length===0?null:(t.sort(((r,s)=>{const i=r.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:ue(r.collectionGroup,s.collectionGroup)})),t[0].collectionGroup)))}updateCollectionGroup(e,t,r){const s=Qs(e),i=Wr(e);return this.yn(e).next((o=>s.U("collectionGroupIndex",IDBKeyRange.bound(t,t)).next((c=>k.forEach(c,(l=>i.put(Jd(l.indexId,this.uid,o,r))))))))}updateIndexEntries(e,t){const r=new Map;return k.forEach(t,((s,i)=>{const o=r.get(s.collectionGroup);return(o?k.resolve(o):this.getFieldIndexes(e,s.collectionGroup)).next((c=>(r.set(s.collectionGroup,c),k.forEach(c,(l=>this.wn(e,s,l).next((u=>{const d=this.Sn(i,l);return u.isEqual(d)?k.resolve():this.bn(e,i,l,u,d)})))))))}))}Dn(e,t,r,s){return Kr(e).put({indexId:s.indexId,uid:this.uid,arrayValue:s.arrayValue,directionalValue:s.directionalValue,orderedDocumentKey:this.mn(r,t.key),documentKey:t.key.path.toArray()})}vn(e,t,r,s){return Kr(e).delete([s.indexId,this.uid,s.arrayValue,s.directionalValue,this.mn(r,t.key),t.key.path.toArray()])}wn(e,t,r){const s=Kr(e);let i=new Te(Pn);return s.J({index:"documentKeyIndex",range:IDBKeyRange.only([r.indexId,this.uid,this.mn(r,t)])},((o,c)=>{i=i.add(new gr(r.indexId,t,c.arrayValue,c.directionalValue))})).next((()=>i))}Sn(e,t){let r=new Te(Pn);const s=this.Vn(t,e);if(s==null)return r;const i=Gc(t);if(i!=null){const o=e.data.field(i.fieldPath);if(Ci(o))for(const c of o.arrayValue.values||[])r=r.add(new gr(t.indexId,e.key,this.dn(c),s))}else r=r.add(new gr(t.indexId,e.key,wo,s));return r}bn(e,t,r,s,i){B("IndexedDbIndexManager","Updating index entries for document '%s'",t.key);const o=[];return(function(l,u,d,m,g){const _=l.getIterator(),v=u.getIterator();let x=Gr(_),T=Gr(v);for(;x||T;){let C=!1,j=!1;if(x&&T){const L=d(x,T);L<0?j=!0:L>0&&(C=!0)}else x!=null?j=!0:C=!0;C?(m(T),T=Gr(v)):j?(g(x),x=Gr(_)):(x=Gr(_),T=Gr(v))}})(s,i,Pn,(c=>{o.push(this.Dn(e,t,r,c))}),(c=>{o.push(this.vn(e,t,r,c))})),k.waitFor(o)}yn(e){let t=1;return Wr(e).J({index:"sequenceNumberIndex",reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},((r,s,i)=>{i.done(),t=s.sequenceNumber+1})).next((()=>t))}createRange(e,t,r){r=r.sort(((o,c)=>Pn(o,c))).filter(((o,c,l)=>!c||Pn(o,l[c-1])!==0));const s=[];s.push(e);for(const o of r){const c=Pn(o,e),l=Pn(o,t);if(c===0)s[0]=e.Zt();else if(c>0&&l<0)s.push(o),s.push(o.Zt());else if(l>0)break}s.push(t);const i=[];for(let o=0;o<s.length;o+=2){if(this.Cn(s[o],s[o+1]))return[];const c=[s[o].indexId,this.uid,s[o].arrayValue,s[o].directionalValue,wo,[]],l=[s[o+1].indexId,this.uid,s[o+1].arrayValue,s[o+1].directionalValue,wo,[]];i.push(IDBKeyRange.bound(c,l))}return i}Cn(e,t){return Pn(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(sf)}getMinOffset(e,t){return k.mapArray(this.hn(t),(r=>this.Pn(e,r).next((s=>s||Y())))).next(sf)}}function rf(n){return et(n,"collectionParents")}function Kr(n){return et(n,"indexEntries")}function Qs(n){return et(n,"indexConfiguration")}function Wr(n){return et(n,"indexState")}function sf(n){ee(n.length!==0);let e=n[0].indexState.offset,t=e.largestBatchId;for(let r=1;r<n.length;r++){const s=n[r].indexState.offset;Ol(s,e)<0&&(e=s),t<s.largestBatchId&&(t=s.largestBatchId)}return new Lt(e.readTime,e.documentKey,t)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const of={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0};class At{constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}static withCacheSize(e){return new At(e,At.DEFAULT_COLLECTION_PERCENTILE,At.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vg(n,e,t){const r=n.store("mutations"),s=n.store("documentMutations"),i=[],o=IDBKeyRange.only(t.batchId);let c=0;const l=r.J({range:o},((d,m,g)=>(c++,g.delete())));i.push(l.next((()=>{ee(c===1)})));const u=[];for(const d of t.mutations){const m=Ip(e,d.key.path,t.batchId);i.push(s.delete(m)),u.push(d.key)}return k.waitFor(i).next((()=>u))}function aa(n){if(!n)return 0;let e;if(n.document)e=n.document;else if(n.unknownDocument)e=n.unknownDocument;else{if(!n.noDocument)throw Y();e=n.noDocument}return JSON.stringify(e).length}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */At.DEFAULT_COLLECTION_PERCENTILE=10,At.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,At.DEFAULT=new At(41943040,At.DEFAULT_COLLECTION_PERCENTILE,At.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),At.DISABLED=new At(-1,0,0);class Pa{constructor(e,t,r,s){this.userId=e,this.serializer=t,this.indexManager=r,this.referenceDelegate=s,this.Fn={}}static lt(e,t,r,s){ee(e.uid!=="");const i=e.isAuthenticated()?e.uid:"";return new Pa(i,t,r,s)}checkEmpty(e){let t=!0;const r=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Cn(e).J({index:"userMutationsIndex",range:r},((s,i,o)=>{t=!1,o.done()})).next((()=>t))}addMutationBatch(e,t,r,s){const i=es(e),o=Cn(e);return o.add({}).next((c=>{ee(typeof c=="number");const l=new zl(c,t,r,s),u=(function(_,v,x){const T=x.baseMutations.map((j=>sa(_.ct,j))),C=x.mutations.map((j=>sa(_.ct,j)));return{userId:v,batchId:x.batchId,localWriteTimeMs:x.localWriteTime.toMillis(),baseMutations:T,mutations:C}})(this.serializer,this.userId,l),d=[];let m=new Te(((g,_)=>ue(g.canonicalString(),_.canonicalString())));for(const g of s){const _=Ip(this.userId,g.key.path,c);m=m.add(g.key.path.popLast()),d.push(o.put(u)),d.push(i.put(_,AT))}return m.forEach((g=>{d.push(this.indexManager.addToCollectionParentIndex(e,g))})),e.addOnCommittedListener((()=>{this.Fn[c]=l.keys()})),k.waitFor(d).next((()=>l))}))}lookupMutationBatch(e,t){return Cn(e).get(t).next((r=>r?(ee(r.userId===this.userId),mr(this.serializer,r)):null))}Mn(e,t){return this.Fn[t]?k.resolve(this.Fn[t]):this.lookupMutationBatch(e,t).next((r=>{if(r){const s=r.keys();return this.Fn[t]=s,s}return null}))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,s=IDBKeyRange.lowerBound([this.userId,r]);let i=null;return Cn(e).J({index:"userMutationsIndex",range:s},((o,c,l)=>{c.userId===this.userId&&(ee(c.batchId>=r),i=mr(this.serializer,c)),l.done()})).next((()=>i))}getHighestUnacknowledgedBatchId(e){const t=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]);let r=-1;return Cn(e).J({index:"userMutationsIndex",range:t,reverse:!0},((s,i,o)=>{r=i.batchId,o.done()})).next((()=>r))}getAllMutationBatches(e){const t=IDBKeyRange.bound([this.userId,-1],[this.userId,Number.POSITIVE_INFINITY]);return Cn(e).U("userMutationsIndex",t).next((r=>r.map((s=>mr(this.serializer,s)))))}getAllMutationBatchesAffectingDocumentKey(e,t){const r=Vo(this.userId,t.path),s=IDBKeyRange.lowerBound(r),i=[];return es(e).J({range:s},((o,c,l)=>{const[u,d,m]=o,g=Yt(d);if(u===this.userId&&t.path.isEqual(g))return Cn(e).get(m).next((_=>{if(!_)throw Y();ee(_.userId===this.userId),i.push(mr(this.serializer,_))}));l.done()})).next((()=>i))}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Te(ue);const s=[];return t.forEach((i=>{const o=Vo(this.userId,i.path),c=IDBKeyRange.lowerBound(o),l=es(e).J({range:c},((u,d,m)=>{const[g,_,v]=u,x=Yt(_);g===this.userId&&i.path.isEqual(x)?r=r.add(v):m.done()}));s.push(l)})),k.waitFor(s).next((()=>this.xn(e,r)))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,s=r.length+1,i=Vo(this.userId,r),o=IDBKeyRange.lowerBound(i);let c=new Te(ue);return es(e).J({range:o},((l,u,d)=>{const[m,g,_]=l,v=Yt(g);m===this.userId&&r.isPrefixOf(v)?v.length===s&&(c=c.add(_)):d.done()})).next((()=>this.xn(e,c)))}xn(e,t){const r=[],s=[];return t.forEach((i=>{s.push(Cn(e).get(i).next((o=>{if(o===null)throw Y();ee(o.userId===this.userId),r.push(mr(this.serializer,o))})))})),k.waitFor(s).next((()=>r))}removeMutationBatch(e,t){return vg(e._e,this.userId,t).next((r=>(e.addOnCommittedListener((()=>{this.On(t.batchId)})),k.forEach(r,(s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))))}On(e){delete this.Fn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next((t=>{if(!t)return k.resolve();const r=IDBKeyRange.lowerBound((function(o){return[o]})(this.userId)),s=[];return es(e).J({range:r},((i,o,c)=>{if(i[0]===this.userId){const l=Yt(i[1]);s.push(l)}else c.done()})).next((()=>{ee(s.length===0)}))}))}containsKey(e,t){return wg(e,this.userId,t)}Nn(e){return Ig(e).get(this.userId).next((t=>t||{userId:this.userId,lastAcknowledgedBatchId:-1,lastStreamToken:""}))}}function wg(n,e,t){const r=Vo(e,t.path),s=r[1],i=IDBKeyRange.lowerBound(r);let o=!1;return es(n).J({range:i,H:!0},((c,l,u)=>{const[d,m,g]=c;d===e&&m===s&&(o=!0),u.done()})).next((()=>o))}function Cn(n){return et(n,"mutations")}function es(n){return et(n,"documentMutations")}function Ig(n){return et(n,"mutationQueues")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nr{constructor(e){this.Ln=e}next(){return this.Ln+=2,this.Ln}static Bn(){return new Nr(0)}static kn(){return new Nr(-1)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gb{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.qn(e).next((t=>{const r=new Nr(t.highestTargetId);return t.highestTargetId=r.next(),this.Qn(e,t).next((()=>t.highestTargetId))}))}getLastRemoteSnapshotVersion(e){return this.qn(e).next((t=>ne.fromTimestamp(new De(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds))))}getHighestSequenceNumber(e){return this.qn(e).next((t=>t.highestListenSequenceNumber))}setTargetsMetadata(e,t,r){return this.qn(e).next((s=>(s.highestListenSequenceNumber=t,r&&(s.lastRemoteSnapshotVersion=r.toTimestamp()),t>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=t),this.Qn(e,s))))}addTargetData(e,t){return this.Kn(e,t).next((()=>this.qn(e).next((r=>(r.targetCount+=1,this.$n(t,r),this.Qn(e,r))))))}updateTargetData(e,t){return this.Kn(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next((()=>Hr(e).delete(t.targetId))).next((()=>this.qn(e))).next((r=>(ee(r.targetCount>0),r.targetCount-=1,this.Qn(e,r))))}removeTargets(e,t,r){let s=0;const i=[];return Hr(e).J(((o,c)=>{const l=oi(c);l.sequenceNumber<=t&&r.get(l.targetId)===null&&(s++,i.push(this.removeTargetData(e,l)))})).next((()=>k.waitFor(i))).next((()=>s))}forEachTarget(e,t){return Hr(e).J(((r,s)=>{const i=oi(s);t(i)}))}qn(e){return af(e).get("targetGlobalKey").next((t=>(ee(t!==null),t)))}Qn(e,t){return af(e).put("targetGlobalKey",t)}Kn(e,t){return Hr(e).put(pg(this.serializer,t))}$n(e,t){let r=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,r=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,r=!0),r}getTargetCount(e){return this.qn(e).next((t=>t.targetCount))}getTargetData(e,t){const r=Sr(t),s=IDBKeyRange.bound([r,Number.NEGATIVE_INFINITY],[r,Number.POSITIVE_INFINITY]);let i=null;return Hr(e).J({range:s,index:"queryTargetsIndex"},((o,c,l)=>{const u=oi(c);Bi(t,u.target)&&(i=u,l.done())})).next((()=>i))}addMatchingKeys(e,t,r){const s=[],i=Mn(e);return t.forEach((o=>{const c=Et(o.path);s.push(i.put({targetId:r,path:c})),s.push(this.referenceDelegate.addReference(e,r,o))})),k.waitFor(s)}removeMatchingKeys(e,t,r){const s=Mn(e);return k.forEach(t,(i=>{const o=Et(i.path);return k.waitFor([s.delete([r,o]),this.referenceDelegate.removeReference(e,r,i)])}))}removeMatchingKeysForTargetId(e,t){const r=Mn(e),s=IDBKeyRange.bound([t],[t+1],!1,!0);return r.delete(s)}getMatchingKeysForTargetId(e,t){const r=IDBKeyRange.bound([t],[t+1],!1,!0),s=Mn(e);let i=fe();return s.J({range:r,H:!0},((o,c,l)=>{const u=Yt(o[1]),d=new W(u);i=i.add(d)})).next((()=>i))}containsKey(e,t){const r=Et(t.path),s=IDBKeyRange.bound([r],[mp(r)],!1,!0);let i=0;return Mn(e).J({index:"documentTargetsIndex",H:!0,range:s},(([o,c],l,u)=>{o!==0&&(i++,u.done())})).next((()=>i>0))}ot(e,t){return Hr(e).get(t).next((r=>r?oi(r):null))}}function Hr(n){return et(n,"targets")}function af(n){return et(n,"targetGlobal")}function Mn(n){return et(n,"targetDocuments")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cf([n,e],[t,r]){const s=ue(n,t);return s===0?ue(e,r):s}class Kb{constructor(e){this.Un=e,this.buffer=new Te(cf),this.Wn=0}Gn(){return++this.Wn}zn(e){const t=[e,this.Gn()];if(this.buffer.size<this.Un)this.buffer=this.buffer.add(t);else{const r=this.buffer.last();cf(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}}class Wb{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.jn=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Hn(6e4)}stop(){this.jn&&(this.jn.cancel(),this.jn=null)}get started(){return this.jn!==null}Hn(e){B("LruGarbageCollector",`Garbage collection scheduled in ${e}ms`),this.jn=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.jn=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Xn(t)?B("LruGarbageCollector","Ignoring IndexedDB error during garbage collection: ",t):await Yn(t)}await this.Hn(3e5)}))}}class Hb{constructor(e,t){this.Jn=e,this.params=t}calculateTargetCount(e,t){return this.Jn.Yn(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return k.resolve(Rt.oe);const r=new Kb(t);return this.Jn.forEachTarget(e,(s=>r.zn(s.sequenceNumber))).next((()=>this.Jn.Zn(e,(s=>r.zn(s))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.Jn.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Jn.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(B("LruGarbageCollector","Garbage collection skipped; disabled"),k.resolve(of)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(B("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),of):this.Xn(e,t)))}getCacheSize(e){return this.Jn.getCacheSize(e)}Xn(e,t){let r,s,i,o,c,l,u;const d=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((m=>(m>this.params.maximumSequenceNumbersToCollect?(B("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${m}`),s=this.params.maximumSequenceNumbersToCollect):s=m,o=Date.now(),this.nthSequenceNumber(e,s)))).next((m=>(r=m,c=Date.now(),this.removeTargets(e,r,t)))).next((m=>(i=m,l=Date.now(),this.removeOrphanedDocuments(e,r)))).next((m=>(u=Date.now(),Yr()<=me.DEBUG&&B("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-d}ms
	Determined least recently used ${s} in `+(c-o)+`ms
	Removed ${i} targets in `+(l-c)+`ms
	Removed ${m} documents in `+(u-l)+`ms
Total Duration: ${u-d}ms`),k.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:m}))))}}function Qb(n,e){return new Hb(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jb{constructor(e,t){this.db=e,this.garbageCollector=Qb(this,t)}Yn(e){const t=this.er(e);return this.db.getTargetCache().getTargetCount(e).next((r=>t.next((s=>r+s))))}er(e){let t=0;return this.Zn(e,(r=>{t++})).next((()=>t))}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}Zn(e,t){return this.tr(e,((r,s)=>t(s)))}addReference(e,t,r){return Io(e,r)}removeReference(e,t,r){return Io(e,r)}removeTargets(e,t,r){return this.db.getTargetCache().removeTargets(e,t,r)}markPotentiallyOrphaned(e,t){return Io(e,t)}nr(e,t){return(function(s,i){let o=!1;return Ig(s).Y((c=>wg(s,c,i).next((l=>(l&&(o=!0),k.resolve(!l)))))).next((()=>o))})(e,t)}removeOrphanedDocuments(e,t){const r=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[];let i=0;return this.tr(e,((o,c)=>{if(c<=t){const l=this.nr(e,o).next((u=>{if(!u)return i++,r.getEntry(e,o).next((()=>(r.removeEntry(o,ne.min()),Mn(e).delete((function(m){return[0,Et(m.path)]})(o)))))}));s.push(l)}})).next((()=>k.waitFor(s))).next((()=>r.apply(e))).next((()=>i))}removeTarget(e,t){const r=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,r)}updateLimboDocument(e,t){return Io(e,t)}tr(e,t){const r=Mn(e);let s,i=Rt.oe;return r.J({index:"documentTargetsIndex"},(([o,c],{path:l,sequenceNumber:u})=>{o===0?(i!==Rt.oe&&t(new W(Yt(s)),i),i=u,s=l):i=Rt.oe})).next((()=>{i!==Rt.oe&&t(new W(Yt(s)),i)}))}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}}function Io(n,e){return Mn(n).put((function(r,s){return{targetId:0,path:Et(r.path),sequenceNumber:s}})(e,n.currentSequenceNumber))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Eg{constructor(){this.changes=new Zn((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,je.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const r=this.changes.get(t);return r!==void 0?k.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yb{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,r){return lr(e).put(r)}removeEntry(e,t,r){return lr(e).delete((function(i,o){const c=i.path.toArray();return[c.slice(0,c.length-2),c[c.length-2],ia(o),c[c.length-1]]})(t,r))}updateMetadata(e,t){return this.getMetadata(e).next((r=>(r.byteSize+=t,this.rr(e,r))))}getEntry(e,t){let r=je.newInvalidDocument(t);return lr(e).J({index:"documentKeyIndex",range:IDBKeyRange.only(Js(t))},((s,i)=>{r=this.ir(t,i)})).next((()=>r))}sr(e,t){let r={size:0,document:je.newInvalidDocument(t)};return lr(e).J({index:"documentKeyIndex",range:IDBKeyRange.only(Js(t))},((s,i)=>{r={document:this.ir(t,i),size:aa(i)}})).next((()=>r))}getEntries(e,t){let r=Vt();return this._r(e,t,((s,i)=>{const o=this.ir(s,i);r=r.insert(s,o)})).next((()=>r))}ar(e,t){let r=Vt(),s=new Ce(W.comparator);return this._r(e,t,((i,o)=>{const c=this.ir(i,o);r=r.insert(i,c),s=s.insert(i,aa(o))})).next((()=>({documents:r,ur:s})))}_r(e,t,r){if(t.isEmpty())return k.resolve();let s=new Te(hf);t.forEach((l=>s=s.add(l)));const i=IDBKeyRange.bound(Js(s.first()),Js(s.last())),o=s.getIterator();let c=o.getNext();return lr(e).J({index:"documentKeyIndex",range:i},((l,u,d)=>{const m=W.fromSegments([...u.prefixPath,u.collectionGroup,u.documentId]);for(;c&&hf(c,m)<0;)r(c,null),c=o.getNext();c&&c.isEqual(m)&&(r(c,u),c=o.hasNext()?o.getNext():null),c?d.$(Js(c)):d.done()})).next((()=>{for(;c;)r(c,null),c=o.hasNext()?o.getNext():null}))}getDocumentsMatchingQuery(e,t,r,s,i){const o=t.path,c=[o.popLast().toArray(),o.lastSegment(),ia(r.readTime),r.documentKey.path.isEmpty()?"":r.documentKey.path.lastSegment()],l=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return lr(e).U(IDBKeyRange.bound(c,l,!0)).next((u=>{i==null||i.incrementDocumentReadCount(u.length);let d=Vt();for(const m of u){const g=this.ir(W.fromSegments(m.prefixPath.concat(m.collectionGroup,m.documentId)),m);g.isFoundDocument()&&(qi(t,g)||s.has(g.key))&&(d=d.insert(g.key,g))}return d}))}getAllFromCollectionGroup(e,t,r,s){let i=Vt();const o=uf(t,r),c=uf(t,Lt.max());return lr(e).J({index:"collectionGroupIndex",range:IDBKeyRange.bound(o,c,!0)},((l,u,d)=>{const m=this.ir(W.fromSegments(u.prefixPath.concat(u.collectionGroup,u.documentId)),u);i=i.insert(m.key,m),i.size===s&&d.done()})).next((()=>i))}newChangeBuffer(e){return new Xb(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next((t=>t.byteSize))}getMetadata(e){return lf(e).get("remoteDocumentGlobalKey").next((t=>(ee(!!t),t)))}rr(e,t){return lf(e).put("remoteDocumentGlobalKey",t)}ir(e,t){if(t){const r=Ob(this.serializer,t);if(!(r.isNoDocument()&&r.version.isEqual(ne.min())))return r}return je.newInvalidDocument(e)}}function Tg(n){return new Yb(n)}class Xb extends Eg{constructor(e,t){super(),this.cr=e,this.trackRemovals=t,this.lr=new Zn((r=>r.toString()),((r,s)=>r.isEqual(s)))}applyChanges(e){const t=[];let r=0,s=new Te(((i,o)=>ue(i.canonicalString(),o.canonicalString())));return this.changes.forEach(((i,o)=>{const c=this.lr.get(i);if(t.push(this.cr.removeEntry(e,i,c.readTime)),o.isValidDocument()){const l=Hd(this.cr.serializer,o);s=s.add(i.path.popLast());const u=aa(l);r+=u-c.size,t.push(this.cr.addEntry(e,i,l))}else if(r-=c.size,this.trackRemovals){const l=Hd(this.cr.serializer,o.convertToNoDocument(ne.min()));t.push(this.cr.addEntry(e,i,l))}})),s.forEach((i=>{t.push(this.cr.indexManager.addToCollectionParentIndex(e,i))})),t.push(this.cr.updateMetadata(e,r)),k.waitFor(t)}getFromCache(e,t){return this.cr.sr(e,t).next((r=>(this.lr.set(t,{size:r.size,readTime:r.document.readTime}),r.document)))}getAllFromCache(e,t){return this.cr.ar(e,t).next((({documents:r,ur:s})=>(s.forEach(((i,o)=>{this.lr.set(i,{size:o,readTime:r.get(i).readTime})})),r)))}}function lf(n){return et(n,"remoteDocumentGlobal")}function lr(n){return et(n,"remoteDocumentsV14")}function Js(n){const e=n.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function uf(n,e){const t=e.documentKey.path.toArray();return[n,ia(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function hf(n,e){const t=n.path.toArray(),r=e.path.toArray();let s=0;for(let i=0;i<t.length-2&&i<r.length-2;++i)if(s=ue(t[i],r[i]),s)return s;return s=ue(t.length,r.length),s||(s=ue(t[t.length-2],r[r.length-2]),s||ue(t[t.length-1],r[r.length-1]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zb{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bg{constructor(e,t,r,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((s=>(r=s,this.remoteDocumentCache.getEntry(e,t)))).next((s=>(r!==null&&fi(r.mutation,s,St.empty(),De.now()),s)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,fe()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=fe()){const s=Xt();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,r).next((i=>{let o=si();return i.forEach(((c,l)=>{o=o.insert(c,l.overlayedDocument)})),o}))))}getOverlayedDocuments(e,t){const r=Xt();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,fe())))}populateOverlays(e,t,r){const s=[];return r.forEach((i=>{t.has(i)||s.push(i)})),this.documentOverlayCache.getOverlays(e,s).next((i=>{i.forEach(((o,c)=>{t.set(o,c)}))}))}computeViews(e,t,r,s){let i=Vt();const o=di(),c=(function(){return di()})();return t.forEach(((l,u)=>{const d=r.get(u.key);s.has(u.key)&&(d===void 0||d.mutation instanceof vn)?i=i.insert(u.key,u):d!==void 0?(o.set(u.key,d.mutation.getFieldMask()),fi(d.mutation,u,d.mutation.getFieldMask(),De.now())):o.set(u.key,St.empty())})),this.recalculateAndSaveOverlays(e,i).next((l=>(l.forEach(((u,d)=>o.set(u,d))),t.forEach(((u,d)=>{var m;return c.set(u,new Zb(d,(m=o.get(u))!==null&&m!==void 0?m:null))})),c)))}recalculateAndSaveOverlays(e,t){const r=di();let s=new Ce(((o,c)=>o-c)),i=fe();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((o=>{for(const c of o)c.keys().forEach((l=>{const u=t.get(l);if(u===null)return;let d=r.get(l)||St.empty();d=c.applyToLocalView(u,d),r.set(l,d);const m=(s.get(c.batchId)||fe()).add(l);s=s.insert(c.batchId,m)}))})).next((()=>{const o=[],c=s.getReverseIterator();for(;c.hasNext();){const l=c.getNext(),u=l.key,d=l.value,m=Gp();d.forEach((g=>{if(!i.has(g)){const _=Xp(t.get(g),r.get(g));_!==null&&m.set(g,_),i=i.add(g)}})),o.push(this.documentOverlayCache.saveOverlays(e,u,m))}return k.waitFor(o)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,s){return(function(o){return W.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):jp(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,s):this.getDocumentsMatchingCollectionQuery(e,t,r,s)}getNextDocuments(e,t,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,s).next((i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,s-i.size):k.resolve(Xt());let c=-1,l=i;return o.next((u=>k.forEach(u,((d,m)=>(c<m.largestBatchId&&(c=m.largestBatchId),i.get(d)?k.resolve():this.remoteDocumentCache.getEntry(e,d).next((g=>{l=l.insert(d,g)}))))).next((()=>this.populateOverlays(e,u,i))).next((()=>this.computeViews(e,l,u,fe()))).next((d=>({batchId:c,changes:zp(d)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new W(t)).next((r=>{let s=si();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,s){const i=t.collectionGroup;let o=si();return this.indexManager.getCollectionParents(e,i).next((c=>k.forEach(c,(l=>{const u=(function(m,g){return new As(g,null,m.explicitOrderBy.slice(),m.filters.slice(),m.limit,m.limitType,m.startAt,m.endAt)})(t,l.child(i));return this.getDocumentsMatchingCollectionQuery(e,u,r,s).next((d=>{d.forEach(((m,g)=>{o=o.insert(m,g)}))}))})).next((()=>o))))}getDocumentsMatchingCollectionQuery(e,t,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s)))).next((o=>{i.forEach(((l,u)=>{const d=u.getKey();o.get(d)===null&&(o=o.insert(d,je.newInvalidDocument(d)))}));let c=si();return o.forEach(((l,u)=>{const d=i.get(l);d!==void 0&&fi(d.mutation,u,St.empty(),De.now()),qi(t,u)&&(c=c.insert(l,u))})),c}))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class e0{constructor(e){this.serializer=e,this.hr=new Map,this.Pr=new Map}getBundleMetadata(e,t){return k.resolve(this.hr.get(t))}saveBundleMetadata(e,t){return this.hr.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:Tt(s.createTime)}})(t)),k.resolve()}getNamedQuery(e,t){return k.resolve(this.Pr.get(t))}saveNamedQuery(e,t){return this.Pr.set(t.name,(function(s){return{name:s.name,query:gg(s.bundledQuery),readTime:Tt(s.readTime)}})(t)),k.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class t0{constructor(){this.overlays=new Ce(W.comparator),this.Ir=new Map}getOverlay(e,t){return k.resolve(this.overlays.get(t))}getOverlays(e,t){const r=Xt();return k.forEach(t,(s=>this.getOverlay(e,s).next((i=>{i!==null&&r.set(s,i)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((s,i)=>{this.ht(e,t,i)})),k.resolve()}removeOverlaysForBatchId(e,t,r){const s=this.Ir.get(r);return s!==void 0&&(s.forEach((i=>this.overlays=this.overlays.remove(i))),this.Ir.delete(r)),k.resolve()}getOverlaysForCollection(e,t,r){const s=Xt(),i=t.length+1,o=new W(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){const l=c.getNext().value,u=l.getKey();if(!t.isPrefixOf(u.path))break;u.path.length===i&&l.largestBatchId>r&&s.set(l.getKey(),l)}return k.resolve(s)}getOverlaysForCollectionGroup(e,t,r,s){let i=new Ce(((u,d)=>u-d));const o=this.overlays.getIterator();for(;o.hasNext();){const u=o.getNext().value;if(u.getKey().getCollectionGroup()===t&&u.largestBatchId>r){let d=i.get(u.largestBatchId);d===null&&(d=Xt(),i=i.insert(u.largestBatchId,d)),d.set(u.getKey(),u)}}const c=Xt(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach(((u,d)=>c.set(u,d))),!(c.size()>=s)););return k.resolve(c)}ht(e,t,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.Ir.get(s.largestBatchId).delete(r.key);this.Ir.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Kl(t,r));let i=this.Ir.get(t);i===void 0&&(i=fe(),this.Ir.set(t,i)),this.Ir.set(t,i.add(r.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class n0{constructor(){this.sessionToken=Ge.EMPTY_BYTE_STRING}getSessionToken(e){return k.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,k.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xl{constructor(){this.Tr=new Te(tt.Er),this.dr=new Te(tt.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(e,t){const r=new tt(e,t);this.Tr=this.Tr.add(r),this.dr=this.dr.add(r)}Rr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Vr(new tt(e,t))}mr(e,t){e.forEach((r=>this.removeReference(r,t)))}gr(e){const t=new W(new we([])),r=new tt(t,e),s=new tt(t,e+1),i=[];return this.dr.forEachInRange([r,s],(o=>{this.Vr(o),i.push(o.key)})),i}pr(){this.Tr.forEach((e=>this.Vr(e)))}Vr(e){this.Tr=this.Tr.delete(e),this.dr=this.dr.delete(e)}yr(e){const t=new W(new we([])),r=new tt(t,e),s=new tt(t,e+1);let i=fe();return this.dr.forEachInRange([r,s],(o=>{i=i.add(o.key)})),i}containsKey(e){const t=new tt(e,0),r=this.Tr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}}class tt{constructor(e,t){this.key=e,this.wr=t}static Er(e,t){return W.comparator(e.key,t.key)||ue(e.wr,t.wr)}static Ar(e,t){return ue(e.wr,t.wr)||W.comparator(e.key,t.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class r0{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.Sr=1,this.br=new Te(tt.Er)}checkEmpty(e){return k.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,s){const i=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new zl(i,t,r,s);this.mutationQueue.push(o);for(const c of s)this.br=this.br.add(new tt(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return k.resolve(o)}lookupMutationBatch(e,t){return k.resolve(this.Dr(t))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,s=this.vr(r),i=s<0?0:s;return k.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return k.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(e){return k.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const r=new tt(t,0),s=new tt(t,Number.POSITIVE_INFINITY),i=[];return this.br.forEachInRange([r,s],(o=>{const c=this.Dr(o.wr);i.push(c)})),k.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Te(ue);return t.forEach((s=>{const i=new tt(s,0),o=new tt(s,Number.POSITIVE_INFINITY);this.br.forEachInRange([i,o],(c=>{r=r.add(c.wr)}))})),k.resolve(this.Cr(r))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,s=r.length+1;let i=r;W.isDocumentKey(i)||(i=i.child(""));const o=new tt(new W(i),0);let c=new Te(ue);return this.br.forEachWhile((l=>{const u=l.key.path;return!!r.isPrefixOf(u)&&(u.length===s&&(c=c.add(l.wr)),!0)}),o),k.resolve(this.Cr(c))}Cr(e){const t=[];return e.forEach((r=>{const s=this.Dr(r);s!==null&&t.push(s)})),t}removeMutationBatch(e,t){ee(this.Fr(t.batchId,"removed")===0),this.mutationQueue.shift();let r=this.br;return k.forEach(t.mutations,(s=>{const i=new tt(s.key,t.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)})).next((()=>{this.br=r}))}On(e){}containsKey(e,t){const r=new tt(t,0),s=this.br.firstAfterOrEqual(r);return k.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,k.resolve()}Fr(e,t){return this.vr(e)}vr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Dr(e){const t=this.vr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class s0{constructor(e){this.Mr=e,this.docs=(function(){return new Ce(W.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const r=t.key,s=this.docs.get(r),i=s?s.size:0,o=this.Mr(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const r=this.docs.get(t);return k.resolve(r?r.document.mutableCopy():je.newInvalidDocument(t))}getEntries(e,t){let r=Vt();return t.forEach((s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():je.newInvalidDocument(s))})),k.resolve(r)}getDocumentsMatchingQuery(e,t,r,s){let i=Vt();const o=t.path,c=new W(o.child("")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){const{key:u,value:{document:d}}=l.getNext();if(!o.isPrefixOf(u.path))break;u.path.length>o.length+1||Ol(gp(d),r)<=0||(s.has(d.key)||qi(t,d))&&(i=i.insert(d.key,d.mutableCopy()))}return k.resolve(i)}getAllFromCollectionGroup(e,t,r,s){Y()}Or(e,t){return k.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new i0(this)}getSize(e){return k.resolve(this.size)}}class i0 extends Eg{constructor(e){super(),this.cr=e}applyChanges(e){const t=[];return this.changes.forEach(((r,s)=>{s.isValidDocument()?t.push(this.cr.addEntry(e,s)):this.cr.removeEntry(r)})),k.waitFor(t)}getFromCache(e,t){return this.cr.getEntry(e,t)}getAllFromCache(e,t){return this.cr.getEntries(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class o0{constructor(e){this.persistence=e,this.Nr=new Zn((t=>Sr(t)),Bi),this.lastRemoteSnapshotVersion=ne.min(),this.highestTargetId=0,this.Lr=0,this.Br=new Xl,this.targetCount=0,this.kr=Nr.Bn()}forEachTarget(e,t){return this.Nr.forEach(((r,s)=>t(s))),k.resolve()}getLastRemoteSnapshotVersion(e){return k.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return k.resolve(this.Lr)}allocateTargetId(e){return this.highestTargetId=this.kr.next(),k.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Lr&&(this.Lr=t),k.resolve()}Kn(e){this.Nr.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.kr=new Nr(t),this.highestTargetId=t),e.sequenceNumber>this.Lr&&(this.Lr=e.sequenceNumber)}addTargetData(e,t){return this.Kn(t),this.targetCount+=1,k.resolve()}updateTargetData(e,t){return this.Kn(t),k.resolve()}removeTargetData(e,t){return this.Nr.delete(t.target),this.Br.gr(t.targetId),this.targetCount-=1,k.resolve()}removeTargets(e,t,r){let s=0;const i=[];return this.Nr.forEach(((o,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.Nr.delete(o),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)})),k.waitFor(i).next((()=>s))}getTargetCount(e){return k.resolve(this.targetCount)}getTargetData(e,t){const r=this.Nr.get(t)||null;return k.resolve(r)}addMatchingKeys(e,t,r){return this.Br.Rr(t,r),k.resolve()}removeMatchingKeys(e,t,r){this.Br.mr(t,r);const s=this.persistence.referenceDelegate,i=[];return s&&t.forEach((o=>{i.push(s.markPotentiallyOrphaned(e,o))})),k.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.Br.gr(t),k.resolve()}getMatchingKeysForTargetId(e,t){const r=this.Br.yr(t);return k.resolve(r)}containsKey(e,t){return k.resolve(this.Br.containsKey(t))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xg{constructor(e,t){this.qr={},this.overlays={},this.Qr=new Rt(0),this.Kr=!1,this.Kr=!0,this.$r=new n0,this.referenceDelegate=e(this),this.Ur=new o0(this),this.indexManager=new qb,this.remoteDocumentCache=(function(s){return new s0(s)})((r=>this.referenceDelegate.Wr(r))),this.serializer=new mg(t),this.Gr=new e0(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new t0,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.qr[e.toKey()];return r||(r=new r0(t,this.referenceDelegate),this.qr[e.toKey()]=r),r}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(e,t,r){B("MemoryPersistence","Starting transaction:",e);const s=new a0(this.Qr.next());return this.referenceDelegate.zr(),r(s).next((i=>this.referenceDelegate.jr(s).next((()=>i)))).toPromise().then((i=>(s.raiseOnCommittedEvent(),i)))}Hr(e,t){return k.or(Object.values(this.qr).map((r=>()=>r.containsKey(e,t))))}}class a0 extends yp{constructor(e){super(),this.currentSequenceNumber=e}}class Ca{constructor(e){this.persistence=e,this.Jr=new Xl,this.Yr=null}static Zr(e){return new Ca(e)}get Xr(){if(this.Yr)return this.Yr;throw Y()}addReference(e,t,r){return this.Jr.addReference(r,t),this.Xr.delete(r.toString()),k.resolve()}removeReference(e,t,r){return this.Jr.removeReference(r,t),this.Xr.add(r.toString()),k.resolve()}markPotentiallyOrphaned(e,t){return this.Xr.add(t.toString()),k.resolve()}removeTarget(e,t){this.Jr.gr(t.targetId).forEach((s=>this.Xr.add(s.toString())));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((s=>{s.forEach((i=>this.Xr.add(i.toString())))})).next((()=>r.removeTargetData(e,t)))}zr(){this.Yr=new Set}jr(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return k.forEach(this.Xr,(r=>{const s=W.fromPath(r);return this.ei(e,s).next((i=>{i||t.removeEntry(s,ne.min())}))})).next((()=>(this.Yr=null,t.apply(e))))}updateLimboDocument(e,t){return this.ei(e,t).next((r=>{r?this.Xr.delete(t.toString()):this.Xr.add(t.toString())}))}Wr(e){return 0}ei(e,t){return k.or([()=>k.resolve(this.Jr.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Hr(e,t)])}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class c0{constructor(e){this.serializer=e}O(e,t,r,s){const i=new Ea("createOrUpgrade",t);r<1&&s>=1&&((function(l){l.createObjectStore("owner")})(e),(function(l){l.createObjectStore("mutationQueues",{keyPath:"userId"}),l.createObjectStore("mutations",{keyPath:"batchId",autoIncrement:!0}).createIndex("userMutationsIndex",bd,{unique:!0}),l.createObjectStore("documentMutations")})(e),df(e),(function(l){l.createObjectStore("remoteDocuments")})(e));let o=k.resolve();return r<3&&s>=3&&(r!==0&&((function(l){l.deleteObjectStore("targetDocuments"),l.deleteObjectStore("targets"),l.deleteObjectStore("targetGlobal")})(e),df(e)),o=o.next((()=>(function(l){const u=l.store("targetGlobal"),d={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:ne.min().toTimestamp(),targetCount:0};return u.put("targetGlobalKey",d)})(i)))),r<4&&s>=4&&(r!==0&&(o=o.next((()=>(function(l,u){return u.store("mutations").U().next((d=>{l.deleteObjectStore("mutations"),l.createObjectStore("mutations",{keyPath:"batchId",autoIncrement:!0}).createIndex("userMutationsIndex",bd,{unique:!0});const m=u.store("mutations"),g=d.map((_=>m.put(_)));return k.waitFor(g)}))})(e,i)))),o=o.next((()=>{(function(l){l.createObjectStore("clientMetadata",{keyPath:"clientId"})})(e)}))),r<5&&s>=5&&(o=o.next((()=>this.ni(i)))),r<6&&s>=6&&(o=o.next((()=>((function(l){l.createObjectStore("remoteDocumentGlobal")})(e),this.ri(i))))),r<7&&s>=7&&(o=o.next((()=>this.ii(i)))),r<8&&s>=8&&(o=o.next((()=>this.si(e,i)))),r<9&&s>=9&&(o=o.next((()=>{(function(l){l.objectStoreNames.contains("remoteDocumentChanges")&&l.deleteObjectStore("remoteDocumentChanges")})(e)}))),r<10&&s>=10&&(o=o.next((()=>this.oi(i)))),r<11&&s>=11&&(o=o.next((()=>{(function(l){l.createObjectStore("bundles",{keyPath:"bundleId"})})(e),(function(l){l.createObjectStore("namedQueries",{keyPath:"name"})})(e)}))),r<12&&s>=12&&(o=o.next((()=>{(function(l){const u=l.createObjectStore("documentOverlays",{keyPath:jT});u.createIndex("collectionPathOverlayIndex",FT,{unique:!1}),u.createIndex("collectionGroupOverlayIndex",UT,{unique:!1})})(e)}))),r<13&&s>=13&&(o=o.next((()=>(function(l){const u=l.createObjectStore("remoteDocumentsV14",{keyPath:RT});u.createIndex("documentKeyIndex",ST),u.createIndex("collectionGroupIndex",PT)})(e))).next((()=>this._i(e,i))).next((()=>e.deleteObjectStore("remoteDocuments")))),r<14&&s>=14&&(o=o.next((()=>this.ai(e,i)))),r<15&&s>=15&&(o=o.next((()=>(function(l){l.createObjectStore("indexConfiguration",{keyPath:"indexId",autoIncrement:!0}).createIndex("collectionGroupIndex","collectionGroup",{unique:!1}),l.createObjectStore("indexState",{keyPath:VT}).createIndex("sequenceNumberIndex",OT,{unique:!1}),l.createObjectStore("indexEntries",{keyPath:MT}).createIndex("documentKeyIndex",LT,{unique:!1})})(e)))),r<16&&s>=16&&(o=o.next((()=>{t.objectStore("indexState").clear()})).next((()=>{t.objectStore("indexEntries").clear()}))),r<17&&s>=17&&(o=o.next((()=>{(function(l){l.createObjectStore("globals",{keyPath:"name"})})(e)}))),o}ri(e){let t=0;return e.store("remoteDocuments").J(((r,s)=>{t+=aa(s)})).next((()=>{const r={byteSize:t};return e.store("remoteDocumentGlobal").put("remoteDocumentGlobalKey",r)}))}ni(e){const t=e.store("mutationQueues"),r=e.store("mutations");return t.U().next((s=>k.forEach(s,(i=>{const o=IDBKeyRange.bound([i.userId,-1],[i.userId,i.lastAcknowledgedBatchId]);return r.U("userMutationsIndex",o).next((c=>k.forEach(c,(l=>{ee(l.userId===i.userId);const u=mr(this.serializer,l);return vg(e,i.userId,u).next((()=>{}))}))))}))))}ii(e){const t=e.store("targetDocuments"),r=e.store("remoteDocuments");return e.store("targetGlobal").get("targetGlobalKey").next((s=>{const i=[];return r.J(((o,c)=>{const l=new we(o),u=(function(m){return[0,Et(m)]})(l);i.push(t.get(u).next((d=>d?k.resolve():(m=>t.put({targetId:0,path:Et(m),sequenceNumber:s.highestListenSequenceNumber}))(l))))})).next((()=>k.waitFor(i)))}))}si(e,t){e.createObjectStore("collectionParents",{keyPath:DT});const r=t.store("collectionParents"),s=new Yl,i=o=>{if(s.add(o)){const c=o.lastSegment(),l=o.popLast();return r.put({collectionId:c,parent:Et(l)})}};return t.store("remoteDocuments").J({H:!0},((o,c)=>{const l=new we(o);return i(l.popLast())})).next((()=>t.store("documentMutations").J({H:!0},(([o,c,l],u)=>{const d=Yt(c);return i(d.popLast())}))))}oi(e){const t=e.store("targets");return t.J(((r,s)=>{const i=oi(s),o=pg(this.serializer,i);return t.put(o)}))}_i(e,t){const r=t.store("remoteDocuments"),s=[];return r.J(((i,o)=>{const c=t.store("remoteDocumentsV14"),l=(function(m){return m.document?new W(we.fromString(m.document.name).popFirst(5)):m.noDocument?W.fromSegments(m.noDocument.path):m.unknownDocument?W.fromSegments(m.unknownDocument.path):Y()})(o).path.toArray(),u={prefixPath:l.slice(0,l.length-2),collectionGroup:l[l.length-2],documentId:l[l.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};s.push(c.put(u))})).next((()=>k.waitFor(s)))}ai(e,t){const r=t.store("mutations"),s=Tg(this.serializer),i=new xg(Ca.Zr,this.serializer.ct);return r.U().next((o=>{const c=new Map;return o.forEach((l=>{var u;let d=(u=c.get(l.userId))!==null&&u!==void 0?u:fe();mr(this.serializer,l).keys().forEach((m=>d=d.add(m))),c.set(l.userId,d)})),k.forEach(c,((l,u)=>{const d=new mt(u),m=Sa.lt(this.serializer,d),g=i.getIndexManager(d),_=Pa.lt(d,this.serializer,g,i.referenceDelegate);return new bg(s,_,m,g).recalculateAndSaveOverlaysForDocumentKeys(new Kc(t,Rt.oe),l).next()}))}))}}function df(n){n.createObjectStore("targetDocuments",{keyPath:NT}).createIndex("documentTargetsIndex",kT,{unique:!0}),n.createObjectStore("targets",{keyPath:"targetId"}).createIndex("queryTargetsIndex",CT,{unique:!0}),n.createObjectStore("targetGlobal")}const mc="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.";class Zl{constructor(e,t,r,s,i,o,c,l,u,d,m=17){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=r,this.ui=i,this.window=o,this.document=c,this.ci=u,this.li=d,this.hi=m,this.Qr=null,this.Kr=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Pi=null,this.inForeground=!1,this.Ii=null,this.Ti=null,this.Ei=Number.NEGATIVE_INFINITY,this.di=g=>Promise.resolve(),!Zl.D())throw new z(M.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new Jb(this,s),this.Ai=t+"main",this.serializer=new mg(l),this.Ri=new qn(this.Ai,this.hi,new c0(this.serializer)),this.$r=new Lb,this.Ur=new Gb(this.referenceDelegate,this.serializer),this.remoteDocumentCache=Tg(this.serializer),this.Gr=new Mb,this.window&&this.window.localStorage?this.Vi=this.window.localStorage:(this.Vi=null,d===!1&&$e("IndexedDbPersistence","LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.mi().then((()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new z(M.FAILED_PRECONDITION,mc);return this.fi(),this.gi(),this.pi(),this.runTransaction("getHighestListenSequenceNumber","readonly",(e=>this.Ur.getHighestSequenceNumber(e)))})).then((e=>{this.Qr=new Rt(e,this.ci)})).then((()=>{this.Kr=!0})).catch((e=>(this.Ri&&this.Ri.close(),Promise.reject(e))))}yi(e){return this.di=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ri.L((async t=>{t.newVersion===null&&await e()}))}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.ui.enqueueAndForget((async()=>{this.started&&await this.mi()})))}mi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",(e=>Eo(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next((()=>{if(this.isPrimary)return this.wi(e).next((t=>{t||(this.isPrimary=!1,this.ui.enqueueRetryable((()=>this.di(!1))))}))})).next((()=>this.Si(e))).next((t=>this.isPrimary&&!t?this.bi(e).next((()=>!1)):!!t&&this.Di(e).next((()=>!0)))))).catch((e=>{if(Xn(e))return B("IndexedDbPersistence","Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return B("IndexedDbPersistence","Releasing owner lease after error during lease refresh",e),!1})).then((e=>{this.isPrimary!==e&&this.ui.enqueueRetryable((()=>this.di(e))),this.isPrimary=e}))}wi(e){return Ys(e).get("owner").next((t=>k.resolve(this.vi(t))))}Ci(e){return Eo(e).delete(this.clientId)}async Fi(){if(this.isPrimary&&!this.Mi(this.Ei,18e5)){this.Ei=Date.now();const e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",(t=>{const r=et(t,"clientMetadata");return r.U().next((s=>{const i=this.xi(s,18e5),o=s.filter((c=>i.indexOf(c)===-1));return k.forEach(o,(c=>r.delete(c.clientId))).next((()=>o))}))})).catch((()=>[]));if(this.Vi)for(const t of e)this.Vi.removeItem(this.Oi(t.clientId))}}pi(){this.Ti=this.ui.enqueueAfterDelay("client_metadata_refresh",4e3,(()=>this.mi().then((()=>this.Fi())).then((()=>this.pi()))))}vi(e){return!!e&&e.ownerId===this.clientId}Si(e){return this.li?k.resolve(!0):Ys(e).get("owner").next((t=>{if(t!==null&&this.Mi(t.leaseTimestampMs,5e3)&&!this.Ni(t.ownerId)){if(this.vi(t)&&this.networkEnabled)return!0;if(!this.vi(t)){if(!t.allowTabSynchronization)throw new z(M.FAILED_PRECONDITION,mc);return!1}}return!(!this.networkEnabled||!this.inForeground)||Eo(e).U().next((r=>this.xi(r,5e3).find((s=>{if(this.clientId!==s.clientId){const i=!this.networkEnabled&&s.networkEnabled,o=!this.inForeground&&s.inForeground,c=this.networkEnabled===s.networkEnabled;if(i||o&&c)return!0}return!1}))===void 0))})).next((t=>(this.isPrimary!==t&&B("IndexedDbPersistence",`Client ${t?"is":"is not"} eligible for a primary lease.`),t)))}async shutdown(){this.Kr=!1,this.Li(),this.Ti&&(this.Ti.cancel(),this.Ti=null),this.Bi(),this.ki(),await this.Ri.runTransaction("shutdown","readwrite",["owner","clientMetadata"],(e=>{const t=new Kc(e,Rt.oe);return this.bi(t).next((()=>this.Ci(t)))})),this.Ri.close(),this.qi()}xi(e,t){return e.filter((r=>this.Mi(r.updateTimeMs,t)&&!this.Ni(r.clientId)))}Qi(){return this.runTransaction("getActiveClients","readonly",(e=>Eo(e).U().next((t=>this.xi(t,18e5).map((r=>r.clientId))))))}get started(){return this.Kr}getGlobalsCache(){return this.$r}getMutationQueue(e,t){return Pa.lt(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new zb(e,this.serializer.ct.databaseId)}getDocumentOverlayCache(e){return Sa.lt(this.serializer,e)}getBundleCache(){return this.Gr}runTransaction(e,t,r){B("IndexedDbPersistence","Starting transaction:",e);const s=t==="readonly"?"readonly":"readwrite",i=(function(l){return l===17?qT:l===16?$T:l===15?Ll:l===14?bp:l===13?Tp:l===12?BT:l===11?Ep:void Y()})(this.hi);let o;return this.Ri.runTransaction(e,s,i,(c=>(o=new Kc(c,this.Qr?this.Qr.next():Rt.oe),t==="readwrite-primary"?this.wi(o).next((l=>!!l||this.Si(o))).next((l=>{if(!l)throw $e(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.ui.enqueueRetryable((()=>this.di(!1))),new z(M.FAILED_PRECONDITION,_p);return r(o)})).next((l=>this.Di(o).next((()=>l)))):this.Ki(o).next((()=>r(o)))))).then((c=>(o.raiseOnCommittedEvent(),c)))}Ki(e){return Ys(e).get("owner").next((t=>{if(t!==null&&this.Mi(t.leaseTimestampMs,5e3)&&!this.Ni(t.ownerId)&&!this.vi(t)&&!(this.li||this.allowTabSynchronization&&t.allowTabSynchronization))throw new z(M.FAILED_PRECONDITION,mc)}))}Di(e){const t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return Ys(e).put("owner",t)}static D(){return qn.D()}bi(e){const t=Ys(e);return t.get("owner").next((r=>this.vi(r)?(B("IndexedDbPersistence","Releasing primary lease."),t.delete("owner")):k.resolve()))}Mi(e,t){const r=Date.now();return!(e<r-t)&&(!(e>r)||($e(`Detected an update time that is in the future: ${e} > ${r}`),!1))}fi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Ii=()=>{this.ui.enqueueAndForget((()=>(this.inForeground=this.document.visibilityState==="visible",this.mi())))},this.document.addEventListener("visibilitychange",this.Ii),this.inForeground=this.document.visibilityState==="visible")}Bi(){this.Ii&&(this.document.removeEventListener("visibilitychange",this.Ii),this.Ii=null)}gi(){var e;typeof((e=this.window)===null||e===void 0?void 0:e.addEventListener)=="function"&&(this.Pi=()=>{this.Li();const t=/(?:Version|Mobile)\/1[456]/;vm()&&(navigator.appVersion.match(t)||navigator.userAgent.match(t))&&this.ui.enterRestrictedMode(!0),this.ui.enqueueAndForget((()=>this.shutdown()))},this.window.addEventListener("pagehide",this.Pi))}ki(){this.Pi&&(this.window.removeEventListener("pagehide",this.Pi),this.Pi=null)}Ni(e){var t;try{const r=((t=this.Vi)===null||t===void 0?void 0:t.getItem(this.Oi(e)))!==null;return B("IndexedDbPersistence",`Client '${e}' ${r?"is":"is not"} zombied in LocalStorage`),r}catch(r){return $e("IndexedDbPersistence","Failed to get zombied client id.",r),!1}}Li(){if(this.Vi)try{this.Vi.setItem(this.Oi(this.clientId),String(Date.now()))}catch(e){$e("Failed to set zombie client id.",e)}}qi(){if(this.Vi)try{this.Vi.removeItem(this.Oi(this.clientId))}catch{}}Oi(e){return`firestore_zombie_${this.persistenceKey}_${e}`}}function Ys(n){return et(n,"owner")}function Eo(n){return et(n,"clientMetadata")}function Ag(n,e){let t=n.projectId;return n.isDefaultDatabase||(t+="."+n.database),"firestore/"+e+"/"+t+"/"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eu{constructor(e,t,r,s){this.targetId=e,this.fromCache=t,this.$i=r,this.Ui=s}static Wi(e,t){let r=fe(),s=fe();for(const i of t.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new eu(e,t.fromCache,r,s)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class l0{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rg{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=(function(){return vm()?8:vp(Xe())>0?6:4})()}initialize(e,t){this.Ji=e,this.indexManager=t,this.Gi=!0}getDocumentsMatchingQuery(e,t,r,s){const i={result:null};return this.Yi(e,t).next((o=>{i.result=o})).next((()=>{if(!i.result)return this.Zi(e,t,s,r).next((o=>{i.result=o}))})).next((()=>{if(i.result)return;const o=new l0;return this.Xi(e,t,o).next((c=>{if(i.result=c,this.zi)return this.es(e,t,o,c.size)}))})).next((()=>i.result))}es(e,t,r,s){return r.documentReadCount<this.ji?(Yr()<=me.DEBUG&&B("QueryEngine","SDK will not create cache indexes for query:",Xr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),k.resolve()):(Yr()<=me.DEBUG&&B("QueryEngine","Query:",Xr(t),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.Hi*s?(Yr()<=me.DEBUG&&B("QueryEngine","The SDK decides to create cache indexes for query:",Xr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Mt(t))):k.resolve())}Yi(e,t){if(Ld(t))return k.resolve(null);let r=Mt(t);return this.indexManager.getIndexType(e,r).next((s=>s===0?null:(t.limit!==null&&s===1&&(t=na(t,null,"F"),r=Mt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((i=>{const o=fe(...i);return this.Ji.getDocuments(e,o).next((c=>this.indexManager.getMinOffset(e,r).next((l=>{const u=this.ts(t,c);return this.ns(t,u,o,l.readTime)?this.Yi(e,na(t,null,"F")):this.rs(e,u,t,l)}))))})))))}Zi(e,t,r,s){return Ld(t)||s.isEqual(ne.min())?k.resolve(null):this.Ji.getDocuments(e,r).next((i=>{const o=this.ts(t,i);return this.ns(t,o,r,s)?k.resolve(null):(Yr()<=me.DEBUG&&B("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Xr(t)),this.rs(e,o,t,pp(s,-1)).next((c=>c)))}))}ts(e,t){let r=new Te($p(e));return t.forEach(((s,i)=>{qi(e,i)&&(r=r.add(i))})),r}ns(e,t,r,s){if(e.limit===null)return!1;if(r.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Xi(e,t,r){return Yr()<=me.DEBUG&&B("QueryEngine","Using full collection scan to execute query:",Xr(t)),this.Ji.getDocumentsMatchingQuery(e,t,Lt.min(),r)}rs(e,t,r,s){return this.Ji.getDocumentsMatchingQuery(e,r,s).next((i=>(t.forEach((o=>{i=i.insert(o.key,o)})),i)))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class u0{constructor(e,t,r,s){this.persistence=e,this.ss=t,this.serializer=s,this.os=new Ce(ue),this._s=new Zn((i=>Sr(i)),Bi),this.us=new Map,this.cs=e.getRemoteDocumentCache(),this.Ur=e.getTargetCache(),this.Gr=e.getBundleCache(),this.ls(r)}ls(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new bg(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.os)))}}function Sg(n,e,t,r){return new u0(n,e,t,r)}async function Pg(n,e){const t=Q(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let s;return t.mutationQueue.getAllMutationBatches(r).next((i=>(s=i,t.ls(e),t.mutationQueue.getAllMutationBatches(r)))).next((i=>{const o=[],c=[];let l=fe();for(const u of s){o.push(u.batchId);for(const d of u.mutations)l=l.add(d.key)}for(const u of i){c.push(u.batchId);for(const d of u.mutations)l=l.add(d.key)}return t.localDocuments.getDocuments(r,l).next((u=>({hs:u,removedBatchIds:o,addedBatchIds:c})))}))}))}function h0(n,e){const t=Q(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{const s=e.batch.keys(),i=t.cs.newChangeBuffer({trackRemovals:!0});return(function(c,l,u,d){const m=u.batch,g=m.keys();let _=k.resolve();return g.forEach((v=>{_=_.next((()=>d.getEntry(l,v))).next((x=>{const T=u.docVersions.get(v);ee(T!==null),x.version.compareTo(T)<0&&(m.applyToRemoteDocument(x,u),x.isValidDocument()&&(x.setReadTime(u.commitVersion),d.addEntry(x)))}))})),_.next((()=>c.mutationQueue.removeMutationBatch(l,m)))})(t,r,e,i).next((()=>i.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let l=fe();for(let u=0;u<c.mutationResults.length;++u)c.mutationResults[u].transformResults.length>0&&(l=l.add(c.batch.mutations[u].key));return l})(e)))).next((()=>t.localDocuments.getDocuments(r,s)))}))}function Cg(n){const e=Q(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.Ur.getLastRemoteSnapshotVersion(t)))}function d0(n,e){const t=Q(n),r=e.snapshotVersion;let s=t.os;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{const o=t.cs.newChangeBuffer({trackRemovals:!0});s=t.os;const c=[];e.targetChanges.forEach(((d,m)=>{const g=s.get(m);if(!g)return;c.push(t.Ur.removeMatchingKeys(i,d.removedDocuments,m).next((()=>t.Ur.addMatchingKeys(i,d.addedDocuments,m))));let _=g.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(m)!==null?_=_.withResumeToken(Ge.EMPTY_BYTE_STRING,ne.min()).withLastLimboFreeSnapshotVersion(ne.min()):d.resumeToken.approximateByteSize()>0&&(_=_.withResumeToken(d.resumeToken,r)),s=s.insert(m,_),(function(x,T,C){return x.resumeToken.approximateByteSize()===0||T.snapshotVersion.toMicroseconds()-x.snapshotVersion.toMicroseconds()>=3e8?!0:C.addedDocuments.size+C.modifiedDocuments.size+C.removedDocuments.size>0})(g,_,d)&&c.push(t.Ur.updateTargetData(i,_))}));let l=Vt(),u=fe();if(e.documentUpdates.forEach((d=>{e.resolvedLimboDocuments.has(d)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,d))})),c.push(f0(i,o,e.documentUpdates).next((d=>{l=d.Ps,u=d.Is}))),!r.isEqual(ne.min())){const d=t.Ur.getLastRemoteSnapshotVersion(i).next((m=>t.Ur.setTargetsMetadata(i,i.currentSequenceNumber,r)));c.push(d)}return k.waitFor(c).next((()=>o.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,l,u))).next((()=>l))})).then((i=>(t.os=s,i)))}function f0(n,e,t){let r=fe(),s=fe();return t.forEach((i=>r=r.add(i))),e.getEntries(n,r).next((i=>{let o=Vt();return t.forEach(((c,l)=>{const u=i.get(c);l.isFoundDocument()!==u.isFoundDocument()&&(s=s.add(c)),l.isNoDocument()&&l.version.isEqual(ne.min())?(e.removeEntry(c,l.readTime),o=o.insert(c,l)):!u.isValidDocument()||l.version.compareTo(u.version)>0||l.version.compareTo(u.version)===0&&u.hasPendingWrites?(e.addEntry(l),o=o.insert(c,l)):B("LocalStore","Ignoring outdated watch update for ",c,". Current version:",u.version," Watch version:",l.version)})),{Ps:o,Is:s}}))}function m0(n,e){const t=Q(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=-1),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function ca(n,e){const t=Q(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let s;return t.Ur.getTargetData(r,e).next((i=>i?(s=i,k.resolve(s)):t.Ur.allocateTargetId(r).next((o=>(s=new dn(e,o,"TargetPurposeListen",r.currentSequenceNumber),t.Ur.addTargetData(r,s).next((()=>s)))))))})).then((r=>{const s=t.os.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.os=t.os.insert(r.targetId,r),t._s.set(e,r.targetId)),r}))}async function gs(n,e,t){const r=Q(n),s=r.os.get(e),i=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",i,(o=>r.persistence.referenceDelegate.removeTarget(o,s)))}catch(o){if(!Xn(o))throw o;B("LocalStore",`Failed to update sequence numbers for target ${e}: ${o}`)}r.os=r.os.remove(e),r._s.delete(s.target)}function ol(n,e,t){const r=Q(n);let s=ne.min(),i=fe();return r.persistence.runTransaction("Execute query","readwrite",(o=>(function(l,u,d){const m=Q(l),g=m._s.get(d);return g!==void 0?k.resolve(m.os.get(g)):m.Ur.getTargetData(u,d)})(r,o,Mt(e)).next((c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.Ur.getMatchingKeysForTargetId(o,c.targetId).next((l=>{i=l}))})).next((()=>r.ss.getDocumentsMatchingQuery(o,e,t?s:ne.min(),t?i:fe()))).next((c=>(Dg(r,Bp(e),c),{documents:c,Ts:i})))))}function Ng(n,e){const t=Q(n),r=Q(t.Ur),s=t.os.get(e);return s?Promise.resolve(s.target):t.persistence.runTransaction("Get target data","readonly",(i=>r.ot(i,e).next((o=>o?o.target:null))))}function kg(n,e){const t=Q(n),r=t.us.get(e)||ne.min();return t.persistence.runTransaction("Get new document changes","readonly",(s=>t.cs.getAllFromCollectionGroup(s,e,pp(r,-1),Number.MAX_SAFE_INTEGER))).then((s=>(Dg(t,e,s),s)))}function Dg(n,e,t){let r=n.us.get(e)||ne.min();t.forEach(((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)})),n.us.set(e,r)}function ff(n,e){return`firestore_clients_${n}_${e}`}function mf(n,e,t){let r=`firestore_mutations_${n}_${t}`;return e.isAuthenticated()&&(r+=`_${e.uid}`),r}function pc(n,e){return`firestore_targets_${n}_${e}`}class la{constructor(e,t,r,s){this.user=e,this.batchId=t,this.state=r,this.error=s}static Rs(e,t,r){const s=JSON.parse(r);let i,o=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return o&&s.error&&(o=typeof s.error.message=="string"&&typeof s.error.code=="string",o&&(i=new z(s.error.code,s.error.message))),o?new la(e,t,s.state,i):($e("SharedClientState",`Failed to parse mutation state for ID '${t}': ${r}`),null)}Vs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class mi{constructor(e,t,r){this.targetId=e,this.state=t,this.error=r}static Rs(e,t){const r=JSON.parse(t);let s,i=typeof r=="object"&&["not-current","current","rejected"].indexOf(r.state)!==-1&&(r.error===void 0||typeof r.error=="object");return i&&r.error&&(i=typeof r.error.message=="string"&&typeof r.error.code=="string",i&&(s=new z(r.error.code,r.error.message))),i?new mi(e,r.state,s):($e("SharedClientState",`Failed to parse target state for ID '${e}': ${t}`),null)}Vs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class ua{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static Rs(e,t){const r=JSON.parse(t);let s=typeof r=="object"&&r.activeTargetIds instanceof Array,i=Bl();for(let o=0;s&&o<r.activeTargetIds.length;++o)s=wp(r.activeTargetIds[o]),i=i.add(r.activeTargetIds[o]);return s?new ua(e,i):($e("SharedClientState",`Failed to parse client data for instance '${e}': ${t}`),null)}}class tu{constructor(e,t){this.clientId=e,this.onlineState=t}static Rs(e){const t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new tu(t.clientId,t.onlineState):($e("SharedClientState",`Failed to parse online state: ${e}`),null)}}class al{constructor(){this.activeTargetIds=Bl()}fs(e){this.activeTargetIds=this.activeTargetIds.add(e)}gs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Vs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class gc{constructor(e,t,r,s,i){this.window=e,this.ui=t,this.persistenceKey=r,this.ps=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.ys=this.ws.bind(this),this.Ss=new Ce(ue),this.started=!1,this.bs=[];const o=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.Ds=ff(this.persistenceKey,this.ps),this.vs=(function(l){return`firestore_sequence_number_${l}`})(this.persistenceKey),this.Ss=this.Ss.insert(this.ps,new al),this.Cs=new RegExp(`^firestore_clients_${o}_([^_]*)$`),this.Fs=new RegExp(`^firestore_mutations_${o}_(\\d+)(?:_(.*))?$`),this.Ms=new RegExp(`^firestore_targets_${o}_(\\d+)$`),this.xs=(function(l){return`firestore_online_state_${l}`})(this.persistenceKey),this.Os=(function(l){return`firestore_bundle_loaded_v2_${l}`})(this.persistenceKey),this.window.addEventListener("storage",this.ys)}static D(e){return!(!e||!e.localStorage)}async start(){const e=await this.syncEngine.Qi();for(const r of e){if(r===this.ps)continue;const s=this.getItem(ff(this.persistenceKey,r));if(s){const i=ua.Rs(r,s);i&&(this.Ss=this.Ss.insert(i.clientId,i))}}this.Ns();const t=this.storage.getItem(this.xs);if(t){const r=this.Ls(t);r&&this.Bs(r)}for(const r of this.bs)this.ws(r);this.bs=[],this.window.addEventListener("pagehide",(()=>this.shutdown())),this.started=!0}writeSequenceNumber(e){this.setItem(this.vs,JSON.stringify(e))}getAllActiveQueryTargets(){return this.ks(this.Ss)}isActiveQueryTarget(e){let t=!1;return this.Ss.forEach(((r,s)=>{s.activeTargetIds.has(e)&&(t=!0)})),t}addPendingMutation(e){this.qs(e,"pending")}updateMutationState(e,t,r){this.qs(e,t,r),this.Qs(e)}addLocalQueryTarget(e,t=!0){let r="not-current";if(this.isActiveQueryTarget(e)){const s=this.storage.getItem(pc(this.persistenceKey,e));if(s){const i=mi.Rs(e,s);i&&(r=i.state)}}return t&&this.Ks.fs(e),this.Ns(),r}removeLocalQueryTarget(e){this.Ks.gs(e),this.Ns()}isLocalQueryTarget(e){return this.Ks.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(pc(this.persistenceKey,e))}updateQueryState(e,t,r){this.$s(e,t,r)}handleUserChange(e,t,r){t.forEach((s=>{this.Qs(s)})),this.currentUser=e,r.forEach((s=>{this.addPendingMutation(s)}))}setOnlineState(e){this.Us(e)}notifyBundleLoaded(e){this.Ws(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.ys),this.removeItem(this.Ds),this.started=!1)}getItem(e){const t=this.storage.getItem(e);return B("SharedClientState","READ",e,t),t}setItem(e,t){B("SharedClientState","SET",e,t),this.storage.setItem(e,t)}removeItem(e){B("SharedClientState","REMOVE",e),this.storage.removeItem(e)}ws(e){const t=e;if(t.storageArea===this.storage){if(B("SharedClientState","EVENT",t.key,t.newValue),t.key===this.Ds)return void $e("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.ui.enqueueRetryable((async()=>{if(this.started){if(t.key!==null){if(this.Cs.test(t.key)){if(t.newValue==null){const r=this.Gs(t.key);return this.zs(r,null)}{const r=this.js(t.key,t.newValue);if(r)return this.zs(r.clientId,r)}}else if(this.Fs.test(t.key)){if(t.newValue!==null){const r=this.Hs(t.key,t.newValue);if(r)return this.Js(r)}}else if(this.Ms.test(t.key)){if(t.newValue!==null){const r=this.Ys(t.key,t.newValue);if(r)return this.Zs(r)}}else if(t.key===this.xs){if(t.newValue!==null){const r=this.Ls(t.newValue);if(r)return this.Bs(r)}}else if(t.key===this.vs){const r=(function(i){let o=Rt.oe;if(i!=null)try{const c=JSON.parse(i);ee(typeof c=="number"),o=c}catch(c){$e("SharedClientState","Failed to read sequence number from WebStorage",c)}return o})(t.newValue);r!==Rt.oe&&this.sequenceNumberHandler(r)}else if(t.key===this.Os){const r=this.Xs(t.newValue);await Promise.all(r.map((s=>this.syncEngine.eo(s))))}}}else this.bs.push(t)}))}}get Ks(){return this.Ss.get(this.ps)}Ns(){this.setItem(this.Ds,this.Ks.Vs())}qs(e,t,r){const s=new la(this.currentUser,e,t,r),i=mf(this.persistenceKey,this.currentUser,e);this.setItem(i,s.Vs())}Qs(e){const t=mf(this.persistenceKey,this.currentUser,e);this.removeItem(t)}Us(e){const t={clientId:this.ps,onlineState:e};this.storage.setItem(this.xs,JSON.stringify(t))}$s(e,t,r){const s=pc(this.persistenceKey,e),i=new mi(e,t,r);this.setItem(s,i.Vs())}Ws(e){const t=JSON.stringify(Array.from(e));this.setItem(this.Os,t)}Gs(e){const t=this.Cs.exec(e);return t?t[1]:null}js(e,t){const r=this.Gs(e);return ua.Rs(r,t)}Hs(e,t){const r=this.Fs.exec(e),s=Number(r[1]),i=r[2]!==void 0?r[2]:null;return la.Rs(new mt(i),s,t)}Ys(e,t){const r=this.Ms.exec(e),s=Number(r[1]);return mi.Rs(s,t)}Ls(e){return tu.Rs(e)}Xs(e){return JSON.parse(e)}async Js(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.no(e.batchId,e.state,e.error);B("SharedClientState",`Ignoring mutation for non-active user ${e.user.uid}`)}Zs(e){return this.syncEngine.ro(e.targetId,e.state,e.error)}zs(e,t){const r=t?this.Ss.insert(e,t):this.Ss.remove(e),s=this.ks(this.Ss),i=this.ks(r),o=[],c=[];return i.forEach((l=>{s.has(l)||o.push(l)})),s.forEach((l=>{i.has(l)||c.push(l)})),this.syncEngine.io(o,c).then((()=>{this.Ss=r}))}Bs(e){this.Ss.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}ks(e){let t=Bl();return e.forEach(((r,s)=>{t=t.unionWith(s.activeTargetIds)})),t}}class Vg{constructor(){this.so=new al,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.so.fs(e),this.oo[e]||"not-current"}updateQueryState(e,t,r){this.oo[e]=t}removeLocalQueryTarget(e){this.so.gs(e)}isLocalQueryTarget(e){return this.so.activeTargetIds.has(e)}clearQueryState(e){delete this.oo[e]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(e){return this.so.activeTargetIds.has(e)}start(){return this.so=new al,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class p0{_o(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pf{constructor(){this.ao=()=>this.uo(),this.co=()=>this.lo(),this.ho=[],this.Po()}_o(e){this.ho.push(e)}shutdown(){window.removeEventListener("online",this.ao),window.removeEventListener("offline",this.co)}Po(){window.addEventListener("online",this.ao),window.addEventListener("offline",this.co)}uo(){B("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const e of this.ho)e(0)}lo(){B("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const e of this.ho)e(1)}static D(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let To=null;function _c(){return To===null?To=(function(){return 268435456+Math.round(2147483648*Math.random())})():To++,"0x"+To.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const g0={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _0{constructor(e){this.Io=e.Io,this.To=e.To}Eo(e){this.Ao=e}Ro(e){this.Vo=e}mo(e){this.fo=e}onMessage(e){this.po=e}close(){this.To()}send(e){this.Io(e)}yo(){this.Ao()}wo(){this.Vo()}So(e){this.fo(e)}bo(e){this.po(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dt="WebChannelConnection";class y0 extends class{constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;const r=t.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Do=r+"://"+t.host,this.vo=`projects/${s}/databases/${i}`,this.Co=this.databaseId.database==="(default)"?`project_id=${s}`:`project_id=${s}&database_id=${i}`}get Fo(){return!1}Mo(t,r,s,i,o){const c=_c(),l=this.xo(t,r.toUriEncodedString());B("RestConnection",`Sending RPC '${t}' ${c}:`,l,s);const u={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(u,i,o),this.No(t,l,u,s).then((d=>(B("RestConnection",`Received RPC '${t}' ${c}: `,d),d)),(d=>{throw Ti("RestConnection",`RPC '${t}' ${c} failed with error: `,d,"url: ",l,"request:",s),d}))}Lo(t,r,s,i,o,c){return this.Mo(t,r,s,i,o)}Oo(t,r,s){t["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+xs})(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),r&&r.headers.forEach(((i,o)=>t[o]=i)),s&&s.headers.forEach(((i,o)=>t[o]=i))}xo(t,r){const s=g0[t];return`${this.Do}/v1/${r}:${s}`}terminate(){}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}No(e,t,r,s){const i=_c();return new Promise(((o,c)=>{const l=new cp;l.setWithCredentials(!0),l.listenOnce(lp.COMPLETE,(()=>{try{switch(l.getLastErrorCode()){case ko.NO_ERROR:const d=l.getResponseJson();B(dt,`XHR for RPC '${e}' ${i} received:`,JSON.stringify(d)),o(d);break;case ko.TIMEOUT:B(dt,`RPC '${e}' ${i} timed out`),c(new z(M.DEADLINE_EXCEEDED,"Request time out"));break;case ko.HTTP_ERROR:const m=l.getStatus();if(B(dt,`RPC '${e}' ${i} failed with status:`,m,"response text:",l.getResponseText()),m>0){let g=l.getResponseJson();Array.isArray(g)&&(g=g[0]);const _=g==null?void 0:g.error;if(_&&_.status&&_.message){const v=(function(T){const C=T.toLowerCase().replace(/_/g,"-");return Object.values(M).indexOf(C)>=0?C:M.UNKNOWN})(_.status);c(new z(v,_.message))}else c(new z(M.UNKNOWN,"Server responded with status "+l.getStatus()))}else c(new z(M.UNAVAILABLE,"Connection failed."));break;default:Y()}}finally{B(dt,`RPC '${e}' ${i} completed.`)}}));const u=JSON.stringify(s);B(dt,`RPC '${e}' ${i} sending request:`,s),l.send(t,"POST",u,r,15)}))}Bo(e,t,r){const s=_c(),i=[this.Do,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=dp(),c=hp(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(l.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(l.useFetchStreams=!0),this.Oo(l.initMessageHeaders,t,r),l.encodeInitMessageHeaders=!0;const d=i.join("");B(dt,`Creating RPC '${e}' stream ${s}: ${d}`,l);const m=o.createWebChannel(d,l);let g=!1,_=!1;const v=new _0({Io:T=>{_?B(dt,`Not sending because RPC '${e}' stream ${s} is closed:`,T):(g||(B(dt,`Opening RPC '${e}' stream ${s} transport.`),m.open(),g=!0),B(dt,`RPC '${e}' stream ${s} sending:`,T),m.send(T))},To:()=>m.close()}),x=(T,C,j)=>{T.listen(C,(L=>{try{j(L)}catch(D){setTimeout((()=>{throw D}),0)}}))};return x(m,ri.EventType.OPEN,(()=>{_||(B(dt,`RPC '${e}' stream ${s} transport opened.`),v.yo())})),x(m,ri.EventType.CLOSE,(()=>{_||(_=!0,B(dt,`RPC '${e}' stream ${s} transport closed`),v.So())})),x(m,ri.EventType.ERROR,(T=>{_||(_=!0,Ti(dt,`RPC '${e}' stream ${s} transport errored:`,T),v.So(new z(M.UNAVAILABLE,"The operation could not be completed")))})),x(m,ri.EventType.MESSAGE,(T=>{var C;if(!_){const j=T.data[0];ee(!!j);const L=j,D=L.error||((C=L[0])===null||C===void 0?void 0:C.error);if(D){B(dt,`RPC '${e}' stream ${s} received error:`,D);const V=D.status;let G=(function(I){const R=Qe[I];if(R!==void 0)return tg(R)})(V),A=D.message;G===void 0&&(G=M.INTERNAL,A="Unknown error status: "+V+" with message "+D.message),_=!0,v.So(new z(G,A)),m.close()}else B(dt,`RPC '${e}' stream ${s} received:`,j),v.bo(j)}})),x(c,up.STAT_EVENT,(T=>{T.stat===zc.PROXY?B(dt,`RPC '${e}' stream ${s} detected buffering proxy`):T.stat===zc.NOPROXY&&B(dt,`RPC '${e}' stream ${s} detected no buffering proxy`)})),setTimeout((()=>{v.wo()}),0),v}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Og(){return typeof window<"u"?window:null}function Fo(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Na(n){return new bb(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mg{constructor(e,t,r=1e3,s=1.5,i=6e4){this.ui=e,this.timerId=t,this.ko=r,this.qo=s,this.Qo=i,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(e){this.cancel();const t=Math.floor(this.Ko+this.zo()),r=Math.max(0,Date.now()-this.Uo),s=Math.max(0,t-r);s>0&&B("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.Ko} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,s,(()=>(this.Uo=Date.now(),e()))),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lg{constructor(e,t,r,s,i,o,c,l){this.ui=e,this.Ho=r,this.Jo=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new Mg(e,t)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,(()=>this.__())))}a_(e){this.u_(),this.stream.send(e)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(e,t){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,e!==4?this.t_.reset():t&&t.code===M.RESOURCE_EXHAUSTED?($e(t.toString()),$e("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):t&&t.code===M.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.mo(t)}l_(){}auth(){this.state=1;const e=this.h_(this.Yo),t=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,s])=>{this.Yo===t&&this.P_(r,s)}),(r=>{e((()=>{const s=new z(M.UNKNOWN,"Fetching auth token failed: "+r.message);return this.I_(s)}))}))}P_(e,t){const r=this.h_(this.Yo);this.stream=this.T_(e,t),this.stream.Eo((()=>{r((()=>this.listener.Eo()))})),this.stream.Ro((()=>{r((()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,(()=>(this.r_()&&(this.state=3),Promise.resolve()))),this.listener.Ro())))})),this.stream.mo((s=>{r((()=>this.I_(s)))})),this.stream.onMessage((s=>{r((()=>++this.e_==1?this.E_(s):this.onNext(s)))}))}i_(){this.state=5,this.t_.Go((async()=>{this.state=0,this.start()}))}I_(e){return B("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}h_(e){return t=>{this.ui.enqueueAndForget((()=>this.Yo===e?t():(B("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class v0 extends Lg{constructor(e,t,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}T_(e,t){return this.connection.Bo("Listen",e,t)}E_(e){return this.onNext(e)}onNext(e){this.t_.reset();const t=Rb(this.serializer,e),r=(function(i){if(!("targetChange"in i))return ne.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?ne.min():o.readTime?Tt(o.readTime):ne.min()})(e);return this.listener.d_(t,r)}A_(e){const t={};t.database=tl(this.serializer),t.addTarget=(function(i,o){let c;const l=o.target;if(c=ea(l)?{documents:lg(i,l)}:{query:Ql(i,l)._t},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=sg(i,o.resumeToken);const u=Zc(i,o.expectedCount);u!==null&&(c.expectedCount=u)}else if(o.snapshotVersion.compareTo(ne.min())>0){c.readTime=ps(i,o.snapshotVersion.toTimestamp());const u=Zc(i,o.expectedCount);u!==null&&(c.expectedCount=u)}return c})(this.serializer,e);const r=Cb(this.serializer,e);r&&(t.labels=r),this.a_(t)}R_(e){const t={};t.database=tl(this.serializer),t.removeTarget=e,this.a_(t)}}class w0 extends Lg{constructor(e,t,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(e,t){return this.connection.Bo("Write",e,t)}E_(e){return ee(!!e.streamToken),this.lastStreamToken=e.streamToken,ee(!e.writeResults||e.writeResults.length===0),this.listener.f_()}onNext(e){ee(!!e.streamToken),this.lastStreamToken=e.streamToken,this.t_.reset();const t=Sb(e.writeResults,e.commitTime),r=Tt(e.commitTime);return this.listener.g_(r,t)}p_(){const e={};e.database=tl(this.serializer),this.a_(e)}m_(e){const t={streamToken:this.lastStreamToken,writes:e.map((r=>sa(this.serializer,r)))};this.a_(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class I0 extends class{}{constructor(e,t,r,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=s,this.y_=!1}w_(){if(this.y_)throw new z(M.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(e,t,r,s){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,o])=>this.connection.Mo(e,el(t,r),s,i,o))).catch((i=>{throw i.name==="FirebaseError"?(i.code===M.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new z(M.UNKNOWN,i.toString())}))}Lo(e,t,r,s,i){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([o,c])=>this.connection.Lo(e,el(t,r),s,o,c,i))).catch((o=>{throw o.name==="FirebaseError"?(o.code===M.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new z(M.UNKNOWN,o.toString())}))}terminate(){this.y_=!0,this.connection.terminate()}}class E0{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve()))))}M_(e){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.C_("Offline")))}set(e){this.x_(),this.S_=0,e==="Online"&&(this.D_=!1),this.C_(e)}C_(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}F_(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?($e(t),this.D_=!1):B("OnlineStateTracker",t)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class T0{constructor(e,t,r,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=i,this.k_._o((o=>{r.enqueueAndForget((async()=>{Mr(this)&&(B("RemoteStore","Restarting streams for network reachability change."),await(async function(l){const u=Q(l);u.L_.add(4),await Wi(u),u.q_.set("Unknown"),u.L_.delete(4),await ka(u)})(this))}))})),this.q_=new E0(r,s)}}async function ka(n){if(Mr(n))for(const e of n.B_)await e(!0)}async function Wi(n){for(const e of n.B_)await e(!1)}function Da(n,e){const t=Q(n);t.N_.has(e.targetId)||(t.N_.set(e.targetId,e),su(t)?ru(t):Ps(t).r_()&&nu(t,e))}function _s(n,e){const t=Q(n),r=Ps(t);t.N_.delete(e),r.r_()&&jg(t,e),t.N_.size===0&&(r.r_()?r.o_():Mr(t)&&t.q_.set("Unknown"))}function nu(n,e){if(n.Q_.xe(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ne.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}Ps(n).A_(e)}function jg(n,e){n.Q_.xe(e),Ps(n).R_(e)}function ru(n){n.Q_=new wb({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),ot:e=>n.N_.get(e)||null,tt:()=>n.datastore.serializer.databaseId}),Ps(n).start(),n.q_.v_()}function su(n){return Mr(n)&&!Ps(n).n_()&&n.N_.size>0}function Mr(n){return Q(n).L_.size===0}function Fg(n){n.Q_=void 0}async function b0(n){n.q_.set("Online")}async function x0(n){n.N_.forEach(((e,t)=>{nu(n,e)}))}async function A0(n,e){Fg(n),su(n)?(n.q_.M_(e),ru(n)):n.q_.set("Unknown")}async function R0(n,e,t){if(n.q_.set("Online"),e instanceof rg&&e.state===2&&e.cause)try{await(async function(s,i){const o=i.cause;for(const c of i.targetIds)s.N_.has(c)&&(await s.remoteSyncer.rejectListen(c,o),s.N_.delete(c),s.Q_.removeTarget(c))})(n,e)}catch(r){B("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),r),await ha(n,r)}else if(e instanceof jo?n.Q_.Ke(e):e instanceof ng?n.Q_.He(e):n.Q_.We(e),!t.isEqual(ne.min()))try{const r=await Cg(n.localStore);t.compareTo(r)>=0&&await(function(i,o){const c=i.Q_.rt(o);return c.targetChanges.forEach(((l,u)=>{if(l.resumeToken.approximateByteSize()>0){const d=i.N_.get(u);d&&i.N_.set(u,d.withResumeToken(l.resumeToken,o))}})),c.targetMismatches.forEach(((l,u)=>{const d=i.N_.get(l);if(!d)return;i.N_.set(l,d.withResumeToken(Ge.EMPTY_BYTE_STRING,d.snapshotVersion)),jg(i,l);const m=new dn(d.target,l,u,d.sequenceNumber);nu(i,m)})),i.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){B("RemoteStore","Failed to raise snapshot:",r),await ha(n,r)}}async function ha(n,e,t){if(!Xn(e))throw e;n.L_.add(1),await Wi(n),n.q_.set("Offline"),t||(t=()=>Cg(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{B("RemoteStore","Retrying IndexedDB access"),await t(),n.L_.delete(1),await ka(n)}))}function Ug(n,e){return e().catch((t=>ha(n,t,e)))}async function Ss(n){const e=Q(n),t=Hn(e);let r=e.O_.length>0?e.O_[e.O_.length-1].batchId:-1;for(;S0(e);)try{const s=await m0(e.localStore,r);if(s===null){e.O_.length===0&&t.o_();break}r=s.batchId,P0(e,s)}catch(s){await ha(e,s)}Bg(e)&&$g(e)}function S0(n){return Mr(n)&&n.O_.length<10}function P0(n,e){n.O_.push(e);const t=Hn(n);t.r_()&&t.V_&&t.m_(e.mutations)}function Bg(n){return Mr(n)&&!Hn(n).n_()&&n.O_.length>0}function $g(n){Hn(n).start()}async function C0(n){Hn(n).p_()}async function N0(n){const e=Hn(n);for(const t of n.O_)e.m_(t.mutations)}async function k0(n,e,t){const r=n.O_.shift(),s=Gl.from(r,e,t);await Ug(n,(()=>n.remoteSyncer.applySuccessfulWrite(s))),await Ss(n)}async function D0(n,e){e&&Hn(n).V_&&await(async function(r,s){if((function(o){return _b(o)&&o!==M.ABORTED})(s.code)){const i=r.O_.shift();Hn(r).s_(),await Ug(r,(()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s))),await Ss(r)}})(n,e),Bg(n)&&$g(n)}async function gf(n,e){const t=Q(n);t.asyncQueue.verifyOperationInProgress(),B("RemoteStore","RemoteStore received new credentials");const r=Mr(t);t.L_.add(3),await Wi(t),r&&t.q_.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.L_.delete(3),await ka(t)}async function cl(n,e){const t=Q(n);e?(t.L_.delete(2),await ka(t)):e||(t.L_.add(2),await Wi(t),t.q_.set("Unknown"))}function Ps(n){return n.K_||(n.K_=(function(t,r,s){const i=Q(t);return i.w_(),new v0(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{Eo:b0.bind(null,n),Ro:x0.bind(null,n),mo:A0.bind(null,n),d_:R0.bind(null,n)}),n.B_.push((async e=>{e?(n.K_.s_(),su(n)?ru(n):n.q_.set("Unknown")):(await n.K_.stop(),Fg(n))}))),n.K_}function Hn(n){return n.U_||(n.U_=(function(t,r,s){const i=Q(t);return i.w_(),new w0(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{Eo:()=>Promise.resolve(),Ro:C0.bind(null,n),mo:D0.bind(null,n),f_:N0.bind(null,n),g_:k0.bind(null,n)}),n.B_.push((async e=>{e?(n.U_.s_(),await Ss(n)):(await n.U_.stop(),n.O_.length>0&&(B("RemoteStore",`Stopping write stream with ${n.O_.length} pending writes`),n.O_=[]))}))),n.U_}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iu{constructor(e,t,r,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new qt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((o=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,s,i){const o=Date.now()+r,c=new iu(e,t,o,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new z(M.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function ou(n,e){if($e("AsyncQueue",`${e}: ${n}`),Xn(n))return new z(M.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class is{constructor(e){this.comparator=e?(t,r)=>e(t,r)||W.comparator(t.key,r.key):(t,r)=>W.comparator(t.key,r.key),this.keyedMap=si(),this.sortedSet=new Ce(this.comparator)}static emptySet(e){return new is(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof is)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const r=new is;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _f{constructor(){this.W_=new Ce(W.comparator)}track(e){const t=e.doc.key,r=this.W_.get(t);r?e.type!==0&&r.type===3?this.W_=this.W_.insert(t,e):e.type===3&&r.type!==1?this.W_=this.W_.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.W_=this.W_.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.W_=this.W_.remove(t):e.type===1&&r.type===2?this.W_=this.W_.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):Y():this.W_=this.W_.insert(t,e)}G_(){const e=[];return this.W_.inorderTraversal(((t,r)=>{e.push(r)})),e}}class ys{constructor(e,t,r,s,i,o,c,l,u){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=u}static fromInitialDocuments(e,t,r,s,i){const o=[];return t.forEach((c=>{o.push({type:0,doc:c})})),new ys(e,t,is.emptySet(t),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&xa(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==r[s].type||!t[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class V0{constructor(){this.z_=void 0,this.j_=[]}H_(){return this.j_.some((e=>e.J_()))}}class O0{constructor(){this.queries=yf(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(t,r){const s=Q(t),i=s.queries;s.queries=yf(),i.forEach(((o,c)=>{for(const l of c.j_)l.onError(r)}))})(this,new z(M.ABORTED,"Firestore shutting down"))}}function yf(){return new Zn((n=>Up(n)),xa)}async function au(n,e){const t=Q(n);let r=3;const s=e.query;let i=t.queries.get(s);i?!i.H_()&&e.J_()&&(r=2):(i=new V0,r=e.J_()?0:1);try{switch(r){case 0:i.z_=await t.onListen(s,!0);break;case 1:i.z_=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(o){const c=ou(o,`Initialization of query '${Xr(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.j_.push(e),e.Z_(t.onlineState),i.z_&&e.X_(i.z_)&&lu(t)}async function cu(n,e){const t=Q(n),r=e.query;let s=3;const i=t.queries.get(r);if(i){const o=i.j_.indexOf(e);o>=0&&(i.j_.splice(o,1),i.j_.length===0?s=e.J_()?0:1:!i.H_()&&e.J_()&&(s=2))}switch(s){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function M0(n,e){const t=Q(n);let r=!1;for(const s of e){const i=s.query,o=t.queries.get(i);if(o){for(const c of o.j_)c.X_(s)&&(r=!0);o.z_=s}}r&&lu(t)}function L0(n,e,t){const r=Q(n),s=r.queries.get(e);if(s)for(const i of s.j_)i.onError(t);r.queries.delete(e)}function lu(n){n.Y_.forEach((e=>{e.next()}))}var ll,vf;(vf=ll||(ll={})).ea="default",vf.Cache="cache";class uu{constructor(e,t,r){this.query=e,this.ta=t,this.na=!1,this.ra=null,this.onlineState="Unknown",this.options=r||{}}X_(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new ys(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.na?this.ia(e)&&(this.ta.next(e),t=!0):this.sa(e,this.onlineState)&&(this.oa(e),t=!0),this.ra=e,t}onError(e){this.ta.error(e)}Z_(e){this.onlineState=e;let t=!1;return this.ra&&!this.na&&this.sa(this.ra,e)&&(this.oa(this.ra),t=!0),t}sa(e,t){if(!e.fromCache||!this.J_())return!0;const r=t!=="Offline";return(!this.options._a||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}ia(e){if(e.docChanges.length>0)return!0;const t=this.ra&&this.ra.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}oa(e){e=ys.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.na=!0,this.ta.next(e)}J_(){return this.options.source!==ll.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qg{constructor(e){this.key=e}}class zg{constructor(e){this.key=e}}class j0{constructor(e,t){this.query=e,this.Ta=t,this.Ea=null,this.hasCachedResults=!1,this.current=!1,this.da=fe(),this.mutatedKeys=fe(),this.Aa=$p(e),this.Ra=new is(this.Aa)}get Va(){return this.Ta}ma(e,t){const r=t?t.fa:new _f,s=t?t.Ra:this.Ra;let i=t?t.mutatedKeys:this.mutatedKeys,o=s,c=!1;const l=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,u=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal(((d,m)=>{const g=s.get(d),_=qi(this.query,m)?m:null,v=!!g&&this.mutatedKeys.has(g.key),x=!!_&&(_.hasLocalMutations||this.mutatedKeys.has(_.key)&&_.hasCommittedMutations);let T=!1;g&&_?g.data.isEqual(_.data)?v!==x&&(r.track({type:3,doc:_}),T=!0):this.ga(g,_)||(r.track({type:2,doc:_}),T=!0,(l&&this.Aa(_,l)>0||u&&this.Aa(_,u)<0)&&(c=!0)):!g&&_?(r.track({type:0,doc:_}),T=!0):g&&!_&&(r.track({type:1,doc:g}),T=!0,(l||u)&&(c=!0)),T&&(_?(o=o.add(_),i=x?i.add(d):i.delete(d)):(o=o.delete(d),i=i.delete(d)))})),this.query.limit!==null)for(;o.size>this.query.limit;){const d=this.query.limitType==="F"?o.last():o.first();o=o.delete(d.key),i=i.delete(d.key),r.track({type:1,doc:d})}return{Ra:o,fa:r,ns:c,mutatedKeys:i}}ga(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,s){const i=this.Ra;this.Ra=e.Ra,this.mutatedKeys=e.mutatedKeys;const o=e.fa.G_();o.sort(((d,m)=>(function(_,v){const x=T=>{switch(T){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Y()}};return x(_)-x(v)})(d.type,m.type)||this.Aa(d.doc,m.doc))),this.pa(r),s=s!=null&&s;const c=t&&!s?this.ya():[],l=this.da.size===0&&this.current&&!s?1:0,u=l!==this.Ea;return this.Ea=l,o.length!==0||u?{snapshot:new ys(this.query,e.Ra,i,o,e.mutatedKeys,l===0,u,!1,!!r&&r.resumeToken.approximateByteSize()>0),wa:c}:{wa:c}}Z_(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Ra:this.Ra,fa:new _f,mutatedKeys:this.mutatedKeys,ns:!1},!1)):{wa:[]}}Sa(e){return!this.Ta.has(e)&&!!this.Ra.has(e)&&!this.Ra.get(e).hasLocalMutations}pa(e){e&&(e.addedDocuments.forEach((t=>this.Ta=this.Ta.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ta=this.Ta.delete(t))),this.current=e.current)}ya(){if(!this.current)return[];const e=this.da;this.da=fe(),this.Ra.forEach((r=>{this.Sa(r.key)&&(this.da=this.da.add(r.key))}));const t=[];return e.forEach((r=>{this.da.has(r)||t.push(new zg(r))})),this.da.forEach((r=>{e.has(r)||t.push(new qg(r))})),t}ba(e){this.Ta=e.Ts,this.da=fe();const t=this.ma(e.documents);return this.applyChanges(t,!0)}Da(){return ys.fromInitialDocuments(this.query,this.Ra,this.mutatedKeys,this.Ea===0,this.hasCachedResults)}}class F0{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class U0{constructor(e){this.key=e,this.va=!1}}class B0{constructor(e,t,r,s,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Ca={},this.Fa=new Zn((c=>Up(c)),xa),this.Ma=new Map,this.xa=new Set,this.Oa=new Ce(W.comparator),this.Na=new Map,this.La=new Xl,this.Ba={},this.ka=new Map,this.qa=Nr.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}}async function $0(n,e,t=!0){const r=Va(n);let s;const i=r.Fa.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Da()):s=await Gg(r,e,t,!0),s}async function q0(n,e){const t=Va(n);await Gg(t,e,!0,!1)}async function Gg(n,e,t,r){const s=await ca(n.localStore,Mt(e)),i=s.targetId,o=n.sharedClientState.addLocalQueryTarget(i,t);let c;return r&&(c=await hu(n,e,i,o==="current",s.resumeToken)),n.isPrimaryClient&&t&&Da(n.remoteStore,s),c}async function hu(n,e,t,r,s){n.Ka=(m,g,_)=>(async function(x,T,C,j){let L=T.view.ma(C);L.ns&&(L=await ol(x.localStore,T.query,!1).then((({documents:A})=>T.view.ma(A,L))));const D=j&&j.targetChanges.get(T.targetId),V=j&&j.targetMismatches.get(T.targetId)!=null,G=T.view.applyChanges(L,x.isPrimaryClient,D,V);return ul(x,T.targetId,G.wa),G.snapshot})(n,m,g,_);const i=await ol(n.localStore,e,!0),o=new j0(e,i.Ts),c=o.ma(i.documents),l=Ki.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",s),u=o.applyChanges(c,n.isPrimaryClient,l);ul(n,t,u.wa);const d=new F0(e,t,o);return n.Fa.set(e,d),n.Ma.has(t)?n.Ma.get(t).push(e):n.Ma.set(t,[e]),u.snapshot}async function z0(n,e,t){const r=Q(n),s=r.Fa.get(e),i=r.Ma.get(s.targetId);if(i.length>1)return r.Ma.set(s.targetId,i.filter((o=>!xa(o,e)))),void r.Fa.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await gs(r.localStore,s.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(s.targetId),t&&_s(r.remoteStore,s.targetId),vs(r,s.targetId)})).catch(Yn)):(vs(r,s.targetId),await gs(r.localStore,s.targetId,!0))}async function G0(n,e){const t=Q(n),r=t.Fa.get(e),s=t.Ma.get(r.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),_s(t.remoteStore,r.targetId))}async function K0(n,e,t){const r=pu(n);try{const s=await(function(o,c){const l=Q(o),u=De.now(),d=c.reduce(((_,v)=>_.add(v.key)),fe());let m,g;return l.persistence.runTransaction("Locally write mutations","readwrite",(_=>{let v=Vt(),x=fe();return l.cs.getEntries(_,d).next((T=>{v=T,v.forEach(((C,j)=>{j.isValidDocument()||(x=x.add(C))}))})).next((()=>l.localDocuments.getOverlayedDocuments(_,v))).next((T=>{m=T;const C=[];for(const j of c){const L=mb(j,m.get(j.key).overlayedDocument);L!=null&&C.push(new vn(j.key,L,Pp(L.value.mapValue),Ye.exists(!0)))}return l.mutationQueue.addMutationBatch(_,u,C,c)})).next((T=>{g=T;const C=T.applyToLocalDocumentSet(m,x);return l.documentOverlayCache.saveOverlays(_,T.batchId,C)}))})).then((()=>({batchId:g.batchId,changes:zp(m)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),(function(o,c,l){let u=o.Ba[o.currentUser.toKey()];u||(u=new Ce(ue)),u=u.insert(c,l),o.Ba[o.currentUser.toKey()]=u})(r,s.batchId,t),await er(r,s.changes),await Ss(r.remoteStore)}catch(s){const i=ou(s,"Failed to persist write");t.reject(i)}}async function Kg(n,e){const t=Q(n);try{const r=await d0(t.localStore,e);e.targetChanges.forEach(((s,i)=>{const o=t.Na.get(i);o&&(ee(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1),s.addedDocuments.size>0?o.va=!0:s.modifiedDocuments.size>0?ee(o.va):s.removedDocuments.size>0&&(ee(o.va),o.va=!1))})),await er(t,r,e)}catch(r){await Yn(r)}}function wf(n,e,t){const r=Q(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){const s=[];r.Fa.forEach(((i,o)=>{const c=o.view.Z_(e);c.snapshot&&s.push(c.snapshot)})),(function(o,c){const l=Q(o);l.onlineState=c;let u=!1;l.queries.forEach(((d,m)=>{for(const g of m.j_)g.Z_(c)&&(u=!0)})),u&&lu(l)})(r.eventManager,e),s.length&&r.Ca.d_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function W0(n,e,t){const r=Q(n);r.sharedClientState.updateQueryState(e,"rejected",t);const s=r.Na.get(e),i=s&&s.key;if(i){let o=new Ce(W.comparator);o=o.insert(i,je.newNoDocument(i,ne.min()));const c=fe().add(i),l=new Gi(ne.min(),new Map,new Ce(ue),o,c);await Kg(r,l),r.Oa=r.Oa.remove(i),r.Na.delete(e),mu(r)}else await gs(r.localStore,e,!1).then((()=>vs(r,e,t))).catch(Yn)}async function H0(n,e){const t=Q(n),r=e.batch.batchId;try{const s=await h0(t.localStore,e);fu(t,r,null),du(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await er(t,s)}catch(s){await Yn(s)}}async function Q0(n,e,t){const r=Q(n);try{const s=await(function(o,c){const l=Q(o);return l.persistence.runTransaction("Reject batch","readwrite-primary",(u=>{let d;return l.mutationQueue.lookupMutationBatch(u,c).next((m=>(ee(m!==null),d=m.keys(),l.mutationQueue.removeMutationBatch(u,m)))).next((()=>l.mutationQueue.performConsistencyCheck(u))).next((()=>l.documentOverlayCache.removeOverlaysForBatchId(u,d,c))).next((()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(u,d))).next((()=>l.localDocuments.getDocuments(u,d)))}))})(r.localStore,e);fu(r,e,t),du(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await er(r,s)}catch(s){await Yn(s)}}function du(n,e){(n.ka.get(e)||[]).forEach((t=>{t.resolve()})),n.ka.delete(e)}function fu(n,e,t){const r=Q(n);let s=r.Ba[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),r.Ba[r.currentUser.toKey()]=s}}function vs(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const r of n.Ma.get(e))n.Fa.delete(r),t&&n.Ca.$a(r,t);n.Ma.delete(e),n.isPrimaryClient&&n.La.gr(e).forEach((r=>{n.La.containsKey(r)||Wg(n,r)}))}function Wg(n,e){n.xa.delete(e.path.canonicalString());const t=n.Oa.get(e);t!==null&&(_s(n.remoteStore,t),n.Oa=n.Oa.remove(e),n.Na.delete(t),mu(n))}function ul(n,e,t){for(const r of t)r instanceof qg?(n.La.addReference(r.key,e),J0(n,r)):r instanceof zg?(B("SyncEngine","Document no longer in limbo: "+r.key),n.La.removeReference(r.key,e),n.La.containsKey(r.key)||Wg(n,r.key)):Y()}function J0(n,e){const t=e.key,r=t.path.canonicalString();n.Oa.get(t)||n.xa.has(r)||(B("SyncEngine","New document in limbo: "+t),n.xa.add(r),mu(n))}function mu(n){for(;n.xa.size>0&&n.Oa.size<n.maxConcurrentLimboResolutions;){const e=n.xa.values().next().value;n.xa.delete(e);const t=new W(we.fromString(e)),r=n.qa.next();n.Na.set(r,new U0(t)),n.Oa=n.Oa.insert(t,r),Da(n.remoteStore,new dn(Mt($i(t.path)),r,"TargetPurposeLimboResolution",Rt.oe))}}async function er(n,e,t){const r=Q(n),s=[],i=[],o=[];r.Fa.isEmpty()||(r.Fa.forEach(((c,l)=>{o.push(r.Ka(l,e,t).then((u=>{var d;if((u||t)&&r.isPrimaryClient){const m=u?!u.fromCache:(d=t==null?void 0:t.targetChanges.get(l.targetId))===null||d===void 0?void 0:d.current;r.sharedClientState.updateQueryState(l.targetId,m?"current":"not-current")}if(u){s.push(u);const m=eu.Wi(l.targetId,u);i.push(m)}})))})),await Promise.all(o),r.Ca.d_(s),await(async function(l,u){const d=Q(l);try{await d.persistence.runTransaction("notifyLocalViewChanges","readwrite",(m=>k.forEach(u,(g=>k.forEach(g.$i,(_=>d.persistence.referenceDelegate.addReference(m,g.targetId,_))).next((()=>k.forEach(g.Ui,(_=>d.persistence.referenceDelegate.removeReference(m,g.targetId,_)))))))))}catch(m){if(!Xn(m))throw m;B("LocalStore","Failed to update sequence numbers: "+m)}for(const m of u){const g=m.targetId;if(!m.fromCache){const _=d.os.get(g),v=_.snapshotVersion,x=_.withLastLimboFreeSnapshotVersion(v);d.os=d.os.insert(g,x)}}})(r.localStore,i))}async function Y0(n,e){const t=Q(n);if(!t.currentUser.isEqual(e)){B("SyncEngine","User change. New user:",e.toKey());const r=await Pg(t.localStore,e);t.currentUser=e,(function(i,o){i.ka.forEach((c=>{c.forEach((l=>{l.reject(new z(M.CANCELLED,o))}))})),i.ka.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await er(t,r.hs)}}function X0(n,e){const t=Q(n),r=t.Na.get(e);if(r&&r.va)return fe().add(r.key);{let s=fe();const i=t.Ma.get(e);if(!i)return s;for(const o of i){const c=t.Fa.get(o);s=s.unionWith(c.view.Va)}return s}}async function Z0(n,e){const t=Q(n),r=await ol(t.localStore,e.query,!0),s=e.view.ba(r);return t.isPrimaryClient&&ul(t,e.targetId,s.wa),s}async function ex(n,e){const t=Q(n);return kg(t.localStore,e).then((r=>er(t,r)))}async function tx(n,e,t,r){const s=Q(n),i=await(function(c,l){const u=Q(c),d=Q(u.mutationQueue);return u.persistence.runTransaction("Lookup mutation documents","readonly",(m=>d.Mn(m,l).next((g=>g?u.localDocuments.getDocuments(m,g):k.resolve(null)))))})(s.localStore,e);i!==null?(t==="pending"?await Ss(s.remoteStore):t==="acknowledged"||t==="rejected"?(fu(s,e,r||null),du(s,e),(function(c,l){Q(Q(c).mutationQueue).On(l)})(s.localStore,e)):Y(),await er(s,i)):B("SyncEngine","Cannot apply mutation batch with id: "+e)}async function nx(n,e){const t=Q(n);if(Va(t),pu(t),e===!0&&t.Qa!==!0){const r=t.sharedClientState.getAllActiveQueryTargets(),s=await If(t,r.toArray());t.Qa=!0,await cl(t.remoteStore,!0);for(const i of s)Da(t.remoteStore,i)}else if(e===!1&&t.Qa!==!1){const r=[];let s=Promise.resolve();t.Ma.forEach(((i,o)=>{t.sharedClientState.isLocalQueryTarget(o)?r.push(o):s=s.then((()=>(vs(t,o),gs(t.localStore,o,!0)))),_s(t.remoteStore,o)})),await s,await If(t,r),(function(o){const c=Q(o);c.Na.forEach(((l,u)=>{_s(c.remoteStore,u)})),c.La.pr(),c.Na=new Map,c.Oa=new Ce(W.comparator)})(t),t.Qa=!1,await cl(t.remoteStore,!1)}}async function If(n,e,t){const r=Q(n),s=[],i=[];for(const o of e){let c;const l=r.Ma.get(o);if(l&&l.length!==0){c=await ca(r.localStore,Mt(l[0]));for(const u of l){const d=r.Fa.get(u),m=await Z0(r,d);m.snapshot&&i.push(m.snapshot)}}else{const u=await Ng(r.localStore,o);c=await ca(r.localStore,u),await hu(r,Hg(u),o,!1,c.resumeToken)}s.push(c)}return r.Ca.d_(i),s}function Hg(n){return Lp(n.path,n.collectionGroup,n.orderBy,n.filters,n.limit,"F",n.startAt,n.endAt)}function rx(n){return(function(t){return Q(Q(t).persistence).Qi()})(Q(n).localStore)}async function sx(n,e,t,r){const s=Q(n);if(s.Qa)return void B("SyncEngine","Ignoring unexpected query state notification.");const i=s.Ma.get(e);if(i&&i.length>0)switch(t){case"current":case"not-current":{const o=await kg(s.localStore,Bp(i[0])),c=Gi.createSynthesizedRemoteEventForCurrentChange(e,t==="current",Ge.EMPTY_BYTE_STRING);await er(s,o,c);break}case"rejected":await gs(s.localStore,e,!0),vs(s,e,r);break;default:Y()}}async function ix(n,e,t){const r=Va(n);if(r.Qa){for(const s of e){if(r.Ma.has(s)&&r.sharedClientState.isActiveQueryTarget(s)){B("SyncEngine","Adding an already active target "+s);continue}const i=await Ng(r.localStore,s),o=await ca(r.localStore,i);await hu(r,Hg(i),o.targetId,!1,o.resumeToken),Da(r.remoteStore,o)}for(const s of t)r.Ma.has(s)&&await gs(r.localStore,s,!1).then((()=>{_s(r.remoteStore,s),vs(r,s)})).catch(Yn)}}function Va(n){const e=Q(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Kg.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=X0.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=W0.bind(null,e),e.Ca.d_=M0.bind(null,e.eventManager),e.Ca.$a=L0.bind(null,e.eventManager),e}function pu(n){const e=Q(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=H0.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=Q0.bind(null,e),e}class ki{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Na(e.databaseInfo.databaseId),this.sharedClientState=this.Wa(e),this.persistence=this.Ga(e),await this.persistence.start(),this.localStore=this.za(e),this.gcScheduler=this.ja(e,this.localStore),this.indexBackfillerScheduler=this.Ha(e,this.localStore)}ja(e,t){return null}Ha(e,t){return null}za(e){return Sg(this.persistence,new Rg,e.initialUser,this.serializer)}Ga(e){return new xg(Ca.Zr,this.serializer)}Wa(e){return new Vg}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}ki.provider={build:()=>new ki};class Qg extends ki{constructor(e,t,r){super(),this.Ja=e,this.cacheSizeBytes=t,this.forceOwnership=r,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Ja.initialize(this,e),await pu(this.Ja.syncEngine),await Ss(this.Ja.remoteStore),await this.persistence.yi((()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve())))}za(e){return Sg(this.persistence,new Rg,e.initialUser,this.serializer)}ja(e,t){const r=this.persistence.referenceDelegate.garbageCollector;return new Wb(r,e.asyncQueue,t)}Ha(e,t){const r=new bT(t,this.persistence);return new TT(e.asyncQueue,r)}Ga(e){const t=Ag(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),r=this.cacheSizeBytes!==void 0?At.withCacheSize(this.cacheSizeBytes):At.DEFAULT;return new Zl(this.synchronizeTabs,t,e.clientId,r,e.asyncQueue,Og(),Fo(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Wa(e){return new Vg}}class ox extends Qg{constructor(e,t){super(e,t,!1),this.Ja=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);const t=this.Ja.syncEngine;this.sharedClientState instanceof gc&&(this.sharedClientState.syncEngine={no:tx.bind(null,t),ro:sx.bind(null,t),io:ix.bind(null,t),Qi:rx.bind(null,t),eo:ex.bind(null,t)},await this.sharedClientState.start()),await this.persistence.yi((async r=>{await nx(this.Ja.syncEngine,r),this.gcScheduler&&(r&&!this.gcScheduler.started?this.gcScheduler.start():r||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(r&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():r||this.indexBackfillerScheduler.stop())}))}Wa(e){const t=Og();if(!gc.D(t))throw new z(M.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");const r=Ag(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new gc(t,e.asyncQueue,r,e.clientId,e.initialUser)}}class Di{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>wf(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=Y0.bind(null,this.syncEngine),await cl(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new O0})()}createDatastore(e){const t=Na(e.databaseInfo.databaseId),r=(function(i){return new y0(i)})(e.databaseInfo);return(function(i,o,c,l){return new I0(i,o,c,l)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,s,i,o,c){return new T0(r,s,i,o,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>wf(this.syncEngine,t,0)),(function(){return pf.D()?new pf:new p0})())}createSyncEngine(e,t){return(function(s,i,o,c,l,u,d){const m=new B0(s,i,o,c,l,u);return d&&(m.Qa=!0),m})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(s){const i=Q(s);B("RemoteStore","RemoteStore shutting down."),i.L_.add(5),await Wi(i),i.k_.shutdown(),i.q_.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}Di.provider={build:()=>new Di};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gu{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ya(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ya(this.observer.error,e):$e("Uncaught Error in snapshot listener:",e.toString()))}Za(){this.muted=!0}Ya(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ax{constructor(e,t,r,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=s,this.user=mt.UNAUTHENTICATED,this.clientId=fp.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,(async o=>{B("FirestoreClient","Received user=",o.uid),await this.authCredentialListener(o),this.user=o})),this.appCheckCredentials.start(r,(o=>(B("FirestoreClient","Received new app check token=",o),this.appCheckCredentialListener(o,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new qt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const r=ou(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}}async function yc(n,e){n.asyncQueue.verifyOperationInProgress(),B("FirestoreClient","Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async s=>{r.isEqual(s)||(await Pg(e.localStore,s),r=s)})),e.persistence.setDatabaseDeletedListener((()=>n.terminate())),n._offlineComponents=e}async function Ef(n,e){n.asyncQueue.verifyOperationInProgress();const t=await cx(n);B("FirestoreClient","Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>gf(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,s)=>gf(e.remoteStore,s))),n._onlineComponents=e}async function cx(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){B("FirestoreClient","Using user provided OfflineComponentProvider");try{await yc(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===M.FAILED_PRECONDITION||s.code===M.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;Ti("Error using user provided cache. Falling back to memory cache: "+t),await yc(n,new ki)}}else B("FirestoreClient","Using default OfflineComponentProvider"),await yc(n,new ki);return n._offlineComponents}async function _u(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(B("FirestoreClient","Using user provided OnlineComponentProvider"),await Ef(n,n._uninitializedComponentsProvider._online)):(B("FirestoreClient","Using default OnlineComponentProvider"),await Ef(n,new Di))),n._onlineComponents}function lx(n){return _u(n).then((e=>e.syncEngine))}function ux(n){return _u(n).then((e=>e.datastore))}async function da(n){const e=await _u(n),t=e.eventManager;return t.onListen=$0.bind(null,e.syncEngine),t.onUnlisten=z0.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=q0.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=G0.bind(null,e.syncEngine),t}function hx(n,e,t={}){const r=new qt;return n.asyncQueue.enqueueAndForget((async()=>(function(i,o,c,l,u){const d=new gu({next:g=>{d.Za(),o.enqueueAndForget((()=>cu(i,m)));const _=g.docs.has(c);!_&&g.fromCache?u.reject(new z(M.UNAVAILABLE,"Failed to get document because the client is offline.")):_&&g.fromCache&&l&&l.source==="server"?u.reject(new z(M.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):u.resolve(g)},error:g=>u.reject(g)}),m=new uu($i(c.path),d,{includeMetadataChanges:!0,_a:!0});return au(i,m)})(await da(n),n.asyncQueue,e,t,r))),r.promise}function dx(n,e,t={}){const r=new qt;return n.asyncQueue.enqueueAndForget((async()=>(function(i,o,c,l,u){const d=new gu({next:g=>{d.Za(),o.enqueueAndForget((()=>cu(i,m))),g.fromCache&&l.source==="server"?u.reject(new z(M.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):u.resolve(g)},error:g=>u.reject(g)}),m=new uu(c,d,{includeMetadataChanges:!0,_a:!0});return au(i,m)})(await da(n),n.asyncQueue,e,t,r))),r.promise}function fx(n,e,t){const r=new qt;return n.asyncQueue.enqueueAndForget((async()=>{try{const s=await ux(n);r.resolve((async function(o,c,l){var u;const d=Q(o),{request:m,ut:g,parent:_}=Pb(d.serializer,rb(c),l);d.connection.Fo||delete m.parent;const v=(await d.Lo("RunAggregationQuery",d.serializer.databaseId,_,m,1)).filter((T=>!!T.result));ee(v.length===1);const x=(u=v[0].result)===null||u===void 0?void 0:u.aggregateFields;return Object.keys(x).reduce(((T,C)=>(T[g[C]]=x[C],T)),{})})(s,e,t))}catch(s){r.reject(s)}})),r.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jg(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tf=new Map;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yg(n,e,t){if(!t)throw new z(M.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function mx(n,e,t,r){if(e===!0&&r===!0)throw new z(M.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function bf(n){if(!W.isDocumentKey(n))throw new z(M.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function xf(n){if(W.isDocumentKey(n))throw new z(M.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Oa(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":Y()}function bt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new z(M.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Oa(n);throw new z(M.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function px(n,e){if(e<=0)throw new z(M.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Af{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new z(M.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(t=e.ssl)===null||t===void 0||t;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new z(M.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}mx("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Jg((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new z(M.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new z(M.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new z(M.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,s){return r.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class yu{constructor(e,t,r,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Af({}),this._settingsFrozen=!1,this._terminateTask="notTerminated"}get app(){if(!this._app)throw new z(M.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new z(M.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Af(e),e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new fT;switch(r.type){case"firstParty":return new gT(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new z(M.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const r=Tf.get(t);r&&(B("ComponentProvider","Removing Datastore"),Tf.delete(t),r.terminate())})(this),Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wn{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new wn(this.firestore,e,this._query)}}class gt{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new zn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new gt(this.firestore,e,this._key)}}class zn extends wn{constructor(e,t,r){super(e,t,$i(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new gt(this.firestore,null,new W(e))}withConverter(e){return new zn(this.firestore,e,this._path)}}function be(n,e,...t){if(n=Ae(n),Yg("collection","path",e),n instanceof yu){const r=we.fromString(e,...t);return xf(r),new zn(n,null,r)}{if(!(n instanceof gt||n instanceof zn))throw new z(M.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(we.fromString(e,...t));return xf(r),new zn(n.firestore,null,r)}}function J(n,e,...t){if(n=Ae(n),arguments.length===1&&(e=fp.newId()),Yg("doc","path",e),n instanceof yu){const r=we.fromString(e,...t);return bf(r),new gt(n,null,new W(r))}{if(!(n instanceof gt||n instanceof zn))throw new z(M.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(we.fromString(e,...t));return bf(r),new gt(n.firestore,n instanceof zn?n.converter:null,new W(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rf{constructor(e=Promise.resolve()){this.Pu=[],this.Iu=!1,this.Tu=[],this.Eu=null,this.du=!1,this.Au=!1,this.Ru=[],this.t_=new Mg(this,"async_queue_retry"),this.Vu=()=>{const r=Fo();r&&B("AsyncQueue","Visibility state changed to "+r.visibilityState),this.t_.jo()},this.mu=e;const t=Fo();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.Vu)}get isShuttingDown(){return this.Iu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.fu(),this.gu(e)}enterRestrictedMode(e){if(!this.Iu){this.Iu=!0,this.Au=e||!1;const t=Fo();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.Vu)}}enqueue(e){if(this.fu(),this.Iu)return new Promise((()=>{}));const t=new qt;return this.gu((()=>this.Iu&&this.Au?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Pu.push(e),this.pu())))}async pu(){if(this.Pu.length!==0){try{await this.Pu[0](),this.Pu.shift(),this.t_.reset()}catch(e){if(!Xn(e))throw e;B("AsyncQueue","Operation failed with retryable error: "+e)}this.Pu.length>0&&this.t_.Go((()=>this.pu()))}}gu(e){const t=this.mu.then((()=>(this.du=!0,e().catch((r=>{this.Eu=r,this.du=!1;const s=(function(o){let c=o.message||"";return o.stack&&(c=o.stack.includes(o.message)?o.stack:o.message+`
`+o.stack),c})(r);throw $e("INTERNAL UNHANDLED ERROR: ",s),r})).then((r=>(this.du=!1,r))))));return this.mu=t,t}enqueueAfterDelay(e,t,r){this.fu(),this.Ru.indexOf(e)>-1&&(t=0);const s=iu.createAndSchedule(this,e,t,r,(i=>this.yu(i)));return this.Tu.push(s),s}fu(){this.Eu&&Y()}verifyOperationInProgress(){}async wu(){let e;do e=this.mu,await e;while(e!==this.mu)}Su(e){for(const t of this.Tu)if(t.timerId===e)return!0;return!1}bu(e){return this.wu().then((()=>{this.Tu.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(const t of this.Tu)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.wu()}))}Du(e){this.Ru.push(e)}yu(e){const t=this.Tu.indexOf(e);this.Tu.splice(t,1)}}function Sf(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;const s=t;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1})(n,["next","error","complete"])}class Wt extends yu{constructor(e,t,r,s){super(e,t,r,s),this.type="firestore",this._queue=new Rf,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new Rf(e),this._firestoreClient=void 0,await e}}}function gx(n,e,t){t||(t="(default)");const r=ya(n,"firestore");if(r.isInitialized(t)){const s=r.getImmediate({identifier:t}),i=r.getOptions(t);if(yi(i,e))return s;throw new z(M.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new z(M.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new z(M.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return r.initialize({options:e,instanceIdentifier:t})}function Cs(n){if(n._terminated)throw new z(M.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||_x(n),n._firestoreClient}function _x(n){var e,t,r;const s=n._freezeSettings(),i=(function(c,l,u,d){return new KT(c,l,u,d.host,d.ssl,d.experimentalForceLongPolling,d.experimentalAutoDetectLongPolling,Jg(d.experimentalLongPollingOptions),d.useFetchStreams)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,s);n._componentsProvider||!((t=s.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=s.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:s.localCache._offlineComponentProvider,_online:s.localCache._onlineComponentProvider}),n._firestoreClient=new ax(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&(function(c){const l=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(l),_online:l}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yx{constructor(e="count",t){this._internalFieldPath=t,this.type="AggregateField",this.aggregateType=e}}class vx{constructor(e,t,r){this._userDataWriter=t,this._data=r,this.type="AggregateQuerySnapshot",this.query=e}data(){return this._userDataWriter.convertObjectMap(this._data)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ws{constructor(e){this._byteString=e}static fromBase64String(e){try{return new ws(Ge.fromBase64String(e))}catch(t){throw new z(M.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new ws(Ge.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hi{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new z(M.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Oe(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qi{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vu{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new z(M.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new z(M.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return ue(this._lat,e._lat)||ue(this._long,e._long)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wu{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0})(this._values,e._values)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wx=/^__.*__$/;class Ix{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new vn(e,this.data,this.fieldMask,t,this.fieldTransforms):new Rs(e,this.data,t,this.fieldTransforms)}}class Xg{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new vn(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function Zg(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Y()}}class Iu{constructor(e,t,r,s,i,o){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.vu(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Cu(){return this.settings.Cu}Fu(e){return new Iu(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Mu(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Fu({path:r,xu:!1});return s.Ou(e),s}Nu(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Fu({path:r,xu:!1});return s.vu(),s}Lu(e){return this.Fu({path:void 0,xu:!0})}Bu(e){return fa(e,this.settings.methodName,this.settings.ku||!1,this.path,this.settings.qu)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}vu(){if(this.path)for(let e=0;e<this.path.length;e++)this.Ou(this.path.get(e))}Ou(e){if(e.length===0)throw this.Bu("Document fields must not be empty");if(Zg(this.Cu)&&wx.test(e))throw this.Bu('Document fields cannot begin and end with "__"')}}class Ex{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Na(e)}Qu(e,t,r,s=!1){return new Iu({Cu:e,methodName:t,qu:r,path:Oe.emptyPath(),xu:!1,ku:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Ji(n){const e=n._freezeSettings(),t=Na(n._databaseId);return new Ex(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Eu(n,e,t,r,s,i={}){const o=n.Qu(i.merge||i.mergeFields?2:0,e,t,s);xu("Data must be an object, but it was:",o,r);const c=n_(r,o);let l,u;if(i.merge)l=new St(o.fieldMask),u=o.fieldTransforms;else if(i.mergeFields){const d=[];for(const m of i.mergeFields){const g=hl(e,m,t);if(!o.contains(g))throw new z(M.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);s_(d,g)||d.push(g)}l=new St(d),u=o.fieldTransforms.filter((m=>l.covers(m.field)))}else l=null,u=o.fieldTransforms;return new Ix(new pt(c),l,u)}class Ma extends Qi{_toFieldTransform(e){if(e.Cu!==2)throw e.Cu===1?e.Bu(`${this._methodName}() can only appear at the top level of your update data`):e.Bu(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Ma}}class Tu extends Qi{_toFieldTransform(e){return new ql(e.path,new hs)}isEqual(e){return e instanceof Tu}}class bu extends Qi{constructor(e,t){super(e),this.$u=t}_toFieldTransform(e){const t=new ms(e.serializer,Wp(e.serializer,this.$u));return new ql(e.path,t)}isEqual(e){return e instanceof bu&&this.$u===e.$u}}function e_(n,e,t,r){const s=n.Qu(1,e,t);xu("Data must be an object, but it was:",s,r);const i=[],o=pt.empty();Or(r,((l,u)=>{const d=Au(e,l,t);u=Ae(u);const m=s.Nu(d);if(u instanceof Ma)i.push(d);else{const g=Yi(u,m);g!=null&&(i.push(d),o.set(d,g))}}));const c=new St(i);return new Xg(o,c,s.fieldTransforms)}function t_(n,e,t,r,s,i){const o=n.Qu(1,e,t),c=[hl(e,r,t)],l=[s];if(i.length%2!=0)throw new z(M.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<i.length;g+=2)c.push(hl(e,i[g])),l.push(i[g+1]);const u=[],d=pt.empty();for(let g=c.length-1;g>=0;--g)if(!s_(u,c[g])){const _=c[g];let v=l[g];v=Ae(v);const x=o.Nu(_);if(v instanceof Ma)u.push(_);else{const T=Yi(v,x);T!=null&&(u.push(_),d.set(_,T))}}const m=new St(u);return new Xg(d,m,o.fieldTransforms)}function Tx(n,e,t,r=!1){return Yi(t,n.Qu(r?4:3,e))}function Yi(n,e){if(r_(n=Ae(n)))return xu("Unsupported field value:",e,n),n_(n,e);if(n instanceof Qi)return(function(r,s){if(!Zg(s.Cu))throw s.Bu(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Bu(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.xu&&e.Cu!==4)throw e.Bu("Nested arrays are not supported");return(function(r,s){const i=[];let o=0;for(const c of r){let l=Yi(c,s.Lu(o));l==null&&(l={nullValue:"NULL_VALUE"}),i.push(l),o++}return{arrayValue:{values:i}}})(n,e)}return(function(r,s){if((r=Ae(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return Wp(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=De.fromDate(r);return{timestampValue:ps(s.serializer,i)}}if(r instanceof De){const i=new De(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:ps(s.serializer,i)}}if(r instanceof vu)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof ws)return{bytesValue:sg(s.serializer,r._byteString)};if(r instanceof gt){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Bu(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:Hl(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof wu)return(function(o,c){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:o.toArray().map((l=>{if(typeof l!="number")throw c.Bu("VectorValues must only contain numeric values.");return $l(c.serializer,l)}))}}}}}})(r,s);throw s.Bu(`Unsupported field value: ${Oa(r)}`)})(n,e)}function n_(n,e){const t={};return xp(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Or(n,((r,s)=>{const i=Yi(s,e.Mu(r));i!=null&&(t[r]=i)})),{mapValue:{fields:t}}}function r_(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof De||n instanceof vu||n instanceof ws||n instanceof gt||n instanceof Qi||n instanceof wu)}function xu(n,e,t){if(!r_(t)||!(function(s){return typeof s=="object"&&s!==null&&(Object.getPrototypeOf(s)===Object.prototype||Object.getPrototypeOf(s)===null)})(t)){const r=Oa(t);throw r==="an object"?e.Bu(n+" a custom object"):e.Bu(n+" "+r)}}function hl(n,e,t){if((e=Ae(e))instanceof Hi)return e._internalPath;if(typeof e=="string")return Au(n,e);throw fa("Field path arguments must be of type string or ",n,!1,void 0,t)}const bx=new RegExp("[~\\*/\\[\\]]");function Au(n,e,t){if(e.search(bx)>=0)throw fa(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Hi(...e.split("."))._internalPath}catch{throw fa(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function fa(n,e,t,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(i||o)&&(l+=" (found",i&&(l+=` in field ${r}`),o&&(l+=` in document ${s}`),l+=")"),new z(M.INVALID_ARGUMENT,c+n+l)}function s_(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class i_{constructor(e,t,r,s,i){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new gt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new xx(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(La("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class xx extends i_{data(){return super.data()}}function La(n,e){return typeof e=="string"?Au(n,e):e instanceof Hi?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function o_(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new z(M.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class Ru{}class Su extends Ru{}function ct(n,e,...t){let r=[];e instanceof Ru&&r.push(e),r=r.concat(t),(function(i){const o=i.filter((l=>l instanceof Pu)).length,c=i.filter((l=>l instanceof ja)).length;if(o>1||o>0&&c>0)throw new z(M.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(const s of r)n=s._apply(n);return n}class ja extends Su{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new ja(e,t,r)}_apply(e){const t=this._parse(e);return a_(e._query,t),new wn(e.firestore,e.converter,Xc(e._query,t))}_parse(e){const t=Ji(e.firestore);return(function(i,o,c,l,u,d,m){let g;if(u.isKeyField()){if(d==="array-contains"||d==="array-contains-any")throw new z(M.INVALID_ARGUMENT,`Invalid Query. You can't perform '${d}' queries on documentId().`);if(d==="in"||d==="not-in"){Cf(m,d);const _=[];for(const v of m)_.push(Pf(l,i,v));g={arrayValue:{values:_}}}else g=Pf(l,i,m)}else d!=="in"&&d!=="not-in"&&d!=="array-contains-any"||Cf(m,d),g=Tx(c,o,m,d==="in"||d==="not-in");return pe.create(u,d,g)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function Bt(n,e,t){const r=e,s=La("where",n);return ja._create(s,r,t)}class Pu extends Ru{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new Pu(e,t)}_parse(e){const t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:Ie.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let o=s;const c=i.getFlattenedFilters();for(const l of c)a_(o,l),o=Xc(o,l)})(e._query,t),new wn(e.firestore,e.converter,Xc(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class Cu extends Su{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new Cu(e,t)}_apply(e){const t=(function(s,i,o){if(s.startAt!==null)throw new z(M.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(s.endAt!==null)throw new z(M.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Ni(i,o)})(e._query,this._field,this._direction);return new wn(e.firestore,e.converter,(function(s,i){const o=s.explicitOrderBy.concat([i]);return new As(s.path,s.collectionGroup,o,s.filters.slice(),s.limit,s.limitType,s.startAt,s.endAt)})(e._query,t))}}function Lr(n,e="asc"){const t=e,r=La("orderBy",n);return Cu._create(r,t)}class Nu extends Su{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new Nu(e,t,r)}_apply(e){return new wn(e.firestore,e.converter,na(e._query,this._limit,this._limitType))}}function Vi(n){return px("limit",n),Nu._create("limit",n,"F")}function Pf(n,e,t){if(typeof(t=Ae(t))=="string"){if(t==="")throw new z(M.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!jp(e)&&t.indexOf("/")!==-1)throw new z(M.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const r=e.path.child(we.fromString(t));if(!W.isDocumentKey(r))throw new z(M.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Pi(n,new W(r))}if(t instanceof gt)return Pi(n,t._key);throw new z(M.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Oa(t)}.`)}function Cf(n,e){if(!Array.isArray(n)||n.length===0)throw new z(M.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function a_(n,e){const t=(function(s,i){for(const o of s)for(const c of o.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new z(M.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new z(M.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class Ax{convertValue(e,t="none"){switch(Rr(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ke(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Kn(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw Y()}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return Or(e,((s,i)=>{r[s]=this.convertValue(i,t)})),r}convertVectorValue(e){var t,r,s;const i=(s=(r=(t=e.fields)===null||t===void 0?void 0:t.value.arrayValue)===null||r===void 0?void 0:r.values)===null||s===void 0?void 0:s.map((o=>ke(o.doubleValue)));return new wu(i)}convertGeoPoint(e){return new vu(ke(e.latitude),ke(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const r=Fl(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Ri(e));default:return null}}convertTimestamp(e){const t=gn(e);return new De(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=we.fromString(e);ee(fg(r));const s=new Ar(r.get(1),r.get(3)),i=new W(r.popFirst(5));return s.isEqual(t)||$e(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ku(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}function Rx(){return new yx("count")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ai{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class c_ extends i_{constructor(e,t,r,s,i,o){super(e,t,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Uo(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const r=this._document.data.field(La("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}}class Uo extends c_{data(e={}){return super.data(e)}}class l_{constructor(e,t,r,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new ai(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new Uo(this._firestore,this._userDataWriter,r.key,r,new ai(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new z(M.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map((c=>{const l=new Uo(s._firestore,s._userDataWriter,c.doc.key,c.doc,new ai(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:o++}}))}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter((c=>i||c.type!==3)).map((c=>{const l=new Uo(s._firestore,s._userDataWriter,c.doc.key,c.doc,new ai(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);let u=-1,d=-1;return c.type!==0&&(u=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),d=o.indexOf(c.doc.key)),{type:Sx(c.type),doc:l,oldIndex:u,newIndex:d}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}}function Sx(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Y()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ze(n){n=bt(n,gt);const e=bt(n.firestore,Wt);return hx(Cs(e),n._key).then((t=>u_(e,n,t)))}class Fa extends Ax{constructor(e){super(),this.firestore=e}convertBytes(e){return new ws(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new gt(this.firestore,null,t)}}function Ft(n){n=bt(n,wn);const e=bt(n.firestore,Wt),t=Cs(e),r=new Fa(e);return o_(n._query),dx(t,n._query).then((s=>new l_(e,r,n,s)))}function qe(n,e,t){n=bt(n,gt);const r=bt(n.firestore,Wt),s=ku(n.converter,e,t);return Xi(r,[Eu(Ji(r),"setDoc",n._key,s,n.converter!==null,t).toMutation(n._key,Ye.none())])}function zt(n,e,t,...r){n=bt(n,gt);const s=bt(n.firestore,Wt),i=Ji(s);let o;return o=typeof(e=Ae(e))=="string"||e instanceof Hi?t_(i,"updateDoc",n._key,e,t,r):e_(i,"updateDoc",n._key,e),Xi(s,[o.toMutation(n._key,Ye.exists(!0))])}function Du(n){return Xi(bt(n.firestore,Wt),[new zi(n._key,Ye.none())])}function Ua(n,e){const t=bt(n.firestore,Wt),r=J(n),s=ku(n.converter,e);return Xi(t,[Eu(Ji(n.firestore),"addDoc",r._key,s,n.converter!==null,{}).toMutation(r._key,Ye.exists(!1))]).then((()=>r))}function Ht(n,...e){var t,r,s;n=Ae(n);let i={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||Sf(e[o])||(i=e[o],o++);const c={includeMetadataChanges:i.includeMetadataChanges,source:i.source};if(Sf(e[o])){const m=e[o];e[o]=(t=m.next)===null||t===void 0?void 0:t.bind(m),e[o+1]=(r=m.error)===null||r===void 0?void 0:r.bind(m),e[o+2]=(s=m.complete)===null||s===void 0?void 0:s.bind(m)}let l,u,d;if(n instanceof gt)u=bt(n.firestore,Wt),d=$i(n._key.path),l={next:m=>{e[o]&&e[o](u_(u,n,m))},error:e[o+1],complete:e[o+2]};else{const m=bt(n,wn);u=bt(m.firestore,Wt),d=m._query;const g=new Fa(u);l={next:_=>{e[o]&&e[o](new l_(u,g,m,_))},error:e[o+1],complete:e[o+2]},o_(n._query)}return(function(g,_,v,x){const T=new gu(x),C=new uu(_,T,v);return g.asyncQueue.enqueueAndForget((async()=>au(await da(g),C))),()=>{T.Za(),g.asyncQueue.enqueueAndForget((async()=>cu(await da(g),C)))}})(Cs(u),d,c,l)}function Xi(n,e){return(function(r,s){const i=new qt;return r.asyncQueue.enqueueAndForget((async()=>K0(await lx(r),s,i))),i.promise})(Cs(n),e)}function u_(n,e,t){const r=t.docs.get(e._key),s=new Fa(n);return new c_(n,s,e._key,r,new ai(t.hasPendingWrites,t.fromCache),e.converter)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vS(n){return Px(n,{count:Rx()})}function Px(n,e){const t=bt(n.firestore,Wt),r=Cs(t),s=zT(e,((i,o)=>new pb(o,i.aggregateType,i._internalFieldPath)));return fx(r,n._query,s).then((i=>(function(c,l,u){const d=new Fa(c);return new vx(l,d,u)})(t,n,i)))}class Cx{constructor(e){let t;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=Vx(),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}}function Nx(n){return new Cx(n)}class kx{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Di.provider,this._offlineComponentProvider={build:t=>new Qg(t,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}}class Dx{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Di.provider,this._offlineComponentProvider={build:t=>new ox(t,e==null?void 0:e.cacheSizeBytes)}}}function Vx(n){return new kx(void 0)}function Ox(){return new Dx}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mx{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Ji(e)}set(e,t,r){this._verifyNotCommitted();const s=vc(e,this._firestore),i=ku(s.converter,t,r),o=Eu(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(o.toMutation(s._key,Ye.none())),this}update(e,t,r,...s){this._verifyNotCommitted();const i=vc(e,this._firestore);let o;return o=typeof(t=Ae(t))=="string"||t instanceof Hi?t_(this._dataReader,"WriteBatch.update",i._key,t,r,s):e_(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(o.toMutation(i._key,Ye.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=vc(e,this._firestore);return this._mutations=this._mutations.concat(new zi(t._key,Ye.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new z(M.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function vc(n,e){if((n=Ae(n)).firestore!==e)throw new z(M.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}function xt(){return new Tu("serverTimestamp")}function vr(n){return new bu("increment",n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jr(n){return Cs(n=bt(n,Wt)),new Mx(n,(e=>Xi(n,e)))}(function(e,t=!0){(function(s){xs=s})(Dr),Er(new Gn("firestore",((r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),c=new Wt(new mT(r.getProvider("auth-internal")),new yT(r.getProvider("app-check-internal")),(function(u,d){if(!Object.prototype.hasOwnProperty.apply(u.options,["projectId"]))throw new z(M.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ar(u.options.projectId,d)})(o,s),o);return i=Object.assign({useFetchStreams:t},i),c._setSettings(i),c}),"PUBLIC").setMultipleInstances(!0)),en(Id,"4.7.3",e),en(Id,"4.7.3","esm2017")})();var Lx="firebase",jx="10.14.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */en(Lx,jx,"app");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const h_="firebasestorage.googleapis.com",d_="storageBucket",Fx=120*1e3,Ux=600*1e3;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ue extends sn{constructor(e,t,r=0){super(wc(e),`Firebase Storage: ${t} (${wc(e)})`),this.status_=r,this.customData={serverResponse:null},this._baseMessage=this.message,Object.setPrototypeOf(this,Ue.prototype)}get status(){return this.status_}set status(e){this.status_=e}_codeEquals(e){return wc(e)===this.code}get serverResponse(){return this.customData.serverResponse}set serverResponse(e){this.customData.serverResponse=e,this.customData.serverResponse?this.message=`${this._baseMessage}
${this.customData.serverResponse}`:this.message=this._baseMessage}}var Fe;(function(n){n.UNKNOWN="unknown",n.OBJECT_NOT_FOUND="object-not-found",n.BUCKET_NOT_FOUND="bucket-not-found",n.PROJECT_NOT_FOUND="project-not-found",n.QUOTA_EXCEEDED="quota-exceeded",n.UNAUTHENTICATED="unauthenticated",n.UNAUTHORIZED="unauthorized",n.UNAUTHORIZED_APP="unauthorized-app",n.RETRY_LIMIT_EXCEEDED="retry-limit-exceeded",n.INVALID_CHECKSUM="invalid-checksum",n.CANCELED="canceled",n.INVALID_EVENT_NAME="invalid-event-name",n.INVALID_URL="invalid-url",n.INVALID_DEFAULT_BUCKET="invalid-default-bucket",n.NO_DEFAULT_BUCKET="no-default-bucket",n.CANNOT_SLICE_BLOB="cannot-slice-blob",n.SERVER_FILE_WRONG_SIZE="server-file-wrong-size",n.NO_DOWNLOAD_URL="no-download-url",n.INVALID_ARGUMENT="invalid-argument",n.INVALID_ARGUMENT_COUNT="invalid-argument-count",n.APP_DELETED="app-deleted",n.INVALID_ROOT_OPERATION="invalid-root-operation",n.INVALID_FORMAT="invalid-format",n.INTERNAL_ERROR="internal-error",n.UNSUPPORTED_ENVIRONMENT="unsupported-environment"})(Fe||(Fe={}));function wc(n){return"storage/"+n}function Vu(){const n="An unknown error occurred, please check the error payload for server response.";return new Ue(Fe.UNKNOWN,n)}function Bx(n){return new Ue(Fe.OBJECT_NOT_FOUND,"Object '"+n+"' does not exist.")}function $x(n){return new Ue(Fe.QUOTA_EXCEEDED,"Quota for bucket '"+n+"' exceeded, please view quota on https://firebase.google.com/pricing/.")}function qx(){const n="User is not authenticated, please authenticate using Firebase Authentication and try again.";return new Ue(Fe.UNAUTHENTICATED,n)}function zx(){return new Ue(Fe.UNAUTHORIZED_APP,"This app does not have permission to access Firebase Storage on this project.")}function Gx(n){return new Ue(Fe.UNAUTHORIZED,"User does not have permission to access '"+n+"'.")}function Kx(){return new Ue(Fe.RETRY_LIMIT_EXCEEDED,"Max retry time for operation exceeded, please try again.")}function Wx(){return new Ue(Fe.CANCELED,"User canceled the upload/download.")}function Hx(n){return new Ue(Fe.INVALID_URL,"Invalid URL '"+n+"'.")}function Qx(n){return new Ue(Fe.INVALID_DEFAULT_BUCKET,"Invalid default bucket '"+n+"'.")}function Jx(){return new Ue(Fe.NO_DEFAULT_BUCKET,"No default bucket found. Did you set the '"+d_+"' property when initializing the app?")}function Yx(){return new Ue(Fe.CANNOT_SLICE_BLOB,"Cannot slice blob for upload. Please retry the upload.")}function Xx(){return new Ue(Fe.NO_DOWNLOAD_URL,"The given file does not have any download URLs.")}function Zx(n){return new Ue(Fe.UNSUPPORTED_ENVIRONMENT,`${n} is missing. Make sure to install the required polyfills. See https://firebase.google.com/docs/web/environments-js-sdk#polyfills for more information.`)}function dl(n){return new Ue(Fe.INVALID_ARGUMENT,n)}function f_(){return new Ue(Fe.APP_DELETED,"The Firebase app was deleted.")}function eA(n){return new Ue(Fe.INVALID_ROOT_OPERATION,"The operation '"+n+"' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').")}function pi(n,e){return new Ue(Fe.INVALID_FORMAT,"String does not match format '"+n+"': "+e)}function Xs(n){throw new Ue(Fe.INTERNAL_ERROR,"Internal error: "+n)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class It{constructor(e,t){this.bucket=e,this.path_=t}get path(){return this.path_}get isRoot(){return this.path.length===0}fullServerUrl(){const e=encodeURIComponent;return"/b/"+e(this.bucket)+"/o/"+e(this.path)}bucketOnlyServerUrl(){return"/b/"+encodeURIComponent(this.bucket)+"/o"}static makeFromBucketSpec(e,t){let r;try{r=It.makeFromUrl(e,t)}catch{return new It(e,"")}if(r.path==="")return r;throw Qx(e)}static makeFromUrl(e,t){let r=null;const s="([A-Za-z0-9.\\-_]+)";function i(D){D.path.charAt(D.path.length-1)==="/"&&(D.path_=D.path_.slice(0,-1))}const o="(/(.*))?$",c=new RegExp("^gs://"+s+o,"i"),l={bucket:1,path:3};function u(D){D.path_=decodeURIComponent(D.path)}const d="v[A-Za-z0-9_]+",m=t.replace(/[.]/g,"\\."),g="(/([^?#]*).*)?$",_=new RegExp(`^https?://${m}/${d}/b/${s}/o${g}`,"i"),v={bucket:1,path:3},x=t===h_?"(?:storage.googleapis.com|storage.cloud.google.com)":t,T="([^?#]*)",C=new RegExp(`^https?://${x}/${s}/${T}`,"i"),L=[{regex:c,indices:l,postModify:i},{regex:_,indices:v,postModify:u},{regex:C,indices:{bucket:1,path:2},postModify:u}];for(let D=0;D<L.length;D++){const V=L[D],G=V.regex.exec(e);if(G){const A=G[V.indices.bucket];let w=G[V.indices.path];w||(w=""),r=new It(A,w),V.postModify(r);break}}if(r==null)throw Hx(e);return r}}class tA{constructor(e){this.promise_=Promise.reject(e)}getPromise(){return this.promise_}cancel(e=!1){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nA(n,e,t){let r=1,s=null,i=null,o=!1,c=0;function l(){return c===2}let u=!1;function d(...T){u||(u=!0,e.apply(null,T))}function m(T){s=setTimeout(()=>{s=null,n(_,l())},T)}function g(){i&&clearTimeout(i)}function _(T,...C){if(u){g();return}if(T){g(),d.call(null,T,...C);return}if(l()||o){g(),d.call(null,T,...C);return}r<64&&(r*=2);let L;c===1?(c=2,L=0):L=(r+Math.random())*1e3,m(L)}let v=!1;function x(T){v||(v=!0,g(),!u&&(s!==null?(T||(c=2),clearTimeout(s),m(0)):T||(c=1)))}return m(0),i=setTimeout(()=>{o=!0,x(!0)},t),x}function rA(n){n(!1)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sA(n){return n!==void 0}function iA(n){return typeof n=="object"&&!Array.isArray(n)}function Ou(n){return typeof n=="string"||n instanceof String}function Nf(n){return Mu()&&n instanceof Blob}function Mu(){return typeof Blob<"u"}function fl(n,e,t,r){if(r<e)throw dl(`Invalid value for '${n}'. Expected ${e} or greater.`);if(r>t)throw dl(`Invalid value for '${n}'. Expected ${t} or less.`)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zi(n,e,t){let r=e;return t==null&&(r=`https://${e}`),`${t}://${r}/v0${n}`}function m_(n){const e=encodeURIComponent;let t="?";for(const r in n)if(n.hasOwnProperty(r)){const s=e(r)+"="+e(n[r]);t=t+s+"&"}return t=t.slice(0,-1),t}var wr;(function(n){n[n.NO_ERROR=0]="NO_ERROR",n[n.NETWORK_ERROR=1]="NETWORK_ERROR",n[n.ABORT=2]="ABORT"})(wr||(wr={}));/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oA(n,e){const t=n>=500&&n<600,s=[408,429].indexOf(n)!==-1,i=e.indexOf(n)!==-1;return t||s||i}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aA{constructor(e,t,r,s,i,o,c,l,u,d,m,g=!0){this.url_=e,this.method_=t,this.headers_=r,this.body_=s,this.successCodes_=i,this.additionalRetryCodes_=o,this.callback_=c,this.errorCallback_=l,this.timeout_=u,this.progressCallback_=d,this.connectionFactory_=m,this.retry=g,this.pendingConnection_=null,this.backoffId_=null,this.canceled_=!1,this.appDelete_=!1,this.promise_=new Promise((_,v)=>{this.resolve_=_,this.reject_=v,this.start_()})}start_(){const e=(r,s)=>{if(s){r(!1,new bo(!1,null,!0));return}const i=this.connectionFactory_();this.pendingConnection_=i;const o=c=>{const l=c.loaded,u=c.lengthComputable?c.total:-1;this.progressCallback_!==null&&this.progressCallback_(l,u)};this.progressCallback_!==null&&i.addUploadProgressListener(o),i.send(this.url_,this.method_,this.body_,this.headers_).then(()=>{this.progressCallback_!==null&&i.removeUploadProgressListener(o),this.pendingConnection_=null;const c=i.getErrorCode()===wr.NO_ERROR,l=i.getStatus();if(!c||oA(l,this.additionalRetryCodes_)&&this.retry){const d=i.getErrorCode()===wr.ABORT;r(!1,new bo(!1,null,d));return}const u=this.successCodes_.indexOf(l)!==-1;r(!0,new bo(u,i))})},t=(r,s)=>{const i=this.resolve_,o=this.reject_,c=s.connection;if(s.wasSuccessCode)try{const l=this.callback_(c,c.getResponse());sA(l)?i(l):i()}catch(l){o(l)}else if(c!==null){const l=Vu();l.serverResponse=c.getErrorText(),this.errorCallback_?o(this.errorCallback_(c,l)):o(l)}else if(s.canceled){const l=this.appDelete_?f_():Wx();o(l)}else{const l=Kx();o(l)}};this.canceled_?t(!1,new bo(!1,null,!0)):this.backoffId_=nA(e,t,this.timeout_)}getPromise(){return this.promise_}cancel(e){this.canceled_=!0,this.appDelete_=e||!1,this.backoffId_!==null&&rA(this.backoffId_),this.pendingConnection_!==null&&this.pendingConnection_.abort()}}class bo{constructor(e,t,r){this.wasSuccessCode=e,this.connection=t,this.canceled=!!r}}function cA(n,e){e!==null&&e.length>0&&(n.Authorization="Firebase "+e)}function lA(n,e){n["X-Firebase-Storage-Version"]="webjs/"+(e??"AppManager")}function uA(n,e){e&&(n["X-Firebase-GMPID"]=e)}function hA(n,e){e!==null&&(n["X-Firebase-AppCheck"]=e)}function dA(n,e,t,r,s,i,o=!0){const c=m_(n.urlParams),l=n.url+c,u=Object.assign({},n.headers);return uA(u,e),cA(u,t),lA(u,i),hA(u,r),new aA(l,n.method,u,n.body,n.successCodes,n.additionalRetryCodes,n.handler,n.errorHandler,n.timeout,n.progressCallback,s,o)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fA(){return typeof BlobBuilder<"u"?BlobBuilder:typeof WebKitBlobBuilder<"u"?WebKitBlobBuilder:void 0}function mA(...n){const e=fA();if(e!==void 0){const t=new e;for(let r=0;r<n.length;r++)t.append(n[r]);return t.getBlob()}else{if(Mu())return new Blob(n);throw new Ue(Fe.UNSUPPORTED_ENVIRONMENT,"This browser doesn't seem to support creating Blobs")}}function pA(n,e,t){return n.webkitSlice?n.webkitSlice(e,t):n.mozSlice?n.mozSlice(e,t):n.slice?n.slice(e,t):null}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gA(n){if(typeof atob>"u")throw Zx("base-64");return atob(n)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zt={RAW:"raw",BASE64:"base64",BASE64URL:"base64url",DATA_URL:"data_url"};class Ic{constructor(e,t){this.data=e,this.contentType=t||null}}function _A(n,e){switch(n){case Zt.RAW:return new Ic(p_(e));case Zt.BASE64:case Zt.BASE64URL:return new Ic(g_(n,e));case Zt.DATA_URL:return new Ic(vA(e),wA(e))}throw Vu()}function p_(n){const e=[];for(let t=0;t<n.length;t++){let r=n.charCodeAt(t);if(r<=127)e.push(r);else if(r<=2047)e.push(192|r>>6,128|r&63);else if((r&64512)===55296)if(!(t<n.length-1&&(n.charCodeAt(t+1)&64512)===56320))e.push(239,191,189);else{const i=r,o=n.charCodeAt(++t);r=65536|(i&1023)<<10|o&1023,e.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63)}else(r&64512)===56320?e.push(239,191,189):e.push(224|r>>12,128|r>>6&63,128|r&63)}return new Uint8Array(e)}function yA(n){let e;try{e=decodeURIComponent(n)}catch{throw pi(Zt.DATA_URL,"Malformed data URL.")}return p_(e)}function g_(n,e){switch(n){case Zt.BASE64:{const s=e.indexOf("-")!==-1,i=e.indexOf("_")!==-1;if(s||i)throw pi(n,"Invalid character '"+(s?"-":"_")+"' found: is it base64url encoded?");break}case Zt.BASE64URL:{const s=e.indexOf("+")!==-1,i=e.indexOf("/")!==-1;if(s||i)throw pi(n,"Invalid character '"+(s?"+":"/")+"' found: is it base64 encoded?");e=e.replace(/-/g,"+").replace(/_/g,"/");break}}let t;try{t=gA(e)}catch(s){throw s.message.includes("polyfill")?s:pi(n,"Invalid character found")}const r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r}class __{constructor(e){this.base64=!1,this.contentType=null;const t=e.match(/^data:([^,]+)?,/);if(t===null)throw pi(Zt.DATA_URL,"Must be formatted 'data:[<mediatype>][;base64],<data>");const r=t[1]||null;r!=null&&(this.base64=IA(r,";base64"),this.contentType=this.base64?r.substring(0,r.length-7):r),this.rest=e.substring(e.indexOf(",")+1)}}function vA(n){const e=new __(n);return e.base64?g_(Zt.BASE64,e.rest):yA(e.rest)}function wA(n){return new __(n).contentType}function IA(n,e){return n.length>=e.length?n.substring(n.length-e.length)===e:!1}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ln{constructor(e,t){let r=0,s="";Nf(e)?(this.data_=e,r=e.size,s=e.type):e instanceof ArrayBuffer?(t?this.data_=new Uint8Array(e):(this.data_=new Uint8Array(e.byteLength),this.data_.set(new Uint8Array(e))),r=this.data_.length):e instanceof Uint8Array&&(t?this.data_=e:(this.data_=new Uint8Array(e.length),this.data_.set(e)),r=e.length),this.size_=r,this.type_=s}size(){return this.size_}type(){return this.type_}slice(e,t){if(Nf(this.data_)){const r=this.data_,s=pA(r,e,t);return s===null?null:new Ln(s)}else{const r=new Uint8Array(this.data_.buffer,e,t-e);return new Ln(r,!0)}}static getBlob(...e){if(Mu()){const t=e.map(r=>r instanceof Ln?r.data_:r);return new Ln(mA.apply(null,t))}else{const t=e.map(o=>Ou(o)?_A(Zt.RAW,o).data:o.data_);let r=0;t.forEach(o=>{r+=o.byteLength});const s=new Uint8Array(r);let i=0;return t.forEach(o=>{for(let c=0;c<o.length;c++)s[i++]=o[c]}),new Ln(s,!0)}}uploadData(){return this.data_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lu(n){let e;try{e=JSON.parse(n)}catch{return null}return iA(e)?e:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function EA(n){if(n.length===0)return null;const e=n.lastIndexOf("/");return e===-1?"":n.slice(0,e)}function TA(n,e){const t=e.split("/").filter(r=>r.length>0).join("/");return n.length===0?t:n+"/"+t}function y_(n){const e=n.lastIndexOf("/",n.length-2);return e===-1?n:n.slice(e+1)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bA(n,e){return e}class wt{constructor(e,t,r,s){this.server=e,this.local=t||e,this.writable=!!r,this.xform=s||bA}}let xo=null;function xA(n){return!Ou(n)||n.length<2?n:y_(n)}function v_(){if(xo)return xo;const n=[];n.push(new wt("bucket")),n.push(new wt("generation")),n.push(new wt("metageneration")),n.push(new wt("name","fullPath",!0));function e(i,o){return xA(o)}const t=new wt("name");t.xform=e,n.push(t);function r(i,o){return o!==void 0?Number(o):o}const s=new wt("size");return s.xform=r,n.push(s),n.push(new wt("timeCreated")),n.push(new wt("updated")),n.push(new wt("md5Hash",null,!0)),n.push(new wt("cacheControl",null,!0)),n.push(new wt("contentDisposition",null,!0)),n.push(new wt("contentEncoding",null,!0)),n.push(new wt("contentLanguage",null,!0)),n.push(new wt("contentType",null,!0)),n.push(new wt("metadata","customMetadata",!0)),xo=n,xo}function AA(n,e){function t(){const r=n.bucket,s=n.fullPath,i=new It(r,s);return e._makeStorageReference(i)}Object.defineProperty(n,"ref",{get:t})}function RA(n,e,t){const r={};r.type="file";const s=t.length;for(let i=0;i<s;i++){const o=t[i];r[o.local]=o.xform(r,e[o.server])}return AA(r,n),r}function w_(n,e,t){const r=Lu(e);return r===null?null:RA(n,r,t)}function SA(n,e,t,r){const s=Lu(e);if(s===null||!Ou(s.downloadTokens))return null;const i=s.downloadTokens;if(i.length===0)return null;const o=encodeURIComponent;return i.split(",").map(u=>{const d=n.bucket,m=n.fullPath,g="/b/"+o(d)+"/o/"+o(m),_=Zi(g,t,r),v=m_({alt:"media",token:u});return _+v})[0]}function PA(n,e){const t={},r=e.length;for(let s=0;s<r;s++){const i=e[s];i.writable&&(t[i.server]=n[i.local])}return JSON.stringify(t)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kf="prefixes",Df="items";function CA(n,e,t){const r={prefixes:[],items:[],nextPageToken:t.nextPageToken};if(t[kf])for(const s of t[kf]){const i=s.replace(/\/$/,""),o=n._makeStorageReference(new It(e,i));r.prefixes.push(o)}if(t[Df])for(const s of t[Df]){const i=n._makeStorageReference(new It(e,s.name));r.items.push(i)}return r}function NA(n,e,t){const r=Lu(t);return r===null?null:CA(n,e,r)}class Ba{constructor(e,t,r,s){this.url=e,this.method=t,this.handler=r,this.timeout=s,this.urlParams={},this.headers={},this.body=null,this.errorHandler=null,this.progressCallback=null,this.successCodes=[200],this.additionalRetryCodes=[]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ju(n){if(!n)throw Vu()}function kA(n,e){function t(r,s){const i=w_(n,s,e);return ju(i!==null),i}return t}function DA(n,e){function t(r,s){const i=NA(n,e,s);return ju(i!==null),i}return t}function VA(n,e){function t(r,s){const i=w_(n,s,e);return ju(i!==null),SA(i,s,n.host,n._protocol)}return t}function Fu(n){function e(t,r){let s;return t.getStatus()===401?t.getErrorText().includes("Firebase App Check token is invalid")?s=zx():s=qx():t.getStatus()===402?s=$x(n.bucket):t.getStatus()===403?s=Gx(n.path):s=r,s.status=t.getStatus(),s.serverResponse=r.serverResponse,s}return e}function I_(n){const e=Fu(n);function t(r,s){let i=e(r,s);return r.getStatus()===404&&(i=Bx(n.path)),i.serverResponse=s.serverResponse,i}return t}function OA(n,e,t,r,s){const i={};e.isRoot?i.prefix="":i.prefix=e.path+"/",t.length>0&&(i.delimiter=t),r&&(i.pageToken=r),s&&(i.maxResults=s);const o=e.bucketOnlyServerUrl(),c=Zi(o,n.host,n._protocol),l="GET",u=n.maxOperationRetryTime,d=new Ba(c,l,DA(n,e.bucket),u);return d.urlParams=i,d.errorHandler=Fu(e),d}function MA(n,e,t){const r=e.fullServerUrl(),s=Zi(r,n.host,n._protocol),i="GET",o=n.maxOperationRetryTime,c=new Ba(s,i,VA(n,t),o);return c.errorHandler=I_(e),c}function LA(n,e){const t=e.fullServerUrl(),r=Zi(t,n.host,n._protocol),s="DELETE",i=n.maxOperationRetryTime;function o(l,u){}const c=new Ba(r,s,o,i);return c.successCodes=[200,204],c.errorHandler=I_(e),c}function jA(n,e){return n&&n.contentType||e&&e.type()||"application/octet-stream"}function FA(n,e,t){const r=Object.assign({},t);return r.fullPath=n.path,r.size=e.size(),r.contentType||(r.contentType=jA(null,e)),r}function UA(n,e,t,r,s){const i=e.bucketOnlyServerUrl(),o={"X-Goog-Upload-Protocol":"multipart"};function c(){let L="";for(let D=0;D<2;D++)L=L+Math.random().toString().slice(2);return L}const l=c();o["Content-Type"]="multipart/related; boundary="+l;const u=FA(e,r,s),d=PA(u,t),m="--"+l+`\r
Content-Type: application/json; charset=utf-8\r
\r
`+d+`\r
--`+l+`\r
Content-Type: `+u.contentType+`\r
\r
`,g=`\r
--`+l+"--",_=Ln.getBlob(m,r,g);if(_===null)throw Yx();const v={name:u.fullPath},x=Zi(i,n.host,n._protocol),T="POST",C=n.maxUploadRetryTime,j=new Ba(x,T,kA(n,t),C);return j.urlParams=v,j.headers=o,j.body=_.uploadData(),j.errorHandler=Fu(e),j}class BA{constructor(){this.sent_=!1,this.xhr_=new XMLHttpRequest,this.initXhr(),this.errorCode_=wr.NO_ERROR,this.sendPromise_=new Promise(e=>{this.xhr_.addEventListener("abort",()=>{this.errorCode_=wr.ABORT,e()}),this.xhr_.addEventListener("error",()=>{this.errorCode_=wr.NETWORK_ERROR,e()}),this.xhr_.addEventListener("load",()=>{e()})})}send(e,t,r,s){if(this.sent_)throw Xs("cannot .send() more than once");if(this.sent_=!0,this.xhr_.open(t,e,!0),s!==void 0)for(const i in s)s.hasOwnProperty(i)&&this.xhr_.setRequestHeader(i,s[i].toString());return r!==void 0?this.xhr_.send(r):this.xhr_.send(),this.sendPromise_}getErrorCode(){if(!this.sent_)throw Xs("cannot .getErrorCode() before sending");return this.errorCode_}getStatus(){if(!this.sent_)throw Xs("cannot .getStatus() before sending");try{return this.xhr_.status}catch{return-1}}getResponse(){if(!this.sent_)throw Xs("cannot .getResponse() before sending");return this.xhr_.response}getErrorText(){if(!this.sent_)throw Xs("cannot .getErrorText() before sending");return this.xhr_.statusText}abort(){this.xhr_.abort()}getResponseHeader(e){return this.xhr_.getResponseHeader(e)}addUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.addEventListener("progress",e)}removeUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.removeEventListener("progress",e)}}class $A extends BA{initXhr(){this.xhr_.responseType="text"}}function $a(){return new $A}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kr{constructor(e,t){this._service=e,t instanceof It?this._location=t:this._location=It.makeFromUrl(t,e.host)}toString(){return"gs://"+this._location.bucket+"/"+this._location.path}_newRef(e,t){return new kr(e,t)}get root(){const e=new It(this._location.bucket,"");return this._newRef(this._service,e)}get bucket(){return this._location.bucket}get fullPath(){return this._location.path}get name(){return y_(this._location.path)}get storage(){return this._service}get parent(){const e=EA(this._location.path);if(e===null)return null;const t=new It(this._location.bucket,e);return new kr(this._service,t)}_throwIfRoot(e){if(this._location.path==="")throw eA(e)}}function qA(n,e,t){n._throwIfRoot("uploadBytes");const r=UA(n.storage,n._location,v_(),new Ln(e,!0),t);return n.storage.makeRequestWithTokens(r,$a).then(s=>({metadata:s,ref:n}))}function zA(n){const e={prefixes:[],items:[]};return E_(n,e).then(()=>e)}async function E_(n,e,t){const s=await GA(n,{pageToken:t});e.prefixes.push(...s.prefixes),e.items.push(...s.items),s.nextPageToken!=null&&await E_(n,e,s.nextPageToken)}function GA(n,e){e!=null&&typeof e.maxResults=="number"&&fl("options.maxResults",1,1e3,e.maxResults);const t=e||{},r=OA(n.storage,n._location,"/",t.pageToken,t.maxResults);return n.storage.makeRequestWithTokens(r,$a)}function KA(n){n._throwIfRoot("getDownloadURL");const e=MA(n.storage,n._location,v_());return n.storage.makeRequestWithTokens(e,$a).then(t=>{if(t===null)throw Xx();return t})}function WA(n){n._throwIfRoot("deleteObject");const e=LA(n.storage,n._location);return n.storage.makeRequestWithTokens(e,$a)}function HA(n,e){const t=TA(n._location.path,e),r=new It(n._location.bucket,t);return new kr(n.storage,r)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function QA(n){return/^[A-Za-z]+:\/\//.test(n)}function JA(n,e){return new kr(n,e)}function T_(n,e){if(n instanceof Uu){const t=n;if(t._bucket==null)throw Jx();const r=new kr(t,t._bucket);return e!=null?T_(r,e):r}else return e!==void 0?HA(n,e):n}function YA(n,e){if(e&&QA(e)){if(n instanceof Uu)return JA(n,e);throw dl("To use ref(service, url), the first argument must be a Storage instance.")}else return T_(n,e)}function Vf(n,e){const t=e==null?void 0:e[d_];return t==null?null:It.makeFromBucketSpec(t,n)}function XA(n,e,t,r={}){n.host=`${e}:${t}`,n._protocol="http";const{mockUserToken:s}=r;s&&(n._overrideAuthToken=typeof s=="string"?s:Dv(s,n.app.options.projectId))}class Uu{constructor(e,t,r,s,i){this.app=e,this._authProvider=t,this._appCheckProvider=r,this._url=s,this._firebaseVersion=i,this._bucket=null,this._host=h_,this._protocol="https",this._appId=null,this._deleted=!1,this._maxOperationRetryTime=Fx,this._maxUploadRetryTime=Ux,this._requests=new Set,s!=null?this._bucket=It.makeFromBucketSpec(s,this._host):this._bucket=Vf(this._host,this.app.options)}get host(){return this._host}set host(e){this._host=e,this._url!=null?this._bucket=It.makeFromBucketSpec(this._url,e):this._bucket=Vf(e,this.app.options)}get maxUploadRetryTime(){return this._maxUploadRetryTime}set maxUploadRetryTime(e){fl("time",0,Number.POSITIVE_INFINITY,e),this._maxUploadRetryTime=e}get maxOperationRetryTime(){return this._maxOperationRetryTime}set maxOperationRetryTime(e){fl("time",0,Number.POSITIVE_INFINITY,e),this._maxOperationRetryTime=e}async _getAuthToken(){if(this._overrideAuthToken)return this._overrideAuthToken;const e=this._authProvider.getImmediate({optional:!0});if(e){const t=await e.getToken();if(t!==null)return t.accessToken}return null}async _getAppCheckToken(){const e=this._appCheckProvider.getImmediate({optional:!0});return e?(await e.getToken()).token:null}_delete(){return this._deleted||(this._deleted=!0,this._requests.forEach(e=>e.cancel()),this._requests.clear()),Promise.resolve()}_makeStorageReference(e){return new kr(this,e)}_makeRequest(e,t,r,s,i=!0){if(this._deleted)return new tA(f_());{const o=dA(e,this._appId,r,s,t,this._firebaseVersion,i);return this._requests.add(o),o.getPromise().then(()=>this._requests.delete(o),()=>this._requests.delete(o)),o}}async makeRequestWithTokens(e,t){const[r,s]=await Promise.all([this._getAuthToken(),this._getAppCheckToken()]);return this._makeRequest(e,t,r,s).getPromise()}}const Of="@firebase/storage",Mf="0.13.2";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const b_="storage";function Lf(n,e,t){return n=Ae(n),qA(n,e,t)}function ZA(n){return n=Ae(n),zA(n)}function jf(n){return n=Ae(n),KA(n)}function eR(n){return n=Ae(n),WA(n)}function ml(n,e){return n=Ae(n),YA(n,e)}function tR(n=Tm(),e){n=Ae(n);const r=ya(n,b_).getImmediate({identifier:e}),s=Nv("storage");return s&&nR(r,...s),r}function nR(n,e,t,r={}){XA(n,e,t,r)}function rR(n,{instanceIdentifier:e}){const t=n.getProvider("app").getImmediate(),r=n.getProvider("auth-internal"),s=n.getProvider("app-check-internal");return new Uu(t,r,s,e,Dr)}function sR(){Er(new Gn(b_,rR,"PUBLIC").setMultipleInstances(!0)),en(Of,Mf,""),en(Of,Mf,"esm2017")}sR();const iR={VITE_FB_API_KEY:"AIzaSyBS3JxGvdFXQoVTFIbS49D6jU5BVsWCbkM",VITE_FB_APP_ID:"1:601100444779:web:21bd1032f50bb3b4513d2e",VITE_FB_AUTH_DOMAIN:"stock-taking-radha-group.firebaseapp.com",VITE_FB_MESSAGING_SENDER_ID:"601100444779",VITE_FB_PROJECT_ID:"stock-taking-radha-group",VITE_FB_STORAGE_BUCKET:"stock-taking-radha-group.firebasestorage.app"},Qr=iR,x_={apiKey:Qr.VITE_FB_API_KEY,authDomain:Qr.VITE_FB_AUTH_DOMAIN,projectId:Qr.VITE_FB_PROJECT_ID,storageBucket:Qr.VITE_FB_STORAGE_BUCKET,messagingSenderId:Qr.VITE_FB_MESSAGING_SENDER_ID,appId:Qr.VITE_FB_APP_ID},Bu=bl(x_),ur=op(Bu),$=gx(Bu,{localCache:Nx({tabManager:Ox()})}),pl=tR(Bu);let gl={uid:"",name:""};const Ec=n=>{gl=n};function Pe(n,e=""){return Ua(be($,"auditLog"),{action:n,details:String(e),uid:gl.uid,name:gl.name,at:xt()}).catch(()=>{})}const A_=b.createContext(null),tr=()=>b.useContext(A_),R_=(n,e)=>`${n}-${e}@staff.local`,Ff=12*3600*1e3,Zs="staffLoginAt";function oR({children:n}){const[e,t]=b.useState({loading:!0,user:null,role:null,name:"",denied:!1});b.useEffect(()=>eE(ur,async s=>{if(!s){Ec({uid:"",name:""}),t({loading:!1,user:null,role:null,name:"",denied:!1});return}try{const i=await Ze(J($,"admins",s.uid));if(i.exists()){const c=i.data().name||"Admin";Ec({uid:s.uid,name:c}),t({loading:!1,user:s,role:"admin",name:c,denied:!1});return}const o=await Ze(J($,"staff",s.uid));if(o.exists()&&o.data().active){const c=Number(localStorage.getItem(Zs)||0);if(c&&Date.now()-c>Ff){await ni(ur);return}c||localStorage.setItem(Zs,String(Date.now()));const l=o.data().name;Ec({uid:s.uid,name:l}),t({loading:!1,user:s,role:"staff",name:l,denied:!1});return}}catch{}await ni(ur),t({loading:!1,user:null,role:null,name:"",denied:!0})}),[]),b.useEffect(()=>{if(e.role!=="staff")return;const s=setInterval(()=>{const i=Number(localStorage.getItem(Zs)||0);i&&Date.now()-i>Ff&&ni(ur)},6e4);return()=>clearInterval(s)},[e.role]);const r={...e,loginAdmin:(s,i)=>ud(ur,s,i),loginStaff:async(s,i,o)=>{localStorage.setItem(Zs,String(Date.now())),await ud(ur,R_(s,i),o)},logout:()=>(localStorage.removeItem(Zs),ni(ur))};return f.jsx(A_.Provider,{value:r,children:n})}const S_=()=>new Promise((n,e)=>{const t=indexedDB.open("stock",1);t.onupgradeneeded=()=>t.result.createObjectStore("kv"),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)});async function P_(n){try{const e=await S_();return await new Promise((t,r)=>{const s=e.transaction("kv").objectStore("kv").get(n);s.onsuccess=()=>t(s.result),s.onerror=()=>r(s.error)})}catch{return}}async function C_(n,e){try{const t=await S_();await new Promise((r,s)=>{const i=t.transaction("kv","readwrite");i.objectStore("kv").put(e,n),i.oncomplete=r,i.onerror=()=>s(i.error)})}catch{}}const N_=40,aR=n=>String(n??"").toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{M}\p{N}]+/gu,""),k_=(n,e,t)=>[n,e,t].map(r=>aR(r)||"-").join("__"),D_=n=>String(n??"").trim().replace(/\s+/g,"");function Ut(n){let e=5381;for(let t=0;t<n.length;t++)e=(e<<5)+e+n.charCodeAt(t)>>>0;return e%N_}function cR(n,e){const t=new Map;e.forEach(r=>t.set(r,{}));for(const[r,s]of n){const i=Ut(r);e.has(i)&&(t.get(i)[r]=s)}return t}const V_=b.createContext(null),Ns=()=>b.useContext(V_);async function Tc(){try{return(await Ze(J($,"meta","catalogVersion"))).data()||{}}catch{return null}}async function bc(n,e,t){const r=await P_(e)||{chunks:{}};if(t){const i=[];for(let o=0;o<N_;o++){const c=t[o]||0,l=r.chunks[o];c&&(!l||l.v!==c)&&i.push([o,c]),!c&&l&&delete r.chunks[o]}for(let o=0;o<i.length;o+=8)await Promise.all(i.slice(o,o+8).map(async([c,l])=>{const u=await Ze(J($,n,String(c)));r.chunks[c]={v:l,m:u.exists()?u.data().m||{}:{}}}));i.length&&await C_(e,r)}const s=new Map;for(const i of Object.values(r.chunks))for(const[o,c]of Object.entries(i.m))s.set(o,c);return s}function lR({children:n}){const{user:e,role:t}=tr(),[r,s]=b.useState({status:"idle",map:new Map,error:null}),[i,o]=b.useState(new Map),c=b.useRef(null),l=b.useRef(null),u=b.useCallback(async()=>{s(_=>({..._,status:"loading"})),c.current=null,l.current=null;try{const _=await Tc(),v=await bc("catalog","catalog",_==null?void 0:_.cv);s({status:"ready",map:v,error:null})}catch(_){s(v=>({...v,status:"error",error:_}))}},[]);b.useEffect(()=>{e?u():s({status:"idle",map:new Map,error:null})},[e,u]),b.useEffect(()=>{if(e)return Ht(be($,"newItems"),_=>{const v=new Map;_.forEach(x=>{const T=x.data();v.set(x.id,[T.name,T.brand,T.size||"",T.style||"",T.gid])}),o(v)},()=>{})},[e]);const d=b.useCallback(async()=>{if(t!=="admin")return new Map;if(c.current)return c.current;const _=await Tc();return c.current=await bc("catalogPrices","prices",_==null?void 0:_.pv),c.current},[t]),m=b.useCallback(async _=>{if(l.current&&!_)return l.current;const v=await Tc();return l.current=await bc("catalogRates","rates",v==null?void 0:v.rv),l.current},[]),g=b.useMemo(()=>{const{map:_}=r,v=D=>_.get(D)||i.get(D)||null,x=()=>[..._.entries(),...i.entries()],T=D=>{const V=D.toLowerCase().split(/\s+/).filter(Boolean),G=[];for(const[A,w]of x()){const I=`${w[0]} ${w[1]} ${w[2]} ${w[3]} ${A}`.toLowerCase();if(V.every(R=>I.includes(R))&&(G.push([A,w]),G.length>=30))break}return G},C=new Map;for(const[,D]of x()){let V=C.get(D[4]);V||(V={gid:D[4],name:D[0],brand:D[1],style:D[3],sizes:[]},C.set(D[4],V)),D[2]&&V.sizes.push(D[2])}const j=[...C.values()].sort((D,V)=>D.brand.localeCompare(V.brand)||String(D.name).localeCompare(String(V.name),void 0,{numeric:!0}));return{...r,news:i,lookup:v,search:T,designs:j,sizesOf:D=>{var V;return((V=C.get(D))==null?void 0:V.sizes)||[]},reload:u,loadPrices:d,loadRates:m,newItemGids:new Set([...i.values()].map(D=>D[4]))}},[r,i,u,d,m]);return f.jsx(V_.Provider,{value:g,children:n})}const ze="rounded-lg px-3 py-2 text-sm font-medium bg-slate-900 text-white active:opacity-80 disabled:opacity-40",de="rounded-lg px-3 py-2 text-sm font-medium border border-slate-300 bg-white active:bg-slate-100 disabled:opacity-40",_l="rounded-lg px-3 py-2 text-sm font-medium border border-red-300 text-red-700 bg-white active:bg-red-50 disabled:opacity-40",he="w-full rounded-lg border border-slate-300 px-3 py-2 text-base bg-white",Be=({children:n,className:e=""})=>f.jsx("div",{className:`rounded-xl bg-white border border-slate-200 p-4 ${e}`,children:n}),In=({e:n})=>n?f.jsx("p",{className:"text-sm text-red-600 mt-2",children:String(n.message||n)}):null,Gt=({children:n,tone:e="slate"})=>{const t={slate:"bg-slate-100 text-slate-700",green:"bg-green-100 text-green-800",amber:"bg-amber-100 text-amber-800",red:"bg-red-100 text-red-800"}[e];return f.jsx("span",{className:`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${t}`,children:n})},yl=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");function uR(){const{loginAdmin:n,loginStaff:e,denied:t}=tr(),[r,s]=b.useState("staff"),[i,o]=b.useState([]),[c,l]=b.useState(""),[u,d]=b.useState(""),[m,g]=b.useState(""),[_,v]=b.useState(""),[x,T]=b.useState(t?new Error("This account has no access."):null),[C,j]=b.useState(!1);b.useEffect(()=>{Ze(J($,"meta","staffList")).then(V=>{var G;return o((((G=V.data())==null?void 0:G.list)||[]).filter(A=>A.active))}).catch(T)},[]);const L=async V=>{j(!0),T(null);try{await V()}catch(G){T(["auth/invalid-credential","auth/wrong-password","auth/user-not-found","auth/invalid-email"].includes(G.code)?new Error(r==="staff"?"Wrong PIN.":"Wrong email or password."):G.code==="auth/too-many-requests"?new Error("Too many attempts. Wait a few minutes and try again."):G)}j(!1)},D=V=>{V.preventDefault();const G=i.find(A=>A.id===c);if(!G)return T(new Error("Pick your name."));L(()=>e(G.id,G.ver,u))};return f.jsx("div",{className:"min-h-screen flex items-center justify-center p-4",children:f.jsxs(Be,{className:"w-full max-w-sm",children:[f.jsx("h1",{className:"text-xl font-semibold mb-3",children:"Stock Taking"}),f.jsx("div",{className:"flex gap-1 mb-4",children:[["staff","Staff PIN"],["admin","Admin"]].map(([V,G])=>f.jsx("button",{onClick:()=>{s(V),T(null)},className:`flex-1 py-2 rounded-lg text-sm font-medium ${r===V?"bg-slate-900 text-white":"bg-slate-100"}`,children:G},V))}),r==="staff"?f.jsxs("form",{onSubmit:D,className:"space-y-3",children:[f.jsxs("select",{className:he,value:c,onChange:V=>l(V.target.value),children:[f.jsx("option",{value:"",children:"Select your name"}),i.map(V=>f.jsx("option",{value:V.id,children:V.name},V.id))]}),f.jsx("input",{className:he,type:"password",inputMode:"numeric",pattern:"\\d{6}",maxLength:6,placeholder:"6-digit PIN",value:u,onChange:V=>d(V.target.value.replace(/\D/g,""))}),f.jsx("button",{className:`${ze} w-full`,disabled:C||u.length!==6,children:"Log in"})]}):f.jsxs("form",{onSubmit:V=>{V.preventDefault(),L(()=>n(m.trim(),_))},className:"space-y-3",children:[f.jsx("input",{className:he,type:"email",placeholder:"Email",value:m,onChange:V=>g(V.target.value)}),f.jsx("input",{className:he,type:"password",placeholder:"Password",value:_,onChange:V=>v(V.target.value)}),f.jsx("button",{className:`${ze} w-full`,disabled:C||!m||!_,children:"Log in"})]}),f.jsx(In,{e:x}),f.jsx("div",{className:"mt-4 text-center",children:f.jsx(Yf,{})})]})})}const hR=[["locations","Locations"],["sessions","Sessions"],["designs","Designs"],["fields","Fields"],["staff","Staff"],["audit","Audit"],["backup","Backup"]];function dR(){return f.jsxs("div",{children:[f.jsx("div",{className:"flex gap-1 overflow-x-auto mb-3",children:hR.map(([n,e])=>f.jsx(dm,{to:n,className:({isActive:t})=>`px-3 py-1.5 rounded-full text-sm whitespace-nowrap ${t?"bg-slate-900 text-white":"bg-white border border-slate-300"}`,children:e},n))}),f.jsx(um,{})]})}function O_(n,e){const[t,r]=b.useState({list:[],loaded:!1});return b.useEffect(()=>Ht(n(),s=>r({list:s.docs.map(i=>({id:i.id,...i.data()})).filter(e),loaded:!0}),()=>r(s=>({...s,loaded:!0}))),[]),t}const fR=()=>O_(()=>ct(be($,"sessions"),Bt("status","==","open")),()=>!0),M_=(n=!1)=>O_(()=>ct(be($,"locations"),Lr("sortOrder")),e=>n||e.active),mR=()=>new Date().toISOString().slice(0,13);function xc({sid:n,locId:e,barcode:t,qty:r,source:s,user:i,onErr:o,tag:c}){const l=jr($),u=J(be($,"sessions",n,"scans"));return l.set(u,{barcode:t,locationId:e,qty:r,source:s,uid:i.uid,name:i.name,at:xt(),...c?{tag:c}:{}}),l.set(J($,"sessions",n,"counts",`${e}__${t}`),{barcode:t,locationId:e,qty:vr(r),u:xt()},{merge:!0}),l.set(J($,"sessions",n,"stats",i.uid),{name:i.name,scans:vr(r),last:xt(),h:{[mR()]:vr(r)}},{merge:!0}),l.commit().catch(d=>o==null?void 0:o(d))}function Ac({sid:n,scan:e,user:t,onErr:r}){const s=jr($);return s.delete(J($,"sessions",n,"scans",e.id)),s.set(J($,"sessions",n,"counts",`${e.locationId}__${e.barcode}`),{qty:vr(-e.qty),u:xt()},{merge:!0}),s.set(J($,"sessions",n,"stats",t.uid),{scans:vr(-e.qty)},{merge:!0}),s.commit().catch(i=>r==null?void 0:r(i))}async function pR(n,e){const[t,r]=await Promise.all([Ft(ct(be($,"sessions",n,"scans"),Bt("locationId","==",e))),Ft(ct(be($,"sessions",n,"counts"),Bt("locationId","==",e)))]),s=[...t.docs.map(i=>o=>o.delete(i.ref)),...r.docs.map(i=>o=>o.set(i.ref,{qty:0,u:xt()},{merge:!0}))];for(let i=0;i<s.length;i+=450){const o=jr($);s.slice(i,i+450).forEach(c=>c(o)),await o.commit()}return{n:t.size,barcodes:[...new Set(t.docs.map(i=>i.data().barcode))]}}async function gR({sid:n,locId:e,scan:t}){var u,d,m;const r=(d=(u=t.at)==null?void 0:u.toMillis)==null?void 0:d.call(u);if(!r)throw new Error("That scan is still syncing. Try again in a moment.");const i=(await Ft(ct(be($,"sessions",n,"scans"),Bt("locationId","==",e)))).docs.filter(g=>{var v,x;const _=(x=(v=g.data().at)==null?void 0:v.toMillis)==null?void 0:x.call(v);return _&&_<r}),o=new Map,c=new Map;for(const g of i){const _=g.data();o.set(_.barcode,(o.get(_.barcode)||0)+_.qty),c.set(_.uid,{name:_.name,n:(((m=c.get(_.uid))==null?void 0:m.n)||0)+_.qty})}const l=[...i.map(g=>_=>_.delete(g.ref)),...[...o].map(([g,_])=>v=>v.set(J($,"sessions",n,"counts",`${e}__${g}`),{qty:vr(-_),u:xt()},{merge:!0})),...[...c].map(([g,_])=>v=>v.set(J($,"sessions",n,"stats",g),{scans:vr(-_.n)},{merge:!0}))];for(let g=0;g<l.length;g+=400){const _=jr($);l.slice(g,g+400).forEach(v=>v(_)),await _.commit()}return{n:i.length,pieces:[...o.values()].reduce((g,_)=>g+_,0),barcodes:[...o.keys()]}}async function _R({sid:n,barcodes:e,map:t}){const r=new Set(e.map(s=>{var i;return(i=t.get(s))==null?void 0:i[4]}).filter(Boolean));for(const s of r){const i=J($,"groups",s),o=await Ze(i);if(!o.exists()||!o.data().needsPhoto||o.data().imageUrl)continue;const c=[...t].filter(([,u])=>u[4]===s).map(([u])=>u);let l=0;for(let u=0;u<c.length;u+=30)(await Ft(ct(be($,"sessions",n,"counts"),Bt("barcode","in",c.slice(u,u+30))))).forEach(m=>{l+=Math.max(0,m.data().qty||0)});l<=0&&await zt(i,{needsPhoto:!1})}}let Jr;const yR={ok:880,warn:520,bad:200},vR={ok:.08,warn:.18,bad:.35};function Rc(n){var e;try{Jr=Jr||new(window.AudioContext||window.webkitAudioContext);const t=Jr.createOscillator(),r=Jr.createGain();t.frequency.value=yR[n],r.gain.value=.08,t.connect(r),r.connect(Jr.destination),t.start(),t.stop(Jr.currentTime+vR[n])}catch{}try{(e=navigator.vibrate)==null||e.call(navigator,n==="ok"?30:[80,60,80])}catch{}}const wR=n=>/heic|heif/i.test(n.type||"")||/\.(heic|heif)$/i.test(n.name||"");async function Uf(n){try{const e=await createImageBitmap(n,{imageOrientation:"from-image"});return{src:e,w:e.width,h:e.height,cleanup:()=>{var t;return(t=e.close)==null?void 0:t.call(e)}}}catch{const e=URL.createObjectURL(n),t=await new Promise((r,s)=>{const i=new Image;i.onload=()=>r(i),i.onerror=()=>s(new Error("bad image")),i.src=e});return{src:t,w:t.naturalWidth,h:t.naturalHeight,cleanup:()=>URL.revokeObjectURL(e)}}}async function L_(n){try{return await Uf(n)}catch{if(wR(n))try{const{default:t}=await Ir(async()=>{const{default:s}=await import("./heic2any-5dedb550.js").then(i=>i.h);return{default:s}},__vite__mapDeps([0,1,2])),r=await t({blob:n,toType:"image/jpeg",quality:.9});return await Uf(Array.isArray(r)?r[0]:r)}catch{throw new Error("This HEIC photo could not be converted. Save it as JPG or PNG and try again.")}throw new Error("This photo can't be read. Use a JPG or PNG.")}}function $u(n,e){const t=Math.min(1,e/Math.max(n.w,n.h)),r=document.createElement("canvas");return r.width=Math.max(1,Math.round(n.w*t)),r.height=Math.max(1,Math.round(n.h*t)),r.getContext("2d",{willReadFrequently:!0}).drawImage(n.src,0,0,r.width,r.height),r}const IR=(n,e)=>new Promise((t,r)=>n.toBlob(s=>s?t(s):r(new Error("Could not process the photo")),"image/jpeg",e)),Bf=(n,e,t)=>IR($u(n,e),t);function ER(n,e,t){return $u(n,e).toDataURL("image/jpeg",t)}function j_(n,e){const t=$u(n,e);return{data:t.getContext("2d").getImageData(0,0,t.width,t.height).data,w:t.width,h:t.height}}const Bo={Red:"#d32f2f",Maroon:"#7b1e2b",Orange:"#f57c00",Peach:"#ffc9a3",Coral:"#ff7f6e",Yellow:"#fdd835",Mustard:"#c9a227",Gold:"#d4af37",Green:"#2e9d4a",Olive:"#7a7d2a",Teal:"#00796b",Turquoise:"#26c6da",Blue:"#1e66d0",Navy:"#1a2a5e",Purple:"#7b3fa8",Pink:"#f06292",Magenta:"#c2188b",Brown:"#7a4a2a",Beige:"#d9c3a0",Cream:"#fff3d1",White:"#ffffff",Grey:"#8a8f98",Silver:"#c4c8cf",Black:"#16181d",Multicolour:"conic","Rani pink":"#e5287a",Wine:"#722f48",Rust:"#b7410e",Lavender:"#c9b6e8",Mauve:"#b784a7",Plum:"#5e2a63","Sky blue":"#87ceeb","Royal blue":"#2a4fd6",Aqua:"#00e5e5",Mint:"#a8e6cf","Bottle green":"#0b4d2e",Mehendi:"#7d8f2a",Lemon:"#fff176",Khaki:"#b7ad6c",Copper:"#b87333",Charcoal:"#36454f",Ivory:"#fffff0",Tan:"#c8a06e"},F_=new Set(["Red","Orange","Yellow","Green","Turquoise","Blue","Purple","Pink","Magenta"]),qu=[...Object.keys(Bo),...[...F_].filter(n=>n!=="Red"&&n!=="Magenta").map(n=>`Pastel ${n.toLowerCase()}`)];function TR(n,e){const t=parseInt(n.slice(1),16);return`#${[t>>16&255,t>>8&255,t&255].map(s=>Math.round(s+(255-s)*e)).map(s=>s.toString(16).padStart(2,"0")).join("")}`}function bR(n){if(!n)return"";const e=/^pastel /i.test(n),t=n.replace(/^pastel /i,""),r=Object.keys(Bo).find(s=>s.toLowerCase()===t.toLowerCase());return r?r==="Multicolour"?"conic-gradient(#d32f2f, #fdd835, #2e9d4a, #1e66d0, #7b3fa8, #d32f2f)":e?TR(Bo[r],.6):Bo[r]:"#cbd5e1"}function xR(n,e,t){n/=255,e/=255,t/=255;const r=Math.max(n,e,t),s=Math.min(n,e,t),i=r-s;let o=0;return i&&(r===n?o=(e-t)/i%6:r===e?o=(t-n)/i+2:o=(n-e)/i+4,o*=60,o<0&&(o+=360)),[o,r?i/r:0,r]}function AR(n,e,t){const[r,s,i]=xR(n,e,t);if(i<.18)return["Black",!1];if(s<.1&&i>.88&&s>=.04&&r>=30&&r<65)return["Ivory",!1];if(s<.4&&i<.4)return["Charcoal",!1];if(s<.1)return[i>.85?"White":i>.62?"Silver":"Grey",!1];if(r>=25&&r<65&&s<.3&&i>.85)return["Cream",!1];if(r>=20&&r<55&&s<.38&&i>=.55&&i<=.85)return["Beige",!1];if(r>=8&&r<40&&s>=.2&&s<.45&&i>.85)return["Peach",!1];if(r>=8&&r<20&&s>=.45&&s<=.78&&i>.85)return["Coral",!1];const o=s<=.42&&i>=.75;return r>=20&&r<45&&s>=.38&&s<.6&&i>=.6&&i<.85?["Tan",!1]:r>=8&&r<22&&s>=.6&&i>=.5&&i<.78?["Rust",!1]:r>=22&&r<32&&s>=.6&&i>=.55&&i<.8?["Copper",!1]:r>=330&&r<345&&s>=.45&&i<.6?["Wine",!1]:r>=325&&r<345&&s>.55&&i>=.7?["Rani pink",!1]:r>=255&&r<290&&o?["Lavender",!1]:r>=270&&r<320&&s>.4&&i<.45?["Plum",!1]:r>=280&&r<330&&s>=.2&&s<.42&&i>=.45&&i<.75?["Mauve",!1]:r>=190&&r<228&&o?["Sky blue",!1]:r>=220&&r<252&&s>=.7&&i>=.4&&i<.85?["Royal blue",!1]:r>=175&&r<195&&!o&&i>=.8&&s>=.4?["Aqua",!1]:r>=130&&r<170&&o?["Mint",!1]:r>=100&&r<170&&i<.45?["Bottle green",!1]:r>=68&&r<100&&s>=.5&&i>=.4&&i<.7?["Mehendi",!1]:r>=48&&r<68&&o?["Lemon",!1]:r>=50&&r<68&&s>=.25&&s<.55&&i>=.5&&i<.8?["Khaki",!1]:r>=340||r<8?o?["Pink",!0]:s<.65&&i>=.75?["Pink",!1]:[i<.5?"Maroon":"Red",!1]:r<20?[i<.55?"Brown":"Red",!1]:r<40?i<.55?["Brown",!1]:o?["Peach",!1]:["Orange",!1]:r<52?o?["Yellow",!0]:i<.5?["Brown",!1]:i<.8&&s>=.6?["Mustard",!1]:s<.65&&i<.95?["Gold",!1]:["Yellow",!1]:r<68?i<.55?["Olive",!1]:["Yellow",o]:r<160?i<.6&&r<100?["Olive",!1]:["Green",o]:r<190?o?["Turquoise",!0]:i<.6?["Teal",!1]:["Turquoise",!1]:r<255?i<.45?["Navy",!1]:["Blue",o]:r<290?["Purple",o]:r<320?o?["Pink",!0]:s>.5?["Magenta",!1]:["Purple",!1]:o?["Pink",!0]:s>.7?["Magenta",!1]:["Pink",!1]}function U_(n,e,t){const r=Math.floor(e*.2),s=Math.ceil(e*.8),i=Math.floor(t*.2),o=Math.ceil(t*.8),c={},l={};let u=0;for(let _=i;_<o;_++)for(let v=r;v<s;v++){const x=(_*e+v)*4;if(n[x+3]<128)continue;const[T,C]=AR(n[x],n[x+1],n[x+2]);c[T]=(c[T]||0)+1,C&&(l[T]=(l[T]||0)+1),u++}if(!u)return"";const d=Object.entries(c).sort((_,v)=>v[1]-_[1]),[m,g]=d[0];return F_.has(m)&&(l[m]||0)/g>.5?`Pastel ${m.toLowerCase()}`:m}function zu(n){const[e,t]=b.useState({loaded:!1,data:null});return b.useEffect(()=>{if(t({loaded:!1,data:null}),!!n)return Ht(J($,"groups",n),r=>t({loaded:!0,data:r.exists()?r.data():null}),()=>t({loaded:!0,data:null}))},[n]),e}const $o=new Map;function RR(n){return $o.has(n)||$o.set(n,Ze(J($,"groups",n)).then(e=>e.exists()?e.data():null).catch(()=>null)),$o.get(n)}const B_=n=>$o.delete(n);function $_(n){const[e,t]=b.useState(void 0);return b.useEffect(()=>{let r=!0;return t(void 0),RR(n).then(s=>r&&t(s)),()=>{r=!1}},[n]),e}const SR=(n,{brand:e,style:t,name:r},s,i)=>qe(J($,"groups",n),{...i?{}:{brand:e,style:t,itemName:r},needsPhoto:!0,lastScanned:xt(),lastLoc:s||""},{merge:!0});async function q_(n,e,t){var d;const r=await L_(e);let s,i,o;try{[s,i]=await Promise.all([Bf(r,800,.8),Bf(r,200,.7)]),o={tiny:ER(r,80,.65)};try{if((t?t.colourSrc:(d=(await Ze(J($,"groups",n))).data())==null?void 0:d.colourSrc)!=="manual"){const g=j_(r,96),_=U_(g.data,g.w,g.h);_&&Object.assign(o,{colour:_,colourSrc:"auto"})}}catch{}}finally{r.cleanup()}qe(J($,"groups",n),o,{merge:!0}).catch(()=>{});const c=ml(pl,`groupImages/${n}.jpg`),l=ml(pl,`groupImages/${n}_t.jpg`),u=(async()=>{await Promise.all([Lf(c,s,{contentType:"image/jpeg"}),Lf(l,i,{contentType:"image/jpeg"})]);const[m,g]=await Promise.all([jf(c),jf(l)]);await qe(J($,"groups",n),{imageUrl:m,thumbUrl:g},{merge:!0}),B_(n)})();return u.catch(()=>{}),{done:u}}async function z_(n,e){await(await q_(n,e)).done}function eo({label:n,size:e=14}){return n?f.jsxs("span",{className:"inline-flex items-center gap-1 text-xs text-slate-600 align-middle whitespace-nowrap",children:[f.jsx("span",{className:"inline-block rounded-full border border-slate-300",style:{width:e,height:e,background:bR(n)}}),n]}):null}const PR=({gid:n})=>{var e;return f.jsx(eo,{label:(e=$_(n))==null?void 0:e.colour})},CR=["code_128"],$f={facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1080}};function NR({onCode:n,onClose:e}){const t=b.useRef(null),r=b.useRef(n);r.current=n;const[s,i]=b.useState("Starting camera…"),[o,c]=b.useState(0),[l,u]=b.useState(null),d=()=>{var _,v,x;return(x=(v=(_=t.current)==null?void 0:_.srcObject)==null?void 0:v.getVideoTracks)==null?void 0:x.call(v)[0]};async function m(){const _=d();try{await _.applyConstraints({advanced:[{focusMode:"single-shot"}]}),await _.applyConstraints({advanced:[{focusMode:"continuous"}]})}catch{}}async function g(){try{await d().applyConstraints({advanced:[{torch:!l}]}),u(!l)}catch{}}return b.useEffect(()=>{let _,v,x;const T={until:0},C=D=>{const V=Date.now();!D||V<T.until||(T.until=V+1500,c(G=>G+1),i("Last: "+D),r.current(D))},j=async()=>{var V;const D=d();try{await D.applyConstraints({advanced:[{focusMode:"continuous"}]})}catch{}try{(V=D.getCapabilities)!=null&&V.call(D).torch&&u(!1)}catch{}i("Hold 15-20 cm away, barcode flat and sharp")};return(async()=>{try{if("BarcodeDetector"in window){const D=new window.BarcodeDetector({formats:CR});x=await navigator.mediaDevices.getUserMedia({video:$f}),t.current.srcObject=x,await t.current.play(),await j(),_=setInterval(async()=>{try{const V=await D.detect(t.current);V[0]&&C(V[0].rawValue)}catch{}},200)}else{const{BrowserMultiFormatReader:D}=await Ir(async()=>{const{BrowserMultiFormatReader:I}=await import("./esm-f6718664.js");return{BrowserMultiFormatReader:I}},__vite__mapDeps([3,4])),{DecodeHintType:V,BarcodeFormat:G}=await Ir(async()=>{const{DecodeHintType:I,BarcodeFormat:R}=await import("./esm-db8eec43.js");return{DecodeHintType:I,BarcodeFormat:R}},[]),A=new Map([[V.POSSIBLE_FORMATS,[G.CODE_128]],[V.TRY_HARDER,!0]]);v=await new D(A,{delayBetweenScanAttempts:80}).decodeFromConstraints({video:$f},t.current,I=>{I&&C(I.getText())}),await j()}}catch(D){i("Camera error: "+(D.message||D))}})(),()=>{clearInterval(_),v==null||v.stop(),x==null||x.getTracks().forEach(D=>D.stop())}},[]),f.jsxs("div",{className:"fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 gap-3",children:[f.jsx("video",{ref:t,playsInline:!0,muted:!0,onClick:m,className:"w-full max-w-md rounded-xl bg-black"}),f.jsxs("p",{className:"text-white text-sm text-center",children:[s," ",o>0&&f.jsxs("span",{className:"opacity-70",children:["· ",o," scanned"]})]}),f.jsx("p",{className:"text-white/60 text-xs",children:"Tap the picture to refocus"}),f.jsxs("div",{className:"flex gap-2",children:[l!==null&&f.jsx("button",{className:de,onClick:g,children:l?"Light off":"Light on"}),f.jsx("button",{className:ze,onClick:e,children:"Close camera"})]})]})}function kR(){const[n,e]=b.useState(!1),[t,r]=b.useState(""),s=`${window.location.origin}/photos`;return b.useEffect(()=>{!n||t||Ir(()=>import("./browser-1341f390.js").then(i=>i.b),__vite__mapDeps([5,1,2])).then(i=>i.toDataURL(s,{margin:1,width:220})).then(r).catch(()=>{})},[n,t,s]),f.jsxs("span",{className:"relative",children:[f.jsx("button",{className:de,onClick:()=>e(!n),children:"Phone photos link"}),n&&f.jsxs("div",{className:"absolute right-0 z-20 mt-1 bg-white border border-slate-300 rounded-xl p-3 text-center shadow-lg",children:[t?f.jsx("img",{src:t,alt:"QR",width:220,height:220}):f.jsx("p",{className:"text-sm p-6",children:"Loading…"}),f.jsx("p",{className:"text-xs text-slate-600 mt-1 max-w-[220px] break-all",children:s}),f.jsx("p",{className:"text-xs text-slate-500 mt-1",children:"Scan with the phone, log in with your PIN."})]})]})}const qo=n=>"₹"+Math.round(n||0).toLocaleString("en-IN");function G_(n){const e=new Map;for(const[t,r]of n){const s=e.get(r[4]);s?s.push(t):e.set(r[4],[t])}return e}function qf(n,e){let t=1/0,r=-1/0;for(const s of n||[]){const i=e.get(s);typeof i=="number"&&(i<t&&(t=i),i>r&&(r=i))}return t===1/0?null:[t,r]}const DR=n=>n?n[0]===n[1]?qo(n[0]):`${qo(n[0])} – ${qo(n[1])}`:"not set";function VR({edits:n,existing:e,existingPrices:t,chunkOf:r}){const s=G_(e),i=new Map(e),o=new Map(t),c=new Set,l=new Set;let u=0;for(const{gid:m,rate:g}of n)for(const _ of s.get(m)||[]){const v=[...o.get(_)||[null,null,null,null]];v[2]=g,o.set(_,v),l.add(r(_)),i.set(_,[...e.get(_).slice(0,5),1]),c.add(r(_)),u++}const d=new Map;for(const[m,g]of o)typeof g[2]=="number"&&d.set(m,g[2]);return{cat:i,pr:o,rates:d,tc:c,tp:l,n:u}}const zf=n=>String(n??"").toLowerCase().replace(/[^a-z0-9]+/g,""),OR={barcode:"barcode",itemname:"name",brand:"brand",size:"size",style:"style",purp:"pur",purchaseprice:"pur",purchaserate:"pur",mrp:"mrp",rate:"rate",wp:"wp"},MR=n=>typeof n=="number"?n.toLocaleString("en-US",{useGrouping:!1,maximumFractionDigits:0}):String(n??""),Ao=n=>n==null?"":String(n).trim(),jt=n=>{if(n===""||n==null)return null;const e=typeof n=="number"?n:parseFloat(String(n).replace(/[₹,\s]/g,""));return Number.isFinite(e)?e:null};function wS(n){const e=n.findIndex(u=>u.some(d=>zf(d)==="barcode"));if(e<0)throw new Error('No "Barcode" header row found in the file.');const t={};n[e].forEach((u,d)=>{const m=OR[zf(u)];m&&t[m]===void 0&&(t[m]=d)});const r=["barcode","name","brand"].filter(u=>t[u]===void 0);if(r.length)throw new Error(`Missing column(s): ${r.join(", ")}`);const s=[],i=[];for(let u=e+1;u<n.length;u++){const d=n[u];if(!d||d.every(x=>x===""||x==null))continue;const m=x=>t[x]===void 0?"":d[t[x]],g=D_(MR(m("barcode"))),_=Ao(m("name")),v=Ao(m("brand"));if(!g){i.push({row:u+1,reason:"empty barcode"});continue}if(!_||!v){i.push({row:u+1,barcode:g,reason:"empty item name or brand"});continue}s.push({row:u+1,barcode:g,name:_,brand:v,size:Ao(m("size")),style:Ao(m("style")),pur:jt(m("pur")),mrp:jt(m("mrp")),rate:jt(m("rate")),wp:jt(m("wp"))})}const o=new Map,c=[];for(const u of s)o.has(u.barcode)&&c.push({row:o.get(u.barcode).row,barcode:u.barcode,reason:"duplicate barcode, later row used"}),o.set(u.barcode,u);const l=["size","style","pur","mrp","rate","wp"].filter(u=>t[u]===void 0);return{rows:[...o.values()],skipped:i,dups:c,notFound:l}}function IS(n){let e=null;for(const t of n){if(!/^\d+$/.test(t))continue;const r=BigInt(t);(e===null||r>e)&&(e=r)}return e===null?null:e.toString()}function ES(n,e){if(e==null)return 0;const t=BigInt(e);let r=0;for(const s of n)/^\d+$/.test(s)&&BigInt(s)>t&&r++;return r}async function vl(n){const e=jr($);n.forEach(t=>t(e));try{await e.commit()}catch(t){if(n.length>1&&/too big|exceed|size/i.test(String(t.message))){const r=n.length>>1;await vl(n.slice(0,r)),await vl(n.slice(r))}else throw t}}async function Ot(n,e,t=400){for(let r=0;r<n.length;r+=t){const s=n.slice(r,r+t);await vl(s),e==null||e(s.length)}}const Pt=(n,e,t)=>[...cR(n,e)].map(([r,s])=>i=>i.set(J($,t,String(r)),{m:s})),ks=3;async function Ds(n,e,t=new Set){const r=Date.now(),s={},i={},o={};n.forEach(l=>{s[l]=r}),e.forEach(l=>{i[l]=r}),t.forEach(l=>{o[l]=r});const c={};n.size&&(c.cv=s),e.size&&(c.pv=i),t.size&&(c.rv=o),Object.keys(c).length&&await qe(J($,"meta","catalogVersion"),c,{merge:!0})}const qa=n=>{const e=new Map;for(const[t,r]of n)typeof r[2]=="number"&&e.set(t,r[2]);return e},LR=n=>n.nextPrice[2]!==n.oldPrice[2];async function TS({plan:n,existing:e,existingPrices:t,fileName:r,parsed:s,onProgress:i}){const o=new Map(e),c=new Map(t),l=new Set,u=new Set,d=new Set;for(const C of n.entries)C.apply&&(C.catChanged&&(o.set(C.barcode,C.next),l.add(Ut(C.barcode))),C.priceChanged&&(c.set(C.barcode,C.nextPrice),u.add(Ut(C.barcode)),LR(C)&&d.add(Ut(C.barcode))));const m=[...Pt(o,l,"catalog"),...Pt(c,u,"catalogPrices"),...Pt(qa(c),d,"catalogRates")],g=[...n.newGids].map(([C,j])=>L=>L.set(J($,"groups",C),{...j,imageUrl:"",thumbUrl:"",needsPhoto:!1,lastScanned:null,custom:{}})),_=m.length+g.length||1;let v=0;const x=C=>{v+=C,i==null||i(Math.min(1,v/_))};await Ot(m,x,ks),await Ot(g,x,400),await Ds(l,u,d);const T=n.counts;await Ua(be($,"importLogs"),{fileName:r,at:xt(),new:T.new,changed:T.changed,unchanged:T.unchanged,regrouped:T.regrouped,regroupSkipped:T.regroupSkipped,lockedFound:T.locked,overridden:n.entries.filter(C=>C.status==="locked"&&C.apply).length,skipped:s.skipped.length,duplicates:s.dups.length}),Pe("import",`${r}: ${T.new} new, ${T.changed} changed, ${T.locked} locked`)}async function jR({existing:n,existingPrices:e=new Map,onProgress:t}){const r=await Ft(be($,"newItems")),s=new Map(n),i=new Map(e),o=new Set,c=new Set,l=new Set,u=new Map;let d=0;r.forEach(m=>{const g=m.data();if(s.has(m.id))return;s.set(m.id,[g.name,g.brand,g.size||"",g.style||"",g.gid]),o.add(Ut(m.id)),d++;const _=[jt(g.pur),jt(g.mrp),jt(g.rate),jt(g.wp)];_.some(v=>v!==null)&&(i.set(m.id,_),c.add(Ut(m.id)),_[2]!==null&&l.add(Ut(m.id))),(g.colour||g.custom&&Object.keys(g.custom).length)&&u.set(g.gid,g)});for(const[m,g]of u){const _=J($,"groups",m),v=await Ze(_),x=v.exists()?v.data():null,T={};x||Object.assign(T,{brand:g.brand,style:g.style||"",itemName:g.name,needsPhoto:!0}),g.colour&&!(x!=null&&x.colour)&&(T.colour=g.colour,T.colourSrc="manual");const C={...g.custom||{},...(x==null?void 0:x.custom)||{}};Object.keys(C).length&&(T.custom=C),Object.keys(T).length&&await qe(_,T,{merge:!0})}return await Ot([...Pt(s,o,"catalog"),...Pt(i,c,"catalogPrices"),...Pt(qa(i),l,"catalogRates")],null,ks),await Ot(r.docs.map(m=>g=>g.delete(m.ref)),t,400),await Ds(o,c,l),Pe("newItems.apply",`${d} items`),d}async function FR({src:n,tgt:e,existing:t}){if(n===e)throw new Error("Pick two different designs.");const r=new Map(t),s=new Set;let i=0;for(const[l,u]of t)u[4]===n&&(r.set(l,[...u.slice(0,4),e,...u.slice(5)]),s.add(Ut(l)),i++);await Ot(Pt(r,s,"catalog"),null,ks),await qe(J($,"settings","gidAlias"),{map:{[n]:e}},{merge:!0});const[o,c]=await Promise.all([Ze(J($,"groups",n)),Ze(J($,"groups",e))]);if(o.exists()&&o.data().imageUrl&&!(c.exists()&&c.data().imageUrl)){const{imageUrl:l,thumbUrl:u}=o.data();await qe(J($,"groups",e),{imageUrl:l,thumbUrl:u,needsPhoto:!1},{merge:!0})}return o.exists()&&await Du(J($,"groups",n)),await Ds(s,new Set),Pe("design.merge",`${n} -> ${e} (${i} barcodes)`),i}async function UR({gid:n,design:e,rows:t,custom:r,colour:s,existing:i,existingPrices:o}){const c=e.name.trim(),l=e.brand.trim(),u=e.style.trim();if(!c||!l)throw new Error("Item name and brand are required.");const d=k_(l,u,c);if(d!==n){for(const V of i.values())if(V[4]===d)throw new Error("Another design already has this name, brand and style. Use Merge instead.")}const m=new Map(i),g=new Map(o),_=new Set,v=new Set,x=new Set;let T=0;for(const V of t){const G=i.get(V.barcode);if(!G)continue;const A=[c,l,String(V.size??"").trim(),u,d],w=[jt(V.pur),jt(V.mrp),jt(V.rate),jt(V.wp)],I=o.get(V.barcode)||[null,null,null,null],R=A.some((P,E)=>P!==G[E]),S=w.some((P,E)=>P!==I[E]);!R&&!S||(m.set(V.barcode,[...A,1]),_.add(Ut(V.barcode)),T++,S&&(g.set(V.barcode,w),v.add(Ut(V.barcode)),w[2]!==I[2]&&x.add(Ut(V.barcode))))}const C=J($,"groups",n),j=await Ze(C),L=j.exists()?j.data():{imageUrl:"",thumbUrl:"",needsPhoto:!1,lastScanned:null},D=s===void 0||s===(L.colour||"")?{}:{colour:s,colourSrc:s?"manual":""};return d!==n?await qe(J($,"groups",d),{...L,brand:l,style:u,itemName:c,custom:r,...D}):await qe(C,{brand:l,style:u,itemName:c,custom:r,...D},{merge:!0}),await Ot([...Pt(m,_,"catalog"),...Pt(g,v,"catalogPrices"),...Pt(qa(g),x,"catalogRates")],null,ks),await Ds(_,v,x),d!==n&&(j.exists()&&await Du(C),await qe(J($,"settings","gidAlias"),{map:{[n]:d}},{merge:!0})),Pe("item.edit",`${n}${d!==n?" -> "+d:""} (${T} barcodes)`),d}async function bS({onStep:n}){n==null||n("Removing catalog and prices…");const e=[];for(let i=0;i<40;i++)e.push(o=>o.delete(J($,"catalog",String(i)))),e.push(o=>o.delete(J($,"catalogPrices",String(i)))),e.push(o=>o.delete(J($,"catalogRates",String(i))));await Ot(e,null,4),n==null||n("Removing designs…");const t=await Ft(be($,"groups"));await Ot(t.docs.map(i=>o=>o.delete(i.ref)),null,400),n==null||n("Removing staff-added items…");const r=await Ft(be($,"newItems"));await Ot(r.docs.map(i=>o=>o.delete(i.ref)),null,400);const s=await Ft(be($,"rateEdits"));await Ot(s.docs.map(i=>o=>o.delete(i.ref)),null,400),n==null||n("Removing photos…");try{const i=await ZA(ml(pl,"groupImages"));for(let o=0;o<i.items.length;o+=10)await Promise.all(i.items.slice(o,o+10).map(c=>eR(c).catch(()=>{})))}catch{}await Du(J($,"settings","gidAlias")).catch(()=>{}),await qe(J($,"meta","catalogVersion"),{cv:{},pv:{},rv:{}}),Pe("items.reset","all item data erased")}async function BR({edits:n,existing:e,existingPrices:t}){if(!n.length)return 0;const{cat:r,pr:s,rates:i,tc:o,tp:c,n:l}=VR({edits:n,existing:e,existingPrices:t,chunkOf:Ut});return await Ot([...Pt(r,o,"catalog"),...Pt(s,c,"catalogPrices"),...Pt(i,c,"catalogRates")],null,ks),await Ds(o,c,c),await Ot(n.map(u=>d=>d.delete(J($,"rateEdits",u.gid))),null,400).catch(()=>{}),Pe("rate.apply",n.map(u=>`${u.gid}=${u.rate}`).join(", ").slice(0,900)),l}async function xS(){const n=await Ft(be($,"catalogPrices")),e=new Map;n.forEach(s=>{for(const[i,o]of Object.entries(s.data().m||{}))e.set(i,o)});const t=qa(e),r=new Set(Array.from({length:40},(s,i)=>i));return await Ot(Pt(t,r,"catalogRates"),null,ks),await Ds(r,r,r),Pe("rates.publish",`${t.size} rates`),t.size}const $R={notStarted:"slate",inProgress:"amber",done:"green"},Gf=n=>n!=null&&n.toDate?n.toDate().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"";function qR(){var m;const{name:n}=tr(),e=Ns(),t=fR(),r=M_(),[s,i]=b.useState(localStorage.getItem("sid")||""),[o,c]=b.useState(localStorage.getItem("loc")||""),l=t.list.find(g=>g.id===s),u=r.list.find(g=>g.id===o);if(b.useEffect(()=>{t.loaded&&!l&&t.list.length===1&&(i(t.list[0].id),localStorage.setItem("sid",t.list[0].id))},[t,l]),e.status==="loading"||e.status==="idle")return f.jsx(Be,{children:"Loading catalog…"});if(e.status==="error")return f.jsxs(Be,{children:[f.jsxs("p",{className:"text-red-600 text-sm",children:["Could not load the catalog: ",String(((m=e.error)==null?void 0:m.message)||e.error)]}),f.jsx("button",{className:`${ze} mt-2`,onClick:e.reload,children:"Retry"})]});if(!e.map.size&&!e.news.size)return f.jsx(Be,{children:"The catalog is empty. An admin needs to import the Excel file first."});if(!l)return f.jsxs(Be,{children:[f.jsx("h2",{className:"text-lg font-semibold mb-2",children:"Choose a stock-take session"}),!t.loaded&&f.jsx("p",{className:"text-sm text-slate-500",children:"Loading…"}),t.loaded&&!t.list.length&&f.jsx("p",{className:"text-sm text-slate-600",children:"No open session. Ask an admin to create one (Setup > Sessions)."}),f.jsx("div",{className:"flex flex-wrap gap-2",children:t.list.map(g=>f.jsx("button",{className:ze,onClick:()=>{i(g.id),localStorage.setItem("sid",g.id)},children:g.name},g.id))})]});async function d(g){if(!(g.status==="inProgress"&&g.claimedBy&&g.claimedBy!==n&&!window.confirm(`${g.claimedBy} is already counting ${g.name}. Join anyway?`))&&!(g.status==="done"&&!window.confirm(`${g.name} is marked done. Count it again?`))){try{await zt(J($,"locations",g.id),{status:"inProgress",claimedBy:n})}catch{}localStorage.setItem("loc",g.id),c(g.id)}}return u?f.jsx(zR,{session:l,loc:u,onChangeLoc:()=>{localStorage.removeItem("loc"),c("")}},`${s}:${u.id}`):f.jsxs(Be,{children:[f.jsxs("div",{className:"flex items-center justify-between mb-2",children:[f.jsx("h2",{className:"text-lg font-semibold",children:"Select location"}),f.jsxs("span",{className:"text-sm text-slate-600",children:[l.name," · ",f.jsx("button",{className:"underline",onClick:()=>{i(""),localStorage.removeItem("sid")},children:"change"})]})]}),f.jsx("p",{className:"text-sm text-slate-600 mb-3",children:"Scanning stays locked until you choose where you are counting."}),f.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-2",children:r.list.map(g=>f.jsxs("button",{onClick:()=>d(g),className:"rounded-xl border border-slate-300 bg-white p-3 text-left active:bg-slate-100",children:[f.jsx("div",{className:"font-medium",children:g.name}),f.jsxs(Gt,{tone:$R[g.status],children:[g.status,g.claimedBy?` · ${g.claimedBy}`:""]})]},g.id))}),r.loaded&&!r.list.length&&f.jsx("p",{className:"text-sm text-slate-600",children:"No locations yet. An admin adds them under Setup > Locations."})]})}function zR({session:n,loc:e,onChangeLoc:t}){var He,nt,Nt,kt,Se,te,rt,Vs;const{user:r,name:s,role:i}=tr(),o=Ns(),c=n.id,l=b.useMemo(()=>({uid:r.uid,name:s}),[r.uid,s]),[u,d]=b.useState(new Map),[m,g]=b.useState([]),[_,v]=b.useState("live"),[x,T]=b.useState(!1),[C,j]=b.useState(null),[L,D]=b.useState(null),[V,G]=b.useState(null),[A,w]=b.useState(""),[I,R]=b.useState(!1),[S,P]=b.useState(0),[E,Ve]=b.useState(""),_t=b.useRef(null),yt=b.useRef({code:"",t:0}),Z=b.useRef(!0),se=b.useRef(new Set),oe=zu((He=C==null?void 0:C.entry)==null?void 0:He[4]);b.useEffect(()=>Ht(ct(be($,"sessions",c,"counts"),Bt("locationId","==",e.id)),F=>{const q=new Map;F.forEach(le=>{const ye=le.data();ye.qty>0&&q.set(ye.barcode,ye.qty)}),d(q),Z.current&&(Z.current=!1,P([...q.values()].reduce((le,ye)=>le+ye,0)))},F=>w(F.message)),[c,e.id]);const[H,X]=b.useState(100);b.useEffect(()=>Ht(ct(be($,"sessions",c,"scans"),Bt("locationId","==",e.id),Lr("at","desc"),Vi(H)),F=>g(F.docs.map(q=>({id:q.id,pending:q.metadata.hasPendingWrites,...q.data({serverTimestamps:"estimate"})}))),F=>w(F.message)),[c,e.id,H]),b.useEffect(()=>{var q;if(!C||!oe.loaded||(q=oe.data)!=null&&q.imageUrl)return;const F=C.entry[4];se.current.has(F)||(se.current.add(F),SR(F,{brand:C.entry[1],style:C.entry[3],name:C.entry[0]},e.name,!!oe.data).catch(()=>{}))},[C,oe.loaded,(nt=oe.data)==null?void 0:nt.imageUrl,e.name]),b.useEffect(()=>{const F=setInterval(()=>{var le;const q=document.activeElement;!I&&!V&&(!q||q===document.body)&&((le=_t.current)==null||le.focus())},800);return()=>clearInterval(F)},[I,V]);const ie=b.useMemo(()=>{const F=[];for(const q of m)q.source==="scan"&&u.has(q.barcode)&&!F.includes(q.barcode)&&F.push(q.barcode);for(const q of u.keys())F.includes(q)||F.push(q);return F.map(q=>[q,u.get(q)])},[m,u]),ae=b.useMemo(()=>[...u.values()].reduce((F,q)=>F+q,0),[u]),Ke=m.filter(F=>F.uid===r.uid),Re=F=>w(String(F.message||F)),We=F=>_R({sid:c,barcodes:F,map:o.map}).catch(()=>{}),ge=(F,q,le)=>{const ye=xc({sid:c,locId:e.id,barcode:F,qty:q,source:le,user:l,onErr:Re});return q<0&&ye.then(()=>We([F])),ye};function Je(F){const q=D_(F);if(!q)return;const le=o.lookup(q);if(!le){Rc("bad"),G(q);return}const ye=Date.now(),st=yt.current.code===q&&ye-yt.current.t<2e3;yt.current={code:q,t:ye},ge(q,1,"scan"),Rc(st?"warn":"ok"),w(""),j({code:q,entry:le,dup:st,at:ye})}const Ct=F=>{if(F.key==="Enter"||F.key==="Tab"){F.preventDefault();const q=F.currentTarget.value;F.currentTarget.value="",q.trim()&&Je(q)}},Qt=()=>{const F=Ke[0];F&&Ac({sid:c,scan:F,user:l,onErr:Re}).then(()=>We([F.barcode])),j(null)},En=F=>{window.confirm("Delete this scan?")&&(Ac({sid:c,scan:F,user:l,onErr:Re}).then(()=>We([F.barcode])),Pe("scan.delete",`${F.barcode} x${F.qty} at ${e.name} (scanned by ${F.name})`))};async function nr(F){const q=Gf(F.at);if(window.confirm(`Delete ALL scans at ${e.name} made BEFORE this one (${q})? This scan and everything after it stay. Download a backup first if you are unsure.`))try{const{n:le,pieces:ye,barcodes:st}=await gR({sid:c,locId:e.id,scan:F});We(st),Pe("scan.deleteBefore",`${e.name}: ${le} scans (${ye} pieces) before ${F.barcode} at ${q}`),window.alert(`${le} scans (${ye} pieces) removed.`)}catch(le){Re(le)}}const Tn=b.useMemo(()=>{var ye;if(!L)return[];const F=(ye=o.lookup(L))==null?void 0:ye[4],q=[],le=new Set;for(const st of[o.map,o.news])for(const[lt,it]of st)it[4]===F&&!le.has(lt)&&(le.add(lt),q.push([lt,it[2]||"–",u.get(lt)||0]));return q.sort((st,lt)=>String(st[1]).localeCompare(String(lt[1]),void 0,{numeric:!0}))},[L,o.map,o.news,u]),bn=F=>{var ye,st,lt,it;const q=L;if(!q||!F||F===q)return D(null);const le=Ke.find(on=>on.barcode===q&&on.locationId===e.id&&on.qty>0&&!on.tag);le?Ac({sid:c,scan:le,user:l,onErr:Re}):xc({sid:c,locId:e.id,barcode:q,qty:-1,source:"manual",user:l,onErr:Re}),xc({sid:c,locId:e.id,barcode:F,qty:1,source:le?"scan":"manual",user:l,onErr:Re,tag:q}),Pe("scan.size",`${(ye=o.lookup(q))==null?void 0:ye[0]}: ${(st=o.lookup(q))==null?void 0:st[2]} -> ${(lt=o.lookup(F))==null?void 0:lt[2]} at ${e.name}`),(C==null?void 0:C.code)===q&&j({code:F,entry:o.lookup(F),dup:!1,at:Date.now(),tagSize:(it=o.lookup(q))==null?void 0:it[2]}),D(null),setTimeout(()=>We([q]),1500)},rr=(F,q)=>{const le=window.prompt(`Exact quantity of this item at ${e.name}`,String(q));if(le===null)return;const ye=parseInt(le,10);if(!(ye>=0))return w("Enter a whole number, 0 or more.");ye!==q&&ge(F,ye-q,"manual")};async function sr(F){const q={barcode:V,name:F.name.trim(),brand:F.brand.trim(),size:F.size.trim(),style:F.style.trim()};q.gid=k_(q.brand,q.style,q.name);const le={},ye=it=>{const on=parseFloat(String(it).replace(/[₹,\s]/g,""));return Number.isFinite(on)?on:null};ye(F.rate)!==null&&(le.rate=ye(F.rate)),i==="admin"&&["pur","mrp","wp"].forEach(it=>{ye(F[it])!==null&&(le[it]=ye(F[it]))}),F.colour.trim()&&(le.colour=F.colour.trim());const st=Object.fromEntries(Object.entries(F.custom).filter(([,it])=>String(it).trim()!==""));Object.keys(st).length&&(le.custom=st);try{await qe(J($,"newItems",V),{...q,...le,by:s,at:xt()}),i==="admin"&&(await jR({existing:o.map,existingPrices:await o.loadPrices()}),await o.reload())}catch(it){return Re(new Error("Could not add the item (it may already exist): "+it.message))}const lt=V;G(null),ge(lt,1,"scan"),Rc("ok"),j({code:lt,entry:[q.name,q.brand,q.size,q.style,q.gid],dup:!1,at:Date.now()})}async function Fr(){if(window.confirm(`Mark ${e.name} as done?`)){try{await zt(J($,"locations",e.id),{status:"done",claimedBy:""})}catch{}t()}}async function Ur(){if(window.confirm(`Delete ALL counts at ${e.name} in this session and start again?`))try{const{n:F,barcodes:q}=await pR(c,e.id);We(q),Pe("location.clear",`${e.name}: ${F} scans removed`),P(0),j(null)}catch(F){Re(F)}}const U=b.useMemo(()=>E.trim().length>=2?o.search(E):[],[E,o]),re=x?Ke:m,Ee=C&&oe.loaded&&!((Nt=oe.data)!=null&&Nt.imageUrl);return f.jsxs("div",{className:"space-y-3",children:[f.jsxs(Be,{className:"flex flex-wrap items-center gap-2 !p-3",children:[f.jsxs("div",{className:"min-w-0",children:[f.jsx("div",{className:"text-xs text-slate-500",children:n.name}),f.jsx("div",{className:"font-semibold text-lg leading-tight",children:e.name})]}),f.jsxs("div",{className:"ml-auto flex flex-wrap gap-2 print:hidden",children:[f.jsx(kR,{}),f.jsx("button",{className:de,onClick:()=>R(!0),children:"Camera"}),f.jsx("button",{className:de,onClick:t,children:"Change location"}),f.jsx("button",{className:de,onClick:Fr,children:"Mark done"})]})]}),S>0&&f.jsxs("div",{className:"rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm flex flex-wrap items-center gap-2",children:[f.jsxs("span",{children:[e.name," already has ",S," pieces counted in this session."]}),f.jsx("button",{className:de,onClick:()=>P(0),children:"Continue adding"}),i==="admin"&&f.jsx("button",{className:_l,onClick:Ur,children:"Clear and restart"})]}),f.jsxs(Be,{className:"!p-3",children:[f.jsx("input",{ref:_t,autoFocus:!0,onKeyDown:Ct,className:`${he} text-lg`,placeholder:"Scan barcode here…",inputMode:"none","aria-label":"Scan barcode"}),f.jsxs("div",{className:"mt-2 flex gap-4 text-sm text-slate-600",children:[f.jsxs("span",{children:[f.jsx("b",{className:"text-slate-900",children:ae})," pieces here"]}),f.jsxs("span",{children:[f.jsx("b",{className:"text-slate-900",children:u.size})," barcodes"]})]}),A&&f.jsx("p",{className:"text-sm text-red-600 mt-1",children:A})]}),C&&f.jsxs(Be,{className:`!p-3 flex gap-3 ${C.dup?"border-amber-400 bg-amber-50":"border-green-300 bg-green-50"}`,children:[(kt=oe.data)!=null&&kt.thumbUrl||(Se=oe.data)!=null&&Se.imageUrl||(te=oe.data)!=null&&te.tiny?f.jsx("img",{src:oe.data.thumbUrl||oe.data.imageUrl||oe.data.tiny,alt:"",className:"w-24 h-24 rounded-lg object-cover bg-white shrink-0"}):f.jsx("div",{className:"w-24 h-24 rounded-lg bg-white text-slate-400 text-xs flex items-center justify-center shrink-0",children:"no photo"}),f.jsxs("div",{className:"min-w-0 flex-1",children:[f.jsx("div",{className:"text-lg font-semibold leading-tight",children:C.entry[0]}),f.jsxs("div",{className:"text-sm text-slate-700",children:[C.entry[1],C.entry[3]?` · ${C.entry[3]}`:"",C.entry[2]?` · Size ${C.entry[2]}`:""," ",C.tagSize&&f.jsxs("span",{className:"text-amber-700",children:["(tag said ",C.tagSize,")"]})," ",f.jsx(eo,{label:(rt=oe.data)==null?void 0:rt.colour})]}),f.jsxs("div",{className:"text-sm mt-1",children:["At ",e.name,": ",f.jsx("b",{className:"text-xl",children:u.get(C.code)||0})]}),f.jsxs("div",{className:"flex flex-wrap gap-1 mt-1 items-center",children:[C.dup&&f.jsx(Gt,{tone:"amber",children:"Possible double scan"}),Ee&&f.jsxs(Gt,{tone:"amber",children:["Photo pending · Design ",C.entry[0]]}),C&&oe.loaded&&((Vs=oe.data)==null?void 0:Vs.imageUrl)&&f.jsxs(Gt,{tone:"green",children:["Photo added ✓ · Design ",C.entry[0]]}),f.jsx("button",{className:`${C.dup?ze:de} !py-1`,onClick:Qt,children:"Undo"}),f.jsx("button",{className:`${de} !py-1`,onClick:()=>D(C.code),children:"Change size"})]})]})]}),f.jsxs(Be,{className:"!p-3",children:[f.jsx("input",{className:he,placeholder:"Barcode damaged? Search item by name, brand or size…",value:E,onChange:F=>Ve(F.target.value)}),U.length>0&&f.jsx("ul",{className:"mt-2 divide-y divide-slate-100 max-h-72 overflow-auto",children:U.map(([F,q])=>f.jsxs("li",{className:"py-1.5 flex items-center gap-2",children:[f.jsxs("div",{className:"min-w-0 flex-1 text-sm",children:[f.jsx("b",{children:q[0]})," · ",q[1]," ",q[3]," ",q[2]&&`· ${q[2]}`,f.jsx("div",{className:"text-xs text-slate-500",children:F})]}),f.jsx("button",{className:ze,onClick:()=>{Je(F),Ve("")},children:"+1"})]},F))})]}),f.jsxs("div",{className:"flex items-center gap-2 print:hidden",children:[[["live","Live scans"],["items","Counted items"]].map(([F,q])=>f.jsx("button",{onClick:()=>v(F),className:`px-3 py-1.5 rounded-full text-sm ${_===F?"bg-slate-900 text-white":"bg-white border border-slate-300"}`,children:q},F)),f.jsx("button",{className:`${_l} ml-auto`,onClick:Qt,disabled:!Ke.length,children:"Undo last scan"})]}),_==="live"?f.jsxs(Be,{className:"!p-3",children:[f.jsxs("label",{className:"text-sm flex items-center gap-2 mb-2",children:[f.jsx("input",{type:"checkbox",checked:x,onChange:F=>T(F.target.checked)})," Only my scans"]}),f.jsxs("ul",{className:"divide-y divide-slate-100",children:[re.map(F=>{var le;const q=o.lookup(F.barcode);return f.jsxs("li",{className:"py-1.5 flex items-center gap-2 text-sm",children:[f.jsx("span",{className:"text-xs text-slate-500 w-16 shrink-0",children:Gf(F.at)}),f.jsxs("span",{className:"min-w-0 flex-1 truncate",children:[q?`${q[0]} · ${q[1]}${q[2]?" · "+q[2]:""}`:F.barcode,F.tag&&((le=o.lookup(F.tag))!=null&&le[2])?` (tag ${o.lookup(F.tag)[2]})`:""]}),f.jsxs("span",{className:`font-semibold ${F.qty<0?"text-red-600":""}`,children:[F.qty>0?"+":"",F.qty]}),f.jsx("span",{className:"text-xs text-slate-500 hidden sm:inline",children:F.name}),F.pending&&f.jsx("span",{className:"text-xs text-amber-600",children:"syncing"}),(F.uid===r.uid||i==="admin")&&f.jsx("button",{className:"text-red-600 text-xs underline",onClick:()=>En(F),children:"delete"}),i==="admin"&&!F.pending&&f.jsx("button",{className:"text-red-600 text-xs underline",onClick:()=>nr(F),children:"delete all before"})]},F.id)}),!re.length&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No scans yet."})]}),m.length>=H&&f.jsx("button",{className:"mt-2 text-sm underline text-slate-600",onClick:()=>X(F=>F+300),children:"Show more (older scans)"})]}):f.jsx(Be,{className:"!p-3",children:f.jsxs("ul",{className:"divide-y divide-slate-100",children:[[...ie].map(([F,q])=>{const le=o.lookup(F);return f.jsxs("li",{className:"py-1.5 flex items-center gap-2 text-sm",children:[f.jsx("span",{className:"min-w-0 flex-1 truncate",children:le?`${le[0]} · ${le[1]}${le[2]?" · "+le[2]:""}`:F}),f.jsx("button",{className:de,onClick:()=>D(F),children:"Size"}),f.jsx("button",{className:de,onClick:()=>ge(F,-1,"manual"),children:"−"}),f.jsx("button",{className:"min-w-10 font-semibold underline",onClick:()=>rr(F,q),children:q}),f.jsx("button",{className:de,onClick:()=>ge(F,1,"manual"),children:"+"})]},F)}),!u.size&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"Nothing counted here yet."})]})}),L&&f.jsx(KR,{entry:o.lookup(L),from:L,options:Tn,onMove:bn,onClose:()=>D(null)}),V&&f.jsx(GR,{role:i,code:V,onAdd:sr,onClose:()=>G(null)}),I&&f.jsx(NR,{onCode:Je,onClose:()=>R(!1)})]})}function GR({role:n,code:e,onAdd:t,onClose:r}){const[s,i]=b.useState({name:"",brand:"",size:"",style:"",colour:"",rate:"",pur:"",mrp:"",wp:"",custom:{}}),[o,c]=b.useState(!1),[l,u]=b.useState([]);b.useEffect(()=>{Ze(J($,"settings","customFields")).then(_=>{var v;return u(((v=_.data())==null?void 0:v.fields)||[])}).catch(()=>{})},[]);const d=_=>v=>i({...s,[_]:v.target.value}),m=(_,v)=>i({...s,custom:{...s.custom,[_]:v}}),g=s.name.trim()&&s.brand.trim()&&s.size.trim();return f.jsx("div",{className:"fixed inset-0 z-40 bg-black/50 flex items-end sm:items-center justify-center p-3 overflow-auto",children:f.jsxs("div",{className:"bg-white rounded-2xl p-4 w-full max-w-md border-2 border-red-400 max-h-full overflow-auto",children:[f.jsx("h3",{className:"font-semibold text-red-700",children:"Unknown barcode"}),f.jsx("p",{className:"font-mono text-sm mb-3",children:e}),o?f.jsxs("form",{className:"space-y-2",onSubmit:_=>{_.preventDefault(),g&&t(s)},children:[f.jsx("input",{className:he,placeholder:"Item name *",value:s.name,onChange:d("name"),autoFocus:!0}),f.jsx("input",{className:he,placeholder:"Brand *",value:s.brand,onChange:d("brand")}),f.jsxs("div",{className:"flex gap-2",children:[f.jsx("input",{className:he,placeholder:"Size *",value:s.size,onChange:d("size")}),f.jsx("input",{className:he,placeholder:"Style",value:s.style,onChange:d("style")})]}),f.jsx("input",{className:he,list:"uk-colours",placeholder:"Colour",value:s.colour,onChange:d("colour")}),f.jsx("datalist",{id:"uk-colours",children:qu.map(_=>f.jsx("option",{value:_},_))}),f.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[f.jsx("input",{className:he,inputMode:"decimal",placeholder:"Rate",value:s.rate,onChange:d("rate")}),n==="admin"&&f.jsxs(f.Fragment,{children:[f.jsx("input",{className:he,inputMode:"decimal",placeholder:"Pur.P.",value:s.pur,onChange:d("pur")}),f.jsx("input",{className:he,inputMode:"decimal",placeholder:"MRP",value:s.mrp,onChange:d("mrp")}),f.jsx("input",{className:he,inputMode:"decimal",placeholder:"WP",value:s.wp,onChange:d("wp")})]})]}),l.map(_=>_.type==="dropdown"?f.jsxs("select",{className:he,value:s.custom[_.key]??"",onChange:v=>m(_.key,v.target.value),children:[f.jsx("option",{value:"",children:_.label}),_.options.map(v=>f.jsx("option",{children:v},v))]},_.key):f.jsx("input",{className:he,type:_.type==="number"?"number":"text",placeholder:_.label,value:s.custom[_.key]??"",onChange:v=>m(_.key,v.target.value)},_.key)),f.jsxs("div",{className:"flex gap-2",children:[f.jsx("button",{className:ze,disabled:!g,children:"Add and count"}),f.jsx("button",{type:"button",className:de,onClick:r,children:"Cancel"})]}),f.jsxs("p",{className:"text-xs text-slate-500",children:[n==="admin"?"Goes straight into the catalog.":"An admin applies it to the catalog from the Import page. Add the photo in the Photos tab."," Name, brand and size are required."]})]}):f.jsxs("div",{className:"flex flex-col gap-2",children:[f.jsx("button",{className:ze,onClick:()=>c(!0),children:"Add as new item and count it"}),f.jsx("button",{className:de,onClick:r,children:"Dismiss"})]})]})})}function KR({entry:n,from:e,options:t,onMove:r,onClose:s}){var l;const[i,o]=b.useState(""),c=t.find(u=>u[0]===e);return f.jsx("div",{className:"fixed inset-0 z-40 bg-black/50 flex items-end sm:items-center justify-center p-3",children:f.jsxs("div",{className:"bg-white rounded-2xl p-4 w-full max-w-md",children:[f.jsx("h3",{className:"font-semibold",children:"Which size is this piece?"}),f.jsxs("p",{className:"text-sm text-slate-600 mb-3",children:[n==null?void 0:n[0]," · ",n==null?void 0:n[1],". Tag scanned: ",f.jsx("b",{children:(c==null?void 0:c[1])||"–"}),". Pick the real size."]}),f.jsx("div",{className:"grid grid-cols-2 gap-2",children:t.map(([u,d,m])=>f.jsxs("button",{disabled:u===e,onClick:()=>o(u),className:`rounded-lg border px-3 py-2 text-left flex justify-between items-center ${u===e?"bg-slate-100 text-slate-400":i===u?"border-2 border-blue-600":"border-slate-300"}`,children:[f.jsx("span",{className:"font-medium",children:d}),f.jsx("span",{className:"text-xs text-slate-500",children:u===e?"scanned":`${m} counted`})]},u))}),f.jsxs("div",{className:"flex gap-2 mt-3",children:[f.jsx("button",{className:de,onClick:s,children:"Cancel"}),f.jsx("button",{className:ze,disabled:!i,onClick:()=>r(i),children:i?`Move 1 piece to ${(l=t.find(u=>u[0]===i))==null?void 0:l[1]}`:"Pick a size"})]})]})})}const Kf=["XXS","XS","S","M","L","XL","XXL","2XL","3XL","4XL","5XL","FREE","FREE SIZE"],K_=(n,e)=>{const t=String(n).toUpperCase(),r=String(e).toUpperCase(),s=Kf.indexOf(t),i=Kf.indexOf(r);if(s>=0&&i>=0)return s-i;const o=parseFloat(t),c=parseFloat(r);return!isNaN(o)&&!isNaN(c)?o-c:s>=0?-1:i>=0?1:t.localeCompare(r)},AS={pieces:"Pieces",cost:"Value at cost",wp:"Value at WP",mrp:"Value at MRP",rate:"Value at Rate"},W_={brand:{label:"Brand",key:n=>n.brand},design:{label:"Design",key:n=>n.gid,text:n=>`${n.brand} · ${n.name}${n.style!=="-"?" · "+n.style:""}`},size:{label:"Size",key:n=>n.size},location:{label:"Location",key:n=>n.locationId,text:n=>n.loc},style:{label:"Style",key:n=>n.style}};function WR(n,{lookup:e,prices:t,locName:r}){return n.map(s=>{const i=e(s.barcode),o=t.get(s.barcode),c=(o==null?void 0:o[0])??null,l=(o==null?void 0:o[1])??null,u=(o==null?void 0:o[2])??null,d=(o==null?void 0:o[3])??null;return{barcode:s.barcode,locationId:s.locationId,loc:r(s.locationId),qty:s.qty,known:!!i,name:(i==null?void 0:i[0])??"(unknown)",brand:(i==null?void 0:i[1])??"(unknown)",size:(i==null?void 0:i[2])||"-",style:(i==null?void 0:i[3])||"-",gid:(i==null?void 0:i[4])??"unknown:"+s.barcode,pur:c,mrp:l,rate:u,wp:d,priced:c!=null,cost:(c??0)*s.qty,vwp:(d??0)*s.qty,vmrp:(l??0)*s.qty,vrate:(u??0)*s.qty}})}function RS(n,e,t=W_){const r=t[e],s=new Map;for(const i of n){const o=r.key(i);let c=s.get(o);c||(c={key:o,label:(r.text||r.key)(i),pieces:0,cost:0,wp:0,mrp:0,rate:0,unpriced:0,barcodes:new Set,sample:i},s.set(o,c)),c.pieces+=i.qty,c.cost+=i.cost,c.wp+=i.vwp,c.mrp+=i.vmrp,c.rate+=i.vrate,i.priced||(c.unpriced+=i.qty),c.barcodes.add(i.barcode)}return[...s.values()]}function SS(n,e){const t=[...n].sort((i,o)=>o[e]-i[e]),r=t.reduce((i,o)=>i+o[e],0)||1;let s=0;return t.map((i,o)=>{const c=s/r;return s+=i[e],{...i,rank:o+1,cumPct:s/r,cls:c<.8?"A":c<.95?"B":"C"}})}const HR=(n,e)=>n.qty;function PS(n,e,t,r,s=W_){const i=s[e],o=s[t],c=new Map,l=new Map,u=new Map,d=new Map;for(const _ of n){const v=i.key(_),x=o.key(_),T=HR(_);l.set(v,(i.text||i.key)(_)),u.set(x,(o.text||o.key)(_)),c.set(v+"||"+x,(c.get(v+"||"+x)||0)+T),d.set(v,(d.get(v)||0)+T)}const m=[...l].map(([_,v])=>({key:_,label:v})).sort((_,v)=>d.get(v.key)-d.get(_.key));let g=[...u].map(([_,v])=>({key:_,label:v}));return g=t==="size"?g.sort((_,v)=>K_(_.label,v.label)):g.sort((_,v)=>_.label.localeCompare(v.label)),{rows:m,cols:g,cell:c}}function QR(n){var s,i;const e={pieces:0,cost:0,wp:0,mrp:0,rate:0,unpriced:0,byBrand:{}},t=new Set,r=new Set;for(const o of n){e.pieces+=o.qty,e.cost+=o.cost,e.wp+=o.vwp,e.mrp+=o.vmrp,e.rate+=o.vrate,o.priced||(e.unpriced+=o.qty),t.add(o.barcode),r.add(o.gid);const c=(s=e.byBrand)[i=o.brand]||(s[i]={pieces:0,cost:0});c.pieces+=o.qty,c.cost+=o.cost}return e.barcodes=t.size,e.designs=r.size,e}function H_({gid:n,counts:e,onClose:t}){var _t,yt;const r=Ns(),s=zu(n),[i,o]=b.useState(null),[c,l]=b.useState([]),[u,d]=b.useState({name:"",brand:"",style:""}),[m,g]=b.useState([]),[_,v]=b.useState({}),[x,T]=b.useState(""),[C,j]=b.useState({pur:"",mrp:"",rate:"",wp:""}),[L,D]=b.useState({}),[V,G]=b.useState(""),[A,w]=b.useState(null),I=b.useRef(!1);b.useEffect(()=>{Promise.all([r.loadPrices(),Ze(J($,"settings","customFields"))]).then(([Z,se])=>{var oe;o(Z),l(((oe=se.data())==null?void 0:oe.fields)||[])}).catch(w)},[]),b.useEffect(()=>{var X,ie,ae,Ke,Re,We;if(I.current||!i||!s.loaded)return;I.current=!0;const Z=[...r.map].filter(([,ge])=>ge[4]===n).sort((ge,Je)=>K_(ge[1][2],Je[1][2])),se=(X=Z[0])==null?void 0:X[1];d({name:(se==null?void 0:se[0])??((ie=s.data)==null?void 0:ie.itemName)??"",brand:(se==null?void 0:se[1])??((ae=s.data)==null?void 0:ae.brand)??"",style:(se==null?void 0:se[3])??((Ke=s.data)==null?void 0:Ke.style)??""});const oe=Z.map(([ge,Je])=>{const Ct=i.get(ge)||[];return{barcode:ge,size:Je[2],pur:Ct[0]??"",mrp:Ct[1]??"",rate:Ct[2]??"",wp:Ct[3]??"",locked:Je[5]===1}});g(oe);const H={};["pur","mrp","rate","wp"].forEach(ge=>{H[ge]=oe.length&&oe.every(Je=>String(Je[ge])===String(oe[0][ge]))?oe[0][ge]:""}),j(H),v(((Re=s.data)==null?void 0:Re.custom)||{}),T(((We=s.data)==null?void 0:We.colour)||"")},[i,s.loaded]);const R=(Z,se)=>g(m.map((oe,H)=>H===Z?{...oe,...se}:oe)),S=Z=>se=>d({...u,[Z]:se.target.value});async function P(Z){if(Z){G("photo"),w(null);try{await z_(n,Z)}catch(se){w(se)}G("")}}async function E(){G("save"),w(null);try{const Z=m.map(se=>{const oe={...se};for(const H of Object.keys(L))L[H]&&String(C[H]).trim()!==""&&(oe[H]=C[H]);return oe});await UR({gid:n,design:u,rows:Z,custom:_,colour:x.trim(),existing:r.map,existingPrices:i}),await r.reload(),t()}catch(Z){w(Z),G("")}}const Ve=i&&s.loaded&&I.current;return f.jsx("div",{className:"fixed inset-0 z-40 bg-black/50 flex items-start justify-center p-2 sm:p-6 overflow-auto print:hidden",children:f.jsxs("div",{className:"bg-white rounded-2xl w-full max-w-4xl p-4 my-2",children:[f.jsxs("div",{className:"flex items-start justify-between gap-2 mb-3",children:[f.jsx("h2",{className:"text-lg font-semibold",children:"Item details"}),f.jsx("button",{className:de,onClick:t,disabled:V==="save",children:"Close"})]}),Ve?f.jsxs(f.Fragment,{children:[f.jsxs("div",{className:"flex flex-col sm:flex-row gap-4",children:[f.jsxs("div",{className:"sm:w-56 shrink-0",children:[(_t=s.data)!=null&&_t.imageUrl||(yt=s.data)!=null&&yt.tiny?f.jsx("img",{src:s.data.imageUrl||s.data.tiny,alt:"",className:"w-full rounded-xl bg-slate-100 object-cover"}):f.jsx("div",{className:"w-full aspect-square rounded-xl bg-slate-100 text-slate-400 text-sm flex items-center justify-center",children:"no photo"}),f.jsxs("label",{className:`${de} mt-2 block text-center cursor-pointer`,children:[V==="photo"?"Uploading…":"Change photo",f.jsx("input",{type:"file",accept:"image/*",capture:"environment",className:"hidden",disabled:!!V,onChange:Z=>{P(Z.target.files[0]),Z.target.value=""}})]})]}),f.jsxs("div",{className:"flex-1 grid gap-2 sm:grid-cols-3 content-start",children:[f.jsxs("label",{className:"text-sm",children:["Item name",f.jsx("input",{className:he,value:u.name,onChange:S("name")})]}),f.jsxs("label",{className:"text-sm",children:["Brand",f.jsx("input",{className:he,value:u.brand,onChange:S("brand")})]}),f.jsxs("label",{className:"text-sm",children:["Style",f.jsx("input",{className:he,value:u.style,onChange:S("style")})]}),f.jsxs("label",{className:"text-sm",children:["Colour ",f.jsx(eo,{label:x}),f.jsx("input",{className:he,list:"colour-names",placeholder:"found from the photo",value:x,onChange:Z=>T(Z.target.value)}),f.jsx("datalist",{id:"colour-names",children:qu.map(Z=>f.jsx("option",{value:Z},Z))})]}),c.map(Z=>f.jsxs("label",{className:"text-sm",children:[Z.label,Z.type==="dropdown"?f.jsxs("select",{className:he,value:_[Z.key]??"",onChange:se=>v({..._,[Z.key]:se.target.value}),children:[f.jsx("option",{value:"",children:"-"}),Z.options.map(se=>f.jsx("option",{children:se},se))]}):f.jsx("input",{className:he,type:Z.type==="number"?"number":"text",value:_[Z.key]??"",onChange:se=>v({..._,[Z.key]:se.target.value})})]},Z.key)),f.jsx("p",{className:"text-xs text-slate-500 sm:col-span-3",children:"Changing name, brand or style renames the design; the photo moves with it. Edited barcodes are locked against the Excel import."})]})]}),f.jsxs("div",{className:"mt-4 rounded-xl bg-slate-50 p-3",children:[f.jsxs("p",{className:"text-sm font-medium mb-1",children:["Prices for all ",m.length," size(s)"]}),f.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:[["pur","Pur.P."],["mrp","MRP"],["rate","Rate"],["wp","WP"]].map(([Z,se])=>f.jsxs("label",{className:"text-sm",children:[se,f.jsx("input",{className:he,inputMode:"decimal",value:C[Z],placeholder:m.length>1&&C[Z]===""?"sizes differ":"",onChange:oe=>{j({...C,[Z]:oe.target.value}),D({...L,[Z]:!0})}})]},Z))}),f.jsx("p",{className:"text-xs text-slate-500 mt-1",children:"A value typed here is applied to every size. Leave a box empty to keep each size as it is."})]}),f.jsxs("details",{className:"mt-3",children:[f.jsx("summary",{className:"text-sm cursor-pointer text-slate-700",children:"Prices per size"}),f.jsx("div",{className:"overflow-x-auto mt-2",children:f.jsxs("table",{className:"w-full text-sm",children:[f.jsx("thead",{children:f.jsxs("tr",{className:"text-left text-slate-500",children:[f.jsx("th",{className:"p-1",children:"Barcode"}),f.jsx("th",{className:"p-1",children:"Size"}),f.jsx("th",{className:"p-1",children:"Pur.P."}),f.jsx("th",{className:"p-1",children:"MRP"}),f.jsx("th",{className:"p-1",children:"Rate"}),f.jsx("th",{className:"p-1",children:"WP"}),e&&f.jsx("th",{className:"p-1",children:"Counted"})]})}),f.jsxs("tbody",{children:[m.map((Z,se)=>f.jsxs("tr",{className:"border-t border-slate-100",children:[f.jsxs("td",{className:"p-1 font-mono text-xs whitespace-nowrap",children:[Z.barcode," ",Z.locked&&f.jsx(Gt,{tone:"amber",children:"locked"})]}),f.jsx("td",{className:"p-1",children:f.jsx("input",{className:`${he} !w-20 !py-1`,value:Z.size,onChange:oe=>R(se,{size:oe.target.value})})}),["pur","mrp","rate","wp"].map(oe=>f.jsx("td",{className:"p-1",children:f.jsx("input",{className:`${he} !w-24 !py-1`,inputMode:"decimal",value:Z[oe],onChange:H=>R(se,{[oe]:H.target.value})})},oe)),e&&f.jsx("td",{className:"p-1 text-xs",children:e.get(Z.barcode)||"–"})]},Z.barcode)),!m.length&&f.jsx("tr",{children:f.jsx("td",{colSpan:7,className:"p-2 text-slate-500",children:"No catalog items for this design. If staff added it while scanning, apply it on the Import page first."})})]})]})})]})]}):f.jsx("p",{className:"text-sm text-slate-500",children:"Loading…"}),f.jsx(In,{e:A}),f.jsxs("div",{className:"flex gap-2 mt-4",children:[f.jsx("button",{className:ze,onClick:E,disabled:!Ve||!!V,children:V==="save"?"Saving…":"Save changes"}),f.jsx("button",{className:de,onClick:t,disabled:V==="save",children:"Cancel"})]})]})})}function JR({cat:n}){var c;const e=localStorage.getItem("sid")||"",[t,r]=b.useState(null);b.useEffect(()=>{if(e)return Ht(ct(be($,"sessions",e,"scans"),Lr("at","desc"),Vi(5)),l=>r(l.docs.map(u=>u.data()).find(u=>u.qty>0&&n.map.get(u.barcode))||null),()=>{})},[e,n.map]);const s=t&&n.map.get(t.barcode),i=zu(s==null?void 0:s[4]);if(!s||!i.loaded)return null;const o=!!((c=i.data)!=null&&c.imageUrl);return f.jsxs("div",{className:`rounded-lg px-3 py-2 text-sm border ${o?"bg-green-50 border-green-300 text-green-800":"bg-amber-50 border-amber-300 text-amber-800"}`,children:["Last scanned: ",f.jsx("b",{children:s[0]}),s[1]?` · ${s[1]}`:""," — ",o?"photo already added ✓":"needs a photo ↓"]})}const YR=/fabric/i;function XR(){var sr,Fr,Ur;const n=Ns(),{role:e,user:t,name:r}=tr(),[s,i]=b.useState("flagged"),[o,c]=b.useState([]),[l,u]=b.useState(null),[d,m]=b.useState(""),[g,_]=b.useState([]),[v,x]=b.useState(new Map),[T,C]=b.useState(new Map),[j,L]=b.useState(""),[D,V]=b.useState({colour:"",custom:{},rate:""}),[G,A]=b.useState(!1),[w,I]=b.useState(""),S=((sr=M_().list.find(U=>U.id===localStorage.getItem("loc")))==null?void 0:sr.name)||"",[P,E]=b.useState(!1),[Ve,_t]=b.useState({}),yt=b.useRef({}),Z=b.useRef({}),se=b.useRef({}),oe=b.useMemo(()=>G_(n.map),[n.map]);b.useEffect(()=>{Ze(J($,"settings","customFields")).then(U=>{var re;return _(((re=U.data())==null?void 0:re.fields)||[])}).catch(()=>{})},[]);const[H,X]=b.useState("Rates: loading…");b.useEffect(()=>{let U=!0;return(async()=>{const re=new Map(await n.loadRates(!0));if(e==="admin")for(const[Ee,He]of await n.loadPrices())typeof He[2]=="number"&&re.set(Ee,He[2]);U&&(x(re),X(`Rates loaded: ${re.size}${re.size?"":" (none published yet)"}`))})().catch(re=>{U&&X(`Rates could not be read: ${re.code||""} ${re.message||re}`)}),()=>{U=!1}},[n.map,e]),b.useEffect(()=>Ht(be($,"rateEdits"),U=>{const re=new Map;U.forEach(Ee=>re.set(Ee.id,Ee.data())),C(re)},()=>{}),[]),b.useEffect(()=>{const U=be($,"groups"),re=s==="flagged"?ct(U,Bt("needsPhoto","==",!0),Lr("lastScanned","desc"),Vi(100)):ct(U,Bt("imageUrl","==",""),Vi(100));return Ht(re,Ee=>c(Ee.docs.map(He=>({id:He.id,...He.data()}))),u)},[s]);const ie=b.useMemo(()=>s==="flagged"&&S&&!P?o.filter(U=>U.lastLoc===S):o,[o,s,S,P]),ae=ie.find(U=>U.id===j)||ie[0],Ke=ae==null?void 0:ae.id;b.useEffect(()=>{se.current={},A(!1),V({colour:(ae==null?void 0:ae.colour)||"",custom:{...(ae==null?void 0:ae.custom)||{}},rate:""})},[Ke]);const Re=ae?((Fr=T.get(ae.id))==null?void 0:Fr.rate)??((Ur=qf(oe.get(ae.id),v))==null?void 0:Ur[0]):void 0;b.useEffect(()=>{Re!==void 0&&!se.current.rate&&V(U=>({...U,rate:String(Re)}))},[Ke,Re]),b.useEffect(()=>{ae&&!se.current.colour&&V(U=>({...U,colour:ae.colour||""}))},[ae==null?void 0:ae.colour]);const We=U=>`${U.brand} · ${U.itemName}${U.style?" · "+U.style:""}`,ge=g.find(U=>YR.test(U.label)),Je=(U,re=D)=>[!U.imageUrl&&"photo",!re.colour.trim()&&"colour",ge&&!String(re.custom[ge.key]??"").trim()&&ge.label].filter(Boolean),Ct=(U,re)=>_t(Ee=>{const He={...Ee};return re?He[U]=re:delete He[U],He});async function Qt(U,re){if(re){yt.current[U.id]=re,Z.current[U.id]=We(U),m("photo"),u(null),Ct(U.id,"up");try{const{done:Ee}=await q_(U.id,re,{colourSrc:U.colourSrc});m(""),Ee.then(()=>{Ct(U.id),delete yt.current[U.id]}).catch(()=>Ct(U.id,"fail"))}catch(Ee){u(Ee),m(""),Ct(U.id,"fail")}}}async function En(U,re){if(e==="admin"){const Ee=await n.loadPrices();await BR({edits:[{gid:U.id,rate:re}],existing:n.map,existingPrices:Ee}),await n.reload()}else await qe(J($,"rateEdits",U.id),{rate:re,uid:t.uid,by:r||"",label:We(U),at:xt()}),Pe("rate.propose",`${U.id}=${re}`)}async function nr(){var He;const U=ae;if(A(!0),u(null),Je(U).length)return;const re=se.current.rate?D.rate.trim().replace(/,/g,""):"",Ee=Number(re);if(re!==""&&(!Number.isFinite(Ee)||Ee<0)){u(new Error("Enter a valid Rate, or leave it empty."));return}m("save");try{const nt={custom:D.custom,checked:!0,needsPhoto:!1},Nt=D.colour.trim();Nt!==(U.colour||"")&&(nt.colour=Nt,nt.colourSrc="manual");const kt=ie.findIndex(te=>te.id===U.id),Se=((He=ie[kt+1]||ie[kt-1])==null?void 0:He.id)||"";if(await qe(J($,"groups",U.id),nt,{merge:!0}),L(Se),Pe("design.check",U.id),m(""),re!==""){m("rate");try{await En(U,Ee)}catch(te){u(new Error(`Rate for "${We(U)}" was not saved: ${te.message||te}`))}}}catch(nt){u(nt)}m("")}const Tn=Object.keys(Ve).filter(U=>Ve[U]==="fail"&&yt.current[U]),bn=(U,re)=>V(Ee=>({...Ee,custom:{...Ee.custom,[U]:re}})),rr=U=>{var re;return[["photo",U.imageUrl||U.tiny],["colour",U.colour],...ge?[[ge.label,(re=U.custom)==null?void 0:re[ge.key]]]:[]]};return f.jsxs("div",{className:"space-y-3",children:[f.jsxs("div",{className:"flex gap-2 items-center flex-wrap",children:[[["flagged","To check"],["all","No photo yet"]].map(([U,re])=>f.jsx("button",{onClick:()=>{i(U),L("")},className:`px-3 py-1.5 rounded-full text-sm ${s===U?"bg-slate-900 text-white":"bg-white border border-slate-300"}`,children:re},U)),f.jsxs("span",{className:"text-sm text-slate-500",children:[ie.length," design",ie.length===1?"":"s",s==="flagged"&&S&&!P?` at ${S}`:""]}),s==="flagged"&&S&&f.jsx("button",{onClick:()=>E(U=>!U),className:"text-sm underline text-slate-600",children:P?`Only ${S}`:"Show all locations"})]}),f.jsx("p",{className:"text-sm text-slate-600",children:"New designs appear here when scanned. Check the details, add the photo, then press Save and next. One photo is shared by every size."}),f.jsx("p",{className:`text-xs ${H.includes("not be read")||H.includes("none")?"text-red-600":"text-slate-400"}`,children:H}),f.jsx(JR,{cat:n}),f.jsx(In,{e:l}),d==="rate"&&f.jsx("p",{className:"text-sm text-amber-700",children:"Saving the Rate… you can keep working."}),Tn.length>0&&f.jsxs(Be,{className:"!p-3 border-red-300 bg-red-50",children:[f.jsx("p",{className:"text-sm font-medium text-red-700",children:"Photo upload failed:"}),Tn.map(U=>f.jsxs("div",{className:"flex items-center gap-2 mt-1 text-sm",children:[f.jsx("span",{className:"flex-1",children:Z.current[U]||U}),f.jsx("button",{className:ze,onClick:()=>Qt({id:U,brand:"",itemName:Z.current[U]||U,style:""},yt.current[U]),children:"Retry upload"})]},U))]}),f.jsxs("ul",{className:"space-y-2",children:[ie.map(U=>{const re=[...new Set(n.sizesOf(U.id))],Ee=U.id===Ke,He=DR(qf(oe.get(U.id),v)),nt=T.get(U.id);if(!Ee)return f.jsxs(Be,{className:"!p-3 flex items-center gap-3",children:[U.tiny?f.jsx("img",{src:U.tiny,alt:"",className:"w-12 h-12 rounded-lg object-cover shrink-0"}):f.jsx("div",{className:"w-12 h-12 rounded-lg bg-slate-100 shrink-0"}),f.jsxs("div",{className:"min-w-0 flex-1",children:[f.jsx("div",{className:"font-medium leading-tight",children:U.itemName}),f.jsxs("div",{className:"text-xs text-slate-600",children:[U.brand,U.style?` · ${U.style}`:"",re.length?` · ${re.join(", ")}`:""]}),f.jsx("div",{className:"flex gap-1 mt-0.5 flex-wrap",children:rr(U).map(([te,rt])=>f.jsxs(Gt,{tone:rt?"green":"amber",children:[rt?"✓":"–"," ",te]},te))})]}),f.jsx("button",{className:de,onClick:()=>L(U.id),children:"Open"})]},U.id);const Nt=G?Je(U):[],kt=te=>Nt.includes(te)?"ring-2 ring-red-400":"",Se=U.imageUrl||U.thumbUrl||U.tiny;return f.jsxs(Be,{className:"!p-3 border-slate-900",children:[f.jsxs("div",{className:"flex gap-3",children:[f.jsxs("div",{className:"w-32 shrink-0",children:[Se?f.jsx("img",{src:Se,alt:"",className:"w-32 h-32 rounded-xl object-cover bg-slate-100"}):f.jsx("div",{className:`w-32 h-32 rounded-xl bg-slate-100 text-slate-400 text-sm flex items-center justify-center ${kt("photo")}`,children:"no photo"}),f.jsxs("label",{className:`${Se?de:ze} mt-2 block text-center cursor-pointer`,children:[d==="photo"?"Preparing…":Se?"Retake":"Take photo",f.jsx("input",{type:"file",accept:"image/*",capture:"environment",className:"hidden",disabled:!!d,onChange:te=>{Qt(U,te.target.files[0]),te.target.value=""}})]}),!U.imageUrl&&U.tiny&&(Ve[U.id]==="up"?f.jsx("div",{className:"text-xs text-amber-700 mt-1 text-center",children:"Saving photo…"}):f.jsx("div",{className:"text-xs text-red-600 mt-1 text-center",children:"Photo not saved. Tap Retake."}))]}),f.jsxs("div",{className:"min-w-0 flex-1",children:[f.jsx("div",{className:"font-semibold text-lg leading-tight",children:U.itemName}),f.jsxs("div",{className:"text-sm text-slate-600",children:[U.brand,U.style?` · ${U.style}`:""]}),f.jsxs("div",{className:"text-xs text-slate-500",children:[re.length?`Sizes: ${re.join(", ")}`:"",U.lastLoc?` · at ${U.lastLoc}`:""]}),e==="admin"&&f.jsx("button",{className:"text-xs text-blue-700 underline",onClick:()=>I(U.id),children:"Edit name, brand, style or prices…"})]})]}),f.jsxs("div",{className:"grid gap-2 sm:grid-cols-2 mt-3",children:[f.jsxs("label",{className:"text-sm",children:["Rate (all sizes) ",f.jsxs("span",{className:"text-slate-500",children:["was ",He]}),He.includes("–")&&f.jsx("span",{className:"text-xs text-amber-700",children:" (sizes differ: saving sets all sizes to the box value)"}),nt&&f.jsxs(f.Fragment,{children:[" ",f.jsxs(Gt,{tone:"amber",children:["pending ",qo(nt.rate),nt.by?` by ${nt.by}`:""]})]}),f.jsx("input",{className:he,inputMode:"decimal",placeholder:"Rate",value:D.rate,onChange:te=>{se.current.rate=!0,V({...D,rate:te.target.value})}})]}),f.jsxs("label",{className:"text-sm",children:["Colour ",f.jsx(eo,{label:D.colour}),f.jsx("input",{className:`${he} ${kt("colour")}`,list:"colour-names",placeholder:"from the photo, or type",value:D.colour,onChange:te=>{se.current.colour=!0,V({...D,colour:te.target.value})}}),f.jsx("datalist",{id:"colour-names",children:qu.map(te=>f.jsx("option",{value:te},te))})]}),g.map(te=>f.jsxs("label",{className:"text-sm",children:[te.label,te.type==="dropdown"?f.jsxs("select",{className:`${he} ${kt(te.label)}`,value:D.custom[te.key]??"",onChange:rt=>bn(te.key,rt.target.value),children:[f.jsx("option",{value:"",children:"-"}),te.options.map(rt=>f.jsx("option",{children:rt},rt))]}):f.jsx("input",{className:`${he} ${kt(te.label)}`,type:te.type==="number"?"number":"text",value:D.custom[te.key]??"",onChange:rt=>bn(te.key,rt.target.value)})]},te.key))]}),Nt.length>0&&f.jsxs("p",{className:"text-sm text-red-600 mt-2",children:["Still needed: ",Nt.map(te=>te==="photo"?"photo (saved)":te).join(", "),"."]}),f.jsxs("div",{className:"flex gap-2 mt-3",children:[f.jsx("button",{className:ze,disabled:d==="save"||d==="photo"||Ve[U.id]==="up",onClick:nr,children:d==="save"?"Saving…":Ve[U.id]==="up"?"Saving photo…":"Save and next"}),ie.length>1&&f.jsx("button",{className:de,onClick:()=>L((ie[ie.findIndex(te=>te.id===U.id)+1]||ie[0]).id),children:"Skip"})]})]},U.id)}),!ie.length&&f.jsx("p",{className:"text-sm text-slate-500",children:"Nothing waiting. 🎉 New designs will appear here when they are scanned."})]}),w&&f.jsx(H_,{gid:w,onClose:()=>I("")})]})}const ZR={notStarted:"slate",inProgress:"amber",done:"green"};function eS(){const[n,e]=b.useState([]),[t,r]=b.useState(""),[s,i]=b.useState(null),[o,c]=b.useState(null);b.useEffect(()=>Ht(ct(be($,"locations"),Lr("sortOrder")),v=>e(v.docs.map(x=>({id:x.id,...x.data()}))),c),[]);const l=v=>async(...x)=>{try{c(null),await v(...x)}catch(T){c(T)}},u=l(async()=>{t.trim()&&(await Ua(be($,"locations"),{name:t.trim(),active:!0,sortOrder:Date.now(),status:"notStarted",claimedBy:""}),Pe("location.add",t.trim()),r(""))}),d=l(async()=>{s.name.trim()&&(await zt(J($,"locations",s.id),{name:s.name.trim()}),Pe("location.rename",s.name.trim()),i(null))}),m=l(v=>zt(J($,"locations",v.id),{active:!v.active})),g=l(async v=>{window.confirm(`Reset status of "${v.name}" to not started?`)&&(await zt(J($,"locations",v.id),{status:"notStarted",claimedBy:""}),Pe("location.reset",v.name))}),_=l(async(v,x)=>{const T=n[v],C=n[x];if(!C)return;const j=jr($);j.update(J($,"locations",T.id),{sortOrder:C.sortOrder}),j.update(J($,"locations",C.id),{sortOrder:T.sortOrder}),await j.commit()});return f.jsxs(Be,{children:[f.jsx("h2",{className:"text-lg font-semibold mb-3",children:"Locations"}),f.jsxs("form",{className:"flex gap-2 mb-4",onSubmit:v=>{v.preventDefault(),u()},children:[f.jsx("input",{className:he,placeholder:"New location (e.g. Rack A, Godown)",value:t,onChange:v=>r(v.target.value)}),f.jsx("button",{className:ze,children:"Add"})]}),f.jsxs("ul",{className:"divide-y divide-slate-100",children:[n.map((v,x)=>f.jsx("li",{className:"py-2 flex items-center gap-2 flex-wrap",children:(s==null?void 0:s.id)===v.id?f.jsxs(f.Fragment,{children:[f.jsx("input",{className:`${he} max-w-xs`,value:s.name,onChange:T=>i({...s,name:T.target.value})}),f.jsx("button",{className:ze,onClick:d,children:"Save"}),f.jsx("button",{className:de,onClick:()=>i(null),children:"Cancel"})]}):f.jsxs(f.Fragment,{children:[f.jsx("span",{className:`font-medium ${v.active?"":"text-slate-400 line-through"}`,children:v.name}),f.jsxs(Gt,{tone:ZR[v.status],children:[v.status,v.claimedBy?` · ${v.claimedBy}`:""]}),f.jsxs("span",{className:"ml-auto flex gap-1",children:[f.jsx("button",{className:de,onClick:()=>_(x,x-1),disabled:x===0,children:"↑"}),f.jsx("button",{className:de,onClick:()=>_(x,x+1),disabled:x===n.length-1,children:"↓"}),f.jsx("button",{className:de,onClick:()=>i({id:v.id,name:v.name}),children:"Rename"}),f.jsx("button",{className:de,onClick:()=>g(v),children:"Reset"}),f.jsx("button",{className:de,onClick:()=>m(v),children:v.active?"Disable":"Enable"})]})]})},v.id)),!n.length&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No locations yet."})]}),f.jsx(In,{e:o})]})}async function tS(n){const e="counts:"+n,t=await P_(e)||{last:0,docs:{}},r=be($,"sessions",n,"counts"),s=await Ft(t.last?ct(r,Bt("u",">=",De.fromMillis(t.last))):r);let i=t.last;return s.forEach(o=>{var u,d;const c=o.data();t.docs[o.id]=[c.barcode,c.locationId,c.qty||0];const l=((d=(u=c.u)==null?void 0:u.toMillis)==null?void 0:d.call(u))||0;l>i&&(i=l)}),t.last=i,await C_(e,t),Object.values(t.docs).map(([o,c,l])=>({barcode:o,locationId:c,qty:l})).filter(o=>o.qty>0)}const nS=n=>n!=null&&n.toDate?n.toDate().toLocaleString("en-IN"):"";function rS(){const[n,e]=b.useState([]),[t,r]=b.useState(""),[s,i]=b.useState(null),o=Ns();b.useEffect(()=>Ht(ct(be($,"sessions"),Lr("createdAt","desc")),m=>e(m.docs.map(g=>({id:g.id,...g.data()}))),i),[]);const c=m=>async(...g)=>{try{i(null),await m(...g)}catch(_){i(_)}},l=c(async()=>{t.trim()&&(await Ua(be($,"sessions"),{name:t.trim(),status:"open",createdAt:xt(),closedAt:null,totals:null}),Pe("session.create",t.trim()),r(""))}),u=c(async m=>{if(!window.confirm(`Close "${m.name}"? Nobody can scan into it afterwards.`))return;await zt(J($,"sessions",m.id),{status:"closed",closedAt:xt()}),Pe("session.close",m.name);const[g,_]=await Promise.all([tS(m.id),o.loadPrices()]),v=QR(WR(g,{lookup:o.lookup,prices:_,locName:()=>""}));await zt(J($,"sessions",m.id),{totals:v})}),d=c(async m=>{window.confirm(`Reopen "${m.name}"?`)&&(await zt(J($,"sessions",m.id),{status:"open",closedAt:null}),Pe("session.reopen",m.name))});return f.jsxs(Be,{children:[f.jsx("h2",{className:"text-lg font-semibold mb-3",children:"Stock-take sessions"}),f.jsx("p",{className:"text-sm text-slate-600 mb-3",children:"One session can cover many locations. Staff can only scan into open sessions."}),f.jsxs("form",{className:"flex gap-2 mb-4",onSubmit:m=>{m.preventDefault(),l()},children:[f.jsx("input",{className:he,placeholder:"New session (e.g. Dec 2026 full count)",value:t,onChange:m=>r(m.target.value)}),f.jsx("button",{className:ze,children:"Create"})]}),f.jsxs("ul",{className:"divide-y divide-slate-100",children:[n.map(m=>f.jsxs("li",{className:"py-2 flex items-center gap-2 flex-wrap",children:[f.jsx("span",{className:"font-medium",children:m.name}),f.jsx(Gt,{tone:m.status==="open"?"green":"slate",children:m.status}),f.jsx("span",{className:"text-xs text-slate-500",children:nS(m.createdAt)}),m.totals&&f.jsxs("span",{className:"text-xs text-slate-600",children:[m.totals.pieces," pcs · ₹",Math.round(m.totals.cost).toLocaleString("en-IN")]}),f.jsx("span",{className:"ml-auto",children:m.status==="open"?f.jsx("button",{className:de,onClick:()=>u(m),children:"Close"}):f.jsx("button",{className:de,onClick:()=>d(m),children:"Reopen"})})]},m.id)),!n.length&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No sessions yet."})]}),f.jsx(In,{e:s})]})}const Wf=J($,"settings","customFields"),Hf=8;function sS(){const[n,e]=b.useState([]),[t,r]=b.useState(null),[s,i]=b.useState(!1);b.useEffect(()=>{Ze(Wf).then(d=>{var m;return e(((m=d.data())==null?void 0:m.fields)||[])}).catch(r)},[]);const o=(d,m)=>{i(!1),e(n.map((g,_)=>_===d?{...g,...m}:g))},c=()=>{i(!1),e([...n,{label:"",type:"text",scope:"group",options:""}])},l=d=>{i(!1),e(n.filter((m,g)=>g!==d))},u=async()=>{try{r(null);const d=n.filter(g=>g.label.trim()).map(g=>({key:yl(g.label).replace(/-/g,"_"),label:g.label.trim(),type:g.type,scope:"group",options:g.type==="dropdown"?String(g.options).split(",").map(_=>_.trim()).filter(Boolean):[]})),m=d.map(g=>g.key);if(new Set(m).size!==m.length)throw new Error("Two fields have the same name.");await qe(Wf,{fields:d}),Pe("fields.save",d.map(g=>g.label).join(", ")),e(d.map(g=>({...g,options:g.options.join(", ")}))),i(!0)}catch(d){r(d)}};return f.jsxs(Be,{children:[f.jsx("h2",{className:"text-lg font-semibold",children:"Custom fields"}),f.jsxs("p",{className:"text-sm text-slate-600 mb-3",children:["Up to ",Hf,". Values are shared by all sizes of a design and are filled in under Setup > Designs."]}),f.jsxs("div",{className:"space-y-2",children:[n.map((d,m)=>f.jsxs("div",{className:"flex gap-2 flex-wrap items-center",children:[f.jsx("input",{className:`${he} max-w-[11rem]`,placeholder:"Label",value:d.label,onChange:g=>o(m,{label:g.target.value})}),f.jsxs("select",{className:`${he} max-w-[8rem]`,value:d.type,onChange:g=>o(m,{type:g.target.value}),children:[f.jsx("option",{value:"text",children:"Text"}),f.jsx("option",{value:"number",children:"Number"}),f.jsx("option",{value:"dropdown",children:"Dropdown"})]}),d.type==="dropdown"&&f.jsx("input",{className:`${he} max-w-xs`,placeholder:"Options, comma separated",value:d.options,onChange:g=>o(m,{options:g.target.value})}),f.jsx("button",{className:_l,onClick:()=>l(m),children:"Remove"})]},m)),!n.length&&f.jsx("p",{className:"text-sm text-slate-500",children:"No custom fields yet."})]}),f.jsxs("div",{className:"flex gap-2 mt-4 items-center",children:[f.jsx("button",{className:de,onClick:c,disabled:n.length>=Hf,children:"Add field"}),f.jsx("button",{className:ze,onClick:u,children:"Save"}),s&&f.jsx("span",{className:"text-sm text-green-700",children:"Saved"})]}),f.jsx(In,{e:t})]})}const zo=J($,"meta","staffList"),Ro=async()=>{var n;return((n=(await Ze(zo)).data())==null?void 0:n.list)||[]};async function Qf(n,e,t){const r=Kw().find(o=>o.name==="sec")||bl(x_,"sec"),s=op(r),i=await YI(s,R_(n,e),t);return await ni(s),i.user.uid}const Jf=n=>/^\d{6}$/.test(n||"");function iS(){const[n,e]=b.useState([]),[t,r]=b.useState(""),[s,i]=b.useState(""),[o,c]=b.useState(!1),[l,u]=b.useState(null),d=()=>Ro().then(e).catch(u);b.useEffect(()=>{d()},[]);const m=async x=>{c(!0),u(null);try{await x(),await d()}catch(T){u(T.code==="auth/email-already-in-use"?new Error("That staff login already exists."):T)}c(!1)},g=()=>m(async()=>{if(!t.trim()||!Jf(s))throw new Error("Enter a name and a 6-digit PIN.");const x=await Ro();let T=yl(t)||"staff",C=1;for(;x.some(L=>L.id===T);)T=`${yl(t)}-${++C}`;const j=await Qf(T,1,s);await qe(J($,"staff",j),{name:t.trim(),id:T,ver:1,active:!0,createdAt:xt()}),await qe(zo,{list:[...x,{id:T,name:t.trim(),ver:1,uid:j,active:!0}]}),Pe("staff.add",t.trim()),r(""),i("")}),_=x=>m(async()=>{const T=await Ro();await zt(J($,"staff",x.uid),{active:!x.active}),await qe(zo,{list:T.map(C=>C.uid===x.uid?{...C,active:!C.active}:C)}),Pe(x.active?"staff.disable":"staff.enable",x.name)}),v=x=>m(async()=>{const T=window.prompt(`New 6-digit PIN for ${x.name}`);if(T===null)return;if(!Jf(T))throw new Error("PIN must be exactly 6 digits.");const C=await Ro(),j=x.ver+1,L=await Qf(x.id,j,T);await zt(J($,"staff",x.uid),{active:!1}),await qe(J($,"staff",L),{name:x.name,id:x.id,ver:j,active:!0,createdAt:xt()}),await qe(zo,{list:C.map(D=>D.id===x.id?{...D,ver:j,uid:L,active:!0}:D)}),Pe("staff.resetPin",x.name)});return f.jsxs(Be,{children:[f.jsx("h2",{className:"text-lg font-semibold mb-3",children:"Staff"}),f.jsxs("form",{className:"flex gap-2 mb-4 flex-wrap",onSubmit:x=>{x.preventDefault(),g()},children:[f.jsx("input",{className:`${he} max-w-xs`,placeholder:"Name",value:t,onChange:x=>r(x.target.value)}),f.jsx("input",{className:`${he} max-w-[10rem]`,inputMode:"numeric",maxLength:6,placeholder:"6-digit PIN",value:s,onChange:x=>i(x.target.value.replace(/\D/g,""))}),f.jsx("button",{className:ze,disabled:o,children:"Add staff"})]}),f.jsxs("ul",{className:"divide-y divide-slate-100",children:[n.map(x=>f.jsxs("li",{className:"py-2 flex items-center gap-2 flex-wrap",children:[f.jsx("span",{className:`font-medium ${x.active?"":"text-slate-400 line-through"}`,children:x.name}),f.jsx(Gt,{tone:x.active?"green":"slate",children:x.active?"active":"disabled"}),f.jsxs("span",{className:"ml-auto flex gap-1",children:[f.jsx("button",{className:de,disabled:o,onClick:()=>v(x),children:"Reset PIN"}),f.jsx("button",{className:de,disabled:o,onClick:()=>_(x),children:x.active?"Disable":"Enable"})]})]},x.id)),!n.length&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No staff yet."})]}),f.jsx(In,{e:l})]})}function oS(){const[n,e]=b.useState([]),[t,r]=b.useState(null);return b.useEffect(()=>Ht(ct(be($,"auditLog"),Lr("at","desc"),Vi(100)),s=>e(s.docs.map(i=>({id:i.id,...i.data()}))),r),[]),f.jsxs(Be,{children:[f.jsxs("h2",{className:"text-lg font-semibold mb-3",children:["Audit log ",f.jsx("span",{className:"text-sm font-normal text-slate-500",children:"(last 100)"})]}),f.jsxs("div",{className:"overflow-x-auto",children:[f.jsxs("table",{className:"w-full text-sm",children:[f.jsx("thead",{children:f.jsxs("tr",{className:"text-left text-slate-500",children:[f.jsx("th",{className:"py-1 pr-3",children:"When"}),f.jsx("th",{className:"pr-3",children:"Who"}),f.jsx("th",{className:"pr-3",children:"Action"}),f.jsx("th",{children:"Details"})]})}),f.jsx("tbody",{children:n.map(s=>{var i;return f.jsxs("tr",{className:"border-t border-slate-100",children:[f.jsx("td",{className:"py-1 pr-3 whitespace-nowrap",children:(i=s.at)!=null&&i.toDate?s.at.toDate().toLocaleString("en-IN"):""}),f.jsx("td",{className:"pr-3",children:s.name}),f.jsx("td",{className:"pr-3 font-mono text-xs",children:s.action}),f.jsx("td",{children:s.details})]},s.id)})})]}),!n.length&&f.jsx("p",{className:"text-sm text-slate-500 py-2",children:"Nothing logged yet."})]}),f.jsx(In,{e:t})]})}function aS({gid:n,size:e=48}){const t=$_(n),r={width:e,height:e},s=(t==null?void 0:t.thumbUrl)||(t==null?void 0:t.imageUrl)||(t==null?void 0:t.tiny);return s?f.jsx("img",{src:s,alt:"",style:r,className:"rounded-lg object-cover bg-slate-100 shrink-0",loading:"lazy"}):f.jsx("div",{style:r,className:"rounded-lg bg-slate-100 text-slate-400 text-[10px] flex items-center justify-center shrink-0 text-center leading-tight",children:"no photo"})}const Sc=n=>`${n.brand} · ${n.name}${n.style?" · "+n.style:""}`;function cS(){const n=Ns(),[e,t]=b.useState(""),[r,s]=b.useState([]),[i,o]=b.useState(null),[c,l]=b.useState({}),[u,d]=b.useState(null),[m,g]=b.useState(""),[_,v]=b.useState(""),[x,T]=b.useState(null),[C,j]=b.useState(0),[L,D]=b.useState(""),[V,G]=b.useState(null),[A,w]=b.useState("");b.useEffect(()=>{Ze(J($,"settings","customFields")).then(H=>{var X;return s(((X=H.data())==null?void 0:X.fields)||[])}).catch(()=>{})},[]);const I=H=>X=>`${X.brand} ${X.name} ${X.style}`.toLowerCase().includes(H.trim().toLowerCase()),R=b.useMemo(()=>n.designs.filter(I(e)).filter(H=>!A||(V==null?void 0:V.get(H.gid))===A).slice(0,40),[n.designs,e,A,V]),S=b.useMemo(()=>{const H=new Map;return V==null||V.forEach(X=>H.set(X,(H.get(X)||0)+1)),[...H].sort((X,ie)=>ie[1]-X[1])},[V]),P=b.useMemo(()=>m.trim()?n.designs.filter(I(m)).slice(0,8):[],[n.designs,m]),E=H=>async(...X)=>{T(null);try{await H(...X)}catch(ie){T(ie),v("")}},Ve=E(async()=>{const H=await Ft(ct(be($,"groups"),Bt("colour","!=","")));G(new Map(H.docs.map(X=>[X.id,X.data().colour])))}),_t=E(async()=>{if(!window.confirm("Re-detect the colour of every design whose colour was set by the app? Colours typed by hand are not changed."))return;v("redetect");const H=await Ft(ct(be($,"groups"),Bt("colourSrc","==","auto"))),X=[];let ie=0;for(const ae of H.docs){const Ke=ae.data();if(Ke.tiny){ie++;try{const Re=await(await fetch(Ke.tiny)).blob(),We=await L_(Re);let ge="";try{const Je=j_(We,80);ge=U_(Je.data,Je.w,Je.h)}finally{We.cleanup()}ge&&ge!==Ke.colour&&X.push([ae.ref,ge])}catch{}}}for(let ae=0;ae<X.length;ae+=400){const Ke=jr($);X.slice(ae,ae+400).forEach(([Re,We])=>Ke.set(Re,{colour:We},{merge:!0})),await Ke.commit()}Pe("colour.redetect",`${X.length} of ${ie}`),v(""),G(null),window.alert(`${X.length} of ${ie} design(s) got a new colour name.`)}),yt=E(async(H,X)=>{X&&(v(H),await z_(H,X),Pe("design.photo",H),v(""),j(ie=>ie+1))}),Z=E(async H=>{var ie;const X=await Ze(J($,"groups",H));l(((ie=X.data())==null?void 0:ie.custom)||{}),o(H)}),se=E(async()=>{await qe(J($,"groups",i),{custom:c},{merge:!0}),B_(i),Pe("design.fields",i),o(null)}),oe=E(async H=>{if(!window.confirm(`Merge "${u}" into "${H}"? All its barcodes move to the target design.`))return;v("merge");const X=await FR({src:u,tgt:H,existing:n.map});await n.reload(),d(null),g(""),v(""),j(ie=>ie+1),window.alert(`${X} barcode(s) moved.`)});return f.jsxs(Be,{children:[f.jsx("h2",{className:"text-lg font-semibold",children:"Designs"}),f.jsx("p",{className:"text-sm text-slate-600 mb-3",children:'Replace a photo, fill custom fields, or merge duplicate designs (for example "EV" and "E V"). Showing the first 40 matches.'}),f.jsx("input",{className:he,placeholder:"Search brand, item name or style…",value:e,onChange:H=>t(H.target.value)}),f.jsxs("div",{className:"flex flex-wrap gap-1.5 mt-2 items-center",children:[f.jsx("button",{className:de,disabled:_==="redetect",onClick:_t,children:_==="redetect"?"Re-detecting…":"Re-detect colours"}),f.jsx("button",{className:de,onClick:Ve,children:V?"Refresh colours":"Filter by colour"}),V&&!S.length&&f.jsx("span",{className:"text-sm text-slate-500",children:"No colours found yet. They are detected when a photo is uploaded."}),S.map(([H,X])=>f.jsxs("button",{onClick:()=>w(A===H?"":H),className:`px-2 py-1 rounded-full text-sm border ${A===H?"bg-slate-900 text-white border-slate-900":"bg-white border-slate-300"}`,children:[f.jsx(eo,{label:H})," ",f.jsx("span",{className:A===H?"text-white":"text-slate-500",children:X})]},H))]}),f.jsx(In,{e:x}),f.jsxs("ul",{className:"divide-y divide-slate-100 mt-2",children:[R.map(H=>f.jsxs("li",{className:"py-2",children:[f.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[f.jsx(aS,{gid:H.gid,size:56}),f.jsxs("div",{className:"min-w-0 flex-1",children:[f.jsx("div",{className:"font-medium",children:Sc(H)}),f.jsxs("div",{className:"text-xs text-slate-500",children:[[...new Set(H.sizes)].join(", ")||"no sizes"," ",f.jsx(PR,{gid:H.gid})]})]}),f.jsxs("label",{className:`${de} cursor-pointer`,children:[_===H.gid?"Uploading…":"Photo",f.jsx("input",{type:"file",accept:"image/*",capture:"environment",className:"hidden",onChange:X=>{yt(H.gid,X.target.files[0]),X.target.value=""}})]}),f.jsx("button",{className:de,onClick:()=>D(H.gid),children:"Details"}),r.length>0&&f.jsx("button",{className:de,onClick:()=>Z(H.gid),children:"Fields"}),f.jsx("button",{className:de,onClick:()=>{d(H.gid),g("")},children:"Merge…"})]}),i===H.gid&&f.jsxs("div",{className:"mt-2 p-3 rounded-lg bg-slate-50 grid gap-2 sm:grid-cols-2",children:[r.map(X=>f.jsxs("label",{className:"text-sm",children:[X.label,X.type==="dropdown"?f.jsxs("select",{className:he,value:c[X.key]??"",onChange:ie=>l({...c,[X.key]:ie.target.value}),children:[f.jsx("option",{value:"",children:"-"}),X.options.map(ie=>f.jsx("option",{children:ie},ie))]}):f.jsx("input",{className:he,type:X.type==="number"?"number":"text",value:c[X.key]??"",onChange:ie=>l({...c,[X.key]:ie.target.value})})]},X.key)),f.jsxs("div",{className:"flex gap-2",children:[f.jsx("button",{className:ze,onClick:se,children:"Save"}),f.jsx("button",{className:de,onClick:()=>o(null),children:"Cancel"})]})]}),u===H.gid&&f.jsxs("div",{className:"mt-2 p-3 rounded-lg bg-amber-50 border border-amber-200",children:[f.jsxs("p",{className:"text-sm mb-2",children:["Merge ",f.jsx("b",{children:Sc(H)})," into which design? (This one disappears; the target keeps its photo, or inherits this one's if it has none.)"]}),f.jsx("input",{className:he,placeholder:"Search target design…",value:m,onChange:X=>g(X.target.value),autoFocus:!0}),f.jsx("ul",{className:"mt-1",children:P.filter(X=>X.gid!==H.gid).map(X=>f.jsxs("li",{className:"py-1 flex items-center gap-2",children:[f.jsx("span",{className:"text-sm flex-1",children:Sc(X)}),f.jsx("button",{className:ze,disabled:_==="merge",onClick:()=>oe(X.gid),children:"Merge into this"})]},X.gid))}),f.jsx("button",{className:`${de} mt-2`,onClick:()=>d(null),children:"Cancel"})]})]},H.gid+C)),!R.length&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No designs found."})]}),L&&f.jsx(H_,{gid:L,onClose:()=>{D(""),j(H=>H+1)}})]})}const lS=b.lazy(()=>Ir(()=>import("./reports-f5a502b2.js"),__vite__mapDeps([6,1,2,7]))),uS=b.lazy(()=>Ir(()=>import("./import-8d9bcd4a.js"),__vite__mapDeps([8,1,2,7]))),hS=b.lazy(()=>Ir(()=>import("./backup-230a5f8e.js"),__vite__mapDeps([9,1,2,7])));function dS(){const{role:n,name:e,logout:t}=tr(),r=[["/scan","Scan"],["/photos","Photos"],...n==="admin"?[["/reports","Reports"],["/import","Import"],["/setup","Setup"]]:[]];return f.jsxs("div",{className:"min-h-screen pb-20 print:pb-0",children:[f.jsxs("header",{className:"flex items-center justify-between px-3 py-2 bg-slate-900 text-white print:hidden",children:[f.jsx("div",{className:"font-semibold",children:"Stock Taking"}),f.jsxs("div",{className:"flex items-center gap-2 text-sm",children:[f.jsx("span",{children:e}),f.jsx(Gt,{tone:n==="admin"?"amber":"green",children:n}),f.jsx("button",{onClick:t,className:"underline",children:"Logout"})]})]}),f.jsxs("main",{className:"p-3 max-w-5xl mx-auto",children:[f.jsx(b.Suspense,{fallback:f.jsx("div",{className:"p-4 text-slate-500",children:"Loading…"}),children:f.jsx(um,{})}),f.jsx("div",{className:"text-center mt-6 print:hidden",children:f.jsx(Yf,{})})]}),f.jsx("nav",{className:"fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 flex print:hidden",children:r.map(([s,i])=>f.jsx(dm,{to:s,className:({isActive:o})=>`flex-1 text-center py-3 text-sm font-medium ${o?"text-slate-900 border-t-2 border-slate-900":"text-slate-500"}`,children:i},s))})]})}const Pc=({children:n})=>tr().role==="admin"?n:f.jsx(kc,{to:"/scan",replace:!0});function fS(){const{loading:n,user:e}=tr();return n?f.jsx("div",{className:"p-6 text-slate-500",children:"Loading…"}):e?f.jsx(lv,{children:f.jsxs(ft,{element:f.jsx(dS,{}),children:[f.jsx(ft,{path:"/scan",element:f.jsx(qR,{})}),f.jsx(ft,{path:"/photos",element:f.jsx(XR,{})}),f.jsx(ft,{path:"/reports",element:f.jsx(Pc,{children:f.jsx(lS,{})})}),f.jsx(ft,{path:"/import",element:f.jsx(Pc,{children:f.jsx(uS,{})})}),f.jsxs(ft,{path:"/setup",element:f.jsx(Pc,{children:f.jsx(dR,{})}),children:[f.jsx(ft,{index:!0,element:f.jsx(kc,{to:"locations",replace:!0})}),f.jsx(ft,{path:"locations",element:f.jsx(eS,{})}),f.jsx(ft,{path:"sessions",element:f.jsx(rS,{})}),f.jsx(ft,{path:"designs",element:f.jsx(cS,{})}),f.jsx(ft,{path:"fields",element:f.jsx(sS,{})}),f.jsx(ft,{path:"staff",element:f.jsx(iS,{})}),f.jsx(ft,{path:"audit",element:f.jsx(oS,{})}),f.jsx(ft,{path:"backup",element:f.jsx(hS,{})})]}),f.jsx(ft,{path:"*",element:f.jsx(kc,{to:"/scan",replace:!0})})]})}):f.jsx(uR,{})}function mS(){return f.jsx(_v,{children:f.jsx(oR,{children:f.jsx(lR,{children:f.jsx(fS,{})})})})}const CS=Object.freeze(Object.defineProperty({__proto__:null,default:mS},Symbol.toStringTag,{value:"Module"}));export{wS as A,Gt as B,Be as C,Ze as D,In as E,TS as F,jR as G,xS as H,M_ as I,W_ as J,QR as K,RS as L,SS as M,vS as N,Bt as O,AS as P,PS as Q,H_ as R,CS as S,aS as T,_l as a,ze as b,be as c,$ as d,Pe as e,WR as f,Ft as g,G_ as h,he as i,Ht as j,DR as k,tS as l,k_ as m,qf as n,Lr as o,qo as p,ct as q,bS as r,de as s,BR as t,Ns as u,Du as v,J as w,IS as x,Vi as y,ES as z};
