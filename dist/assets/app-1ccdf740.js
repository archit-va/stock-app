const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/heic2any-c5c90abf.js","assets/index-948b9f51.js","assets/index-28380189.css","assets/esm-f6718664.js","assets/esm-db8eec43.js","assets/browser-d3d756a0.js","assets/reports-b857a674.js","assets/xl-2a8fa0a3.js","assets/import-151862b4.js","assets/backup-68203224.js"])))=>i.map(i=>d[i]);
import{j as f,a as wy,r as T,R as Iy,_ as xr}from"./index-948b9f51.js";function Xf({className:n=""}){return f.jsxs("span",{className:`text-xs text-slate-400 ${n}`,children:["v","1.37"," · ","2 Jan 2027, 11:53 am"]})}wy();/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function yi(){return yi=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(n[r]=t[r])}return n},yi.apply(null,arguments)}var $n;(function(n){n.Pop="POP",n.Push="PUSH",n.Replace="REPLACE"})($n||($n={}));const Lh="popstate";function Ey(n){n===void 0&&(n={});function e(r,s){let{pathname:i,search:o,hash:c}=r.location;return Nc("",{pathname:i,search:o,hash:c},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function t(r,s){return typeof s=="string"?s:Ko(s)}return by(e,t,null,n)}function Me(n,e){if(n===!1||n===null||typeof n>"u")throw new Error(e)}function Zf(n,e){if(!n){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function Ty(){return Math.random().toString(36).substr(2,8)}function jh(n,e){return{usr:n.state,key:n.key,idx:e}}function Nc(n,e,t,r){return t===void 0&&(t=null),yi({pathname:typeof n=="string"?n:n.pathname,search:"",hash:""},typeof e=="string"?Ts(e):e,{state:t,key:e&&e.key||r||Ty()})}function Ko(n){let{pathname:e="/",search:t="",hash:r=""}=n;return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),r&&r!=="#"&&(e+=r.charAt(0)==="#"?r:"#"+r),e}function Ts(n){let e={};if(n){let t=n.indexOf("#");t>=0&&(e.hash=n.substr(t),n=n.substr(0,t));let r=n.indexOf("?");r>=0&&(e.search=n.substr(r),n=n.substr(0,r)),n&&(e.pathname=n)}return e}function by(n,e,t,r){r===void 0&&(r={});let{window:s=document.defaultView,v5Compat:i=!1}=r,o=s.history,c=$n.Pop,l=null,u=d();u==null&&(u=0,o.replaceState(yi({},o.state,{idx:u}),""));function d(){return(o.state||{idx:null}).idx}function m(){c=$n.Pop;let b=d(),N=b==null?null:b-u;u=b,l&&l({action:c,location:A.location,delta:N})}function g(b,N){c=$n.Push;let U=Nc(A.location,b,N);u=d()+1;let F=jh(U,u),M=A.createHref(U);try{o.pushState(F,"",M)}catch(O){if(O instanceof DOMException&&O.name==="DataCloneError")throw O;s.location.assign(M)}i&&l&&l({action:c,location:A.location,delta:1})}function _(b,N){c=$n.Replace;let U=Nc(A.location,b,N);u=d();let F=jh(U,u),M=A.createHref(U);o.replaceState(F,"",M),i&&l&&l({action:c,location:A.location,delta:0})}function v(b){let N=s.location.origin!=="null"?s.location.origin:s.location.href,U=typeof b=="string"?b:Ko(b);return U=U.replace(/ $/,"%20"),Me(N,"No window.location.(origin|href) available to create URL for href: "+U),new URL(U,N)}let A={get action(){return c},get location(){return n(s,o)},listen(b){if(l)throw new Error("A history only accepts one active listener");return s.addEventListener(Lh,m),l=b,()=>{s.removeEventListener(Lh,m),l=null}},createHref(b){return e(s,b)},createURL:v,encodeLocation(b){let N=v(b);return{pathname:N.pathname,search:N.search,hash:N.hash}},push:g,replace:_,go(b){return o.go(b)}};return A}var Fh;(function(n){n.data="data",n.deferred="deferred",n.redirect="redirect",n.error="error"})(Fh||(Fh={}));function xy(n,e,t){return t===void 0&&(t="/"),Ay(n,e,t)}function Ay(n,e,t,r){let s=typeof e=="string"?Ts(e):e,i=cs(s.pathname||"/",t);if(i==null)return null;let o=em(n);Sy(o);let c=null,l=jy(i);for(let u=0;c==null&&u<o.length;++u)c=My(o[u],l);return c}function em(n,e,t,r){e===void 0&&(e=[]),t===void 0&&(t=[]),r===void 0&&(r="");let s=(i,o,c)=>{let l={relativePath:c===void 0?i.path||"":c,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};l.relativePath.startsWith("/")&&(Me(l.relativePath.startsWith(r),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(r.length));let u=zn([r,l.relativePath]),d=t.concat(l);i.children&&i.children.length>0&&(Me(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),em(i.children,e,d,u)),!(i.path==null&&!i.index)&&e.push({path:u,score:Vy(u,i.index),routesMeta:d})};return n.forEach((i,o)=>{var c;if(i.path===""||!((c=i.path)!=null&&c.includes("?")))s(i,o);else for(let l of tm(i.path))s(i,o,l)}),e}function tm(n){let e=n.split("/");if(e.length===0)return[];let[t,...r]=e,s=t.endsWith("?"),i=t.replace(/\?$/,"");if(r.length===0)return s?[i,""]:[i];let o=tm(r.join("/")),c=[];return c.push(...o.map(l=>l===""?i:[i,l].join("/"))),s&&c.push(...o),c.map(l=>n.startsWith("/")&&l===""?"/":l)}function Sy(n){n.sort((e,t)=>e.score!==t.score?t.score-e.score:Oy(e.routesMeta.map(r=>r.childrenIndex),t.routesMeta.map(r=>r.childrenIndex)))}const Ry=/^:[\w-]+$/,Py=3,Cy=2,Ny=1,ky=10,Dy=-2,Uh=n=>n==="*";function Vy(n,e){let t=n.split("/"),r=t.length;return t.some(Uh)&&(r+=Dy),e&&(r+=Cy),t.filter(s=>!Uh(s)).reduce((s,i)=>s+(Ry.test(i)?Py:i===""?Ny:ky),r)}function Oy(n,e){return n.length===e.length&&n.slice(0,-1).every((r,s)=>r===e[s])?n[n.length-1]-e[e.length-1]:0}function My(n,e,t){let{routesMeta:r}=n,s={},i="/",o=[];for(let c=0;c<r.length;++c){let l=r[c],u=c===r.length-1,d=i==="/"?e:e.slice(i.length)||"/",m=kc({path:l.relativePath,caseSensitive:l.caseSensitive,end:u},d),g=l.route;if(!m)return null;Object.assign(s,m.params),o.push({params:s,pathname:zn([i,m.pathname]),pathnameBase:By(zn([i,m.pathnameBase])),route:g}),m.pathnameBase!=="/"&&(i=zn([i,m.pathnameBase]))}return o}function kc(n,e){typeof n=="string"&&(n={path:n,caseSensitive:!1,end:!0});let[t,r]=Ly(n.path,n.caseSensitive,n.end),s=e.match(t);if(!s)return null;let i=s[0],o=i.replace(/(.)\/+$/,"$1"),c=s.slice(1);return{params:r.reduce((u,d,m)=>{let{paramName:g,isOptional:_}=d;if(g==="*"){let A=c[m]||"";o=i.slice(0,i.length-A.length).replace(/(.)\/+$/,"$1")}const v=c[m];return _&&!v?u[g]=void 0:u[g]=(v||"").replace(/%2F/g,"/"),u},{}),pathname:i,pathnameBase:o,pattern:n}}function Ly(n,e,t){e===void 0&&(e=!1),t===void 0&&(t=!0),Zf(n==="*"||!n.endsWith("*")||n.endsWith("/*"),'Route path "'+n+'" will be treated as if it were '+('"'+n.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+n.replace(/\*$/,"/*")+'".'));let r=[],s="^"+n.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,c,l)=>(r.push({paramName:c,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return n.endsWith("*")?(r.push({paramName:"*"}),s+=n==="*"||n==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?s+="\\/*$":n!==""&&n!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,e?void 0:"i"),r]}function jy(n){try{return n.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Zf(!1,'The URL path "'+n+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),n}}function cs(n,e){if(e==="/")return n;if(!n.toLowerCase().startsWith(e.toLowerCase()))return null;let t=e.endsWith("/")?e.length-1:e.length,r=n.charAt(t);return r&&r!=="/"?null:n.slice(t)||"/"}function Fy(n,e){e===void 0&&(e="/");let{pathname:t,search:r="",hash:s=""}=typeof n=="string"?Ts(n):n,i;return t?(t=nm(t),t.startsWith("/")?i=Bh(t.substring(1),"/"):i=Bh(t,e)):i=e,{pathname:i,search:$y(r),hash:qy(s)}}function Bh(n,e){let t=e.replace(/\/+$/,"").split("/");return n.split("/").forEach(s=>{s===".."?t.length>1&&t.pop():s!=="."&&t.push(s)}),t.length>1?t.join("/"):"/"}function oc(n,e,t,r){return"Cannot include a '"+n+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Uy(n){return n.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Il(n,e){let t=Uy(n);return e?t.map((r,s)=>s===t.length-1?r.pathname:r.pathnameBase):t.map(r=>r.pathnameBase)}function El(n,e,t,r){r===void 0&&(r=!1);let s;typeof n=="string"?s=Ts(n):(s=yi({},n),Me(!s.pathname||!s.pathname.includes("?"),oc("?","pathname","search",s)),Me(!s.pathname||!s.pathname.includes("#"),oc("#","pathname","hash",s)),Me(!s.search||!s.search.includes("#"),oc("#","search","hash",s)));let i=n===""||s.pathname==="",o=i?"/":s.pathname,c;if(o==null)c=t;else{let m=e.length-1;if(!r&&o.startsWith("..")){let g=o.split("/");for(;g[0]==="..";)g.shift(),m-=1;s.pathname=g.join("/")}c=m>=0?e[m]:"/"}let l=Fy(s,c),u=o&&o!=="/"&&o.endsWith("/"),d=(i||o===".")&&t.endsWith("/");return!l.pathname.endsWith("/")&&(u||d)&&(l.pathname+="/"),l}const nm=n=>n.replace(/\/\/+/g,"/"),zn=n=>nm(n.join("/")),By=n=>n.replace(/\/+$/,"").replace(/^\/*/,"/"),$y=n=>!n||n==="?"?"":n.startsWith("?")?n:"?"+n,qy=n=>!n||n==="#"?"":n.startsWith("#")?n:"#"+n;function zy(n){return n!=null&&typeof n.status=="number"&&typeof n.statusText=="string"&&typeof n.internal=="boolean"&&"data"in n}const rm=["post","put","patch","delete"];new Set(rm);const Gy=["get",...rm];new Set(Gy);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function vi(){return vi=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(n[r]=t[r])}return n},vi.apply(null,arguments)}const ga=T.createContext(null),sm=T.createContext(null),vn=T.createContext(null),_a=T.createContext(null),wn=T.createContext({outlet:null,matches:[],isDataRoute:!1}),im=T.createContext(null);function Ky(n,e){let{relative:t}=e===void 0?{}:e;bs()||Me(!1);let{basename:r,navigator:s}=T.useContext(vn),{hash:i,pathname:o,search:c}=ya(n,{relative:t}),l=o;return r!=="/"&&(l=o==="/"?r:zn([r,o])),s.createHref({pathname:l,search:c,hash:i})}function bs(){return T.useContext(_a)!=null}function xs(){return bs()||Me(!1),T.useContext(_a).location}function om(n){T.useContext(vn).static||T.useLayoutEffect(n)}function am(){let{isDataRoute:n}=T.useContext(wn);return n?av():Wy()}function Wy(){bs()||Me(!1);let n=T.useContext(ga),{basename:e,future:t,navigator:r}=T.useContext(vn),{matches:s}=T.useContext(wn),{pathname:i}=xs(),o=JSON.stringify(Il(s,t.v7_relativeSplatPath)),c=T.useRef(!1);return om(()=>{c.current=!0}),T.useCallback(function(u,d){if(d===void 0&&(d={}),!c.current)return;if(typeof u=="number"){r.go(u);return}let m=El(u,JSON.parse(o),i,d.relative==="path");n==null&&e!=="/"&&(m.pathname=m.pathname==="/"?e:zn([e,m.pathname])),(d.replace?r.replace:r.push)(m,d.state,d)},[e,r,o,i,n])}const Hy=T.createContext(null);function Qy(n){let e=T.useContext(wn).outlet;return e&&T.createElement(Hy.Provider,{value:n},e)}function ya(n,e){let{relative:t}=e===void 0?{}:e,{future:r}=T.useContext(vn),{matches:s}=T.useContext(wn),{pathname:i}=xs(),o=JSON.stringify(Il(s,r.v7_relativeSplatPath));return T.useMemo(()=>El(n,JSON.parse(o),i,t==="path"),[n,o,i,t])}function Jy(n,e){return Yy(n,e)}function Yy(n,e,t,r){bs()||Me(!1);let{navigator:s}=T.useContext(vn),{matches:i}=T.useContext(wn),o=i[i.length-1],c=o?o.params:{};o&&o.pathname;let l=o?o.pathnameBase:"/";o&&o.route;let u=xs(),d;if(e){var m;let b=typeof e=="string"?Ts(e):e;l==="/"||(m=b.pathname)!=null&&m.startsWith(l)||Me(!1),d=b}else d=u;let g=d.pathname||"/",_=g;if(l!=="/"){let b=l.replace(/^\//,"").split("/");_="/"+g.replace(/^\//,"").split("/").slice(b.length).join("/")}let v=xy(n,{pathname:_}),A=nv(v&&v.map(b=>Object.assign({},b,{params:Object.assign({},c,b.params),pathname:zn([l,s.encodeLocation?s.encodeLocation(b.pathname).pathname:b.pathname]),pathnameBase:b.pathnameBase==="/"?l:zn([l,s.encodeLocation?s.encodeLocation(b.pathnameBase).pathname:b.pathnameBase])})),i,t,r);return e&&A?T.createElement(_a.Provider,{value:{location:vi({pathname:"/",search:"",hash:"",state:null,key:"default"},d),navigationType:$n.Pop}},A):A}function Xy(){let n=ov(),e=zy(n)?n.status+" "+n.statusText:n instanceof Error?n.message:JSON.stringify(n),t=n instanceof Error?n.stack:null,s={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return T.createElement(T.Fragment,null,T.createElement("h2",null,"Unexpected Application Error!"),T.createElement("h3",{style:{fontStyle:"italic"}},e),t?T.createElement("pre",{style:s},t):null,null)}const Zy=T.createElement(Xy,null);class ev extends T.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error("React Router caught the following error during render",e,t)}render(){return this.state.error!==void 0?T.createElement(wn.Provider,{value:this.props.routeContext},T.createElement(im.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function tv(n){let{routeContext:e,match:t,children:r}=n,s=T.useContext(ga);return s&&s.static&&s.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=t.route.id),T.createElement(wn.Provider,{value:e},r)}function nv(n,e,t,r){var s;if(e===void 0&&(e=[]),t===void 0&&(t=null),r===void 0&&(r=null),n==null){var i;if(!t)return null;if(t.errors)n=t.matches;else if((i=r)!=null&&i.v7_partialHydration&&e.length===0&&!t.initialized&&t.matches.length>0)n=t.matches;else return null}let o=n,c=(s=t)==null?void 0:s.errors;if(c!=null){let d=o.findIndex(m=>m.route.id&&(c==null?void 0:c[m.route.id])!==void 0);d>=0||Me(!1),o=o.slice(0,Math.min(o.length,d+1))}let l=!1,u=-1;if(t&&r&&r.v7_partialHydration)for(let d=0;d<o.length;d++){let m=o[d];if((m.route.HydrateFallback||m.route.hydrateFallbackElement)&&(u=d),m.route.id){let{loaderData:g,errors:_}=t,v=m.route.loader&&g[m.route.id]===void 0&&(!_||_[m.route.id]===void 0);if(m.route.lazy||v){l=!0,u>=0?o=o.slice(0,u+1):o=[o[0]];break}}}return o.reduceRight((d,m,g)=>{let _,v=!1,A=null,b=null;t&&(_=c&&m.route.id?c[m.route.id]:void 0,A=m.route.errorElement||Zy,l&&(u<0&&g===0?(cv("route-fallback"),v=!0,b=null):u===g&&(v=!0,b=m.route.hydrateFallbackElement||null)));let N=e.concat(o.slice(0,g+1)),U=()=>{let F;return _?F=A:v?F=b:m.route.Component?F=T.createElement(m.route.Component,null):m.route.element?F=m.route.element:F=d,T.createElement(tv,{match:m,routeContext:{outlet:d,matches:N,isDataRoute:t!=null},children:F})};return t&&(m.route.ErrorBoundary||m.route.errorElement||g===0)?T.createElement(ev,{location:t.location,revalidation:t.revalidation,component:A,error:_,children:U(),routeContext:{outlet:null,matches:N,isDataRoute:!0}}):U()},null)}var cm=(function(n){return n.UseBlocker="useBlocker",n.UseRevalidator="useRevalidator",n.UseNavigateStable="useNavigate",n})(cm||{}),lm=(function(n){return n.UseBlocker="useBlocker",n.UseLoaderData="useLoaderData",n.UseActionData="useActionData",n.UseRouteError="useRouteError",n.UseNavigation="useNavigation",n.UseRouteLoaderData="useRouteLoaderData",n.UseMatches="useMatches",n.UseRevalidator="useRevalidator",n.UseNavigateStable="useNavigate",n.UseRouteId="useRouteId",n})(lm||{});function rv(n){let e=T.useContext(ga);return e||Me(!1),e}function sv(n){let e=T.useContext(sm);return e||Me(!1),e}function iv(n){let e=T.useContext(wn);return e||Me(!1),e}function um(n){let e=iv(),t=e.matches[e.matches.length-1];return t.route.id||Me(!1),t.route.id}function ov(){var n;let e=T.useContext(im),t=sv(),r=um();return e!==void 0?e:(n=t.errors)==null?void 0:n[r]}function av(){let{router:n}=rv(cm.UseNavigateStable),e=um(lm.UseNavigateStable),t=T.useRef(!1);return om(()=>{t.current=!0}),T.useCallback(function(s,i){i===void 0&&(i={}),t.current&&(typeof s=="number"?n.navigate(s):n.navigate(s,vi({fromRouteId:e},i)))},[n,e])}const $h={};function cv(n,e,t){$h[n]||($h[n]=!0)}function lv(n,e){n==null||n.v7_startTransition,n==null||n.v7_relativeSplatPath}function Dc(n){let{to:e,replace:t,state:r,relative:s}=n;bs()||Me(!1);let{future:i,static:o}=T.useContext(vn),{matches:c}=T.useContext(wn),{pathname:l}=xs(),u=am(),d=El(e,Il(c,i.v7_relativeSplatPath),l,s==="path"),m=JSON.stringify(d);return T.useEffect(()=>u(JSON.parse(m),{replace:t,state:r,relative:s}),[u,m,s,t,r]),null}function hm(n){return Qy(n.context)}function mt(n){Me(!1)}function uv(n){let{basename:e="/",children:t=null,location:r,navigationType:s=$n.Pop,navigator:i,static:o=!1,future:c}=n;bs()&&Me(!1);let l=e.replace(/^\/*/,"/"),u=T.useMemo(()=>({basename:l,navigator:i,static:o,future:vi({v7_relativeSplatPath:!1},c)}),[l,c,i,o]);typeof r=="string"&&(r=Ts(r));let{pathname:d="/",search:m="",hash:g="",state:_=null,key:v="default"}=r,A=T.useMemo(()=>{let b=cs(d,l);return b==null?null:{location:{pathname:b,search:m,hash:g,state:_,key:v},navigationType:s}},[l,d,m,g,_,v,s]);return A==null?null:T.createElement(vn.Provider,{value:u},T.createElement(_a.Provider,{children:t,value:A}))}function hv(n){let{children:e,location:t}=n;return Jy(Vc(e),t)}new Promise(()=>{});function Vc(n,e){e===void 0&&(e=[]);let t=[];return T.Children.forEach(n,(r,s)=>{if(!T.isValidElement(r))return;let i=[...e,s];if(r.type===T.Fragment){t.push.apply(t,Vc(r.props.children,i));return}r.type!==mt&&Me(!1),!r.props.index||!r.props.children||Me(!1);let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=Vc(r.props.children,i)),t.push(o)}),t}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Wo(){return Wo=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(n[r]=t[r])}return n},Wo.apply(null,arguments)}function dm(n,e){if(n==null)return{};var t={};for(var r in n)if({}.hasOwnProperty.call(n,r)){if(e.indexOf(r)!==-1)continue;t[r]=n[r]}return t}function dv(n){return!!(n.metaKey||n.altKey||n.ctrlKey||n.shiftKey)}function fv(n,e){return n.button===0&&(!e||e==="_self")&&!dv(n)}const mv=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],pv=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],gv="6";try{window.__reactRouterVersion=gv}catch{}const _v=T.createContext({isTransitioning:!1}),yv="startTransition",qh=Iy[yv];function vv(n){let{basename:e,children:t,future:r,window:s}=n,i=T.useRef();i.current==null&&(i.current=Ey({window:s,v5Compat:!0}));let o=i.current,[c,l]=T.useState({action:o.action,location:o.location}),{v7_startTransition:u}=r||{},d=T.useCallback(m=>{u&&qh?qh(()=>l(m)):l(m)},[l,u]);return T.useLayoutEffect(()=>o.listen(d),[o,d]),T.useEffect(()=>lv(r),[r]),T.createElement(uv,{basename:e,children:t,location:c.location,navigationType:c.action,navigator:o,future:r})}const wv=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Iv=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Ev=T.forwardRef(function(e,t){let{onClick:r,relative:s,reloadDocument:i,replace:o,state:c,target:l,to:u,preventScrollReset:d,viewTransition:m}=e,g=dm(e,mv),{basename:_}=T.useContext(vn),v,A=!1;if(typeof u=="string"&&Iv.test(u)&&(v=u,wv))try{let F=new URL(window.location.href),M=u.startsWith("//")?new URL(F.protocol+u):new URL(u),O=cs(M.pathname,_);M.origin===F.origin&&O!=null?u=O+M.search+M.hash:A=!0}catch{}let b=Ky(u,{relative:s}),N=bv(u,{replace:o,state:c,target:l,preventScrollReset:d,relative:s,viewTransition:m});function U(F){r&&r(F),F.defaultPrevented||N(F)}return T.createElement("a",Wo({},g,{href:v||b,onClick:A||i?r:U,ref:t,target:l}))}),fm=T.forwardRef(function(e,t){let{"aria-current":r="page",caseSensitive:s=!1,className:i="",end:o=!1,style:c,to:l,viewTransition:u,children:d}=e,m=dm(e,pv),g=ya(l,{relative:m.relative}),_=xs(),v=T.useContext(sm),{navigator:A,basename:b}=T.useContext(vn),N=v!=null&&xv(g)&&u===!0,U=A.encodeLocation?A.encodeLocation(g).pathname:g.pathname,F=_.pathname,M=v&&v.navigation&&v.navigation.location?v.navigation.location.pathname:null;s||(F=F.toLowerCase(),M=M?M.toLowerCase():null,U=U.toLowerCase()),M&&b&&(M=cs(M,b)||M);const O=U!=="/"&&U.endsWith("/")?U.length-1:U.length;let z=F===U||!o&&F.startsWith(U)&&F.charAt(O)==="/",S=M!=null&&(M===U||!o&&M.startsWith(U)&&M.charAt(U.length)==="/"),w={isActive:z,isPending:S,isTransitioning:N},E=z?r:void 0,R;typeof i=="function"?R=i(w):R=[i,z?"active":null,S?"pending":null,N?"transitioning":null].filter(Boolean).join(" ");let P=typeof c=="function"?c(w):c;return T.createElement(Ev,Wo({},m,{"aria-current":E,className:R,ref:t,style:P,to:l,viewTransition:u}),typeof d=="function"?d(w):d)});var Oc;(function(n){n.UseScrollRestoration="useScrollRestoration",n.UseSubmit="useSubmit",n.UseSubmitFetcher="useSubmitFetcher",n.UseFetcher="useFetcher",n.useViewTransitionState="useViewTransitionState"})(Oc||(Oc={}));var zh;(function(n){n.UseFetcher="useFetcher",n.UseFetchers="useFetchers",n.UseScrollRestoration="useScrollRestoration"})(zh||(zh={}));function Tv(n){let e=T.useContext(ga);return e||Me(!1),e}function bv(n,e){let{target:t,replace:r,state:s,preventScrollReset:i,relative:o,viewTransition:c}=e===void 0?{}:e,l=am(),u=xs(),d=ya(n,{relative:o});return T.useCallback(m=>{if(fv(m,t)){m.preventDefault();let g=r!==void 0?r:Ko(u)===Ko(d);l(n,{replace:g,state:s,preventScrollReset:i,relative:o,viewTransition:c})}},[u,l,d,r,s,t,n,i,o,c])}function xv(n,e){e===void 0&&(e={});let t=T.useContext(_v);t==null&&Me(!1);let{basename:r}=Tv(Oc.useViewTransitionState),s=ya(n,{relative:e.relative});if(!t.isTransitioning)return!1;let i=cs(t.currentLocation.pathname,r)||t.currentLocation.pathname,o=cs(t.nextLocation.pathname,r)||t.nextLocation.pathname;return kc(s.pathname,o)!=null||kc(s.pathname,i)!=null}var Gh={};/**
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
 */const mm=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},Av=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=n[t++],o=n[t++],c=n[t++],l=((s&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const i=n[t++],o=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},pm={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){const i=n[s],o=s+1<n.length,c=o?n[s+1]:0,l=s+2<n.length,u=l?n[s+2]:0,d=i>>2,m=(i&3)<<4|c>>4;let g=(c&15)<<2|u>>6,_=u&63;l||(_=64,o||(g=64)),r.push(t[d],t[m],t[g],t[_])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(mm(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Av(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){const i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;const u=s<n.length?t[n.charAt(s)]:64;++s;const m=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||u==null||m==null)throw new Sv;const g=i<<2|c>>4;if(r.push(g),u!==64){const _=c<<4&240|u>>2;if(r.push(_),m!==64){const v=u<<6&192|m;r.push(v)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class Sv extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Rv=function(n){const e=mm(n);return pm.encodeByteArray(e,!0)},Ho=function(n){return Rv(n).replace(/\./g,"")},gm=function(n){try{return pm.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function Pv(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const Cv=()=>Pv().__FIREBASE_DEFAULTS__,Nv=()=>{if(typeof process>"u"||typeof Gh>"u")return;const n=Gh.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},kv=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&gm(n[1]);return e&&JSON.parse(e)},va=()=>{try{return Cv()||Nv()||kv()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},_m=n=>{var e,t;return(t=(e=va())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},Dv=n=>{const e=_m(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},ym=()=>{var n;return(n=va())===null||n===void 0?void 0:n.config},vm=n=>{var e;return(e=va())===null||e===void 0?void 0:e[`_${n}`]};/**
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
 */class Vv{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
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
 */function Ov(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},r=e||"demo-project",s=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Ho(JSON.stringify(t)),Ho(JSON.stringify(o)),""].join(".")}/**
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
 */function nt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Mv(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(nt())}function Lv(){var n;const e=(n=va())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function jv(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Fv(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Uv(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Bv(){const n=nt();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function wm(){return!Lv()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Im(){try{return typeof indexedDB=="object"}catch{return!1}}function $v(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var i;e(((i=s.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}/**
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
 */const qv="FirebaseError";class on extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=qv,Object.setPrototypeOf(this,on.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Mi.prototype.create)}}class Mi{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?zv(i,r):"Error",c=`${this.serviceName}: ${o} (${s}).`;return new on(s,c,r)}}function zv(n,e){return n.replace(Gv,(t,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const Gv=/\{\$([^}]+)}/g;function Kv(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function wi(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const s of t){if(!r.includes(s))return!1;const i=n[s],o=e[s];if(Kh(i)&&Kh(o)){if(!wi(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!t.includes(s))return!1;return!0}function Kh(n){return n!==null&&typeof n=="object"}/**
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
 */function Li(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function ni(n){const e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function ri(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Wv(n,e){const t=new Hv(n,e);return t.subscribe.bind(t)}class Hv{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let s;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");Qv(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:r},s.next===void 0&&(s.next=ac),s.error===void 0&&(s.error=ac),s.complete===void 0&&(s.complete=ac);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Qv(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function ac(){}/**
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
 */function Ae(n){return n&&n._delegate?n._delegate:n}class Qn{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const pr="[DEFAULT]";/**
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
 */class Jv{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new Vv;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:t});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Xv(e))try{this.getOrInitializeService({instanceIdentifier:pr})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=pr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=pr){return this.instances.has(e)}getOptions(e=pr){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[i,o]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(i);r===c&&o.resolve(s)}return s}onInit(e,t){var r;const s=this.normalizeInstanceIdentifier(t),i=(r=this.onInitCallbacks.get(s))!==null&&r!==void 0?r:new Set;i.add(e),this.onInitCallbacks.set(s,i);const o=this.instances.get(s);return o&&e(o,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const s of r)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Yv(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=pr){return this.component?this.component.multipleInstances?e:pr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Yv(n){return n===pr?void 0:n}function Xv(n){return n.instantiationMode==="EAGER"}/**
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
 */class Zv{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Jv(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var pe;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(pe||(pe={}));const ew={debug:pe.DEBUG,verbose:pe.VERBOSE,info:pe.INFO,warn:pe.WARN,error:pe.ERROR,silent:pe.SILENT},tw=pe.INFO,nw={[pe.DEBUG]:"log",[pe.VERBOSE]:"log",[pe.INFO]:"info",[pe.WARN]:"warn",[pe.ERROR]:"error"},rw=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),s=nw[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Tl{constructor(e){this.name=e,this._logLevel=tw,this._logHandler=rw,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in pe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?ew[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,pe.DEBUG,...e),this._logHandler(this,pe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,pe.VERBOSE,...e),this._logHandler(this,pe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,pe.INFO,...e),this._logHandler(this,pe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,pe.WARN,...e),this._logHandler(this,pe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,pe.ERROR,...e),this._logHandler(this,pe.ERROR,...e)}}const sw=(n,e)=>e.some(t=>n instanceof t);let Wh,Hh;function iw(){return Wh||(Wh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function ow(){return Hh||(Hh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Em=new WeakMap,Mc=new WeakMap,Tm=new WeakMap,cc=new WeakMap,bl=new WeakMap;function aw(n){const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",o)},i=()=>{t(Gn(n.result)),s()},o=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Em.set(t,n)}).catch(()=>{}),bl.set(e,n),e}function cw(n){if(Mc.has(n))return;const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",o),n.removeEventListener("abort",o)},i=()=>{t(),s()},o=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",o),n.addEventListener("abort",o)});Mc.set(n,e)}let Lc={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Mc.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Tm.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Gn(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function lw(n){Lc=n(Lc)}function uw(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(lc(this),e,...t);return Tm.set(r,e.sort?e.sort():[e]),Gn(r)}:ow().includes(n)?function(...e){return n.apply(lc(this),e),Gn(Em.get(this))}:function(...e){return Gn(n.apply(lc(this),e))}}function hw(n){return typeof n=="function"?uw(n):(n instanceof IDBTransaction&&cw(n),sw(n,iw())?new Proxy(n,Lc):n)}function Gn(n){if(n instanceof IDBRequest)return aw(n);if(cc.has(n))return cc.get(n);const e=hw(n);return e!==n&&(cc.set(n,e),bl.set(e,n)),e}const lc=n=>bl.get(n);function dw(n,e,{blocked:t,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(n,e),c=Gn(o);return r&&o.addEventListener("upgradeneeded",l=>{r(Gn(o.result),l.oldVersion,l.newVersion,Gn(o.transaction),l)}),t&&o.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{i&&l.addEventListener("close",()=>i()),s&&l.addEventListener("versionchange",u=>s(u.oldVersion,u.newVersion,u))}).catch(()=>{}),c}const fw=["get","getKey","getAll","getAllKeys","count"],mw=["put","add","delete","clear"],uc=new Map;function Qh(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(uc.get(e))return uc.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,s=mw.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(s||fw.includes(t)))return;const i=async function(o,...c){const l=this.transaction(o,s?"readwrite":"readonly");let u=l.store;return r&&(u=u.index(c.shift())),(await Promise.all([u[t](...c),s&&l.done]))[0]};return uc.set(e,i),i}lw(n=>({...n,get:(e,t,r)=>Qh(e,t)||n.get(e,t,r),has:(e,t)=>!!Qh(e,t)||n.has(e,t)}));/**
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
 */class pw{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(gw(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function gw(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const jc="@firebase/app",Jh="0.10.13";/**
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
 */const gn=new Tl("@firebase/app"),_w="@firebase/app-compat",yw="@firebase/analytics-compat",vw="@firebase/analytics",ww="@firebase/app-check-compat",Iw="@firebase/app-check",Ew="@firebase/auth",Tw="@firebase/auth-compat",bw="@firebase/database",xw="@firebase/data-connect",Aw="@firebase/database-compat",Sw="@firebase/functions",Rw="@firebase/functions-compat",Pw="@firebase/installations",Cw="@firebase/installations-compat",Nw="@firebase/messaging",kw="@firebase/messaging-compat",Dw="@firebase/performance",Vw="@firebase/performance-compat",Ow="@firebase/remote-config",Mw="@firebase/remote-config-compat",Lw="@firebase/storage",jw="@firebase/storage-compat",Fw="@firebase/firestore",Uw="@firebase/vertexai-preview",Bw="@firebase/firestore-compat",$w="firebase",qw="10.14.1";/**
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
 */const Fc="[DEFAULT]",zw={[jc]:"fire-core",[_w]:"fire-core-compat",[vw]:"fire-analytics",[yw]:"fire-analytics-compat",[Iw]:"fire-app-check",[ww]:"fire-app-check-compat",[Ew]:"fire-auth",[Tw]:"fire-auth-compat",[bw]:"fire-rtdb",[xw]:"fire-data-connect",[Aw]:"fire-rtdb-compat",[Sw]:"fire-fn",[Rw]:"fire-fn-compat",[Pw]:"fire-iid",[Cw]:"fire-iid-compat",[Nw]:"fire-fcm",[kw]:"fire-fcm-compat",[Dw]:"fire-perf",[Vw]:"fire-perf-compat",[Ow]:"fire-rc",[Mw]:"fire-rc-compat",[Lw]:"fire-gcs",[jw]:"fire-gcs-compat",[Fw]:"fire-fst",[Bw]:"fire-fst-compat",[Uw]:"fire-vertex","fire-js":"fire-js",[$w]:"fire-js-all"};/**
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
 */const Ii=new Map,Gw=new Map,Uc=new Map;function Yh(n,e){try{n.container.addComponent(e)}catch(t){gn.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Ar(n){const e=n.name;if(Uc.has(e))return gn.debug(`There were multiple attempts to register component ${e}.`),!1;Uc.set(e,n);for(const t of Ii.values())Yh(t,n);for(const t of Gw.values())Yh(t,n);return!0}function wa(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Yt(n){return n.settings!==void 0}/**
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
 */const Kw={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Kn=new Mi("app","Firebase",Kw);/**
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
 */class Ww{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Qn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Kn.create("app-deleted",{appName:this._name})}}/**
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
 */const Lr=qw;function xl(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r=Object.assign({name:Fc,automaticDataCollectionEnabled:!1},e),s=r.name;if(typeof s!="string"||!s)throw Kn.create("bad-app-name",{appName:String(s)});if(t||(t=ym()),!t)throw Kn.create("no-options");const i=Ii.get(s);if(i){if(wi(t,i.options)&&wi(r,i.config))return i;throw Kn.create("duplicate-app",{appName:s})}const o=new Zv(s);for(const l of Uc.values())o.addComponent(l);const c=new Ww(t,r,o);return Ii.set(s,c),c}function bm(n=Fc){const e=Ii.get(n);if(!e&&n===Fc&&ym())return xl();if(!e)throw Kn.create("no-app",{appName:n});return e}function Hw(){return Array.from(Ii.values())}function tn(n,e,t){var r;let s=(r=zw[n])!==null&&r!==void 0?r:n;t&&(s+=`-${t}`);const i=s.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const c=[`Unable to register library "${s}" with version "${e}":`];i&&c.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&o&&c.push("and"),o&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),gn.warn(c.join(" "));return}Ar(new Qn(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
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
 */const Qw="firebase-heartbeat-database",Jw=1,Ei="firebase-heartbeat-store";let hc=null;function xm(){return hc||(hc=dw(Qw,Jw,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Ei)}catch(t){console.warn(t)}}}}).catch(n=>{throw Kn.create("idb-open",{originalErrorMessage:n.message})})),hc}async function Yw(n){try{const t=(await xm()).transaction(Ei),r=await t.objectStore(Ei).get(Am(n));return await t.done,r}catch(e){if(e instanceof on)gn.warn(e.message);else{const t=Kn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});gn.warn(t.message)}}}async function Xh(n,e){try{const r=(await xm()).transaction(Ei,"readwrite");await r.objectStore(Ei).put(e,Am(n)),await r.done}catch(t){if(t instanceof on)gn.warn(t.message);else{const r=Kn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});gn.warn(r.message)}}}function Am(n){return`${n.name}!${n.options.appId}`}/**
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
 */const Xw=1024,Zw=720*60*60*1e3;class eI{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new nI(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Zh();return((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i)?void 0:(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(o=>{const c=new Date(o.date).valueOf();return Date.now()-c<=Zw}),this._storage.overwrite(this._heartbeatsCache))}catch(r){gn.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Zh(),{heartbeatsToSend:r,unsentEntries:s}=tI(this._heartbeatsCache.heartbeats),i=Ho(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return gn.warn(t),""}}}function Zh(){return new Date().toISOString().substring(0,10)}function tI(n,e=Xw){const t=[];let r=n.slice();for(const s of n){const i=t.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),ed(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),ed(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class nI{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Im()?$v().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await Yw(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return Xh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return Xh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function ed(n){return Ho(JSON.stringify({version:2,heartbeats:n})).length}/**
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
 */function rI(n){Ar(new Qn("platform-logger",e=>new pw(e),"PRIVATE")),Ar(new Qn("heartbeat",e=>new eI(e),"PRIVATE")),tn(jc,Jh,n),tn(jc,Jh,"esm2017"),tn("fire-js","")}rI("");function Al(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,r=Object.getOwnPropertySymbols(n);s<r.length;s++)e.indexOf(r[s])<0&&Object.prototype.propertyIsEnumerable.call(n,r[s])&&(t[r[s]]=n[r[s]]);return t}function Sm(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const sI=Sm,Rm=new Mi("auth","Firebase",Sm());/**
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
 */const Qo=new Tl("@firebase/auth");function iI(n,...e){Qo.logLevel<=pe.WARN&&Qo.warn(`Auth (${Lr}): ${n}`,...e)}function Po(n,...e){Qo.logLevel<=pe.ERROR&&Qo.error(`Auth (${Lr}): ${n}`,...e)}/**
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
 */function Wt(n,...e){throw Sl(n,...e)}function nn(n,...e){return Sl(n,...e)}function Pm(n,e,t){const r=Object.assign(Object.assign({},sI()),{[e]:t});return new Mi("auth","Firebase",r).create(e,{appName:n.name})}function pn(n){return Pm(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Sl(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return Rm.create(n,...e)}function ie(n,e,...t){if(!n)throw Sl(e,...t)}function hn(n){const e="INTERNAL ASSERTION FAILED: "+n;throw Po(e),new Error(e)}function _n(n,e){n||hn(e)}/**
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
 */function Bc(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function oI(){return td()==="http:"||td()==="https:"}function td(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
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
 */function aI(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(oI()||Fv()||"connection"in navigator)?navigator.onLine:!0}function cI(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */class ji{constructor(e,t){this.shortDelay=e,this.longDelay=t,_n(t>e,"Short delay should be less than long delay!"),this.isMobile=Mv()||Uv()}get(){return aI()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function Rl(n,e){_n(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class Cm{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;hn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;hn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;hn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const lI={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const uI=new ji(3e4,6e4);function Zn(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function er(n,e,t,r,s={}){return Nm(n,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const c=Li(Object.assign({key:n.config.apiKey},o)).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);const u=Object.assign({method:e,headers:l},i);return jv()||(u.referrerPolicy="no-referrer"),Cm.fetch()(km(n,n.config.apiHost,t,c),u)})}async function Nm(n,e,t){n._canInitEmulator=!1;const r=Object.assign(Object.assign({},lI),e);try{const s=new dI(n),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw yo(n,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const c=i.ok?o.errorMessage:o.error.message,[l,u]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw yo(n,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw yo(n,"email-already-in-use",o);if(l==="USER_DISABLED")throw yo(n,"user-disabled",o);const d=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(u)throw Pm(n,d,u);Wt(n,d)}}catch(s){if(s instanceof on)throw s;Wt(n,"network-request-failed",{message:String(s)})}}async function Fi(n,e,t,r,s={}){const i=await er(n,e,t,r,s);return"mfaPendingCredential"in i&&Wt(n,"multi-factor-auth-required",{_serverResponse:i}),i}function km(n,e,t,r){const s=`${e}${t}?${r}`;return n.config.emulator?Rl(n.config,s):`${n.config.apiScheme}://${s}`}function hI(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class dI{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(nn(this.auth,"network-request-failed")),uI.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function yo(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const s=nn(n,e,r);return s.customData._tokenResponse=t,s}function nd(n){return n!==void 0&&n.enterprise!==void 0}class fI{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return hI(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}}async function mI(n,e){return er(n,"GET","/v2/recaptchaConfig",Zn(n,e))}/**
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
 */async function pI(n,e){return er(n,"POST","/v1/accounts:delete",e)}async function Dm(n,e){return er(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function ui(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function gI(n,e=!1){const t=Ae(n),r=await t.getIdToken(e),s=Pl(r);ie(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:ui(dc(s.auth_time)),issuedAtTime:ui(dc(s.iat)),expirationTime:ui(dc(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function dc(n){return Number(n)*1e3}function Pl(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Po("JWT malformed, contained fewer than 3 sections"),null;try{const s=gm(t);return s?JSON.parse(s):(Po("Failed to decode base64 JWT payload"),null)}catch(s){return Po("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function rd(n){const e=Pl(n);return ie(e,"internal-error"),ie(typeof e.exp<"u","internal-error"),ie(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function Ti(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof on&&_I(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function _I({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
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
 */class yI{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const s=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class $c{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=ui(this.lastLoginAt),this.creationTime=ui(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Jo(n){var e;const t=n.auth,r=await n.getIdToken(),s=await Ti(n,Dm(t,{idToken:r}));ie(s==null?void 0:s.users.length,t,"internal-error");const i=s.users[0];n._notifyReloadListener(i);const o=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?Vm(i.providerUserInfo):[],c=wI(n.providerData,o),l=n.isAnonymous,u=!(n.email&&i.passwordHash)&&!(c!=null&&c.length),d=l?u:!1,m={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:c,metadata:new $c(i.createdAt,i.lastLoginAt),isAnonymous:d};Object.assign(n,m)}async function vI(n){const e=Ae(n);await Jo(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function wI(n,e){return[...n.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function Vm(n){return n.map(e=>{var{providerId:t}=e,r=Al(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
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
 */async function II(n,e){const t=await Nm(n,{},async()=>{const r=Li({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=n.config,o=km(n,s,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();return c["Content-Type"]="application/x-www-form-urlencoded",Cm.fetch()(o,{method:"POST",headers:c,body:r})});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function EI(n,e){return er(n,"POST","/v2/accounts:revokeToken",Zn(n,e))}/**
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
 */class ss{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ie(e.idToken,"internal-error"),ie(typeof e.idToken<"u","internal-error"),ie(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):rd(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ie(e.length!==0,"internal-error");const t=rd(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ie(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:s,expiresIn:i}=await II(e,t);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:s,expirationTime:i}=t,o=new ss;return r&&(ie(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(ie(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(ie(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new ss,this.toJSON())}_performRefresh(){return hn("not implemented")}}/**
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
 */function kn(n,e){ie(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class dn{constructor(e){var{uid:t,auth:r,stsTokenManager:s}=e,i=Al(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new yI(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new $c(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await Ti(this,this.stsTokenManager.getToken(this.auth,e));return ie(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return gI(this,e)}reload(){return vI(this)}_assign(e){this!==e&&(ie(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new dn(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){ie(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Jo(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Yt(this.auth.app))return Promise.reject(pn(this.auth));const e=await this.getIdToken();return await Ti(this,pI(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,s,i,o,c,l,u,d;const m=(r=t.displayName)!==null&&r!==void 0?r:void 0,g=(s=t.email)!==null&&s!==void 0?s:void 0,_=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,v=(o=t.photoURL)!==null&&o!==void 0?o:void 0,A=(c=t.tenantId)!==null&&c!==void 0?c:void 0,b=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,N=(u=t.createdAt)!==null&&u!==void 0?u:void 0,U=(d=t.lastLoginAt)!==null&&d!==void 0?d:void 0,{uid:F,emailVerified:M,isAnonymous:O,providerData:z,stsTokenManager:S}=t;ie(F&&S,e,"internal-error");const w=ss.fromJSON(this.name,S);ie(typeof F=="string",e,"internal-error"),kn(m,e.name),kn(g,e.name),ie(typeof M=="boolean",e,"internal-error"),ie(typeof O=="boolean",e,"internal-error"),kn(_,e.name),kn(v,e.name),kn(A,e.name),kn(b,e.name),kn(N,e.name),kn(U,e.name);const E=new dn({uid:F,auth:e,email:g,emailVerified:M,displayName:m,isAnonymous:O,photoURL:v,phoneNumber:_,tenantId:A,stsTokenManager:w,createdAt:N,lastLoginAt:U});return z&&Array.isArray(z)&&(E.providerData=z.map(R=>Object.assign({},R))),b&&(E._redirectEventId=b),E}static async _fromIdTokenResponse(e,t,r=!1){const s=new ss;s.updateFromServerResponse(t);const i=new dn({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Jo(i),i}static async _fromGetAccountInfoResponse(e,t,r){const s=t.users[0];ie(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?Vm(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),c=new ss;c.updateFromIdToken(r);const l=new dn({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:o}),u={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new $c(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(l,u),l}}/**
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
 */const sd=new Map;function fn(n){_n(n instanceof Function,"Expected a class definition");let e=sd.get(n);return e?(_n(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,sd.set(n,e),e)}/**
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
 */class Om{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Om.type="NONE";const id=Om;/**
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
 */function Co(n,e,t){return`firebase:${n}:${e}:${t}`}class is{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=Co(this.userKey,s.apiKey,i),this.fullPersistenceKey=Co("persistence",s.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?dn._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new is(fn(id),e,r);const s=(await Promise.all(t.map(async u=>{if(await u._isAvailable())return u}))).filter(u=>u);let i=s[0]||fn(id);const o=Co(r,e.config.apiKey,e.name);let c=null;for(const u of t)try{const d=await u._get(o);if(d){const m=dn._fromJSON(e,d);u!==i&&(c=m),i=u;break}}catch{}const l=s.filter(u=>u._shouldAllowMigration);return!i._shouldAllowMigration||!l.length?new is(i,e,r):(i=l[0],c&&await i._set(o,c.toJSON()),await Promise.all(t.map(async u=>{if(u!==i)try{await u._remove(o)}catch{}})),new is(i,e,r))}}/**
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
 */function od(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Fm(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Mm(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Bm(e))return"Blackberry";if($m(e))return"Webos";if(Lm(e))return"Safari";if((e.includes("chrome/")||jm(e))&&!e.includes("edge/"))return"Chrome";if(Um(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Mm(n=nt()){return/firefox\//i.test(n)}function Lm(n=nt()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function jm(n=nt()){return/crios\//i.test(n)}function Fm(n=nt()){return/iemobile/i.test(n)}function Um(n=nt()){return/android/i.test(n)}function Bm(n=nt()){return/blackberry/i.test(n)}function $m(n=nt()){return/webos/i.test(n)}function Cl(n=nt()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function TI(n=nt()){var e;return Cl(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function bI(){return Bv()&&document.documentMode===10}function qm(n=nt()){return Cl(n)||Um(n)||$m(n)||Bm(n)||/windows phone/i.test(n)||Fm(n)}/**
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
 */function zm(n,e=[]){let t;switch(n){case"Browser":t=od(nt());break;case"Worker":t=`${od(nt())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Lr}/${r}`}/**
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
 */class xI{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=i=>new Promise((o,c)=>{try{const l=e(i);o(l)}catch(l){c(l)}});r.onAbort=t,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function AI(n,e={}){return er(n,"GET","/v2/passwordPolicy",Zn(n,e))}/**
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
 */const SI=6;class RI{constructor(e){var t,r,s,i;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:SI,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(s=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&s!==void 0?s:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,s,i,o,c;const l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(r=l.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(s=l.containsLowercaseLetter)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(i=l.containsUppercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(o=l.containsNumericCharacter)!==null&&o!==void 0?o:!0),l.isValid&&(l.isValid=(c=l.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),l}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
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
 */class PI{constructor(e,t,r,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new ad(this),this.idTokenSubscription=new ad(this),this.beforeStateQueue=new xI(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Rm,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=fn(t)),this._initializationPromise=this.queue(async()=>{var r,s;if(!this._deleted&&(this.persistenceManager=await is.create(this,e),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Dm(this,{idToken:e}),r=await dn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Yt(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let s=r,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=s==null?void 0:s._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===c)&&(l!=null&&l.user)&&(s=l.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return ie(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Jo(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=cI()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Yt(this.app))return Promise.reject(pn(this));const t=e?Ae(e):null;return t&&ie(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ie(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Yt(this.app)?Promise.reject(pn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Yt(this.app)?Promise.reject(pn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(fn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await AI(this),t=new RI(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new Mi("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await EI(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&fn(e)||this._popupRedirectResolver;ie(t,this,"argument-error"),this.redirectPersistenceManager=await is.create(this,[fn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,s){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let o=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(ie(c,this,"internal-error"),c.then(()=>{o||i(this.currentUser)}),typeof t=="function"){const l=e.addObserver(t,r,s);return()=>{o=!0,l()}}else{const l=e.addObserver(t);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ie(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=zm(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);const s=await this._getAppCheckToken();return s&&(t["X-Firebase-AppCheck"]=s),t}async _getAppCheckToken(){var e;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&iI(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function jr(n){return Ae(n)}class ad{constructor(e){this.auth=e,this.observer=null,this.addObserver=Wv(t=>this.observer=t)}get next(){return ie(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let Ia={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function CI(n){Ia=n}function Gm(n){return Ia.loadJS(n)}function NI(){return Ia.recaptchaEnterpriseScript}function kI(){return Ia.gapiScript}function DI(n){return`__${n}${Math.floor(Math.random()*1e6)}`}const VI="recaptcha-enterprise",OI="NO_RECAPTCHA";class MI{constructor(e){this.type=VI,this.auth=jr(e)}async verify(e="verify",t=!1){async function r(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,c)=>{mI(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{const u=new fI(l);return i.tenantId==null?i._agentRecaptchaConfig=u:i._tenantRecaptchaConfigs[i.tenantId]=u,o(u.siteKey)}}).catch(l=>{c(l)})})}function s(i,o,c){const l=window.grecaptcha;nd(l)?l.enterprise.ready(()=>{l.enterprise.execute(i,{action:e}).then(u=>{o(u)}).catch(()=>{o(OI)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return new Promise((i,o)=>{r(this.auth).then(c=>{if(!t&&nd(window.grecaptcha))s(c,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let l=NI();l.length!==0&&(l+=c),Gm(l).then(()=>{s(c,i,o)}).catch(u=>{o(u)})}}).catch(c=>{o(c)})})}}async function cd(n,e,t,r=!1){const s=new MI(n);let i;try{i=await s.verify(t)}catch{i=await s.verify(t,!0)}const o=Object.assign({},e);return r?Object.assign(o,{captchaResp:i}):Object.assign(o,{captchaResponse:i}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function qc(n,e,t,r){var s;if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const i=await cd(n,e,t,t==="getOobCode");return r(n,i)}else return r(n,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const o=await cd(n,e,t,t==="getOobCode");return r(n,o)}else return Promise.reject(i)})}/**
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
 */function LI(n,e){const t=wa(n,"auth");if(t.isInitialized()){const s=t.getImmediate(),i=t.getOptions();if(wi(i,e??{}))return s;Wt(s,"already-initialized")}return t.initialize({options:e})}function jI(n,e){const t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(fn);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function FI(n,e,t){const r=jr(n);ie(r._canInitEmulator,r,"emulator-config-failed"),ie(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=Km(e),{host:o,port:c}=UI(e),l=c===null?"":`:${c}`;r.config.emulator={url:`${i}//${o}${l}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:o,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})}),BI()}function Km(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function UI(n){const e=Km(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:ld(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:ld(o)}}}function ld(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function BI(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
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
 */class Nl{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return hn("not implemented")}_getIdTokenResponse(e){return hn("not implemented")}_linkToIdToken(e,t){return hn("not implemented")}_getReauthenticationResolver(e){return hn("not implemented")}}async function $I(n,e){return er(n,"POST","/v1/accounts:signUp",e)}/**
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
 */async function qI(n,e){return Fi(n,"POST","/v1/accounts:signInWithPassword",Zn(n,e))}/**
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
 */async function zI(n,e){return Fi(n,"POST","/v1/accounts:signInWithEmailLink",Zn(n,e))}async function GI(n,e){return Fi(n,"POST","/v1/accounts:signInWithEmailLink",Zn(n,e))}/**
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
 */class bi extends Nl{constructor(e,t,r,s=null){super("password",r),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new bi(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new bi(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return qc(e,t,"signInWithPassword",qI);case"emailLink":return zI(e,{email:this._email,oobCode:this._password});default:Wt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return qc(e,r,"signUpPassword",$I);case"emailLink":return GI(e,{idToken:t,email:this._email,oobCode:this._password});default:Wt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function os(n,e){return Fi(n,"POST","/v1/accounts:signInWithIdp",Zn(n,e))}/**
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
 */const KI="http://localhost";class Sr extends Nl{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Sr(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Wt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s}=t,i=Al(t,["providerId","signInMethod"]);if(!r||!s)return null;const o=new Sr(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const t=this.buildRequest();return os(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,os(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,os(e,t)}buildRequest(){const e={requestUri:KI,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Li(t)}return e}}/**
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
 */function WI(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function HI(n){const e=ni(ri(n)).link,t=e?ni(ri(e)).deep_link_id:null,r=ni(ri(n)).deep_link_id;return(r?ni(ri(r)).link:null)||r||t||e||n}class kl{constructor(e){var t,r,s,i,o,c;const l=ni(ri(e)),u=(t=l.apiKey)!==null&&t!==void 0?t:null,d=(r=l.oobCode)!==null&&r!==void 0?r:null,m=WI((s=l.mode)!==null&&s!==void 0?s:null);ie(u&&d&&m,"argument-error"),this.apiKey=u,this.operation=m,this.code=d,this.continueUrl=(i=l.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(o=l.languageCode)!==null&&o!==void 0?o:null,this.tenantId=(c=l.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){const t=HI(e);try{return new kl(t)}catch{return null}}}/**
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
 */class As{constructor(){this.providerId=As.PROVIDER_ID}static credential(e,t){return bi._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const r=kl.parseLink(t);return ie(r,"argument-error"),bi._fromEmailAndCode(e,r.code,r.tenantId)}}As.PROVIDER_ID="password";As.EMAIL_PASSWORD_SIGN_IN_METHOD="password";As.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class Wm{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Ui extends Wm{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class On extends Ui{constructor(){super("facebook.com")}static credential(e){return Sr._fromParams({providerId:On.PROVIDER_ID,signInMethod:On.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return On.credentialFromTaggedObject(e)}static credentialFromError(e){return On.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return On.credential(e.oauthAccessToken)}catch{return null}}}On.FACEBOOK_SIGN_IN_METHOD="facebook.com";On.PROVIDER_ID="facebook.com";/**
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
 */class Mn extends Ui{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Sr._fromParams({providerId:Mn.PROVIDER_ID,signInMethod:Mn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Mn.credentialFromTaggedObject(e)}static credentialFromError(e){return Mn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return Mn.credential(t,r)}catch{return null}}}Mn.GOOGLE_SIGN_IN_METHOD="google.com";Mn.PROVIDER_ID="google.com";/**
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
 */class Ln extends Ui{constructor(){super("github.com")}static credential(e){return Sr._fromParams({providerId:Ln.PROVIDER_ID,signInMethod:Ln.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ln.credentialFromTaggedObject(e)}static credentialFromError(e){return Ln.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ln.credential(e.oauthAccessToken)}catch{return null}}}Ln.GITHUB_SIGN_IN_METHOD="github.com";Ln.PROVIDER_ID="github.com";/**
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
 */class jn extends Ui{constructor(){super("twitter.com")}static credential(e,t){return Sr._fromParams({providerId:jn.PROVIDER_ID,signInMethod:jn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return jn.credentialFromTaggedObject(e)}static credentialFromError(e){return jn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return jn.credential(t,r)}catch{return null}}}jn.TWITTER_SIGN_IN_METHOD="twitter.com";jn.PROVIDER_ID="twitter.com";/**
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
 */async function QI(n,e){return Fi(n,"POST","/v1/accounts:signUp",Zn(n,e))}/**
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
 */class Rr{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,s=!1){const i=await dn._fromIdTokenResponse(e,r,s),o=ud(r);return new Rr({user:i,providerId:o,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const s=ud(r);return new Rr({user:e,providerId:s,_tokenResponse:r,operationType:t})}}function ud(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */class Yo extends on{constructor(e,t,r,s){var i;super(t.code,t.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Yo.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,s){return new Yo(e,t,r,s)}}function Hm(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Yo._fromErrorAndOperation(n,i,e,r):i})}async function JI(n,e,t=!1){const r=await Ti(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Rr._forOperation(n,"link",r)}/**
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
 */async function YI(n,e,t=!1){const{auth:r}=n;if(Yt(r.app))return Promise.reject(pn(r));const s="reauthenticate";try{const i=await Ti(n,Hm(r,s,e,n),t);ie(i.idToken,r,"internal-error");const o=Pl(i.idToken);ie(o,r,"internal-error");const{sub:c}=o;return ie(n.uid===c,r,"user-mismatch"),Rr._forOperation(n,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&Wt(r,"user-mismatch"),i}}/**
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
 */async function Qm(n,e,t=!1){if(Yt(n.app))return Promise.reject(pn(n));const r="signIn",s=await Hm(n,r,e),i=await Rr._fromIdTokenResponse(n,r,s);return t||await n._updateCurrentUser(i.user),i}async function XI(n,e){return Qm(jr(n),e)}/**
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
 */async function Jm(n){const e=jr(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function ZI(n,e,t){if(Yt(n.app))return Promise.reject(pn(n));const r=jr(n),o=await qc(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",QI).catch(l=>{throw l.code==="auth/password-does-not-meet-requirements"&&Jm(n),l}),c=await Rr._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(c.user),c}function hd(n,e,t){return Yt(n.app)?Promise.reject(pn(n)):XI(Ae(n),As.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&Jm(n),r})}function eE(n,e,t,r){return Ae(n).onIdTokenChanged(e,t,r)}function tE(n,e,t){return Ae(n).beforeAuthStateChanged(e,t)}function nE(n,e,t,r){return Ae(n).onAuthStateChanged(e,t,r)}function si(n){return Ae(n).signOut()}const Xo="__sak";/**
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
 */class Ym{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Xo,"1"),this.storage.removeItem(Xo),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const rE=1e3,sE=10;class Xm extends Ym{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=qm(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),s=this.localCache[t];r!==s&&e(t,s,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,l)=>{this.notifyListeners(o,l)});return}const r=e.key;t?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!t&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);bI()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,sE):s()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},rE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}Xm.type="LOCAL";const iE=Xm;/**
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
 */class Zm extends Ym{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}Zm.type="SESSION";const ep=Zm;/**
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
 */function oE(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class Ea{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;const r=new Ea(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:s,data:i}=t.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const c=Array.from(o).map(async u=>u(t.origin,i)),l=await oE(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Ea.receivers=[];/**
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
 */function Dl(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class aE{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((c,l)=>{const u=Dl("",20);s.port1.start();const d=setTimeout(()=>{l(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(m){const g=m;if(g.data.eventId===u)switch(g.data.status){case"ack":clearTimeout(d),i=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(g.data.response);break;default:clearTimeout(d),clearTimeout(i),l(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:u,data:t},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function rn(){return window}function cE(n){rn().location.href=n}/**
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
 */function tp(){return typeof rn().WorkerGlobalScope<"u"&&typeof rn().importScripts=="function"}async function lE(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function uE(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function hE(){return tp()?self:null}/**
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
 */const np="firebaseLocalStorageDb",dE=1,Zo="firebaseLocalStorage",rp="fbase_key";class Bi{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function Ta(n,e){return n.transaction([Zo],e?"readwrite":"readonly").objectStore(Zo)}function fE(){const n=indexedDB.deleteDatabase(np);return new Bi(n).toPromise()}function zc(){const n=indexedDB.open(np,dE);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const r=n.result;try{r.createObjectStore(Zo,{keyPath:rp})}catch(s){t(s)}}),n.addEventListener("success",async()=>{const r=n.result;r.objectStoreNames.contains(Zo)?e(r):(r.close(),await fE(),e(await zc()))})})}async function dd(n,e,t){const r=Ta(n,!0).put({[rp]:e,value:t});return new Bi(r).toPromise()}async function mE(n,e){const t=Ta(n,!1).get(e),r=await new Bi(t).toPromise();return r===void 0?null:r.value}function fd(n,e){const t=Ta(n,!0).delete(e);return new Bi(t).toPromise()}const pE=800,gE=3;class sp{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await zc(),this.db)}async _withRetries(e){let t=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(t++>gE)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return tp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ea._getInstance(hE()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await lE(),!this.activeServiceWorker)return;this.sender=new aE(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||uE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await zc();return await dd(e,Xo,"1"),await fd(e,Xo),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>dd(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(r=>mE(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>fd(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=Ta(s,!1).getAll();return new Bi(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),t.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),t.push(s));return t}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),pE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}sp.type="LOCAL";const _E=sp;new ji(3e4,6e4);/**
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
 */function yE(n,e){return e?fn(e):(ie(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class Vl extends Nl{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return os(e,this._buildIdpRequest())}_linkToIdToken(e,t){return os(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return os(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function vE(n){return Qm(n.auth,new Vl(n),n.bypassAuthState)}function wE(n){const{auth:e,user:t}=n;return ie(t,e,"internal-error"),YI(t,new Vl(n),n.bypassAuthState)}async function IE(n){const{auth:e,user:t}=n;return ie(t,e,"internal-error"),JI(t,new Vl(n),n.bypassAuthState)}/**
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
 */class ip{constructor(e,t,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:r,postBody:s,tenantId:i,error:o,type:c}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:t,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(u){this.reject(u)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return vE;case"linkViaPopup":case"linkViaRedirect":return IE;case"reauthViaPopup":case"reauthViaRedirect":return wE;default:Wt(this.auth,"internal-error")}}resolve(e){_n(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){_n(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const EE=new ji(2e3,1e4);class rs extends ip{constructor(e,t,r,s,i){super(e,t,s,i),this.provider=r,this.authWindow=null,this.pollId=null,rs.currentPopupAction&&rs.currentPopupAction.cancel(),rs.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ie(e,this.auth,"internal-error"),e}async onExecution(){_n(this.filter.length===1,"Popup operations only handle one event");const e=Dl();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(nn(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(nn(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,rs.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(nn(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,EE.get())};e()}}rs.currentPopupAction=null;/**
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
 */const TE="pendingRedirect",No=new Map;class bE extends ip{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=No.get(this.auth._key());if(!e){try{const r=await xE(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}No.set(this.auth._key(),e)}return this.bypassAuthState||No.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function xE(n,e){const t=RE(e),r=SE(n);if(!await r._isAvailable())return!1;const s=await r._get(t)==="true";return await r._remove(t),s}function AE(n,e){No.set(n._key(),e)}function SE(n){return fn(n._redirectPersistence)}function RE(n){return Co(TE,n.config.apiKey,n.name)}async function PE(n,e,t=!1){if(Yt(n.app))return Promise.reject(pn(n));const r=jr(n),s=yE(r,e),o=await new bE(r,s,t).execute();return o&&!t&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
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
 */const CE=600*1e3;class NE{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!kE(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!op(e)){const s=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(nn(this.auth,s))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=CE&&this.cachedEventUids.clear(),this.cachedEventUids.has(md(e))}saveEventToCache(e){this.cachedEventUids.add(md(e)),this.lastProcessedEventTime=Date.now()}}function md(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function op({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function kE(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return op(n);default:return!1}}/**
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
 */async function DE(n,e={}){return er(n,"GET","/v1/projects",e)}/**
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
 */const VE=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,OE=/^https?/;async function ME(n){if(n.config.emulator)return;const{authorizedDomains:e}=await DE(n);for(const t of e)try{if(LE(t))return}catch{}Wt(n,"unauthorized-domain")}function LE(n){const e=Bc(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const o=new URL(n);return o.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===r}if(!OE.test(t))return!1;if(VE.test(n))return r===n;const s=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const jE=new ji(3e4,6e4);function pd(){const n=rn().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function FE(n){return new Promise((e,t)=>{var r,s,i;function o(){pd(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{pd(),t(nn(n,"network-request-failed"))},timeout:jE.get()})}if(!((s=(r=rn().gapi)===null||r===void 0?void 0:r.iframes)===null||s===void 0)&&s.Iframe)e(gapi.iframes.getContext());else if(!((i=rn().gapi)===null||i===void 0)&&i.load)o();else{const c=DI("iframefcb");return rn()[c]=()=>{gapi.load?o():t(nn(n,"network-request-failed"))},Gm(`${kI()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw ko=null,e})}let ko=null;function UE(n){return ko=ko||FE(n),ko}/**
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
 */const BE=new ji(5e3,15e3),$E="__/auth/iframe",qE="emulator/auth/iframe",zE={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},GE=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function KE(n){const e=n.config;ie(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?Rl(e,qE):`https://${n.config.authDomain}/${$E}`,r={apiKey:e.apiKey,appName:n.name,v:Lr},s=GE.get(n.config.apiHost);s&&(r.eid=s);const i=n._getFrameworks();return i.length&&(r.fw=i.join(",")),`${t}?${Li(r).slice(1)}`}async function WE(n){const e=await UE(n),t=rn().gapi;return ie(t,n,"internal-error"),e.open({where:document.body,url:KE(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:zE,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=nn(n,"network-request-failed"),c=rn().setTimeout(()=>{i(o)},BE.get());function l(){rn().clearTimeout(c),s(r)}r.ping(l).then(l,()=>{i(o)})}))}/**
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
 */const HE={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},QE=500,JE=600,YE="_blank",XE="http://localhost";class gd{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function ZE(n,e,t,r=QE,s=JE){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let c="";const l=Object.assign(Object.assign({},HE),{width:r.toString(),height:s.toString(),top:i,left:o}),u=nt().toLowerCase();t&&(c=jm(u)?YE:t),Mm(u)&&(e=e||XE,l.scrollbars="yes");const d=Object.entries(l).reduce((g,[_,v])=>`${g}${_}=${v},`,"");if(TI(u)&&c!=="_self")return eT(e||"",c),new gd(null);const m=window.open(e||"",c,d);ie(m,n,"popup-blocked");try{m.focus()}catch{}return new gd(m)}function eT(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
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
 */const tT="__/auth/handler",nT="emulator/auth/handler",rT=encodeURIComponent("fac");async function _d(n,e,t,r,s,i){ie(n.config.authDomain,n,"auth-domain-config-required"),ie(n.config.apiKey,n,"invalid-api-key");const o={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:Lr,eventId:s};if(e instanceof Wm){e.setDefaultLanguage(n.languageCode),o.providerId=e.providerId||"",Kv(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[d,m]of Object.entries({}))o[d]=m}if(e instanceof Ui){const d=e.getScopes().filter(m=>m!=="");d.length>0&&(o.scopes=d.join(","))}n.tenantId&&(o.tid=n.tenantId);const c=o;for(const d of Object.keys(c))c[d]===void 0&&delete c[d];const l=await n._getAppCheckToken(),u=l?`#${rT}=${encodeURIComponent(l)}`:"";return`${sT(n)}?${Li(c).slice(1)}${u}`}function sT({config:n}){return n.emulator?Rl(n,nT):`https://${n.authDomain}/${tT}`}/**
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
 */const fc="webStorageSupport";class iT{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=ep,this._completeRedirectFn=PE,this._overrideRedirectResult=AE}async _openPopup(e,t,r,s){var i;_n((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=await _d(e,t,r,Bc(),s);return ZE(e,o,Dl())}async _openRedirect(e,t,r,s){await this._originValidation(e);const i=await _d(e,t,r,Bc(),s);return cE(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(_n(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await WE(e),r=new NE(e);return t.register("authEvent",s=>(ie(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(fc,{type:fc},s=>{var i;const o=(i=s==null?void 0:s[0])===null||i===void 0?void 0:i[fc];o!==void 0&&t(!!o),Wt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=ME(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return qm()||Lm()||Cl()}}const oT=iT;var yd="@firebase/auth",vd="1.7.9";/**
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
 */class aT{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ie(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function cT(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function lT(n){Ar(new Qn("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=r.options;ie(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const l={apiKey:o,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:zm(n)},u=new PI(r,s,i,l);return jI(u,t),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),Ar(new Qn("auth-internal",e=>{const t=jr(e.getProvider("auth").getImmediate());return(r=>new aT(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),tn(yd,vd,cT(n)),tn(yd,vd,"esm2017")}/**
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
 */const uT=300,hT=vm("authIdTokenMaxAge")||uT;let wd=null;const dT=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>hT)return;const s=t==null?void 0:t.token;wd!==s&&(wd=s,await fetch(n,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function ap(n=bm()){const e=wa(n,"auth");if(e.isInitialized())return e.getImmediate();const t=LI(n,{popupRedirectResolver:oT,persistence:[_E,iE,ep]}),r=vm("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=dT(i.toString());tE(t,o,()=>o(t.currentUser)),eE(t,c=>o(c))}}const s=_m("auth");return s&&FI(t,`http://${s}`),t}function fT(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}CI({loadJS(n){return new Promise((e,t)=>{const r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=s=>{const i=nn("internal-error");i.customData=s,t(i)},r.type="text/javascript",r.charset="UTF-8",fT().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});lT("Browser");var Id=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Ir,cp;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(S,w){function E(){}E.prototype=w.prototype,S.D=w.prototype,S.prototype=new E,S.prototype.constructor=S,S.C=function(R,P,C){for(var x=Array(arguments.length-2),Te=2;Te<arguments.length;Te++)x[Te-2]=arguments[Te];return w.prototype[P].apply(R,x)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(S,w,E){E||(E=0);var R=Array(16);if(typeof w=="string")for(var P=0;16>P;++P)R[P]=w.charCodeAt(E++)|w.charCodeAt(E++)<<8|w.charCodeAt(E++)<<16|w.charCodeAt(E++)<<24;else for(P=0;16>P;++P)R[P]=w[E++]|w[E++]<<8|w[E++]<<16|w[E++]<<24;w=S.g[0],E=S.g[1],P=S.g[2];var C=S.g[3],x=w+(C^E&(P^C))+R[0]+3614090360&4294967295;w=E+(x<<7&4294967295|x>>>25),x=C+(P^w&(E^P))+R[1]+3905402710&4294967295,C=w+(x<<12&4294967295|x>>>20),x=P+(E^C&(w^E))+R[2]+606105819&4294967295,P=C+(x<<17&4294967295|x>>>15),x=E+(w^P&(C^w))+R[3]+3250441966&4294967295,E=P+(x<<22&4294967295|x>>>10),x=w+(C^E&(P^C))+R[4]+4118548399&4294967295,w=E+(x<<7&4294967295|x>>>25),x=C+(P^w&(E^P))+R[5]+1200080426&4294967295,C=w+(x<<12&4294967295|x>>>20),x=P+(E^C&(w^E))+R[6]+2821735955&4294967295,P=C+(x<<17&4294967295|x>>>15),x=E+(w^P&(C^w))+R[7]+4249261313&4294967295,E=P+(x<<22&4294967295|x>>>10),x=w+(C^E&(P^C))+R[8]+1770035416&4294967295,w=E+(x<<7&4294967295|x>>>25),x=C+(P^w&(E^P))+R[9]+2336552879&4294967295,C=w+(x<<12&4294967295|x>>>20),x=P+(E^C&(w^E))+R[10]+4294925233&4294967295,P=C+(x<<17&4294967295|x>>>15),x=E+(w^P&(C^w))+R[11]+2304563134&4294967295,E=P+(x<<22&4294967295|x>>>10),x=w+(C^E&(P^C))+R[12]+1804603682&4294967295,w=E+(x<<7&4294967295|x>>>25),x=C+(P^w&(E^P))+R[13]+4254626195&4294967295,C=w+(x<<12&4294967295|x>>>20),x=P+(E^C&(w^E))+R[14]+2792965006&4294967295,P=C+(x<<17&4294967295|x>>>15),x=E+(w^P&(C^w))+R[15]+1236535329&4294967295,E=P+(x<<22&4294967295|x>>>10),x=w+(P^C&(E^P))+R[1]+4129170786&4294967295,w=E+(x<<5&4294967295|x>>>27),x=C+(E^P&(w^E))+R[6]+3225465664&4294967295,C=w+(x<<9&4294967295|x>>>23),x=P+(w^E&(C^w))+R[11]+643717713&4294967295,P=C+(x<<14&4294967295|x>>>18),x=E+(C^w&(P^C))+R[0]+3921069994&4294967295,E=P+(x<<20&4294967295|x>>>12),x=w+(P^C&(E^P))+R[5]+3593408605&4294967295,w=E+(x<<5&4294967295|x>>>27),x=C+(E^P&(w^E))+R[10]+38016083&4294967295,C=w+(x<<9&4294967295|x>>>23),x=P+(w^E&(C^w))+R[15]+3634488961&4294967295,P=C+(x<<14&4294967295|x>>>18),x=E+(C^w&(P^C))+R[4]+3889429448&4294967295,E=P+(x<<20&4294967295|x>>>12),x=w+(P^C&(E^P))+R[9]+568446438&4294967295,w=E+(x<<5&4294967295|x>>>27),x=C+(E^P&(w^E))+R[14]+3275163606&4294967295,C=w+(x<<9&4294967295|x>>>23),x=P+(w^E&(C^w))+R[3]+4107603335&4294967295,P=C+(x<<14&4294967295|x>>>18),x=E+(C^w&(P^C))+R[8]+1163531501&4294967295,E=P+(x<<20&4294967295|x>>>12),x=w+(P^C&(E^P))+R[13]+2850285829&4294967295,w=E+(x<<5&4294967295|x>>>27),x=C+(E^P&(w^E))+R[2]+4243563512&4294967295,C=w+(x<<9&4294967295|x>>>23),x=P+(w^E&(C^w))+R[7]+1735328473&4294967295,P=C+(x<<14&4294967295|x>>>18),x=E+(C^w&(P^C))+R[12]+2368359562&4294967295,E=P+(x<<20&4294967295|x>>>12),x=w+(E^P^C)+R[5]+4294588738&4294967295,w=E+(x<<4&4294967295|x>>>28),x=C+(w^E^P)+R[8]+2272392833&4294967295,C=w+(x<<11&4294967295|x>>>21),x=P+(C^w^E)+R[11]+1839030562&4294967295,P=C+(x<<16&4294967295|x>>>16),x=E+(P^C^w)+R[14]+4259657740&4294967295,E=P+(x<<23&4294967295|x>>>9),x=w+(E^P^C)+R[1]+2763975236&4294967295,w=E+(x<<4&4294967295|x>>>28),x=C+(w^E^P)+R[4]+1272893353&4294967295,C=w+(x<<11&4294967295|x>>>21),x=P+(C^w^E)+R[7]+4139469664&4294967295,P=C+(x<<16&4294967295|x>>>16),x=E+(P^C^w)+R[10]+3200236656&4294967295,E=P+(x<<23&4294967295|x>>>9),x=w+(E^P^C)+R[13]+681279174&4294967295,w=E+(x<<4&4294967295|x>>>28),x=C+(w^E^P)+R[0]+3936430074&4294967295,C=w+(x<<11&4294967295|x>>>21),x=P+(C^w^E)+R[3]+3572445317&4294967295,P=C+(x<<16&4294967295|x>>>16),x=E+(P^C^w)+R[6]+76029189&4294967295,E=P+(x<<23&4294967295|x>>>9),x=w+(E^P^C)+R[9]+3654602809&4294967295,w=E+(x<<4&4294967295|x>>>28),x=C+(w^E^P)+R[12]+3873151461&4294967295,C=w+(x<<11&4294967295|x>>>21),x=P+(C^w^E)+R[15]+530742520&4294967295,P=C+(x<<16&4294967295|x>>>16),x=E+(P^C^w)+R[2]+3299628645&4294967295,E=P+(x<<23&4294967295|x>>>9),x=w+(P^(E|~C))+R[0]+4096336452&4294967295,w=E+(x<<6&4294967295|x>>>26),x=C+(E^(w|~P))+R[7]+1126891415&4294967295,C=w+(x<<10&4294967295|x>>>22),x=P+(w^(C|~E))+R[14]+2878612391&4294967295,P=C+(x<<15&4294967295|x>>>17),x=E+(C^(P|~w))+R[5]+4237533241&4294967295,E=P+(x<<21&4294967295|x>>>11),x=w+(P^(E|~C))+R[12]+1700485571&4294967295,w=E+(x<<6&4294967295|x>>>26),x=C+(E^(w|~P))+R[3]+2399980690&4294967295,C=w+(x<<10&4294967295|x>>>22),x=P+(w^(C|~E))+R[10]+4293915773&4294967295,P=C+(x<<15&4294967295|x>>>17),x=E+(C^(P|~w))+R[1]+2240044497&4294967295,E=P+(x<<21&4294967295|x>>>11),x=w+(P^(E|~C))+R[8]+1873313359&4294967295,w=E+(x<<6&4294967295|x>>>26),x=C+(E^(w|~P))+R[15]+4264355552&4294967295,C=w+(x<<10&4294967295|x>>>22),x=P+(w^(C|~E))+R[6]+2734768916&4294967295,P=C+(x<<15&4294967295|x>>>17),x=E+(C^(P|~w))+R[13]+1309151649&4294967295,E=P+(x<<21&4294967295|x>>>11),x=w+(P^(E|~C))+R[4]+4149444226&4294967295,w=E+(x<<6&4294967295|x>>>26),x=C+(E^(w|~P))+R[11]+3174756917&4294967295,C=w+(x<<10&4294967295|x>>>22),x=P+(w^(C|~E))+R[2]+718787259&4294967295,P=C+(x<<15&4294967295|x>>>17),x=E+(C^(P|~w))+R[9]+3951481745&4294967295,S.g[0]=S.g[0]+w&4294967295,S.g[1]=S.g[1]+(P+(x<<21&4294967295|x>>>11))&4294967295,S.g[2]=S.g[2]+P&4294967295,S.g[3]=S.g[3]+C&4294967295}r.prototype.u=function(S,w){w===void 0&&(w=S.length);for(var E=w-this.blockSize,R=this.B,P=this.h,C=0;C<w;){if(P==0)for(;C<=E;)s(this,S,C),C+=this.blockSize;if(typeof S=="string"){for(;C<w;)if(R[P++]=S.charCodeAt(C++),P==this.blockSize){s(this,R),P=0;break}}else for(;C<w;)if(R[P++]=S[C++],P==this.blockSize){s(this,R),P=0;break}}this.h=P,this.o+=w},r.prototype.v=function(){var S=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);S[0]=128;for(var w=1;w<S.length-8;++w)S[w]=0;var E=8*this.o;for(w=S.length-8;w<S.length;++w)S[w]=E&255,E/=256;for(this.u(S),S=Array(16),w=E=0;4>w;++w)for(var R=0;32>R;R+=8)S[E++]=this.g[w]>>>R&255;return S};function i(S,w){var E=c;return Object.prototype.hasOwnProperty.call(E,S)?E[S]:E[S]=w(S)}function o(S,w){this.h=w;for(var E=[],R=!0,P=S.length-1;0<=P;P--){var C=S[P]|0;R&&C==w||(E[P]=C,R=!1)}this.g=E}var c={};function l(S){return-128<=S&&128>S?i(S,function(w){return new o([w|0],0>w?-1:0)}):new o([S|0],0>S?-1:0)}function u(S){if(isNaN(S)||!isFinite(S))return m;if(0>S)return b(u(-S));for(var w=[],E=1,R=0;S>=E;R++)w[R]=S/E|0,E*=4294967296;return new o(w,0)}function d(S,w){if(S.length==0)throw Error("number format error: empty string");if(w=w||10,2>w||36<w)throw Error("radix out of range: "+w);if(S.charAt(0)=="-")return b(d(S.substring(1),w));if(0<=S.indexOf("-"))throw Error('number format error: interior "-" character');for(var E=u(Math.pow(w,8)),R=m,P=0;P<S.length;P+=8){var C=Math.min(8,S.length-P),x=parseInt(S.substring(P,P+C),w);8>C?(C=u(Math.pow(w,C)),R=R.j(C).add(u(x))):(R=R.j(E),R=R.add(u(x)))}return R}var m=l(0),g=l(1),_=l(16777216);n=o.prototype,n.m=function(){if(A(this))return-b(this).m();for(var S=0,w=1,E=0;E<this.g.length;E++){var R=this.i(E);S+=(0<=R?R:4294967296+R)*w,w*=4294967296}return S},n.toString=function(S){if(S=S||10,2>S||36<S)throw Error("radix out of range: "+S);if(v(this))return"0";if(A(this))return"-"+b(this).toString(S);for(var w=u(Math.pow(S,6)),E=this,R="";;){var P=M(E,w).g;E=N(E,P.j(w));var C=((0<E.g.length?E.g[0]:E.h)>>>0).toString(S);if(E=P,v(E))return C+R;for(;6>C.length;)C="0"+C;R=C+R}},n.i=function(S){return 0>S?0:S<this.g.length?this.g[S]:this.h};function v(S){if(S.h!=0)return!1;for(var w=0;w<S.g.length;w++)if(S.g[w]!=0)return!1;return!0}function A(S){return S.h==-1}n.l=function(S){return S=N(this,S),A(S)?-1:v(S)?0:1};function b(S){for(var w=S.g.length,E=[],R=0;R<w;R++)E[R]=~S.g[R];return new o(E,~S.h).add(g)}n.abs=function(){return A(this)?b(this):this},n.add=function(S){for(var w=Math.max(this.g.length,S.g.length),E=[],R=0,P=0;P<=w;P++){var C=R+(this.i(P)&65535)+(S.i(P)&65535),x=(C>>>16)+(this.i(P)>>>16)+(S.i(P)>>>16);R=x>>>16,C&=65535,x&=65535,E[P]=x<<16|C}return new o(E,E[E.length-1]&-2147483648?-1:0)};function N(S,w){return S.add(b(w))}n.j=function(S){if(v(this)||v(S))return m;if(A(this))return A(S)?b(this).j(b(S)):b(b(this).j(S));if(A(S))return b(this.j(b(S)));if(0>this.l(_)&&0>S.l(_))return u(this.m()*S.m());for(var w=this.g.length+S.g.length,E=[],R=0;R<2*w;R++)E[R]=0;for(R=0;R<this.g.length;R++)for(var P=0;P<S.g.length;P++){var C=this.i(R)>>>16,x=this.i(R)&65535,Te=S.i(P)>>>16,Xe=S.i(P)&65535;E[2*R+2*P]+=x*Xe,U(E,2*R+2*P),E[2*R+2*P+1]+=C*Xe,U(E,2*R+2*P+1),E[2*R+2*P+1]+=x*Te,U(E,2*R+2*P+1),E[2*R+2*P+2]+=C*Te,U(E,2*R+2*P+2)}for(R=0;R<w;R++)E[R]=E[2*R+1]<<16|E[2*R];for(R=w;R<2*w;R++)E[R]=0;return new o(E,0)};function U(S,w){for(;(S[w]&65535)!=S[w];)S[w+1]+=S[w]>>>16,S[w]&=65535,w++}function F(S,w){this.g=S,this.h=w}function M(S,w){if(v(w))throw Error("division by zero");if(v(S))return new F(m,m);if(A(S))return w=M(b(S),w),new F(b(w.g),b(w.h));if(A(w))return w=M(S,b(w)),new F(b(w.g),w.h);if(30<S.g.length){if(A(S)||A(w))throw Error("slowDivide_ only works with positive integers.");for(var E=g,R=w;0>=R.l(S);)E=O(E),R=O(R);var P=z(E,1),C=z(R,1);for(R=z(R,2),E=z(E,2);!v(R);){var x=C.add(R);0>=x.l(S)&&(P=P.add(E),C=x),R=z(R,1),E=z(E,1)}return w=N(S,P.j(w)),new F(P,w)}for(P=m;0<=S.l(w);){for(E=Math.max(1,Math.floor(S.m()/w.m())),R=Math.ceil(Math.log(E)/Math.LN2),R=48>=R?1:Math.pow(2,R-48),C=u(E),x=C.j(w);A(x)||0<x.l(S);)E-=R,C=u(E),x=C.j(w);v(C)&&(C=g),P=P.add(C),S=N(S,x)}return new F(P,S)}n.A=function(S){return M(this,S).h},n.and=function(S){for(var w=Math.max(this.g.length,S.g.length),E=[],R=0;R<w;R++)E[R]=this.i(R)&S.i(R);return new o(E,this.h&S.h)},n.or=function(S){for(var w=Math.max(this.g.length,S.g.length),E=[],R=0;R<w;R++)E[R]=this.i(R)|S.i(R);return new o(E,this.h|S.h)},n.xor=function(S){for(var w=Math.max(this.g.length,S.g.length),E=[],R=0;R<w;R++)E[R]=this.i(R)^S.i(R);return new o(E,this.h^S.h)};function O(S){for(var w=S.g.length+1,E=[],R=0;R<w;R++)E[R]=S.i(R)<<1|S.i(R-1)>>>31;return new o(E,S.h)}function z(S,w){var E=w>>5;w%=32;for(var R=S.g.length-E,P=[],C=0;C<R;C++)P[C]=0<w?S.i(C+E)>>>w|S.i(C+E+1)<<32-w:S.i(C+E);return new o(P,S.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,cp=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=u,o.fromString=d,Ir=o}).apply(typeof Id<"u"?Id:typeof self<"u"?self:typeof window<"u"?window:{});var vo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var lp,ii,up,Do,Gc,hp,dp,fp;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,h,p){return a==Array.prototype||a==Object.prototype||(a[h]=p.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof vo=="object"&&vo];for(var h=0;h<a.length;++h){var p=a[h];if(p&&p.Math==Math)return p}throw Error("Cannot find global object")}var r=t(this);function s(a,h){if(h)e:{var p=r;a=a.split(".");for(var y=0;y<a.length-1;y++){var k=a[y];if(!(k in p))break e;p=p[k]}a=a[a.length-1],y=p[a],h=h(y),h!=y&&h!=null&&e(p,a,{configurable:!0,writable:!0,value:h})}}function i(a,h){a instanceof String&&(a+="");var p=0,y=!1,k={next:function(){if(!y&&p<a.length){var L=p++;return{value:h(L,a[L]),done:!1}}return y=!0,{done:!0,value:void 0}}};return k[Symbol.iterator]=function(){return k},k}s("Array.prototype.values",function(a){return a||function(){return i(this,function(h,p){return p})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},c=this||self;function l(a){var h=typeof a;return h=h!="object"?h:a?Array.isArray(a)?"array":h:"null",h=="array"||h=="object"&&typeof a.length=="number"}function u(a){var h=typeof a;return h=="object"&&a!=null||h=="function"}function d(a,h,p){return a.call.apply(a.bind,arguments)}function m(a,h,p){if(!a)throw Error();if(2<arguments.length){var y=Array.prototype.slice.call(arguments,2);return function(){var k=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(k,y),a.apply(h,k)}}return function(){return a.apply(h,arguments)}}function g(a,h,p){return g=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?d:m,g.apply(null,arguments)}function _(a,h){var p=Array.prototype.slice.call(arguments,1);return function(){var y=p.slice();return y.push.apply(y,arguments),a.apply(this,y)}}function v(a,h){function p(){}p.prototype=h.prototype,a.aa=h.prototype,a.prototype=new p,a.prototype.constructor=a,a.Qb=function(y,k,L){for(var G=Array(arguments.length-2),xe=2;xe<arguments.length;xe++)G[xe-2]=arguments[xe];return h.prototype[k].apply(y,G)}}function A(a){const h=a.length;if(0<h){const p=Array(h);for(let y=0;y<h;y++)p[y]=a[y];return p}return[]}function b(a,h){for(let p=1;p<arguments.length;p++){const y=arguments[p];if(l(y)){const k=a.length||0,L=y.length||0;a.length=k+L;for(let G=0;G<L;G++)a[k+G]=y[G]}else a.push(y)}}class N{constructor(h,p){this.i=h,this.j=p,this.h=0,this.g=null}get(){let h;return 0<this.h?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function U(a){return/^[\s\xa0]*$/.test(a)}function F(){var a=c.navigator;return a&&(a=a.userAgent)?a:""}function M(a){return M[" "](a),a}M[" "]=function(){};var O=F().indexOf("Gecko")!=-1&&!(F().toLowerCase().indexOf("webkit")!=-1&&F().indexOf("Edge")==-1)&&!(F().indexOf("Trident")!=-1||F().indexOf("MSIE")!=-1)&&F().indexOf("Edge")==-1;function z(a,h,p){for(const y in a)h.call(p,a[y],y,a)}function S(a,h){for(const p in a)h.call(void 0,a[p],p,a)}function w(a){const h={};for(const p in a)h[p]=a[p];return h}const E="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function R(a,h){let p,y;for(let k=1;k<arguments.length;k++){y=arguments[k];for(p in y)a[p]=y[p];for(let L=0;L<E.length;L++)p=E[L],Object.prototype.hasOwnProperty.call(y,p)&&(a[p]=y[p])}}function P(a){var h=1;a=a.split(":");const p=[];for(;0<h&&a.length;)p.push(a.shift()),h--;return a.length&&p.push(a.join(":")),p}function C(a){c.setTimeout(()=>{throw a},0)}function x(){var a=oe;let h=null;return a.g&&(h=a.g,a.g=a.g.next,a.g||(a.h=null),h.next=null),h}class Te{constructor(){this.h=this.g=null}add(h,p){const y=Xe.get();y.set(h,p),this.h?this.h.next=y:this.g=y,this.h=y}}var Xe=new N(()=>new Qe,a=>a.reset());class Qe{constructor(){this.next=this.g=this.h=null}set(h,p){this.h=h,this.g=p,this.next=null}reset(){this.next=this.g=this.h=null}}let ee,se=!1,oe=new Te,Ve=()=>{const a=c.Promise.resolve(void 0);ee=()=>{a.then(Ct)}};var Ct=()=>{for(var a;a=x();){try{a.h.call(a.g)}catch(p){C(p)}var h=Xe;h.j(a),100>h.h&&(h.h++,a.next=h.g,h.g=a)}se=!1};function Ze(){this.s=this.s,this.C=this.C}Ze.prototype.s=!1,Ze.prototype.ma=function(){this.s||(this.s=!0,this.N())},Ze.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function K(a,h){this.type=a,this.g=this.target=h,this.defaultPrevented=!1}K.prototype.h=function(){this.defaultPrevented=!0};var X=(function(){if(!c.addEventListener||!Object.defineProperty)return!1;var a=!1,h=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const p=()=>{};c.addEventListener("test",p,h),c.removeEventListener("test",p,h)}catch{}return a})();function re(a,h){if(K.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var p=this.type=a.type,y=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=h,h=a.relatedTarget){if(O){e:{try{M(h.nodeName);var k=!0;break e}catch{}k=!1}k||(h=null)}}else p=="mouseover"?h=a.fromElement:p=="mouseout"&&(h=a.toElement);this.relatedTarget=h,y?(this.clientX=y.clientX!==void 0?y.clientX:y.pageX,this.clientY=y.clientY!==void 0?y.clientY:y.pageY,this.screenX=y.screenX||0,this.screenY=y.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:Ce[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&re.aa.h.call(this)}}v(re,K);var Ce={2:"touch",3:"pen",4:"mouse"};re.prototype.h=function(){re.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var me="closure_listenable_"+(1e6*Math.random()|0),Je=0;function ut(a,h,p,y,k){this.listener=a,this.proxy=null,this.src=h,this.type=p,this.capture=!!y,this.ha=k,this.key=++Je,this.da=this.fa=!1}function yt(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function jt(a){this.src=a,this.g={},this.h=0}jt.prototype.add=function(a,h,p,y,k){var L=a.toString();a=this.g[L],a||(a=this.g[L]=[],this.h++);var G=et(a,h,y,k);return-1<G?(h=a[G],p||(h.fa=!1)):(h=new ut(h,this.src,L,!!y,k),h.fa=p,a.push(h)),h};function or(a,h){var p=h.type;if(p in a.g){var y=a.g[p],k=Array.prototype.indexOf.call(y,h,void 0),L;(L=0<=k)&&Array.prototype.splice.call(y,k,1),L&&(yt(h),a.g[p].length==0&&(delete a.g[p],a.h--))}}function et(a,h,p,y){for(var k=0;k<a.length;++k){var L=a[k];if(!L.da&&L.listener==h&&L.capture==!!p&&L.ha==y)return k}return-1}var Ne="closure_lm_"+(1e6*Math.random()|0),an={};function bn(a,h,p,y,k){if(Array.isArray(h)){for(var L=0;L<h.length;L++)bn(a,h[L],p,y,k);return null}return p=Sn(p),a&&a[me]?a.K(h,p,u(y)?!!y.capture:!1,k):ar(a,h,p,!1,y,k)}function ar(a,h,p,y,k,L){if(!h)throw Error("Invalid event type");var G=u(k)?!!k.capture:!!k,xe=An(a);if(xe||(a[Ne]=xe=new jt(a)),p=xe.add(h,p,y,G,L),p.proxy)return p;if(y=Qt(),p.proxy=y,y.src=a,y.listener=p,a.addEventListener)X||(k=G),k===void 0&&(k=!1),a.addEventListener(h.toString(),y,k);else if(a.attachEvent)a.attachEvent(cr(h.toString()),y);else if(a.addListener&&a.removeListener)a.addListener(y);else throw Error("addEventListener and attachEvent are unavailable.");return p}function Qt(){function a(p){return h.call(a.src,a.listener,p)}const h=$r;return a}function xn(a,h,p,y,k){if(Array.isArray(h))for(var L=0;L<h.length;L++)xn(a,h[L],p,y,k);else y=u(y)?!!y.capture:!!y,p=Sn(p),a&&a[me]?(a=a.i,h=String(h).toString(),h in a.g&&(L=a.g[h],p=et(L,p,y,k),-1<p&&(yt(L[p]),Array.prototype.splice.call(L,p,1),L.length==0&&(delete a.g[h],a.h--)))):a&&(a=An(a))&&(h=a.g[h.toString()],a=-1,h&&(a=et(h,p,y,k)),(p=-1<a?h[a]:null)&&$t(p))}function $t(a){if(typeof a!="number"&&a&&!a.da){var h=a.src;if(h&&h[me])or(h.i,a);else{var p=a.type,y=a.proxy;h.removeEventListener?h.removeEventListener(p,y,a.capture):h.detachEvent?h.detachEvent(cr(p),y):h.addListener&&h.removeListener&&h.removeListener(y),(p=An(h))?(or(p,a),p.h==0&&(p.src=null,h[Ne]=null)):yt(a)}}}function cr(a){return a in an?an[a]:an[a]="on"+a}function $r(a,h){if(a.da)a=!0;else{h=new re(h,this);var p=a.listener,y=a.ha||a.src;a.fa&&$t(a),a=p.call(y,h)}return a}function An(a){return a=a[Ne],a instanceof jt?a:null}var cn="__closure_events_fn_"+(1e9*Math.random()>>>0);function Sn(a){return typeof a=="function"?a:(a[cn]||(a[cn]=function(h){return a.handleEvent(h)}),a[cn])}function Be(){Ze.call(this),this.i=new jt(this),this.M=this,this.F=null}v(Be,Ze),Be.prototype[me]=!0,Be.prototype.removeEventListener=function(a,h,p,y){xn(this,a,h,p,y)};function $e(a,h){var p,y=a.F;if(y)for(p=[];y;y=y.F)p.push(y);if(a=a.M,y=h.type||h,typeof h=="string")h=new K(h,a);else if(h instanceof K)h.target=h.target||a;else{var k=h;h=new K(y,a),R(h,k)}if(k=!0,p)for(var L=p.length-1;0<=L;L--){var G=h.g=p[L];k=Jt(G,y,!0,h)&&k}if(G=h.g=a,k=Jt(G,y,!0,h)&&k,k=Jt(G,y,!1,h)&&k,p)for(L=0;L<p.length;L++)G=h.g=p[L],k=Jt(G,y,!1,h)&&k}Be.prototype.N=function(){if(Be.aa.N.call(this),this.i){var a=this.i,h;for(h in a.g){for(var p=a.g[h],y=0;y<p.length;y++)yt(p[y]);delete a.g[h],a.h--}}this.F=null},Be.prototype.K=function(a,h,p,y){return this.i.add(String(a),h,!1,p,y)},Be.prototype.L=function(a,h,p,y){return this.i.add(String(a),h,!0,p,y)};function Jt(a,h,p,y){if(h=a.i.g[String(h)],!h)return!0;h=h.concat();for(var k=!0,L=0;L<h.length;++L){var G=h[L];if(G&&!G.da&&G.capture==p){var xe=G.listener,at=G.ha||G.src;G.fa&&or(a.i,G),k=xe.call(at,y)!==!1&&k}}return k&&!y.defaultPrevented}function Rn(a,h,p){if(typeof a=="function")p&&(a=g(a,p));else if(a&&typeof a.handleEvent=="function")a=g(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(h)?-1:c.setTimeout(a,h||0)}function I(a){a.g=Rn(()=>{a.g=null,a.i&&(a.i=!1,I(a))},a.l);const h=a.h;a.h=null,a.m.apply(null,h)}class D extends Ze{constructor(h,p){super(),this.m=h,this.l=p,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:I(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function W(a){Ze.call(this),this.h=a,this.g={}}v(W,Ze);var Q=[];function ue(a){z(a.g,function(h,p){this.g.hasOwnProperty(p)&&$t(h)},a),a.g={}}W.prototype.N=function(){W.aa.N.call(this),ue(this)},W.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var he=c.JSON.stringify,ye=c.JSON.parse,qe=class{stringify(a){return c.JSON.stringify(a,void 0)}parse(a){return c.JSON.parse(a,void 0)}};function ce(){}ce.prototype.h=null;function Ft(a){return a.h||(a.h=a.i())}function Wu(){}var Ls={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Ka(){K.call(this,"d")}v(Ka,K);function Wa(){K.call(this,"c")}v(Wa,K);var lr={},Hu=null;function no(){return Hu=Hu||new Be}lr.La="serverreachability";function Qu(a){K.call(this,lr.La,a)}v(Qu,K);function js(a){const h=no();$e(h,new Qu(h))}lr.STAT_EVENT="statevent";function Ju(a,h){K.call(this,lr.STAT_EVENT,a),this.stat=h}v(Ju,K);function vt(a){const h=no();$e(h,new Ju(h,a))}lr.Ma="timingevent";function Yu(a,h){K.call(this,lr.Ma,a),this.size=h}v(Yu,K);function Fs(a,h){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){a()},h)}function Us(){this.g=!0}Us.prototype.xa=function(){this.g=!1};function Y_(a,h,p,y,k,L){a.info(function(){if(a.g)if(L)for(var G="",xe=L.split("&"),at=0;at<xe.length;at++){var ve=xe[at].split("=");if(1<ve.length){var ht=ve[0];ve=ve[1];var dt=ht.split("_");G=2<=dt.length&&dt[1]=="type"?G+(ht+"="+ve+"&"):G+(ht+"=redacted&")}}else G=null;else G=L;return"XMLHTTP REQ ("+y+") [attempt "+k+"]: "+h+`
`+p+`
`+G})}function X_(a,h,p,y,k,L,G){a.info(function(){return"XMLHTTP RESP ("+y+") [ attempt "+k+"]: "+h+`
`+p+`
`+L+" "+G})}function qr(a,h,p,y){a.info(function(){return"XMLHTTP TEXT ("+h+"): "+ey(a,p)+(y?" "+y:"")})}function Z_(a,h){a.info(function(){return"TIMEOUT: "+h})}Us.prototype.info=function(){};function ey(a,h){if(!a.g)return h;if(!h)return null;try{var p=JSON.parse(h);if(p){for(a=0;a<p.length;a++)if(Array.isArray(p[a])){var y=p[a];if(!(2>y.length)){var k=y[1];if(Array.isArray(k)&&!(1>k.length)){var L=k[0];if(L!="noop"&&L!="stop"&&L!="close")for(var G=1;G<k.length;G++)k[G]=""}}}}return he(p)}catch{return h}}var ro={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Xu={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Ha;function so(){}v(so,ce),so.prototype.g=function(){return new XMLHttpRequest},so.prototype.i=function(){return{}},Ha=new so;function Pn(a,h,p,y){this.j=a,this.i=h,this.l=p,this.R=y||1,this.U=new W(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Zu}function Zu(){this.i=null,this.g="",this.h=!1}var eh={},Qa={};function Ja(a,h,p){a.L=1,a.v=co(ln(h)),a.m=p,a.P=!0,th(a,null)}function th(a,h){a.F=Date.now(),io(a),a.A=ln(a.v);var p=a.A,y=a.R;Array.isArray(y)||(y=[String(y)]),ph(p.i,"t",y),a.C=0,p=a.j.J,a.h=new Zu,a.g=Dh(a.j,p?h:null,!a.m),0<a.O&&(a.M=new D(g(a.Y,a,a.g),a.O)),h=a.U,p=a.g,y=a.ca;var k="readystatechange";Array.isArray(k)||(k&&(Q[0]=k.toString()),k=Q);for(var L=0;L<k.length;L++){var G=bn(p,k[L],y||h.handleEvent,!1,h.h||h);if(!G)break;h.g[G.key]=G}h=a.H?w(a.H):{},a.m?(a.u||(a.u="POST"),h["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,h)):(a.u="GET",a.g.ea(a.A,a.u,null,h)),js(),Y_(a.i,a.u,a.A,a.l,a.R,a.m)}Pn.prototype.ca=function(a){a=a.target;const h=this.M;h&&un(a)==3?h.j():this.Y(a)},Pn.prototype.Y=function(a){try{if(a==this.g)e:{const dt=un(this.g);var h=this.g.Ba();const Kr=this.g.Z();if(!(3>dt)&&(dt!=3||this.g&&(this.h.h||this.g.oa()||Eh(this.g)))){this.J||dt!=4||h==7||(h==8||0>=Kr?js(3):js(2)),Ya(this);var p=this.g.Z();this.X=p;t:if(nh(this)){var y=Eh(this.g);a="";var k=y.length,L=un(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){ur(this),Bs(this);var G="";break t}this.h.i=new c.TextDecoder}for(h=0;h<k;h++)this.h.h=!0,a+=this.h.i.decode(y[h],{stream:!(L&&h==k-1)});y.length=0,this.h.g+=a,this.C=0,G=this.h.g}else G=this.g.oa();if(this.o=p==200,X_(this.i,this.u,this.A,this.l,this.R,dt,p),this.o){if(this.T&&!this.K){t:{if(this.g){var xe,at=this.g;if((xe=at.g?at.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!U(xe)){var ve=xe;break t}}ve=null}if(p=ve)qr(this.i,this.l,p,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Xa(this,p);else{this.o=!1,this.s=3,vt(12),ur(this),Bs(this);break e}}if(this.P){p=!0;let qt;for(;!this.J&&this.C<G.length;)if(qt=ty(this,G),qt==Qa){dt==4&&(this.s=4,vt(14),p=!1),qr(this.i,this.l,null,"[Incomplete Response]");break}else if(qt==eh){this.s=4,vt(15),qr(this.i,this.l,G,"[Invalid Chunk]"),p=!1;break}else qr(this.i,this.l,qt,null),Xa(this,qt);if(nh(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),dt!=4||G.length!=0||this.h.h||(this.s=1,vt(16),p=!1),this.o=this.o&&p,!p)qr(this.i,this.l,G,"[Invalid Chunked Response]"),ur(this),Bs(this);else if(0<G.length&&!this.W){this.W=!0;var ht=this.j;ht.g==this&&ht.ba&&!ht.M&&(ht.j.info("Great, no buffering proxy detected. Bytes received: "+G.length),sc(ht),ht.M=!0,vt(11))}}else qr(this.i,this.l,G,null),Xa(this,G);dt==4&&ur(this),this.o&&!this.J&&(dt==4?Ph(this.j,this):(this.o=!1,io(this)))}else yy(this.g),p==400&&0<G.indexOf("Unknown SID")?(this.s=3,vt(12)):(this.s=0,vt(13)),ur(this),Bs(this)}}}catch{}finally{}};function nh(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function ty(a,h){var p=a.C,y=h.indexOf(`
`,p);return y==-1?Qa:(p=Number(h.substring(p,y)),isNaN(p)?eh:(y+=1,y+p>h.length?Qa:(h=h.slice(y,y+p),a.C=y+p,h)))}Pn.prototype.cancel=function(){this.J=!0,ur(this)};function io(a){a.S=Date.now()+a.I,rh(a,a.I)}function rh(a,h){if(a.B!=null)throw Error("WatchDog timer not null");a.B=Fs(g(a.ba,a),h)}function Ya(a){a.B&&(c.clearTimeout(a.B),a.B=null)}Pn.prototype.ba=function(){this.B=null;const a=Date.now();0<=a-this.S?(Z_(this.i,this.A),this.L!=2&&(js(),vt(17)),ur(this),this.s=2,Bs(this)):rh(this,this.S-a)};function Bs(a){a.j.G==0||a.J||Ph(a.j,a)}function ur(a){Ya(a);var h=a.M;h&&typeof h.ma=="function"&&h.ma(),a.M=null,ue(a.U),a.g&&(h=a.g,a.g=null,h.abort(),h.ma())}function Xa(a,h){try{var p=a.j;if(p.G!=0&&(p.g==a||Za(p.h,a))){if(!a.K&&Za(p.h,a)&&p.G==3){try{var y=p.Da.g.parse(h)}catch{y=null}if(Array.isArray(y)&&y.length==3){var k=y;if(k[0]==0){e:if(!p.u){if(p.g)if(p.g.F+3e3<a.F)po(p),fo(p);else break e;rc(p),vt(18)}}else p.za=k[1],0<p.za-p.T&&37500>k[2]&&p.F&&p.v==0&&!p.C&&(p.C=Fs(g(p.Za,p),6e3));if(1>=oh(p.h)&&p.ca){try{p.ca()}catch{}p.ca=void 0}}else dr(p,11)}else if((a.K||p.g==a)&&po(p),!U(h))for(k=p.Da.g.parse(h),h=0;h<k.length;h++){let ve=k[h];if(p.T=ve[0],ve=ve[1],p.G==2)if(ve[0]=="c"){p.K=ve[1],p.ia=ve[2];const ht=ve[3];ht!=null&&(p.la=ht,p.j.info("VER="+p.la));const dt=ve[4];dt!=null&&(p.Aa=dt,p.j.info("SVER="+p.Aa));const Kr=ve[5];Kr!=null&&typeof Kr=="number"&&0<Kr&&(y=1.5*Kr,p.L=y,p.j.info("backChannelRequestTimeoutMs_="+y)),y=p;const qt=a.g;if(qt){const _o=qt.g?qt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(_o){var L=y.h;L.g||_o.indexOf("spdy")==-1&&_o.indexOf("quic")==-1&&_o.indexOf("h2")==-1||(L.j=L.l,L.g=new Set,L.h&&(ec(L,L.h),L.h=null))}if(y.D){const ic=qt.g?qt.g.getResponseHeader("X-HTTP-Session-Id"):null;ic&&(y.ya=ic,Pe(y.I,y.D,ic))}}p.G=3,p.l&&p.l.ua(),p.ba&&(p.R=Date.now()-a.F,p.j.info("Handshake RTT: "+p.R+"ms")),y=p;var G=a;if(y.qa=kh(y,y.J?y.ia:null,y.W),G.K){ah(y.h,G);var xe=G,at=y.L;at&&(xe.I=at),xe.B&&(Ya(xe),io(xe)),y.g=G}else Sh(y);0<p.i.length&&mo(p)}else ve[0]!="stop"&&ve[0]!="close"||dr(p,7);else p.G==3&&(ve[0]=="stop"||ve[0]=="close"?ve[0]=="stop"?dr(p,7):nc(p):ve[0]!="noop"&&p.l&&p.l.ta(ve),p.v=0)}}js(4)}catch{}}var ny=class{constructor(a,h){this.g=a,this.map=h}};function sh(a){this.l=a||10,c.PerformanceNavigationTiming?(a=c.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function ih(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function oh(a){return a.h?1:a.g?a.g.size:0}function Za(a,h){return a.h?a.h==h:a.g?a.g.has(h):!1}function ec(a,h){a.g?a.g.add(h):a.h=h}function ah(a,h){a.h&&a.h==h?a.h=null:a.g&&a.g.has(h)&&a.g.delete(h)}sh.prototype.cancel=function(){if(this.i=ch(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function ch(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let h=a.i;for(const p of a.g.values())h=h.concat(p.D);return h}return A(a.i)}function ry(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(l(a)){for(var h=[],p=a.length,y=0;y<p;y++)h.push(a[y]);return h}h=[],p=0;for(y in a)h[p++]=a[y];return h}function sy(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(l(a)||typeof a=="string"){var h=[];a=a.length;for(var p=0;p<a;p++)h.push(p);return h}h=[],p=0;for(const y in a)h[p++]=y;return h}}}function lh(a,h){if(a.forEach&&typeof a.forEach=="function")a.forEach(h,void 0);else if(l(a)||typeof a=="string")Array.prototype.forEach.call(a,h,void 0);else for(var p=sy(a),y=ry(a),k=y.length,L=0;L<k;L++)h.call(void 0,y[L],p&&p[L],a)}var uh=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function iy(a,h){if(a){a=a.split("&");for(var p=0;p<a.length;p++){var y=a[p].indexOf("="),k=null;if(0<=y){var L=a[p].substring(0,y);k=a[p].substring(y+1)}else L=a[p];h(L,k?decodeURIComponent(k.replace(/\+/g," ")):"")}}}function hr(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof hr){this.h=a.h,oo(this,a.j),this.o=a.o,this.g=a.g,ao(this,a.s),this.l=a.l;var h=a.i,p=new zs;p.i=h.i,h.g&&(p.g=new Map(h.g),p.h=h.h),hh(this,p),this.m=a.m}else a&&(h=String(a).match(uh))?(this.h=!1,oo(this,h[1]||"",!0),this.o=$s(h[2]||""),this.g=$s(h[3]||"",!0),ao(this,h[4]),this.l=$s(h[5]||"",!0),hh(this,h[6]||"",!0),this.m=$s(h[7]||"")):(this.h=!1,this.i=new zs(null,this.h))}hr.prototype.toString=function(){var a=[],h=this.j;h&&a.push(qs(h,dh,!0),":");var p=this.g;return(p||h=="file")&&(a.push("//"),(h=this.o)&&a.push(qs(h,dh,!0),"@"),a.push(encodeURIComponent(String(p)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),p=this.s,p!=null&&a.push(":",String(p))),(p=this.l)&&(this.g&&p.charAt(0)!="/"&&a.push("/"),a.push(qs(p,p.charAt(0)=="/"?cy:ay,!0))),(p=this.i.toString())&&a.push("?",p),(p=this.m)&&a.push("#",qs(p,uy)),a.join("")};function ln(a){return new hr(a)}function oo(a,h,p){a.j=p?$s(h,!0):h,a.j&&(a.j=a.j.replace(/:$/,""))}function ao(a,h){if(h){if(h=Number(h),isNaN(h)||0>h)throw Error("Bad port number "+h);a.s=h}else a.s=null}function hh(a,h,p){h instanceof zs?(a.i=h,hy(a.i,a.h)):(p||(h=qs(h,ly)),a.i=new zs(h,a.h))}function Pe(a,h,p){a.i.set(h,p)}function co(a){return Pe(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function $s(a,h){return a?h?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function qs(a,h,p){return typeof a=="string"?(a=encodeURI(a).replace(h,oy),p&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function oy(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var dh=/[#\/\?@]/g,ay=/[#\?:]/g,cy=/[#\?]/g,ly=/[#\?@]/g,uy=/#/g;function zs(a,h){this.h=this.g=null,this.i=a||null,this.j=!!h}function Cn(a){a.g||(a.g=new Map,a.h=0,a.i&&iy(a.i,function(h,p){a.add(decodeURIComponent(h.replace(/\+/g," ")),p)}))}n=zs.prototype,n.add=function(a,h){Cn(this),this.i=null,a=zr(this,a);var p=this.g.get(a);return p||this.g.set(a,p=[]),p.push(h),this.h+=1,this};function fh(a,h){Cn(a),h=zr(a,h),a.g.has(h)&&(a.i=null,a.h-=a.g.get(h).length,a.g.delete(h))}function mh(a,h){return Cn(a),h=zr(a,h),a.g.has(h)}n.forEach=function(a,h){Cn(this),this.g.forEach(function(p,y){p.forEach(function(k){a.call(h,k,y,this)},this)},this)},n.na=function(){Cn(this);const a=Array.from(this.g.values()),h=Array.from(this.g.keys()),p=[];for(let y=0;y<h.length;y++){const k=a[y];for(let L=0;L<k.length;L++)p.push(h[y])}return p},n.V=function(a){Cn(this);let h=[];if(typeof a=="string")mh(this,a)&&(h=h.concat(this.g.get(zr(this,a))));else{a=Array.from(this.g.values());for(let p=0;p<a.length;p++)h=h.concat(a[p])}return h},n.set=function(a,h){return Cn(this),this.i=null,a=zr(this,a),mh(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[h]),this.h+=1,this},n.get=function(a,h){return a?(a=this.V(a),0<a.length?String(a[0]):h):h};function ph(a,h,p){fh(a,h),0<p.length&&(a.i=null,a.g.set(zr(a,h),A(p)),a.h+=p.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],h=Array.from(this.g.keys());for(var p=0;p<h.length;p++){var y=h[p];const L=encodeURIComponent(String(y)),G=this.V(y);for(y=0;y<G.length;y++){var k=L;G[y]!==""&&(k+="="+encodeURIComponent(String(G[y]))),a.push(k)}}return this.i=a.join("&")};function zr(a,h){return h=String(h),a.j&&(h=h.toLowerCase()),h}function hy(a,h){h&&!a.j&&(Cn(a),a.i=null,a.g.forEach(function(p,y){var k=y.toLowerCase();y!=k&&(fh(this,y),ph(this,k,p))},a)),a.j=h}function dy(a,h){const p=new Us;if(c.Image){const y=new Image;y.onload=_(Nn,p,"TestLoadImage: loaded",!0,h,y),y.onerror=_(Nn,p,"TestLoadImage: error",!1,h,y),y.onabort=_(Nn,p,"TestLoadImage: abort",!1,h,y),y.ontimeout=_(Nn,p,"TestLoadImage: timeout",!1,h,y),c.setTimeout(function(){y.ontimeout&&y.ontimeout()},1e4),y.src=a}else h(!1)}function fy(a,h){const p=new Us,y=new AbortController,k=setTimeout(()=>{y.abort(),Nn(p,"TestPingServer: timeout",!1,h)},1e4);fetch(a,{signal:y.signal}).then(L=>{clearTimeout(k),L.ok?Nn(p,"TestPingServer: ok",!0,h):Nn(p,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(k),Nn(p,"TestPingServer: error",!1,h)})}function Nn(a,h,p,y,k){try{k&&(k.onload=null,k.onerror=null,k.onabort=null,k.ontimeout=null),y(p)}catch{}}function my(){this.g=new qe}function py(a,h,p){const y=p||"";try{lh(a,function(k,L){let G=k;u(k)&&(G=he(k)),h.push(y+L+"="+encodeURIComponent(G))})}catch(k){throw h.push(y+"type="+encodeURIComponent("_badmap")),k}}function lo(a){this.l=a.Ub||null,this.j=a.eb||!1}v(lo,ce),lo.prototype.g=function(){return new uo(this.l,this.j)},lo.prototype.i=(function(a){return function(){return a}})({});function uo(a,h){Be.call(this),this.D=a,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}v(uo,Be),n=uo.prototype,n.open=function(a,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=h,this.readyState=1,Ks(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const h={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(h.body=a),(this.D||c).fetch(new Request(this.A,h)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Gs(this)),this.readyState=0},n.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,Ks(this)),this.g&&(this.readyState=3,Ks(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;gh(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function gh(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}n.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var h=a.value?a.value:new Uint8Array(0);(h=this.v.decode(h,{stream:!a.done}))&&(this.response=this.responseText+=h)}a.done?Gs(this):Ks(this),this.readyState==3&&gh(this)}},n.Ra=function(a){this.g&&(this.response=this.responseText=a,Gs(this))},n.Qa=function(a){this.g&&(this.response=a,Gs(this))},n.ga=function(){this.g&&Gs(this)};function Gs(a){a.readyState=4,a.l=null,a.j=null,a.v=null,Ks(a)}n.setRequestHeader=function(a,h){this.u.append(a,h)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],h=this.h.entries();for(var p=h.next();!p.done;)p=p.value,a.push(p[0]+": "+p[1]),p=h.next();return a.join(`\r
`)};function Ks(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(uo.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function _h(a){let h="";return z(a,function(p,y){h+=y,h+=":",h+=p,h+=`\r
`}),h}function tc(a,h,p){e:{for(y in p){var y=!1;break e}y=!0}y||(p=_h(p),typeof a=="string"?p!=null&&encodeURIComponent(String(p)):Pe(a,h,p))}function Le(a){Be.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}v(Le,Be);var gy=/^https?$/i,_y=["POST","PUT"];n=Le.prototype,n.Ha=function(a){this.J=a},n.ea=function(a,h,p,y){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);h=h?h.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Ha.g(),this.v=this.o?Ft(this.o):Ft(Ha),this.g.onreadystatechange=g(this.Ea,this);try{this.B=!0,this.g.open(h,String(a),!0),this.B=!1}catch(L){yh(this,L);return}if(a=p||"",p=new Map(this.headers),y)if(Object.getPrototypeOf(y)===Object.prototype)for(var k in y)p.set(k,y[k]);else if(typeof y.keys=="function"&&typeof y.get=="function")for(const L of y.keys())p.set(L,y.get(L));else throw Error("Unknown input type for opt_headers: "+String(y));y=Array.from(p.keys()).find(L=>L.toLowerCase()=="content-type"),k=c.FormData&&a instanceof c.FormData,!(0<=Array.prototype.indexOf.call(_y,h,void 0))||y||k||p.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[L,G]of p)this.g.setRequestHeader(L,G);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Ih(this),this.u=!0,this.g.send(a),this.u=!1}catch(L){yh(this,L)}};function yh(a,h){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=h,a.m=5,vh(a),ho(a)}function vh(a){a.A||(a.A=!0,$e(a,"complete"),$e(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,$e(this,"complete"),$e(this,"abort"),ho(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),ho(this,!0)),Le.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?wh(this):this.bb())},n.bb=function(){wh(this)};function wh(a){if(a.h&&typeof o<"u"&&(!a.v[1]||un(a)!=4||a.Z()!=2)){if(a.u&&un(a)==4)Rn(a.Ea,0,a);else if($e(a,"readystatechange"),un(a)==4){a.h=!1;try{const G=a.Z();e:switch(G){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var p;if(!(p=h)){var y;if(y=G===0){var k=String(a.D).match(uh)[1]||null;!k&&c.self&&c.self.location&&(k=c.self.location.protocol.slice(0,-1)),y=!gy.test(k?k.toLowerCase():"")}p=y}if(p)$e(a,"complete"),$e(a,"success");else{a.m=6;try{var L=2<un(a)?a.g.statusText:""}catch{L=""}a.l=L+" ["+a.Z()+"]",vh(a)}}finally{ho(a)}}}}function ho(a,h){if(a.g){Ih(a);const p=a.g,y=a.v[0]?()=>{}:null;a.g=null,a.v=null,h||$e(a,"ready");try{p.onreadystatechange=y}catch{}}}function Ih(a){a.I&&(c.clearTimeout(a.I),a.I=null)}n.isActive=function(){return!!this.g};function un(a){return a.g?a.g.readyState:0}n.Z=function(){try{return 2<un(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(a){if(this.g){var h=this.g.responseText;return a&&h.indexOf(a)==0&&(h=h.substring(a.length)),ye(h)}};function Eh(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function yy(a){const h={};a=(a.g&&2<=un(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let y=0;y<a.length;y++){if(U(a[y]))continue;var p=P(a[y]);const k=p[0];if(p=p[1],typeof p!="string")continue;p=p.trim();const L=h[k]||[];h[k]=L,L.push(p)}S(h,function(y){return y.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ws(a,h,p){return p&&p.internalChannelParams&&p.internalChannelParams[a]||h}function Th(a){this.Aa=0,this.i=[],this.j=new Us,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Ws("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Ws("baseRetryDelayMs",5e3,a),this.cb=Ws("retryDelaySeedMs",1e4,a),this.Wa=Ws("forwardChannelMaxRetries",2,a),this.wa=Ws("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new sh(a&&a.concurrentRequestLimit),this.Da=new my,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Th.prototype,n.la=8,n.G=1,n.connect=function(a,h,p,y){vt(0),this.W=a,this.H=h||{},p&&y!==void 0&&(this.H.OSID=p,this.H.OAID=y),this.F=this.X,this.I=kh(this,null,this.W),mo(this)};function nc(a){if(bh(a),a.G==3){var h=a.U++,p=ln(a.I);if(Pe(p,"SID",a.K),Pe(p,"RID",h),Pe(p,"TYPE","terminate"),Hs(a,p),h=new Pn(a,a.j,h),h.L=2,h.v=co(ln(p)),p=!1,c.navigator&&c.navigator.sendBeacon)try{p=c.navigator.sendBeacon(h.v.toString(),"")}catch{}!p&&c.Image&&(new Image().src=h.v,p=!0),p||(h.g=Dh(h.j,null),h.g.ea(h.v)),h.F=Date.now(),io(h)}Nh(a)}function fo(a){a.g&&(sc(a),a.g.cancel(),a.g=null)}function bh(a){fo(a),a.u&&(c.clearTimeout(a.u),a.u=null),po(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&c.clearTimeout(a.s),a.s=null)}function mo(a){if(!ih(a.h)&&!a.s){a.s=!0;var h=a.Ga;ee||Ve(),se||(ee(),se=!0),oe.add(h,a),a.B=0}}function vy(a,h){return oh(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=h.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=Fs(g(a.Ga,a,h),Ch(a,a.B)),a.B++,!0)}n.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;const k=new Pn(this,this.j,a);let L=this.o;if(this.S&&(L?(L=w(L),R(L,this.S)):L=this.S),this.m!==null||this.O||(k.H=L,L=null),this.P)e:{for(var h=0,p=0;p<this.i.length;p++){t:{var y=this.i[p];if("__data__"in y.map&&(y=y.map.__data__,typeof y=="string")){y=y.length;break t}y=void 0}if(y===void 0)break;if(h+=y,4096<h){h=p;break e}if(h===4096||p===this.i.length-1){h=p+1;break e}}h=1e3}else h=1e3;h=Ah(this,k,h),p=ln(this.I),Pe(p,"RID",a),Pe(p,"CVER",22),this.D&&Pe(p,"X-HTTP-Session-Id",this.D),Hs(this,p),L&&(this.O?h="headers="+encodeURIComponent(String(_h(L)))+"&"+h:this.m&&tc(p,this.m,L)),ec(this.h,k),this.Ua&&Pe(p,"TYPE","init"),this.P?(Pe(p,"$req",h),Pe(p,"SID","null"),k.T=!0,Ja(k,p,null)):Ja(k,p,h),this.G=2}}else this.G==3&&(a?xh(this,a):this.i.length==0||ih(this.h)||xh(this))};function xh(a,h){var p;h?p=h.l:p=a.U++;const y=ln(a.I);Pe(y,"SID",a.K),Pe(y,"RID",p),Pe(y,"AID",a.T),Hs(a,y),a.m&&a.o&&tc(y,a.m,a.o),p=new Pn(a,a.j,p,a.B+1),a.m===null&&(p.H=a.o),h&&(a.i=h.D.concat(a.i)),h=Ah(a,p,1e3),p.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),ec(a.h,p),Ja(p,y,h)}function Hs(a,h){a.H&&z(a.H,function(p,y){Pe(h,y,p)}),a.l&&lh({},function(p,y){Pe(h,y,p)})}function Ah(a,h,p){p=Math.min(a.i.length,p);var y=a.l?g(a.l.Na,a.l,a):null;e:{var k=a.i;let L=-1;for(;;){const G=["count="+p];L==-1?0<p?(L=k[0].g,G.push("ofs="+L)):L=0:G.push("ofs="+L);let xe=!0;for(let at=0;at<p;at++){let ve=k[at].g;const ht=k[at].map;if(ve-=L,0>ve)L=Math.max(0,k[at].g-100),xe=!1;else try{py(ht,G,"req"+ve+"_")}catch{y&&y(ht)}}if(xe){y=G.join("&");break e}}}return a=a.i.splice(0,p),h.D=a,y}function Sh(a){if(!a.g&&!a.u){a.Y=1;var h=a.Fa;ee||Ve(),se||(ee(),se=!0),oe.add(h,a),a.v=0}}function rc(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=Fs(g(a.Fa,a),Ch(a,a.v)),a.v++,!0)}n.Fa=function(){if(this.u=null,Rh(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=Fs(g(this.ab,this),a)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,vt(10),fo(this),Rh(this))};function sc(a){a.A!=null&&(c.clearTimeout(a.A),a.A=null)}function Rh(a){a.g=new Pn(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var h=ln(a.qa);Pe(h,"RID","rpc"),Pe(h,"SID",a.K),Pe(h,"AID",a.T),Pe(h,"CI",a.F?"0":"1"),!a.F&&a.ja&&Pe(h,"TO",a.ja),Pe(h,"TYPE","xmlhttp"),Hs(a,h),a.m&&a.o&&tc(h,a.m,a.o),a.L&&(a.g.I=a.L);var p=a.g;a=a.ia,p.L=1,p.v=co(ln(h)),p.m=null,p.P=!0,th(p,a)}n.Za=function(){this.C!=null&&(this.C=null,fo(this),rc(this),vt(19))};function po(a){a.C!=null&&(c.clearTimeout(a.C),a.C=null)}function Ph(a,h){var p=null;if(a.g==h){po(a),sc(a),a.g=null;var y=2}else if(Za(a.h,h))p=h.D,ah(a.h,h),y=1;else return;if(a.G!=0){if(h.o)if(y==1){p=h.m?h.m.length:0,h=Date.now()-h.F;var k=a.B;y=no(),$e(y,new Yu(y,p)),mo(a)}else Sh(a);else if(k=h.s,k==3||k==0&&0<h.X||!(y==1&&vy(a,h)||y==2&&rc(a)))switch(p&&0<p.length&&(h=a.h,h.i=h.i.concat(p)),k){case 1:dr(a,5);break;case 4:dr(a,10);break;case 3:dr(a,6);break;default:dr(a,2)}}}function Ch(a,h){let p=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(p*=2),p*h}function dr(a,h){if(a.j.info("Error code "+h),h==2){var p=g(a.fb,a),y=a.Xa;const k=!y;y=new hr(y||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||oo(y,"https"),co(y),k?dy(y.toString(),p):fy(y.toString(),p)}else vt(2);a.G=0,a.l&&a.l.sa(h),Nh(a),bh(a)}n.fb=function(a){a?(this.j.info("Successfully pinged google.com"),vt(2)):(this.j.info("Failed to ping google.com"),vt(1))};function Nh(a){if(a.G=0,a.ka=[],a.l){const h=ch(a.h);(h.length!=0||a.i.length!=0)&&(b(a.ka,h),b(a.ka,a.i),a.h.i.length=0,A(a.i),a.i.length=0),a.l.ra()}}function kh(a,h,p){var y=p instanceof hr?ln(p):new hr(p);if(y.g!="")h&&(y.g=h+"."+y.g),ao(y,y.s);else{var k=c.location;y=k.protocol,h=h?h+"."+k.hostname:k.hostname,k=+k.port;var L=new hr(null);y&&oo(L,y),h&&(L.g=h),k&&ao(L,k),p&&(L.l=p),y=L}return p=a.D,h=a.ya,p&&h&&Pe(y,p,h),Pe(y,"VER",a.la),Hs(a,y),y}function Dh(a,h,p){if(h&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return h=a.Ca&&!a.pa?new Le(new lo({eb:p})):new Le(a.pa),h.Ha(a.J),h}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Vh(){}n=Vh.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function go(){}go.prototype.g=function(a,h){return new Nt(a,h)};function Nt(a,h){Be.call(this),this.g=new Th(h),this.l=a,this.h=h&&h.messageUrlParams||null,a=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(a?a["X-WebChannel-Content-Type"]=h.messageContentType:a={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.va&&(a?a["X-WebChannel-Client-Profile"]=h.va:a={"X-WebChannel-Client-Profile":h.va}),this.g.S=a,(a=h&&h.Sb)&&!U(a)&&(this.g.m=a),this.v=h&&h.supportsCrossDomainXhr||!1,this.u=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!U(h)&&(this.g.D=h,a=this.h,a!==null&&h in a&&(a=this.h,h in a&&delete a[h])),this.j=new Gr(this)}v(Nt,Be),Nt.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Nt.prototype.close=function(){nc(this.g)},Nt.prototype.o=function(a){var h=this.g;if(typeof a=="string"){var p={};p.__data__=a,a=p}else this.u&&(p={},p.__data__=he(a),a=p);h.i.push(new ny(h.Ya++,a)),h.G==3&&mo(h)},Nt.prototype.N=function(){this.g.l=null,delete this.j,nc(this.g),delete this.g,Nt.aa.N.call(this)};function Oh(a){Ka.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var h=a.__sm__;if(h){e:{for(const p in h){a=p;break e}a=void 0}(this.i=a)&&(a=this.i,h=h!==null&&a in h?h[a]:void 0),this.data=h}else this.data=a}v(Oh,Ka);function Mh(){Wa.call(this),this.status=1}v(Mh,Wa);function Gr(a){this.g=a}v(Gr,Vh),Gr.prototype.ua=function(){$e(this.g,"a")},Gr.prototype.ta=function(a){$e(this.g,new Oh(a))},Gr.prototype.sa=function(a){$e(this.g,new Mh)},Gr.prototype.ra=function(){$e(this.g,"b")},go.prototype.createWebChannel=go.prototype.g,Nt.prototype.send=Nt.prototype.o,Nt.prototype.open=Nt.prototype.m,Nt.prototype.close=Nt.prototype.close,fp=function(){return new go},dp=function(){return no()},hp=lr,Gc={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},ro.NO_ERROR=0,ro.TIMEOUT=8,ro.HTTP_ERROR=6,Do=ro,Xu.COMPLETE="complete",up=Xu,Wu.EventType=Ls,Ls.OPEN="a",Ls.CLOSE="b",Ls.ERROR="c",Ls.MESSAGE="d",Be.prototype.listen=Be.prototype.K,ii=Wu,Le.prototype.listenOnce=Le.prototype.L,Le.prototype.getLastError=Le.prototype.Ka,Le.prototype.getLastErrorCode=Le.prototype.Ba,Le.prototype.getStatus=Le.prototype.Z,Le.prototype.getResponseJson=Le.prototype.Oa,Le.prototype.getResponseText=Le.prototype.oa,Le.prototype.send=Le.prototype.ea,Le.prototype.setWithCredentials=Le.prototype.Ha,lp=Le}).apply(typeof vo<"u"?vo:typeof self<"u"?self:typeof window<"u"?window:{});const Ed="@firebase/firestore";/**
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
 */class pt{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}pt.UNAUTHENTICATED=new pt(null),pt.GOOGLE_CREDENTIALS=new pt("google-credentials-uid"),pt.FIRST_PARTY=new pt("first-party-uid"),pt.MOCK_USER=new pt("mock-user");/**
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
 */let Ss="10.14.0";/**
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
 */const Pr=new Tl("@firebase/firestore");function Zr(){return Pr.logLevel}function B(n,...e){if(Pr.logLevel<=pe.DEBUG){const t=e.map(Ol);Pr.debug(`Firestore (${Ss}): ${n}`,...t)}}function Ge(n,...e){if(Pr.logLevel<=pe.ERROR){const t=e.map(Ol);Pr.error(`Firestore (${Ss}): ${n}`,...t)}}function xi(n,...e){if(Pr.logLevel<=pe.WARN){const t=e.map(Ol);Pr.warn(`Firestore (${Ss}): ${n}`,...t)}}function Ol(n){if(typeof n=="string")return n;try{/**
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
 */function Z(n="Unexpected state"){const e=`FIRESTORE (${Ss}) INTERNAL ASSERTION FAILED: `+n;throw Ge(e),new Error(e)}function te(n,e){n||Z()}function J(n,e){return n}/**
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
 */const j={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class q extends on{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class zt{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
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
 */class mT{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class pT{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(pt.UNAUTHENTICATED)))}shutdown(){}}class gT{constructor(e){this.t=e,this.currentUser=pt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){te(this.o===void 0);let r=this.i;const s=l=>this.i!==r?(r=this.i,t(l)):Promise.resolve();let i=new zt;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new zt,e.enqueueRetryable((()=>s(this.currentUser)))};const o=()=>{const l=i;e.enqueueRetryable((async()=>{await l.promise,await s(this.currentUser)}))},c=l=>{B("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit((l=>c(l))),setTimeout((()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?c(l):(B("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new zt)}}),0),o()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(B("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(te(typeof r.accessToken=="string"),new mT(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return te(e===null||typeof e=="string"),new pt(e)}}class _T{constructor(e,t,r){this.l=e,this.h=t,this.P=r,this.type="FirstParty",this.user=pt.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);const e=this.T();return e&&this.I.set("Authorization",e),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}}class yT{constructor(e,t,r){this.l=e,this.h=t,this.P=r}getToken(){return Promise.resolve(new _T(this.l,this.h,this.P))}start(e,t){e.enqueueRetryable((()=>t(pt.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class vT{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class wT{constructor(e){this.A=e,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(e,t){te(this.o===void 0);const r=i=>{i.error!=null&&B("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.R;return this.R=i.token,B("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>r(i)))};const s=i=>{B("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.A.onInit((i=>s(i))),setTimeout((()=>{if(!this.appCheck){const i=this.A.getImmediate({optional:!0});i?s(i):B("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(te(typeof t.token=="string"),this.R=t.token,new vT(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function IT(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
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
 */class mp{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=Math.floor(256/e.length)*e.length;let r="";for(;r.length<20;){const s=IT(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<t&&(r+=e.charAt(s[i]%e.length))}return r}}function ae(n,e){return n<e?-1:n>e?1:0}function ls(n,e,t){return n.length===e.length&&n.every(((r,s)=>t(r,e[s])))}function pp(n){return n+"\0"}/**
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
 */class De{constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new q(j.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new q(j.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<-62135596800)throw new q(j.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new q(j.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return De.fromMillis(Date.now())}static fromDate(e){return De.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor(1e6*(e-1e3*t));return new De(t,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?ae(this.nanoseconds,e.nanoseconds):ae(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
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
 */class Ai{constructor(e,t,r){t===void 0?t=0:t>e.length&&Z(),r===void 0?r=e.length-t:r>e.length-t&&Z(),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return Ai.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Ai?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let s=0;s<r;s++){const i=e.get(s),o=t.get(s);if(i<o)return-1;if(i>o)return 1}return e.length<t.length?-1:e.length>t.length?1:0}}class Ie extends Ai{construct(e,t,r){return new Ie(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new q(j.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((s=>s.length>0)))}return new Ie(t)}static emptyPath(){return new Ie([])}}const ET=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Oe extends Ai{construct(e,t,r){return new Oe(e,t,r)}static isValidIdentifier(e){return ET.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Oe.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new Oe(["__name__"])}static fromServerFormat(e){const t=[];let r="",s=0;const i=()=>{if(r.length===0)throw new q(j.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let o=!1;for(;s<e.length;){const c=e[s];if(c==="\\"){if(s+1===e.length)throw new q(j.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[s+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new q(j.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,s+=2}else c==="`"?(o=!o,s++):c!=="."||o?(r+=c,s++):(i(),s++)}if(i(),o)throw new q(j.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Oe(t)}static emptyPath(){return new Oe([])}}/**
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
 */class H{constructor(e){this.path=e}static fromPath(e){return new H(Ie.fromString(e))}static fromName(e){return new H(Ie.fromString(e).popFirst(5))}static empty(){return new H(Ie.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ie.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Ie.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new H(new Ie(e.slice()))}}/**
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
 */class ea{constructor(e,t,r,s){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=s}}function Kc(n){return n.fields.find((e=>e.kind===2))}function gr(n){return n.fields.filter((e=>e.kind!==2))}ea.UNKNOWN_ID=-1;class Vo{constructor(e,t){this.fieldPath=e,this.kind=t}}class Si{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new Si(0,Lt.min())}}function gp(n,e){const t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,s=ne.fromTimestamp(r===1e9?new De(t+1,0):new De(t,r));return new Lt(s,H.empty(),e)}function _p(n){return new Lt(n.readTime,n.key,-1)}class Lt{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new Lt(ne.min(),H.empty(),-1)}static max(){return new Lt(ne.max(),H.empty(),-1)}}function Ml(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=H.comparator(n.documentKey,e.documentKey),t!==0?t:ae(n.largestBatchId,e.largestBatchId))}/**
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
 */const yp="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class vp{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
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
 */async function tr(n){if(n.code!==j.FAILED_PRECONDITION||n.message!==yp)throw n;B("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class V{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&Z(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new V(((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(r,s)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof V?t:V.resolve(t)}catch(t){return V.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):V.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):V.reject(t)}static resolve(e){return new V(((t,r)=>{t(e)}))}static reject(e){return new V(((t,r)=>{r(e)}))}static waitFor(e){return new V(((t,r)=>{let s=0,i=0,o=!1;e.forEach((c=>{++s,c.next((()=>{++i,o&&i===s&&t()}),(l=>r(l)))})),o=!0,i===s&&t()}))}static or(e){let t=V.resolve(!1);for(const r of e)t=t.next((s=>s?V.resolve(s):r()));return t}static forEach(e,t){const r=[];return e.forEach(((s,i)=>{r.push(t.call(this,s,i))})),this.waitFor(r)}static mapArray(e,t){return new V(((r,s)=>{const i=e.length,o=new Array(i);let c=0;for(let l=0;l<i;l++){const u=l;t(e[u]).next((d=>{o[u]=d,++c,c===i&&r(o)}),(d=>s(d)))}}))}static doWhile(e,t){return new V(((r,s)=>{const i=()=>{e()===!0?t().next((()=>{i()}),s):r()};i()}))}}/**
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
 */class ba{constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.V=new zt,this.transaction.oncomplete=()=>{this.V.resolve()},this.transaction.onabort=()=>{t.error?this.V.reject(new hi(e,t.error)):this.V.resolve()},this.transaction.onerror=r=>{const s=Ll(r.target.error);this.V.reject(new hi(e,s))}}static open(e,t,r,s){try{return new ba(t,e.transaction(s,r))}catch(i){throw new hi(t,i)}}get m(){return this.V.promise}abort(e){e&&this.V.reject(e),this.aborted||(B("SimpleDb","Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}g(){const e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){const t=this.transaction.objectStore(e);return new bT(t)}}class Wn{constructor(e,t,r){this.name=e,this.version=t,this.p=r,Wn.S(nt())===12.2&&Ge("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}static delete(e){return B("SimpleDb","Removing database:",e),_r(window.indexedDB.deleteDatabase(e)).toPromise()}static D(){if(!Im())return!1;if(Wn.v())return!0;const e=nt(),t=Wn.S(e),r=0<t&&t<10,s=wp(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||r||i)}static v(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)===null||e===void 0?void 0:e.C)==="YES"}static F(e,t){return e.store(t)}static S(e){const t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),r=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(r)}async M(e){return this.db||(B("SimpleDb","Opening database:",this.name),this.db=await new Promise(((t,r)=>{const s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{const o=i.target.result;t(o)},s.onblocked=()=>{r(new hi(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{const o=i.target.error;o.name==="VersionError"?r(new q(j.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?r(new q(j.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):r(new hi(e,o))},s.onupgradeneeded=i=>{B("SimpleDb",'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);const o=i.target.result;this.p.O(o,s.transaction,i.oldVersion,this.version).next((()=>{B("SimpleDb","Database upgrade to version "+this.version+" complete")}))}}))),this.N&&(this.db.onversionchange=t=>this.N(t)),this.db}L(e){this.N=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,r,s){const i=t==="readonly";let o=0;for(;;){++o;try{this.db=await this.M(e);const c=ba.open(this.db,e,i?"readonly":"readwrite",r),l=s(c).next((u=>(c.g(),u))).catch((u=>(c.abort(u),V.reject(u)))).toPromise();return l.catch((()=>{})),await c.m,l}catch(c){const l=c,u=l.name!=="FirebaseError"&&o<3;if(B("SimpleDb","Transaction failed with error:",l.message,"Retrying:",u),this.close(),!u)return Promise.reject(l)}}}close(){this.db&&this.db.close(),this.db=void 0}}function wp(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}class TT{constructor(e){this.B=e,this.k=!1,this.q=null}get isDone(){return this.k}get K(){return this.q}set cursor(e){this.B=e}done(){this.k=!0}$(e){this.q=e}delete(){return _r(this.B.delete())}}class hi extends q{constructor(e,t){super(j.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}}function nr(n){return n.name==="IndexedDbTransactionError"}class bT{constructor(e){this.store=e}put(e,t){let r;return t!==void 0?(B("SimpleDb","PUT",this.store.name,e,t),r=this.store.put(t,e)):(B("SimpleDb","PUT",this.store.name,"<auto-key>",e),r=this.store.put(e)),_r(r)}add(e){return B("SimpleDb","ADD",this.store.name,e,e),_r(this.store.add(e))}get(e){return _r(this.store.get(e)).next((t=>(t===void 0&&(t=null),B("SimpleDb","GET",this.store.name,e,t),t)))}delete(e){return B("SimpleDb","DELETE",this.store.name,e),_r(this.store.delete(e))}count(){return B("SimpleDb","COUNT",this.store.name),_r(this.store.count())}U(e,t){const r=this.options(e,t),s=r.index?this.store.index(r.index):this.store;if(typeof s.getAll=="function"){const i=s.getAll(r.range);return new V(((o,c)=>{i.onerror=l=>{c(l.target.error)},i.onsuccess=l=>{o(l.target.result)}}))}{const i=this.cursor(r),o=[];return this.W(i,((c,l)=>{o.push(l)})).next((()=>o))}}G(e,t){const r=this.store.getAll(e,t===null?void 0:t);return new V(((s,i)=>{r.onerror=o=>{i(o.target.error)},r.onsuccess=o=>{s(o.target.result)}}))}j(e,t){B("SimpleDb","DELETE ALL",this.store.name);const r=this.options(e,t);r.H=!1;const s=this.cursor(r);return this.W(s,((i,o,c)=>c.delete()))}J(e,t){let r;t?r=e:(r={},t=e);const s=this.cursor(r);return this.W(s,t)}Y(e){const t=this.cursor({});return new V(((r,s)=>{t.onerror=i=>{const o=Ll(i.target.error);s(o)},t.onsuccess=i=>{const o=i.target.result;o?e(o.primaryKey,o.value).next((c=>{c?o.continue():r()})):r()}}))}W(e,t){const r=[];return new V(((s,i)=>{e.onerror=o=>{i(o.target.error)},e.onsuccess=o=>{const c=o.target.result;if(!c)return void s();const l=new TT(c),u=t(c.primaryKey,c.value,l);if(u instanceof V){const d=u.catch((m=>(l.done(),V.reject(m))));r.push(d)}l.isDone?s():l.K===null?c.continue():c.continue(l.K)}})).next((()=>V.waitFor(r)))}options(e,t){let r;return e!==void 0&&(typeof e=="string"?r=e:t=e),{index:r,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){const r=this.store.index(e.index);return e.H?r.openKeyCursor(e.range,t):r.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}}function _r(n){return new V(((e,t)=>{n.onsuccess=r=>{const s=r.target.result;e(s)},n.onerror=r=>{const s=Ll(r.target.error);t(s)}}))}let Td=!1;function Ll(n){const e=Wn.S(nt());if(e>=12.2&&e<13){const t="An internal error was encountered in the Indexed Database server";if(n.message.indexOf(t)>=0){const r=new q("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return Td||(Td=!0,setTimeout((()=>{throw r}),0)),r}}return n}class xT{constructor(e,t){this.asyncQueue=e,this.Z=t,this.task=null}start(){this.X(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}X(e){B("IndexBackfiller",`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,(async()=>{this.task=null;try{B("IndexBackfiller",`Documents written: ${await this.Z.ee()}`)}catch(t){nr(t)?B("IndexBackfiller","Ignoring IndexedDB error during index backfill: ",t):await tr(t)}await this.X(6e4)}))}}class AT{constructor(e,t){this.localStore=e,this.persistence=t}async ee(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",(t=>this.te(t,e)))}te(e,t){const r=new Set;let s=t,i=!0;return V.doWhile((()=>i===!0&&s>0),(()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next((o=>{if(o!==null&&!r.has(o))return B("IndexBackfiller",`Processing collection: ${o}`),this.ne(e,o,s).next((c=>{s-=c,r.add(o)}));i=!1})))).next((()=>t-s))}ne(e,t,r){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next((s=>this.localStore.localDocuments.getNextDocuments(e,t,s,r).next((i=>{const o=i.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next((()=>this.re(s,i))).next((c=>(B("IndexBackfiller",`Updating offset: ${c}`),this.localStore.indexManager.updateCollectionGroup(e,t,c)))).next((()=>o.size))}))))}re(e,t){let r=e;return t.changes.forEach(((s,i)=>{const o=_p(i);Ml(o,r)>0&&(r=o)})),new Lt(r.readTime,r.documentKey,Math.max(t.batchId,e.largestBatchId))}}/**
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
 */class At{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ie(r),this.se=r=>t.writeSequenceNumber(r))}ie(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.se&&this.se(e),e}}At.oe=-1;function xa(n){return n==null}function Ri(n){return n===0&&1/n==-1/0}function Ip(n){return typeof n=="number"&&Number.isInteger(n)&&!Ri(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */function Et(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=bd(e)),e=ST(n.get(t),e);return bd(e)}function ST(n,e){let t=e;const r=n.length;for(let s=0;s<r;s++){const i=n.charAt(s);switch(i){case"\0":t+="";break;case"":t+="";break;default:t+=i}}return t}function bd(n){return n+""}function Xt(n){const e=n.length;if(te(e>=2),e===2)return te(n.charAt(0)===""&&n.charAt(1)===""),Ie.emptyPath();const t=e-2,r=[];let s="";for(let i=0;i<e;){const o=n.indexOf("",i);switch((o<0||o>t)&&Z(),n.charAt(o+1)){case"":const c=n.substring(i,o);let l;s.length===0?l=c:(s+=c,l=s,s=""),r.push(l);break;case"":s+=n.substring(i,o),s+="\0";break;case"":s+=n.substring(i,o+1);break;default:Z()}i=o+2}return new Ie(r)}/**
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
 */const xd=["userId","batchId"];/**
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
 */function Oo(n,e){return[n,Et(e)]}function Ep(n,e,t){return[n,Et(e),t]}const RT={},PT=["prefixPath","collectionGroup","readTime","documentId"],CT=["prefixPath","collectionGroup","documentId"],NT=["collectionGroup","readTime","prefixPath","documentId"],kT=["canonicalId","targetId"],DT=["targetId","path"],VT=["path","targetId"],OT=["collectionId","parent"],MT=["indexId","uid"],LT=["uid","sequenceNumber"],jT=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],FT=["indexId","uid","orderedDocumentKey"],UT=["userId","collectionPath","documentId"],BT=["userId","collectionPath","largestBatchId"],$T=["userId","collectionGroup","largestBatchId"],Tp=["mutationQueues","mutations","documentMutations","remoteDocuments","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries"],qT=[...Tp,"documentOverlays"],bp=["mutationQueues","mutations","documentMutations","remoteDocumentsV14","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries","documentOverlays"],xp=bp,jl=[...xp,"indexConfiguration","indexState","indexEntries"],zT=jl,GT=[...jl,"globals"];/**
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
 */class Wc extends vp{constructor(e,t){super(),this._e=e,this.currentSequenceNumber=t}}function st(n,e){const t=J(n);return Wn.F(t._e,e)}/**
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
 */function Ad(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Fr(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function KT(n,e){const t=[];for(const r in n)Object.prototype.hasOwnProperty.call(n,r)&&t.push(e(n[r],r,n));return t}function Ap(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */class Re{constructor(e,t){this.comparator=e,this.root=t||ct.EMPTY}insert(e,t){return new Re(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,ct.BLACK,null,null))}remove(e){return new Re(this.comparator,this.root.remove(e,this.comparator).copy(null,null,ct.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return t+r.left.size;s<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){const e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new wo(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new wo(this.root,e,this.comparator,!1)}getReverseIterator(){return new wo(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new wo(this.root,e,this.comparator,!0)}}class wo{constructor(e,t,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?r(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class ct{constructor(e,t,r,s,i){this.key=e,this.value=t,this.color=r??ct.RED,this.left=s??ct.EMPTY,this.right=i??ct.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,s,i){return new ct(e??this.key,t??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,r),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return ct.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return ct.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,ct.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,ct.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw Z();const e=this.left.check();if(e!==this.right.check())throw Z();return e+(this.isRed()?0:1)}}ct.EMPTY=null,ct.RED=!0,ct.BLACK=!1;ct.EMPTY=new class{constructor(){this.size=0}get key(){throw Z()}get value(){throw Z()}get color(){throw Z()}get left(){throw Z()}get right(){throw Z()}copy(e,t,r,s,i){return this}insert(e,t,r){return new ct(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class be{constructor(e){this.comparator=e,this.data=new Re(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Sd(this.data.getIterator())}getIteratorFrom(e){return new Sd(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof be)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new be(this.comparator);return t.data=e,t}}class Sd{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}function Wr(n){return n.hasNext()?n.getNext():void 0}/**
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
 */class St{constructor(e){this.fields=e,e.sort(Oe.comparator)}static empty(){return new St([])}unionWith(e){let t=new be(Oe.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new St(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return ls(this.fields,e.fields,((t,r)=>t.isEqual(r)))}}/**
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
 */class Sp extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class He{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Sp("Invalid base64 string: "+i):i}})(e);return new He(t)}static fromUint8Array(e){const t=(function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i})(e);return new He(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ae(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}He.EMPTY_BYTE_STRING=new He("");const WT=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function yn(n){if(te(!!n),typeof n=="string"){let e=0;const t=WT.exec(n);if(te(!!t),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:ke(n.seconds),nanos:ke(n.nanos)}}function ke(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Jn(n){return typeof n=="string"?He.fromBase64String(n):He.fromUint8Array(n)}/**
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
 */function Fl(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="server_timestamp"}function Ul(n){const e=n.mapValue.fields.__previous_value__;return Fl(e)?Ul(e):e}function Pi(n){const e=yn(n.mapValue.fields.__local_write_time__.timestampValue);return new De(e.seconds,e.nanos)}/**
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
 */class HT{constructor(e,t,r,s,i,o,c,l,u){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=u}}class Cr{constructor(e,t){this.projectId=e,this.database=t||"(default)"}static empty(){return new Cr("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof Cr&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const qn={mapValue:{fields:{__type__:{stringValue:"__max__"}}}},Mo={nullValue:"NULL_VALUE"};function Nr(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Fl(n)?4:Rp(n)?9007199254740991:Aa(n)?10:11:Z()}function sn(n,e){if(n===e)return!0;const t=Nr(n);if(t!==Nr(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Pi(n).isEqual(Pi(e));case 3:return(function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=yn(s.timestampValue),c=yn(i.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(s,i){return Jn(s.bytesValue).isEqual(Jn(i.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(s,i){return ke(s.geoPointValue.latitude)===ke(i.geoPointValue.latitude)&&ke(s.geoPointValue.longitude)===ke(i.geoPointValue.longitude)})(n,e);case 2:return(function(s,i){if("integerValue"in s&&"integerValue"in i)return ke(s.integerValue)===ke(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=ke(s.doubleValue),c=ke(i.doubleValue);return o===c?Ri(o)===Ri(c):isNaN(o)&&isNaN(c)}return!1})(n,e);case 9:return ls(n.arrayValue.values||[],e.arrayValue.values||[],sn);case 10:case 11:return(function(s,i){const o=s.mapValue.fields||{},c=i.mapValue.fields||{};if(Ad(o)!==Ad(c))return!1;for(const l in o)if(o.hasOwnProperty(l)&&(c[l]===void 0||!sn(o[l],c[l])))return!1;return!0})(n,e);default:return Z()}}function Ci(n,e){return(n.values||[]).find((t=>sn(t,e)))!==void 0}function Yn(n,e){if(n===e)return 0;const t=Nr(n),r=Nr(e);if(t!==r)return ae(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return ae(n.booleanValue,e.booleanValue);case 2:return(function(i,o){const c=ke(i.integerValue||i.doubleValue),l=ke(o.integerValue||o.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1})(n,e);case 3:return Rd(n.timestampValue,e.timestampValue);case 4:return Rd(Pi(n),Pi(e));case 5:return ae(n.stringValue,e.stringValue);case 6:return(function(i,o){const c=Jn(i),l=Jn(o);return c.compareTo(l)})(n.bytesValue,e.bytesValue);case 7:return(function(i,o){const c=i.split("/"),l=o.split("/");for(let u=0;u<c.length&&u<l.length;u++){const d=ae(c[u],l[u]);if(d!==0)return d}return ae(c.length,l.length)})(n.referenceValue,e.referenceValue);case 8:return(function(i,o){const c=ae(ke(i.latitude),ke(o.latitude));return c!==0?c:ae(ke(i.longitude),ke(o.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Pd(n.arrayValue,e.arrayValue);case 10:return(function(i,o){var c,l,u,d;const m=i.fields||{},g=o.fields||{},_=(c=m.value)===null||c===void 0?void 0:c.arrayValue,v=(l=g.value)===null||l===void 0?void 0:l.arrayValue,A=ae(((u=_==null?void 0:_.values)===null||u===void 0?void 0:u.length)||0,((d=v==null?void 0:v.values)===null||d===void 0?void 0:d.length)||0);return A!==0?A:Pd(_,v)})(n.mapValue,e.mapValue);case 11:return(function(i,o){if(i===qn.mapValue&&o===qn.mapValue)return 0;if(i===qn.mapValue)return 1;if(o===qn.mapValue)return-1;const c=i.fields||{},l=Object.keys(c),u=o.fields||{},d=Object.keys(u);l.sort(),d.sort();for(let m=0;m<l.length&&m<d.length;++m){const g=ae(l[m],d[m]);if(g!==0)return g;const _=Yn(c[l[m]],u[d[m]]);if(_!==0)return _}return ae(l.length,d.length)})(n.mapValue,e.mapValue);default:throw Z()}}function Rd(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return ae(n,e);const t=yn(n),r=yn(e),s=ae(t.seconds,r.seconds);return s!==0?s:ae(t.nanos,r.nanos)}function Pd(n,e){const t=n.values||[],r=e.values||[];for(let s=0;s<t.length&&s<r.length;++s){const i=Yn(t[s],r[s]);if(i)return i}return ae(t.length,r.length)}function us(n){return Hc(n)}function Hc(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const r=yn(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Jn(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return H.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",s=!0;for(const i of t.values||[])s?s=!1:r+=",",r+=Hc(i);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){const r=Object.keys(t.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${Hc(t.fields[o])}`;return s+"}"})(n.mapValue):Z()}function Ni(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Qc(n){return!!n&&"integerValue"in n}function ki(n){return!!n&&"arrayValue"in n}function Cd(n){return!!n&&"nullValue"in n}function Nd(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Lo(n){return!!n&&"mapValue"in n}function Aa(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="__vector__"}function di(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return Fr(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=di(r))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=di(n.arrayValue.values[t]);return e}return Object.assign({},n)}function Rp(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}const Pp={mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{}}}}};function QT(n){return"nullValue"in n?Mo:"booleanValue"in n?{booleanValue:!1}:"integerValue"in n||"doubleValue"in n?{doubleValue:NaN}:"timestampValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in n?{stringValue:""}:"bytesValue"in n?{bytesValue:""}:"referenceValue"in n?Ni(Cr.empty(),H.empty()):"geoPointValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in n?{arrayValue:{}}:"mapValue"in n?Aa(n)?Pp:{mapValue:{}}:Z()}function JT(n){return"nullValue"in n?{booleanValue:!1}:"booleanValue"in n?{doubleValue:NaN}:"integerValue"in n||"doubleValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in n?{stringValue:""}:"stringValue"in n?{bytesValue:""}:"bytesValue"in n?Ni(Cr.empty(),H.empty()):"referenceValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in n?{arrayValue:{}}:"arrayValue"in n?Pp:"mapValue"in n?Aa(n)?{mapValue:{}}:qn:Z()}function kd(n,e){const t=Yn(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?-1:!n.inclusive&&e.inclusive?1:0}function Dd(n,e){const t=Yn(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?1:!n.inclusive&&e.inclusive?-1:0}/**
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
 */class gt{constructor(e){this.value=e}static empty(){return new gt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Lo(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=di(t)}setAll(e){let t=Oe.emptyPath(),r={},s=[];e.forEach(((o,c)=>{if(!t.isImmediateParentOf(c)){const l=this.getFieldsMap(t);this.applyChanges(l,r,s),r={},s=[],t=c.popLast()}o?r[c.lastSegment()]=di(o):s.push(c.lastSegment())}));const i=this.getFieldsMap(t);this.applyChanges(i,r,s)}delete(e){const t=this.field(e.popLast());Lo(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return sn(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=t.mapValue.fields[e.get(r)];Lo(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,r){Fr(t,((s,i)=>e[s]=i));for(const s of r)delete e[s]}clone(){return new gt(di(this.value))}}function Cp(n){const e=[];return Fr(n.fields,((t,r)=>{const s=new Oe([t]);if(Lo(r)){const i=Cp(r.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)})),new St(e)}/**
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
 */class je{constructor(e,t,r,s,i,o,c){this.key=e,this.documentType=t,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=c}static newInvalidDocument(e){return new je(e,0,ne.min(),ne.min(),ne.min(),gt.empty(),0)}static newFoundDocument(e,t,r,s){return new je(e,1,t,ne.min(),r,s,0)}static newNoDocument(e,t){return new je(e,2,t,ne.min(),ne.min(),gt.empty(),0)}static newUnknownDocument(e,t){return new je(e,3,t,ne.min(),ne.min(),gt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ne.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=gt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=gt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ne.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof je&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new je(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class hs{constructor(e,t){this.position=e,this.inclusive=t}}function Vd(n,e,t){let r=0;for(let s=0;s<n.position.length;s++){const i=e[s],o=n.position[s];if(i.field.isKeyField()?r=H.comparator(H.fromName(o.referenceValue),t.key):r=Yn(o,t.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function Od(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!sn(n.position[t],e.position[t]))return!1;return!0}/**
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
 */class Di{constructor(e,t="asc"){this.field=e,this.dir=t}}function YT(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */class Np{}class ge extends Np{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new XT(e,t,r):t==="array-contains"?new tb(e,r):t==="in"?new Lp(e,r):t==="not-in"?new nb(e,r):t==="array-contains-any"?new rb(e,r):new ge(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new ZT(e,r):new eb(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&this.matchesComparison(Yn(t,this.value)):t!==null&&Nr(this.value)===Nr(t)&&this.matchesComparison(Yn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Z()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Ee extends Np{constructor(e,t){super(),this.filters=e,this.op=t,this.ae=null}static create(e,t){return new Ee(e,t)}matches(e){return ds(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.ae}getFilters(){return Object.assign([],this.filters)}}function ds(n){return n.op==="and"}function Jc(n){return n.op==="or"}function Bl(n){return kp(n)&&ds(n)}function kp(n){for(const e of n.filters)if(e instanceof Ee)return!1;return!0}function Yc(n){if(n instanceof ge)return n.field.canonicalString()+n.op.toString()+us(n.value);if(Bl(n))return n.filters.map((e=>Yc(e))).join(",");{const e=n.filters.map((t=>Yc(t))).join(",");return`${n.op}(${e})`}}function Dp(n,e){return n instanceof ge?(function(r,s){return s instanceof ge&&r.op===s.op&&r.field.isEqual(s.field)&&sn(r.value,s.value)})(n,e):n instanceof Ee?(function(r,s){return s instanceof Ee&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce(((i,o,c)=>i&&Dp(o,s.filters[c])),!0):!1})(n,e):void Z()}function Vp(n,e){const t=n.filters.concat(e);return Ee.create(t,n.op)}function Op(n){return n instanceof ge?(function(t){return`${t.field.canonicalString()} ${t.op} ${us(t.value)}`})(n):n instanceof Ee?(function(t){return t.op.toString()+" {"+t.getFilters().map(Op).join(" ,")+"}"})(n):"Filter"}class XT extends ge{constructor(e,t,r){super(e,t,r),this.key=H.fromName(r.referenceValue)}matches(e){const t=H.comparator(e.key,this.key);return this.matchesComparison(t)}}class ZT extends ge{constructor(e,t){super(e,"in",t),this.keys=Mp("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class eb extends ge{constructor(e,t){super(e,"not-in",t),this.keys=Mp("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function Mp(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((r=>H.fromName(r.referenceValue)))}class tb extends ge{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return ki(t)&&Ci(t.arrayValue,this.value)}}class Lp extends ge{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Ci(this.value.arrayValue,t)}}class nb extends ge{constructor(e,t){super(e,"not-in",t)}matches(e){if(Ci(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&!Ci(this.value.arrayValue,t)}}class rb extends ge{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!ki(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>Ci(this.value.arrayValue,r)))}}/**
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
 */class sb{constructor(e,t=null,r=[],s=[],i=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=c,this.ue=null}}function Xc(n,e=null,t=[],r=[],s=null,i=null,o=null){return new sb(n,e,t,r,s,i,o)}function kr(n){const e=J(n);if(e.ue===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>Yc(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(i){return i.field.canonicalString()+i.dir})(r))).join(","),xa(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>us(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>us(r))).join(",")),e.ue=t}return e.ue}function $i(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!YT(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Dp(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Od(n.startAt,e.startAt)&&Od(n.endAt,e.endAt)}function ta(n){return H.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}function na(n,e){return n.filters.filter((t=>t instanceof ge&&t.field.isEqual(e)))}function Md(n,e,t){let r=Mo,s=!0;for(const i of na(n,e)){let o=Mo,c=!0;switch(i.op){case"<":case"<=":o=QT(i.value);break;case"==":case"in":case">=":o=i.value;break;case">":o=i.value,c=!1;break;case"!=":case"not-in":o=Mo}kd({value:r,inclusive:s},{value:o,inclusive:c})<0&&(r=o,s=c)}if(t!==null){for(let i=0;i<n.orderBy.length;++i)if(n.orderBy[i].field.isEqual(e)){const o=t.position[i];kd({value:r,inclusive:s},{value:o,inclusive:t.inclusive})<0&&(r=o,s=t.inclusive);break}}return{value:r,inclusive:s}}function Ld(n,e,t){let r=qn,s=!0;for(const i of na(n,e)){let o=qn,c=!0;switch(i.op){case">=":case">":o=JT(i.value),c=!1;break;case"==":case"in":case"<=":o=i.value;break;case"<":o=i.value,c=!1;break;case"!=":case"not-in":o=qn}Dd({value:r,inclusive:s},{value:o,inclusive:c})>0&&(r=o,s=c)}if(t!==null){for(let i=0;i<n.orderBy.length;++i)if(n.orderBy[i].field.isEqual(e)){const o=t.position[i];Dd({value:r,inclusive:s},{value:o,inclusive:t.inclusive})>0&&(r=o,s=t.inclusive);break}}return{value:r,inclusive:s}}/**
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
 */class Rs{constructor(e,t=null,r=[],s=[],i=null,o="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=c,this.endAt=l,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}}function jp(n,e,t,r,s,i,o,c){return new Rs(n,e,t,r,s,i,o,c)}function qi(n){return new Rs(n)}function jd(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Fp(n){return n.collectionGroup!==null}function fi(n){const e=J(n);if(e.ce===null){e.ce=[];const t=new Set;for(const i of e.explicitOrderBy)e.ce.push(i),t.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new be(Oe.comparator);return o.filters.forEach((l=>{l.getFlattenedFilters().forEach((u=>{u.isInequality()&&(c=c.add(u.field))}))})),c})(e).forEach((i=>{t.has(i.canonicalString())||i.isKeyField()||e.ce.push(new Di(i,r))})),t.has(Oe.keyField().canonicalString())||e.ce.push(new Di(Oe.keyField(),r))}return e.ce}function Ot(n){const e=J(n);return e.le||(e.le=Up(e,fi(n))),e.le}function ib(n){const e=J(n);return e.he||(e.he=Up(e,n.explicitOrderBy)),e.he}function Up(n,e){if(n.limitType==="F")return Xc(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((s=>{const i=s.dir==="desc"?"asc":"desc";return new Di(s.field,i)}));const t=n.endAt?new hs(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new hs(n.startAt.position,n.startAt.inclusive):null;return Xc(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Zc(n,e){const t=n.filters.concat([e]);return new Rs(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function ra(n,e,t){return new Rs(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Sa(n,e){return $i(Ot(n),Ot(e))&&n.limitType===e.limitType}function Bp(n){return`${kr(Ot(n))}|lt:${n.limitType}`}function es(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((s=>Op(s))).join(", ")}]`),xa(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((s=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(s))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((s=>us(s))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((s=>us(s))).join(",")),`Target(${r})`})(Ot(n))}; limitType=${n.limitType})`}function zi(n,e){return e.isFoundDocument()&&(function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):H.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)})(n,e)&&(function(r,s){for(const i of fi(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0})(n,e)&&(function(r,s){return!(r.startAt&&!(function(o,c,l){const u=Vd(o,c,l);return o.inclusive?u<=0:u<0})(r.startAt,fi(r),s)||r.endAt&&!(function(o,c,l){const u=Vd(o,c,l);return o.inclusive?u>=0:u>0})(r.endAt,fi(r),s))})(n,e)}function $p(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function qp(n){return(e,t)=>{let r=!1;for(const s of fi(n)){const i=ob(s,e,t);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function ob(n,e,t){const r=n.field.isKeyField()?H.comparator(e.key,t.key):(function(i,o,c){const l=o.data.field(i),u=c.data.field(i);return l!==null&&u!==null?Yn(l,u):Z()})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return Z()}}/**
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
 */class rr{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[t]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Fr(this.inner,((t,r)=>{for(const[s,i]of r)e(s,i)}))}isEmpty(){return Ap(this.inner)}size(){return this.innerSize}}/**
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
 */const ab=new Re(H.comparator);function kt(){return ab}const zp=new Re(H.comparator);function oi(...n){let e=zp;for(const t of n)e=e.insert(t.key,t);return e}function Gp(n){let e=zp;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function Zt(){return mi()}function Kp(){return mi()}function mi(){return new rr((n=>n.toString()),((n,e)=>n.isEqual(e)))}const cb=new Re(H.comparator),lb=new be(H.comparator);function fe(...n){let e=lb;for(const t of n)e=e.add(t);return e}const ub=new be(ae);function $l(){return ub}/**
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
 */function ql(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Ri(e)?"-0":e}}function Wp(n){return{integerValue:""+n}}function Hp(n,e){return Ip(e)?Wp(e):ql(n,e)}/**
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
 */class Ra{constructor(){this._=void 0}}function hb(n,e,t){return n instanceof fs?(function(s,i){const o={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Fl(i)&&(i=Ul(i)),i&&(o.fields.__previous_value__=i),{mapValue:o}})(t,e):n instanceof ms?Jp(n,e):n instanceof ps?Yp(n,e):(function(s,i){const o=Qp(s,i),c=Fd(o)+Fd(s.Pe);return Qc(o)&&Qc(s.Pe)?Wp(c):ql(s.serializer,c)})(n,e)}function db(n,e,t){return n instanceof ms?Jp(n,e):n instanceof ps?Yp(n,e):t}function Qp(n,e){return n instanceof gs?(function(r){return Qc(r)||(function(i){return!!i&&"doubleValue"in i})(r)})(e)?e:{integerValue:0}:null}class fs extends Ra{}class ms extends Ra{constructor(e){super(),this.elements=e}}function Jp(n,e){const t=Xp(e);for(const r of n.elements)t.some((s=>sn(s,r)))||t.push(r);return{arrayValue:{values:t}}}class ps extends Ra{constructor(e){super(),this.elements=e}}function Yp(n,e){let t=Xp(e);for(const r of n.elements)t=t.filter((s=>!sn(s,r)));return{arrayValue:{values:t}}}class gs extends Ra{constructor(e,t){super(),this.serializer=e,this.Pe=t}}function Fd(n){return ke(n.integerValue||n.doubleValue)}function Xp(n){return ki(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */class zl{constructor(e,t){this.field=e,this.transform=t}}function fb(n,e){return n.field.isEqual(e.field)&&(function(r,s){return r instanceof ms&&s instanceof ms||r instanceof ps&&s instanceof ps?ls(r.elements,s.elements,sn):r instanceof gs&&s instanceof gs?sn(r.Pe,s.Pe):r instanceof fs&&s instanceof fs})(n.transform,e.transform)}class mb{constructor(e,t){this.version=e,this.transformResults=t}}class tt{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new tt}static exists(e){return new tt(void 0,e)}static updateTime(e){return new tt(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function jo(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Pa{}function Zp(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Gi(n.key,tt.none()):new Ps(n.key,n.data,tt.none());{const t=n.data,r=gt.empty();let s=new be(Oe.comparator);for(let i of e.fields)if(!s.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new In(n.key,r,new St(s.toArray()),tt.none())}}function pb(n,e,t){n instanceof Ps?(function(s,i,o){const c=s.value.clone(),l=Bd(s.fieldTransforms,i,o.transformResults);c.setAll(l),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()})(n,e,t):n instanceof In?(function(s,i,o){if(!jo(s.precondition,i))return void i.convertToUnknownDocument(o.version);const c=Bd(s.fieldTransforms,i,o.transformResults),l=i.data;l.setAll(eg(s)),l.setAll(c),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()})(n,e,t):(function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,t)}function pi(n,e,t,r){return n instanceof Ps?(function(i,o,c,l){if(!jo(i.precondition,o))return c;const u=i.value.clone(),d=$d(i.fieldTransforms,l,o);return u.setAll(d),o.convertToFoundDocument(o.version,u).setHasLocalMutations(),null})(n,e,t,r):n instanceof In?(function(i,o,c,l){if(!jo(i.precondition,o))return c;const u=$d(i.fieldTransforms,l,o),d=o.data;return d.setAll(eg(i)),d.setAll(u),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((m=>m.field)))})(n,e,t,r):(function(i,o,c){return jo(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c})(n,e,t)}function gb(n,e){let t=null;for(const r of n.fieldTransforms){const s=e.data.field(r.field),i=Qp(r.transform,s||null);i!=null&&(t===null&&(t=gt.empty()),t.set(r.field,i))}return t||null}function Ud(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&ls(r,s,((i,o)=>fb(i,o)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class Ps extends Pa{constructor(e,t,r,s=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class In extends Pa{constructor(e,t,r,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function eg(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const r=n.data.field(t);e.set(t,r)}})),e}function Bd(n,e,t){const r=new Map;te(n.length===t.length);for(let s=0;s<t.length;s++){const i=n[s],o=i.transform,c=e.data.field(i.field);r.set(i.field,db(o,c,t[s]))}return r}function $d(n,e,t){const r=new Map;for(const s of n){const i=s.transform,o=t.data.field(s.field);r.set(s.field,hb(i,o,e))}return r}class Gi extends Pa{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class tg extends Pa{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class Gl{constructor(e,t,r,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,t){const r=t.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&pb(i,e,r[s])}}applyToLocalView(e,t){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(t=pi(r,e,t,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(t=pi(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const r=Kp();return this.mutations.forEach((s=>{const i=e.get(s.key),o=i.overlayedDocument;let c=this.applyToLocalView(o,i.mutatedFields);c=t.has(s.key)?null:c;const l=Zp(o,c);l!==null&&r.set(s.key,l),o.isValidDocument()||o.convertToNoDocument(ne.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),fe())}isEqual(e){return this.batchId===e.batchId&&ls(this.mutations,e.mutations,((t,r)=>Ud(t,r)))&&ls(this.baseMutations,e.baseMutations,((t,r)=>Ud(t,r)))}}class Kl{constructor(e,t,r,s){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=s}static from(e,t,r){te(e.mutations.length===r.length);let s=(function(){return cb})();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new Kl(e,t,r,s)}}/**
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
 */class Wl{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class _b{constructor(e,t,r){this.alias=e,this.aggregateType=t,this.fieldPath=r}}/**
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
 */class yb{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var Ye,_e;function vb(n){switch(n){default:return Z();case j.CANCELLED:case j.UNKNOWN:case j.DEADLINE_EXCEEDED:case j.RESOURCE_EXHAUSTED:case j.INTERNAL:case j.UNAVAILABLE:case j.UNAUTHENTICATED:return!1;case j.INVALID_ARGUMENT:case j.NOT_FOUND:case j.ALREADY_EXISTS:case j.PERMISSION_DENIED:case j.FAILED_PRECONDITION:case j.ABORTED:case j.OUT_OF_RANGE:case j.UNIMPLEMENTED:case j.DATA_LOSS:return!0}}function ng(n){if(n===void 0)return Ge("GRPC error has no .code"),j.UNKNOWN;switch(n){case Ye.OK:return j.OK;case Ye.CANCELLED:return j.CANCELLED;case Ye.UNKNOWN:return j.UNKNOWN;case Ye.DEADLINE_EXCEEDED:return j.DEADLINE_EXCEEDED;case Ye.RESOURCE_EXHAUSTED:return j.RESOURCE_EXHAUSTED;case Ye.INTERNAL:return j.INTERNAL;case Ye.UNAVAILABLE:return j.UNAVAILABLE;case Ye.UNAUTHENTICATED:return j.UNAUTHENTICATED;case Ye.INVALID_ARGUMENT:return j.INVALID_ARGUMENT;case Ye.NOT_FOUND:return j.NOT_FOUND;case Ye.ALREADY_EXISTS:return j.ALREADY_EXISTS;case Ye.PERMISSION_DENIED:return j.PERMISSION_DENIED;case Ye.FAILED_PRECONDITION:return j.FAILED_PRECONDITION;case Ye.ABORTED:return j.ABORTED;case Ye.OUT_OF_RANGE:return j.OUT_OF_RANGE;case Ye.UNIMPLEMENTED:return j.UNIMPLEMENTED;case Ye.DATA_LOSS:return j.DATA_LOSS;default:return Z()}}(_e=Ye||(Ye={}))[_e.OK=0]="OK",_e[_e.CANCELLED=1]="CANCELLED",_e[_e.UNKNOWN=2]="UNKNOWN",_e[_e.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",_e[_e.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",_e[_e.NOT_FOUND=5]="NOT_FOUND",_e[_e.ALREADY_EXISTS=6]="ALREADY_EXISTS",_e[_e.PERMISSION_DENIED=7]="PERMISSION_DENIED",_e[_e.UNAUTHENTICATED=16]="UNAUTHENTICATED",_e[_e.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",_e[_e.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",_e[_e.ABORTED=10]="ABORTED",_e[_e.OUT_OF_RANGE=11]="OUT_OF_RANGE",_e[_e.UNIMPLEMENTED=12]="UNIMPLEMENTED",_e[_e.INTERNAL=13]="INTERNAL",_e[_e.UNAVAILABLE=14]="UNAVAILABLE",_e[_e.DATA_LOSS=15]="DATA_LOSS";/**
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
 */function wb(){return new TextEncoder}/**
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
 */const Ib=new Ir([4294967295,4294967295],0);function qd(n){const e=wb().encode(n),t=new cp;return t.update(e),new Uint8Array(t.digest())}function zd(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Ir([t,r],0),new Ir([s,i],0)]}class Hl{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new ai(`Invalid padding: ${t}`);if(r<0)throw new ai(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new ai(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new ai(`Invalid padding when bitmap length is 0: ${t}`);this.Ie=8*e.length-t,this.Te=Ir.fromNumber(this.Ie)}Ee(e,t,r){let s=e.add(t.multiply(Ir.fromNumber(r)));return s.compare(Ib)===1&&(s=new Ir([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Te).toNumber()}de(e){return(this.bitmap[Math.floor(e/8)]&1<<e%8)!=0}mightContain(e){if(this.Ie===0)return!1;const t=qd(e),[r,s]=zd(t);for(let i=0;i<this.hashCount;i++){const o=this.Ee(r,s,i);if(!this.de(o))return!1}return!0}static create(e,t,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new Hl(i,s,t);return r.forEach((c=>o.insert(c))),o}insert(e){if(this.Ie===0)return;const t=qd(e),[r,s]=zd(t);for(let i=0;i<this.hashCount;i++){const o=this.Ee(r,s,i);this.Ae(o)}}Ae(e){const t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}}class ai extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class Ki{constructor(e,t,r,s,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,r){const s=new Map;return s.set(e,Wi.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new Ki(ne.min(),s,new Re(ae),kt(),fe())}}class Wi{constructor(e,t,r,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new Wi(r,t,fe(),fe(),fe())}}/**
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
 */class Fo{constructor(e,t,r,s){this.Re=e,this.removedTargetIds=t,this.key=r,this.Ve=s}}class rg{constructor(e,t){this.targetId=e,this.me=t}}class sg{constructor(e,t,r=He.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=s}}class Gd{constructor(){this.fe=0,this.ge=Wd(),this.pe=He.EMPTY_BYTE_STRING,this.ye=!1,this.we=!0}get current(){return this.ye}get resumeToken(){return this.pe}get Se(){return this.fe!==0}get be(){return this.we}De(e){e.approximateByteSize()>0&&(this.we=!0,this.pe=e)}ve(){let e=fe(),t=fe(),r=fe();return this.ge.forEach(((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:r=r.add(s);break;default:Z()}})),new Wi(this.pe,this.ye,e,t,r)}Ce(){this.we=!1,this.ge=Wd()}Fe(e,t){this.we=!0,this.ge=this.ge.insert(e,t)}Me(e){this.we=!0,this.ge=this.ge.remove(e)}xe(){this.fe+=1}Oe(){this.fe-=1,te(this.fe>=0)}Ne(){this.we=!0,this.ye=!0}}class Eb{constructor(e){this.Le=e,this.Be=new Map,this.ke=kt(),this.qe=Kd(),this.Qe=new Re(ae)}Ke(e){for(const t of e.Re)e.Ve&&e.Ve.isFoundDocument()?this.$e(t,e.Ve):this.Ue(t,e.key,e.Ve);for(const t of e.removedTargetIds)this.Ue(t,e.key,e.Ve)}We(e){this.forEachTarget(e,(t=>{const r=this.Ge(t);switch(e.state){case 0:this.ze(t)&&r.De(e.resumeToken);break;case 1:r.Oe(),r.Se||r.Ce(),r.De(e.resumeToken);break;case 2:r.Oe(),r.Se||this.removeTarget(t);break;case 3:this.ze(t)&&(r.Ne(),r.De(e.resumeToken));break;case 4:this.ze(t)&&(this.je(t),r.De(e.resumeToken));break;default:Z()}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Be.forEach(((r,s)=>{this.ze(s)&&t(s)}))}He(e){const t=e.targetId,r=e.me.count,s=this.Je(t);if(s){const i=s.target;if(ta(i))if(r===0){const o=new H(i.path);this.Ue(t,o,je.newNoDocument(o,ne.min()))}else te(r===1);else{const o=this.Ye(t);if(o!==r){const c=this.Ze(e),l=c?this.Xe(c,e,o):1;if(l!==0){this.je(t);const u=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Qe=this.Qe.insert(t,u)}}}}}Ze(e){const t=e.me.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=t;let o,c;try{o=Jn(r).toUint8Array()}catch(l){if(l instanceof Sp)return xi("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new Hl(o,s,i)}catch(l){return xi(l instanceof ai?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.Ie===0?null:c}Xe(e,t,r){return t.me.count===r-this.nt(e,t.targetId)?0:2}nt(e,t){const r=this.Le.getRemoteKeysForTarget(t);let s=0;return r.forEach((i=>{const o=this.Le.tt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.Ue(t,i,null),s++)})),s}rt(e){const t=new Map;this.Be.forEach(((i,o)=>{const c=this.Je(o);if(c){if(i.current&&ta(c.target)){const l=new H(c.target.path);this.ke.get(l)!==null||this.it(o,l)||this.Ue(o,l,je.newNoDocument(l,e))}i.be&&(t.set(o,i.ve()),i.Ce())}}));let r=fe();this.qe.forEach(((i,o)=>{let c=!0;o.forEachWhile((l=>{const u=this.Je(l);return!u||u.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(i))})),this.ke.forEach(((i,o)=>o.setReadTime(e)));const s=new Ki(e,t,this.Qe,this.ke,r);return this.ke=kt(),this.qe=Kd(),this.Qe=new Re(ae),s}$e(e,t){if(!this.ze(e))return;const r=this.it(e,t.key)?2:0;this.Ge(e).Fe(t.key,r),this.ke=this.ke.insert(t.key,t),this.qe=this.qe.insert(t.key,this.st(t.key).add(e))}Ue(e,t,r){if(!this.ze(e))return;const s=this.Ge(e);this.it(e,t)?s.Fe(t,1):s.Me(t),this.qe=this.qe.insert(t,this.st(t).delete(e)),r&&(this.ke=this.ke.insert(t,r))}removeTarget(e){this.Be.delete(e)}Ye(e){const t=this.Ge(e).ve();return this.Le.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}xe(e){this.Ge(e).xe()}Ge(e){let t=this.Be.get(e);return t||(t=new Gd,this.Be.set(e,t)),t}st(e){let t=this.qe.get(e);return t||(t=new be(ae),this.qe=this.qe.insert(e,t)),t}ze(e){const t=this.Je(e)!==null;return t||B("WatchChangeAggregator","Detected inactive target",e),t}Je(e){const t=this.Be.get(e);return t&&t.Se?null:this.Le.ot(e)}je(e){this.Be.set(e,new Gd),this.Le.getRemoteKeysForTarget(e).forEach((t=>{this.Ue(e,t,null)}))}it(e,t){return this.Le.getRemoteKeysForTarget(e).has(t)}}function Kd(){return new Re(H.comparator)}function Wd(){return new Re(H.comparator)}const Tb={asc:"ASCENDING",desc:"DESCENDING"},bb={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},xb={and:"AND",or:"OR"};class Ab{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function el(n,e){return n.useProto3Json||xa(e)?e:{value:e}}function _s(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function ig(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function Sb(n,e){return _s(n,e.toTimestamp())}function Tt(n){return te(!!n),ne.fromTimestamp((function(t){const r=yn(t);return new De(r.seconds,r.nanos)})(n))}function Ql(n,e){return tl(n,e).canonicalString()}function tl(n,e){const t=(function(s){return new Ie(["projects",s.projectId,"databases",s.database])})(n).child("documents");return e===void 0?t:t.child(e)}function og(n){const e=Ie.fromString(n);return te(mg(e)),e}function sa(n,e){return Ql(n.databaseId,e.path)}function Er(n,e){const t=og(e);if(t.get(1)!==n.databaseId.projectId)throw new q(j.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new q(j.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new H(lg(t))}function ag(n,e){return Ql(n.databaseId,e)}function cg(n){const e=og(n);return e.length===4?Ie.emptyPath():lg(e)}function nl(n){return new Ie(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function lg(n){return te(n.length>4&&n.get(4)==="documents"),n.popFirst(5)}function Hd(n,e,t){return{name:sa(n,e),fields:t.value.mapValue.fields}}function Rb(n,e,t){const r=Er(n,e.name),s=Tt(e.updateTime),i=e.createTime?Tt(e.createTime):ne.min(),o=new gt({mapValue:{fields:e.fields}}),c=je.newFoundDocument(r,s,i,o);return t&&c.setHasCommittedMutations(),t?c.setHasCommittedMutations():c}function Pb(n,e){let t;if("targetChange"in e){e.targetChange;const r=(function(u){return u==="NO_CHANGE"?0:u==="ADD"?1:u==="REMOVE"?2:u==="CURRENT"?3:u==="RESET"?4:Z()})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(u,d){return u.useProto3Json?(te(d===void 0||typeof d=="string"),He.fromBase64String(d||"")):(te(d===void 0||d instanceof Buffer||d instanceof Uint8Array),He.fromUint8Array(d||new Uint8Array))})(n,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&(function(u){const d=u.code===void 0?j.UNKNOWN:ng(u.code);return new q(d,u.message||"")})(o);t=new sg(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=Er(n,r.document.name),i=Tt(r.document.updateTime),o=r.document.createTime?Tt(r.document.createTime):ne.min(),c=new gt({mapValue:{fields:r.document.fields}}),l=je.newFoundDocument(s,i,o,c),u=r.targetIds||[],d=r.removedTargetIds||[];t=new Fo(u,d,l.key,l)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=Er(n,r.document),i=r.readTime?Tt(r.readTime):ne.min(),o=je.newNoDocument(s,i),c=r.removedTargetIds||[];t=new Fo([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=Er(n,r.document),i=r.removedTargetIds||[];t=new Fo([],i,s,null)}else{if(!("filter"in e))return Z();{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new yb(s,i),c=r.targetId;t=new rg(c,o)}}return t}function ia(n,e){let t;if(e instanceof Ps)t={update:Hd(n,e.key,e.value)};else if(e instanceof Gi)t={delete:sa(n,e.key)};else if(e instanceof In)t={update:Hd(n,e.key,e.data),updateMask:Mb(e.fieldMask)};else{if(!(e instanceof tg))return Z();t={verify:sa(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(i,o){const c=o.transform;if(c instanceof fs)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof ms)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof ps)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof gs)return{fieldPath:o.field.canonicalString(),increment:c.Pe};throw Z()})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:Sb(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:Z()})(n,e.precondition)),t}function rl(n,e){const t=e.currentDocument?(function(i){return i.updateTime!==void 0?tt.updateTime(Tt(i.updateTime)):i.exists!==void 0?tt.exists(i.exists):tt.none()})(e.currentDocument):tt.none(),r=e.updateTransforms?e.updateTransforms.map((s=>(function(o,c){let l=null;if("setToServerValue"in c)te(c.setToServerValue==="REQUEST_TIME"),l=new fs;else if("appendMissingElements"in c){const d=c.appendMissingElements.values||[];l=new ms(d)}else if("removeAllFromArray"in c){const d=c.removeAllFromArray.values||[];l=new ps(d)}else"increment"in c?l=new gs(o,c.increment):Z();const u=Oe.fromServerFormat(c.fieldPath);return new zl(u,l)})(n,s))):[];if(e.update){e.update.name;const s=Er(n,e.update.name),i=new gt({mapValue:{fields:e.update.fields}});if(e.updateMask){const o=(function(l){const u=l.fieldPaths||[];return new St(u.map((d=>Oe.fromServerFormat(d))))})(e.updateMask);return new In(s,i,o,t,r)}return new Ps(s,i,t,r)}if(e.delete){const s=Er(n,e.delete);return new Gi(s,t)}if(e.verify){const s=Er(n,e.verify);return new tg(s,t)}return Z()}function Cb(n,e){return n&&n.length>0?(te(e!==void 0),n.map((t=>(function(s,i){let o=s.updateTime?Tt(s.updateTime):Tt(i);return o.isEqual(ne.min())&&(o=Tt(i)),new mb(o,s.transformResults||[])})(t,e)))):[]}function ug(n,e){return{documents:[ag(n,e.path)]}}function Jl(n,e){const t={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=ag(n,s);const i=(function(u){if(u.length!==0)return fg(Ee.create(u,"and"))})(e.filters);i&&(t.structuredQuery.where=i);const o=(function(u){if(u.length!==0)return u.map((d=>(function(g){return{field:Fn(g.field),direction:Db(g.dir)}})(d)))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);const c=el(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(u){return{before:u.inclusive,values:u.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(u){return{before:!u.inclusive,values:u.position}})(e.endAt)),{_t:t,parent:s}}function Nb(n,e,t,r){const{_t:s,parent:i}=Jl(n,e),o={},c=[];let l=0;return t.forEach((u=>{const d="aggregate_"+l++;o[d]=u.alias,u.aggregateType==="count"?c.push({alias:d,count:{}}):u.aggregateType==="avg"?c.push({alias:d,avg:{field:Fn(u.fieldPath)}}):u.aggregateType==="sum"&&c.push({alias:d,sum:{field:Fn(u.fieldPath)}})})),{request:{structuredAggregationQuery:{aggregations:c,structuredQuery:s.structuredQuery},parent:s.parent},ut:o,parent:i}}function hg(n){let e=cg(n.parent);const t=n.structuredQuery,r=t.from?t.from.length:0;let s=null;if(r>0){te(r===1);const d=t.from[0];d.allDescendants?s=d.collectionId:e=e.child(d.collectionId)}let i=[];t.where&&(i=(function(m){const g=dg(m);return g instanceof Ee&&Bl(g)?g.getFilters():[g]})(t.where));let o=[];t.orderBy&&(o=(function(m){return m.map((g=>(function(v){return new Di(ts(v.field),(function(b){switch(b){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(v.direction))})(g)))})(t.orderBy));let c=null;t.limit&&(c=(function(m){let g;return g=typeof m=="object"?m.value:m,xa(g)?null:g})(t.limit));let l=null;t.startAt&&(l=(function(m){const g=!!m.before,_=m.values||[];return new hs(_,g)})(t.startAt));let u=null;return t.endAt&&(u=(function(m){const g=!m.before,_=m.values||[];return new hs(_,g)})(t.endAt)),jp(e,s,o,i,c,"F",l,u)}function kb(n,e){const t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Z()}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function dg(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const r=ts(t.unaryFilter.field);return ge.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=ts(t.unaryFilter.field);return ge.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=ts(t.unaryFilter.field);return ge.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=ts(t.unaryFilter.field);return ge.create(o,"!=",{nullValue:"NULL_VALUE"});default:return Z()}})(n):n.fieldFilter!==void 0?(function(t){return ge.create(ts(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return Z()}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Ee.create(t.compositeFilter.filters.map((r=>dg(r))),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return Z()}})(t.compositeFilter.op))})(n):Z()}function Db(n){return Tb[n]}function Vb(n){return bb[n]}function Ob(n){return xb[n]}function Fn(n){return{fieldPath:n.canonicalString()}}function ts(n){return Oe.fromServerFormat(n.fieldPath)}function fg(n){return n instanceof ge?(function(t){if(t.op==="=="){if(Nd(t.value))return{unaryFilter:{field:Fn(t.field),op:"IS_NAN"}};if(Cd(t.value))return{unaryFilter:{field:Fn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Nd(t.value))return{unaryFilter:{field:Fn(t.field),op:"IS_NOT_NAN"}};if(Cd(t.value))return{unaryFilter:{field:Fn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Fn(t.field),op:Vb(t.op),value:t.value}}})(n):n instanceof Ee?(function(t){const r=t.getFilters().map((s=>fg(s)));return r.length===1?r[0]:{compositeFilter:{op:Ob(t.op),filters:r}}})(n):Z()}function Mb(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function mg(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class mn{constructor(e,t,r,s,i=ne.min(),o=ne.min(),c=He.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new mn(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new mn(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new mn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new mn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class pg{constructor(e){this.ct=e}}function Lb(n,e){let t;if(e.document)t=Rb(n.ct,e.document,!!e.hasCommittedMutations);else if(e.noDocument){const r=H.fromSegments(e.noDocument.path),s=Vr(e.noDocument.readTime);t=je.newNoDocument(r,s),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return Z();{const r=H.fromSegments(e.unknownDocument.path),s=Vr(e.unknownDocument.version);t=je.newUnknownDocument(r,s)}}return e.readTime&&t.setReadTime((function(s){const i=new De(s[0],s[1]);return ne.fromTimestamp(i)})(e.readTime)),t}function Qd(n,e){const t=e.key,r={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:oa(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())r.document=(function(i,o){return{name:sa(i,o.key),fields:o.data.value.mapValue.fields,updateTime:_s(i,o.version.toTimestamp()),createTime:_s(i,o.createTime.toTimestamp())}})(n.ct,e);else if(e.isNoDocument())r.noDocument={path:t.path.toArray(),readTime:Dr(e.version)};else{if(!e.isUnknownDocument())return Z();r.unknownDocument={path:t.path.toArray(),version:Dr(e.version)}}return r}function oa(n){const e=n.toTimestamp();return[e.seconds,e.nanoseconds]}function Dr(n){const e=n.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Vr(n){const e=new De(n.seconds,n.nanoseconds);return ne.fromTimestamp(e)}function yr(n,e){const t=(e.baseMutations||[]).map((i=>rl(n.ct,i)));for(let i=0;i<e.mutations.length-1;++i){const o=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){const c=e.mutations[i+1];o.updateTransforms=c.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}const r=e.mutations.map((i=>rl(n.ct,i))),s=De.fromMillis(e.localWriteTimeMs);return new Gl(e.batchId,s,t,r)}function ci(n){const e=Vr(n.readTime),t=n.lastLimboFreeSnapshotVersion!==void 0?Vr(n.lastLimboFreeSnapshotVersion):ne.min();let r;return r=(function(i){return i.documents!==void 0})(n.query)?(function(i){return te(i.documents.length===1),Ot(qi(cg(i.documents[0])))})(n.query):(function(i){return Ot(hg(i))})(n.query),new mn(r,n.targetId,"TargetPurposeListen",n.lastListenSequenceNumber,e,t,He.fromBase64String(n.resumeToken))}function gg(n,e){const t=Dr(e.snapshotVersion),r=Dr(e.lastLimboFreeSnapshotVersion);let s;s=ta(e.target)?ug(n.ct,e.target):Jl(n.ct,e.target)._t;const i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:kr(e.target),readTime:t,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:r,query:s}}function _g(n){const e=hg({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?ra(e,e.limit,"L"):e}function mc(n,e){return new Wl(e.largestBatchId,rl(n.ct,e.overlayMutation))}function Jd(n,e){const t=e.path.lastSegment();return[n,Et(e.path.popLast()),t]}function Yd(n,e,t,r){return{indexId:n,uid:e,sequenceNumber:t,readTime:Dr(r.readTime),documentKey:Et(r.documentKey.path),largestBatchId:r.largestBatchId}}/**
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
 */class jb{getBundleMetadata(e,t){return Xd(e).get(t).next((r=>{if(r)return(function(i){return{id:i.bundleId,createTime:Vr(i.createTime),version:i.version}})(r)}))}saveBundleMetadata(e,t){return Xd(e).put((function(s){return{bundleId:s.id,createTime:Dr(Tt(s.createTime)),version:s.version}})(t))}getNamedQuery(e,t){return Zd(e).get(t).next((r=>{if(r)return(function(i){return{name:i.name,query:_g(i.bundledQuery),readTime:Vr(i.readTime)}})(r)}))}saveNamedQuery(e,t){return Zd(e).put((function(s){return{name:s.name,readTime:Dr(Tt(s.readTime)),bundledQuery:s.bundledQuery}})(t))}}function Xd(n){return st(n,"bundles")}function Zd(n){return st(n,"namedQueries")}/**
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
 */class Ca{constructor(e,t){this.serializer=e,this.userId=t}static lt(e,t){const r=t.uid||"";return new Ca(e,r)}getOverlay(e,t){return Qs(e).get(Jd(this.userId,t)).next((r=>r?mc(this.serializer,r):null))}getOverlays(e,t){const r=Zt();return V.forEach(t,(s=>this.getOverlay(e,s).next((i=>{i!==null&&r.set(s,i)})))).next((()=>r))}saveOverlays(e,t,r){const s=[];return r.forEach(((i,o)=>{const c=new Wl(t,o);s.push(this.ht(e,c))})),V.waitFor(s)}removeOverlaysForBatchId(e,t,r){const s=new Set;t.forEach((o=>s.add(Et(o.getCollectionPath()))));const i=[];return s.forEach((o=>{const c=IDBKeyRange.bound([this.userId,o,r],[this.userId,o,r+1],!1,!0);i.push(Qs(e).j("collectionPathOverlayIndex",c))})),V.waitFor(i)}getOverlaysForCollection(e,t,r){const s=Zt(),i=Et(t),o=IDBKeyRange.bound([this.userId,i,r],[this.userId,i,Number.POSITIVE_INFINITY],!0);return Qs(e).U("collectionPathOverlayIndex",o).next((c=>{for(const l of c){const u=mc(this.serializer,l);s.set(u.getKey(),u)}return s}))}getOverlaysForCollectionGroup(e,t,r,s){const i=Zt();let o;const c=IDBKeyRange.bound([this.userId,t,r],[this.userId,t,Number.POSITIVE_INFINITY],!0);return Qs(e).J({index:"collectionGroupOverlayIndex",range:c},((l,u,d)=>{const m=mc(this.serializer,u);i.size()<s||m.largestBatchId===o?(i.set(m.getKey(),m),o=m.largestBatchId):d.done()})).next((()=>i))}ht(e,t){return Qs(e).put((function(s,i,o){const[c,l,u]=Jd(i,o.mutation.key);return{userId:i,collectionPath:l,documentId:u,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:ia(s.ct,o.mutation)}})(this.serializer,this.userId,t))}}function Qs(n){return st(n,"documentOverlays")}/**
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
 */class Fb{Pt(e){return st(e,"globals")}getSessionToken(e){return this.Pt(e).get("sessionToken").next((t=>{const r=t==null?void 0:t.value;return r?He.fromUint8Array(r):He.EMPTY_BYTE_STRING}))}setSessionToken(e,t){return this.Pt(e).put({name:"sessionToken",value:t.toUint8Array()})}}/**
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
 */class vr{constructor(){}It(e,t){this.Tt(e,t),t.Et()}Tt(e,t){if("nullValue"in e)this.dt(t,5);else if("booleanValue"in e)this.dt(t,10),t.At(e.booleanValue?1:0);else if("integerValue"in e)this.dt(t,15),t.At(ke(e.integerValue));else if("doubleValue"in e){const r=ke(e.doubleValue);isNaN(r)?this.dt(t,13):(this.dt(t,15),Ri(r)?t.At(0):t.At(r))}else if("timestampValue"in e){let r=e.timestampValue;this.dt(t,20),typeof r=="string"&&(r=yn(r)),t.Rt(`${r.seconds||""}`),t.At(r.nanos||0)}else if("stringValue"in e)this.Vt(e.stringValue,t),this.ft(t);else if("bytesValue"in e)this.dt(t,30),t.gt(Jn(e.bytesValue)),this.ft(t);else if("referenceValue"in e)this.yt(e.referenceValue,t);else if("geoPointValue"in e){const r=e.geoPointValue;this.dt(t,45),t.At(r.latitude||0),t.At(r.longitude||0)}else"mapValue"in e?Rp(e)?this.dt(t,Number.MAX_SAFE_INTEGER):Aa(e)?this.wt(e.mapValue,t):(this.St(e.mapValue,t),this.ft(t)):"arrayValue"in e?(this.bt(e.arrayValue,t),this.ft(t)):Z()}Vt(e,t){this.dt(t,25),this.Dt(e,t)}Dt(e,t){t.Rt(e)}St(e,t){const r=e.fields||{};this.dt(t,55);for(const s of Object.keys(r))this.Vt(s,t),this.Tt(r[s],t)}wt(e,t){var r,s;const i=e.fields||{};this.dt(t,53);const o="value",c=((s=(r=i[o].arrayValue)===null||r===void 0?void 0:r.values)===null||s===void 0?void 0:s.length)||0;this.dt(t,15),t.At(ke(c)),this.Vt(o,t),this.Tt(i[o],t)}bt(e,t){const r=e.values||[];this.dt(t,50);for(const s of r)this.Tt(s,t)}yt(e,t){this.dt(t,37),H.fromName(e).path.forEach((r=>{this.dt(t,60),this.Dt(r,t)}))}dt(e,t){e.At(t)}ft(e){e.At(2)}}vr.vt=new vr;function Ub(n){if(n===0)return 8;let e=0;return n>>4==0&&(e+=4,n<<=4),n>>6==0&&(e+=2,n<<=2),n>>7==0&&(e+=1),e}function ef(n){const e=64-(function(r){let s=0;for(let i=0;i<8;++i){const o=Ub(255&r[i]);if(s+=o,o!==8)break}return s})(n);return Math.ceil(e/8)}class Bb{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Ct(e){const t=e[Symbol.iterator]();let r=t.next();for(;!r.done;)this.Ft(r.value),r=t.next();this.Mt()}xt(e){const t=e[Symbol.iterator]();let r=t.next();for(;!r.done;)this.Ot(r.value),r=t.next();this.Nt()}Lt(e){for(const t of e){const r=t.charCodeAt(0);if(r<128)this.Ft(r);else if(r<2048)this.Ft(960|r>>>6),this.Ft(128|63&r);else if(t<"\uD800"||"\uDBFF"<t)this.Ft(480|r>>>12),this.Ft(128|63&r>>>6),this.Ft(128|63&r);else{const s=t.codePointAt(0);this.Ft(240|s>>>18),this.Ft(128|63&s>>>12),this.Ft(128|63&s>>>6),this.Ft(128|63&s)}}this.Mt()}Bt(e){for(const t of e){const r=t.charCodeAt(0);if(r<128)this.Ot(r);else if(r<2048)this.Ot(960|r>>>6),this.Ot(128|63&r);else if(t<"\uD800"||"\uDBFF"<t)this.Ot(480|r>>>12),this.Ot(128|63&r>>>6),this.Ot(128|63&r);else{const s=t.codePointAt(0);this.Ot(240|s>>>18),this.Ot(128|63&s>>>12),this.Ot(128|63&s>>>6),this.Ot(128|63&s)}}this.Nt()}kt(e){const t=this.qt(e),r=ef(t);this.Qt(1+r),this.buffer[this.position++]=255&r;for(let s=t.length-r;s<t.length;++s)this.buffer[this.position++]=255&t[s]}Kt(e){const t=this.qt(e),r=ef(t);this.Qt(1+r),this.buffer[this.position++]=~(255&r);for(let s=t.length-r;s<t.length;++s)this.buffer[this.position++]=~(255&t[s])}$t(){this.Ut(255),this.Ut(255)}Wt(){this.Gt(255),this.Gt(255)}reset(){this.position=0}seed(e){this.Qt(e.length),this.buffer.set(e,this.position),this.position+=e.length}zt(){return this.buffer.slice(0,this.position)}qt(e){const t=(function(i){const o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,i,!1),new Uint8Array(o.buffer)})(e),r=(128&t[0])!=0;t[0]^=r?255:128;for(let s=1;s<t.length;++s)t[s]^=r?255:0;return t}Ft(e){const t=255&e;t===0?(this.Ut(0),this.Ut(255)):t===255?(this.Ut(255),this.Ut(0)):this.Ut(t)}Ot(e){const t=255&e;t===0?(this.Gt(0),this.Gt(255)):t===255?(this.Gt(255),this.Gt(0)):this.Gt(e)}Mt(){this.Ut(0),this.Ut(1)}Nt(){this.Gt(0),this.Gt(1)}Ut(e){this.Qt(1),this.buffer[this.position++]=e}Gt(e){this.Qt(1),this.buffer[this.position++]=~e}Qt(e){const t=e+this.position;if(t<=this.buffer.length)return;let r=2*this.buffer.length;r<t&&(r=t);const s=new Uint8Array(r);s.set(this.buffer),this.buffer=s}}class $b{constructor(e){this.jt=e}gt(e){this.jt.Ct(e)}Rt(e){this.jt.Lt(e)}At(e){this.jt.kt(e)}Et(){this.jt.$t()}}class qb{constructor(e){this.jt=e}gt(e){this.jt.xt(e)}Rt(e){this.jt.Bt(e)}At(e){this.jt.Kt(e)}Et(){this.jt.Wt()}}class Js{constructor(){this.jt=new Bb,this.Ht=new $b(this.jt),this.Jt=new qb(this.jt)}seed(e){this.jt.seed(e)}Yt(e){return e===0?this.Ht:this.Jt}zt(){return this.jt.zt()}reset(){this.jt.reset()}}/**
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
 */class wr{constructor(e,t,r,s){this.indexId=e,this.documentKey=t,this.arrayValue=r,this.directionalValue=s}Zt(){const e=this.directionalValue.length,t=e===0||this.directionalValue[e-1]===255?e+1:e,r=new Uint8Array(t);return r.set(this.directionalValue,0),t!==e?r.set([0],this.directionalValue.length):++r[r.length-1],new wr(this.indexId,this.documentKey,this.arrayValue,r)}}function Dn(n,e){let t=n.indexId-e.indexId;return t!==0?t:(t=tf(n.arrayValue,e.arrayValue),t!==0?t:(t=tf(n.directionalValue,e.directionalValue),t!==0?t:H.comparator(n.documentKey,e.documentKey)))}function tf(n,e){for(let t=0;t<n.length&&t<e.length;++t){const r=n[t]-e[t];if(r!==0)return r}return n.length-e.length}/**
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
 */class nf{constructor(e){this.Xt=new be(((t,r)=>Oe.comparator(t.field,r.field))),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.en=e.orderBy,this.tn=[];for(const t of e.filters){const r=t;r.isInequality()?this.Xt=this.Xt.add(r):this.tn.push(r)}}get nn(){return this.Xt.size>1}rn(e){if(te(e.collectionGroup===this.collectionId),this.nn)return!1;const t=Kc(e);if(t!==void 0&&!this.sn(t))return!1;const r=gr(e);let s=new Set,i=0,o=0;for(;i<r.length&&this.sn(r[i]);++i)s=s.add(r[i].fieldPath.canonicalString());if(i===r.length)return!0;if(this.Xt.size>0){const c=this.Xt.getIterator().getNext();if(!s.has(c.field.canonicalString())){const l=r[i];if(!this.on(c,l)||!this._n(this.en[o++],l))return!1}++i}for(;i<r.length;++i){const c=r[i];if(o>=this.en.length||!this._n(this.en[o++],c))return!1}return!0}an(){if(this.nn)return null;let e=new be(Oe.comparator);const t=[];for(const r of this.tn)if(!r.field.isKeyField())if(r.op==="array-contains"||r.op==="array-contains-any")t.push(new Vo(r.field,2));else{if(e.has(r.field))continue;e=e.add(r.field),t.push(new Vo(r.field,0))}for(const r of this.en)r.field.isKeyField()||e.has(r.field)||(e=e.add(r.field),t.push(new Vo(r.field,r.dir==="asc"?0:1)));return new ea(ea.UNKNOWN_ID,this.collectionId,t,Si.empty())}sn(e){for(const t of this.tn)if(this.on(t,e))return!0;return!1}on(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;const r=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===r}_n(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}}/**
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
 */function yg(n){var e,t;if(te(n instanceof ge||n instanceof Ee),n instanceof ge){if(n instanceof Lp){const s=((t=(e=n.value.arrayValue)===null||e===void 0?void 0:e.values)===null||t===void 0?void 0:t.map((i=>ge.create(n.field,"==",i))))||[];return Ee.create(s,"or")}return n}const r=n.filters.map((s=>yg(s)));return Ee.create(r,n.op)}function zb(n){if(n.getFilters().length===0)return[];const e=ol(yg(n));return te(vg(e)),sl(e)||il(e)?[e]:e.getFilters()}function sl(n){return n instanceof ge}function il(n){return n instanceof Ee&&Bl(n)}function vg(n){return sl(n)||il(n)||(function(t){if(t instanceof Ee&&Jc(t)){for(const r of t.getFilters())if(!sl(r)&&!il(r))return!1;return!0}return!1})(n)}function ol(n){if(te(n instanceof ge||n instanceof Ee),n instanceof ge)return n;if(n.filters.length===1)return ol(n.filters[0]);const e=n.filters.map((r=>ol(r)));let t=Ee.create(e,n.op);return t=aa(t),vg(t)?t:(te(t instanceof Ee),te(ds(t)),te(t.filters.length>1),t.filters.reduce(((r,s)=>Yl(r,s))))}function Yl(n,e){let t;return te(n instanceof ge||n instanceof Ee),te(e instanceof ge||e instanceof Ee),t=n instanceof ge?e instanceof ge?(function(s,i){return Ee.create([s,i],"and")})(n,e):rf(n,e):e instanceof ge?rf(e,n):(function(s,i){if(te(s.filters.length>0&&i.filters.length>0),ds(s)&&ds(i))return Vp(s,i.getFilters());const o=Jc(s)?s:i,c=Jc(s)?i:s,l=o.filters.map((u=>Yl(u,c)));return Ee.create(l,"or")})(n,e),aa(t)}function rf(n,e){if(ds(e))return Vp(e,n.getFilters());{const t=e.filters.map((r=>Yl(n,r)));return Ee.create(t,"or")}}function aa(n){if(te(n instanceof ge||n instanceof Ee),n instanceof ge)return n;const e=n.getFilters();if(e.length===1)return aa(e[0]);if(kp(n))return n;const t=e.map((s=>aa(s))),r=[];return t.forEach((s=>{s instanceof ge?r.push(s):s instanceof Ee&&(s.op===n.op?r.push(...s.filters):r.push(s))})),r.length===1?r[0]:Ee.create(r,n.op)}/**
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
 */class Gb{constructor(){this.un=new Xl}addToCollectionParentIndex(e,t){return this.un.add(t),V.resolve()}getCollectionParents(e,t){return V.resolve(this.un.getEntries(t))}addFieldIndex(e,t){return V.resolve()}deleteFieldIndex(e,t){return V.resolve()}deleteAllFieldIndexes(e){return V.resolve()}createTargetIndexes(e,t){return V.resolve()}getDocumentsMatchingTarget(e,t){return V.resolve(null)}getIndexType(e,t){return V.resolve(0)}getFieldIndexes(e,t){return V.resolve([])}getNextCollectionGroupToUpdate(e){return V.resolve(null)}getMinOffset(e,t){return V.resolve(Lt.min())}getMinOffsetFromCollectionGroup(e,t){return V.resolve(Lt.min())}updateCollectionGroup(e,t,r){return V.resolve()}updateIndexEntries(e,t){return V.resolve()}}class Xl{constructor(){this.index={}}add(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t]||new be(Ie.comparator),i=!s.has(r);return this.index[t]=s.add(r),i}has(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t];return s&&s.has(r)}getEntries(e){return(this.index[e]||new be(Ie.comparator)).toArray()}}/**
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
 */const Io=new Uint8Array(0);class Kb{constructor(e,t){this.databaseId=t,this.cn=new Xl,this.ln=new rr((r=>kr(r)),((r,s)=>$i(r,s))),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.cn.has(t)){const r=t.lastSegment(),s=t.popLast();e.addOnCommittedListener((()=>{this.cn.add(t)}));const i={collectionId:r,parent:Et(s)};return sf(e).put(i)}return V.resolve()}getCollectionParents(e,t){const r=[],s=IDBKeyRange.bound([t,""],[pp(t),""],!1,!0);return sf(e).U(s).next((i=>{for(const o of i){if(o.collectionId!==t)break;r.push(Xt(o.parent))}return r}))}addFieldIndex(e,t){const r=Ys(e),s=(function(c){return{indexId:c.indexId,collectionGroup:c.collectionGroup,fields:c.fields.map((l=>[l.fieldPath.canonicalString(),l.kind]))}})(t);delete s.indexId;const i=r.add(s);if(t.indexState){const o=Qr(e);return i.next((c=>{o.put(Yd(c,this.uid,t.indexState.sequenceNumber,t.indexState.offset))}))}return i.next()}deleteFieldIndex(e,t){const r=Ys(e),s=Qr(e),i=Hr(e);return r.delete(t.indexId).next((()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))).next((()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))))}deleteAllFieldIndexes(e){const t=Ys(e),r=Hr(e),s=Qr(e);return t.j().next((()=>r.j())).next((()=>s.j()))}createTargetIndexes(e,t){return V.forEach(this.hn(t),(r=>this.getIndexType(e,r).next((s=>{if(s===0||s===1){const i=new nf(r).an();if(i!=null)return this.addFieldIndex(e,i)}}))))}getDocumentsMatchingTarget(e,t){const r=Hr(e);let s=!0;const i=new Map;return V.forEach(this.hn(t),(o=>this.Pn(e,o).next((c=>{s&&(s=!!c),i.set(o,c)})))).next((()=>{if(s){let o=fe();const c=[];return V.forEach(i,((l,u)=>{B("IndexedDbIndexManager",`Using index ${(function(F){return`id=${F.indexId}|cg=${F.collectionGroup}|f=${F.fields.map((M=>`${M.fieldPath}:${M.kind}`)).join(",")}`})(l)} to execute ${kr(t)}`);const d=(function(F,M){const O=Kc(M);if(O===void 0)return null;for(const z of na(F,O.fieldPath))switch(z.op){case"array-contains-any":return z.value.arrayValue.values||[];case"array-contains":return[z.value]}return null})(u,l),m=(function(F,M){const O=new Map;for(const z of gr(M))for(const S of na(F,z.fieldPath))switch(S.op){case"==":case"in":O.set(z.fieldPath.canonicalString(),S.value);break;case"not-in":case"!=":return O.set(z.fieldPath.canonicalString(),S.value),Array.from(O.values())}return null})(u,l),g=(function(F,M){const O=[];let z=!0;for(const S of gr(M)){const w=S.kind===0?Md(F,S.fieldPath,F.startAt):Ld(F,S.fieldPath,F.startAt);O.push(w.value),z&&(z=w.inclusive)}return new hs(O,z)})(u,l),_=(function(F,M){const O=[];let z=!0;for(const S of gr(M)){const w=S.kind===0?Ld(F,S.fieldPath,F.endAt):Md(F,S.fieldPath,F.endAt);O.push(w.value),z&&(z=w.inclusive)}return new hs(O,z)})(u,l),v=this.In(l,u,g),A=this.In(l,u,_),b=this.Tn(l,u,m),N=this.En(l.indexId,d,v,g.inclusive,A,_.inclusive,b);return V.forEach(N,(U=>r.G(U,t.limit).next((F=>{F.forEach((M=>{const O=H.fromSegments(M.documentKey);o.has(O)||(o=o.add(O),c.push(O))}))}))))})).next((()=>c))}return V.resolve(null)}))}hn(e){let t=this.ln.get(e);return t||(e.filters.length===0?t=[e]:t=zb(Ee.create(e.filters,"and")).map((r=>Xc(e.path,e.collectionGroup,e.orderBy,r.getFilters(),e.limit,e.startAt,e.endAt))),this.ln.set(e,t),t)}En(e,t,r,s,i,o,c){const l=(t!=null?t.length:1)*Math.max(r.length,i.length),u=l/(t!=null?t.length:1),d=[];for(let m=0;m<l;++m){const g=t?this.dn(t[m/u]):Io,_=this.An(e,g,r[m%u],s),v=this.Rn(e,g,i[m%u],o),A=c.map((b=>this.An(e,g,b,!0)));d.push(...this.createRange(_,v,A))}return d}An(e,t,r,s){const i=new wr(e,H.empty(),t,r);return s?i:i.Zt()}Rn(e,t,r,s){const i=new wr(e,H.empty(),t,r);return s?i.Zt():i}Pn(e,t){const r=new nf(t),s=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,s).next((i=>{let o=null;for(const c of i)r.rn(c)&&(!o||c.fields.length>o.fields.length)&&(o=c);return o}))}getIndexType(e,t){let r=2;const s=this.hn(t);return V.forEach(s,(i=>this.Pn(e,i).next((o=>{o?r!==0&&o.fields.length<(function(l){let u=new be(Oe.comparator),d=!1;for(const m of l.filters)for(const g of m.getFlattenedFilters())g.field.isKeyField()||(g.op==="array-contains"||g.op==="array-contains-any"?d=!0:u=u.add(g.field));for(const m of l.orderBy)m.field.isKeyField()||(u=u.add(m.field));return u.size+(d?1:0)})(i)&&(r=1):r=0})))).next((()=>(function(o){return o.limit!==null})(t)&&s.length>1&&r===2?1:r))}Vn(e,t){const r=new Js;for(const s of gr(e)){const i=t.data.field(s.fieldPath);if(i==null)return null;const o=r.Yt(s.kind);vr.vt.It(i,o)}return r.zt()}dn(e){const t=new Js;return vr.vt.It(e,t.Yt(0)),t.zt()}mn(e,t){const r=new Js;return vr.vt.It(Ni(this.databaseId,t),r.Yt((function(i){const o=gr(i);return o.length===0?0:o[o.length-1].kind})(e))),r.zt()}Tn(e,t,r){if(r===null)return[];let s=[];s.push(new Js);let i=0;for(const o of gr(e)){const c=r[i++];for(const l of s)if(this.fn(t,o.fieldPath)&&ki(c))s=this.gn(s,o,c);else{const u=l.Yt(o.kind);vr.vt.It(c,u)}}return this.pn(s)}In(e,t,r){return this.Tn(e,t,r.position)}pn(e){const t=[];for(let r=0;r<e.length;++r)t[r]=e[r].zt();return t}gn(e,t,r){const s=[...e],i=[];for(const o of r.arrayValue.values||[])for(const c of s){const l=new Js;l.seed(c.zt()),vr.vt.It(o,l.Yt(t.kind)),i.push(l)}return i}fn(e,t){return!!e.filters.find((r=>r instanceof ge&&r.field.isEqual(t)&&(r.op==="in"||r.op==="not-in")))}getFieldIndexes(e,t){const r=Ys(e),s=Qr(e);return(t?r.U("collectionGroupIndex",IDBKeyRange.bound(t,t)):r.U()).next((i=>{const o=[];return V.forEach(i,(c=>s.get([c.indexId,this.uid]).next((l=>{o.push((function(d,m){const g=m?new Si(m.sequenceNumber,new Lt(Vr(m.readTime),new H(Xt(m.documentKey)),m.largestBatchId)):Si.empty(),_=d.fields.map((([v,A])=>new Vo(Oe.fromServerFormat(v),A)));return new ea(d.indexId,d.collectionGroup,_,g)})(c,l))})))).next((()=>o))}))}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next((t=>t.length===0?null:(t.sort(((r,s)=>{const i=r.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:ae(r.collectionGroup,s.collectionGroup)})),t[0].collectionGroup)))}updateCollectionGroup(e,t,r){const s=Ys(e),i=Qr(e);return this.yn(e).next((o=>s.U("collectionGroupIndex",IDBKeyRange.bound(t,t)).next((c=>V.forEach(c,(l=>i.put(Yd(l.indexId,this.uid,o,r))))))))}updateIndexEntries(e,t){const r=new Map;return V.forEach(t,((s,i)=>{const o=r.get(s.collectionGroup);return(o?V.resolve(o):this.getFieldIndexes(e,s.collectionGroup)).next((c=>(r.set(s.collectionGroup,c),V.forEach(c,(l=>this.wn(e,s,l).next((u=>{const d=this.Sn(i,l);return u.isEqual(d)?V.resolve():this.bn(e,i,l,u,d)})))))))}))}Dn(e,t,r,s){return Hr(e).put({indexId:s.indexId,uid:this.uid,arrayValue:s.arrayValue,directionalValue:s.directionalValue,orderedDocumentKey:this.mn(r,t.key),documentKey:t.key.path.toArray()})}vn(e,t,r,s){return Hr(e).delete([s.indexId,this.uid,s.arrayValue,s.directionalValue,this.mn(r,t.key),t.key.path.toArray()])}wn(e,t,r){const s=Hr(e);let i=new be(Dn);return s.J({index:"documentKeyIndex",range:IDBKeyRange.only([r.indexId,this.uid,this.mn(r,t)])},((o,c)=>{i=i.add(new wr(r.indexId,t,c.arrayValue,c.directionalValue))})).next((()=>i))}Sn(e,t){let r=new be(Dn);const s=this.Vn(t,e);if(s==null)return r;const i=Kc(t);if(i!=null){const o=e.data.field(i.fieldPath);if(ki(o))for(const c of o.arrayValue.values||[])r=r.add(new wr(t.indexId,e.key,this.dn(c),s))}else r=r.add(new wr(t.indexId,e.key,Io,s));return r}bn(e,t,r,s,i){B("IndexedDbIndexManager","Updating index entries for document '%s'",t.key);const o=[];return(function(l,u,d,m,g){const _=l.getIterator(),v=u.getIterator();let A=Wr(_),b=Wr(v);for(;A||b;){let N=!1,U=!1;if(A&&b){const F=d(A,b);F<0?U=!0:F>0&&(N=!0)}else A!=null?U=!0:N=!0;N?(m(b),b=Wr(v)):U?(g(A),A=Wr(_)):(A=Wr(_),b=Wr(v))}})(s,i,Dn,(c=>{o.push(this.Dn(e,t,r,c))}),(c=>{o.push(this.vn(e,t,r,c))})),V.waitFor(o)}yn(e){let t=1;return Qr(e).J({index:"sequenceNumberIndex",reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},((r,s,i)=>{i.done(),t=s.sequenceNumber+1})).next((()=>t))}createRange(e,t,r){r=r.sort(((o,c)=>Dn(o,c))).filter(((o,c,l)=>!c||Dn(o,l[c-1])!==0));const s=[];s.push(e);for(const o of r){const c=Dn(o,e),l=Dn(o,t);if(c===0)s[0]=e.Zt();else if(c>0&&l<0)s.push(o),s.push(o.Zt());else if(l>0)break}s.push(t);const i=[];for(let o=0;o<s.length;o+=2){if(this.Cn(s[o],s[o+1]))return[];const c=[s[o].indexId,this.uid,s[o].arrayValue,s[o].directionalValue,Io,[]],l=[s[o+1].indexId,this.uid,s[o+1].arrayValue,s[o+1].directionalValue,Io,[]];i.push(IDBKeyRange.bound(c,l))}return i}Cn(e,t){return Dn(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(of)}getMinOffset(e,t){return V.mapArray(this.hn(t),(r=>this.Pn(e,r).next((s=>s||Z())))).next(of)}}function sf(n){return st(n,"collectionParents")}function Hr(n){return st(n,"indexEntries")}function Ys(n){return st(n,"indexConfiguration")}function Qr(n){return st(n,"indexState")}function of(n){te(n.length!==0);let e=n[0].indexState.offset,t=e.largestBatchId;for(let r=1;r<n.length;r++){const s=n[r].indexState.offset;Ml(s,e)<0&&(e=s),t<s.largestBatchId&&(t=s.largestBatchId)}return new Lt(e.readTime,e.documentKey,t)}/**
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
 */const af={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0};class xt{constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}static withCacheSize(e){return new xt(e,xt.DEFAULT_COLLECTION_PERCENTILE,xt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}}/**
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
 */function wg(n,e,t){const r=n.store("mutations"),s=n.store("documentMutations"),i=[],o=IDBKeyRange.only(t.batchId);let c=0;const l=r.J({range:o},((d,m,g)=>(c++,g.delete())));i.push(l.next((()=>{te(c===1)})));const u=[];for(const d of t.mutations){const m=Ep(e,d.key.path,t.batchId);i.push(s.delete(m)),u.push(d.key)}return V.waitFor(i).next((()=>u))}function ca(n){if(!n)return 0;let e;if(n.document)e=n.document;else if(n.unknownDocument)e=n.unknownDocument;else{if(!n.noDocument)throw Z();e=n.noDocument}return JSON.stringify(e).length}/**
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
 */xt.DEFAULT_COLLECTION_PERCENTILE=10,xt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,xt.DEFAULT=new xt(41943040,xt.DEFAULT_COLLECTION_PERCENTILE,xt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),xt.DISABLED=new xt(-1,0,0);class Na{constructor(e,t,r,s){this.userId=e,this.serializer=t,this.indexManager=r,this.referenceDelegate=s,this.Fn={}}static lt(e,t,r,s){te(e.uid!=="");const i=e.isAuthenticated()?e.uid:"";return new Na(i,t,r,s)}checkEmpty(e){let t=!0;const r=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Vn(e).J({index:"userMutationsIndex",range:r},((s,i,o)=>{t=!1,o.done()})).next((()=>t))}addMutationBatch(e,t,r,s){const i=ns(e),o=Vn(e);return o.add({}).next((c=>{te(typeof c=="number");const l=new Gl(c,t,r,s),u=(function(_,v,A){const b=A.baseMutations.map((U=>ia(_.ct,U))),N=A.mutations.map((U=>ia(_.ct,U)));return{userId:v,batchId:A.batchId,localWriteTimeMs:A.localWriteTime.toMillis(),baseMutations:b,mutations:N}})(this.serializer,this.userId,l),d=[];let m=new be(((g,_)=>ae(g.canonicalString(),_.canonicalString())));for(const g of s){const _=Ep(this.userId,g.key.path,c);m=m.add(g.key.path.popLast()),d.push(o.put(u)),d.push(i.put(_,RT))}return m.forEach((g=>{d.push(this.indexManager.addToCollectionParentIndex(e,g))})),e.addOnCommittedListener((()=>{this.Fn[c]=l.keys()})),V.waitFor(d).next((()=>l))}))}lookupMutationBatch(e,t){return Vn(e).get(t).next((r=>r?(te(r.userId===this.userId),yr(this.serializer,r)):null))}Mn(e,t){return this.Fn[t]?V.resolve(this.Fn[t]):this.lookupMutationBatch(e,t).next((r=>{if(r){const s=r.keys();return this.Fn[t]=s,s}return null}))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,s=IDBKeyRange.lowerBound([this.userId,r]);let i=null;return Vn(e).J({index:"userMutationsIndex",range:s},((o,c,l)=>{c.userId===this.userId&&(te(c.batchId>=r),i=yr(this.serializer,c)),l.done()})).next((()=>i))}getHighestUnacknowledgedBatchId(e){const t=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]);let r=-1;return Vn(e).J({index:"userMutationsIndex",range:t,reverse:!0},((s,i,o)=>{r=i.batchId,o.done()})).next((()=>r))}getAllMutationBatches(e){const t=IDBKeyRange.bound([this.userId,-1],[this.userId,Number.POSITIVE_INFINITY]);return Vn(e).U("userMutationsIndex",t).next((r=>r.map((s=>yr(this.serializer,s)))))}getAllMutationBatchesAffectingDocumentKey(e,t){const r=Oo(this.userId,t.path),s=IDBKeyRange.lowerBound(r),i=[];return ns(e).J({range:s},((o,c,l)=>{const[u,d,m]=o,g=Xt(d);if(u===this.userId&&t.path.isEqual(g))return Vn(e).get(m).next((_=>{if(!_)throw Z();te(_.userId===this.userId),i.push(yr(this.serializer,_))}));l.done()})).next((()=>i))}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new be(ae);const s=[];return t.forEach((i=>{const o=Oo(this.userId,i.path),c=IDBKeyRange.lowerBound(o),l=ns(e).J({range:c},((u,d,m)=>{const[g,_,v]=u,A=Xt(_);g===this.userId&&i.path.isEqual(A)?r=r.add(v):m.done()}));s.push(l)})),V.waitFor(s).next((()=>this.xn(e,r)))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,s=r.length+1,i=Oo(this.userId,r),o=IDBKeyRange.lowerBound(i);let c=new be(ae);return ns(e).J({range:o},((l,u,d)=>{const[m,g,_]=l,v=Xt(g);m===this.userId&&r.isPrefixOf(v)?v.length===s&&(c=c.add(_)):d.done()})).next((()=>this.xn(e,c)))}xn(e,t){const r=[],s=[];return t.forEach((i=>{s.push(Vn(e).get(i).next((o=>{if(o===null)throw Z();te(o.userId===this.userId),r.push(yr(this.serializer,o))})))})),V.waitFor(s).next((()=>r))}removeMutationBatch(e,t){return wg(e._e,this.userId,t).next((r=>(e.addOnCommittedListener((()=>{this.On(t.batchId)})),V.forEach(r,(s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))))}On(e){delete this.Fn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next((t=>{if(!t)return V.resolve();const r=IDBKeyRange.lowerBound((function(o){return[o]})(this.userId)),s=[];return ns(e).J({range:r},((i,o,c)=>{if(i[0]===this.userId){const l=Xt(i[1]);s.push(l)}else c.done()})).next((()=>{te(s.length===0)}))}))}containsKey(e,t){return Ig(e,this.userId,t)}Nn(e){return Eg(e).get(this.userId).next((t=>t||{userId:this.userId,lastAcknowledgedBatchId:-1,lastStreamToken:""}))}}function Ig(n,e,t){const r=Oo(e,t.path),s=r[1],i=IDBKeyRange.lowerBound(r);let o=!1;return ns(n).J({range:i,H:!0},((c,l,u)=>{const[d,m,g]=c;d===e&&m===s&&(o=!0),u.done()})).next((()=>o))}function Vn(n){return st(n,"mutations")}function ns(n){return st(n,"documentMutations")}function Eg(n){return st(n,"mutationQueues")}/**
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
 */class Or{constructor(e){this.Ln=e}next(){return this.Ln+=2,this.Ln}static Bn(){return new Or(0)}static kn(){return new Or(-1)}}/**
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
 */class Wb{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.qn(e).next((t=>{const r=new Or(t.highestTargetId);return t.highestTargetId=r.next(),this.Qn(e,t).next((()=>t.highestTargetId))}))}getLastRemoteSnapshotVersion(e){return this.qn(e).next((t=>ne.fromTimestamp(new De(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds))))}getHighestSequenceNumber(e){return this.qn(e).next((t=>t.highestListenSequenceNumber))}setTargetsMetadata(e,t,r){return this.qn(e).next((s=>(s.highestListenSequenceNumber=t,r&&(s.lastRemoteSnapshotVersion=r.toTimestamp()),t>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=t),this.Qn(e,s))))}addTargetData(e,t){return this.Kn(e,t).next((()=>this.qn(e).next((r=>(r.targetCount+=1,this.$n(t,r),this.Qn(e,r))))))}updateTargetData(e,t){return this.Kn(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next((()=>Jr(e).delete(t.targetId))).next((()=>this.qn(e))).next((r=>(te(r.targetCount>0),r.targetCount-=1,this.Qn(e,r))))}removeTargets(e,t,r){let s=0;const i=[];return Jr(e).J(((o,c)=>{const l=ci(c);l.sequenceNumber<=t&&r.get(l.targetId)===null&&(s++,i.push(this.removeTargetData(e,l)))})).next((()=>V.waitFor(i))).next((()=>s))}forEachTarget(e,t){return Jr(e).J(((r,s)=>{const i=ci(s);t(i)}))}qn(e){return cf(e).get("targetGlobalKey").next((t=>(te(t!==null),t)))}Qn(e,t){return cf(e).put("targetGlobalKey",t)}Kn(e,t){return Jr(e).put(gg(this.serializer,t))}$n(e,t){let r=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,r=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,r=!0),r}getTargetCount(e){return this.qn(e).next((t=>t.targetCount))}getTargetData(e,t){const r=kr(t),s=IDBKeyRange.bound([r,Number.NEGATIVE_INFINITY],[r,Number.POSITIVE_INFINITY]);let i=null;return Jr(e).J({range:s,index:"queryTargetsIndex"},((o,c,l)=>{const u=ci(c);$i(t,u.target)&&(i=u,l.done())})).next((()=>i))}addMatchingKeys(e,t,r){const s=[],i=Un(e);return t.forEach((o=>{const c=Et(o.path);s.push(i.put({targetId:r,path:c})),s.push(this.referenceDelegate.addReference(e,r,o))})),V.waitFor(s)}removeMatchingKeys(e,t,r){const s=Un(e);return V.forEach(t,(i=>{const o=Et(i.path);return V.waitFor([s.delete([r,o]),this.referenceDelegate.removeReference(e,r,i)])}))}removeMatchingKeysForTargetId(e,t){const r=Un(e),s=IDBKeyRange.bound([t],[t+1],!1,!0);return r.delete(s)}getMatchingKeysForTargetId(e,t){const r=IDBKeyRange.bound([t],[t+1],!1,!0),s=Un(e);let i=fe();return s.J({range:r,H:!0},((o,c,l)=>{const u=Xt(o[1]),d=new H(u);i=i.add(d)})).next((()=>i))}containsKey(e,t){const r=Et(t.path),s=IDBKeyRange.bound([r],[pp(r)],!1,!0);let i=0;return Un(e).J({index:"documentTargetsIndex",H:!0,range:s},(([o,c],l,u)=>{o!==0&&(i++,u.done())})).next((()=>i>0))}ot(e,t){return Jr(e).get(t).next((r=>r?ci(r):null))}}function Jr(n){return st(n,"targets")}function cf(n){return st(n,"targetGlobal")}function Un(n){return st(n,"targetDocuments")}/**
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
 */function lf([n,e],[t,r]){const s=ae(n,t);return s===0?ae(e,r):s}class Hb{constructor(e){this.Un=e,this.buffer=new be(lf),this.Wn=0}Gn(){return++this.Wn}zn(e){const t=[e,this.Gn()];if(this.buffer.size<this.Un)this.buffer=this.buffer.add(t);else{const r=this.buffer.last();lf(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}}class Qb{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.jn=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Hn(6e4)}stop(){this.jn&&(this.jn.cancel(),this.jn=null)}get started(){return this.jn!==null}Hn(e){B("LruGarbageCollector",`Garbage collection scheduled in ${e}ms`),this.jn=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.jn=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){nr(t)?B("LruGarbageCollector","Ignoring IndexedDB error during garbage collection: ",t):await tr(t)}await this.Hn(3e5)}))}}class Jb{constructor(e,t){this.Jn=e,this.params=t}calculateTargetCount(e,t){return this.Jn.Yn(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return V.resolve(At.oe);const r=new Hb(t);return this.Jn.forEachTarget(e,(s=>r.zn(s.sequenceNumber))).next((()=>this.Jn.Zn(e,(s=>r.zn(s))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.Jn.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Jn.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(B("LruGarbageCollector","Garbage collection skipped; disabled"),V.resolve(af)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(B("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),af):this.Xn(e,t)))}getCacheSize(e){return this.Jn.getCacheSize(e)}Xn(e,t){let r,s,i,o,c,l,u;const d=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((m=>(m>this.params.maximumSequenceNumbersToCollect?(B("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${m}`),s=this.params.maximumSequenceNumbersToCollect):s=m,o=Date.now(),this.nthSequenceNumber(e,s)))).next((m=>(r=m,c=Date.now(),this.removeTargets(e,r,t)))).next((m=>(i=m,l=Date.now(),this.removeOrphanedDocuments(e,r)))).next((m=>(u=Date.now(),Zr()<=pe.DEBUG&&B("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-d}ms
	Determined least recently used ${s} in `+(c-o)+`ms
	Removed ${i} targets in `+(l-c)+`ms
	Removed ${m} documents in `+(u-l)+`ms
Total Duration: ${u-d}ms`),V.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:m}))))}}function Yb(n,e){return new Jb(n,e)}/**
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
 */class Xb{constructor(e,t){this.db=e,this.garbageCollector=Yb(this,t)}Yn(e){const t=this.er(e);return this.db.getTargetCache().getTargetCount(e).next((r=>t.next((s=>r+s))))}er(e){let t=0;return this.Zn(e,(r=>{t++})).next((()=>t))}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}Zn(e,t){return this.tr(e,((r,s)=>t(s)))}addReference(e,t,r){return Eo(e,r)}removeReference(e,t,r){return Eo(e,r)}removeTargets(e,t,r){return this.db.getTargetCache().removeTargets(e,t,r)}markPotentiallyOrphaned(e,t){return Eo(e,t)}nr(e,t){return(function(s,i){let o=!1;return Eg(s).Y((c=>Ig(s,c,i).next((l=>(l&&(o=!0),V.resolve(!l)))))).next((()=>o))})(e,t)}removeOrphanedDocuments(e,t){const r=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[];let i=0;return this.tr(e,((o,c)=>{if(c<=t){const l=this.nr(e,o).next((u=>{if(!u)return i++,r.getEntry(e,o).next((()=>(r.removeEntry(o,ne.min()),Un(e).delete((function(m){return[0,Et(m.path)]})(o)))))}));s.push(l)}})).next((()=>V.waitFor(s))).next((()=>r.apply(e))).next((()=>i))}removeTarget(e,t){const r=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,r)}updateLimboDocument(e,t){return Eo(e,t)}tr(e,t){const r=Un(e);let s,i=At.oe;return r.J({index:"documentTargetsIndex"},(([o,c],{path:l,sequenceNumber:u})=>{o===0?(i!==At.oe&&t(new H(Xt(s)),i),i=u,s=l):i=At.oe})).next((()=>{i!==At.oe&&t(new H(Xt(s)),i)}))}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}}function Eo(n,e){return Un(n).put((function(r,s){return{targetId:0,path:Et(r.path),sequenceNumber:s}})(e,n.currentSequenceNumber))}/**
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
 */class Tg{constructor(){this.changes=new rr((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,je.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const r=this.changes.get(t);return r!==void 0?V.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class Zb{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,r){return fr(e).put(r)}removeEntry(e,t,r){return fr(e).delete((function(i,o){const c=i.path.toArray();return[c.slice(0,c.length-2),c[c.length-2],oa(o),c[c.length-1]]})(t,r))}updateMetadata(e,t){return this.getMetadata(e).next((r=>(r.byteSize+=t,this.rr(e,r))))}getEntry(e,t){let r=je.newInvalidDocument(t);return fr(e).J({index:"documentKeyIndex",range:IDBKeyRange.only(Xs(t))},((s,i)=>{r=this.ir(t,i)})).next((()=>r))}sr(e,t){let r={size:0,document:je.newInvalidDocument(t)};return fr(e).J({index:"documentKeyIndex",range:IDBKeyRange.only(Xs(t))},((s,i)=>{r={document:this.ir(t,i),size:ca(i)}})).next((()=>r))}getEntries(e,t){let r=kt();return this._r(e,t,((s,i)=>{const o=this.ir(s,i);r=r.insert(s,o)})).next((()=>r))}ar(e,t){let r=kt(),s=new Re(H.comparator);return this._r(e,t,((i,o)=>{const c=this.ir(i,o);r=r.insert(i,c),s=s.insert(i,ca(o))})).next((()=>({documents:r,ur:s})))}_r(e,t,r){if(t.isEmpty())return V.resolve();let s=new be(df);t.forEach((l=>s=s.add(l)));const i=IDBKeyRange.bound(Xs(s.first()),Xs(s.last())),o=s.getIterator();let c=o.getNext();return fr(e).J({index:"documentKeyIndex",range:i},((l,u,d)=>{const m=H.fromSegments([...u.prefixPath,u.collectionGroup,u.documentId]);for(;c&&df(c,m)<0;)r(c,null),c=o.getNext();c&&c.isEqual(m)&&(r(c,u),c=o.hasNext()?o.getNext():null),c?d.$(Xs(c)):d.done()})).next((()=>{for(;c;)r(c,null),c=o.hasNext()?o.getNext():null}))}getDocumentsMatchingQuery(e,t,r,s,i){const o=t.path,c=[o.popLast().toArray(),o.lastSegment(),oa(r.readTime),r.documentKey.path.isEmpty()?"":r.documentKey.path.lastSegment()],l=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return fr(e).U(IDBKeyRange.bound(c,l,!0)).next((u=>{i==null||i.incrementDocumentReadCount(u.length);let d=kt();for(const m of u){const g=this.ir(H.fromSegments(m.prefixPath.concat(m.collectionGroup,m.documentId)),m);g.isFoundDocument()&&(zi(t,g)||s.has(g.key))&&(d=d.insert(g.key,g))}return d}))}getAllFromCollectionGroup(e,t,r,s){let i=kt();const o=hf(t,r),c=hf(t,Lt.max());return fr(e).J({index:"collectionGroupIndex",range:IDBKeyRange.bound(o,c,!0)},((l,u,d)=>{const m=this.ir(H.fromSegments(u.prefixPath.concat(u.collectionGroup,u.documentId)),u);i=i.insert(m.key,m),i.size===s&&d.done()})).next((()=>i))}newChangeBuffer(e){return new e0(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next((t=>t.byteSize))}getMetadata(e){return uf(e).get("remoteDocumentGlobalKey").next((t=>(te(!!t),t)))}rr(e,t){return uf(e).put("remoteDocumentGlobalKey",t)}ir(e,t){if(t){const r=Lb(this.serializer,t);if(!(r.isNoDocument()&&r.version.isEqual(ne.min())))return r}return je.newInvalidDocument(e)}}function bg(n){return new Zb(n)}class e0 extends Tg{constructor(e,t){super(),this.cr=e,this.trackRemovals=t,this.lr=new rr((r=>r.toString()),((r,s)=>r.isEqual(s)))}applyChanges(e){const t=[];let r=0,s=new be(((i,o)=>ae(i.canonicalString(),o.canonicalString())));return this.changes.forEach(((i,o)=>{const c=this.lr.get(i);if(t.push(this.cr.removeEntry(e,i,c.readTime)),o.isValidDocument()){const l=Qd(this.cr.serializer,o);s=s.add(i.path.popLast());const u=ca(l);r+=u-c.size,t.push(this.cr.addEntry(e,i,l))}else if(r-=c.size,this.trackRemovals){const l=Qd(this.cr.serializer,o.convertToNoDocument(ne.min()));t.push(this.cr.addEntry(e,i,l))}})),s.forEach((i=>{t.push(this.cr.indexManager.addToCollectionParentIndex(e,i))})),t.push(this.cr.updateMetadata(e,r)),V.waitFor(t)}getFromCache(e,t){return this.cr.sr(e,t).next((r=>(this.lr.set(t,{size:r.size,readTime:r.document.readTime}),r.document)))}getAllFromCache(e,t){return this.cr.ar(e,t).next((({documents:r,ur:s})=>(s.forEach(((i,o)=>{this.lr.set(i,{size:o,readTime:r.get(i).readTime})})),r)))}}function uf(n){return st(n,"remoteDocumentGlobal")}function fr(n){return st(n,"remoteDocumentsV14")}function Xs(n){const e=n.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function hf(n,e){const t=e.documentKey.path.toArray();return[n,oa(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function df(n,e){const t=n.path.toArray(),r=e.path.toArray();let s=0;for(let i=0;i<t.length-2&&i<r.length-2;++i)if(s=ae(t[i],r[i]),s)return s;return s=ae(t.length,r.length),s||(s=ae(t[t.length-2],r[r.length-2]),s||ae(t[t.length-1],r[r.length-1]))}/**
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
 */class t0{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class xg{constructor(e,t,r,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((s=>(r=s,this.remoteDocumentCache.getEntry(e,t)))).next((s=>(r!==null&&pi(r.mutation,s,St.empty(),De.now()),s)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,fe()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=fe()){const s=Zt();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,r).next((i=>{let o=oi();return i.forEach(((c,l)=>{o=o.insert(c,l.overlayedDocument)})),o}))))}getOverlayedDocuments(e,t){const r=Zt();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,fe())))}populateOverlays(e,t,r){const s=[];return r.forEach((i=>{t.has(i)||s.push(i)})),this.documentOverlayCache.getOverlays(e,s).next((i=>{i.forEach(((o,c)=>{t.set(o,c)}))}))}computeViews(e,t,r,s){let i=kt();const o=mi(),c=(function(){return mi()})();return t.forEach(((l,u)=>{const d=r.get(u.key);s.has(u.key)&&(d===void 0||d.mutation instanceof In)?i=i.insert(u.key,u):d!==void 0?(o.set(u.key,d.mutation.getFieldMask()),pi(d.mutation,u,d.mutation.getFieldMask(),De.now())):o.set(u.key,St.empty())})),this.recalculateAndSaveOverlays(e,i).next((l=>(l.forEach(((u,d)=>o.set(u,d))),t.forEach(((u,d)=>{var m;return c.set(u,new t0(d,(m=o.get(u))!==null&&m!==void 0?m:null))})),c)))}recalculateAndSaveOverlays(e,t){const r=mi();let s=new Re(((o,c)=>o-c)),i=fe();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((o=>{for(const c of o)c.keys().forEach((l=>{const u=t.get(l);if(u===null)return;let d=r.get(l)||St.empty();d=c.applyToLocalView(u,d),r.set(l,d);const m=(s.get(c.batchId)||fe()).add(l);s=s.insert(c.batchId,m)}))})).next((()=>{const o=[],c=s.getReverseIterator();for(;c.hasNext();){const l=c.getNext(),u=l.key,d=l.value,m=Kp();d.forEach((g=>{if(!i.has(g)){const _=Zp(t.get(g),r.get(g));_!==null&&m.set(g,_),i=i.add(g)}})),o.push(this.documentOverlayCache.saveOverlays(e,u,m))}return V.waitFor(o)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,s){return(function(o){return H.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Fp(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,s):this.getDocumentsMatchingCollectionQuery(e,t,r,s)}getNextDocuments(e,t,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,s).next((i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,s-i.size):V.resolve(Zt());let c=-1,l=i;return o.next((u=>V.forEach(u,((d,m)=>(c<m.largestBatchId&&(c=m.largestBatchId),i.get(d)?V.resolve():this.remoteDocumentCache.getEntry(e,d).next((g=>{l=l.insert(d,g)}))))).next((()=>this.populateOverlays(e,u,i))).next((()=>this.computeViews(e,l,u,fe()))).next((d=>({batchId:c,changes:Gp(d)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new H(t)).next((r=>{let s=oi();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,s){const i=t.collectionGroup;let o=oi();return this.indexManager.getCollectionParents(e,i).next((c=>V.forEach(c,(l=>{const u=(function(m,g){return new Rs(g,null,m.explicitOrderBy.slice(),m.filters.slice(),m.limit,m.limitType,m.startAt,m.endAt)})(t,l.child(i));return this.getDocumentsMatchingCollectionQuery(e,u,r,s).next((d=>{d.forEach(((m,g)=>{o=o.insert(m,g)}))}))})).next((()=>o))))}getDocumentsMatchingCollectionQuery(e,t,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s)))).next((o=>{i.forEach(((l,u)=>{const d=u.getKey();o.get(d)===null&&(o=o.insert(d,je.newInvalidDocument(d)))}));let c=oi();return o.forEach(((l,u)=>{const d=i.get(l);d!==void 0&&pi(d.mutation,u,St.empty(),De.now()),zi(t,u)&&(c=c.insert(l,u))})),c}))}}/**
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
 */class n0{constructor(e){this.serializer=e,this.hr=new Map,this.Pr=new Map}getBundleMetadata(e,t){return V.resolve(this.hr.get(t))}saveBundleMetadata(e,t){return this.hr.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:Tt(s.createTime)}})(t)),V.resolve()}getNamedQuery(e,t){return V.resolve(this.Pr.get(t))}saveNamedQuery(e,t){return this.Pr.set(t.name,(function(s){return{name:s.name,query:_g(s.bundledQuery),readTime:Tt(s.readTime)}})(t)),V.resolve()}}/**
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
 */class r0{constructor(){this.overlays=new Re(H.comparator),this.Ir=new Map}getOverlay(e,t){return V.resolve(this.overlays.get(t))}getOverlays(e,t){const r=Zt();return V.forEach(t,(s=>this.getOverlay(e,s).next((i=>{i!==null&&r.set(s,i)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((s,i)=>{this.ht(e,t,i)})),V.resolve()}removeOverlaysForBatchId(e,t,r){const s=this.Ir.get(r);return s!==void 0&&(s.forEach((i=>this.overlays=this.overlays.remove(i))),this.Ir.delete(r)),V.resolve()}getOverlaysForCollection(e,t,r){const s=Zt(),i=t.length+1,o=new H(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){const l=c.getNext().value,u=l.getKey();if(!t.isPrefixOf(u.path))break;u.path.length===i&&l.largestBatchId>r&&s.set(l.getKey(),l)}return V.resolve(s)}getOverlaysForCollectionGroup(e,t,r,s){let i=new Re(((u,d)=>u-d));const o=this.overlays.getIterator();for(;o.hasNext();){const u=o.getNext().value;if(u.getKey().getCollectionGroup()===t&&u.largestBatchId>r){let d=i.get(u.largestBatchId);d===null&&(d=Zt(),i=i.insert(u.largestBatchId,d)),d.set(u.getKey(),u)}}const c=Zt(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach(((u,d)=>c.set(u,d))),!(c.size()>=s)););return V.resolve(c)}ht(e,t,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.Ir.get(s.largestBatchId).delete(r.key);this.Ir.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Wl(t,r));let i=this.Ir.get(t);i===void 0&&(i=fe(),this.Ir.set(t,i)),this.Ir.set(t,i.add(r.key))}}/**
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
 */class s0{constructor(){this.sessionToken=He.EMPTY_BYTE_STRING}getSessionToken(e){return V.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,V.resolve()}}/**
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
 */class Zl{constructor(){this.Tr=new be(it.Er),this.dr=new be(it.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(e,t){const r=new it(e,t);this.Tr=this.Tr.add(r),this.dr=this.dr.add(r)}Rr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Vr(new it(e,t))}mr(e,t){e.forEach((r=>this.removeReference(r,t)))}gr(e){const t=new H(new Ie([])),r=new it(t,e),s=new it(t,e+1),i=[];return this.dr.forEachInRange([r,s],(o=>{this.Vr(o),i.push(o.key)})),i}pr(){this.Tr.forEach((e=>this.Vr(e)))}Vr(e){this.Tr=this.Tr.delete(e),this.dr=this.dr.delete(e)}yr(e){const t=new H(new Ie([])),r=new it(t,e),s=new it(t,e+1);let i=fe();return this.dr.forEachInRange([r,s],(o=>{i=i.add(o.key)})),i}containsKey(e){const t=new it(e,0),r=this.Tr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}}class it{constructor(e,t){this.key=e,this.wr=t}static Er(e,t){return H.comparator(e.key,t.key)||ae(e.wr,t.wr)}static Ar(e,t){return ae(e.wr,t.wr)||H.comparator(e.key,t.key)}}/**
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
 */class i0{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.Sr=1,this.br=new be(it.Er)}checkEmpty(e){return V.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,s){const i=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new Gl(i,t,r,s);this.mutationQueue.push(o);for(const c of s)this.br=this.br.add(new it(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return V.resolve(o)}lookupMutationBatch(e,t){return V.resolve(this.Dr(t))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,s=this.vr(r),i=s<0?0:s;return V.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return V.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(e){return V.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const r=new it(t,0),s=new it(t,Number.POSITIVE_INFINITY),i=[];return this.br.forEachInRange([r,s],(o=>{const c=this.Dr(o.wr);i.push(c)})),V.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new be(ae);return t.forEach((s=>{const i=new it(s,0),o=new it(s,Number.POSITIVE_INFINITY);this.br.forEachInRange([i,o],(c=>{r=r.add(c.wr)}))})),V.resolve(this.Cr(r))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,s=r.length+1;let i=r;H.isDocumentKey(i)||(i=i.child(""));const o=new it(new H(i),0);let c=new be(ae);return this.br.forEachWhile((l=>{const u=l.key.path;return!!r.isPrefixOf(u)&&(u.length===s&&(c=c.add(l.wr)),!0)}),o),V.resolve(this.Cr(c))}Cr(e){const t=[];return e.forEach((r=>{const s=this.Dr(r);s!==null&&t.push(s)})),t}removeMutationBatch(e,t){te(this.Fr(t.batchId,"removed")===0),this.mutationQueue.shift();let r=this.br;return V.forEach(t.mutations,(s=>{const i=new it(s.key,t.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)})).next((()=>{this.br=r}))}On(e){}containsKey(e,t){const r=new it(t,0),s=this.br.firstAfterOrEqual(r);return V.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,V.resolve()}Fr(e,t){return this.vr(e)}vr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Dr(e){const t=this.vr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class o0{constructor(e){this.Mr=e,this.docs=(function(){return new Re(H.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const r=t.key,s=this.docs.get(r),i=s?s.size:0,o=this.Mr(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const r=this.docs.get(t);return V.resolve(r?r.document.mutableCopy():je.newInvalidDocument(t))}getEntries(e,t){let r=kt();return t.forEach((s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():je.newInvalidDocument(s))})),V.resolve(r)}getDocumentsMatchingQuery(e,t,r,s){let i=kt();const o=t.path,c=new H(o.child("")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){const{key:u,value:{document:d}}=l.getNext();if(!o.isPrefixOf(u.path))break;u.path.length>o.length+1||Ml(_p(d),r)<=0||(s.has(d.key)||zi(t,d))&&(i=i.insert(d.key,d.mutableCopy()))}return V.resolve(i)}getAllFromCollectionGroup(e,t,r,s){Z()}Or(e,t){return V.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new a0(this)}getSize(e){return V.resolve(this.size)}}class a0 extends Tg{constructor(e){super(),this.cr=e}applyChanges(e){const t=[];return this.changes.forEach(((r,s)=>{s.isValidDocument()?t.push(this.cr.addEntry(e,s)):this.cr.removeEntry(r)})),V.waitFor(t)}getFromCache(e,t){return this.cr.getEntry(e,t)}getAllFromCache(e,t){return this.cr.getEntries(e,t)}}/**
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
 */class c0{constructor(e){this.persistence=e,this.Nr=new rr((t=>kr(t)),$i),this.lastRemoteSnapshotVersion=ne.min(),this.highestTargetId=0,this.Lr=0,this.Br=new Zl,this.targetCount=0,this.kr=Or.Bn()}forEachTarget(e,t){return this.Nr.forEach(((r,s)=>t(s))),V.resolve()}getLastRemoteSnapshotVersion(e){return V.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return V.resolve(this.Lr)}allocateTargetId(e){return this.highestTargetId=this.kr.next(),V.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Lr&&(this.Lr=t),V.resolve()}Kn(e){this.Nr.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.kr=new Or(t),this.highestTargetId=t),e.sequenceNumber>this.Lr&&(this.Lr=e.sequenceNumber)}addTargetData(e,t){return this.Kn(t),this.targetCount+=1,V.resolve()}updateTargetData(e,t){return this.Kn(t),V.resolve()}removeTargetData(e,t){return this.Nr.delete(t.target),this.Br.gr(t.targetId),this.targetCount-=1,V.resolve()}removeTargets(e,t,r){let s=0;const i=[];return this.Nr.forEach(((o,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.Nr.delete(o),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)})),V.waitFor(i).next((()=>s))}getTargetCount(e){return V.resolve(this.targetCount)}getTargetData(e,t){const r=this.Nr.get(t)||null;return V.resolve(r)}addMatchingKeys(e,t,r){return this.Br.Rr(t,r),V.resolve()}removeMatchingKeys(e,t,r){this.Br.mr(t,r);const s=this.persistence.referenceDelegate,i=[];return s&&t.forEach((o=>{i.push(s.markPotentiallyOrphaned(e,o))})),V.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.Br.gr(t),V.resolve()}getMatchingKeysForTargetId(e,t){const r=this.Br.yr(t);return V.resolve(r)}containsKey(e,t){return V.resolve(this.Br.containsKey(t))}}/**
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
 */class Ag{constructor(e,t){this.qr={},this.overlays={},this.Qr=new At(0),this.Kr=!1,this.Kr=!0,this.$r=new s0,this.referenceDelegate=e(this),this.Ur=new c0(this),this.indexManager=new Gb,this.remoteDocumentCache=(function(s){return new o0(s)})((r=>this.referenceDelegate.Wr(r))),this.serializer=new pg(t),this.Gr=new n0(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new r0,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.qr[e.toKey()];return r||(r=new i0(t,this.referenceDelegate),this.qr[e.toKey()]=r),r}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(e,t,r){B("MemoryPersistence","Starting transaction:",e);const s=new l0(this.Qr.next());return this.referenceDelegate.zr(),r(s).next((i=>this.referenceDelegate.jr(s).next((()=>i)))).toPromise().then((i=>(s.raiseOnCommittedEvent(),i)))}Hr(e,t){return V.or(Object.values(this.qr).map((r=>()=>r.containsKey(e,t))))}}class l0 extends vp{constructor(e){super(),this.currentSequenceNumber=e}}class ka{constructor(e){this.persistence=e,this.Jr=new Zl,this.Yr=null}static Zr(e){return new ka(e)}get Xr(){if(this.Yr)return this.Yr;throw Z()}addReference(e,t,r){return this.Jr.addReference(r,t),this.Xr.delete(r.toString()),V.resolve()}removeReference(e,t,r){return this.Jr.removeReference(r,t),this.Xr.add(r.toString()),V.resolve()}markPotentiallyOrphaned(e,t){return this.Xr.add(t.toString()),V.resolve()}removeTarget(e,t){this.Jr.gr(t.targetId).forEach((s=>this.Xr.add(s.toString())));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((s=>{s.forEach((i=>this.Xr.add(i.toString())))})).next((()=>r.removeTargetData(e,t)))}zr(){this.Yr=new Set}jr(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return V.forEach(this.Xr,(r=>{const s=H.fromPath(r);return this.ei(e,s).next((i=>{i||t.removeEntry(s,ne.min())}))})).next((()=>(this.Yr=null,t.apply(e))))}updateLimboDocument(e,t){return this.ei(e,t).next((r=>{r?this.Xr.delete(t.toString()):this.Xr.add(t.toString())}))}Wr(e){return 0}ei(e,t){return V.or([()=>V.resolve(this.Jr.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Hr(e,t)])}}/**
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
 */class u0{constructor(e){this.serializer=e}O(e,t,r,s){const i=new ba("createOrUpgrade",t);r<1&&s>=1&&((function(l){l.createObjectStore("owner")})(e),(function(l){l.createObjectStore("mutationQueues",{keyPath:"userId"}),l.createObjectStore("mutations",{keyPath:"batchId",autoIncrement:!0}).createIndex("userMutationsIndex",xd,{unique:!0}),l.createObjectStore("documentMutations")})(e),ff(e),(function(l){l.createObjectStore("remoteDocuments")})(e));let o=V.resolve();return r<3&&s>=3&&(r!==0&&((function(l){l.deleteObjectStore("targetDocuments"),l.deleteObjectStore("targets"),l.deleteObjectStore("targetGlobal")})(e),ff(e)),o=o.next((()=>(function(l){const u=l.store("targetGlobal"),d={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:ne.min().toTimestamp(),targetCount:0};return u.put("targetGlobalKey",d)})(i)))),r<4&&s>=4&&(r!==0&&(o=o.next((()=>(function(l,u){return u.store("mutations").U().next((d=>{l.deleteObjectStore("mutations"),l.createObjectStore("mutations",{keyPath:"batchId",autoIncrement:!0}).createIndex("userMutationsIndex",xd,{unique:!0});const m=u.store("mutations"),g=d.map((_=>m.put(_)));return V.waitFor(g)}))})(e,i)))),o=o.next((()=>{(function(l){l.createObjectStore("clientMetadata",{keyPath:"clientId"})})(e)}))),r<5&&s>=5&&(o=o.next((()=>this.ni(i)))),r<6&&s>=6&&(o=o.next((()=>((function(l){l.createObjectStore("remoteDocumentGlobal")})(e),this.ri(i))))),r<7&&s>=7&&(o=o.next((()=>this.ii(i)))),r<8&&s>=8&&(o=o.next((()=>this.si(e,i)))),r<9&&s>=9&&(o=o.next((()=>{(function(l){l.objectStoreNames.contains("remoteDocumentChanges")&&l.deleteObjectStore("remoteDocumentChanges")})(e)}))),r<10&&s>=10&&(o=o.next((()=>this.oi(i)))),r<11&&s>=11&&(o=o.next((()=>{(function(l){l.createObjectStore("bundles",{keyPath:"bundleId"})})(e),(function(l){l.createObjectStore("namedQueries",{keyPath:"name"})})(e)}))),r<12&&s>=12&&(o=o.next((()=>{(function(l){const u=l.createObjectStore("documentOverlays",{keyPath:UT});u.createIndex("collectionPathOverlayIndex",BT,{unique:!1}),u.createIndex("collectionGroupOverlayIndex",$T,{unique:!1})})(e)}))),r<13&&s>=13&&(o=o.next((()=>(function(l){const u=l.createObjectStore("remoteDocumentsV14",{keyPath:PT});u.createIndex("documentKeyIndex",CT),u.createIndex("collectionGroupIndex",NT)})(e))).next((()=>this._i(e,i))).next((()=>e.deleteObjectStore("remoteDocuments")))),r<14&&s>=14&&(o=o.next((()=>this.ai(e,i)))),r<15&&s>=15&&(o=o.next((()=>(function(l){l.createObjectStore("indexConfiguration",{keyPath:"indexId",autoIncrement:!0}).createIndex("collectionGroupIndex","collectionGroup",{unique:!1}),l.createObjectStore("indexState",{keyPath:MT}).createIndex("sequenceNumberIndex",LT,{unique:!1}),l.createObjectStore("indexEntries",{keyPath:jT}).createIndex("documentKeyIndex",FT,{unique:!1})})(e)))),r<16&&s>=16&&(o=o.next((()=>{t.objectStore("indexState").clear()})).next((()=>{t.objectStore("indexEntries").clear()}))),r<17&&s>=17&&(o=o.next((()=>{(function(l){l.createObjectStore("globals",{keyPath:"name"})})(e)}))),o}ri(e){let t=0;return e.store("remoteDocuments").J(((r,s)=>{t+=ca(s)})).next((()=>{const r={byteSize:t};return e.store("remoteDocumentGlobal").put("remoteDocumentGlobalKey",r)}))}ni(e){const t=e.store("mutationQueues"),r=e.store("mutations");return t.U().next((s=>V.forEach(s,(i=>{const o=IDBKeyRange.bound([i.userId,-1],[i.userId,i.lastAcknowledgedBatchId]);return r.U("userMutationsIndex",o).next((c=>V.forEach(c,(l=>{te(l.userId===i.userId);const u=yr(this.serializer,l);return wg(e,i.userId,u).next((()=>{}))}))))}))))}ii(e){const t=e.store("targetDocuments"),r=e.store("remoteDocuments");return e.store("targetGlobal").get("targetGlobalKey").next((s=>{const i=[];return r.J(((o,c)=>{const l=new Ie(o),u=(function(m){return[0,Et(m)]})(l);i.push(t.get(u).next((d=>d?V.resolve():(m=>t.put({targetId:0,path:Et(m),sequenceNumber:s.highestListenSequenceNumber}))(l))))})).next((()=>V.waitFor(i)))}))}si(e,t){e.createObjectStore("collectionParents",{keyPath:OT});const r=t.store("collectionParents"),s=new Xl,i=o=>{if(s.add(o)){const c=o.lastSegment(),l=o.popLast();return r.put({collectionId:c,parent:Et(l)})}};return t.store("remoteDocuments").J({H:!0},((o,c)=>{const l=new Ie(o);return i(l.popLast())})).next((()=>t.store("documentMutations").J({H:!0},(([o,c,l],u)=>{const d=Xt(c);return i(d.popLast())}))))}oi(e){const t=e.store("targets");return t.J(((r,s)=>{const i=ci(s),o=gg(this.serializer,i);return t.put(o)}))}_i(e,t){const r=t.store("remoteDocuments"),s=[];return r.J(((i,o)=>{const c=t.store("remoteDocumentsV14"),l=(function(m){return m.document?new H(Ie.fromString(m.document.name).popFirst(5)):m.noDocument?H.fromSegments(m.noDocument.path):m.unknownDocument?H.fromSegments(m.unknownDocument.path):Z()})(o).path.toArray(),u={prefixPath:l.slice(0,l.length-2),collectionGroup:l[l.length-2],documentId:l[l.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};s.push(c.put(u))})).next((()=>V.waitFor(s)))}ai(e,t){const r=t.store("mutations"),s=bg(this.serializer),i=new Ag(ka.Zr,this.serializer.ct);return r.U().next((o=>{const c=new Map;return o.forEach((l=>{var u;let d=(u=c.get(l.userId))!==null&&u!==void 0?u:fe();yr(this.serializer,l).keys().forEach((m=>d=d.add(m))),c.set(l.userId,d)})),V.forEach(c,((l,u)=>{const d=new pt(u),m=Ca.lt(this.serializer,d),g=i.getIndexManager(d),_=Na.lt(d,this.serializer,g,i.referenceDelegate);return new xg(s,_,m,g).recalculateAndSaveOverlaysForDocumentKeys(new Wc(t,At.oe),l).next()}))}))}}function ff(n){n.createObjectStore("targetDocuments",{keyPath:DT}).createIndex("documentTargetsIndex",VT,{unique:!0}),n.createObjectStore("targets",{keyPath:"targetId"}).createIndex("queryTargetsIndex",kT,{unique:!0}),n.createObjectStore("targetGlobal")}const pc="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.";class eu{constructor(e,t,r,s,i,o,c,l,u,d,m=17){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=r,this.ui=i,this.window=o,this.document=c,this.ci=u,this.li=d,this.hi=m,this.Qr=null,this.Kr=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Pi=null,this.inForeground=!1,this.Ii=null,this.Ti=null,this.Ei=Number.NEGATIVE_INFINITY,this.di=g=>Promise.resolve(),!eu.D())throw new q(j.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new Xb(this,s),this.Ai=t+"main",this.serializer=new pg(l),this.Ri=new Wn(this.Ai,this.hi,new u0(this.serializer)),this.$r=new Fb,this.Ur=new Wb(this.referenceDelegate,this.serializer),this.remoteDocumentCache=bg(this.serializer),this.Gr=new jb,this.window&&this.window.localStorage?this.Vi=this.window.localStorage:(this.Vi=null,d===!1&&Ge("IndexedDbPersistence","LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.mi().then((()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new q(j.FAILED_PRECONDITION,pc);return this.fi(),this.gi(),this.pi(),this.runTransaction("getHighestListenSequenceNumber","readonly",(e=>this.Ur.getHighestSequenceNumber(e)))})).then((e=>{this.Qr=new At(e,this.ci)})).then((()=>{this.Kr=!0})).catch((e=>(this.Ri&&this.Ri.close(),Promise.reject(e))))}yi(e){return this.di=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ri.L((async t=>{t.newVersion===null&&await e()}))}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.ui.enqueueAndForget((async()=>{this.started&&await this.mi()})))}mi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",(e=>To(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next((()=>{if(this.isPrimary)return this.wi(e).next((t=>{t||(this.isPrimary=!1,this.ui.enqueueRetryable((()=>this.di(!1))))}))})).next((()=>this.Si(e))).next((t=>this.isPrimary&&!t?this.bi(e).next((()=>!1)):!!t&&this.Di(e).next((()=>!0)))))).catch((e=>{if(nr(e))return B("IndexedDbPersistence","Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return B("IndexedDbPersistence","Releasing owner lease after error during lease refresh",e),!1})).then((e=>{this.isPrimary!==e&&this.ui.enqueueRetryable((()=>this.di(e))),this.isPrimary=e}))}wi(e){return Zs(e).get("owner").next((t=>V.resolve(this.vi(t))))}Ci(e){return To(e).delete(this.clientId)}async Fi(){if(this.isPrimary&&!this.Mi(this.Ei,18e5)){this.Ei=Date.now();const e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",(t=>{const r=st(t,"clientMetadata");return r.U().next((s=>{const i=this.xi(s,18e5),o=s.filter((c=>i.indexOf(c)===-1));return V.forEach(o,(c=>r.delete(c.clientId))).next((()=>o))}))})).catch((()=>[]));if(this.Vi)for(const t of e)this.Vi.removeItem(this.Oi(t.clientId))}}pi(){this.Ti=this.ui.enqueueAfterDelay("client_metadata_refresh",4e3,(()=>this.mi().then((()=>this.Fi())).then((()=>this.pi()))))}vi(e){return!!e&&e.ownerId===this.clientId}Si(e){return this.li?V.resolve(!0):Zs(e).get("owner").next((t=>{if(t!==null&&this.Mi(t.leaseTimestampMs,5e3)&&!this.Ni(t.ownerId)){if(this.vi(t)&&this.networkEnabled)return!0;if(!this.vi(t)){if(!t.allowTabSynchronization)throw new q(j.FAILED_PRECONDITION,pc);return!1}}return!(!this.networkEnabled||!this.inForeground)||To(e).U().next((r=>this.xi(r,5e3).find((s=>{if(this.clientId!==s.clientId){const i=!this.networkEnabled&&s.networkEnabled,o=!this.inForeground&&s.inForeground,c=this.networkEnabled===s.networkEnabled;if(i||o&&c)return!0}return!1}))===void 0))})).next((t=>(this.isPrimary!==t&&B("IndexedDbPersistence",`Client ${t?"is":"is not"} eligible for a primary lease.`),t)))}async shutdown(){this.Kr=!1,this.Li(),this.Ti&&(this.Ti.cancel(),this.Ti=null),this.Bi(),this.ki(),await this.Ri.runTransaction("shutdown","readwrite",["owner","clientMetadata"],(e=>{const t=new Wc(e,At.oe);return this.bi(t).next((()=>this.Ci(t)))})),this.Ri.close(),this.qi()}xi(e,t){return e.filter((r=>this.Mi(r.updateTimeMs,t)&&!this.Ni(r.clientId)))}Qi(){return this.runTransaction("getActiveClients","readonly",(e=>To(e).U().next((t=>this.xi(t,18e5).map((r=>r.clientId))))))}get started(){return this.Kr}getGlobalsCache(){return this.$r}getMutationQueue(e,t){return Na.lt(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new Kb(e,this.serializer.ct.databaseId)}getDocumentOverlayCache(e){return Ca.lt(this.serializer,e)}getBundleCache(){return this.Gr}runTransaction(e,t,r){B("IndexedDbPersistence","Starting transaction:",e);const s=t==="readonly"?"readonly":"readwrite",i=(function(l){return l===17?GT:l===16?zT:l===15?jl:l===14?xp:l===13?bp:l===12?qT:l===11?Tp:void Z()})(this.hi);let o;return this.Ri.runTransaction(e,s,i,(c=>(o=new Wc(c,this.Qr?this.Qr.next():At.oe),t==="readwrite-primary"?this.wi(o).next((l=>!!l||this.Si(o))).next((l=>{if(!l)throw Ge(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.ui.enqueueRetryable((()=>this.di(!1))),new q(j.FAILED_PRECONDITION,yp);return r(o)})).next((l=>this.Di(o).next((()=>l)))):this.Ki(o).next((()=>r(o)))))).then((c=>(o.raiseOnCommittedEvent(),c)))}Ki(e){return Zs(e).get("owner").next((t=>{if(t!==null&&this.Mi(t.leaseTimestampMs,5e3)&&!this.Ni(t.ownerId)&&!this.vi(t)&&!(this.li||this.allowTabSynchronization&&t.allowTabSynchronization))throw new q(j.FAILED_PRECONDITION,pc)}))}Di(e){const t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return Zs(e).put("owner",t)}static D(){return Wn.D()}bi(e){const t=Zs(e);return t.get("owner").next((r=>this.vi(r)?(B("IndexedDbPersistence","Releasing primary lease."),t.delete("owner")):V.resolve()))}Mi(e,t){const r=Date.now();return!(e<r-t)&&(!(e>r)||(Ge(`Detected an update time that is in the future: ${e} > ${r}`),!1))}fi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Ii=()=>{this.ui.enqueueAndForget((()=>(this.inForeground=this.document.visibilityState==="visible",this.mi())))},this.document.addEventListener("visibilitychange",this.Ii),this.inForeground=this.document.visibilityState==="visible")}Bi(){this.Ii&&(this.document.removeEventListener("visibilitychange",this.Ii),this.Ii=null)}gi(){var e;typeof((e=this.window)===null||e===void 0?void 0:e.addEventListener)=="function"&&(this.Pi=()=>{this.Li();const t=/(?:Version|Mobile)\/1[456]/;wm()&&(navigator.appVersion.match(t)||navigator.userAgent.match(t))&&this.ui.enterRestrictedMode(!0),this.ui.enqueueAndForget((()=>this.shutdown()))},this.window.addEventListener("pagehide",this.Pi))}ki(){this.Pi&&(this.window.removeEventListener("pagehide",this.Pi),this.Pi=null)}Ni(e){var t;try{const r=((t=this.Vi)===null||t===void 0?void 0:t.getItem(this.Oi(e)))!==null;return B("IndexedDbPersistence",`Client '${e}' ${r?"is":"is not"} zombied in LocalStorage`),r}catch(r){return Ge("IndexedDbPersistence","Failed to get zombied client id.",r),!1}}Li(){if(this.Vi)try{this.Vi.setItem(this.Oi(this.clientId),String(Date.now()))}catch(e){Ge("Failed to set zombie client id.",e)}}qi(){if(this.Vi)try{this.Vi.removeItem(this.Oi(this.clientId))}catch{}}Oi(e){return`firestore_zombie_${this.persistenceKey}_${e}`}}function Zs(n){return st(n,"owner")}function To(n){return st(n,"clientMetadata")}function Sg(n,e){let t=n.projectId;return n.isDefaultDatabase||(t+="."+n.database),"firestore/"+e+"/"+t+"/"}/**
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
 */class tu{constructor(e,t,r,s){this.targetId=e,this.fromCache=t,this.$i=r,this.Ui=s}static Wi(e,t){let r=fe(),s=fe();for(const i of t.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new tu(e,t.fromCache,r,s)}}/**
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
 */class h0{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class Rg{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=(function(){return wm()?8:wp(nt())>0?6:4})()}initialize(e,t){this.Ji=e,this.indexManager=t,this.Gi=!0}getDocumentsMatchingQuery(e,t,r,s){const i={result:null};return this.Yi(e,t).next((o=>{i.result=o})).next((()=>{if(!i.result)return this.Zi(e,t,s,r).next((o=>{i.result=o}))})).next((()=>{if(i.result)return;const o=new h0;return this.Xi(e,t,o).next((c=>{if(i.result=c,this.zi)return this.es(e,t,o,c.size)}))})).next((()=>i.result))}es(e,t,r,s){return r.documentReadCount<this.ji?(Zr()<=pe.DEBUG&&B("QueryEngine","SDK will not create cache indexes for query:",es(t),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),V.resolve()):(Zr()<=pe.DEBUG&&B("QueryEngine","Query:",es(t),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.Hi*s?(Zr()<=pe.DEBUG&&B("QueryEngine","The SDK decides to create cache indexes for query:",es(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Ot(t))):V.resolve())}Yi(e,t){if(jd(t))return V.resolve(null);let r=Ot(t);return this.indexManager.getIndexType(e,r).next((s=>s===0?null:(t.limit!==null&&s===1&&(t=ra(t,null,"F"),r=Ot(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((i=>{const o=fe(...i);return this.Ji.getDocuments(e,o).next((c=>this.indexManager.getMinOffset(e,r).next((l=>{const u=this.ts(t,c);return this.ns(t,u,o,l.readTime)?this.Yi(e,ra(t,null,"F")):this.rs(e,u,t,l)}))))})))))}Zi(e,t,r,s){return jd(t)||s.isEqual(ne.min())?V.resolve(null):this.Ji.getDocuments(e,r).next((i=>{const o=this.ts(t,i);return this.ns(t,o,r,s)?V.resolve(null):(Zr()<=pe.DEBUG&&B("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),es(t)),this.rs(e,o,t,gp(s,-1)).next((c=>c)))}))}ts(e,t){let r=new be(qp(e));return t.forEach(((s,i)=>{zi(e,i)&&(r=r.add(i))})),r}ns(e,t,r,s){if(e.limit===null)return!1;if(r.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Xi(e,t,r){return Zr()<=pe.DEBUG&&B("QueryEngine","Using full collection scan to execute query:",es(t)),this.Ji.getDocumentsMatchingQuery(e,t,Lt.min(),r)}rs(e,t,r,s){return this.Ji.getDocumentsMatchingQuery(e,r,s).next((i=>(t.forEach((o=>{i=i.insert(o.key,o)})),i)))}}/**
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
 */class d0{constructor(e,t,r,s){this.persistence=e,this.ss=t,this.serializer=s,this.os=new Re(ae),this._s=new rr((i=>kr(i)),$i),this.us=new Map,this.cs=e.getRemoteDocumentCache(),this.Ur=e.getTargetCache(),this.Gr=e.getBundleCache(),this.ls(r)}ls(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new xg(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.os)))}}function Pg(n,e,t,r){return new d0(n,e,t,r)}async function Cg(n,e){const t=J(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let s;return t.mutationQueue.getAllMutationBatches(r).next((i=>(s=i,t.ls(e),t.mutationQueue.getAllMutationBatches(r)))).next((i=>{const o=[],c=[];let l=fe();for(const u of s){o.push(u.batchId);for(const d of u.mutations)l=l.add(d.key)}for(const u of i){c.push(u.batchId);for(const d of u.mutations)l=l.add(d.key)}return t.localDocuments.getDocuments(r,l).next((u=>({hs:u,removedBatchIds:o,addedBatchIds:c})))}))}))}function f0(n,e){const t=J(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{const s=e.batch.keys(),i=t.cs.newChangeBuffer({trackRemovals:!0});return(function(c,l,u,d){const m=u.batch,g=m.keys();let _=V.resolve();return g.forEach((v=>{_=_.next((()=>d.getEntry(l,v))).next((A=>{const b=u.docVersions.get(v);te(b!==null),A.version.compareTo(b)<0&&(m.applyToRemoteDocument(A,u),A.isValidDocument()&&(A.setReadTime(u.commitVersion),d.addEntry(A)))}))})),_.next((()=>c.mutationQueue.removeMutationBatch(l,m)))})(t,r,e,i).next((()=>i.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let l=fe();for(let u=0;u<c.mutationResults.length;++u)c.mutationResults[u].transformResults.length>0&&(l=l.add(c.batch.mutations[u].key));return l})(e)))).next((()=>t.localDocuments.getDocuments(r,s)))}))}function Ng(n){const e=J(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.Ur.getLastRemoteSnapshotVersion(t)))}function m0(n,e){const t=J(n),r=e.snapshotVersion;let s=t.os;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{const o=t.cs.newChangeBuffer({trackRemovals:!0});s=t.os;const c=[];e.targetChanges.forEach(((d,m)=>{const g=s.get(m);if(!g)return;c.push(t.Ur.removeMatchingKeys(i,d.removedDocuments,m).next((()=>t.Ur.addMatchingKeys(i,d.addedDocuments,m))));let _=g.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(m)!==null?_=_.withResumeToken(He.EMPTY_BYTE_STRING,ne.min()).withLastLimboFreeSnapshotVersion(ne.min()):d.resumeToken.approximateByteSize()>0&&(_=_.withResumeToken(d.resumeToken,r)),s=s.insert(m,_),(function(A,b,N){return A.resumeToken.approximateByteSize()===0||b.snapshotVersion.toMicroseconds()-A.snapshotVersion.toMicroseconds()>=3e8?!0:N.addedDocuments.size+N.modifiedDocuments.size+N.removedDocuments.size>0})(g,_,d)&&c.push(t.Ur.updateTargetData(i,_))}));let l=kt(),u=fe();if(e.documentUpdates.forEach((d=>{e.resolvedLimboDocuments.has(d)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,d))})),c.push(p0(i,o,e.documentUpdates).next((d=>{l=d.Ps,u=d.Is}))),!r.isEqual(ne.min())){const d=t.Ur.getLastRemoteSnapshotVersion(i).next((m=>t.Ur.setTargetsMetadata(i,i.currentSequenceNumber,r)));c.push(d)}return V.waitFor(c).next((()=>o.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,l,u))).next((()=>l))})).then((i=>(t.os=s,i)))}function p0(n,e,t){let r=fe(),s=fe();return t.forEach((i=>r=r.add(i))),e.getEntries(n,r).next((i=>{let o=kt();return t.forEach(((c,l)=>{const u=i.get(c);l.isFoundDocument()!==u.isFoundDocument()&&(s=s.add(c)),l.isNoDocument()&&l.version.isEqual(ne.min())?(e.removeEntry(c,l.readTime),o=o.insert(c,l)):!u.isValidDocument()||l.version.compareTo(u.version)>0||l.version.compareTo(u.version)===0&&u.hasPendingWrites?(e.addEntry(l),o=o.insert(c,l)):B("LocalStore","Ignoring outdated watch update for ",c,". Current version:",u.version," Watch version:",l.version)})),{Ps:o,Is:s}}))}function g0(n,e){const t=J(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=-1),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function la(n,e){const t=J(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let s;return t.Ur.getTargetData(r,e).next((i=>i?(s=i,V.resolve(s)):t.Ur.allocateTargetId(r).next((o=>(s=new mn(e,o,"TargetPurposeListen",r.currentSequenceNumber),t.Ur.addTargetData(r,s).next((()=>s)))))))})).then((r=>{const s=t.os.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.os=t.os.insert(r.targetId,r),t._s.set(e,r.targetId)),r}))}async function ys(n,e,t){const r=J(n),s=r.os.get(e),i=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",i,(o=>r.persistence.referenceDelegate.removeTarget(o,s)))}catch(o){if(!nr(o))throw o;B("LocalStore",`Failed to update sequence numbers for target ${e}: ${o}`)}r.os=r.os.remove(e),r._s.delete(s.target)}function al(n,e,t){const r=J(n);let s=ne.min(),i=fe();return r.persistence.runTransaction("Execute query","readwrite",(o=>(function(l,u,d){const m=J(l),g=m._s.get(d);return g!==void 0?V.resolve(m.os.get(g)):m.Ur.getTargetData(u,d)})(r,o,Ot(e)).next((c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.Ur.getMatchingKeysForTargetId(o,c.targetId).next((l=>{i=l}))})).next((()=>r.ss.getDocumentsMatchingQuery(o,e,t?s:ne.min(),t?i:fe()))).next((c=>(Vg(r,$p(e),c),{documents:c,Ts:i})))))}function kg(n,e){const t=J(n),r=J(t.Ur),s=t.os.get(e);return s?Promise.resolve(s.target):t.persistence.runTransaction("Get target data","readonly",(i=>r.ot(i,e).next((o=>o?o.target:null))))}function Dg(n,e){const t=J(n),r=t.us.get(e)||ne.min();return t.persistence.runTransaction("Get new document changes","readonly",(s=>t.cs.getAllFromCollectionGroup(s,e,gp(r,-1),Number.MAX_SAFE_INTEGER))).then((s=>(Vg(t,e,s),s)))}function Vg(n,e,t){let r=n.us.get(e)||ne.min();t.forEach(((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)})),n.us.set(e,r)}function mf(n,e){return`firestore_clients_${n}_${e}`}function pf(n,e,t){let r=`firestore_mutations_${n}_${t}`;return e.isAuthenticated()&&(r+=`_${e.uid}`),r}function gc(n,e){return`firestore_targets_${n}_${e}`}class ua{constructor(e,t,r,s){this.user=e,this.batchId=t,this.state=r,this.error=s}static Rs(e,t,r){const s=JSON.parse(r);let i,o=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return o&&s.error&&(o=typeof s.error.message=="string"&&typeof s.error.code=="string",o&&(i=new q(s.error.code,s.error.message))),o?new ua(e,t,s.state,i):(Ge("SharedClientState",`Failed to parse mutation state for ID '${t}': ${r}`),null)}Vs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class gi{constructor(e,t,r){this.targetId=e,this.state=t,this.error=r}static Rs(e,t){const r=JSON.parse(t);let s,i=typeof r=="object"&&["not-current","current","rejected"].indexOf(r.state)!==-1&&(r.error===void 0||typeof r.error=="object");return i&&r.error&&(i=typeof r.error.message=="string"&&typeof r.error.code=="string",i&&(s=new q(r.error.code,r.error.message))),i?new gi(e,r.state,s):(Ge("SharedClientState",`Failed to parse target state for ID '${e}': ${t}`),null)}Vs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class ha{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static Rs(e,t){const r=JSON.parse(t);let s=typeof r=="object"&&r.activeTargetIds instanceof Array,i=$l();for(let o=0;s&&o<r.activeTargetIds.length;++o)s=Ip(r.activeTargetIds[o]),i=i.add(r.activeTargetIds[o]);return s?new ha(e,i):(Ge("SharedClientState",`Failed to parse client data for instance '${e}': ${t}`),null)}}class nu{constructor(e,t){this.clientId=e,this.onlineState=t}static Rs(e){const t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new nu(t.clientId,t.onlineState):(Ge("SharedClientState",`Failed to parse online state: ${e}`),null)}}class cl{constructor(){this.activeTargetIds=$l()}fs(e){this.activeTargetIds=this.activeTargetIds.add(e)}gs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Vs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class _c{constructor(e,t,r,s,i){this.window=e,this.ui=t,this.persistenceKey=r,this.ps=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.ys=this.ws.bind(this),this.Ss=new Re(ae),this.started=!1,this.bs=[];const o=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.Ds=mf(this.persistenceKey,this.ps),this.vs=(function(l){return`firestore_sequence_number_${l}`})(this.persistenceKey),this.Ss=this.Ss.insert(this.ps,new cl),this.Cs=new RegExp(`^firestore_clients_${o}_([^_]*)$`),this.Fs=new RegExp(`^firestore_mutations_${o}_(\\d+)(?:_(.*))?$`),this.Ms=new RegExp(`^firestore_targets_${o}_(\\d+)$`),this.xs=(function(l){return`firestore_online_state_${l}`})(this.persistenceKey),this.Os=(function(l){return`firestore_bundle_loaded_v2_${l}`})(this.persistenceKey),this.window.addEventListener("storage",this.ys)}static D(e){return!(!e||!e.localStorage)}async start(){const e=await this.syncEngine.Qi();for(const r of e){if(r===this.ps)continue;const s=this.getItem(mf(this.persistenceKey,r));if(s){const i=ha.Rs(r,s);i&&(this.Ss=this.Ss.insert(i.clientId,i))}}this.Ns();const t=this.storage.getItem(this.xs);if(t){const r=this.Ls(t);r&&this.Bs(r)}for(const r of this.bs)this.ws(r);this.bs=[],this.window.addEventListener("pagehide",(()=>this.shutdown())),this.started=!0}writeSequenceNumber(e){this.setItem(this.vs,JSON.stringify(e))}getAllActiveQueryTargets(){return this.ks(this.Ss)}isActiveQueryTarget(e){let t=!1;return this.Ss.forEach(((r,s)=>{s.activeTargetIds.has(e)&&(t=!0)})),t}addPendingMutation(e){this.qs(e,"pending")}updateMutationState(e,t,r){this.qs(e,t,r),this.Qs(e)}addLocalQueryTarget(e,t=!0){let r="not-current";if(this.isActiveQueryTarget(e)){const s=this.storage.getItem(gc(this.persistenceKey,e));if(s){const i=gi.Rs(e,s);i&&(r=i.state)}}return t&&this.Ks.fs(e),this.Ns(),r}removeLocalQueryTarget(e){this.Ks.gs(e),this.Ns()}isLocalQueryTarget(e){return this.Ks.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(gc(this.persistenceKey,e))}updateQueryState(e,t,r){this.$s(e,t,r)}handleUserChange(e,t,r){t.forEach((s=>{this.Qs(s)})),this.currentUser=e,r.forEach((s=>{this.addPendingMutation(s)}))}setOnlineState(e){this.Us(e)}notifyBundleLoaded(e){this.Ws(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.ys),this.removeItem(this.Ds),this.started=!1)}getItem(e){const t=this.storage.getItem(e);return B("SharedClientState","READ",e,t),t}setItem(e,t){B("SharedClientState","SET",e,t),this.storage.setItem(e,t)}removeItem(e){B("SharedClientState","REMOVE",e),this.storage.removeItem(e)}ws(e){const t=e;if(t.storageArea===this.storage){if(B("SharedClientState","EVENT",t.key,t.newValue),t.key===this.Ds)return void Ge("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.ui.enqueueRetryable((async()=>{if(this.started){if(t.key!==null){if(this.Cs.test(t.key)){if(t.newValue==null){const r=this.Gs(t.key);return this.zs(r,null)}{const r=this.js(t.key,t.newValue);if(r)return this.zs(r.clientId,r)}}else if(this.Fs.test(t.key)){if(t.newValue!==null){const r=this.Hs(t.key,t.newValue);if(r)return this.Js(r)}}else if(this.Ms.test(t.key)){if(t.newValue!==null){const r=this.Ys(t.key,t.newValue);if(r)return this.Zs(r)}}else if(t.key===this.xs){if(t.newValue!==null){const r=this.Ls(t.newValue);if(r)return this.Bs(r)}}else if(t.key===this.vs){const r=(function(i){let o=At.oe;if(i!=null)try{const c=JSON.parse(i);te(typeof c=="number"),o=c}catch(c){Ge("SharedClientState","Failed to read sequence number from WebStorage",c)}return o})(t.newValue);r!==At.oe&&this.sequenceNumberHandler(r)}else if(t.key===this.Os){const r=this.Xs(t.newValue);await Promise.all(r.map((s=>this.syncEngine.eo(s))))}}}else this.bs.push(t)}))}}get Ks(){return this.Ss.get(this.ps)}Ns(){this.setItem(this.Ds,this.Ks.Vs())}qs(e,t,r){const s=new ua(this.currentUser,e,t,r),i=pf(this.persistenceKey,this.currentUser,e);this.setItem(i,s.Vs())}Qs(e){const t=pf(this.persistenceKey,this.currentUser,e);this.removeItem(t)}Us(e){const t={clientId:this.ps,onlineState:e};this.storage.setItem(this.xs,JSON.stringify(t))}$s(e,t,r){const s=gc(this.persistenceKey,e),i=new gi(e,t,r);this.setItem(s,i.Vs())}Ws(e){const t=JSON.stringify(Array.from(e));this.setItem(this.Os,t)}Gs(e){const t=this.Cs.exec(e);return t?t[1]:null}js(e,t){const r=this.Gs(e);return ha.Rs(r,t)}Hs(e,t){const r=this.Fs.exec(e),s=Number(r[1]),i=r[2]!==void 0?r[2]:null;return ua.Rs(new pt(i),s,t)}Ys(e,t){const r=this.Ms.exec(e),s=Number(r[1]);return gi.Rs(s,t)}Ls(e){return nu.Rs(e)}Xs(e){return JSON.parse(e)}async Js(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.no(e.batchId,e.state,e.error);B("SharedClientState",`Ignoring mutation for non-active user ${e.user.uid}`)}Zs(e){return this.syncEngine.ro(e.targetId,e.state,e.error)}zs(e,t){const r=t?this.Ss.insert(e,t):this.Ss.remove(e),s=this.ks(this.Ss),i=this.ks(r),o=[],c=[];return i.forEach((l=>{s.has(l)||o.push(l)})),s.forEach((l=>{i.has(l)||c.push(l)})),this.syncEngine.io(o,c).then((()=>{this.Ss=r}))}Bs(e){this.Ss.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}ks(e){let t=$l();return e.forEach(((r,s)=>{t=t.unionWith(s.activeTargetIds)})),t}}class Og{constructor(){this.so=new cl,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.so.fs(e),this.oo[e]||"not-current"}updateQueryState(e,t,r){this.oo[e]=t}removeLocalQueryTarget(e){this.so.gs(e)}isLocalQueryTarget(e){return this.so.activeTargetIds.has(e)}clearQueryState(e){delete this.oo[e]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(e){return this.so.activeTargetIds.has(e)}start(){return this.so=new cl,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class _0{_o(e){}shutdown(){}}/**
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
 */class gf{constructor(){this.ao=()=>this.uo(),this.co=()=>this.lo(),this.ho=[],this.Po()}_o(e){this.ho.push(e)}shutdown(){window.removeEventListener("online",this.ao),window.removeEventListener("offline",this.co)}Po(){window.addEventListener("online",this.ao),window.addEventListener("offline",this.co)}uo(){B("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const e of this.ho)e(0)}lo(){B("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const e of this.ho)e(1)}static D(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let bo=null;function yc(){return bo===null?bo=(function(){return 268435456+Math.round(2147483648*Math.random())})():bo++,"0x"+bo.toString(16)}/**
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
 */const y0={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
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
 */class v0{constructor(e){this.Io=e.Io,this.To=e.To}Eo(e){this.Ao=e}Ro(e){this.Vo=e}mo(e){this.fo=e}onMessage(e){this.po=e}close(){this.To()}send(e){this.Io(e)}yo(){this.Ao()}wo(){this.Vo()}So(e){this.fo(e)}bo(e){this.po(e)}}/**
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
 */const ft="WebChannelConnection";class w0 extends class{constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;const r=t.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Do=r+"://"+t.host,this.vo=`projects/${s}/databases/${i}`,this.Co=this.databaseId.database==="(default)"?`project_id=${s}`:`project_id=${s}&database_id=${i}`}get Fo(){return!1}Mo(t,r,s,i,o){const c=yc(),l=this.xo(t,r.toUriEncodedString());B("RestConnection",`Sending RPC '${t}' ${c}:`,l,s);const u={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(u,i,o),this.No(t,l,u,s).then((d=>(B("RestConnection",`Received RPC '${t}' ${c}: `,d),d)),(d=>{throw xi("RestConnection",`RPC '${t}' ${c} failed with error: `,d,"url: ",l,"request:",s),d}))}Lo(t,r,s,i,o,c){return this.Mo(t,r,s,i,o)}Oo(t,r,s){t["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Ss})(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),r&&r.headers.forEach(((i,o)=>t[o]=i)),s&&s.headers.forEach(((i,o)=>t[o]=i))}xo(t,r){const s=y0[t];return`${this.Do}/v1/${r}:${s}`}terminate(){}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}No(e,t,r,s){const i=yc();return new Promise(((o,c)=>{const l=new lp;l.setWithCredentials(!0),l.listenOnce(up.COMPLETE,(()=>{try{switch(l.getLastErrorCode()){case Do.NO_ERROR:const d=l.getResponseJson();B(ft,`XHR for RPC '${e}' ${i} received:`,JSON.stringify(d)),o(d);break;case Do.TIMEOUT:B(ft,`RPC '${e}' ${i} timed out`),c(new q(j.DEADLINE_EXCEEDED,"Request time out"));break;case Do.HTTP_ERROR:const m=l.getStatus();if(B(ft,`RPC '${e}' ${i} failed with status:`,m,"response text:",l.getResponseText()),m>0){let g=l.getResponseJson();Array.isArray(g)&&(g=g[0]);const _=g==null?void 0:g.error;if(_&&_.status&&_.message){const v=(function(b){const N=b.toLowerCase().replace(/_/g,"-");return Object.values(j).indexOf(N)>=0?N:j.UNKNOWN})(_.status);c(new q(v,_.message))}else c(new q(j.UNKNOWN,"Server responded with status "+l.getStatus()))}else c(new q(j.UNAVAILABLE,"Connection failed."));break;default:Z()}}finally{B(ft,`RPC '${e}' ${i} completed.`)}}));const u=JSON.stringify(s);B(ft,`RPC '${e}' ${i} sending request:`,s),l.send(t,"POST",u,r,15)}))}Bo(e,t,r){const s=yc(),i=[this.Do,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=fp(),c=dp(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(l.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(l.useFetchStreams=!0),this.Oo(l.initMessageHeaders,t,r),l.encodeInitMessageHeaders=!0;const d=i.join("");B(ft,`Creating RPC '${e}' stream ${s}: ${d}`,l);const m=o.createWebChannel(d,l);let g=!1,_=!1;const v=new v0({Io:b=>{_?B(ft,`Not sending because RPC '${e}' stream ${s} is closed:`,b):(g||(B(ft,`Opening RPC '${e}' stream ${s} transport.`),m.open(),g=!0),B(ft,`RPC '${e}' stream ${s} sending:`,b),m.send(b))},To:()=>m.close()}),A=(b,N,U)=>{b.listen(N,(F=>{try{U(F)}catch(M){setTimeout((()=>{throw M}),0)}}))};return A(m,ii.EventType.OPEN,(()=>{_||(B(ft,`RPC '${e}' stream ${s} transport opened.`),v.yo())})),A(m,ii.EventType.CLOSE,(()=>{_||(_=!0,B(ft,`RPC '${e}' stream ${s} transport closed`),v.So())})),A(m,ii.EventType.ERROR,(b=>{_||(_=!0,xi(ft,`RPC '${e}' stream ${s} transport errored:`,b),v.So(new q(j.UNAVAILABLE,"The operation could not be completed")))})),A(m,ii.EventType.MESSAGE,(b=>{var N;if(!_){const U=b.data[0];te(!!U);const F=U,M=F.error||((N=F[0])===null||N===void 0?void 0:N.error);if(M){B(ft,`RPC '${e}' stream ${s} received error:`,M);const O=M.status;let z=(function(E){const R=Ye[E];if(R!==void 0)return ng(R)})(O),S=M.message;z===void 0&&(z=j.INTERNAL,S="Unknown error status: "+O+" with message "+M.message),_=!0,v.So(new q(z,S)),m.close()}else B(ft,`RPC '${e}' stream ${s} received:`,U),v.bo(U)}})),A(c,hp.STAT_EVENT,(b=>{b.stat===Gc.PROXY?B(ft,`RPC '${e}' stream ${s} detected buffering proxy`):b.stat===Gc.NOPROXY&&B(ft,`RPC '${e}' stream ${s} detected no buffering proxy`)})),setTimeout((()=>{v.wo()}),0),v}}/**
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
 */function Mg(){return typeof window<"u"?window:null}function Uo(){return typeof document<"u"?document:null}/**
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
 */function Da(n){return new Ab(n,!0)}/**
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
 */class Lg{constructor(e,t,r=1e3,s=1.5,i=6e4){this.ui=e,this.timerId=t,this.ko=r,this.qo=s,this.Qo=i,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(e){this.cancel();const t=Math.floor(this.Ko+this.zo()),r=Math.max(0,Date.now()-this.Uo),s=Math.max(0,t-r);s>0&&B("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.Ko} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,s,(()=>(this.Uo=Date.now(),e()))),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}}/**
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
 */class jg{constructor(e,t,r,s,i,o,c,l){this.ui=e,this.Ho=r,this.Jo=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new Lg(e,t)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,(()=>this.__())))}a_(e){this.u_(),this.stream.send(e)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(e,t){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,e!==4?this.t_.reset():t&&t.code===j.RESOURCE_EXHAUSTED?(Ge(t.toString()),Ge("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):t&&t.code===j.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.mo(t)}l_(){}auth(){this.state=1;const e=this.h_(this.Yo),t=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,s])=>{this.Yo===t&&this.P_(r,s)}),(r=>{e((()=>{const s=new q(j.UNKNOWN,"Fetching auth token failed: "+r.message);return this.I_(s)}))}))}P_(e,t){const r=this.h_(this.Yo);this.stream=this.T_(e,t),this.stream.Eo((()=>{r((()=>this.listener.Eo()))})),this.stream.Ro((()=>{r((()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,(()=>(this.r_()&&(this.state=3),Promise.resolve()))),this.listener.Ro())))})),this.stream.mo((s=>{r((()=>this.I_(s)))})),this.stream.onMessage((s=>{r((()=>++this.e_==1?this.E_(s):this.onNext(s)))}))}i_(){this.state=5,this.t_.Go((async()=>{this.state=0,this.start()}))}I_(e){return B("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}h_(e){return t=>{this.ui.enqueueAndForget((()=>this.Yo===e?t():(B("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class I0 extends jg{constructor(e,t,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}T_(e,t){return this.connection.Bo("Listen",e,t)}E_(e){return this.onNext(e)}onNext(e){this.t_.reset();const t=Pb(this.serializer,e),r=(function(i){if(!("targetChange"in i))return ne.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?ne.min():o.readTime?Tt(o.readTime):ne.min()})(e);return this.listener.d_(t,r)}A_(e){const t={};t.database=nl(this.serializer),t.addTarget=(function(i,o){let c;const l=o.target;if(c=ta(l)?{documents:ug(i,l)}:{query:Jl(i,l)._t},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=ig(i,o.resumeToken);const u=el(i,o.expectedCount);u!==null&&(c.expectedCount=u)}else if(o.snapshotVersion.compareTo(ne.min())>0){c.readTime=_s(i,o.snapshotVersion.toTimestamp());const u=el(i,o.expectedCount);u!==null&&(c.expectedCount=u)}return c})(this.serializer,e);const r=kb(this.serializer,e);r&&(t.labels=r),this.a_(t)}R_(e){const t={};t.database=nl(this.serializer),t.removeTarget=e,this.a_(t)}}class E0 extends jg{constructor(e,t,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(e,t){return this.connection.Bo("Write",e,t)}E_(e){return te(!!e.streamToken),this.lastStreamToken=e.streamToken,te(!e.writeResults||e.writeResults.length===0),this.listener.f_()}onNext(e){te(!!e.streamToken),this.lastStreamToken=e.streamToken,this.t_.reset();const t=Cb(e.writeResults,e.commitTime),r=Tt(e.commitTime);return this.listener.g_(r,t)}p_(){const e={};e.database=nl(this.serializer),this.a_(e)}m_(e){const t={streamToken:this.lastStreamToken,writes:e.map((r=>ia(this.serializer,r)))};this.a_(t)}}/**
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
 */class T0 extends class{}{constructor(e,t,r,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=s,this.y_=!1}w_(){if(this.y_)throw new q(j.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(e,t,r,s){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,o])=>this.connection.Mo(e,tl(t,r),s,i,o))).catch((i=>{throw i.name==="FirebaseError"?(i.code===j.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new q(j.UNKNOWN,i.toString())}))}Lo(e,t,r,s,i){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([o,c])=>this.connection.Lo(e,tl(t,r),s,o,c,i))).catch((o=>{throw o.name==="FirebaseError"?(o.code===j.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new q(j.UNKNOWN,o.toString())}))}terminate(){this.y_=!0,this.connection.terminate()}}class b0{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve()))))}M_(e){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.C_("Offline")))}set(e){this.x_(),this.S_=0,e==="Online"&&(this.D_=!1),this.C_(e)}C_(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}F_(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?(Ge(t),this.D_=!1):B("OnlineStateTracker",t)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}}/**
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
 */class x0{constructor(e,t,r,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=i,this.k_._o((o=>{r.enqueueAndForget((async()=>{Ur(this)&&(B("RemoteStore","Restarting streams for network reachability change."),await(async function(l){const u=J(l);u.L_.add(4),await Hi(u),u.q_.set("Unknown"),u.L_.delete(4),await Va(u)})(this))}))})),this.q_=new b0(r,s)}}async function Va(n){if(Ur(n))for(const e of n.B_)await e(!0)}async function Hi(n){for(const e of n.B_)await e(!1)}function Oa(n,e){const t=J(n);t.N_.has(e.targetId)||(t.N_.set(e.targetId,e),iu(t)?su(t):Ns(t).r_()&&ru(t,e))}function vs(n,e){const t=J(n),r=Ns(t);t.N_.delete(e),r.r_()&&Fg(t,e),t.N_.size===0&&(r.r_()?r.o_():Ur(t)&&t.q_.set("Unknown"))}function ru(n,e){if(n.Q_.xe(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ne.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}Ns(n).A_(e)}function Fg(n,e){n.Q_.xe(e),Ns(n).R_(e)}function su(n){n.Q_=new Eb({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),ot:e=>n.N_.get(e)||null,tt:()=>n.datastore.serializer.databaseId}),Ns(n).start(),n.q_.v_()}function iu(n){return Ur(n)&&!Ns(n).n_()&&n.N_.size>0}function Ur(n){return J(n).L_.size===0}function Ug(n){n.Q_=void 0}async function A0(n){n.q_.set("Online")}async function S0(n){n.N_.forEach(((e,t)=>{ru(n,e)}))}async function R0(n,e){Ug(n),iu(n)?(n.q_.M_(e),su(n)):n.q_.set("Unknown")}async function P0(n,e,t){if(n.q_.set("Online"),e instanceof sg&&e.state===2&&e.cause)try{await(async function(s,i){const o=i.cause;for(const c of i.targetIds)s.N_.has(c)&&(await s.remoteSyncer.rejectListen(c,o),s.N_.delete(c),s.Q_.removeTarget(c))})(n,e)}catch(r){B("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),r),await da(n,r)}else if(e instanceof Fo?n.Q_.Ke(e):e instanceof rg?n.Q_.He(e):n.Q_.We(e),!t.isEqual(ne.min()))try{const r=await Ng(n.localStore);t.compareTo(r)>=0&&await(function(i,o){const c=i.Q_.rt(o);return c.targetChanges.forEach(((l,u)=>{if(l.resumeToken.approximateByteSize()>0){const d=i.N_.get(u);d&&i.N_.set(u,d.withResumeToken(l.resumeToken,o))}})),c.targetMismatches.forEach(((l,u)=>{const d=i.N_.get(l);if(!d)return;i.N_.set(l,d.withResumeToken(He.EMPTY_BYTE_STRING,d.snapshotVersion)),Fg(i,l);const m=new mn(d.target,l,u,d.sequenceNumber);ru(i,m)})),i.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){B("RemoteStore","Failed to raise snapshot:",r),await da(n,r)}}async function da(n,e,t){if(!nr(e))throw e;n.L_.add(1),await Hi(n),n.q_.set("Offline"),t||(t=()=>Ng(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{B("RemoteStore","Retrying IndexedDB access"),await t(),n.L_.delete(1),await Va(n)}))}function Bg(n,e){return e().catch((t=>da(n,t,e)))}async function Cs(n){const e=J(n),t=Xn(e);let r=e.O_.length>0?e.O_[e.O_.length-1].batchId:-1;for(;C0(e);)try{const s=await g0(e.localStore,r);if(s===null){e.O_.length===0&&t.o_();break}r=s.batchId,N0(e,s)}catch(s){await da(e,s)}$g(e)&&qg(e)}function C0(n){return Ur(n)&&n.O_.length<10}function N0(n,e){n.O_.push(e);const t=Xn(n);t.r_()&&t.V_&&t.m_(e.mutations)}function $g(n){return Ur(n)&&!Xn(n).n_()&&n.O_.length>0}function qg(n){Xn(n).start()}async function k0(n){Xn(n).p_()}async function D0(n){const e=Xn(n);for(const t of n.O_)e.m_(t.mutations)}async function V0(n,e,t){const r=n.O_.shift(),s=Kl.from(r,e,t);await Bg(n,(()=>n.remoteSyncer.applySuccessfulWrite(s))),await Cs(n)}async function O0(n,e){e&&Xn(n).V_&&await(async function(r,s){if((function(o){return vb(o)&&o!==j.ABORTED})(s.code)){const i=r.O_.shift();Xn(r).s_(),await Bg(r,(()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s))),await Cs(r)}})(n,e),$g(n)&&qg(n)}async function _f(n,e){const t=J(n);t.asyncQueue.verifyOperationInProgress(),B("RemoteStore","RemoteStore received new credentials");const r=Ur(t);t.L_.add(3),await Hi(t),r&&t.q_.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.L_.delete(3),await Va(t)}async function ll(n,e){const t=J(n);e?(t.L_.delete(2),await Va(t)):e||(t.L_.add(2),await Hi(t),t.q_.set("Unknown"))}function Ns(n){return n.K_||(n.K_=(function(t,r,s){const i=J(t);return i.w_(),new I0(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{Eo:A0.bind(null,n),Ro:S0.bind(null,n),mo:R0.bind(null,n),d_:P0.bind(null,n)}),n.B_.push((async e=>{e?(n.K_.s_(),iu(n)?su(n):n.q_.set("Unknown")):(await n.K_.stop(),Ug(n))}))),n.K_}function Xn(n){return n.U_||(n.U_=(function(t,r,s){const i=J(t);return i.w_(),new E0(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{Eo:()=>Promise.resolve(),Ro:k0.bind(null,n),mo:O0.bind(null,n),f_:D0.bind(null,n),g_:V0.bind(null,n)}),n.B_.push((async e=>{e?(n.U_.s_(),await Cs(n)):(await n.U_.stop(),n.O_.length>0&&(B("RemoteStore",`Stopping write stream with ${n.O_.length} pending writes`),n.O_=[]))}))),n.U_}/**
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
 */class ou{constructor(e,t,r,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new zt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((o=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,s,i){const o=Date.now()+r,c=new ou(e,t,o,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new q(j.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function au(n,e){if(Ge("AsyncQueue",`${e}: ${n}`),nr(n))return new q(j.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */class as{constructor(e){this.comparator=e?(t,r)=>e(t,r)||H.comparator(t.key,r.key):(t,r)=>H.comparator(t.key,r.key),this.keyedMap=oi(),this.sortedSet=new Re(this.comparator)}static emptySet(e){return new as(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof as)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const r=new as;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}}/**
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
 */class yf{constructor(){this.W_=new Re(H.comparator)}track(e){const t=e.doc.key,r=this.W_.get(t);r?e.type!==0&&r.type===3?this.W_=this.W_.insert(t,e):e.type===3&&r.type!==1?this.W_=this.W_.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.W_=this.W_.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.W_=this.W_.remove(t):e.type===1&&r.type===2?this.W_=this.W_.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):Z():this.W_=this.W_.insert(t,e)}G_(){const e=[];return this.W_.inorderTraversal(((t,r)=>{e.push(r)})),e}}class ws{constructor(e,t,r,s,i,o,c,l,u){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=u}static fromInitialDocuments(e,t,r,s,i){const o=[];return t.forEach((c=>{o.push({type:0,doc:c})})),new ws(e,t,as.emptySet(t),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Sa(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==r[s].type||!t[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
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
 */class M0{constructor(){this.z_=void 0,this.j_=[]}H_(){return this.j_.some((e=>e.J_()))}}class L0{constructor(){this.queries=vf(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(t,r){const s=J(t),i=s.queries;s.queries=vf(),i.forEach(((o,c)=>{for(const l of c.j_)l.onError(r)}))})(this,new q(j.ABORTED,"Firestore shutting down"))}}function vf(){return new rr((n=>Bp(n)),Sa)}async function cu(n,e){const t=J(n);let r=3;const s=e.query;let i=t.queries.get(s);i?!i.H_()&&e.J_()&&(r=2):(i=new M0,r=e.J_()?0:1);try{switch(r){case 0:i.z_=await t.onListen(s,!0);break;case 1:i.z_=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(o){const c=au(o,`Initialization of query '${es(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.j_.push(e),e.Z_(t.onlineState),i.z_&&e.X_(i.z_)&&uu(t)}async function lu(n,e){const t=J(n),r=e.query;let s=3;const i=t.queries.get(r);if(i){const o=i.j_.indexOf(e);o>=0&&(i.j_.splice(o,1),i.j_.length===0?s=e.J_()?0:1:!i.H_()&&e.J_()&&(s=2))}switch(s){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function j0(n,e){const t=J(n);let r=!1;for(const s of e){const i=s.query,o=t.queries.get(i);if(o){for(const c of o.j_)c.X_(s)&&(r=!0);o.z_=s}}r&&uu(t)}function F0(n,e,t){const r=J(n),s=r.queries.get(e);if(s)for(const i of s.j_)i.onError(t);r.queries.delete(e)}function uu(n){n.Y_.forEach((e=>{e.next()}))}var ul,wf;(wf=ul||(ul={})).ea="default",wf.Cache="cache";class hu{constructor(e,t,r){this.query=e,this.ta=t,this.na=!1,this.ra=null,this.onlineState="Unknown",this.options=r||{}}X_(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new ws(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.na?this.ia(e)&&(this.ta.next(e),t=!0):this.sa(e,this.onlineState)&&(this.oa(e),t=!0),this.ra=e,t}onError(e){this.ta.error(e)}Z_(e){this.onlineState=e;let t=!1;return this.ra&&!this.na&&this.sa(this.ra,e)&&(this.oa(this.ra),t=!0),t}sa(e,t){if(!e.fromCache||!this.J_())return!0;const r=t!=="Offline";return(!this.options._a||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}ia(e){if(e.docChanges.length>0)return!0;const t=this.ra&&this.ra.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}oa(e){e=ws.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.na=!0,this.ta.next(e)}J_(){return this.options.source!==ul.Cache}}/**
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
 */class zg{constructor(e){this.key=e}}class Gg{constructor(e){this.key=e}}class U0{constructor(e,t){this.query=e,this.Ta=t,this.Ea=null,this.hasCachedResults=!1,this.current=!1,this.da=fe(),this.mutatedKeys=fe(),this.Aa=qp(e),this.Ra=new as(this.Aa)}get Va(){return this.Ta}ma(e,t){const r=t?t.fa:new yf,s=t?t.Ra:this.Ra;let i=t?t.mutatedKeys:this.mutatedKeys,o=s,c=!1;const l=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,u=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal(((d,m)=>{const g=s.get(d),_=zi(this.query,m)?m:null,v=!!g&&this.mutatedKeys.has(g.key),A=!!_&&(_.hasLocalMutations||this.mutatedKeys.has(_.key)&&_.hasCommittedMutations);let b=!1;g&&_?g.data.isEqual(_.data)?v!==A&&(r.track({type:3,doc:_}),b=!0):this.ga(g,_)||(r.track({type:2,doc:_}),b=!0,(l&&this.Aa(_,l)>0||u&&this.Aa(_,u)<0)&&(c=!0)):!g&&_?(r.track({type:0,doc:_}),b=!0):g&&!_&&(r.track({type:1,doc:g}),b=!0,(l||u)&&(c=!0)),b&&(_?(o=o.add(_),i=A?i.add(d):i.delete(d)):(o=o.delete(d),i=i.delete(d)))})),this.query.limit!==null)for(;o.size>this.query.limit;){const d=this.query.limitType==="F"?o.last():o.first();o=o.delete(d.key),i=i.delete(d.key),r.track({type:1,doc:d})}return{Ra:o,fa:r,ns:c,mutatedKeys:i}}ga(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,s){const i=this.Ra;this.Ra=e.Ra,this.mutatedKeys=e.mutatedKeys;const o=e.fa.G_();o.sort(((d,m)=>(function(_,v){const A=b=>{switch(b){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Z()}};return A(_)-A(v)})(d.type,m.type)||this.Aa(d.doc,m.doc))),this.pa(r),s=s!=null&&s;const c=t&&!s?this.ya():[],l=this.da.size===0&&this.current&&!s?1:0,u=l!==this.Ea;return this.Ea=l,o.length!==0||u?{snapshot:new ws(this.query,e.Ra,i,o,e.mutatedKeys,l===0,u,!1,!!r&&r.resumeToken.approximateByteSize()>0),wa:c}:{wa:c}}Z_(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Ra:this.Ra,fa:new yf,mutatedKeys:this.mutatedKeys,ns:!1},!1)):{wa:[]}}Sa(e){return!this.Ta.has(e)&&!!this.Ra.has(e)&&!this.Ra.get(e).hasLocalMutations}pa(e){e&&(e.addedDocuments.forEach((t=>this.Ta=this.Ta.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ta=this.Ta.delete(t))),this.current=e.current)}ya(){if(!this.current)return[];const e=this.da;this.da=fe(),this.Ra.forEach((r=>{this.Sa(r.key)&&(this.da=this.da.add(r.key))}));const t=[];return e.forEach((r=>{this.da.has(r)||t.push(new Gg(r))})),this.da.forEach((r=>{e.has(r)||t.push(new zg(r))})),t}ba(e){this.Ta=e.Ts,this.da=fe();const t=this.ma(e.documents);return this.applyChanges(t,!0)}Da(){return ws.fromInitialDocuments(this.query,this.Ra,this.mutatedKeys,this.Ea===0,this.hasCachedResults)}}class B0{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class $0{constructor(e){this.key=e,this.va=!1}}class q0{constructor(e,t,r,s,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Ca={},this.Fa=new rr((c=>Bp(c)),Sa),this.Ma=new Map,this.xa=new Set,this.Oa=new Re(H.comparator),this.Na=new Map,this.La=new Zl,this.Ba={},this.ka=new Map,this.qa=Or.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}}async function z0(n,e,t=!0){const r=Ma(n);let s;const i=r.Fa.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Da()):s=await Kg(r,e,t,!0),s}async function G0(n,e){const t=Ma(n);await Kg(t,e,!0,!1)}async function Kg(n,e,t,r){const s=await la(n.localStore,Ot(e)),i=s.targetId,o=n.sharedClientState.addLocalQueryTarget(i,t);let c;return r&&(c=await du(n,e,i,o==="current",s.resumeToken)),n.isPrimaryClient&&t&&Oa(n.remoteStore,s),c}async function du(n,e,t,r,s){n.Ka=(m,g,_)=>(async function(A,b,N,U){let F=b.view.ma(N);F.ns&&(F=await al(A.localStore,b.query,!1).then((({documents:S})=>b.view.ma(S,F))));const M=U&&U.targetChanges.get(b.targetId),O=U&&U.targetMismatches.get(b.targetId)!=null,z=b.view.applyChanges(F,A.isPrimaryClient,M,O);return hl(A,b.targetId,z.wa),z.snapshot})(n,m,g,_);const i=await al(n.localStore,e,!0),o=new U0(e,i.Ts),c=o.ma(i.documents),l=Wi.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",s),u=o.applyChanges(c,n.isPrimaryClient,l);hl(n,t,u.wa);const d=new B0(e,t,o);return n.Fa.set(e,d),n.Ma.has(t)?n.Ma.get(t).push(e):n.Ma.set(t,[e]),u.snapshot}async function K0(n,e,t){const r=J(n),s=r.Fa.get(e),i=r.Ma.get(s.targetId);if(i.length>1)return r.Ma.set(s.targetId,i.filter((o=>!Sa(o,e)))),void r.Fa.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await ys(r.localStore,s.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(s.targetId),t&&vs(r.remoteStore,s.targetId),Is(r,s.targetId)})).catch(tr)):(Is(r,s.targetId),await ys(r.localStore,s.targetId,!0))}async function W0(n,e){const t=J(n),r=t.Fa.get(e),s=t.Ma.get(r.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),vs(t.remoteStore,r.targetId))}async function H0(n,e,t){const r=gu(n);try{const s=await(function(o,c){const l=J(o),u=De.now(),d=c.reduce(((_,v)=>_.add(v.key)),fe());let m,g;return l.persistence.runTransaction("Locally write mutations","readwrite",(_=>{let v=kt(),A=fe();return l.cs.getEntries(_,d).next((b=>{v=b,v.forEach(((N,U)=>{U.isValidDocument()||(A=A.add(N))}))})).next((()=>l.localDocuments.getOverlayedDocuments(_,v))).next((b=>{m=b;const N=[];for(const U of c){const F=gb(U,m.get(U.key).overlayedDocument);F!=null&&N.push(new In(U.key,F,Cp(F.value.mapValue),tt.exists(!0)))}return l.mutationQueue.addMutationBatch(_,u,N,c)})).next((b=>{g=b;const N=b.applyToLocalDocumentSet(m,A);return l.documentOverlayCache.saveOverlays(_,b.batchId,N)}))})).then((()=>({batchId:g.batchId,changes:Gp(m)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),(function(o,c,l){let u=o.Ba[o.currentUser.toKey()];u||(u=new Re(ae)),u=u.insert(c,l),o.Ba[o.currentUser.toKey()]=u})(r,s.batchId,t),await sr(r,s.changes),await Cs(r.remoteStore)}catch(s){const i=au(s,"Failed to persist write");t.reject(i)}}async function Wg(n,e){const t=J(n);try{const r=await m0(t.localStore,e);e.targetChanges.forEach(((s,i)=>{const o=t.Na.get(i);o&&(te(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1),s.addedDocuments.size>0?o.va=!0:s.modifiedDocuments.size>0?te(o.va):s.removedDocuments.size>0&&(te(o.va),o.va=!1))})),await sr(t,r,e)}catch(r){await tr(r)}}function If(n,e,t){const r=J(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){const s=[];r.Fa.forEach(((i,o)=>{const c=o.view.Z_(e);c.snapshot&&s.push(c.snapshot)})),(function(o,c){const l=J(o);l.onlineState=c;let u=!1;l.queries.forEach(((d,m)=>{for(const g of m.j_)g.Z_(c)&&(u=!0)})),u&&uu(l)})(r.eventManager,e),s.length&&r.Ca.d_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function Q0(n,e,t){const r=J(n);r.sharedClientState.updateQueryState(e,"rejected",t);const s=r.Na.get(e),i=s&&s.key;if(i){let o=new Re(H.comparator);o=o.insert(i,je.newNoDocument(i,ne.min()));const c=fe().add(i),l=new Ki(ne.min(),new Map,new Re(ae),o,c);await Wg(r,l),r.Oa=r.Oa.remove(i),r.Na.delete(e),pu(r)}else await ys(r.localStore,e,!1).then((()=>Is(r,e,t))).catch(tr)}async function J0(n,e){const t=J(n),r=e.batch.batchId;try{const s=await f0(t.localStore,e);mu(t,r,null),fu(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await sr(t,s)}catch(s){await tr(s)}}async function Y0(n,e,t){const r=J(n);try{const s=await(function(o,c){const l=J(o);return l.persistence.runTransaction("Reject batch","readwrite-primary",(u=>{let d;return l.mutationQueue.lookupMutationBatch(u,c).next((m=>(te(m!==null),d=m.keys(),l.mutationQueue.removeMutationBatch(u,m)))).next((()=>l.mutationQueue.performConsistencyCheck(u))).next((()=>l.documentOverlayCache.removeOverlaysForBatchId(u,d,c))).next((()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(u,d))).next((()=>l.localDocuments.getDocuments(u,d)))}))})(r.localStore,e);mu(r,e,t),fu(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await sr(r,s)}catch(s){await tr(s)}}function fu(n,e){(n.ka.get(e)||[]).forEach((t=>{t.resolve()})),n.ka.delete(e)}function mu(n,e,t){const r=J(n);let s=r.Ba[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),r.Ba[r.currentUser.toKey()]=s}}function Is(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const r of n.Ma.get(e))n.Fa.delete(r),t&&n.Ca.$a(r,t);n.Ma.delete(e),n.isPrimaryClient&&n.La.gr(e).forEach((r=>{n.La.containsKey(r)||Hg(n,r)}))}function Hg(n,e){n.xa.delete(e.path.canonicalString());const t=n.Oa.get(e);t!==null&&(vs(n.remoteStore,t),n.Oa=n.Oa.remove(e),n.Na.delete(t),pu(n))}function hl(n,e,t){for(const r of t)r instanceof zg?(n.La.addReference(r.key,e),X0(n,r)):r instanceof Gg?(B("SyncEngine","Document no longer in limbo: "+r.key),n.La.removeReference(r.key,e),n.La.containsKey(r.key)||Hg(n,r.key)):Z()}function X0(n,e){const t=e.key,r=t.path.canonicalString();n.Oa.get(t)||n.xa.has(r)||(B("SyncEngine","New document in limbo: "+t),n.xa.add(r),pu(n))}function pu(n){for(;n.xa.size>0&&n.Oa.size<n.maxConcurrentLimboResolutions;){const e=n.xa.values().next().value;n.xa.delete(e);const t=new H(Ie.fromString(e)),r=n.qa.next();n.Na.set(r,new $0(t)),n.Oa=n.Oa.insert(t,r),Oa(n.remoteStore,new mn(Ot(qi(t.path)),r,"TargetPurposeLimboResolution",At.oe))}}async function sr(n,e,t){const r=J(n),s=[],i=[],o=[];r.Fa.isEmpty()||(r.Fa.forEach(((c,l)=>{o.push(r.Ka(l,e,t).then((u=>{var d;if((u||t)&&r.isPrimaryClient){const m=u?!u.fromCache:(d=t==null?void 0:t.targetChanges.get(l.targetId))===null||d===void 0?void 0:d.current;r.sharedClientState.updateQueryState(l.targetId,m?"current":"not-current")}if(u){s.push(u);const m=tu.Wi(l.targetId,u);i.push(m)}})))})),await Promise.all(o),r.Ca.d_(s),await(async function(l,u){const d=J(l);try{await d.persistence.runTransaction("notifyLocalViewChanges","readwrite",(m=>V.forEach(u,(g=>V.forEach(g.$i,(_=>d.persistence.referenceDelegate.addReference(m,g.targetId,_))).next((()=>V.forEach(g.Ui,(_=>d.persistence.referenceDelegate.removeReference(m,g.targetId,_)))))))))}catch(m){if(!nr(m))throw m;B("LocalStore","Failed to update sequence numbers: "+m)}for(const m of u){const g=m.targetId;if(!m.fromCache){const _=d.os.get(g),v=_.snapshotVersion,A=_.withLastLimboFreeSnapshotVersion(v);d.os=d.os.insert(g,A)}}})(r.localStore,i))}async function Z0(n,e){const t=J(n);if(!t.currentUser.isEqual(e)){B("SyncEngine","User change. New user:",e.toKey());const r=await Cg(t.localStore,e);t.currentUser=e,(function(i,o){i.ka.forEach((c=>{c.forEach((l=>{l.reject(new q(j.CANCELLED,o))}))})),i.ka.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await sr(t,r.hs)}}function ex(n,e){const t=J(n),r=t.Na.get(e);if(r&&r.va)return fe().add(r.key);{let s=fe();const i=t.Ma.get(e);if(!i)return s;for(const o of i){const c=t.Fa.get(o);s=s.unionWith(c.view.Va)}return s}}async function tx(n,e){const t=J(n),r=await al(t.localStore,e.query,!0),s=e.view.ba(r);return t.isPrimaryClient&&hl(t,e.targetId,s.wa),s}async function nx(n,e){const t=J(n);return Dg(t.localStore,e).then((r=>sr(t,r)))}async function rx(n,e,t,r){const s=J(n),i=await(function(c,l){const u=J(c),d=J(u.mutationQueue);return u.persistence.runTransaction("Lookup mutation documents","readonly",(m=>d.Mn(m,l).next((g=>g?u.localDocuments.getDocuments(m,g):V.resolve(null)))))})(s.localStore,e);i!==null?(t==="pending"?await Cs(s.remoteStore):t==="acknowledged"||t==="rejected"?(mu(s,e,r||null),fu(s,e),(function(c,l){J(J(c).mutationQueue).On(l)})(s.localStore,e)):Z(),await sr(s,i)):B("SyncEngine","Cannot apply mutation batch with id: "+e)}async function sx(n,e){const t=J(n);if(Ma(t),gu(t),e===!0&&t.Qa!==!0){const r=t.sharedClientState.getAllActiveQueryTargets(),s=await Ef(t,r.toArray());t.Qa=!0,await ll(t.remoteStore,!0);for(const i of s)Oa(t.remoteStore,i)}else if(e===!1&&t.Qa!==!1){const r=[];let s=Promise.resolve();t.Ma.forEach(((i,o)=>{t.sharedClientState.isLocalQueryTarget(o)?r.push(o):s=s.then((()=>(Is(t,o),ys(t.localStore,o,!0)))),vs(t.remoteStore,o)})),await s,await Ef(t,r),(function(o){const c=J(o);c.Na.forEach(((l,u)=>{vs(c.remoteStore,u)})),c.La.pr(),c.Na=new Map,c.Oa=new Re(H.comparator)})(t),t.Qa=!1,await ll(t.remoteStore,!1)}}async function Ef(n,e,t){const r=J(n),s=[],i=[];for(const o of e){let c;const l=r.Ma.get(o);if(l&&l.length!==0){c=await la(r.localStore,Ot(l[0]));for(const u of l){const d=r.Fa.get(u),m=await tx(r,d);m.snapshot&&i.push(m.snapshot)}}else{const u=await kg(r.localStore,o);c=await la(r.localStore,u),await du(r,Qg(u),o,!1,c.resumeToken)}s.push(c)}return r.Ca.d_(i),s}function Qg(n){return jp(n.path,n.collectionGroup,n.orderBy,n.filters,n.limit,"F",n.startAt,n.endAt)}function ix(n){return(function(t){return J(J(t).persistence).Qi()})(J(n).localStore)}async function ox(n,e,t,r){const s=J(n);if(s.Qa)return void B("SyncEngine","Ignoring unexpected query state notification.");const i=s.Ma.get(e);if(i&&i.length>0)switch(t){case"current":case"not-current":{const o=await Dg(s.localStore,$p(i[0])),c=Ki.createSynthesizedRemoteEventForCurrentChange(e,t==="current",He.EMPTY_BYTE_STRING);await sr(s,o,c);break}case"rejected":await ys(s.localStore,e,!0),Is(s,e,r);break;default:Z()}}async function ax(n,e,t){const r=Ma(n);if(r.Qa){for(const s of e){if(r.Ma.has(s)&&r.sharedClientState.isActiveQueryTarget(s)){B("SyncEngine","Adding an already active target "+s);continue}const i=await kg(r.localStore,s),o=await la(r.localStore,i);await du(r,Qg(i),o.targetId,!1,o.resumeToken),Oa(r.remoteStore,o)}for(const s of t)r.Ma.has(s)&&await ys(r.localStore,s,!1).then((()=>{vs(r.remoteStore,s),Is(r,s)})).catch(tr)}}function Ma(n){const e=J(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Wg.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=ex.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=Q0.bind(null,e),e.Ca.d_=j0.bind(null,e.eventManager),e.Ca.$a=F0.bind(null,e.eventManager),e}function gu(n){const e=J(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=J0.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=Y0.bind(null,e),e}class Vi{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Da(e.databaseInfo.databaseId),this.sharedClientState=this.Wa(e),this.persistence=this.Ga(e),await this.persistence.start(),this.localStore=this.za(e),this.gcScheduler=this.ja(e,this.localStore),this.indexBackfillerScheduler=this.Ha(e,this.localStore)}ja(e,t){return null}Ha(e,t){return null}za(e){return Pg(this.persistence,new Rg,e.initialUser,this.serializer)}Ga(e){return new Ag(ka.Zr,this.serializer)}Wa(e){return new Og}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Vi.provider={build:()=>new Vi};class Jg extends Vi{constructor(e,t,r){super(),this.Ja=e,this.cacheSizeBytes=t,this.forceOwnership=r,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Ja.initialize(this,e),await gu(this.Ja.syncEngine),await Cs(this.Ja.remoteStore),await this.persistence.yi((()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve())))}za(e){return Pg(this.persistence,new Rg,e.initialUser,this.serializer)}ja(e,t){const r=this.persistence.referenceDelegate.garbageCollector;return new Qb(r,e.asyncQueue,t)}Ha(e,t){const r=new AT(t,this.persistence);return new xT(e.asyncQueue,r)}Ga(e){const t=Sg(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),r=this.cacheSizeBytes!==void 0?xt.withCacheSize(this.cacheSizeBytes):xt.DEFAULT;return new eu(this.synchronizeTabs,t,e.clientId,r,e.asyncQueue,Mg(),Uo(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Wa(e){return new Og}}class cx extends Jg{constructor(e,t){super(e,t,!1),this.Ja=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);const t=this.Ja.syncEngine;this.sharedClientState instanceof _c&&(this.sharedClientState.syncEngine={no:rx.bind(null,t),ro:ox.bind(null,t),io:ax.bind(null,t),Qi:ix.bind(null,t),eo:nx.bind(null,t)},await this.sharedClientState.start()),await this.persistence.yi((async r=>{await sx(this.Ja.syncEngine,r),this.gcScheduler&&(r&&!this.gcScheduler.started?this.gcScheduler.start():r||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(r&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():r||this.indexBackfillerScheduler.stop())}))}Wa(e){const t=Mg();if(!_c.D(t))throw new q(j.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");const r=Sg(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new _c(t,e.asyncQueue,r,e.clientId,e.initialUser)}}class Oi{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>If(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=Z0.bind(null,this.syncEngine),await ll(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new L0})()}createDatastore(e){const t=Da(e.databaseInfo.databaseId),r=(function(i){return new w0(i)})(e.databaseInfo);return(function(i,o,c,l){return new T0(i,o,c,l)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,s,i,o,c){return new x0(r,s,i,o,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>If(this.syncEngine,t,0)),(function(){return gf.D()?new gf:new _0})())}createSyncEngine(e,t){return(function(s,i,o,c,l,u,d){const m=new q0(s,i,o,c,l,u);return d&&(m.Qa=!0),m})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(s){const i=J(s);B("RemoteStore","RemoteStore shutting down."),i.L_.add(5),await Hi(i),i.k_.shutdown(),i.q_.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}Oi.provider={build:()=>new Oi};/**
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
 */class _u{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ya(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ya(this.observer.error,e):Ge("Uncaught Error in snapshot listener:",e.toString()))}Za(){this.muted=!0}Ya(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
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
 */class lx{constructor(e,t,r,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=s,this.user=pt.UNAUTHENTICATED,this.clientId=mp.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,(async o=>{B("FirestoreClient","Received user=",o.uid),await this.authCredentialListener(o),this.user=o})),this.appCheckCredentials.start(r,(o=>(B("FirestoreClient","Received new app check token=",o),this.appCheckCredentialListener(o,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new zt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const r=au(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}}async function vc(n,e){n.asyncQueue.verifyOperationInProgress(),B("FirestoreClient","Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async s=>{r.isEqual(s)||(await Cg(e.localStore,s),r=s)})),e.persistence.setDatabaseDeletedListener((()=>n.terminate())),n._offlineComponents=e}async function Tf(n,e){n.asyncQueue.verifyOperationInProgress();const t=await ux(n);B("FirestoreClient","Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>_f(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,s)=>_f(e.remoteStore,s))),n._onlineComponents=e}async function ux(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){B("FirestoreClient","Using user provided OfflineComponentProvider");try{await vc(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===j.FAILED_PRECONDITION||s.code===j.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;xi("Error using user provided cache. Falling back to memory cache: "+t),await vc(n,new Vi)}}else B("FirestoreClient","Using default OfflineComponentProvider"),await vc(n,new Vi);return n._offlineComponents}async function yu(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(B("FirestoreClient","Using user provided OnlineComponentProvider"),await Tf(n,n._uninitializedComponentsProvider._online)):(B("FirestoreClient","Using default OnlineComponentProvider"),await Tf(n,new Oi))),n._onlineComponents}function hx(n){return yu(n).then((e=>e.syncEngine))}function dx(n){return yu(n).then((e=>e.datastore))}async function fa(n){const e=await yu(n),t=e.eventManager;return t.onListen=z0.bind(null,e.syncEngine),t.onUnlisten=K0.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=G0.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=W0.bind(null,e.syncEngine),t}function fx(n,e,t={}){const r=new zt;return n.asyncQueue.enqueueAndForget((async()=>(function(i,o,c,l,u){const d=new _u({next:g=>{d.Za(),o.enqueueAndForget((()=>lu(i,m)));const _=g.docs.has(c);!_&&g.fromCache?u.reject(new q(j.UNAVAILABLE,"Failed to get document because the client is offline.")):_&&g.fromCache&&l&&l.source==="server"?u.reject(new q(j.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):u.resolve(g)},error:g=>u.reject(g)}),m=new hu(qi(c.path),d,{includeMetadataChanges:!0,_a:!0});return cu(i,m)})(await fa(n),n.asyncQueue,e,t,r))),r.promise}function mx(n,e,t={}){const r=new zt;return n.asyncQueue.enqueueAndForget((async()=>(function(i,o,c,l,u){const d=new _u({next:g=>{d.Za(),o.enqueueAndForget((()=>lu(i,m))),g.fromCache&&l.source==="server"?u.reject(new q(j.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):u.resolve(g)},error:g=>u.reject(g)}),m=new hu(c,d,{includeMetadataChanges:!0,_a:!0});return cu(i,m)})(await fa(n),n.asyncQueue,e,t,r))),r.promise}function px(n,e,t){const r=new zt;return n.asyncQueue.enqueueAndForget((async()=>{try{const s=await dx(n);r.resolve((async function(o,c,l){var u;const d=J(o),{request:m,ut:g,parent:_}=Nb(d.serializer,ib(c),l);d.connection.Fo||delete m.parent;const v=(await d.Lo("RunAggregationQuery",d.serializer.databaseId,_,m,1)).filter((b=>!!b.result));te(v.length===1);const A=(u=v[0].result)===null||u===void 0?void 0:u.aggregateFields;return Object.keys(A).reduce(((b,N)=>(b[g[N]]=A[N],b)),{})})(s,e,t))}catch(s){r.reject(s)}})),r.promise}/**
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
 */function Yg(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */const bf=new Map;/**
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
 */function Xg(n,e,t){if(!t)throw new q(j.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function gx(n,e,t,r){if(e===!0&&r===!0)throw new q(j.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function xf(n){if(!H.isDocumentKey(n))throw new q(j.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Af(n){if(H.isDocumentKey(n))throw new q(j.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function La(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":Z()}function bt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new q(j.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=La(n);throw new q(j.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function _x(n,e){if(e<=0)throw new q(j.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}/**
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
 */class Sf{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new q(j.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(t=e.ssl)===null||t===void 0||t;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new q(j.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}gx("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Yg((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new q(j.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new q(j.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new q(j.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,s){return r.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class vu{constructor(e,t,r,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Sf({}),this._settingsFrozen=!1,this._terminateTask="notTerminated"}get app(){if(!this._app)throw new q(j.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new q(j.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Sf(e),e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new pT;switch(r.type){case"firstParty":return new yT(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new q(j.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const r=bf.get(t);r&&(B("ComponentProvider","Removing Datastore"),bf.delete(t),r.terminate())})(this),Promise.resolve()}}/**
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
 */class En{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new En(this.firestore,e,this._query)}}class _t{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Hn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new _t(this.firestore,e,this._key)}}class Hn extends En{constructor(e,t,r){super(e,t,qi(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new _t(this.firestore,null,new H(e))}withConverter(e){return new Hn(this.firestore,e,this._path)}}function we(n,e,...t){if(n=Ae(n),Xg("collection","path",e),n instanceof vu){const r=Ie.fromString(e,...t);return Af(r),new Hn(n,null,r)}{if(!(n instanceof _t||n instanceof Hn))throw new q(j.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(Ie.fromString(e,...t));return Af(r),new Hn(n.firestore,null,r)}}function Y(n,e,...t){if(n=Ae(n),arguments.length===1&&(e=mp.newId()),Xg("doc","path",e),n instanceof vu){const r=Ie.fromString(e,...t);return xf(r),new _t(n,null,new H(r))}{if(!(n instanceof _t||n instanceof Hn))throw new q(j.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(Ie.fromString(e,...t));return xf(r),new _t(n.firestore,n instanceof Hn?n.converter:null,new H(r))}}/**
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
 */class Rf{constructor(e=Promise.resolve()){this.Pu=[],this.Iu=!1,this.Tu=[],this.Eu=null,this.du=!1,this.Au=!1,this.Ru=[],this.t_=new Lg(this,"async_queue_retry"),this.Vu=()=>{const r=Uo();r&&B("AsyncQueue","Visibility state changed to "+r.visibilityState),this.t_.jo()},this.mu=e;const t=Uo();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.Vu)}get isShuttingDown(){return this.Iu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.fu(),this.gu(e)}enterRestrictedMode(e){if(!this.Iu){this.Iu=!0,this.Au=e||!1;const t=Uo();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.Vu)}}enqueue(e){if(this.fu(),this.Iu)return new Promise((()=>{}));const t=new zt;return this.gu((()=>this.Iu&&this.Au?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Pu.push(e),this.pu())))}async pu(){if(this.Pu.length!==0){try{await this.Pu[0](),this.Pu.shift(),this.t_.reset()}catch(e){if(!nr(e))throw e;B("AsyncQueue","Operation failed with retryable error: "+e)}this.Pu.length>0&&this.t_.Go((()=>this.pu()))}}gu(e){const t=this.mu.then((()=>(this.du=!0,e().catch((r=>{this.Eu=r,this.du=!1;const s=(function(o){let c=o.message||"";return o.stack&&(c=o.stack.includes(o.message)?o.stack:o.message+`
`+o.stack),c})(r);throw Ge("INTERNAL UNHANDLED ERROR: ",s),r})).then((r=>(this.du=!1,r))))));return this.mu=t,t}enqueueAfterDelay(e,t,r){this.fu(),this.Ru.indexOf(e)>-1&&(t=0);const s=ou.createAndSchedule(this,e,t,r,(i=>this.yu(i)));return this.Tu.push(s),s}fu(){this.Eu&&Z()}verifyOperationInProgress(){}async wu(){let e;do e=this.mu,await e;while(e!==this.mu)}Su(e){for(const t of this.Tu)if(t.timerId===e)return!0;return!1}bu(e){return this.wu().then((()=>{this.Tu.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(const t of this.Tu)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.wu()}))}Du(e){this.Ru.push(e)}yu(e){const t=this.Tu.indexOf(e);this.Tu.splice(t,1)}}function Pf(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;const s=t;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1})(n,["next","error","complete"])}class Ht extends vu{constructor(e,t,r,s){super(e,t,r,s),this.type="firestore",this._queue=new Rf,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new Rf(e),this._firestoreClient=void 0,await e}}}function yx(n,e,t){t||(t="(default)");const r=wa(n,"firestore");if(r.isInitialized(t)){const s=r.getImmediate({identifier:t}),i=r.getOptions(t);if(wi(i,e))return s;throw new q(j.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new q(j.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new q(j.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return r.initialize({options:e,instanceIdentifier:t})}function ks(n){if(n._terminated)throw new q(j.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||vx(n),n._firestoreClient}function vx(n){var e,t,r;const s=n._freezeSettings(),i=(function(c,l,u,d){return new HT(c,l,u,d.host,d.ssl,d.experimentalForceLongPolling,d.experimentalAutoDetectLongPolling,Yg(d.experimentalLongPollingOptions),d.useFetchStreams)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,s);n._componentsProvider||!((t=s.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=s.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:s.localCache._offlineComponentProvider,_online:s.localCache._onlineComponentProvider}),n._firestoreClient=new lx(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&(function(c){const l=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(l),_online:l}})(n._componentsProvider))}/**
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
 */class wx{constructor(e="count",t){this._internalFieldPath=t,this.type="AggregateField",this.aggregateType=e}}class Ix{constructor(e,t,r){this._userDataWriter=t,this._data=r,this.type="AggregateQuerySnapshot",this.query=e}data(){return this._userDataWriter.convertObjectMap(this._data)}}/**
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
 */class Es{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Es(He.fromBase64String(e))}catch(t){throw new q(j.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new Es(He.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}}/**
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
 */class Ds{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new q(j.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Oe(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}function Ex(){return new Ds("__name__")}/**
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
 */class wu{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new q(j.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new q(j.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return ae(this._lat,e._lat)||ae(this._long,e._long)}}/**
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
 */class Iu{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0})(this._values,e._values)}}/**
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
 */const Tx=/^__.*__$/;class bx{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new In(e,this.data,this.fieldMask,t,this.fieldTransforms):new Ps(e,this.data,t,this.fieldTransforms)}}class Zg{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new In(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function e_(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Z()}}class Eu{constructor(e,t,r,s,i,o){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.vu(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Cu(){return this.settings.Cu}Fu(e){return new Eu(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Mu(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Fu({path:r,xu:!1});return s.Ou(e),s}Nu(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Fu({path:r,xu:!1});return s.vu(),s}Lu(e){return this.Fu({path:void 0,xu:!0})}Bu(e){return ma(e,this.settings.methodName,this.settings.ku||!1,this.path,this.settings.qu)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}vu(){if(this.path)for(let e=0;e<this.path.length;e++)this.Ou(this.path.get(e))}Ou(e){if(e.length===0)throw this.Bu("Document fields must not be empty");if(e_(this.Cu)&&Tx.test(e))throw this.Bu('Document fields cannot begin and end with "__"')}}class xx{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Da(e)}Qu(e,t,r,s=!1){return new Eu({Cu:e,methodName:t,qu:r,path:Oe.emptyPath(),xu:!1,ku:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Ji(n){const e=n._freezeSettings(),t=Da(n._databaseId);return new xx(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Tu(n,e,t,r,s,i={}){const o=n.Qu(i.merge||i.mergeFields?2:0,e,t,s);Au("Data must be an object, but it was:",o,r);const c=r_(r,o);let l,u;if(i.merge)l=new St(o.fieldMask),u=o.fieldTransforms;else if(i.mergeFields){const d=[];for(const m of i.mergeFields){const g=dl(e,m,t);if(!o.contains(g))throw new q(j.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);i_(d,g)||d.push(g)}l=new St(d),u=o.fieldTransforms.filter((m=>l.covers(m.field)))}else l=null,u=o.fieldTransforms;return new bx(new gt(c),l,u)}class ja extends Qi{_toFieldTransform(e){if(e.Cu!==2)throw e.Cu===1?e.Bu(`${this._methodName}() can only appear at the top level of your update data`):e.Bu(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof ja}}class bu extends Qi{_toFieldTransform(e){return new zl(e.path,new fs)}isEqual(e){return e instanceof bu}}class xu extends Qi{constructor(e,t){super(e),this.$u=t}_toFieldTransform(e){const t=new gs(e.serializer,Hp(e.serializer,this.$u));return new zl(e.path,t)}isEqual(e){return e instanceof xu&&this.$u===e.$u}}function t_(n,e,t,r){const s=n.Qu(1,e,t);Au("Data must be an object, but it was:",s,r);const i=[],o=gt.empty();Fr(r,((l,u)=>{const d=Su(e,l,t);u=Ae(u);const m=s.Nu(d);if(u instanceof ja)i.push(d);else{const g=Yi(u,m);g!=null&&(i.push(d),o.set(d,g))}}));const c=new St(i);return new Zg(o,c,s.fieldTransforms)}function n_(n,e,t,r,s,i){const o=n.Qu(1,e,t),c=[dl(e,r,t)],l=[s];if(i.length%2!=0)throw new q(j.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<i.length;g+=2)c.push(dl(e,i[g])),l.push(i[g+1]);const u=[],d=gt.empty();for(let g=c.length-1;g>=0;--g)if(!i_(u,c[g])){const _=c[g];let v=l[g];v=Ae(v);const A=o.Nu(_);if(v instanceof ja)u.push(_);else{const b=Yi(v,A);b!=null&&(u.push(_),d.set(_,b))}}const m=new St(u);return new Zg(d,m,o.fieldTransforms)}function Ax(n,e,t,r=!1){return Yi(t,n.Qu(r?4:3,e))}function Yi(n,e){if(s_(n=Ae(n)))return Au("Unsupported field value:",e,n),r_(n,e);if(n instanceof Qi)return(function(r,s){if(!e_(s.Cu))throw s.Bu(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Bu(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.xu&&e.Cu!==4)throw e.Bu("Nested arrays are not supported");return(function(r,s){const i=[];let o=0;for(const c of r){let l=Yi(c,s.Lu(o));l==null&&(l={nullValue:"NULL_VALUE"}),i.push(l),o++}return{arrayValue:{values:i}}})(n,e)}return(function(r,s){if((r=Ae(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return Hp(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=De.fromDate(r);return{timestampValue:_s(s.serializer,i)}}if(r instanceof De){const i=new De(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:_s(s.serializer,i)}}if(r instanceof wu)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Es)return{bytesValue:ig(s.serializer,r._byteString)};if(r instanceof _t){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Bu(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:Ql(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof Iu)return(function(o,c){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:o.toArray().map((l=>{if(typeof l!="number")throw c.Bu("VectorValues must only contain numeric values.");return ql(c.serializer,l)}))}}}}}})(r,s);throw s.Bu(`Unsupported field value: ${La(r)}`)})(n,e)}function r_(n,e){const t={};return Ap(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Fr(n,((r,s)=>{const i=Yi(s,e.Mu(r));i!=null&&(t[r]=i)})),{mapValue:{fields:t}}}function s_(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof De||n instanceof wu||n instanceof Es||n instanceof _t||n instanceof Qi||n instanceof Iu)}function Au(n,e,t){if(!s_(t)||!(function(s){return typeof s=="object"&&s!==null&&(Object.getPrototypeOf(s)===Object.prototype||Object.getPrototypeOf(s)===null)})(t)){const r=La(t);throw r==="an object"?e.Bu(n+" a custom object"):e.Bu(n+" "+r)}}function dl(n,e,t){if((e=Ae(e))instanceof Ds)return e._internalPath;if(typeof e=="string")return Su(n,e);throw ma("Field path arguments must be of type string or ",n,!1,void 0,t)}const Sx=new RegExp("[~\\*/\\[\\]]");function Su(n,e,t){if(e.search(Sx)>=0)throw ma(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Ds(...e.split("."))._internalPath}catch{throw ma(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function ma(n,e,t,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(i||o)&&(l+=" (found",i&&(l+=` in field ${r}`),o&&(l+=` in document ${s}`),l+=")"),new q(j.INVALID_ARGUMENT,c+n+l)}function i_(n,e){return n.some((t=>t.isEqual(e)))}/**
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
 */class o_{constructor(e,t,r,s,i){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new _t(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new Rx(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Fa("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class Rx extends o_{data(){return super.data()}}function Fa(n,e){return typeof e=="string"?Su(n,e):e instanceof Ds?e._internalPath:e._delegate._internalPath}/**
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
 */function a_(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new q(j.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class Ru{}class Pu extends Ru{}function ot(n,e,...t){let r=[];e instanceof Ru&&r.push(e),r=r.concat(t),(function(i){const o=i.filter((l=>l instanceof Cu)).length,c=i.filter((l=>l instanceof Ua)).length;if(o>1||o>0&&c>0)throw new q(j.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(const s of r)n=s._apply(n);return n}class Ua extends Pu{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new Ua(e,t,r)}_apply(e){const t=this._parse(e);return c_(e._query,t),new En(e.firestore,e.converter,Zc(e._query,t))}_parse(e){const t=Ji(e.firestore);return(function(i,o,c,l,u,d,m){let g;if(u.isKeyField()){if(d==="array-contains"||d==="array-contains-any")throw new q(j.INVALID_ARGUMENT,`Invalid Query. You can't perform '${d}' queries on documentId().`);if(d==="in"||d==="not-in"){Nf(m,d);const _=[];for(const v of m)_.push(Cf(l,i,v));g={arrayValue:{values:_}}}else g=Cf(l,i,m)}else d!=="in"&&d!=="not-in"&&d!=="array-contains-any"||Nf(m,d),g=Ax(c,o,m,d==="in"||d==="not-in");return ge.create(u,d,g)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function Rt(n,e,t){const r=e,s=Fa("where",n);return Ua._create(s,r,t)}class Cu extends Ru{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new Cu(e,t)}_parse(e){const t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:Ee.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let o=s;const c=i.getFlattenedFilters();for(const l of c)c_(o,l),o=Zc(o,l)})(e._query,t),new En(e.firestore,e.converter,Zc(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class Nu extends Pu{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new Nu(e,t)}_apply(e){const t=(function(s,i,o){if(s.startAt!==null)throw new q(j.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(s.endAt!==null)throw new q(j.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Di(i,o)})(e._query,this._field,this._direction);return new En(e.firestore,e.converter,(function(s,i){const o=s.explicitOrderBy.concat([i]);return new Rs(s.path,s.collectionGroup,o,s.filters.slice(),s.limit,s.limitType,s.startAt,s.endAt)})(e._query,t))}}function Xi(n,e="asc"){const t=e,r=Fa("orderBy",n);return Nu._create(r,t)}class ku extends Pu{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new ku(e,t,r)}_apply(e){return new En(e.firestore,e.converter,ra(e._query,this._limit,this._limitType))}}function pa(n){return _x("limit",n),ku._create("limit",n,"F")}function Cf(n,e,t){if(typeof(t=Ae(t))=="string"){if(t==="")throw new q(j.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Fp(e)&&t.indexOf("/")!==-1)throw new q(j.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const r=e.path.child(Ie.fromString(t));if(!H.isDocumentKey(r))throw new q(j.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Ni(n,new H(r))}if(t instanceof _t)return Ni(n,t._key);throw new q(j.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${La(t)}.`)}function Nf(n,e){if(!Array.isArray(n)||n.length===0)throw new q(j.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function c_(n,e){const t=(function(s,i){for(const o of s)for(const c of o.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new q(j.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new q(j.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class Px{convertValue(e,t="none"){switch(Nr(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ke(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Jn(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw Z()}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return Fr(e,((s,i)=>{r[s]=this.convertValue(i,t)})),r}convertVectorValue(e){var t,r,s;const i=(s=(r=(t=e.fields)===null||t===void 0?void 0:t.value.arrayValue)===null||r===void 0?void 0:r.values)===null||s===void 0?void 0:s.map((o=>ke(o.doubleValue)));return new Iu(i)}convertGeoPoint(e){return new wu(ke(e.latitude),ke(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const r=Ul(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Pi(e));default:return null}}convertTimestamp(e){const t=yn(e);return new De(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=Ie.fromString(e);te(mg(r));const s=new Cr(r.get(1),r.get(3)),i=new H(r.popFirst(5));return s.isEqual(t)||Ge(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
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
 */function Du(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}function Cx(){return new wx("count")}/**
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
 */class li{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class l_ extends o_{constructor(e,t,r,s,i,o){super(e,t,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Bo(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const r=this._document.data.field(Fa("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}}class Bo extends l_{data(e={}){return super.data(e)}}class u_{constructor(e,t,r,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new li(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new Bo(this._firestore,this._userDataWriter,r.key,r,new li(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new q(j.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map((c=>{const l=new Bo(s._firestore,s._userDataWriter,c.doc.key,c.doc,new li(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:o++}}))}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter((c=>i||c.type!==3)).map((c=>{const l=new Bo(s._firestore,s._userDataWriter,c.doc.key,c.doc,new li(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);let u=-1,d=-1;return c.type!==0&&(u=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),d=o.indexOf(c.doc.key)),{type:Nx(c.type),doc:l,oldIndex:u,newIndex:d}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}}function Nx(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Z()}}/**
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
 */function rt(n){n=bt(n,_t);const e=bt(n.firestore,Ht);return fx(ks(e),n._key).then((t=>h_(e,n,t)))}class Ba extends Px{constructor(e){super(),this.firestore=e}convertBytes(e){return new Es(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new _t(this.firestore,null,t)}}function Mt(n){n=bt(n,En);const e=bt(n.firestore,Ht),t=ks(e),r=new Ba(e);return a_(n._query),mx(t,n._query).then((s=>new u_(e,r,n,s)))}function Ke(n,e,t){n=bt(n,_t);const r=bt(n.firestore,Ht),s=Du(n.converter,e,t);return Zi(r,[Tu(Ji(r),"setDoc",n._key,s,n.converter!==null,t).toMutation(n._key,tt.none())])}function Gt(n,e,t,...r){n=bt(n,_t);const s=bt(n.firestore,Ht),i=Ji(s);let o;return o=typeof(e=Ae(e))=="string"||e instanceof Ds?n_(i,"updateDoc",n._key,e,t,r):t_(i,"updateDoc",n._key,e),Zi(s,[o.toMutation(n._key,tt.exists(!0))])}function Vu(n){return Zi(bt(n.firestore,Ht),[new Gi(n._key,tt.none())])}function $a(n,e){const t=bt(n.firestore,Ht),r=Y(n),s=Du(n.converter,e);return Zi(t,[Tu(Ji(n.firestore),"addDoc",r._key,s,n.converter!==null,{}).toMutation(r._key,tt.exists(!1))]).then((()=>r))}function Dt(n,...e){var t,r,s;n=Ae(n);let i={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||Pf(e[o])||(i=e[o],o++);const c={includeMetadataChanges:i.includeMetadataChanges,source:i.source};if(Pf(e[o])){const m=e[o];e[o]=(t=m.next)===null||t===void 0?void 0:t.bind(m),e[o+1]=(r=m.error)===null||r===void 0?void 0:r.bind(m),e[o+2]=(s=m.complete)===null||s===void 0?void 0:s.bind(m)}let l,u,d;if(n instanceof _t)u=bt(n.firestore,Ht),d=qi(n._key.path),l={next:m=>{e[o]&&e[o](h_(u,n,m))},error:e[o+1],complete:e[o+2]};else{const m=bt(n,En);u=bt(m.firestore,Ht),d=m._query;const g=new Ba(u);l={next:_=>{e[o]&&e[o](new u_(u,g,m,_))},error:e[o+1],complete:e[o+2]},a_(n._query)}return(function(g,_,v,A){const b=new _u(A),N=new hu(_,b,v);return g.asyncQueue.enqueueAndForget((async()=>cu(await fa(g),N))),()=>{b.Za(),g.asyncQueue.enqueueAndForget((async()=>lu(await fa(g),N)))}})(ks(u),d,c,l)}function Zi(n,e){return(function(r,s){const i=new zt;return r.asyncQueue.enqueueAndForget((async()=>H0(await hx(r),s,i))),i.promise})(ks(n),e)}function h_(n,e,t){const r=t.docs.get(e._key),s=new Ba(n);return new l_(n,s,e._key,r,new li(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */function TR(n){return kx(n,{count:Cx()})}function kx(n,e){const t=bt(n.firestore,Ht),r=ks(t),s=KT(e,((i,o)=>new _b(o,i.aggregateType,i._internalFieldPath)));return px(r,n._query,s).then((i=>(function(c,l,u){const d=new Ba(c);return new Ix(l,d,u)})(t,n,i)))}class Dx{constructor(e){let t;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=Lx(),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}}function Vx(n){return new Dx(n)}class Ox{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Oi.provider,this._offlineComponentProvider={build:t=>new Jg(t,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}}class Mx{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Oi.provider,this._offlineComponentProvider={build:t=>new cx(t,e==null?void 0:e.cacheSizeBytes)}}}function Lx(n){return new Ox(void 0)}function jx(){return new Mx}/**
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
 */class Fx{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Ji(e)}set(e,t,r){this._verifyNotCommitted();const s=wc(e,this._firestore),i=Du(s.converter,t,r),o=Tu(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(o.toMutation(s._key,tt.none())),this}update(e,t,r,...s){this._verifyNotCommitted();const i=wc(e,this._firestore);let o;return o=typeof(t=Ae(t))=="string"||t instanceof Ds?n_(this._dataReader,"WriteBatch.update",i._key,t,r,s):t_(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(o.toMutation(i._key,tt.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=wc(e,this._firestore);return this._mutations=this._mutations.concat(new Gi(t._key,tt.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new q(j.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function wc(n,e){if((n=Ae(n)).firestore!==e)throw new q(j.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}function lt(){return new bu("serverTimestamp")}function Tr(n){return new xu("increment",n)}/**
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
 */function Br(n){return ks(n=bt(n,Ht)),new Fx(n,(e=>Zi(n,e)))}(function(e,t=!0){(function(s){Ss=s})(Lr),Ar(new Qn("firestore",((r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),c=new Ht(new gT(r.getProvider("auth-internal")),new wT(r.getProvider("app-check-internal")),(function(u,d){if(!Object.prototype.hasOwnProperty.apply(u.options,["projectId"]))throw new q(j.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Cr(u.options.projectId,d)})(o,s),o);return i=Object.assign({useFetchStreams:t},i),c._setSettings(i),c}),"PUBLIC").setMultipleInstances(!0)),tn(Ed,"4.7.3",e),tn(Ed,"4.7.3","esm2017")})();var Ux="firebase",Bx="10.14.1";/**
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
 */tn(Ux,Bx,"app");/**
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
 */const d_="firebasestorage.googleapis.com",f_="storageBucket",$x=120*1e3,qx=600*1e3;/**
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
 */class Ue extends on{constructor(e,t,r=0){super(Ic(e),`Firebase Storage: ${t} (${Ic(e)})`),this.status_=r,this.customData={serverResponse:null},this._baseMessage=this.message,Object.setPrototypeOf(this,Ue.prototype)}get status(){return this.status_}set status(e){this.status_=e}_codeEquals(e){return Ic(e)===this.code}get serverResponse(){return this.customData.serverResponse}set serverResponse(e){this.customData.serverResponse=e,this.customData.serverResponse?this.message=`${this._baseMessage}
${this.customData.serverResponse}`:this.message=this._baseMessage}}var Fe;(function(n){n.UNKNOWN="unknown",n.OBJECT_NOT_FOUND="object-not-found",n.BUCKET_NOT_FOUND="bucket-not-found",n.PROJECT_NOT_FOUND="project-not-found",n.QUOTA_EXCEEDED="quota-exceeded",n.UNAUTHENTICATED="unauthenticated",n.UNAUTHORIZED="unauthorized",n.UNAUTHORIZED_APP="unauthorized-app",n.RETRY_LIMIT_EXCEEDED="retry-limit-exceeded",n.INVALID_CHECKSUM="invalid-checksum",n.CANCELED="canceled",n.INVALID_EVENT_NAME="invalid-event-name",n.INVALID_URL="invalid-url",n.INVALID_DEFAULT_BUCKET="invalid-default-bucket",n.NO_DEFAULT_BUCKET="no-default-bucket",n.CANNOT_SLICE_BLOB="cannot-slice-blob",n.SERVER_FILE_WRONG_SIZE="server-file-wrong-size",n.NO_DOWNLOAD_URL="no-download-url",n.INVALID_ARGUMENT="invalid-argument",n.INVALID_ARGUMENT_COUNT="invalid-argument-count",n.APP_DELETED="app-deleted",n.INVALID_ROOT_OPERATION="invalid-root-operation",n.INVALID_FORMAT="invalid-format",n.INTERNAL_ERROR="internal-error",n.UNSUPPORTED_ENVIRONMENT="unsupported-environment"})(Fe||(Fe={}));function Ic(n){return"storage/"+n}function Ou(){const n="An unknown error occurred, please check the error payload for server response.";return new Ue(Fe.UNKNOWN,n)}function zx(n){return new Ue(Fe.OBJECT_NOT_FOUND,"Object '"+n+"' does not exist.")}function Gx(n){return new Ue(Fe.QUOTA_EXCEEDED,"Quota for bucket '"+n+"' exceeded, please view quota on https://firebase.google.com/pricing/.")}function Kx(){const n="User is not authenticated, please authenticate using Firebase Authentication and try again.";return new Ue(Fe.UNAUTHENTICATED,n)}function Wx(){return new Ue(Fe.UNAUTHORIZED_APP,"This app does not have permission to access Firebase Storage on this project.")}function Hx(n){return new Ue(Fe.UNAUTHORIZED,"User does not have permission to access '"+n+"'.")}function Qx(){return new Ue(Fe.RETRY_LIMIT_EXCEEDED,"Max retry time for operation exceeded, please try again.")}function Jx(){return new Ue(Fe.CANCELED,"User canceled the upload/download.")}function Yx(n){return new Ue(Fe.INVALID_URL,"Invalid URL '"+n+"'.")}function Xx(n){return new Ue(Fe.INVALID_DEFAULT_BUCKET,"Invalid default bucket '"+n+"'.")}function Zx(){return new Ue(Fe.NO_DEFAULT_BUCKET,"No default bucket found. Did you set the '"+f_+"' property when initializing the app?")}function eA(){return new Ue(Fe.CANNOT_SLICE_BLOB,"Cannot slice blob for upload. Please retry the upload.")}function tA(){return new Ue(Fe.NO_DOWNLOAD_URL,"The given file does not have any download URLs.")}function nA(n){return new Ue(Fe.UNSUPPORTED_ENVIRONMENT,`${n} is missing. Make sure to install the required polyfills. See https://firebase.google.com/docs/web/environments-js-sdk#polyfills for more information.`)}function fl(n){return new Ue(Fe.INVALID_ARGUMENT,n)}function m_(){return new Ue(Fe.APP_DELETED,"The Firebase app was deleted.")}function rA(n){return new Ue(Fe.INVALID_ROOT_OPERATION,"The operation '"+n+"' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').")}function _i(n,e){return new Ue(Fe.INVALID_FORMAT,"String does not match format '"+n+"': "+e)}function ei(n){throw new Ue(Fe.INTERNAL_ERROR,"Internal error: "+n)}/**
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
 */class It{constructor(e,t){this.bucket=e,this.path_=t}get path(){return this.path_}get isRoot(){return this.path.length===0}fullServerUrl(){const e=encodeURIComponent;return"/b/"+e(this.bucket)+"/o/"+e(this.path)}bucketOnlyServerUrl(){return"/b/"+encodeURIComponent(this.bucket)+"/o"}static makeFromBucketSpec(e,t){let r;try{r=It.makeFromUrl(e,t)}catch{return new It(e,"")}if(r.path==="")return r;throw Xx(e)}static makeFromUrl(e,t){let r=null;const s="([A-Za-z0-9.\\-_]+)";function i(M){M.path.charAt(M.path.length-1)==="/"&&(M.path_=M.path_.slice(0,-1))}const o="(/(.*))?$",c=new RegExp("^gs://"+s+o,"i"),l={bucket:1,path:3};function u(M){M.path_=decodeURIComponent(M.path)}const d="v[A-Za-z0-9_]+",m=t.replace(/[.]/g,"\\."),g="(/([^?#]*).*)?$",_=new RegExp(`^https?://${m}/${d}/b/${s}/o${g}`,"i"),v={bucket:1,path:3},A=t===d_?"(?:storage.googleapis.com|storage.cloud.google.com)":t,b="([^?#]*)",N=new RegExp(`^https?://${A}/${s}/${b}`,"i"),F=[{regex:c,indices:l,postModify:i},{regex:_,indices:v,postModify:u},{regex:N,indices:{bucket:1,path:2},postModify:u}];for(let M=0;M<F.length;M++){const O=F[M],z=O.regex.exec(e);if(z){const S=z[O.indices.bucket];let w=z[O.indices.path];w||(w=""),r=new It(S,w),O.postModify(r);break}}if(r==null)throw Yx(e);return r}}class sA{constructor(e){this.promise_=Promise.reject(e)}getPromise(){return this.promise_}cancel(e=!1){}}/**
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
 */function iA(n,e,t){let r=1,s=null,i=null,o=!1,c=0;function l(){return c===2}let u=!1;function d(...b){u||(u=!0,e.apply(null,b))}function m(b){s=setTimeout(()=>{s=null,n(_,l())},b)}function g(){i&&clearTimeout(i)}function _(b,...N){if(u){g();return}if(b){g(),d.call(null,b,...N);return}if(l()||o){g(),d.call(null,b,...N);return}r<64&&(r*=2);let F;c===1?(c=2,F=0):F=(r+Math.random())*1e3,m(F)}let v=!1;function A(b){v||(v=!0,g(),!u&&(s!==null?(b||(c=2),clearTimeout(s),m(0)):b||(c=1)))}return m(0),i=setTimeout(()=>{o=!0,A(!0)},t),A}function oA(n){n(!1)}/**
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
 */function aA(n){return n!==void 0}function cA(n){return typeof n=="object"&&!Array.isArray(n)}function Mu(n){return typeof n=="string"||n instanceof String}function kf(n){return Lu()&&n instanceof Blob}function Lu(){return typeof Blob<"u"}function ml(n,e,t,r){if(r<e)throw fl(`Invalid value for '${n}'. Expected ${e} or greater.`);if(r>t)throw fl(`Invalid value for '${n}'. Expected ${t} or less.`)}/**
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
 */function eo(n,e,t){let r=e;return t==null&&(r=`https://${e}`),`${t}://${r}/v0${n}`}function p_(n){const e=encodeURIComponent;let t="?";for(const r in n)if(n.hasOwnProperty(r)){const s=e(r)+"="+e(n[r]);t=t+s+"&"}return t=t.slice(0,-1),t}var br;(function(n){n[n.NO_ERROR=0]="NO_ERROR",n[n.NETWORK_ERROR=1]="NETWORK_ERROR",n[n.ABORT=2]="ABORT"})(br||(br={}));/**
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
 */function lA(n,e){const t=n>=500&&n<600,s=[408,429].indexOf(n)!==-1,i=e.indexOf(n)!==-1;return t||s||i}/**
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
 */class uA{constructor(e,t,r,s,i,o,c,l,u,d,m,g=!0){this.url_=e,this.method_=t,this.headers_=r,this.body_=s,this.successCodes_=i,this.additionalRetryCodes_=o,this.callback_=c,this.errorCallback_=l,this.timeout_=u,this.progressCallback_=d,this.connectionFactory_=m,this.retry=g,this.pendingConnection_=null,this.backoffId_=null,this.canceled_=!1,this.appDelete_=!1,this.promise_=new Promise((_,v)=>{this.resolve_=_,this.reject_=v,this.start_()})}start_(){const e=(r,s)=>{if(s){r(!1,new xo(!1,null,!0));return}const i=this.connectionFactory_();this.pendingConnection_=i;const o=c=>{const l=c.loaded,u=c.lengthComputable?c.total:-1;this.progressCallback_!==null&&this.progressCallback_(l,u)};this.progressCallback_!==null&&i.addUploadProgressListener(o),i.send(this.url_,this.method_,this.body_,this.headers_).then(()=>{this.progressCallback_!==null&&i.removeUploadProgressListener(o),this.pendingConnection_=null;const c=i.getErrorCode()===br.NO_ERROR,l=i.getStatus();if(!c||lA(l,this.additionalRetryCodes_)&&this.retry){const d=i.getErrorCode()===br.ABORT;r(!1,new xo(!1,null,d));return}const u=this.successCodes_.indexOf(l)!==-1;r(!0,new xo(u,i))})},t=(r,s)=>{const i=this.resolve_,o=this.reject_,c=s.connection;if(s.wasSuccessCode)try{const l=this.callback_(c,c.getResponse());aA(l)?i(l):i()}catch(l){o(l)}else if(c!==null){const l=Ou();l.serverResponse=c.getErrorText(),this.errorCallback_?o(this.errorCallback_(c,l)):o(l)}else if(s.canceled){const l=this.appDelete_?m_():Jx();o(l)}else{const l=Qx();o(l)}};this.canceled_?t(!1,new xo(!1,null,!0)):this.backoffId_=iA(e,t,this.timeout_)}getPromise(){return this.promise_}cancel(e){this.canceled_=!0,this.appDelete_=e||!1,this.backoffId_!==null&&oA(this.backoffId_),this.pendingConnection_!==null&&this.pendingConnection_.abort()}}class xo{constructor(e,t,r){this.wasSuccessCode=e,this.connection=t,this.canceled=!!r}}function hA(n,e){e!==null&&e.length>0&&(n.Authorization="Firebase "+e)}function dA(n,e){n["X-Firebase-Storage-Version"]="webjs/"+(e??"AppManager")}function fA(n,e){e&&(n["X-Firebase-GMPID"]=e)}function mA(n,e){e!==null&&(n["X-Firebase-AppCheck"]=e)}function pA(n,e,t,r,s,i,o=!0){const c=p_(n.urlParams),l=n.url+c,u=Object.assign({},n.headers);return fA(u,e),hA(u,t),dA(u,i),mA(u,r),new uA(l,n.method,u,n.body,n.successCodes,n.additionalRetryCodes,n.handler,n.errorHandler,n.timeout,n.progressCallback,s,o)}/**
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
 */function gA(){return typeof BlobBuilder<"u"?BlobBuilder:typeof WebKitBlobBuilder<"u"?WebKitBlobBuilder:void 0}function _A(...n){const e=gA();if(e!==void 0){const t=new e;for(let r=0;r<n.length;r++)t.append(n[r]);return t.getBlob()}else{if(Lu())return new Blob(n);throw new Ue(Fe.UNSUPPORTED_ENVIRONMENT,"This browser doesn't seem to support creating Blobs")}}function yA(n,e,t){return n.webkitSlice?n.webkitSlice(e,t):n.mozSlice?n.mozSlice(e,t):n.slice?n.slice(e,t):null}/**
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
 */function vA(n){if(typeof atob>"u")throw nA("base-64");return atob(n)}/**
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
 */const en={RAW:"raw",BASE64:"base64",BASE64URL:"base64url",DATA_URL:"data_url"};class Ec{constructor(e,t){this.data=e,this.contentType=t||null}}function wA(n,e){switch(n){case en.RAW:return new Ec(g_(e));case en.BASE64:case en.BASE64URL:return new Ec(__(n,e));case en.DATA_URL:return new Ec(EA(e),TA(e))}throw Ou()}function g_(n){const e=[];for(let t=0;t<n.length;t++){let r=n.charCodeAt(t);if(r<=127)e.push(r);else if(r<=2047)e.push(192|r>>6,128|r&63);else if((r&64512)===55296)if(!(t<n.length-1&&(n.charCodeAt(t+1)&64512)===56320))e.push(239,191,189);else{const i=r,o=n.charCodeAt(++t);r=65536|(i&1023)<<10|o&1023,e.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63)}else(r&64512)===56320?e.push(239,191,189):e.push(224|r>>12,128|r>>6&63,128|r&63)}return new Uint8Array(e)}function IA(n){let e;try{e=decodeURIComponent(n)}catch{throw _i(en.DATA_URL,"Malformed data URL.")}return g_(e)}function __(n,e){switch(n){case en.BASE64:{const s=e.indexOf("-")!==-1,i=e.indexOf("_")!==-1;if(s||i)throw _i(n,"Invalid character '"+(s?"-":"_")+"' found: is it base64url encoded?");break}case en.BASE64URL:{const s=e.indexOf("+")!==-1,i=e.indexOf("/")!==-1;if(s||i)throw _i(n,"Invalid character '"+(s?"+":"/")+"' found: is it base64 encoded?");e=e.replace(/-/g,"+").replace(/_/g,"/");break}}let t;try{t=vA(e)}catch(s){throw s.message.includes("polyfill")?s:_i(n,"Invalid character found")}const r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r}class y_{constructor(e){this.base64=!1,this.contentType=null;const t=e.match(/^data:([^,]+)?,/);if(t===null)throw _i(en.DATA_URL,"Must be formatted 'data:[<mediatype>][;base64],<data>");const r=t[1]||null;r!=null&&(this.base64=bA(r,";base64"),this.contentType=this.base64?r.substring(0,r.length-7):r),this.rest=e.substring(e.indexOf(",")+1)}}function EA(n){const e=new y_(n);return e.base64?__(en.BASE64,e.rest):IA(e.rest)}function TA(n){return new y_(n).contentType}function bA(n,e){return n.length>=e.length?n.substring(n.length-e.length)===e:!1}/**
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
 */class Bn{constructor(e,t){let r=0,s="";kf(e)?(this.data_=e,r=e.size,s=e.type):e instanceof ArrayBuffer?(t?this.data_=new Uint8Array(e):(this.data_=new Uint8Array(e.byteLength),this.data_.set(new Uint8Array(e))),r=this.data_.length):e instanceof Uint8Array&&(t?this.data_=e:(this.data_=new Uint8Array(e.length),this.data_.set(e)),r=e.length),this.size_=r,this.type_=s}size(){return this.size_}type(){return this.type_}slice(e,t){if(kf(this.data_)){const r=this.data_,s=yA(r,e,t);return s===null?null:new Bn(s)}else{const r=new Uint8Array(this.data_.buffer,e,t-e);return new Bn(r,!0)}}static getBlob(...e){if(Lu()){const t=e.map(r=>r instanceof Bn?r.data_:r);return new Bn(_A.apply(null,t))}else{const t=e.map(o=>Mu(o)?wA(en.RAW,o).data:o.data_);let r=0;t.forEach(o=>{r+=o.byteLength});const s=new Uint8Array(r);let i=0;return t.forEach(o=>{for(let c=0;c<o.length;c++)s[i++]=o[c]}),new Bn(s,!0)}}uploadData(){return this.data_}}/**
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
 */function ju(n){let e;try{e=JSON.parse(n)}catch{return null}return cA(e)?e:null}/**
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
 */function xA(n){if(n.length===0)return null;const e=n.lastIndexOf("/");return e===-1?"":n.slice(0,e)}function AA(n,e){const t=e.split("/").filter(r=>r.length>0).join("/");return n.length===0?t:n+"/"+t}function v_(n){const e=n.lastIndexOf("/",n.length-2);return e===-1?n:n.slice(e+1)}/**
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
 */function SA(n,e){return e}class wt{constructor(e,t,r,s){this.server=e,this.local=t||e,this.writable=!!r,this.xform=s||SA}}let Ao=null;function RA(n){return!Mu(n)||n.length<2?n:v_(n)}function w_(){if(Ao)return Ao;const n=[];n.push(new wt("bucket")),n.push(new wt("generation")),n.push(new wt("metageneration")),n.push(new wt("name","fullPath",!0));function e(i,o){return RA(o)}const t=new wt("name");t.xform=e,n.push(t);function r(i,o){return o!==void 0?Number(o):o}const s=new wt("size");return s.xform=r,n.push(s),n.push(new wt("timeCreated")),n.push(new wt("updated")),n.push(new wt("md5Hash",null,!0)),n.push(new wt("cacheControl",null,!0)),n.push(new wt("contentDisposition",null,!0)),n.push(new wt("contentEncoding",null,!0)),n.push(new wt("contentLanguage",null,!0)),n.push(new wt("contentType",null,!0)),n.push(new wt("metadata","customMetadata",!0)),Ao=n,Ao}function PA(n,e){function t(){const r=n.bucket,s=n.fullPath,i=new It(r,s);return e._makeStorageReference(i)}Object.defineProperty(n,"ref",{get:t})}function CA(n,e,t){const r={};r.type="file";const s=t.length;for(let i=0;i<s;i++){const o=t[i];r[o.local]=o.xform(r,e[o.server])}return PA(r,n),r}function I_(n,e,t){const r=ju(e);return r===null?null:CA(n,r,t)}function NA(n,e,t,r){const s=ju(e);if(s===null||!Mu(s.downloadTokens))return null;const i=s.downloadTokens;if(i.length===0)return null;const o=encodeURIComponent;return i.split(",").map(u=>{const d=n.bucket,m=n.fullPath,g="/b/"+o(d)+"/o/"+o(m),_=eo(g,t,r),v=p_({alt:"media",token:u});return _+v})[0]}function kA(n,e){const t={},r=e.length;for(let s=0;s<r;s++){const i=e[s];i.writable&&(t[i.server]=n[i.local])}return JSON.stringify(t)}/**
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
 */const Df="prefixes",Vf="items";function DA(n,e,t){const r={prefixes:[],items:[],nextPageToken:t.nextPageToken};if(t[Df])for(const s of t[Df]){const i=s.replace(/\/$/,""),o=n._makeStorageReference(new It(e,i));r.prefixes.push(o)}if(t[Vf])for(const s of t[Vf]){const i=n._makeStorageReference(new It(e,s.name));r.items.push(i)}return r}function VA(n,e,t){const r=ju(t);return r===null?null:DA(n,e,r)}class qa{constructor(e,t,r,s){this.url=e,this.method=t,this.handler=r,this.timeout=s,this.urlParams={},this.headers={},this.body=null,this.errorHandler=null,this.progressCallback=null,this.successCodes=[200],this.additionalRetryCodes=[]}}/**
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
 */function Fu(n){if(!n)throw Ou()}function OA(n,e){function t(r,s){const i=I_(n,s,e);return Fu(i!==null),i}return t}function MA(n,e){function t(r,s){const i=VA(n,e,s);return Fu(i!==null),i}return t}function LA(n,e){function t(r,s){const i=I_(n,s,e);return Fu(i!==null),NA(i,s,n.host,n._protocol)}return t}function Uu(n){function e(t,r){let s;return t.getStatus()===401?t.getErrorText().includes("Firebase App Check token is invalid")?s=Wx():s=Kx():t.getStatus()===402?s=Gx(n.bucket):t.getStatus()===403?s=Hx(n.path):s=r,s.status=t.getStatus(),s.serverResponse=r.serverResponse,s}return e}function E_(n){const e=Uu(n);function t(r,s){let i=e(r,s);return r.getStatus()===404&&(i=zx(n.path)),i.serverResponse=s.serverResponse,i}return t}function jA(n,e,t,r,s){const i={};e.isRoot?i.prefix="":i.prefix=e.path+"/",t.length>0&&(i.delimiter=t),r&&(i.pageToken=r),s&&(i.maxResults=s);const o=e.bucketOnlyServerUrl(),c=eo(o,n.host,n._protocol),l="GET",u=n.maxOperationRetryTime,d=new qa(c,l,MA(n,e.bucket),u);return d.urlParams=i,d.errorHandler=Uu(e),d}function FA(n,e,t){const r=e.fullServerUrl(),s=eo(r,n.host,n._protocol),i="GET",o=n.maxOperationRetryTime,c=new qa(s,i,LA(n,t),o);return c.errorHandler=E_(e),c}function UA(n,e){const t=e.fullServerUrl(),r=eo(t,n.host,n._protocol),s="DELETE",i=n.maxOperationRetryTime;function o(l,u){}const c=new qa(r,s,o,i);return c.successCodes=[200,204],c.errorHandler=E_(e),c}function BA(n,e){return n&&n.contentType||e&&e.type()||"application/octet-stream"}function $A(n,e,t){const r=Object.assign({},t);return r.fullPath=n.path,r.size=e.size(),r.contentType||(r.contentType=BA(null,e)),r}function qA(n,e,t,r,s){const i=e.bucketOnlyServerUrl(),o={"X-Goog-Upload-Protocol":"multipart"};function c(){let F="";for(let M=0;M<2;M++)F=F+Math.random().toString().slice(2);return F}const l=c();o["Content-Type"]="multipart/related; boundary="+l;const u=$A(e,r,s),d=kA(u,t),m="--"+l+`\r
Content-Type: application/json; charset=utf-8\r
\r
`+d+`\r
--`+l+`\r
Content-Type: `+u.contentType+`\r
\r
`,g=`\r
--`+l+"--",_=Bn.getBlob(m,r,g);if(_===null)throw eA();const v={name:u.fullPath},A=eo(i,n.host,n._protocol),b="POST",N=n.maxUploadRetryTime,U=new qa(A,b,OA(n,t),N);return U.urlParams=v,U.headers=o,U.body=_.uploadData(),U.errorHandler=Uu(e),U}class zA{constructor(){this.sent_=!1,this.xhr_=new XMLHttpRequest,this.initXhr(),this.errorCode_=br.NO_ERROR,this.sendPromise_=new Promise(e=>{this.xhr_.addEventListener("abort",()=>{this.errorCode_=br.ABORT,e()}),this.xhr_.addEventListener("error",()=>{this.errorCode_=br.NETWORK_ERROR,e()}),this.xhr_.addEventListener("load",()=>{e()})})}send(e,t,r,s){if(this.sent_)throw ei("cannot .send() more than once");if(this.sent_=!0,this.xhr_.open(t,e,!0),s!==void 0)for(const i in s)s.hasOwnProperty(i)&&this.xhr_.setRequestHeader(i,s[i].toString());return r!==void 0?this.xhr_.send(r):this.xhr_.send(),this.sendPromise_}getErrorCode(){if(!this.sent_)throw ei("cannot .getErrorCode() before sending");return this.errorCode_}getStatus(){if(!this.sent_)throw ei("cannot .getStatus() before sending");try{return this.xhr_.status}catch{return-1}}getResponse(){if(!this.sent_)throw ei("cannot .getResponse() before sending");return this.xhr_.response}getErrorText(){if(!this.sent_)throw ei("cannot .getErrorText() before sending");return this.xhr_.statusText}abort(){this.xhr_.abort()}getResponseHeader(e){return this.xhr_.getResponseHeader(e)}addUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.addEventListener("progress",e)}removeUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.removeEventListener("progress",e)}}class GA extends zA{initXhr(){this.xhr_.responseType="text"}}function za(){return new GA}/**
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
 */class Mr{constructor(e,t){this._service=e,t instanceof It?this._location=t:this._location=It.makeFromUrl(t,e.host)}toString(){return"gs://"+this._location.bucket+"/"+this._location.path}_newRef(e,t){return new Mr(e,t)}get root(){const e=new It(this._location.bucket,"");return this._newRef(this._service,e)}get bucket(){return this._location.bucket}get fullPath(){return this._location.path}get name(){return v_(this._location.path)}get storage(){return this._service}get parent(){const e=xA(this._location.path);if(e===null)return null;const t=new It(this._location.bucket,e);return new Mr(this._service,t)}_throwIfRoot(e){if(this._location.path==="")throw rA(e)}}function KA(n,e,t){n._throwIfRoot("uploadBytes");const r=qA(n.storage,n._location,w_(),new Bn(e,!0),t);return n.storage.makeRequestWithTokens(r,za).then(s=>({metadata:s,ref:n}))}function WA(n){const e={prefixes:[],items:[]};return T_(n,e).then(()=>e)}async function T_(n,e,t){const s=await HA(n,{pageToken:t});e.prefixes.push(...s.prefixes),e.items.push(...s.items),s.nextPageToken!=null&&await T_(n,e,s.nextPageToken)}function HA(n,e){e!=null&&typeof e.maxResults=="number"&&ml("options.maxResults",1,1e3,e.maxResults);const t=e||{},r=jA(n.storage,n._location,"/",t.pageToken,t.maxResults);return n.storage.makeRequestWithTokens(r,za)}function QA(n){n._throwIfRoot("getDownloadURL");const e=FA(n.storage,n._location,w_());return n.storage.makeRequestWithTokens(e,za).then(t=>{if(t===null)throw tA();return t})}function JA(n){n._throwIfRoot("deleteObject");const e=UA(n.storage,n._location);return n.storage.makeRequestWithTokens(e,za)}function YA(n,e){const t=AA(n._location.path,e),r=new It(n._location.bucket,t);return new Mr(n.storage,r)}/**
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
 */function XA(n){return/^[A-Za-z]+:\/\//.test(n)}function ZA(n,e){return new Mr(n,e)}function b_(n,e){if(n instanceof Bu){const t=n;if(t._bucket==null)throw Zx();const r=new Mr(t,t._bucket);return e!=null?b_(r,e):r}else return e!==void 0?YA(n,e):n}function eS(n,e){if(e&&XA(e)){if(n instanceof Bu)return ZA(n,e);throw fl("To use ref(service, url), the first argument must be a Storage instance.")}else return b_(n,e)}function Of(n,e){const t=e==null?void 0:e[f_];return t==null?null:It.makeFromBucketSpec(t,n)}function tS(n,e,t,r={}){n.host=`${e}:${t}`,n._protocol="http";const{mockUserToken:s}=r;s&&(n._overrideAuthToken=typeof s=="string"?s:Ov(s,n.app.options.projectId))}class Bu{constructor(e,t,r,s,i){this.app=e,this._authProvider=t,this._appCheckProvider=r,this._url=s,this._firebaseVersion=i,this._bucket=null,this._host=d_,this._protocol="https",this._appId=null,this._deleted=!1,this._maxOperationRetryTime=$x,this._maxUploadRetryTime=qx,this._requests=new Set,s!=null?this._bucket=It.makeFromBucketSpec(s,this._host):this._bucket=Of(this._host,this.app.options)}get host(){return this._host}set host(e){this._host=e,this._url!=null?this._bucket=It.makeFromBucketSpec(this._url,e):this._bucket=Of(e,this.app.options)}get maxUploadRetryTime(){return this._maxUploadRetryTime}set maxUploadRetryTime(e){ml("time",0,Number.POSITIVE_INFINITY,e),this._maxUploadRetryTime=e}get maxOperationRetryTime(){return this._maxOperationRetryTime}set maxOperationRetryTime(e){ml("time",0,Number.POSITIVE_INFINITY,e),this._maxOperationRetryTime=e}async _getAuthToken(){if(this._overrideAuthToken)return this._overrideAuthToken;const e=this._authProvider.getImmediate({optional:!0});if(e){const t=await e.getToken();if(t!==null)return t.accessToken}return null}async _getAppCheckToken(){const e=this._appCheckProvider.getImmediate({optional:!0});return e?(await e.getToken()).token:null}_delete(){return this._deleted||(this._deleted=!0,this._requests.forEach(e=>e.cancel()),this._requests.clear()),Promise.resolve()}_makeStorageReference(e){return new Mr(this,e)}_makeRequest(e,t,r,s,i=!0){if(this._deleted)return new sA(m_());{const o=pA(e,this._appId,r,s,t,this._firebaseVersion,i);return this._requests.add(o),o.getPromise().then(()=>this._requests.delete(o),()=>this._requests.delete(o)),o}}async makeRequestWithTokens(e,t){const[r,s]=await Promise.all([this._getAuthToken(),this._getAppCheckToken()]);return this._makeRequest(e,t,r,s).getPromise()}}const Mf="@firebase/storage",Lf="0.13.2";/**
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
 */const x_="storage";function jf(n,e,t){return n=Ae(n),KA(n,e,t)}function nS(n){return n=Ae(n),WA(n)}function Ff(n){return n=Ae(n),QA(n)}function rS(n){return n=Ae(n),JA(n)}function pl(n,e){return n=Ae(n),eS(n,e)}function sS(n=bm(),e){n=Ae(n);const r=wa(n,x_).getImmediate({identifier:e}),s=Dv("storage");return s&&iS(r,...s),r}function iS(n,e,t,r={}){tS(n,e,t,r)}function oS(n,{instanceIdentifier:e}){const t=n.getProvider("app").getImmediate(),r=n.getProvider("auth-internal"),s=n.getProvider("app-check-internal");return new Bu(t,r,s,e,Lr)}function aS(){Ar(new Qn(x_,oS,"PUBLIC").setMultipleInstances(!0)),tn(Mf,Lf,""),tn(Mf,Lf,"esm2017")}aS();const cS={VITE_FB_API_KEY:"AIzaSyBS3JxGvdFXQoVTFIbS49D6jU5BVsWCbkM",VITE_FB_APP_ID:"1:601100444779:web:21bd1032f50bb3b4513d2e",VITE_FB_AUTH_DOMAIN:"stock-taking-radha-group.firebaseapp.com",VITE_FB_MESSAGING_SENDER_ID:"601100444779",VITE_FB_PROJECT_ID:"stock-taking-radha-group",VITE_FB_STORAGE_BUCKET:"stock-taking-radha-group.firebasestorage.app"},Yr=cS,A_={apiKey:Yr.VITE_FB_API_KEY,authDomain:Yr.VITE_FB_AUTH_DOMAIN,projectId:Yr.VITE_FB_PROJECT_ID,storageBucket:Yr.VITE_FB_STORAGE_BUCKET,messagingSenderId:Yr.VITE_FB_MESSAGING_SENDER_ID,appId:Yr.VITE_FB_APP_ID},$u=xl(A_),mr=ap($u),$=yx($u,{localCache:Vx({tabManager:jx()})}),gl=sS($u);let _l={uid:"",name:""};const Tc=n=>{_l=n};function Se(n,e=""){return $a(we($,"auditLog"),{action:n,details:String(e),uid:_l.uid,name:_l.name,at:lt()}).catch(()=>{})}const S_=T.createContext(null),ir=()=>T.useContext(S_),R_=(n,e)=>`${n}-${e}@staff.local`,Uf=12*3600*1e3,ti="staffLoginAt";function lS({children:n}){const[e,t]=T.useState({loading:!0,user:null,role:null,name:"",denied:!1});T.useEffect(()=>nE(mr,async s=>{if(!s){Tc({uid:"",name:""}),t({loading:!1,user:null,role:null,name:"",denied:!1});return}try{const i=await rt(Y($,"admins",s.uid));if(i.exists()){const c=i.data().name||"Admin";Tc({uid:s.uid,name:c}),t({loading:!1,user:s,role:"admin",name:c,denied:!1});return}const o=await rt(Y($,"staff",s.uid));if(o.exists()&&o.data().active){const c=Number(localStorage.getItem(ti)||0);if(c&&Date.now()-c>Uf){await si(mr);return}c||localStorage.setItem(ti,String(Date.now()));const l=o.data().name;Tc({uid:s.uid,name:l}),t({loading:!1,user:s,role:"staff",name:l,denied:!1});return}}catch{}await si(mr),t({loading:!1,user:null,role:null,name:"",denied:!0})}),[]),T.useEffect(()=>{if(e.role!=="staff")return;const s=setInterval(()=>{const i=Number(localStorage.getItem(ti)||0);i&&Date.now()-i>Uf&&si(mr)},6e4);return()=>clearInterval(s)},[e.role]);const r={...e,loginAdmin:(s,i)=>hd(mr,s,i),loginStaff:async(s,i,o)=>{localStorage.setItem(ti,String(Date.now())),await hd(mr,R_(s,i),o)},logout:()=>(localStorage.removeItem(ti),si(mr))};return f.jsx(S_.Provider,{value:r,children:n})}const P_=n=>String(n||"").toLowerCase().split(/\s+/).filter(Boolean),uS=/^\d+(\.\d+)?$/,C_=(n,e,t=[])=>n.every(r=>e.includes(r)||uS.test(r)&&t.includes(Number(r))),N_=()=>new Promise((n,e)=>{const t=indexedDB.open("stock",1);t.onupgradeneeded=()=>t.result.createObjectStore("kv"),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)});async function k_(n){try{const e=await N_();return await new Promise((t,r)=>{const s=e.transaction("kv").objectStore("kv").get(n);s.onsuccess=()=>t(s.result),s.onerror=()=>r(s.error)})}catch{return}}async function D_(n,e){try{const t=await N_();await new Promise((r,s)=>{const i=t.transaction("kv","readwrite");i.objectStore("kv").put(e,n),i.oncomplete=r,i.onerror=()=>s(i.error)})}catch{}}const V_=40,hS=n=>String(n??"").toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{M}\p{N}]+/gu,""),O_=(n,e,t)=>[n,e,t].map(r=>hS(r)||"-").join("__"),M_=n=>String(n??"").trim().replace(/\s+/g,"");function Bt(n){let e=5381;for(let t=0;t<n.length;t++)e=(e<<5)+e+n.charCodeAt(t)>>>0;return e%V_}function dS(n,e){const t=new Map;e.forEach(r=>t.set(r,{}));for(const[r,s]of n){const i=Bt(r);e.has(i)&&(t.get(i)[r]=s)}return t}const L_=T.createContext(null),Vs=()=>T.useContext(L_);async function bc(){try{return(await rt(Y($,"meta","catalogVersion"))).data()||{}}catch{return null}}async function xc(n,e,t){const r=await k_(e)||{chunks:{}};if(t){const i=[];for(let o=0;o<V_;o++){const c=t[o]||0,l=r.chunks[o];c&&(!l||l.v!==c)&&i.push([o,c]),!c&&l&&delete r.chunks[o]}for(let o=0;o<i.length;o+=8)await Promise.all(i.slice(o,o+8).map(async([c,l])=>{const u=await rt(Y($,n,String(c)));r.chunks[c]={v:l,m:u.exists()?u.data().m||{}:{}}}));i.length&&await D_(e,r)}const s=new Map;for(const i of Object.values(r.chunks))for(const[o,c]of Object.entries(i.m))s.set(o,c);return s}function fS({children:n}){const{user:e,role:t}=ir(),[r,s]=T.useState({status:"idle",map:new Map,error:null}),[i,o]=T.useState(new Map),c=T.useRef(null),l=T.useRef(null),u=T.useCallback(async()=>{s(_=>({..._,status:"loading"})),c.current=null,l.current=null;try{const _=await bc(),v=await xc("catalog","catalog",_==null?void 0:_.cv);s({status:"ready",map:v,error:null})}catch(_){s(v=>({...v,status:"error",error:_}))}},[]);T.useEffect(()=>{e?u():s({status:"idle",map:new Map,error:null})},[e,u]),T.useEffect(()=>{if(e)return Dt(we($,"newItems"),_=>{const v=new Map;_.forEach(A=>{const b=A.data();v.set(A.id,[b.name,b.brand,b.size||"",b.style||"",b.gid])}),o(v)},()=>{})},[e]);const d=T.useCallback(async()=>{if(t!=="admin")return new Map;if(c.current)return c.current;const _=await bc();return c.current=await xc("catalogPrices","prices",_==null?void 0:_.pv),c.current},[t]),m=T.useCallback(async _=>{if(l.current&&!_)return l.current;const v=await bc();return l.current=await xc("catalogRates","rates",v==null?void 0:v.rv),l.current},[]);T.useEffect(()=>{r.status==="ready"&&(m().catch(()=>{}),d().catch(()=>{}))},[r.status,m,d]);const g=T.useMemo(()=>{const{map:_}=r,v=M=>_.get(M)||i.get(M)||null,A=()=>[..._.entries(),...i.entries()],b=M=>{const O=P_(M),z=[],S=c.current,w=l.current;for(const[R,P]of A()){const C=`${P[0]} ${P[1]} ${P[2]} ${P[3]} ${R}`.toLowerCase(),x=S==null?void 0:S.get(R),Te=x?x.filter(Xe=>typeof Xe=="number"):typeof(w==null?void 0:w.get(R))=="number"?[w.get(R)]:[];C_(O,C,Te)&&z.push([R,P])}const E=R=>i.has(R)?1:0;return z.sort((R,P)=>E(P[0])-E(R[0])||P[0].length-R[0].length||(R[0]<P[0]?1:R[0]>P[0]?-1:0)),z.slice(0,60)},N=new Map;for(const[,M]of A()){let O=N.get(M[4]);O||(O={gid:M[4],name:M[0],brand:M[1],style:M[3],sizes:[]},N.set(M[4],O)),M[2]&&O.sizes.push(M[2])}const U=[...N.values()].sort((M,O)=>M.brand.localeCompare(O.brand)||String(M.name).localeCompare(String(O.name),void 0,{numeric:!0}));return{...r,news:i,lookup:v,search:b,designs:U,sizesOf:M=>{var O;return((O=N.get(M))==null?void 0:O.sizes)||[]},reload:u,loadPrices:d,loadRates:m,newItemGids:new Set([...i.values()].map(M=>M[4]))}},[r,i,u,d,m]);return f.jsx(L_.Provider,{value:g,children:n})}const We="rounded-lg px-3 py-2 text-sm font-medium bg-slate-900 text-white active:opacity-80 disabled:opacity-40",de="rounded-lg px-3 py-2 text-sm font-medium border border-slate-300 bg-white active:bg-slate-100 disabled:opacity-40",yl="rounded-lg px-3 py-2 text-sm font-medium border border-red-300 text-red-700 bg-white active:bg-red-50 disabled:opacity-40",le="w-full rounded-lg border border-slate-300 px-3 py-2 text-base bg-white",ze=({children:n,className:e=""})=>f.jsx("div",{className:`rounded-xl bg-white border border-slate-200 p-4 ${e}`,children:n}),Tn=({e:n})=>n?f.jsx("p",{className:"text-sm text-red-600 mt-2",children:String(n.message||n)}):null,Kt=({children:n,tone:e="slate"})=>{const t={slate:"bg-slate-100 text-slate-700",green:"bg-green-100 text-green-800",amber:"bg-amber-100 text-amber-800",red:"bg-red-100 text-red-800"}[e];return f.jsx("span",{className:`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${t}`,children:n})},vl=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");function mS(){const{loginAdmin:n,loginStaff:e,denied:t}=ir(),[r,s]=T.useState("staff"),[i,o]=T.useState([]),[c,l]=T.useState(""),[u,d]=T.useState(""),[m,g]=T.useState(""),[_,v]=T.useState(""),[A,b]=T.useState(t?new Error("This account has no access."):null),[N,U]=T.useState(!1);T.useEffect(()=>{rt(Y($,"meta","staffList")).then(O=>{var z;return o((((z=O.data())==null?void 0:z.list)||[]).filter(S=>S.active))}).catch(b)},[]);const F=async O=>{U(!0),b(null);try{await O()}catch(z){b(["auth/invalid-credential","auth/wrong-password","auth/user-not-found","auth/invalid-email"].includes(z.code)?new Error(r==="staff"?"Wrong PIN.":"Wrong email or password."):z.code==="auth/too-many-requests"?new Error("Too many attempts. Wait a few minutes and try again."):z)}U(!1)},M=O=>{O.preventDefault();const z=i.find(S=>S.id===c);if(!z)return b(new Error("Pick your name."));F(()=>e(z.id,z.ver,u))};return f.jsx("div",{className:"min-h-screen flex items-center justify-center p-4",children:f.jsxs(ze,{className:"w-full max-w-sm",children:[f.jsx("h1",{className:"text-xl font-semibold mb-3",children:"Stock Taking"}),f.jsx("div",{className:"flex gap-1 mb-4",children:[["staff","Staff PIN"],["admin","Admin"]].map(([O,z])=>f.jsx("button",{onClick:()=>{s(O),b(null)},className:`flex-1 py-2 rounded-lg text-sm font-medium ${r===O?"bg-slate-900 text-white":"bg-slate-100"}`,children:z},O))}),r==="staff"?f.jsxs("form",{onSubmit:M,className:"space-y-3",children:[f.jsxs("select",{className:le,value:c,onChange:O=>l(O.target.value),children:[f.jsx("option",{value:"",children:"Select your name"}),i.map(O=>f.jsx("option",{value:O.id,children:O.name},O.id))]}),f.jsx("input",{className:le,type:"password",inputMode:"numeric",pattern:"\\d{6}",maxLength:6,placeholder:"6-digit PIN",value:u,onChange:O=>d(O.target.value.replace(/\D/g,""))}),f.jsx("button",{className:`${We} w-full`,disabled:N||u.length!==6,children:"Log in"})]}):f.jsxs("form",{onSubmit:O=>{O.preventDefault(),F(()=>n(m.trim(),_))},className:"space-y-3",children:[f.jsx("input",{className:le,type:"email",placeholder:"Email",value:m,onChange:O=>g(O.target.value)}),f.jsx("input",{className:le,type:"password",placeholder:"Password",value:_,onChange:O=>v(O.target.value)}),f.jsx("button",{className:`${We} w-full`,disabled:N||!m||!_,children:"Log in"})]}),f.jsx(Tn,{e:A}),f.jsx("div",{className:"mt-4 text-center",children:f.jsx(Xf,{})})]})})}const pS=[["locations","Locations"],["sessions","Sessions"],["designs","Designs"],["fields","Fields"],["staff","Staff"],["audit","Audit"],["backup","Backup"]];function gS(){return f.jsxs("div",{children:[f.jsx("div",{className:"flex gap-1 overflow-x-auto mb-3",children:pS.map(([n,e])=>f.jsx(fm,{to:n,className:({isActive:t})=>`px-3 py-1.5 rounded-full text-sm whitespace-nowrap ${t?"bg-slate-900 text-white":"bg-white border border-slate-300"}`,children:e},n))}),f.jsx(hm,{})]})}function j_(n,e){const[t,r]=T.useState({list:[],loaded:!1});return T.useEffect(()=>Dt(n(),s=>r({list:s.docs.map(i=>({id:i.id,...i.data()})).filter(e),loaded:!0}),()=>r(s=>({...s,loaded:!0}))),[]),t}const _S=()=>j_(()=>ot(we($,"sessions"),Rt("status","==","open")),()=>!0),F_=(n=!1)=>j_(()=>ot(we($,"locations"),Xi("sortOrder")),e=>n||e.active),yS=()=>new Date().toISOString().slice(0,13);function Ac({sid:n,locId:e,barcode:t,qty:r,source:s,user:i,onErr:o,tag:c}){const l=Br($),u=Y(we($,"sessions",n,"scans"));return l.set(u,{barcode:t,locationId:e,qty:r,source:s,uid:i.uid,name:i.name,at:lt(),...c?{tag:c}:{}}),l.set(Y($,"sessions",n,"counts",`${e}__${t}`),{barcode:t,locationId:e,qty:Tr(r),u:lt()},{merge:!0}),l.set(Y($,"sessions",n,"stats",i.uid),{name:i.name,scans:Tr(r),last:lt(),h:{[yS()]:Tr(r)},...r>0?{lastBarcode:t,lastAt:lt()}:{}},{merge:!0}),l.commit().catch(d=>o==null?void 0:o(d))}function Sc({sid:n,scan:e,user:t,onErr:r}){const s=Br($);return s.delete(Y($,"sessions",n,"scans",e.id)),s.set(Y($,"sessions",n,"counts",`${e.locationId}__${e.barcode}`),{qty:Tr(-e.qty),u:lt()},{merge:!0}),s.set(Y($,"sessions",n,"stats",t.uid),{scans:Tr(-e.qty)},{merge:!0}),s.commit().catch(i=>r==null?void 0:r(i))}async function vS(n,e){const[t,r]=await Promise.all([Mt(ot(we($,"sessions",n,"scans"),Rt("locationId","==",e))),Mt(ot(we($,"sessions",n,"counts"),Rt("locationId","==",e)))]),s=[...t.docs.map(i=>o=>o.delete(i.ref)),...r.docs.map(i=>o=>o.set(i.ref,{qty:0,u:lt()},{merge:!0}))];for(let i=0;i<s.length;i+=450){const o=Br($);s.slice(i,i+450).forEach(c=>c(o)),await o.commit()}return{n:t.size,barcodes:[...new Set(t.docs.map(i=>i.data().barcode))]}}async function wS({sid:n,locId:e,scan:t}){var u,d,m;const r=(d=(u=t.at)==null?void 0:u.toMillis)==null?void 0:d.call(u);if(!r)throw new Error("That scan is still syncing. Try again in a moment.");const i=(await Mt(ot(we($,"sessions",n,"scans"),Rt("locationId","==",e)))).docs.filter(g=>{var v,A;const _=(A=(v=g.data().at)==null?void 0:v.toMillis)==null?void 0:A.call(v);return _&&_<r}),o=new Map,c=new Map;for(const g of i){const _=g.data();o.set(_.barcode,(o.get(_.barcode)||0)+_.qty),c.set(_.uid,{name:_.name,n:(((m=c.get(_.uid))==null?void 0:m.n)||0)+_.qty})}const l=[...i.map(g=>_=>_.delete(g.ref)),...[...o].map(([g,_])=>v=>v.set(Y($,"sessions",n,"counts",`${e}__${g}`),{qty:Tr(-_),u:lt()},{merge:!0})),...[...c].map(([g,_])=>v=>v.set(Y($,"sessions",n,"stats",g),{scans:Tr(-_.n)},{merge:!0}))];for(let g=0;g<l.length;g+=400){const _=Br($);l.slice(g,g+400).forEach(v=>v(_)),await _.commit()}return{n:i.length,pieces:[...o.values()].reduce((g,_)=>g+_,0),barcodes:[...o.keys()]}}async function IS({sid:n,barcodes:e,map:t}){const r=new Set(e.map(s=>{var i;return(i=t.get(s))==null?void 0:i[4]}).filter(Boolean));for(const s of r){const i=Y($,"groups",s),o=await rt(i);if(!o.exists()||!o.data().needsPhoto||o.data().imageUrl)continue;const c=[...t].filter(([,u])=>u[4]===s).map(([u])=>u);let l=0;for(let u=0;u<c.length;u+=30)(await Mt(ot(we($,"sessions",n,"counts"),Rt("barcode","in",c.slice(u,u+30))))).forEach(m=>{l+=Math.max(0,m.data().qty||0)});l<=0&&await Gt(i,{needsPhoto:!1})}}let Xr;const ES={ok:880,warn:520,bad:200},TS={ok:.08,warn:.18,bad:.35};function Rc(n){var e;try{Xr=Xr||new(window.AudioContext||window.webkitAudioContext);const t=Xr.createOscillator(),r=Xr.createGain();t.frequency.value=ES[n],r.gain.value=.08,t.connect(r),r.connect(Xr.destination),t.start(),t.stop(Xr.currentTime+TS[n])}catch{}try{(e=navigator.vibrate)==null||e.call(navigator,n==="ok"?30:[80,60,80])}catch{}}const bS=n=>/heic|heif/i.test(n.type||"")||/\.(heic|heif)$/i.test(n.name||"");async function Bf(n){try{const e=await createImageBitmap(n,{imageOrientation:"from-image"});return{src:e,w:e.width,h:e.height,cleanup:()=>{var t;return(t=e.close)==null?void 0:t.call(e)}}}catch{const e=URL.createObjectURL(n),t=await new Promise((r,s)=>{const i=new Image;i.onload=()=>r(i),i.onerror=()=>s(new Error("bad image")),i.src=e});return{src:t,w:t.naturalWidth,h:t.naturalHeight,cleanup:()=>URL.revokeObjectURL(e)}}}async function U_(n){try{return await Bf(n)}catch{if(bS(n))try{const{default:t}=await xr(async()=>{const{default:s}=await import("./heic2any-c5c90abf.js").then(i=>i.h);return{default:s}},__vite__mapDeps([0,1,2])),r=await t({blob:n,toType:"image/jpeg",quality:.9});return await Bf(Array.isArray(r)?r[0]:r)}catch{throw new Error("This HEIC photo could not be converted. Save it as JPG or PNG and try again.")}throw new Error("This photo can't be read. Use a JPG or PNG.")}}function qu(n,e){const t=Math.min(1,e/Math.max(n.w,n.h)),r=document.createElement("canvas");return r.width=Math.max(1,Math.round(n.w*t)),r.height=Math.max(1,Math.round(n.h*t)),r.getContext("2d",{willReadFrequently:!0}).drawImage(n.src,0,0,r.width,r.height),r}const xS=(n,e)=>new Promise((t,r)=>n.toBlob(s=>s?t(s):r(new Error("Could not process the photo")),"image/jpeg",e)),$f=(n,e,t)=>xS(qu(n,e),t);function AS(n,e,t){return qu(n,e).toDataURL("image/jpeg",t)}function B_(n,e){const t=qu(n,e);return{data:t.getContext("2d").getImageData(0,0,t.width,t.height).data,w:t.width,h:t.height}}const $o={Red:"#d32f2f",Maroon:"#7b1e2b",Orange:"#f57c00",Peach:"#ffc9a3",Coral:"#ff7f6e",Yellow:"#fdd835",Mustard:"#c9a227",Gold:"#d4af37",Green:"#2e9d4a",Olive:"#7a7d2a",Teal:"#00796b",Turquoise:"#26c6da",Blue:"#1e66d0",Navy:"#1a2a5e",Purple:"#7b3fa8",Pink:"#f06292",Magenta:"#c2188b",Brown:"#7a4a2a",Beige:"#d9c3a0",Cream:"#fff3d1",White:"#ffffff",Grey:"#8a8f98",Silver:"#c4c8cf",Black:"#16181d",Multicolour:"conic","Rani pink":"#e5287a",Wine:"#722f48",Rust:"#b7410e",Lavender:"#c9b6e8",Mauve:"#b784a7",Plum:"#5e2a63","Sky blue":"#87ceeb","Royal blue":"#2a4fd6",Aqua:"#00e5e5",Mint:"#a8e6cf","Bottle green":"#0b4d2e",Mehendi:"#7d8f2a",Lemon:"#fff176",Khaki:"#b7ad6c",Copper:"#b87333",Charcoal:"#36454f",Ivory:"#fffff0",Tan:"#c8a06e"},$_=new Set(["Red","Orange","Yellow","Green","Turquoise","Blue","Purple","Pink","Magenta"]),zu=[...Object.keys($o),...[...$_].filter(n=>n!=="Red"&&n!=="Magenta").map(n=>`Pastel ${n.toLowerCase()}`)];function SS(n,e){const t=parseInt(n.slice(1),16);return`#${[t>>16&255,t>>8&255,t&255].map(s=>Math.round(s+(255-s)*e)).map(s=>s.toString(16).padStart(2,"0")).join("")}`}function RS(n){if(!n)return"";const e=/^pastel /i.test(n),t=n.replace(/^pastel /i,""),r=Object.keys($o).find(s=>s.toLowerCase()===t.toLowerCase());return r?r==="Multicolour"?"conic-gradient(#d32f2f, #fdd835, #2e9d4a, #1e66d0, #7b3fa8, #d32f2f)":e?SS($o[r],.6):$o[r]:"#cbd5e1"}function PS(n,e,t){n/=255,e/=255,t/=255;const r=Math.max(n,e,t),s=Math.min(n,e,t),i=r-s;let o=0;return i&&(r===n?o=(e-t)/i%6:r===e?o=(t-n)/i+2:o=(n-e)/i+4,o*=60,o<0&&(o+=360)),[o,r?i/r:0,r]}function CS(n,e,t){const[r,s,i]=PS(n,e,t);if(i<.18)return["Black",!1];if(s<.1&&i>.88&&s>=.04&&r>=30&&r<65)return["Ivory",!1];if(s<.4&&i<.4)return["Charcoal",!1];if(s<.1)return[i>.85?"White":i>.62?"Silver":"Grey",!1];if(r>=25&&r<65&&s<.3&&i>.85)return["Cream",!1];if(r>=20&&r<55&&s<.38&&i>=.55&&i<=.85)return["Beige",!1];if(r>=8&&r<40&&s>=.2&&s<.45&&i>.85)return["Peach",!1];if(r>=8&&r<20&&s>=.45&&s<=.78&&i>.85)return["Coral",!1];const o=s<=.42&&i>=.75;return r>=20&&r<45&&s>=.38&&s<.6&&i>=.6&&i<.85?["Tan",!1]:r>=8&&r<22&&s>=.6&&i>=.5&&i<.78?["Rust",!1]:r>=22&&r<32&&s>=.6&&i>=.55&&i<.8?["Copper",!1]:r>=330&&r<345&&s>=.45&&i<.6?["Wine",!1]:r>=325&&r<345&&s>.55&&i>=.7?["Rani pink",!1]:r>=255&&r<290&&o?["Lavender",!1]:r>=270&&r<320&&s>.4&&i<.45?["Plum",!1]:r>=280&&r<330&&s>=.2&&s<.42&&i>=.45&&i<.75?["Mauve",!1]:r>=190&&r<228&&o?["Sky blue",!1]:r>=220&&r<252&&s>=.7&&i>=.4&&i<.85?["Royal blue",!1]:r>=175&&r<195&&!o&&i>=.8&&s>=.4?["Aqua",!1]:r>=130&&r<170&&o?["Mint",!1]:r>=100&&r<170&&i<.45?["Bottle green",!1]:r>=68&&r<100&&s>=.5&&i>=.4&&i<.7?["Mehendi",!1]:r>=48&&r<68&&o?["Lemon",!1]:r>=50&&r<68&&s>=.25&&s<.55&&i>=.5&&i<.8?["Khaki",!1]:r>=340||r<8?o?["Pink",!0]:s<.65&&i>=.75?["Pink",!1]:[i<.5?"Maroon":"Red",!1]:r<20?[i<.55?"Brown":"Red",!1]:r<40?i<.55?["Brown",!1]:o?["Peach",!1]:["Orange",!1]:r<52?o?["Yellow",!0]:i<.5?["Brown",!1]:i<.8&&s>=.6?["Mustard",!1]:s<.65&&i<.95?["Gold",!1]:["Yellow",!1]:r<68?i<.55?["Olive",!1]:["Yellow",o]:r<160?i<.6&&r<100?["Olive",!1]:["Green",o]:r<190?o?["Turquoise",!0]:i<.6?["Teal",!1]:["Turquoise",!1]:r<255?i<.45?["Navy",!1]:["Blue",o]:r<290?["Purple",o]:r<320?o?["Pink",!0]:s>.5?["Magenta",!1]:["Purple",!1]:o?["Pink",!0]:s>.7?["Magenta",!1]:["Pink",!1]}function q_(n,e,t){const r=Math.floor(e*.2),s=Math.ceil(e*.8),i=Math.floor(t*.2),o=Math.ceil(t*.8),c={},l={};let u=0;for(let _=i;_<o;_++)for(let v=r;v<s;v++){const A=(_*e+v)*4;if(n[A+3]<128)continue;const[b,N]=CS(n[A],n[A+1],n[A+2]);c[b]=(c[b]||0)+1,N&&(l[b]=(l[b]||0)+1),u++}if(!u)return"";const d=Object.entries(c).sort((_,v)=>v[1]-_[1]),[m,g]=d[0];return $_.has(m)&&(l[m]||0)/g>.5?`Pastel ${m.toLowerCase()}`:m}function Gu(n){const[e,t]=T.useState({loaded:!1,data:null});return T.useEffect(()=>{if(t({loaded:!1,data:null}),!!n)return Dt(Y($,"groups",n),r=>t({loaded:!0,data:r.exists()?r.data():null}),()=>t({loaded:!0,data:null}))},[n]),e}const qo=new Map;function NS(n){return qo.has(n)||qo.set(n,rt(Y($,"groups",n)).then(e=>e.exists()?e.data():null).catch(()=>null)),qo.get(n)}const z_=n=>qo.delete(n);function G_(n){const[e,t]=T.useState(void 0);return T.useEffect(()=>{let r=!0;return t(void 0),NS(n).then(s=>r&&t(s)),()=>{r=!1}},[n]),e}const kS=(n,{brand:e,style:t,name:r},s,i)=>Ke(Y($,"groups",n),{...i?{}:{brand:e,style:t,itemName:r},needsPhoto:!0,lastScanned:lt(),lastLoc:s||""},{merge:!0});async function K_(n,e,t){var d;const r=await U_(e);let s,i,o;try{[s,i]=await Promise.all([$f(r,800,.8),$f(r,200,.7)]),o={tiny:AS(r,80,.65)};try{if((t?t.colourSrc:(d=(await rt(Y($,"groups",n))).data())==null?void 0:d.colourSrc)!=="manual"){const g=B_(r,96),_=q_(g.data,g.w,g.h);_&&Object.assign(o,{colour:_,colourSrc:"auto"})}}catch{}}finally{r.cleanup()}Ke(Y($,"groups",n),o,{merge:!0}).catch(()=>{});const c=pl(gl,`groupImages/${n}.jpg`),l=pl(gl,`groupImages/${n}_t.jpg`),u=(async()=>{await Promise.all([jf(c,s,{contentType:"image/jpeg"}),jf(l,i,{contentType:"image/jpeg"})]);const[m,g]=await Promise.all([Ff(c),Ff(l)]);await Ke(Y($,"groups",n),{imageUrl:m,thumbUrl:g},{merge:!0}),z_(n)})();return u.catch(()=>{}),{done:u}}async function W_(n,e){await(await K_(n,e)).done}function to({label:n,size:e=14}){return n?f.jsxs("span",{className:"inline-flex items-center gap-1 text-xs text-slate-600 align-middle whitespace-nowrap",children:[f.jsx("span",{className:"inline-block rounded-full border border-slate-300",style:{width:e,height:e,background:RS(n)}}),n]}):null}const DS=({gid:n})=>{var e;return f.jsx(to,{label:(e=G_(n))==null?void 0:e.colour})},VS=["code_128"],qf={facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1080}};function OS({onCode:n,onClose:e}){const t=T.useRef(null),r=T.useRef(n);r.current=n;const[s,i]=T.useState("Starting camera…"),[o,c]=T.useState(0),[l,u]=T.useState(null),d=()=>{var _,v,A;return(A=(v=(_=t.current)==null?void 0:_.srcObject)==null?void 0:v.getVideoTracks)==null?void 0:A.call(v)[0]};async function m(){const _=d();try{await _.applyConstraints({advanced:[{focusMode:"single-shot"}]}),await _.applyConstraints({advanced:[{focusMode:"continuous"}]})}catch{}}async function g(){try{await d().applyConstraints({advanced:[{torch:!l}]}),u(!l)}catch{}}return T.useEffect(()=>{let _,v,A;const b={until:0},N=M=>{const O=Date.now();!M||O<b.until||(b.until=O+1500,c(z=>z+1),i("Last: "+M),r.current(M))},U=async()=>{var O;const M=d();try{await M.applyConstraints({advanced:[{focusMode:"continuous"}]})}catch{}try{(O=M.getCapabilities)!=null&&O.call(M).torch&&u(!1)}catch{}i("Hold 15-20 cm away, barcode flat and sharp")};return(async()=>{try{if("BarcodeDetector"in window){const M=new window.BarcodeDetector({formats:VS});A=await navigator.mediaDevices.getUserMedia({video:qf}),t.current.srcObject=A,await t.current.play(),await U(),_=setInterval(async()=>{try{const O=await M.detect(t.current);O[0]&&N(O[0].rawValue)}catch{}},200)}else{const{BrowserMultiFormatReader:M}=await xr(async()=>{const{BrowserMultiFormatReader:E}=await import("./esm-f6718664.js");return{BrowserMultiFormatReader:E}},__vite__mapDeps([3,4])),{DecodeHintType:O,BarcodeFormat:z}=await xr(async()=>{const{DecodeHintType:E,BarcodeFormat:R}=await import("./esm-db8eec43.js");return{DecodeHintType:E,BarcodeFormat:R}},[]),S=new Map([[O.POSSIBLE_FORMATS,[z.CODE_128]],[O.TRY_HARDER,!0]]);v=await new M(S,{delayBetweenScanAttempts:80}).decodeFromConstraints({video:qf},t.current,E=>{E&&N(E.getText())}),await U()}}catch(M){i("Camera error: "+(M.message||M))}})(),()=>{clearInterval(_),v==null||v.stop(),A==null||A.getTracks().forEach(M=>M.stop())}},[]),f.jsxs("div",{className:"fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 gap-3",children:[f.jsx("video",{ref:t,playsInline:!0,muted:!0,onClick:m,className:"w-full max-w-md rounded-xl bg-black"}),f.jsxs("p",{className:"text-white text-sm text-center",children:[s," ",o>0&&f.jsxs("span",{className:"opacity-70",children:["· ",o," scanned"]})]}),f.jsx("p",{className:"text-white/60 text-xs",children:"Tap the picture to refocus"}),f.jsxs("div",{className:"flex gap-2",children:[l!==null&&f.jsx("button",{className:de,onClick:g,children:l?"Light off":"Light on"}),f.jsx("button",{className:We,onClick:e,children:"Close camera"})]})]})}function MS(){const[n,e]=T.useState(!1),[t,r]=T.useState(""),s=`${window.location.origin}/photos`;return T.useEffect(()=>{!n||t||xr(()=>import("./browser-d3d756a0.js").then(i=>i.b),__vite__mapDeps([5,1,2])).then(i=>i.toDataURL(s,{margin:1,width:220})).then(r).catch(()=>{})},[n,t,s]),f.jsxs("span",{className:"relative",children:[f.jsx("button",{className:de,onClick:()=>e(!n),children:"Phone photos link"}),n&&f.jsxs("div",{className:"absolute right-0 z-20 mt-1 bg-white border border-slate-300 rounded-xl p-3 text-center shadow-lg",children:[t?f.jsx("img",{src:t,alt:"QR",width:220,height:220}):f.jsx("p",{className:"text-sm p-6",children:"Loading…"}),f.jsx("p",{className:"text-xs text-slate-600 mt-1 max-w-[220px] break-all",children:s}),f.jsx("p",{className:"text-xs text-slate-500 mt-1",children:"Scan with the phone, log in with your PIN."})]})]})}const zo=n=>"₹"+Math.round(n||0).toLocaleString("en-IN");function Ku(n){const e=new Map;for(const[t,r]of n){const s=e.get(r[4]);s?s.push(t):e.set(r[4],[t])}return e}function zf(n,e){let t=1/0,r=-1/0;for(const s of n||[]){const i=e.get(s);typeof i=="number"&&(i<t&&(t=i),i>r&&(r=i))}return t===1/0?null:[t,r]}const LS=n=>n?n[0]===n[1]?zo(n[0]):`${zo(n[0])} – ${zo(n[1])}`:"not set";function jS({edits:n,existing:e,existingPrices:t,chunkOf:r}){const s=Ku(e),i=new Map(e),o=new Map(t),c=new Set,l=new Set;let u=0;for(const{gid:m,rate:g}of n)for(const _ of s.get(m)||[]){const v=[...o.get(_)||[null,null,null,null]];v[2]=g,o.set(_,v),l.add(r(_)),i.set(_,[...e.get(_).slice(0,5),1]),c.add(r(_)),u++}const d=new Map;for(const[m,g]of o)typeof g[2]=="number"&&d.set(m,g[2]);return{cat:i,pr:o,rates:d,tc:c,tp:l,n:u}}const Gf=n=>String(n??"").toLowerCase().replace(/[^a-z0-9]+/g,""),FS={barcode:"barcode",itemname:"name",brand:"brand",size:"size",style:"style",purp:"pur",purchaseprice:"pur",purchaserate:"pur",mrp:"mrp",rate:"rate",wp:"wp"},US=n=>typeof n=="number"?n.toLocaleString("en-US",{useGrouping:!1,maximumFractionDigits:0}):String(n??""),So=n=>n==null?"":String(n).trim(),Ut=n=>{if(n===""||n==null)return null;const e=typeof n=="number"?n:parseFloat(String(n).replace(/[₹,\s]/g,""));return Number.isFinite(e)?e:null};function bR(n){const e=n.findIndex(u=>u.some(d=>Gf(d)==="barcode"));if(e<0)throw new Error('No "Barcode" header row found in the file.');const t={};n[e].forEach((u,d)=>{const m=FS[Gf(u)];m&&t[m]===void 0&&(t[m]=d)});const r=["barcode","name","brand"].filter(u=>t[u]===void 0);if(r.length)throw new Error(`Missing column(s): ${r.join(", ")}`);const s=[],i=[];for(let u=e+1;u<n.length;u++){const d=n[u];if(!d||d.every(A=>A===""||A==null))continue;const m=A=>t[A]===void 0?"":d[t[A]],g=M_(US(m("barcode"))),_=So(m("name")),v=So(m("brand"));if(!g){i.push({row:u+1,reason:"empty barcode"});continue}if(!_||!v){i.push({row:u+1,barcode:g,reason:"empty item name or brand"});continue}s.push({row:u+1,barcode:g,name:_,brand:v,size:So(m("size")),style:So(m("style")),pur:Ut(m("pur")),mrp:Ut(m("mrp")),rate:Ut(m("rate")),wp:Ut(m("wp"))})}const o=new Map,c=[];for(const u of s)o.has(u.barcode)&&c.push({row:o.get(u.barcode).row,barcode:u.barcode,reason:"duplicate barcode, later row used"}),o.set(u.barcode,u);const l=["size","style","pur","mrp","rate","wp"].filter(u=>t[u]===void 0);return{rows:[...o.values()],skipped:i,dups:c,notFound:l}}function xR(n){let e=null;for(const t of n){if(!/^\d+$/.test(t))continue;const r=BigInt(t);(e===null||r>e)&&(e=r)}return e===null?null:e.toString()}function AR(n,e){if(e==null)return 0;const t=BigInt(e);let r=0;for(const s of n)/^\d+$/.test(s)&&BigInt(s)>t&&r++;return r}async function wl(n){const e=Br($);n.forEach(t=>t(e));try{await e.commit()}catch(t){if(n.length>1&&/too big|exceed|size/i.test(String(t.message))){const r=n.length>>1;await wl(n.slice(0,r)),await wl(n.slice(r))}else throw t}}async function Vt(n,e,t=400){for(let r=0;r<n.length;r+=t){const s=n.slice(r,r+t);await wl(s),e==null||e(s.length)}}const Pt=(n,e,t)=>[...dS(n,e)].map(([r,s])=>i=>i.set(Y($,t,String(r)),{m:s})),Os=3;async function Ms(n,e,t=new Set){const r=Date.now(),s={},i={},o={};n.forEach(l=>{s[l]=r}),e.forEach(l=>{i[l]=r}),t.forEach(l=>{o[l]=r});const c={};n.size&&(c.cv=s),e.size&&(c.pv=i),t.size&&(c.rv=o),Object.keys(c).length&&await Ke(Y($,"meta","catalogVersion"),c,{merge:!0})}const Ga=n=>{const e=new Map;for(const[t,r]of n)typeof r[2]=="number"&&e.set(t,r[2]);return e},BS=n=>n.nextPrice[2]!==n.oldPrice[2];async function SR({plan:n,existing:e,existingPrices:t,fileName:r,parsed:s,onProgress:i}){const o=new Map(e),c=new Map(t),l=new Set,u=new Set,d=new Set;for(const N of n.entries)N.apply&&(N.catChanged&&(o.set(N.barcode,N.next),l.add(Bt(N.barcode))),N.priceChanged&&(c.set(N.barcode,N.nextPrice),u.add(Bt(N.barcode)),BS(N)&&d.add(Bt(N.barcode))));const m=[...Pt(o,l,"catalog"),...Pt(c,u,"catalogPrices"),...Pt(Ga(c),d,"catalogRates")],g=[...n.newGids].map(([N,U])=>F=>F.set(Y($,"groups",N),{...U,imageUrl:"",thumbUrl:"",needsPhoto:!1,lastScanned:null,custom:{}})),_=m.length+g.length||1;let v=0;const A=N=>{v+=N,i==null||i(Math.min(1,v/_))};await Vt(m,A,Os),await Vt(g,A,400),await Ms(l,u,d);const b=n.counts;await $a(we($,"importLogs"),{fileName:r,at:lt(),new:b.new,changed:b.changed,unchanged:b.unchanged,regrouped:b.regrouped,regroupSkipped:b.regroupSkipped,lockedFound:b.locked,overridden:n.entries.filter(N=>N.status==="locked"&&N.apply).length,skipped:s.skipped.length,duplicates:s.dups.length}),Se("import",`${r}: ${b.new} new, ${b.changed} changed, ${b.locked} locked`)}async function $S({existing:n,existingPrices:e=new Map,onProgress:t}){const r=await Mt(we($,"newItems")),s=new Map(n),i=new Map(e),o=new Set,c=new Set,l=new Set,u=new Map;let d=0;r.forEach(m=>{const g=m.data();if(s.has(m.id))return;s.set(m.id,[g.name,g.brand,g.size||"",g.style||"",g.gid]),o.add(Bt(m.id)),d++;const _=[Ut(g.pur),Ut(g.mrp),Ut(g.rate),Ut(g.wp)];_.some(v=>v!==null)&&(i.set(m.id,_),c.add(Bt(m.id)),_[2]!==null&&l.add(Bt(m.id))),(g.colour||g.custom&&Object.keys(g.custom).length)&&u.set(g.gid,g)});for(const[m,g]of u){const _=Y($,"groups",m),v=await rt(_),A=v.exists()?v.data():null,b={};A||Object.assign(b,{brand:g.brand,style:g.style||"",itemName:g.name,needsPhoto:!0,lastScanned:lt()}),g.colour&&!(A!=null&&A.colour)&&(b.colour=g.colour,b.colourSrc="manual");const N={...g.custom||{},...(A==null?void 0:A.custom)||{}};Object.keys(N).length&&(b.custom=N),Object.keys(b).length&&await Ke(_,b,{merge:!0})}return await Vt([...Pt(s,o,"catalog"),...Pt(i,c,"catalogPrices"),...Pt(Ga(i),l,"catalogRates")],null,Os),await Vt(r.docs.map(m=>g=>g.delete(m.ref)),t,400),await Ms(o,c,l),Se("newItems.apply",`${d} items`),d}async function qS({src:n,tgt:e,existing:t}){if(n===e)throw new Error("Pick two different designs.");const r=new Map(t),s=new Set;let i=0;for(const[l,u]of t)u[4]===n&&(r.set(l,[...u.slice(0,4),e,...u.slice(5)]),s.add(Bt(l)),i++);await Vt(Pt(r,s,"catalog"),null,Os),await Ke(Y($,"settings","gidAlias"),{map:{[n]:e}},{merge:!0});const[o,c]=await Promise.all([rt(Y($,"groups",n)),rt(Y($,"groups",e))]);if(o.exists()&&o.data().imageUrl&&!(c.exists()&&c.data().imageUrl)){const{imageUrl:l,thumbUrl:u}=o.data();await Ke(Y($,"groups",e),{imageUrl:l,thumbUrl:u,needsPhoto:!1},{merge:!0})}return o.exists()&&await Vu(Y($,"groups",n)),await Ms(s,new Set),Se("design.merge",`${n} -> ${e} (${i} barcodes)`),i}async function zS({gid:n,design:e,rows:t,custom:r,colour:s,existing:i,existingPrices:o}){const c=e.name.trim(),l=e.brand.trim(),u=e.style.trim();if(!c||!l)throw new Error("Item name and brand are required.");const d=O_(l,u,c);if(d!==n){for(const O of i.values())if(O[4]===d)throw new Error("Another design already has this name, brand and style. Use Merge instead.")}const m=new Map(i),g=new Map(o),_=new Set,v=new Set,A=new Set;let b=0;for(const O of t){const z=i.get(O.barcode);if(!z)continue;const S=[c,l,String(O.size??"").trim(),u,d],w=[Ut(O.pur),Ut(O.mrp),Ut(O.rate),Ut(O.wp)],E=o.get(O.barcode)||[null,null,null,null],R=S.some((C,x)=>C!==z[x]),P=w.some((C,x)=>C!==E[x]);!R&&!P||(m.set(O.barcode,[...S,1]),_.add(Bt(O.barcode)),b++,P&&(g.set(O.barcode,w),v.add(Bt(O.barcode)),w[2]!==E[2]&&A.add(Bt(O.barcode))))}const N=Y($,"groups",n),U=await rt(N),F=U.exists()?U.data():{imageUrl:"",thumbUrl:"",needsPhoto:!1,lastScanned:null},M=s===void 0||s===(F.colour||"")?{}:{colour:s,colourSrc:s?"manual":""};return d!==n?await Ke(Y($,"groups",d),{...F,brand:l,style:u,itemName:c,custom:r,...M}):await Ke(N,{brand:l,style:u,itemName:c,custom:r,...M},{merge:!0}),await Vt([...Pt(m,_,"catalog"),...Pt(g,v,"catalogPrices"),...Pt(Ga(g),A,"catalogRates")],null,Os),await Ms(_,v,A),d!==n&&(U.exists()&&await Vu(N),await Ke(Y($,"settings","gidAlias"),{map:{[n]:d}},{merge:!0})),Se("item.edit",`${n}${d!==n?" -> "+d:""} (${b} barcodes)`),d}async function RR({onStep:n}){n==null||n("Removing catalog and prices…");const e=[];for(let i=0;i<40;i++)e.push(o=>o.delete(Y($,"catalog",String(i)))),e.push(o=>o.delete(Y($,"catalogPrices",String(i)))),e.push(o=>o.delete(Y($,"catalogRates",String(i))));await Vt(e,null,4),n==null||n("Removing designs…");const t=await Mt(we($,"groups"));await Vt(t.docs.map(i=>o=>o.delete(i.ref)),null,400),n==null||n("Removing staff-added items…");const r=await Mt(we($,"newItems"));await Vt(r.docs.map(i=>o=>o.delete(i.ref)),null,400);const s=await Mt(we($,"rateEdits"));await Vt(s.docs.map(i=>o=>o.delete(i.ref)),null,400),n==null||n("Removing photos…");try{const i=await nS(pl(gl,"groupImages"));for(let o=0;o<i.items.length;o+=10)await Promise.all(i.items.slice(o,o+10).map(c=>rS(c).catch(()=>{})))}catch{}await Vu(Y($,"settings","gidAlias")).catch(()=>{}),await Ke(Y($,"meta","catalogVersion"),{cv:{},pv:{},rv:{}}),Se("items.reset","all item data erased")}async function GS({edits:n,existing:e,existingPrices:t}){if(!n.length)return 0;const{cat:r,pr:s,rates:i,tc:o,tp:c,n:l}=jS({edits:n,existing:e,existingPrices:t,chunkOf:Bt});return await Vt([...Pt(r,o,"catalog"),...Pt(s,c,"catalogPrices"),...Pt(i,c,"catalogRates")],null,Os),await Ms(o,c,c),await Vt(n.map(u=>d=>d.delete(Y($,"rateEdits",u.gid))),null,400).catch(()=>{}),Se("rate.apply",n.map(u=>`${u.gid}=${u.rate}`).join(", ").slice(0,900)),l}async function PR(){const n=await Mt(we($,"catalogPrices")),e=new Map;n.forEach(s=>{for(const[i,o]of Object.entries(s.data().m||{}))e.set(i,o)});const t=Ga(e),r=new Set(Array.from({length:40},(s,i)=>i));return await Vt(Pt(t,r,"catalogRates"),null,Os),await Ms(r,r,r),Se("rates.publish",`${t.size} rates`),t.size}const KS={notStarted:"slate",inProgress:"amber",done:"green"},Kf=n=>n!=null&&n.toDate?n.toDate().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"";function WS(){var m;const{name:n}=ir(),e=Vs(),t=_S(),r=F_(),[s,i]=T.useState(localStorage.getItem("sid")||""),[o,c]=T.useState(localStorage.getItem("loc")||""),l=t.list.find(g=>g.id===s),u=r.list.find(g=>g.id===o);if(T.useEffect(()=>{t.loaded&&!l&&t.list.length===1&&(i(t.list[0].id),localStorage.setItem("sid",t.list[0].id))},[t,l]),e.status==="loading"||e.status==="idle")return f.jsx(ze,{children:"Loading catalog…"});if(e.status==="error")return f.jsxs(ze,{children:[f.jsxs("p",{className:"text-red-600 text-sm",children:["Could not load the catalog: ",String(((m=e.error)==null?void 0:m.message)||e.error)]}),f.jsx("button",{className:`${We} mt-2`,onClick:e.reload,children:"Retry"})]});if(!e.map.size&&!e.news.size)return f.jsx(ze,{children:"The catalog is empty. An admin needs to import the Excel file first."});if(!l)return f.jsxs(ze,{children:[f.jsx("h2",{className:"text-lg font-semibold mb-2",children:"Choose a stock-take session"}),!t.loaded&&f.jsx("p",{className:"text-sm text-slate-500",children:"Loading…"}),t.loaded&&!t.list.length&&f.jsx("p",{className:"text-sm text-slate-600",children:"No open session. Ask an admin to create one (Setup > Sessions)."}),f.jsx("div",{className:"flex flex-wrap gap-2",children:t.list.map(g=>f.jsx("button",{className:We,onClick:()=>{i(g.id),localStorage.setItem("sid",g.id)},children:g.name},g.id))})]});async function d(g){if(!(g.status==="inProgress"&&g.claimedBy&&g.claimedBy!==n&&!window.confirm(`${g.claimedBy} is already counting ${g.name}. Join anyway?`))&&!(g.status==="done"&&!window.confirm(`${g.name} is marked done. Count it again?`))){try{await Gt(Y($,"locations",g.id),{status:"inProgress",claimedBy:n})}catch{}localStorage.setItem("loc",g.id),c(g.id)}}return u?f.jsx(HS,{session:l,loc:u,onChangeLoc:()=>{localStorage.removeItem("loc"),c("")}},`${s}:${u.id}`):f.jsxs(ze,{children:[f.jsxs("div",{className:"flex items-center justify-between mb-2",children:[f.jsx("h2",{className:"text-lg font-semibold",children:"Select location"}),f.jsxs("span",{className:"text-sm text-slate-600",children:[l.name," · ",f.jsx("button",{className:"underline",onClick:()=>{i(""),localStorage.removeItem("sid")},children:"change"})]})]}),f.jsx("p",{className:"text-sm text-slate-600 mb-3",children:"Scanning stays locked until you choose where you are counting."}),f.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-2",children:r.list.map(g=>f.jsxs("button",{onClick:()=>d(g),className:"rounded-xl border border-slate-300 bg-white p-3 text-left active:bg-slate-100",children:[f.jsx("div",{className:"font-medium",children:g.name}),f.jsxs(Kt,{tone:KS[g.status],children:[g.status,g.claimedBy?` · ${g.claimedBy}`:""]})]},g.id))}),r.loaded&&!r.list.length&&f.jsx("p",{className:"text-sm text-slate-600",children:"No locations yet. An admin adds them under Setup > Locations."})]})}function HS({session:n,loc:e,onChangeLoc:t}){var $r,An,cn,Sn,Be,$e,Jt,Rn;const{user:r,name:s,role:i}=ir(),o=Vs(),c=n.id,l=T.useMemo(()=>({uid:r.uid,name:s}),[r.uid,s]),[u,d]=T.useState(new Map),[m,g]=T.useState([]),[_,v]=T.useState("live"),[A,b]=T.useState(!1),[N,U]=T.useState(null),[F,M]=T.useState(null),[O,z]=T.useState(null),[S,w]=T.useState(""),[E,R]=T.useState(!1),[P,C]=T.useState(0),[x,Te]=T.useState(""),Xe=T.useRef(null),Qe=T.useRef({code:"",t:0}),ee=T.useRef(!0),se=T.useRef(new Set),oe=Gu(($r=N==null?void 0:N.entry)==null?void 0:$r[4]);T.useEffect(()=>Dt(ot(we($,"sessions",c,"counts"),Rt("locationId","==",e.id)),I=>{const D=new Map;I.forEach(W=>{const Q=W.data();Q.qty>0&&D.set(Q.barcode,Q.qty)}),d(D),ee.current&&(ee.current=!1,C([...D.values()].reduce((W,Q)=>W+Q,0)))},I=>w(I.message)),[c,e.id]);const[Ve,Ct]=T.useState(100);T.useEffect(()=>Dt(ot(we($,"sessions",c,"scans"),Rt("locationId","==",e.id),Xi("at","desc"),pa(Ve)),I=>g(I.docs.map(D=>({id:D.id,pending:D.metadata.hasPendingWrites,...D.data({serverTimestamps:"estimate"})}))),I=>w(I.message)),[c,e.id,Ve]),T.useEffect(()=>{var D;if(!N||!oe.loaded||(D=oe.data)!=null&&D.imageUrl)return;const I=N.entry[4];se.current.has(I)||(se.current.add(I),kS(I,{brand:N.entry[1],style:N.entry[3],name:N.entry[0]},e.name,!!oe.data).catch(()=>{}))},[N,oe.loaded,(An=oe.data)==null?void 0:An.imageUrl,e.name]),T.useEffect(()=>{const I=setInterval(()=>{var W;const D=document.activeElement;!E&&!O&&(!D||D===document.body)&&((W=Xe.current)==null||W.focus())},800);return()=>clearInterval(I)},[E,O]);const Ze=T.useMemo(()=>{const I=[];for(const D of m)D.source==="scan"&&u.has(D.barcode)&&!I.includes(D.barcode)&&I.push(D.barcode);for(const D of u.keys())I.includes(D)||I.push(D);return I.map(D=>[D,u.get(D)])},[m,u]),K=T.useMemo(()=>[...u.values()].reduce((I,D)=>I+D,0),[u]),X=m.filter(I=>I.uid===r.uid),re=I=>w(String(I.message||I)),Ce=I=>IS({sid:c,barcodes:I,map:o.map}).catch(()=>{}),me=(I,D,W)=>{const Q=Ac({sid:c,locId:e.id,barcode:I,qty:D,source:W,user:l,onErr:re});return D<0&&Q.then(()=>Ce([I])),Q};function Je(I){const D=M_(I);if(!D)return;const W=o.lookup(D);if(!W){Rc("bad"),z(D);return}const Q=Date.now(),ue=Qe.current.code===D&&Q-Qe.current.t<2e3;Qe.current={code:D,t:Q},me(D,1,"scan"),Rc(ue?"warn":"ok"),w(""),U({code:D,entry:W,dup:ue,at:Q})}const ut=I=>{if(I.key==="Enter"||I.key==="Tab"){I.preventDefault();const D=I.currentTarget.value;I.currentTarget.value="",D.trim()&&Je(D)}},yt=()=>{const I=X[0];I&&Sc({sid:c,scan:I,user:l,onErr:re}).then(()=>Ce([I.barcode])),U(null)},jt=I=>{window.confirm("Delete this scan?")&&(Sc({sid:c,scan:I,user:l,onErr:re}).then(()=>Ce([I.barcode])),Se("scan.delete",`${I.barcode} x${I.qty} at ${e.name} (scanned by ${I.name})`))};async function or(I){const D=Kf(I.at);if(window.confirm(`Delete ALL scans at ${e.name} made BEFORE this one (${D})? This scan and everything after it stay. Download a backup first if you are unsure.`))try{const{n:W,pieces:Q,barcodes:ue}=await wS({sid:c,locId:e.id,scan:I});Ce(ue),Se("scan.deleteBefore",`${e.name}: ${W} scans (${Q} pieces) before ${I.barcode} at ${D}`),window.alert(`${W} scans (${Q} pieces) removed.`)}catch(W){re(W)}}const et=T.useMemo(()=>{var Q;if(!F)return[];const I=(Q=o.lookup(F))==null?void 0:Q[4],D=[],W=new Set;for(const ue of[o.map,o.news])for(const[he,ye]of ue)ye[4]===I&&!W.has(he)&&(W.add(he),D.push([he,ye[2]||"–",u.get(he)||0]));return D.sort((ue,he)=>String(ue[1]).localeCompare(String(he[1]),void 0,{numeric:!0}))},[F,o.map,o.news,u]),Ne=I=>{var Q,ue,he,ye;const D=F;if(!D||!I||I===D)return M(null);const W=X.find(qe=>qe.barcode===D&&qe.locationId===e.id&&qe.qty>0&&!qe.tag);W?Sc({sid:c,scan:W,user:l,onErr:re}):Ac({sid:c,locId:e.id,barcode:D,qty:-1,source:"manual",user:l,onErr:re}),Ac({sid:c,locId:e.id,barcode:I,qty:1,source:W?"scan":"manual",user:l,onErr:re,tag:D}),Se("scan.size",`${(Q=o.lookup(D))==null?void 0:Q[0]}: ${(ue=o.lookup(D))==null?void 0:ue[2]} -> ${(he=o.lookup(I))==null?void 0:he[2]} at ${e.name}`),(N==null?void 0:N.code)===D&&U({code:I,entry:o.lookup(I),dup:!1,at:Date.now(),tagSize:(ye=o.lookup(D))==null?void 0:ye[2]}),M(null),setTimeout(()=>Ce([D]),1500)},an=(I,D)=>{const W=window.prompt(`Exact quantity of this item at ${e.name}`,String(D));if(W===null)return;const Q=parseInt(W,10);if(!(Q>=0))return w("Enter a whole number, 0 or more.");Q!==D&&me(I,Q-D,"manual")};async function bn(I){const D={barcode:O,name:I.name.trim(),brand:I.brand.trim(),size:I.size.trim(),style:I.style.trim()};D.gid=O_(D.brand,D.style,D.name);const W={},Q=ye=>{const qe=parseFloat(String(ye).replace(/[₹,\s]/g,""));return Number.isFinite(qe)?qe:null};Q(I.rate)!==null&&(W.rate=Q(I.rate)),i==="admin"&&["pur","mrp","wp"].forEach(ye=>{Q(I[ye])!==null&&(W[ye]=Q(I[ye]))}),I.colour.trim()&&(W.colour=I.colour.trim());const ue=Object.fromEntries(Object.entries(I.custom).filter(([,ye])=>String(ye).trim()!==""));Object.keys(ue).length&&(W.custom=ue);try{await Ke(Y($,"newItems",O),{...D,...W,by:s,at:lt()}),i==="admin"&&(await $S({existing:o.map,existingPrices:await o.loadPrices()}),await o.reload())}catch(ye){return re(new Error("Could not add the item (it may already exist): "+ye.message))}const he=O;z(null),me(he,1,"scan"),Rc("ok"),U({code:he,entry:[D.name,D.brand,D.size,D.style,D.gid],dup:!1,at:Date.now()})}async function ar(){if(window.confirm(`Mark ${e.name} as done?`)){try{await Gt(Y($,"locations",e.id),{status:"done",claimedBy:""})}catch{}t()}}async function Qt(){if(window.confirm(`Delete ALL counts at ${e.name} in this session and start again?`))try{const{n:I,barcodes:D}=await vS(c,e.id);Ce(D),Se("location.clear",`${e.name}: ${I} scans removed`),C(0),U(null)}catch(I){re(I)}}const xn=T.useMemo(()=>x.trim().length>=2?o.search(x):[],[x,o]),$t=A?X:m,cr=N&&oe.loaded&&!((cn=oe.data)!=null&&cn.imageUrl);return f.jsxs("div",{className:"space-y-3",children:[f.jsxs(ze,{className:"flex flex-wrap items-center gap-2 !p-3",children:[f.jsxs("div",{className:"min-w-0",children:[f.jsx("div",{className:"text-xs text-slate-500",children:n.name}),f.jsx("div",{className:"font-semibold text-lg leading-tight",children:e.name})]}),f.jsxs("div",{className:"ml-auto flex flex-wrap gap-2 print:hidden",children:[f.jsx(MS,{}),f.jsx("button",{className:de,onClick:()=>R(!0),children:"Camera"}),f.jsx("button",{className:de,onClick:t,children:"Change location"}),f.jsx("button",{className:de,onClick:ar,children:"Mark done"})]})]}),P>0&&f.jsxs("div",{className:"rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm flex flex-wrap items-center gap-2",children:[f.jsxs("span",{children:[e.name," already has ",P," pieces counted in this session."]}),f.jsx("button",{className:de,onClick:()=>C(0),children:"Continue adding"}),i==="admin"&&f.jsx("button",{className:yl,onClick:Qt,children:"Clear and restart"})]}),f.jsxs(ze,{className:"!p-3",children:[f.jsx("input",{ref:Xe,autoFocus:!0,onKeyDown:ut,className:`${le} text-lg`,placeholder:"Scan barcode here…",inputMode:"none","aria-label":"Scan barcode"}),f.jsxs("div",{className:"mt-2 flex gap-4 text-sm text-slate-600",children:[f.jsxs("span",{children:[f.jsx("b",{className:"text-slate-900",children:K})," pieces here"]}),f.jsxs("span",{children:[f.jsx("b",{className:"text-slate-900",children:u.size})," barcodes"]})]}),S&&f.jsx("p",{className:"text-sm text-red-600 mt-1",children:S})]}),N&&f.jsxs(ze,{className:`!p-3 flex gap-3 ${N.dup?"border-amber-400 bg-amber-50":"border-green-300 bg-green-50"}`,children:[(Sn=oe.data)!=null&&Sn.thumbUrl||(Be=oe.data)!=null&&Be.imageUrl||($e=oe.data)!=null&&$e.tiny?f.jsx("img",{src:oe.data.thumbUrl||oe.data.imageUrl||oe.data.tiny,alt:"",className:"w-24 h-24 rounded-lg object-cover bg-white shrink-0"}):f.jsx("div",{className:"w-24 h-24 rounded-lg bg-white text-slate-400 text-xs flex items-center justify-center shrink-0",children:"no photo"}),f.jsxs("div",{className:"min-w-0 flex-1",children:[f.jsx("div",{className:"text-lg font-semibold leading-tight",children:N.entry[0]}),f.jsxs("div",{className:"text-sm text-slate-700",children:[N.entry[1],N.entry[3]?` · ${N.entry[3]}`:"",N.entry[2]?` · Size ${N.entry[2]}`:""," ",N.tagSize&&f.jsxs("span",{className:"text-amber-700",children:["(tag said ",N.tagSize,")"]})," ",f.jsx(to,{label:(Jt=oe.data)==null?void 0:Jt.colour})]}),f.jsxs("div",{className:"text-sm mt-1",children:["At ",e.name,": ",f.jsx("b",{className:"text-xl",children:u.get(N.code)||0})]}),f.jsxs("div",{className:"flex flex-wrap gap-1 mt-1 items-center",children:[N.dup&&f.jsx(Kt,{tone:"amber",children:"Possible double scan"}),cr&&f.jsxs(Kt,{tone:"amber",children:["Photo pending · Design ",N.entry[0]]}),N&&oe.loaded&&((Rn=oe.data)==null?void 0:Rn.imageUrl)&&f.jsxs(Kt,{tone:"green",children:["Photo added ✓ · Design ",N.entry[0]]}),f.jsx("button",{className:`${N.dup?We:de} !py-1`,onClick:yt,children:"Undo"}),f.jsx("button",{className:`${de} !py-1`,onClick:()=>M(N.code),children:"Change size"})]})]})]}),f.jsxs(ze,{className:"!p-3",children:[f.jsx("input",{className:le,placeholder:"Barcode damaged? Search item by name, brand or size…",value:x,onChange:I=>Te(I.target.value)}),xn.length>0&&f.jsx("ul",{className:"mt-2 divide-y divide-slate-100 max-h-72 overflow-auto",children:xn.map(([I,D])=>f.jsxs("li",{className:"py-1.5 flex items-center gap-2",children:[f.jsxs("div",{className:"min-w-0 flex-1 text-sm",children:[f.jsx("b",{children:D[0]})," · ",D[1]," ",D[3]," ",D[2]&&`· ${D[2]}`,f.jsx("div",{className:"text-xs text-slate-500",children:I})]}),f.jsx("button",{className:We,onClick:()=>{Je(I),Te("")},children:"+1"})]},I))})]}),f.jsxs("div",{className:"flex items-center gap-2 print:hidden",children:[[["live","Live scans"],["items","Counted items"]].map(([I,D])=>f.jsx("button",{onClick:()=>v(I),className:`px-3 py-1.5 rounded-full text-sm ${_===I?"bg-slate-900 text-white":"bg-white border border-slate-300"}`,children:D},I)),f.jsx("button",{className:`${yl} ml-auto`,onClick:yt,disabled:!X.length,children:"Undo last scan"})]}),_==="live"?f.jsxs(ze,{className:"!p-3",children:[f.jsxs("label",{className:"text-sm flex items-center gap-2 mb-2",children:[f.jsx("input",{type:"checkbox",checked:A,onChange:I=>b(I.target.checked)})," Only my scans"]}),f.jsxs("ul",{className:"divide-y divide-slate-100",children:[$t.map(I=>{var W;const D=o.lookup(I.barcode);return f.jsxs("li",{className:"py-1.5 flex items-center gap-2 text-sm",children:[f.jsx("span",{className:"text-xs text-slate-500 w-16 shrink-0",children:Kf(I.at)}),f.jsxs("span",{className:"min-w-0 flex-1 truncate",children:[D?`${D[0]} · ${D[1]}${D[2]?" · "+D[2]:""}`:I.barcode,I.tag&&((W=o.lookup(I.tag))!=null&&W[2])?` (tag ${o.lookup(I.tag)[2]})`:""]}),f.jsxs("span",{className:`font-semibold ${I.qty<0?"text-red-600":""}`,children:[I.qty>0?"+":"",I.qty]}),f.jsx("span",{className:"text-xs text-slate-500 hidden sm:inline",children:I.name}),I.pending&&f.jsx("span",{className:"text-xs text-amber-600",children:"syncing"}),(I.uid===r.uid||i==="admin")&&f.jsx("button",{className:"text-red-600 text-xs underline",onClick:()=>jt(I),children:"delete"}),i==="admin"&&!I.pending&&f.jsx("button",{className:"text-red-600 text-xs underline",onClick:()=>or(I),children:"delete all before"})]},I.id)}),!$t.length&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No scans yet."})]}),m.length>=Ve&&f.jsx("button",{className:"mt-2 text-sm underline text-slate-600",onClick:()=>Ct(I=>I+300),children:"Show more (older scans)"})]}):f.jsx(ze,{className:"!p-3",children:f.jsxs("ul",{className:"divide-y divide-slate-100",children:[[...Ze].map(([I,D])=>{const W=o.lookup(I);return f.jsxs("li",{className:"py-1.5 flex items-center gap-2 text-sm",children:[f.jsx("span",{className:"min-w-0 flex-1 truncate",children:W?`${W[0]} · ${W[1]}${W[2]?" · "+W[2]:""}`:I}),f.jsx("button",{className:de,onClick:()=>M(I),children:"Size"}),f.jsx("button",{className:de,onClick:()=>me(I,-1,"manual"),children:"−"}),f.jsx("button",{className:"min-w-10 font-semibold underline",onClick:()=>an(I,D),children:D}),f.jsx("button",{className:de,onClick:()=>me(I,1,"manual"),children:"+"})]},I)}),!u.size&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"Nothing counted here yet."})]})}),F&&f.jsx(JS,{entry:o.lookup(F),from:F,options:et,onMove:Ne,onClose:()=>M(null)}),O&&f.jsx(QS,{role:i,code:O,onAdd:bn,onClose:()=>z(null)}),E&&f.jsx(OS,{onCode:Je,onClose:()=>R(!1)})]})}function QS({role:n,code:e,onAdd:t,onClose:r}){const[s,i]=T.useState({name:"",brand:"",size:"",style:"",colour:"",rate:"",pur:"",mrp:"",wp:"",custom:{}}),[o,c]=T.useState(!1),[l,u]=T.useState([]);T.useEffect(()=>{rt(Y($,"settings","customFields")).then(_=>{var v;return u(((v=_.data())==null?void 0:v.fields)||[])}).catch(()=>{})},[]);const d=_=>v=>i({...s,[_]:v.target.value}),m=(_,v)=>i({...s,custom:{...s.custom,[_]:v}}),g=s.name.trim()&&s.brand.trim()&&s.size.trim();return f.jsx("div",{className:"fixed inset-0 z-40 bg-black/50 flex items-end sm:items-center justify-center p-3 overflow-auto",children:f.jsxs("div",{className:"bg-white rounded-2xl p-4 w-full max-w-md border-2 border-red-400 max-h-full overflow-auto",children:[f.jsx("h3",{className:"font-semibold text-red-700",children:"Unknown barcode"}),f.jsx("p",{className:"font-mono text-sm mb-3",children:e}),o?f.jsxs("form",{className:"space-y-2",onSubmit:_=>{_.preventDefault(),g&&t(s)},children:[f.jsx("input",{className:le,placeholder:"Item name *",value:s.name,onChange:d("name"),autoFocus:!0}),f.jsx("input",{className:le,placeholder:"Brand *",value:s.brand,onChange:d("brand")}),f.jsxs("div",{className:"flex gap-2",children:[f.jsx("input",{className:le,placeholder:"Size *",value:s.size,onChange:d("size")}),f.jsx("input",{className:le,placeholder:"Style",value:s.style,onChange:d("style")})]}),f.jsx("input",{className:le,list:"uk-colours",placeholder:"Colour",value:s.colour,onChange:d("colour")}),f.jsx("datalist",{id:"uk-colours",children:zu.map(_=>f.jsx("option",{value:_},_))}),f.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[f.jsx("input",{className:le,inputMode:"decimal",placeholder:"Rate",value:s.rate,onChange:d("rate")}),n==="admin"&&f.jsxs(f.Fragment,{children:[f.jsx("input",{className:le,inputMode:"decimal",placeholder:"Pur.P.",value:s.pur,onChange:d("pur")}),f.jsx("input",{className:le,inputMode:"decimal",placeholder:"MRP",value:s.mrp,onChange:d("mrp")}),f.jsx("input",{className:le,inputMode:"decimal",placeholder:"WP",value:s.wp,onChange:d("wp")})]})]}),l.map(_=>_.type==="dropdown"?f.jsxs("select",{className:le,value:s.custom[_.key]??"",onChange:v=>m(_.key,v.target.value),children:[f.jsx("option",{value:"",children:_.label}),_.options.map(v=>f.jsx("option",{children:v},v))]},_.key):f.jsx("input",{className:le,type:_.type==="number"?"number":"text",placeholder:_.label,value:s.custom[_.key]??"",onChange:v=>m(_.key,v.target.value)},_.key)),f.jsxs("div",{className:"flex gap-2",children:[f.jsx("button",{className:We,disabled:!g,children:"Add and count"}),f.jsx("button",{type:"button",className:de,onClick:r,children:"Cancel"})]}),f.jsxs("p",{className:"text-xs text-slate-500",children:[n==="admin"?"Goes straight into the catalog.":"An admin applies it to the catalog from the Import page. Add the photo in the Photos tab."," Name, brand and size are required."]})]}):f.jsxs("div",{className:"flex flex-col gap-2",children:[f.jsx("button",{className:We,onClick:()=>c(!0),children:"Add as new item and count it"}),f.jsx("button",{className:de,onClick:r,children:"Dismiss"})]})]})})}function JS({entry:n,from:e,options:t,onMove:r,onClose:s}){var l;const[i,o]=T.useState(""),c=t.find(u=>u[0]===e);return f.jsx("div",{className:"fixed inset-0 z-40 bg-black/50 flex items-end sm:items-center justify-center p-3",children:f.jsxs("div",{className:"bg-white rounded-2xl p-4 w-full max-w-md",children:[f.jsx("h3",{className:"font-semibold",children:"Which size is this piece?"}),f.jsxs("p",{className:"text-sm text-slate-600 mb-3",children:[n==null?void 0:n[0]," · ",n==null?void 0:n[1],". Tag scanned: ",f.jsx("b",{children:(c==null?void 0:c[1])||"–"}),". Pick the real size."]}),f.jsx("div",{className:"grid grid-cols-2 gap-2",children:t.map(([u,d,m])=>f.jsxs("button",{disabled:u===e,onClick:()=>o(u),className:`rounded-lg border px-3 py-2 text-left flex justify-between items-center ${u===e?"bg-slate-100 text-slate-400":i===u?"border-2 border-blue-600":"border-slate-300"}`,children:[f.jsx("span",{className:"font-medium",children:d}),f.jsx("span",{className:"text-xs text-slate-500",children:u===e?"scanned":`${m} counted`})]},u))}),f.jsxs("div",{className:"flex gap-2 mt-3",children:[f.jsx("button",{className:de,onClick:s,children:"Cancel"}),f.jsx("button",{className:We,disabled:!i,onClick:()=>r(i),children:i?`Move 1 piece to ${(l=t.find(u=>u[0]===i))==null?void 0:l[1]}`:"Pick a size"})]})]})})}const Wf=["XXS","XS","S","M","L","XL","XXL","2XL","3XL","4XL","5XL","FREE","FREE SIZE"],H_=(n,e)=>{const t=String(n).toUpperCase(),r=String(e).toUpperCase(),s=Wf.indexOf(t),i=Wf.indexOf(r);if(s>=0&&i>=0)return s-i;const o=parseFloat(t),c=parseFloat(r);return!isNaN(o)&&!isNaN(c)?o-c:s>=0?-1:i>=0?1:t.localeCompare(r)},CR={pieces:"Pieces",cost:"Value at cost",wp:"Value at WP",mrp:"Value at MRP",rate:"Value at Rate"},Q_={brand:{label:"Brand",key:n=>n.brand},design:{label:"Design",key:n=>n.gid,text:n=>`${n.brand} · ${n.name}${n.style!=="-"?" · "+n.style:""}`},size:{label:"Size",key:n=>n.size},location:{label:"Location",key:n=>n.locationId,text:n=>n.loc},style:{label:"Style",key:n=>n.style}};function YS(n,{lookup:e,prices:t,locName:r}){return n.map(s=>{const i=e(s.barcode),o=t.get(s.barcode),c=(o==null?void 0:o[0])??null,l=(o==null?void 0:o[1])??null,u=(o==null?void 0:o[2])??null,d=(o==null?void 0:o[3])??null;return{barcode:s.barcode,locationId:s.locationId,loc:r(s.locationId),qty:s.qty,known:!!i,name:(i==null?void 0:i[0])??"(unknown)",brand:(i==null?void 0:i[1])??"(unknown)",size:(i==null?void 0:i[2])||"-",style:(i==null?void 0:i[3])||"-",gid:(i==null?void 0:i[4])??"unknown:"+s.barcode,pur:c,mrp:l,rate:u,wp:d,priced:c!=null,cost:(c??0)*s.qty,vwp:(d??0)*s.qty,vmrp:(l??0)*s.qty,vrate:(u??0)*s.qty}})}function NR(n,e,t=Q_){const r=t[e],s=new Map;for(const i of n){const o=r.key(i);let c=s.get(o);c||(c={key:o,label:(r.text||r.key)(i),pieces:0,cost:0,wp:0,mrp:0,rate:0,unpriced:0,barcodes:new Set,sample:i},s.set(o,c)),c.pieces+=i.qty,c.cost+=i.cost,c.wp+=i.vwp,c.mrp+=i.vmrp,c.rate+=i.vrate,i.priced||(c.unpriced+=i.qty),c.barcodes.add(i.barcode)}return[...s.values()]}function kR(n,e){const t=[...n].sort((i,o)=>o[e]-i[e]),r=t.reduce((i,o)=>i+o[e],0)||1;let s=0;return t.map((i,o)=>{const c=s/r;return s+=i[e],{...i,rank:o+1,cumPct:s/r,cls:c<.8?"A":c<.95?"B":"C"}})}const XS=(n,e)=>n.qty;function DR(n,e,t,r,s=Q_){const i=s[e],o=s[t],c=new Map,l=new Map,u=new Map,d=new Map;for(const _ of n){const v=i.key(_),A=o.key(_),b=XS(_);l.set(v,(i.text||i.key)(_)),u.set(A,(o.text||o.key)(_)),c.set(v+"||"+A,(c.get(v+"||"+A)||0)+b),d.set(v,(d.get(v)||0)+b)}const m=[...l].map(([_,v])=>({key:_,label:v})).sort((_,v)=>d.get(v.key)-d.get(_.key));let g=[...u].map(([_,v])=>({key:_,label:v}));return g=t==="size"?g.sort((_,v)=>H_(_.label,v.label)):g.sort((_,v)=>_.label.localeCompare(v.label)),{rows:m,cols:g,cell:c}}function ZS(n){var s,i;const e={pieces:0,cost:0,wp:0,mrp:0,rate:0,unpriced:0,byBrand:{}},t=new Set,r=new Set;for(const o of n){e.pieces+=o.qty,e.cost+=o.cost,e.wp+=o.vwp,e.mrp+=o.vmrp,e.rate+=o.vrate,o.priced||(e.unpriced+=o.qty),t.add(o.barcode),r.add(o.gid);const c=(s=e.byBrand)[i=o.brand]||(s[i]={pieces:0,cost:0});c.pieces+=o.qty,c.cost+=o.cost}return e.barcodes=t.size,e.designs=r.size,e}function J_({gid:n,counts:e,onClose:t}){var Xe,Qe;const r=Vs(),s=Gu(n),[i,o]=T.useState(null),[c,l]=T.useState([]),[u,d]=T.useState({name:"",brand:"",style:""}),[m,g]=T.useState([]),[_,v]=T.useState({}),[A,b]=T.useState(""),[N,U]=T.useState({pur:"",mrp:"",rate:"",wp:""}),[F,M]=T.useState({}),[O,z]=T.useState(""),[S,w]=T.useState(null),E=T.useRef(!1);T.useEffect(()=>{Promise.all([r.loadPrices(),rt(Y($,"settings","customFields"))]).then(([ee,se])=>{var oe;o(ee),l(((oe=se.data())==null?void 0:oe.fields)||[])}).catch(w)},[]),T.useEffect(()=>{var Ct,Ze,K,X,re,Ce;if(E.current||!i||!s.loaded)return;E.current=!0;const ee=[...r.map].filter(([,me])=>me[4]===n).sort((me,Je)=>H_(me[1][2],Je[1][2])),se=(Ct=ee[0])==null?void 0:Ct[1];d({name:(se==null?void 0:se[0])??((Ze=s.data)==null?void 0:Ze.itemName)??"",brand:(se==null?void 0:se[1])??((K=s.data)==null?void 0:K.brand)??"",style:(se==null?void 0:se[3])??((X=s.data)==null?void 0:X.style)??""});const oe=ee.map(([me,Je])=>{const ut=i.get(me)||[];return{barcode:me,size:Je[2],pur:ut[0]??"",mrp:ut[1]??"",rate:ut[2]??"",wp:ut[3]??"",locked:Je[5]===1}});g(oe);const Ve={};["pur","mrp","rate","wp"].forEach(me=>{Ve[me]=oe.length&&oe.every(Je=>String(Je[me])===String(oe[0][me]))?oe[0][me]:""}),U(Ve),v(((re=s.data)==null?void 0:re.custom)||{}),b(((Ce=s.data)==null?void 0:Ce.colour)||"")},[i,s.loaded]);const R=(ee,se)=>g(m.map((oe,Ve)=>Ve===ee?{...oe,...se}:oe)),P=ee=>se=>d({...u,[ee]:se.target.value});async function C(ee){if(ee){z("photo"),w(null);try{await W_(n,ee)}catch(se){w(se)}z("")}}async function x(){z("save"),w(null);try{const ee=m.map(se=>{const oe={...se};for(const Ve of Object.keys(F))F[Ve]&&String(N[Ve]).trim()!==""&&(oe[Ve]=N[Ve]);return oe});await zS({gid:n,design:u,rows:ee,custom:_,colour:A.trim(),existing:r.map,existingPrices:i}),await r.reload(),t()}catch(ee){w(ee),z("")}}const Te=i&&s.loaded&&E.current;return f.jsx("div",{className:"fixed inset-0 z-40 bg-black/50 flex items-start justify-center p-2 sm:p-6 overflow-auto print:hidden",children:f.jsxs("div",{className:"bg-white rounded-2xl w-full max-w-4xl p-4 my-2",children:[f.jsxs("div",{className:"flex items-start justify-between gap-2 mb-3",children:[f.jsx("h2",{className:"text-lg font-semibold",children:"Item details"}),f.jsx("button",{className:de,onClick:t,disabled:O==="save",children:"Close"})]}),Te?f.jsxs(f.Fragment,{children:[f.jsxs("div",{className:"flex flex-col sm:flex-row gap-4",children:[f.jsxs("div",{className:"sm:w-56 shrink-0",children:[(Xe=s.data)!=null&&Xe.imageUrl||(Qe=s.data)!=null&&Qe.tiny?f.jsx("img",{src:s.data.imageUrl||s.data.tiny,alt:"",className:"w-full rounded-xl bg-slate-100 object-cover"}):f.jsx("div",{className:"w-full aspect-square rounded-xl bg-slate-100 text-slate-400 text-sm flex items-center justify-center",children:"no photo"}),f.jsxs("label",{className:`${de} mt-2 block text-center cursor-pointer`,children:[O==="photo"?"Uploading…":"Change photo",f.jsx("input",{type:"file",accept:"image/*",capture:"environment",className:"hidden",disabled:!!O,onChange:ee=>{C(ee.target.files[0]),ee.target.value=""}})]})]}),f.jsxs("div",{className:"flex-1 grid gap-2 sm:grid-cols-3 content-start",children:[f.jsxs("label",{className:"text-sm",children:["Item name",f.jsx("input",{className:le,value:u.name,onChange:P("name")})]}),f.jsxs("label",{className:"text-sm",children:["Brand",f.jsx("input",{className:le,value:u.brand,onChange:P("brand")})]}),f.jsxs("label",{className:"text-sm",children:["Style",f.jsx("input",{className:le,value:u.style,onChange:P("style")})]}),f.jsxs("label",{className:"text-sm",children:["Colour ",f.jsx(to,{label:A}),f.jsx("input",{className:le,list:"colour-names",placeholder:"found from the photo",value:A,onChange:ee=>b(ee.target.value)}),f.jsx("datalist",{id:"colour-names",children:zu.map(ee=>f.jsx("option",{value:ee},ee))})]}),c.map(ee=>f.jsxs("label",{className:"text-sm",children:[ee.label,ee.type==="dropdown"?f.jsxs("select",{className:le,value:_[ee.key]??"",onChange:se=>v({..._,[ee.key]:se.target.value}),children:[f.jsx("option",{value:"",children:"-"}),ee.options.map(se=>f.jsx("option",{children:se},se))]}):f.jsx("input",{className:le,type:ee.type==="number"?"number":"text",value:_[ee.key]??"",onChange:se=>v({..._,[ee.key]:se.target.value})})]},ee.key)),f.jsx("p",{className:"text-xs text-slate-500 sm:col-span-3",children:"Changing name, brand or style renames the design; the photo moves with it. Edited barcodes are locked against the Excel import."})]})]}),f.jsxs("div",{className:"mt-4 rounded-xl bg-slate-50 p-3",children:[f.jsxs("p",{className:"text-sm font-medium mb-1",children:["Prices for all ",m.length," size(s)"]}),f.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:[["pur","Pur.P."],["mrp","MRP"],["rate","Rate"],["wp","WP"]].map(([ee,se])=>f.jsxs("label",{className:"text-sm",children:[se,f.jsx("input",{className:le,inputMode:"decimal",value:N[ee],placeholder:m.length>1&&N[ee]===""?"sizes differ":"",onChange:oe=>{U({...N,[ee]:oe.target.value}),M({...F,[ee]:!0})}})]},ee))}),f.jsx("p",{className:"text-xs text-slate-500 mt-1",children:"A value typed here is applied to every size. Leave a box empty to keep each size as it is."})]}),f.jsxs("details",{className:"mt-3",children:[f.jsx("summary",{className:"text-sm cursor-pointer text-slate-700",children:"Prices per size"}),f.jsx("div",{className:"overflow-x-auto mt-2",children:f.jsxs("table",{className:"w-full text-sm",children:[f.jsx("thead",{children:f.jsxs("tr",{className:"text-left text-slate-500",children:[f.jsx("th",{className:"p-1",children:"Barcode"}),f.jsx("th",{className:"p-1",children:"Size"}),f.jsx("th",{className:"p-1",children:"Pur.P."}),f.jsx("th",{className:"p-1",children:"MRP"}),f.jsx("th",{className:"p-1",children:"Rate"}),f.jsx("th",{className:"p-1",children:"WP"}),e&&f.jsx("th",{className:"p-1",children:"Counted"})]})}),f.jsxs("tbody",{children:[m.map((ee,se)=>f.jsxs("tr",{className:"border-t border-slate-100",children:[f.jsxs("td",{className:"p-1 font-mono text-xs whitespace-nowrap",children:[ee.barcode," ",ee.locked&&f.jsx(Kt,{tone:"amber",children:"locked"})]}),f.jsx("td",{className:"p-1",children:f.jsx("input",{className:`${le} !w-20 !py-1`,value:ee.size,onChange:oe=>R(se,{size:oe.target.value})})}),["pur","mrp","rate","wp"].map(oe=>f.jsx("td",{className:"p-1",children:f.jsx("input",{className:`${le} !w-24 !py-1`,inputMode:"decimal",value:ee[oe],onChange:Ve=>R(se,{[oe]:Ve.target.value})})},oe)),e&&f.jsx("td",{className:"p-1 text-xs",children:e.get(ee.barcode)||"–"})]},ee.barcode)),!m.length&&f.jsx("tr",{children:f.jsx("td",{colSpan:7,className:"p-2 text-slate-500",children:"No catalog items for this design. If staff added it while scanning, apply it on the Import page first."})})]})]})})]})]}):f.jsx("p",{className:"text-sm text-slate-500",children:"Loading…"}),f.jsx(Tn,{e:S}),f.jsxs("div",{className:"flex gap-2 mt-4",children:[f.jsx("button",{className:We,onClick:x,disabled:!Te||!!O,children:O==="save"?"Saving…":"Save changes"}),f.jsx("button",{className:de,onClick:t,disabled:O==="save",children:"Cancel"})]})]})})}function eR({cat:n}){var c;const e=localStorage.getItem("sid")||"",[t,r]=T.useState(null);T.useEffect(()=>{if(e)return Dt(we($,"sessions",e,"stats"),l=>{let u=null;l.forEach(d=>{var _,v;const m=d.data(),g=(v=(_=m.lastAt)==null?void 0:_.toMillis)==null?void 0:v.call(_);m.lastBarcode&&g&&(!u||g>u.t)&&(u={t:g,barcode:m.lastBarcode})}),r(u)},()=>{})},[e]);const s=t&&n.map.get(t.barcode),i=Gu(s==null?void 0:s[4]);if(!s||!i.loaded)return null;const o=!!((c=i.data)!=null&&c.imageUrl);return f.jsxs("div",{className:`rounded-lg px-3 py-2 text-sm border ${o?"bg-green-50 border-green-300 text-green-800":"bg-amber-50 border-amber-300 text-amber-800"}`,children:["Last scanned: ",f.jsx("b",{children:s[0]}),s[1]?` · ${s[1]}`:""," — ",o?"photo already added ✓":"needs a photo ↓"]})}const tR=/fabric/i;function nR(){var $e,Jt,Rn;const n=Vs(),{role:e,user:t,name:r}=ir(),[s,i]=T.useState("flagged"),[o,c]=T.useState([]),[l,u]=T.useState(null),[d,m]=T.useState(""),[g,_]=T.useState([]),[v,A]=T.useState(new Map),[b,N]=T.useState(new Map),[U,F]=T.useState(""),[M,O]=T.useState({colour:"",custom:{},rate:""}),[z,S]=T.useState(!1),[w,E]=T.useState(""),P=(($e=F_().list.find(I=>I.id===localStorage.getItem("loc")))==null?void 0:$e.name)||"",[C,x]=T.useState(!1),Te=localStorage.getItem("sid")||"",Xe=localStorage.getItem("loc")||"",[Qe,ee]=T.useState(null);T.useEffect(()=>{if(!C||!Te||!Xe){ee(null);return}return Dt(ot(we($,"sessions",Te,"counts"),Rt("locationId","==",Xe)),I=>{const D=new Set;I.forEach(W=>{var ue;const Q=W.data();if(Q.qty>0){const he=n.map.get(Q.barcode)||((ue=n.news)==null?void 0:ue.get(Q.barcode));he!=null&&he[4]&&D.add(he[4])}}),ee(D)},()=>ee(null))},[C,Te,Xe,n.map,n.news]);const[se,oe]=T.useState({}),Ve=T.useRef(new Set),Ct=T.useRef({}),Ze=T.useRef({}),K=T.useRef({}),X=T.useMemo(()=>Ku(n.map),[n.map]);T.useEffect(()=>{rt(Y($,"settings","customFields")).then(I=>{var D;return _(((D=I.data())==null?void 0:D.fields)||[])}).catch(()=>{})},[]);const[re,Ce]=T.useState("Rates: loading…");T.useEffect(()=>{let I=!0;return(async()=>{const D=new Map(await n.loadRates(!0));if(e==="admin")for(const[W,Q]of await n.loadPrices())typeof Q[2]=="number"&&D.set(W,Q[2]);I&&(A(D),Ce(`Rates loaded: ${D.size}${D.size?"":" (none published yet)"}`))})().catch(D=>{I&&Ce(`Rates could not be read: ${D.code||""} ${D.message||D}`)}),()=>{I=!1}},[n.map,e]),T.useEffect(()=>Dt(we($,"rateEdits"),I=>{const D=new Map;I.forEach(W=>D.set(W.id,W.data())),N(D)},()=>{}),[]),T.useEffect(()=>{const I=we($,"groups"),D=s==="flagged"?ot(I,Rt("needsPhoto","==",!0),pa(300)):ot(I,Rt("imageUrl","==",""),pa(1e3));return Dt(D,W=>c(W.docs.map(Q=>({id:Q.id,...Q.data()})).sort((Q,ue)=>{var he,ye,qe,ce;return(((ye=(he=ue.lastScanned)==null?void 0:he.toMillis)==null?void 0:ye.call(he))??9e15)-(((ce=(qe=Q.lastScanned)==null?void 0:qe.toMillis)==null?void 0:ce.call(qe))??9e15)})),u)},[s]);const[me,Je]=T.useState(null);T.useEffect(()=>{if(!Te){Je(null);return}return Dt(we($,"sessions",Te,"counts"),I=>{const D=new Set;I.forEach(W=>{var ue;const Q=W.data();if(Q.qty>0){const he=n.map.get(Q.barcode)||((ue=n.news)==null?void 0:ue.get(Q.barcode));he!=null&&he[4]&&D.add(he[4])}}),Je(D)},()=>Je(null))},[Te,n.map,n.news]);const[ut,yt]=T.useState([]),jt=o.map(I=>I.id).join("|"),or=me?[...me].sort().join("|"):"";T.useEffect(()=>{if(s!=="flagged"||!me){yt([]);return}const I=new Set(o.map(Q=>Q.id)),D=[...me].filter(Q=>!I.has(Q));let W=!0;return(async()=>{const Q=[];for(let ue=0;ue<D.length;ue+=30)(await Mt(ot(we($,"groups"),Rt(Ex(),"in",D.slice(ue,ue+30))))).forEach(ye=>{ye.data().imageUrl||Q.push({id:ye.id,...ye.data()})});W&&yt(Q)})().catch(()=>{}),()=>{W=!1}},[s,jt,or]);const et=T.useMemo(()=>{let I=s==="flagged"?[...o,...ut.filter(D=>!o.some(W=>W.id===D.id))]:o;return s==="flagged"&&(I=I.filter(D=>!D.imageUrl||Ve.current.has(D.id))),s==="flagged"&&C&&Qe&&(I=I.filter(D=>Qe.has(D.id))),s==="all"&&(I=I.filter(D=>D.lastScanned)),I},[o,ut,s,C,Qe,se]),Ne=et.find(I=>I.id===U)||et[0],an=Ne==null?void 0:Ne.id;T.useEffect(()=>{K.current={},S(!1),O({colour:(Ne==null?void 0:Ne.colour)||"",custom:{...(Ne==null?void 0:Ne.custom)||{}},rate:""})},[an]);const bn=Ne?((Jt=b.get(Ne.id))==null?void 0:Jt.rate)??((Rn=zf(X.get(Ne.id),v))==null?void 0:Rn[0]):void 0;T.useEffect(()=>{bn!==void 0&&!K.current.rate&&O(I=>({...I,rate:String(bn)}))},[an,bn]),T.useEffect(()=>{Ne&&!K.current.colour&&O(I=>({...I,colour:Ne.colour||""}))},[Ne==null?void 0:Ne.colour]);const ar=I=>`${I.brand} · ${I.itemName}${I.style?" · "+I.style:""}`,Qt=g.find(I=>tR.test(I.label)),xn=(I,D=M)=>[!I.imageUrl&&"photo",!D.colour.trim()&&"colour",Qt&&!String(D.custom[Qt.key]??"").trim()&&Qt.label].filter(Boolean),$t=(I,D)=>oe(W=>{const Q={...W};return D?Q[I]=D:delete Q[I],Q});async function cr(I,D){if(D){Ct.current[I.id]=D,Ze.current[I.id]=ar(I),Ve.current.add(I.id),m("photo"),u(null),$t(I.id,"up");try{const{done:W}=await K_(I.id,D,{colourSrc:I.colourSrc});m(""),W.then(()=>{$t(I.id),delete Ct.current[I.id]}).catch(()=>$t(I.id,"fail"))}catch(W){u(W),m(""),$t(I.id,"fail")}}}async function $r(I,D){if(e==="admin"){const W=await n.loadPrices();await GS({edits:[{gid:I.id,rate:D}],existing:n.map,existingPrices:W}),await n.reload()}else await Ke(Y($,"rateEdits",I.id),{rate:D,uid:t.uid,by:r||"",label:ar(I),at:lt()}),Se("rate.propose",`${I.id}=${D}`)}async function An(){var Q;const I=Ne;if(S(!0),u(null),xn(I).length)return;const D=K.current.rate?M.rate.trim().replace(/,/g,""):"",W=Number(D);if(D!==""&&(!Number.isFinite(W)||W<0)){u(new Error("Enter a valid Rate, or leave it empty."));return}m("save");try{const ue={custom:M.custom,checked:!0,needsPhoto:!1},he=M.colour.trim();he!==(I.colour||"")&&(ue.colour=he,ue.colourSrc="manual");const ye=et.findIndex(ce=>ce.id===I.id),qe=((Q=et[ye+1]||et[ye-1])==null?void 0:Q.id)||"";if(await Ke(Y($,"groups",I.id),ue,{merge:!0}),F(qe),Se("design.check",I.id),m(""),D!==""){m("rate");try{await $r(I,W)}catch(ce){u(new Error(`Rate for "${ar(I)}" was not saved: ${ce.message||ce}`))}}}catch(ue){u(ue)}m("")}const cn=Object.keys(se).filter(I=>se[I]==="fail"&&Ct.current[I]),Sn=(I,D)=>O(W=>({...W,custom:{...W.custom,[I]:D}})),Be=I=>{var D;return[["photo",I.imageUrl||I.tiny],["colour",I.colour],...Qt?[[Qt.label,(D=I.custom)==null?void 0:D[Qt.key]]]:[]]};return f.jsxs("div",{className:"space-y-3",children:[f.jsxs("div",{className:"flex gap-2 items-center flex-wrap",children:[[["flagged","To check"],["all","No photo yet"]].map(([I,D])=>f.jsx("button",{onClick:()=>{i(I),F("")},className:`px-3 py-1.5 rounded-full text-sm ${s===I?"bg-slate-900 text-white":"bg-white border border-slate-300"}`,children:D},I)),f.jsxs("span",{className:"text-sm text-slate-500",children:[et.length," design",et.length===1?"":"s",s==="flagged"&&C&&Qe?` at ${P}`:""]}),s==="flagged"&&P&&Te&&f.jsx("button",{onClick:()=>x(I=>!I),className:"text-sm underline text-slate-600",children:C?"Show all locations":`Only ${P}`})]}),f.jsx("p",{className:"text-sm text-slate-600",children:"New designs appear here when scanned. Check the details, add the photo, then press Save and next. One photo is shared by every size."}),f.jsx("p",{className:`text-xs ${re.includes("not be read")||re.includes("none")?"text-red-600":"text-slate-400"}`,children:re}),f.jsx(eR,{cat:n}),f.jsx(Tn,{e:l}),d==="rate"&&f.jsx("p",{className:"text-sm text-amber-700",children:"Saving the Rate… you can keep working."}),cn.length>0&&f.jsxs(ze,{className:"!p-3 border-red-300 bg-red-50",children:[f.jsx("p",{className:"text-sm font-medium text-red-700",children:"Photo upload failed:"}),cn.map(I=>f.jsxs("div",{className:"flex items-center gap-2 mt-1 text-sm",children:[f.jsx("span",{className:"flex-1",children:Ze.current[I]||I}),f.jsx("button",{className:We,onClick:()=>cr({id:I,brand:"",itemName:Ze.current[I]||I,style:""},Ct.current[I]),children:"Retry upload"})]},I))]}),f.jsxs("ul",{className:"space-y-2",children:[et.map(I=>{const D=[...new Set(n.sizesOf(I.id))],W=I.id===an,Q=LS(zf(X.get(I.id),v)),ue=b.get(I.id);if(!W)return f.jsxs(ze,{className:"!p-3 flex items-center gap-3",children:[I.tiny?f.jsx("img",{src:I.tiny,alt:"",className:"w-12 h-12 rounded-lg object-cover shrink-0"}):f.jsx("div",{className:"w-12 h-12 rounded-lg bg-slate-100 shrink-0"}),f.jsxs("div",{className:"min-w-0 flex-1",children:[f.jsx("div",{className:"font-medium leading-tight",children:I.itemName}),f.jsxs("div",{className:"text-xs text-slate-600",children:[I.brand,I.style?` · ${I.style}`:"",D.length?` · ${D.join(", ")}`:""]}),f.jsx("div",{className:"flex gap-1 mt-0.5 flex-wrap",children:Be(I).map(([ce,Ft])=>f.jsxs(Kt,{tone:Ft?"green":"amber",children:[Ft?"✓":"–"," ",ce]},ce))})]}),f.jsx("button",{className:de,onClick:()=>F(I.id),children:"Open"})]},I.id);const he=z?xn(I):[],ye=ce=>he.includes(ce)?"ring-2 ring-red-400":"",qe=I.imageUrl||I.thumbUrl||I.tiny;return f.jsxs(ze,{className:"!p-3 border-slate-900",children:[f.jsxs("div",{className:"flex gap-3",children:[f.jsxs("div",{className:"w-32 shrink-0",children:[qe?f.jsx("img",{src:qe,alt:"",className:"w-32 h-32 rounded-xl object-cover bg-slate-100"}):f.jsx("div",{className:`w-32 h-32 rounded-xl bg-slate-100 text-slate-400 text-sm flex items-center justify-center ${ye("photo")}`,children:"no photo"}),f.jsxs("label",{className:`${qe?de:We} mt-2 block text-center cursor-pointer`,children:[d==="photo"?"Preparing…":qe?"Retake":"Take photo",f.jsx("input",{type:"file",accept:"image/*",capture:"environment",className:"hidden",disabled:!!d,onChange:ce=>{cr(I,ce.target.files[0]),ce.target.value=""}})]}),!I.imageUrl&&I.tiny&&(se[I.id]==="up"?f.jsx("div",{className:"text-xs text-amber-700 mt-1 text-center",children:"Saving photo…"}):f.jsx("div",{className:"text-xs text-red-600 mt-1 text-center",children:"Photo not saved. Tap Retake."}))]}),f.jsxs("div",{className:"min-w-0 flex-1",children:[f.jsx("div",{className:"font-semibold text-lg leading-tight",children:I.itemName}),f.jsxs("div",{className:"text-sm text-slate-600",children:[I.brand,I.style?` · ${I.style}`:""]}),f.jsxs("div",{className:"text-xs text-slate-500",children:[D.length?`Sizes: ${D.join(", ")}`:"",I.lastLoc?` · at ${I.lastLoc}`:""]}),e==="admin"&&f.jsx("button",{className:"text-xs text-blue-700 underline",onClick:()=>E(I.id),children:"Edit name, brand, style or prices…"})]})]}),f.jsxs("div",{className:"grid gap-2 sm:grid-cols-2 mt-3",children:[f.jsxs("label",{className:"text-sm",children:["Rate (all sizes) ",f.jsxs("span",{className:"text-slate-500",children:["was ",Q]}),Q.includes("–")&&f.jsx("span",{className:"text-xs text-amber-700",children:" (sizes differ: saving sets all sizes to the box value)"}),ue&&f.jsxs(f.Fragment,{children:[" ",f.jsxs(Kt,{tone:"amber",children:["pending ",zo(ue.rate),ue.by?` by ${ue.by}`:""]})]}),f.jsx("input",{className:le,inputMode:"decimal",placeholder:"Rate",value:M.rate,onChange:ce=>{K.current.rate=!0,O({...M,rate:ce.target.value})}})]}),f.jsxs("label",{className:"text-sm",children:["Colour ",f.jsx(to,{label:M.colour}),f.jsx("input",{className:`${le} ${ye("colour")}`,list:"colour-names",placeholder:"from the photo, or type",value:M.colour,onChange:ce=>{K.current.colour=!0,O({...M,colour:ce.target.value})}}),f.jsx("datalist",{id:"colour-names",children:zu.map(ce=>f.jsx("option",{value:ce},ce))})]}),g.map(ce=>f.jsxs("label",{className:"text-sm",children:[ce.label,ce.type==="dropdown"?f.jsxs("select",{className:`${le} ${ye(ce.label)}`,value:M.custom[ce.key]??"",onChange:Ft=>Sn(ce.key,Ft.target.value),children:[f.jsx("option",{value:"",children:"-"}),ce.options.map(Ft=>f.jsx("option",{children:Ft},Ft))]}):f.jsx("input",{className:`${le} ${ye(ce.label)}`,type:ce.type==="number"?"number":"text",value:M.custom[ce.key]??"",onChange:Ft=>Sn(ce.key,Ft.target.value)})]},ce.key))]}),he.length>0&&f.jsxs("p",{className:"text-sm text-red-600 mt-2",children:["Still needed: ",he.map(ce=>ce==="photo"?"photo (saved)":ce).join(", "),"."]}),f.jsxs("div",{className:"flex gap-2 mt-3",children:[f.jsx("button",{className:We,disabled:d==="save"||d==="photo"||se[I.id]==="up",onClick:An,children:d==="save"?"Saving…":se[I.id]==="up"?"Saving photo…":"Save and next"}),et.length>1&&f.jsx("button",{className:de,onClick:()=>F((et[et.findIndex(ce=>ce.id===I.id)+1]||et[0]).id),children:"Skip"})]})]},I.id)}),!et.length&&f.jsx("p",{className:"text-sm text-slate-500",children:"Nothing waiting. 🎉 New designs will appear here when they are scanned."})]}),w&&f.jsx(J_,{gid:w,onClose:()=>E("")})]})}const rR={notStarted:"slate",inProgress:"amber",done:"green"};function sR(){const[n,e]=T.useState([]),[t,r]=T.useState(""),[s,i]=T.useState(null),[o,c]=T.useState(null);T.useEffect(()=>Dt(ot(we($,"locations"),Xi("sortOrder")),v=>e(v.docs.map(A=>({id:A.id,...A.data()}))),c),[]);const l=v=>async(...A)=>{try{c(null),await v(...A)}catch(b){c(b)}},u=l(async()=>{t.trim()&&(await $a(we($,"locations"),{name:t.trim(),active:!0,sortOrder:Date.now(),status:"notStarted",claimedBy:""}),Se("location.add",t.trim()),r(""))}),d=l(async()=>{s.name.trim()&&(await Gt(Y($,"locations",s.id),{name:s.name.trim()}),Se("location.rename",s.name.trim()),i(null))}),m=l(v=>Gt(Y($,"locations",v.id),{active:!v.active})),g=l(async v=>{window.confirm(`Reset status of "${v.name}" to not started?`)&&(await Gt(Y($,"locations",v.id),{status:"notStarted",claimedBy:""}),Se("location.reset",v.name))}),_=l(async(v,A)=>{const b=n[v],N=n[A];if(!N)return;const U=Br($);U.update(Y($,"locations",b.id),{sortOrder:N.sortOrder}),U.update(Y($,"locations",N.id),{sortOrder:b.sortOrder}),await U.commit()});return f.jsxs(ze,{children:[f.jsx("h2",{className:"text-lg font-semibold mb-3",children:"Locations"}),f.jsxs("form",{className:"flex gap-2 mb-4",onSubmit:v=>{v.preventDefault(),u()},children:[f.jsx("input",{className:le,placeholder:"New location (e.g. Rack A, Godown)",value:t,onChange:v=>r(v.target.value)}),f.jsx("button",{className:We,children:"Add"})]}),f.jsxs("ul",{className:"divide-y divide-slate-100",children:[n.map((v,A)=>f.jsx("li",{className:"py-2 flex items-center gap-2 flex-wrap",children:(s==null?void 0:s.id)===v.id?f.jsxs(f.Fragment,{children:[f.jsx("input",{className:`${le} max-w-xs`,value:s.name,onChange:b=>i({...s,name:b.target.value})}),f.jsx("button",{className:We,onClick:d,children:"Save"}),f.jsx("button",{className:de,onClick:()=>i(null),children:"Cancel"})]}):f.jsxs(f.Fragment,{children:[f.jsx("span",{className:`font-medium ${v.active?"":"text-slate-400 line-through"}`,children:v.name}),f.jsxs(Kt,{tone:rR[v.status],children:[v.status,v.claimedBy?` · ${v.claimedBy}`:""]}),f.jsxs("span",{className:"ml-auto flex gap-1",children:[f.jsx("button",{className:de,onClick:()=>_(A,A-1),disabled:A===0,children:"↑"}),f.jsx("button",{className:de,onClick:()=>_(A,A+1),disabled:A===n.length-1,children:"↓"}),f.jsx("button",{className:de,onClick:()=>i({id:v.id,name:v.name}),children:"Rename"}),f.jsx("button",{className:de,onClick:()=>g(v),children:"Reset"}),f.jsx("button",{className:de,onClick:()=>m(v),children:v.active?"Disable":"Enable"})]})]})},v.id)),!n.length&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No locations yet."})]}),f.jsx(Tn,{e:o})]})}async function iR(n){const e="counts:"+n,t=await k_(e)||{last:0,docs:{}},r=we($,"sessions",n,"counts"),s=await Mt(t.last?ot(r,Rt("u",">=",De.fromMillis(t.last))):r);let i=t.last;return s.forEach(o=>{var u,d;const c=o.data();t.docs[o.id]=[c.barcode,c.locationId,c.qty||0];const l=((d=(u=c.u)==null?void 0:u.toMillis)==null?void 0:d.call(u))||0;l>i&&(i=l)}),t.last=i,await D_(e,t),Object.values(t.docs).map(([o,c,l])=>({barcode:o,locationId:c,qty:l})).filter(o=>o.qty>0)}const oR=n=>n!=null&&n.toDate?n.toDate().toLocaleString("en-IN"):"";function aR(){const[n,e]=T.useState([]),[t,r]=T.useState(""),[s,i]=T.useState(null),o=Vs();T.useEffect(()=>Dt(ot(we($,"sessions"),Xi("createdAt","desc")),m=>e(m.docs.map(g=>({id:g.id,...g.data()}))),i),[]);const c=m=>async(...g)=>{try{i(null),await m(...g)}catch(_){i(_)}},l=c(async()=>{t.trim()&&(await $a(we($,"sessions"),{name:t.trim(),status:"open",createdAt:lt(),closedAt:null,totals:null}),Se("session.create",t.trim()),r(""))}),u=c(async m=>{if(!window.confirm(`Close "${m.name}"? Nobody can scan into it afterwards.`))return;await Gt(Y($,"sessions",m.id),{status:"closed",closedAt:lt()}),Se("session.close",m.name);const[g,_]=await Promise.all([iR(m.id),o.loadPrices()]),v=ZS(YS(g,{lookup:o.lookup,prices:_,locName:()=>""}));await Gt(Y($,"sessions",m.id),{totals:v})}),d=c(async m=>{window.confirm(`Reopen "${m.name}"?`)&&(await Gt(Y($,"sessions",m.id),{status:"open",closedAt:null}),Se("session.reopen",m.name))});return f.jsxs(ze,{children:[f.jsx("h2",{className:"text-lg font-semibold mb-3",children:"Stock-take sessions"}),f.jsx("p",{className:"text-sm text-slate-600 mb-3",children:"One session can cover many locations. Staff can only scan into open sessions."}),f.jsxs("form",{className:"flex gap-2 mb-4",onSubmit:m=>{m.preventDefault(),l()},children:[f.jsx("input",{className:le,placeholder:"New session (e.g. Dec 2026 full count)",value:t,onChange:m=>r(m.target.value)}),f.jsx("button",{className:We,children:"Create"})]}),f.jsxs("ul",{className:"divide-y divide-slate-100",children:[n.map(m=>f.jsxs("li",{className:"py-2 flex items-center gap-2 flex-wrap",children:[f.jsx("span",{className:"font-medium",children:m.name}),f.jsx(Kt,{tone:m.status==="open"?"green":"slate",children:m.status}),f.jsx("span",{className:"text-xs text-slate-500",children:oR(m.createdAt)}),m.totals&&f.jsxs("span",{className:"text-xs text-slate-600",children:[m.totals.pieces," pcs · ₹",Math.round(m.totals.cost).toLocaleString("en-IN")]}),f.jsx("span",{className:"ml-auto",children:m.status==="open"?f.jsx("button",{className:de,onClick:()=>u(m),children:"Close"}):f.jsx("button",{className:de,onClick:()=>d(m),children:"Reopen"})})]},m.id)),!n.length&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No sessions yet."})]}),f.jsx(Tn,{e:s})]})}const Hf=Y($,"settings","customFields"),Qf=8;function cR(){const[n,e]=T.useState([]),[t,r]=T.useState(null),[s,i]=T.useState(!1);T.useEffect(()=>{rt(Hf).then(d=>{var m;return e(((m=d.data())==null?void 0:m.fields)||[])}).catch(r)},[]);const o=(d,m)=>{i(!1),e(n.map((g,_)=>_===d?{...g,...m}:g))},c=()=>{i(!1),e([...n,{label:"",type:"text",scope:"group",options:""}])},l=d=>{i(!1),e(n.filter((m,g)=>g!==d))},u=async()=>{try{r(null);const d=n.filter(g=>g.label.trim()).map(g=>({key:vl(g.label).replace(/-/g,"_"),label:g.label.trim(),type:g.type,scope:"group",options:g.type==="dropdown"?String(g.options).split(",").map(_=>_.trim()).filter(Boolean):[]})),m=d.map(g=>g.key);if(new Set(m).size!==m.length)throw new Error("Two fields have the same name.");await Ke(Hf,{fields:d}),Se("fields.save",d.map(g=>g.label).join(", ")),e(d.map(g=>({...g,options:g.options.join(", ")}))),i(!0)}catch(d){r(d)}};return f.jsxs(ze,{children:[f.jsx("h2",{className:"text-lg font-semibold",children:"Custom fields"}),f.jsxs("p",{className:"text-sm text-slate-600 mb-3",children:["Up to ",Qf,". Values are shared by all sizes of a design and are filled in under Setup > Designs."]}),f.jsxs("div",{className:"space-y-2",children:[n.map((d,m)=>f.jsxs("div",{className:"flex gap-2 flex-wrap items-center",children:[f.jsx("input",{className:`${le} max-w-[11rem]`,placeholder:"Label",value:d.label,onChange:g=>o(m,{label:g.target.value})}),f.jsxs("select",{className:`${le} max-w-[8rem]`,value:d.type,onChange:g=>o(m,{type:g.target.value}),children:[f.jsx("option",{value:"text",children:"Text"}),f.jsx("option",{value:"number",children:"Number"}),f.jsx("option",{value:"dropdown",children:"Dropdown"})]}),d.type==="dropdown"&&f.jsx("input",{className:`${le} max-w-xs`,placeholder:"Options, comma separated",value:d.options,onChange:g=>o(m,{options:g.target.value})}),f.jsx("button",{className:yl,onClick:()=>l(m),children:"Remove"})]},m)),!n.length&&f.jsx("p",{className:"text-sm text-slate-500",children:"No custom fields yet."})]}),f.jsxs("div",{className:"flex gap-2 mt-4 items-center",children:[f.jsx("button",{className:de,onClick:c,disabled:n.length>=Qf,children:"Add field"}),f.jsx("button",{className:We,onClick:u,children:"Save"}),s&&f.jsx("span",{className:"text-sm text-green-700",children:"Saved"})]}),f.jsx(Tn,{e:t})]})}const Go=Y($,"meta","staffList"),Ro=async()=>{var n;return((n=(await rt(Go)).data())==null?void 0:n.list)||[]};async function Jf(n,e,t){const r=Hw().find(o=>o.name==="sec")||xl(A_,"sec"),s=ap(r),i=await ZI(s,R_(n,e),t);return await si(s),i.user.uid}const Yf=n=>/^\d{6}$/.test(n||"");function lR(){const[n,e]=T.useState([]),[t,r]=T.useState(""),[s,i]=T.useState(""),[o,c]=T.useState(!1),[l,u]=T.useState(null),d=()=>Ro().then(e).catch(u);T.useEffect(()=>{d()},[]);const m=async A=>{c(!0),u(null);try{await A(),await d()}catch(b){u(b.code==="auth/email-already-in-use"?new Error("That staff login already exists."):b)}c(!1)},g=()=>m(async()=>{if(!t.trim()||!Yf(s))throw new Error("Enter a name and a 6-digit PIN.");const A=await Ro();let b=vl(t)||"staff",N=1;for(;A.some(F=>F.id===b);)b=`${vl(t)}-${++N}`;const U=await Jf(b,1,s);await Ke(Y($,"staff",U),{name:t.trim(),id:b,ver:1,active:!0,createdAt:lt()}),await Ke(Go,{list:[...A,{id:b,name:t.trim(),ver:1,uid:U,active:!0}]}),Se("staff.add",t.trim()),r(""),i("")}),_=A=>m(async()=>{const b=await Ro();await Gt(Y($,"staff",A.uid),{active:!A.active}),await Ke(Go,{list:b.map(N=>N.uid===A.uid?{...N,active:!N.active}:N)}),Se(A.active?"staff.disable":"staff.enable",A.name)}),v=A=>m(async()=>{const b=window.prompt(`New 6-digit PIN for ${A.name}`);if(b===null)return;if(!Yf(b))throw new Error("PIN must be exactly 6 digits.");const N=await Ro(),U=A.ver+1,F=await Jf(A.id,U,b);await Gt(Y($,"staff",A.uid),{active:!1}),await Ke(Y($,"staff",F),{name:A.name,id:A.id,ver:U,active:!0,createdAt:lt()}),await Ke(Go,{list:N.map(M=>M.id===A.id?{...M,ver:U,uid:F,active:!0}:M)}),Se("staff.resetPin",A.name)});return f.jsxs(ze,{children:[f.jsx("h2",{className:"text-lg font-semibold mb-3",children:"Staff"}),f.jsxs("form",{className:"flex gap-2 mb-4 flex-wrap",onSubmit:A=>{A.preventDefault(),g()},children:[f.jsx("input",{className:`${le} max-w-xs`,placeholder:"Name",value:t,onChange:A=>r(A.target.value)}),f.jsx("input",{className:`${le} max-w-[10rem]`,inputMode:"numeric",maxLength:6,placeholder:"6-digit PIN",value:s,onChange:A=>i(A.target.value.replace(/\D/g,""))}),f.jsx("button",{className:We,disabled:o,children:"Add staff"})]}),f.jsxs("ul",{className:"divide-y divide-slate-100",children:[n.map(A=>f.jsxs("li",{className:"py-2 flex items-center gap-2 flex-wrap",children:[f.jsx("span",{className:`font-medium ${A.active?"":"text-slate-400 line-through"}`,children:A.name}),f.jsx(Kt,{tone:A.active?"green":"slate",children:A.active?"active":"disabled"}),f.jsxs("span",{className:"ml-auto flex gap-1",children:[f.jsx("button",{className:de,disabled:o,onClick:()=>v(A),children:"Reset PIN"}),f.jsx("button",{className:de,disabled:o,onClick:()=>_(A),children:A.active?"Disable":"Enable"})]})]},A.id)),!n.length&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No staff yet."})]}),f.jsx(Tn,{e:l})]})}function uR(){const[n,e]=T.useState([]),[t,r]=T.useState(null);return T.useEffect(()=>Dt(ot(we($,"auditLog"),Xi("at","desc"),pa(100)),s=>e(s.docs.map(i=>({id:i.id,...i.data()}))),r),[]),f.jsxs(ze,{children:[f.jsxs("h2",{className:"text-lg font-semibold mb-3",children:["Audit log ",f.jsx("span",{className:"text-sm font-normal text-slate-500",children:"(last 100)"})]}),f.jsxs("div",{className:"overflow-x-auto",children:[f.jsxs("table",{className:"w-full text-sm",children:[f.jsx("thead",{children:f.jsxs("tr",{className:"text-left text-slate-500",children:[f.jsx("th",{className:"py-1 pr-3",children:"When"}),f.jsx("th",{className:"pr-3",children:"Who"}),f.jsx("th",{className:"pr-3",children:"Action"}),f.jsx("th",{children:"Details"})]})}),f.jsx("tbody",{children:n.map(s=>{var i;return f.jsxs("tr",{className:"border-t border-slate-100",children:[f.jsx("td",{className:"py-1 pr-3 whitespace-nowrap",children:(i=s.at)!=null&&i.toDate?s.at.toDate().toLocaleString("en-IN"):""}),f.jsx("td",{className:"pr-3",children:s.name}),f.jsx("td",{className:"pr-3 font-mono text-xs",children:s.action}),f.jsx("td",{children:s.details})]},s.id)})})]}),!n.length&&f.jsx("p",{className:"text-sm text-slate-500 py-2",children:"Nothing logged yet."})]}),f.jsx(Tn,{e:t})]})}function hR({gid:n,size:e=48}){const t=G_(n),r={width:e,height:e},s=(t==null?void 0:t.thumbUrl)||(t==null?void 0:t.imageUrl)||(t==null?void 0:t.tiny);return s?f.jsx("img",{src:s,alt:"",style:r,className:"rounded-lg object-cover bg-slate-100 shrink-0",loading:"lazy"}):f.jsx("div",{style:r,className:"rounded-lg bg-slate-100 text-slate-400 text-[10px] flex items-center justify-center shrink-0 text-center leading-tight",children:"no photo"})}const Pc=n=>`${n.brand} · ${n.name}${n.style?" · "+n.style:""}`;function dR(){const n=Vs(),[e,t]=T.useState(""),[r,s]=T.useState([]),[i,o]=T.useState(null),[c,l]=T.useState({}),[u,d]=T.useState(null),[m,g]=T.useState(""),[_,v]=T.useState(""),[A,b]=T.useState(null),[N,U]=T.useState(0),[F,M]=T.useState(""),[O,z]=T.useState(null),[S,w]=T.useState("");T.useEffect(()=>{rt(Y($,"settings","customFields")).then(K=>{var X;return s(((X=K.data())==null?void 0:X.fields)||[])}).catch(()=>{})},[]);const[E,R]=T.useState(new Map);T.useEffect(()=>{n.loadPrices().then(R).catch(()=>{})},[n.status]);const P=T.useMemo(()=>Ku(n.map),[n.map]),C=K=>{const X=P_(K);return re=>C_(X,`${re.brand} ${re.name} ${re.style} ${(O==null?void 0:O.get(re.gid))||""}`.toLowerCase(),(P.get(re.gid)||[]).flatMap(Ce=>(E.get(Ce)||[]).filter(me=>typeof me=="number")))},x=T.useMemo(()=>n.designs.filter(C(e)).filter(K=>!S||(O==null?void 0:O.get(K.gid))===S).slice(0,40),[n.designs,e,S,O,E,P]),Te=T.useMemo(()=>{const K=new Map;return O==null||O.forEach(X=>K.set(X,(K.get(X)||0)+1)),[...K].sort((X,re)=>re[1]-X[1])},[O]),Xe=T.useMemo(()=>m.trim()?n.designs.filter(C(m)).slice(0,8):[],[n.designs,m,E,P,O]),Qe=K=>async(...X)=>{b(null);try{await K(...X)}catch(re){b(re),v("")}},ee=Qe(async()=>{const K=await Mt(ot(we($,"groups"),Rt("colour","!=","")));z(new Map(K.docs.map(X=>[X.id,X.data().colour])))}),se=Qe(async()=>{if(!window.confirm("Re-detect the colour of every design whose colour was set by the app? Colours typed by hand are not changed."))return;v("redetect");const K=await Mt(ot(we($,"groups"),Rt("colourSrc","==","auto"))),X=[];let re=0;for(const Ce of K.docs){const me=Ce.data();if(me.tiny){re++;try{const Je=await(await fetch(me.tiny)).blob(),ut=await U_(Je);let yt="";try{const jt=B_(ut,80);yt=q_(jt.data,jt.w,jt.h)}finally{ut.cleanup()}yt&&yt!==me.colour&&X.push([Ce.ref,yt])}catch{}}}for(let Ce=0;Ce<X.length;Ce+=400){const me=Br($);X.slice(Ce,Ce+400).forEach(([Je,ut])=>me.set(Je,{colour:ut},{merge:!0})),await me.commit()}Se("colour.redetect",`${X.length} of ${re}`),v(""),z(null),window.alert(`${X.length} of ${re} design(s) got a new colour name.`)}),oe=Qe(async(K,X)=>{X&&(v(K),await W_(K,X),Se("design.photo",K),v(""),U(re=>re+1))}),Ve=Qe(async K=>{var re;const X=await rt(Y($,"groups",K));l(((re=X.data())==null?void 0:re.custom)||{}),o(K)}),Ct=Qe(async()=>{await Ke(Y($,"groups",i),{custom:c},{merge:!0}),z_(i),Se("design.fields",i),o(null)}),Ze=Qe(async K=>{if(!window.confirm(`Merge "${u}" into "${K}"? All its barcodes move to the target design.`))return;v("merge");const X=await qS({src:u,tgt:K,existing:n.map});await n.reload(),d(null),g(""),v(""),U(re=>re+1),window.alert(`${X} barcode(s) moved.`)});return f.jsxs(ze,{children:[f.jsx("h2",{className:"text-lg font-semibold",children:"Designs"}),f.jsx("p",{className:"text-sm text-slate-600 mb-3",children:'Replace a photo, fill custom fields, or merge duplicate designs (for example "EV" and "E V"). Showing the first 40 matches.'}),f.jsx("input",{className:le,placeholder:"Search brand, item name or style…",value:e,onChange:K=>t(K.target.value)}),f.jsxs("div",{className:"flex flex-wrap gap-1.5 mt-2 items-center",children:[f.jsx("button",{className:de,disabled:_==="redetect",onClick:se,children:_==="redetect"?"Re-detecting…":"Re-detect colours"}),f.jsx("button",{className:de,onClick:ee,children:O?"Refresh colours":"Filter by colour"}),O&&!Te.length&&f.jsx("span",{className:"text-sm text-slate-500",children:"No colours found yet. They are detected when a photo is uploaded."}),Te.map(([K,X])=>f.jsxs("button",{onClick:()=>w(S===K?"":K),className:`px-2 py-1 rounded-full text-sm border ${S===K?"bg-slate-900 text-white border-slate-900":"bg-white border-slate-300"}`,children:[f.jsx(to,{label:K})," ",f.jsx("span",{className:S===K?"text-white":"text-slate-500",children:X})]},K))]}),f.jsx(Tn,{e:A}),f.jsxs("ul",{className:"divide-y divide-slate-100 mt-2",children:[x.map(K=>f.jsxs("li",{className:"py-2",children:[f.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[f.jsx(hR,{gid:K.gid,size:56}),f.jsxs("div",{className:"min-w-0 flex-1",children:[f.jsx("div",{className:"font-medium",children:Pc(K)}),f.jsxs("div",{className:"text-xs text-slate-500",children:[[...new Set(K.sizes)].join(", ")||"no sizes"," ",f.jsx(DS,{gid:K.gid})]})]}),f.jsxs("label",{className:`${de} cursor-pointer`,children:[_===K.gid?"Uploading…":"Photo",f.jsx("input",{type:"file",accept:"image/*",capture:"environment",className:"hidden",onChange:X=>{oe(K.gid,X.target.files[0]),X.target.value=""}})]}),f.jsx("button",{className:de,onClick:()=>M(K.gid),children:"Details"}),r.length>0&&f.jsx("button",{className:de,onClick:()=>Ve(K.gid),children:"Fields"}),f.jsx("button",{className:de,onClick:()=>{d(K.gid),g("")},children:"Merge…"})]}),i===K.gid&&f.jsxs("div",{className:"mt-2 p-3 rounded-lg bg-slate-50 grid gap-2 sm:grid-cols-2",children:[r.map(X=>f.jsxs("label",{className:"text-sm",children:[X.label,X.type==="dropdown"?f.jsxs("select",{className:le,value:c[X.key]??"",onChange:re=>l({...c,[X.key]:re.target.value}),children:[f.jsx("option",{value:"",children:"-"}),X.options.map(re=>f.jsx("option",{children:re},re))]}):f.jsx("input",{className:le,type:X.type==="number"?"number":"text",value:c[X.key]??"",onChange:re=>l({...c,[X.key]:re.target.value})})]},X.key)),f.jsxs("div",{className:"flex gap-2",children:[f.jsx("button",{className:We,onClick:Ct,children:"Save"}),f.jsx("button",{className:de,onClick:()=>o(null),children:"Cancel"})]})]}),u===K.gid&&f.jsxs("div",{className:"mt-2 p-3 rounded-lg bg-amber-50 border border-amber-200",children:[f.jsxs("p",{className:"text-sm mb-2",children:["Merge ",f.jsx("b",{children:Pc(K)})," into which design? (This one disappears; the target keeps its photo, or inherits this one's if it has none.)"]}),f.jsx("input",{className:le,placeholder:"Search target design…",value:m,onChange:X=>g(X.target.value),autoFocus:!0}),f.jsx("ul",{className:"mt-1",children:Xe.filter(X=>X.gid!==K.gid).map(X=>f.jsxs("li",{className:"py-1 flex items-center gap-2",children:[f.jsx("span",{className:"text-sm flex-1",children:Pc(X)}),f.jsx("button",{className:We,disabled:_==="merge",onClick:()=>Ze(X.gid),children:"Merge into this"})]},X.gid))}),f.jsx("button",{className:`${de} mt-2`,onClick:()=>d(null),children:"Cancel"})]})]},K.gid+N)),!x.length&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No designs found."})]}),F&&f.jsx(J_,{gid:F,onClose:()=>{M(""),U(K=>K+1)}})]})}const fR=T.lazy(()=>xr(()=>import("./reports-b857a674.js"),__vite__mapDeps([6,1,2,7]))),mR=T.lazy(()=>xr(()=>import("./import-151862b4.js"),__vite__mapDeps([8,1,2,7]))),pR=T.lazy(()=>xr(()=>import("./backup-68203224.js"),__vite__mapDeps([9,1,2,7])));function gR(){const{role:n,name:e,logout:t}=ir(),r=[["/scan","Scan"],["/photos","Photos"],...n==="admin"?[["/reports","Reports"],["/import","Import"],["/setup","Setup"]]:[]];return f.jsxs("div",{className:"min-h-screen pb-20 print:pb-0",children:[f.jsxs("header",{className:"flex items-center justify-between px-3 py-2 bg-slate-900 text-white print:hidden",children:[f.jsx("div",{className:"font-semibold",children:"Stock Taking"}),f.jsxs("div",{className:"flex items-center gap-2 text-sm",children:[f.jsx("span",{children:e}),f.jsx(Kt,{tone:n==="admin"?"amber":"green",children:n}),f.jsx("button",{onClick:t,className:"underline",children:"Logout"})]})]}),f.jsxs("main",{className:"p-3 max-w-5xl mx-auto",children:[f.jsx(T.Suspense,{fallback:f.jsx("div",{className:"p-4 text-slate-500",children:"Loading…"}),children:f.jsx(hm,{})}),f.jsx("div",{className:"text-center mt-6 print:hidden",children:f.jsx(Xf,{})})]}),f.jsx("nav",{className:"fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 flex print:hidden",children:r.map(([s,i])=>f.jsx(fm,{to:s,className:({isActive:o})=>`flex-1 text-center py-3 text-sm font-medium ${o?"text-slate-900 border-t-2 border-slate-900":"text-slate-500"}`,children:i},s))})]})}const Cc=({children:n})=>ir().role==="admin"?n:f.jsx(Dc,{to:"/scan",replace:!0});function _R(){const{loading:n,user:e}=ir();return n?f.jsx("div",{className:"p-6 text-slate-500",children:"Loading…"}):e?f.jsx(hv,{children:f.jsxs(mt,{element:f.jsx(gR,{}),children:[f.jsx(mt,{path:"/scan",element:f.jsx(WS,{})}),f.jsx(mt,{path:"/photos",element:f.jsx(nR,{})}),f.jsx(mt,{path:"/reports",element:f.jsx(Cc,{children:f.jsx(fR,{})})}),f.jsx(mt,{path:"/import",element:f.jsx(Cc,{children:f.jsx(mR,{})})}),f.jsxs(mt,{path:"/setup",element:f.jsx(Cc,{children:f.jsx(gS,{})}),children:[f.jsx(mt,{index:!0,element:f.jsx(Dc,{to:"locations",replace:!0})}),f.jsx(mt,{path:"locations",element:f.jsx(sR,{})}),f.jsx(mt,{path:"sessions",element:f.jsx(aR,{})}),f.jsx(mt,{path:"designs",element:f.jsx(dR,{})}),f.jsx(mt,{path:"fields",element:f.jsx(cR,{})}),f.jsx(mt,{path:"staff",element:f.jsx(lR,{})}),f.jsx(mt,{path:"audit",element:f.jsx(uR,{})}),f.jsx(mt,{path:"backup",element:f.jsx(pR,{})})]}),f.jsx(mt,{path:"*",element:f.jsx(Dc,{to:"/scan",replace:!0})})]})}):f.jsx(mS,{})}function yR(){return f.jsx(vv,{children:f.jsx(lS,{children:f.jsx(fS,{children:f.jsx(_R,{})})})})}const VR=Object.freeze(Object.defineProperty({__proto__:null,default:yR},Symbol.toStringTag,{value:"Module"}));export{bR as A,Kt as B,ze as C,rt as D,Tn as E,SR as F,$S as G,PR as H,F_ as I,Q_ as J,P_ as K,C_ as L,ZS as M,NR as N,kR as O,TR as P,Rt as Q,CR as R,DR as S,hR as T,J_ as U,VR as V,yl as a,We as b,we as c,$ as d,Se as e,YS as f,Mt as g,Ku as h,le as i,Dt as j,LS as k,iR as l,O_ as m,zf as n,Xi as o,zo as p,ot as q,RR as r,de as s,GS as t,Vs as u,Vu as v,Y as w,xR as x,pa as y,AR as z};
