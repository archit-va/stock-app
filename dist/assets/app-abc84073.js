const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/esm-f6718664.js","assets/esm-db8eec43.js","assets/browser-873730b5.js","assets/index-e68f6b3e.js","assets/index-819e80ce.css","assets/reports-2ae09671.js","assets/xl-00a2a437.js","assets/import-1d2f9b9c.js","assets/backup-b65c0c44.js"])))=>i.map(i=>d[i]);
import{j as m,a as hy,r as x,R as dy,_ as Gr}from"./index-e68f6b3e.js";function qf({className:n=""}){return m.jsxs("span",{className:`text-xs text-slate-400 ${n}`,children:["v","1.11"," · ","17 Dec 2026, 8:23 pm"]})}hy();/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function oi(){return oi=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(n[r]=t[r])}return n},oi.apply(null,arguments)}var Pn;(function(n){n.Pop="POP",n.Push="PUSH",n.Replace="REPLACE"})(Pn||(Pn={}));const Ph="popstate";function fy(n){n===void 0&&(n={});function e(r,s){let{pathname:i,search:o,hash:c}=r.location;return wc("",{pathname:i,search:o,hash:c},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function t(r,s){return typeof s=="string"?s:Lo(s)}return py(e,t,null,n)}function Ne(n,e){if(n===!1||n===null||typeof n>"u")throw new Error(e)}function zf(n,e){if(!n){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function my(){return Math.random().toString(36).substr(2,8)}function Ch(n,e){return{usr:n.state,key:n.key,idx:e}}function wc(n,e,t,r){return t===void 0&&(t=null),oi({pathname:typeof n=="string"?n:n.pathname,search:"",hash:""},typeof e=="string"?as(e):e,{state:t,key:e&&e.key||r||my()})}function Lo(n){let{pathname:e="/",search:t="",hash:r=""}=n;return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),r&&r!=="#"&&(e+=r.charAt(0)==="#"?r:"#"+r),e}function as(n){let e={};if(n){let t=n.indexOf("#");t>=0&&(e.hash=n.substr(t),n=n.substr(0,t));let r=n.indexOf("?");r>=0&&(e.search=n.substr(r),n=n.substr(0,r)),n&&(e.pathname=n)}return e}function py(n,e,t,r){r===void 0&&(r={});let{window:s=document.defaultView,v5Compat:i=!1}=r,o=s.history,c=Pn.Pop,l=null,u=d();u==null&&(u=0,o.replaceState(oi({},o.state,{idx:u}),""));function d(){return(o.state||{idx:null}).idx}function p(){c=Pn.Pop;let T=d(),N=T==null?null:T-u;u=T,l&&l({action:c,location:A.location,delta:N})}function g(T,N){c=Pn.Push;let M=wc(A.location,T,N);u=d()+1;let L=Ch(M,u),D=A.createHref(M);try{o.pushState(L,"",D)}catch(O){if(O instanceof DOMException&&O.name==="DataCloneError")throw O;s.location.assign(D)}i&&l&&l({action:c,location:A.location,delta:1})}function v(T,N){c=Pn.Replace;let M=wc(A.location,T,N);u=d();let L=Ch(M,u),D=A.createHref(M);o.replaceState(L,"",D),i&&l&&l({action:c,location:A.location,delta:0})}function I(T){let N=s.location.origin!=="null"?s.location.origin:s.location.href,M=typeof T=="string"?T:Lo(T);return M=M.replace(/ $/,"%20"),Ne(N,"No window.location.(origin|href) available to create URL for href: "+M),new URL(M,N)}let A={get action(){return c},get location(){return n(s,o)},listen(T){if(l)throw new Error("A history only accepts one active listener");return s.addEventListener(Ph,p),l=T,()=>{s.removeEventListener(Ph,p),l=null}},createHref(T){return e(s,T)},createURL:I,encodeLocation(T){let N=I(T);return{pathname:N.pathname,search:N.search,hash:N.hash}},push:g,replace:v,go(T){return o.go(T)}};return A}var Nh;(function(n){n.data="data",n.deferred="deferred",n.redirect="redirect",n.error="error"})(Nh||(Nh={}));function gy(n,e,t){return t===void 0&&(t="/"),_y(n,e,t)}function _y(n,e,t,r){let s=typeof e=="string"?as(e):e,i=Kr(s.pathname||"/",t);if(i==null)return null;let o=Gf(n);yy(o);let c=null,l=Py(i);for(let u=0;c==null&&u<o.length;++u)c=Ry(o[u],l);return c}function Gf(n,e,t,r){e===void 0&&(e=[]),t===void 0&&(t=[]),r===void 0&&(r="");let s=(i,o,c)=>{let l={relativePath:c===void 0?i.path||"":c,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};l.relativePath.startsWith("/")&&(Ne(l.relativePath.startsWith(r),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(r.length));let u=kn([r,l.relativePath]),d=t.concat(l);i.children&&i.children.length>0&&(Ne(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),Gf(i.children,e,d,u)),!(i.path==null&&!i.index)&&e.push({path:u,score:xy(u,i.index),routesMeta:d})};return n.forEach((i,o)=>{var c;if(i.path===""||!((c=i.path)!=null&&c.includes("?")))s(i,o);else for(let l of Kf(i.path))s(i,o,l)}),e}function Kf(n){let e=n.split("/");if(e.length===0)return[];let[t,...r]=e,s=t.endsWith("?"),i=t.replace(/\?$/,"");if(r.length===0)return s?[i,""]:[i];let o=Kf(r.join("/")),c=[];return c.push(...o.map(l=>l===""?i:[i,l].join("/"))),s&&c.push(...o),c.map(l=>n.startsWith("/")&&l===""?"/":l)}function yy(n){n.sort((e,t)=>e.score!==t.score?t.score-e.score:Ay(e.routesMeta.map(r=>r.childrenIndex),t.routesMeta.map(r=>r.childrenIndex)))}const vy=/^:[\w-]+$/,wy=3,Iy=2,Ey=1,Ty=10,by=-2,kh=n=>n==="*";function xy(n,e){let t=n.split("/"),r=t.length;return t.some(kh)&&(r+=by),e&&(r+=Iy),t.filter(s=>!kh(s)).reduce((s,i)=>s+(vy.test(i)?wy:i===""?Ey:Ty),r)}function Ay(n,e){return n.length===e.length&&n.slice(0,-1).every((r,s)=>r===e[s])?n[n.length-1]-e[e.length-1]:0}function Ry(n,e,t){let{routesMeta:r}=n,s={},i="/",o=[];for(let c=0;c<r.length;++c){let l=r[c],u=c===r.length-1,d=i==="/"?e:e.slice(i.length)||"/",p=Ic({path:l.relativePath,caseSensitive:l.caseSensitive,end:u},d),g=l.route;if(!p)return null;Object.assign(s,p.params),o.push({params:s,pathname:kn([i,p.pathname]),pathnameBase:ky(kn([i,p.pathnameBase])),route:g}),p.pathnameBase!=="/"&&(i=kn([i,p.pathnameBase]))}return o}function Ic(n,e){typeof n=="string"&&(n={path:n,caseSensitive:!1,end:!0});let[t,r]=Sy(n.path,n.caseSensitive,n.end),s=e.match(t);if(!s)return null;let i=s[0],o=i.replace(/(.)\/+$/,"$1"),c=s.slice(1);return{params:r.reduce((u,d,p)=>{let{paramName:g,isOptional:v}=d;if(g==="*"){let A=c[p]||"";o=i.slice(0,i.length-A.length).replace(/(.)\/+$/,"$1")}const I=c[p];return v&&!I?u[g]=void 0:u[g]=(I||"").replace(/%2F/g,"/"),u},{}),pathname:i,pathnameBase:o,pattern:n}}function Sy(n,e,t){e===void 0&&(e=!1),t===void 0&&(t=!0),zf(n==="*"||!n.endsWith("*")||n.endsWith("/*"),'Route path "'+n+'" will be treated as if it were '+('"'+n.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+n.replace(/\*$/,"/*")+'".'));let r=[],s="^"+n.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,c,l)=>(r.push({paramName:c,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return n.endsWith("*")?(r.push({paramName:"*"}),s+=n==="*"||n==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?s+="\\/*$":n!==""&&n!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,e?void 0:"i"),r]}function Py(n){try{return n.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return zf(!1,'The URL path "'+n+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),n}}function Kr(n,e){if(e==="/")return n;if(!n.toLowerCase().startsWith(e.toLowerCase()))return null;let t=e.endsWith("/")?e.length-1:e.length,r=n.charAt(t);return r&&r!=="/"?null:n.slice(t)||"/"}function Cy(n,e){e===void 0&&(e="/");let{pathname:t,search:r="",hash:s=""}=typeof n=="string"?as(n):n,i;return t?(t=Wf(t),t.startsWith("/")?i=Dh(t.substring(1),"/"):i=Dh(t,e)):i=e,{pathname:i,search:Dy(r),hash:Vy(s)}}function Dh(n,e){let t=e.replace(/\/+$/,"").split("/");return n.split("/").forEach(s=>{s===".."?t.length>1&&t.pop():s!=="."&&t.push(s)}),t.length>1?t.join("/"):"/"}function Ya(n,e,t,r){return"Cannot include a '"+n+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Ny(n){return n.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function ul(n,e){let t=Ny(n);return e?t.map((r,s)=>s===t.length-1?r.pathname:r.pathnameBase):t.map(r=>r.pathnameBase)}function hl(n,e,t,r){r===void 0&&(r=!1);let s;typeof n=="string"?s=as(n):(s=oi({},n),Ne(!s.pathname||!s.pathname.includes("?"),Ya("?","pathname","search",s)),Ne(!s.pathname||!s.pathname.includes("#"),Ya("#","pathname","hash",s)),Ne(!s.search||!s.search.includes("#"),Ya("#","search","hash",s)));let i=n===""||s.pathname==="",o=i?"/":s.pathname,c;if(o==null)c=t;else{let p=e.length-1;if(!r&&o.startsWith("..")){let g=o.split("/");for(;g[0]==="..";)g.shift(),p-=1;s.pathname=g.join("/")}c=p>=0?e[p]:"/"}let l=Cy(s,c),u=o&&o!=="/"&&o.endsWith("/"),d=(i||o===".")&&t.endsWith("/");return!l.pathname.endsWith("/")&&(u||d)&&(l.pathname+="/"),l}const Wf=n=>n.replace(/\/\/+/g,"/"),kn=n=>Wf(n.join("/")),ky=n=>n.replace(/\/+$/,"").replace(/^\/*/,"/"),Dy=n=>!n||n==="?"?"":n.startsWith("?")?n:"?"+n,Vy=n=>!n||n==="#"?"":n.startsWith("#")?n:"#"+n;function Oy(n){return n!=null&&typeof n.status=="number"&&typeof n.statusText=="string"&&typeof n.internal=="boolean"&&"data"in n}const Hf=["post","put","patch","delete"];new Set(Hf);const My=["get",...Hf];new Set(My);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ai(){return ai=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(n[r]=t[r])}return n},ai.apply(null,arguments)}const aa=x.createContext(null),Qf=x.createContext(null),ln=x.createContext(null),ca=x.createContext(null),un=x.createContext({outlet:null,matches:[],isDataRoute:!1}),Jf=x.createContext(null);function Ly(n,e){let{relative:t}=e===void 0?{}:e;cs()||Ne(!1);let{basename:r,navigator:s}=x.useContext(ln),{hash:i,pathname:o,search:c}=la(n,{relative:t}),l=o;return r!=="/"&&(l=o==="/"?r:kn([r,o])),s.createHref({pathname:l,search:c,hash:i})}function cs(){return x.useContext(ca)!=null}function ls(){return cs()||Ne(!1),x.useContext(ca).location}function Yf(n){x.useContext(ln).static||x.useLayoutEffect(n)}function Xf(){let{isDataRoute:n}=x.useContext(un);return n?Xy():jy()}function jy(){cs()||Ne(!1);let n=x.useContext(aa),{basename:e,future:t,navigator:r}=x.useContext(ln),{matches:s}=x.useContext(un),{pathname:i}=ls(),o=JSON.stringify(ul(s,t.v7_relativeSplatPath)),c=x.useRef(!1);return Yf(()=>{c.current=!0}),x.useCallback(function(u,d){if(d===void 0&&(d={}),!c.current)return;if(typeof u=="number"){r.go(u);return}let p=hl(u,JSON.parse(o),i,d.relative==="path");n==null&&e!=="/"&&(p.pathname=p.pathname==="/"?e:kn([e,p.pathname])),(d.replace?r.replace:r.push)(p,d.state,d)},[e,r,o,i,n])}const Fy=x.createContext(null);function Uy(n){let e=x.useContext(un).outlet;return e&&x.createElement(Fy.Provider,{value:n},e)}function la(n,e){let{relative:t}=e===void 0?{}:e,{future:r}=x.useContext(ln),{matches:s}=x.useContext(un),{pathname:i}=ls(),o=JSON.stringify(ul(s,r.v7_relativeSplatPath));return x.useMemo(()=>hl(n,JSON.parse(o),i,t==="path"),[n,o,i,t])}function By(n,e){return $y(n,e)}function $y(n,e,t,r){cs()||Ne(!1);let{navigator:s}=x.useContext(ln),{matches:i}=x.useContext(un),o=i[i.length-1],c=o?o.params:{};o&&o.pathname;let l=o?o.pathnameBase:"/";o&&o.route;let u=ls(),d;if(e){var p;let T=typeof e=="string"?as(e):e;l==="/"||(p=T.pathname)!=null&&p.startsWith(l)||Ne(!1),d=T}else d=u;let g=d.pathname||"/",v=g;if(l!=="/"){let T=l.replace(/^\//,"").split("/");v="/"+g.replace(/^\//,"").split("/").slice(T.length).join("/")}let I=gy(n,{pathname:v}),A=Wy(I&&I.map(T=>Object.assign({},T,{params:Object.assign({},c,T.params),pathname:kn([l,s.encodeLocation?s.encodeLocation(T.pathname).pathname:T.pathname]),pathnameBase:T.pathnameBase==="/"?l:kn([l,s.encodeLocation?s.encodeLocation(T.pathnameBase).pathname:T.pathnameBase])})),i,t,r);return e&&A?x.createElement(ca.Provider,{value:{location:ai({pathname:"/",search:"",hash:"",state:null,key:"default"},d),navigationType:Pn.Pop}},A):A}function qy(){let n=Yy(),e=Oy(n)?n.status+" "+n.statusText:n instanceof Error?n.message:JSON.stringify(n),t=n instanceof Error?n.stack:null,s={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return x.createElement(x.Fragment,null,x.createElement("h2",null,"Unexpected Application Error!"),x.createElement("h3",{style:{fontStyle:"italic"}},e),t?x.createElement("pre",{style:s},t):null,null)}const zy=x.createElement(qy,null);class Gy extends x.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error("React Router caught the following error during render",e,t)}render(){return this.state.error!==void 0?x.createElement(un.Provider,{value:this.props.routeContext},x.createElement(Jf.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function Ky(n){let{routeContext:e,match:t,children:r}=n,s=x.useContext(aa);return s&&s.static&&s.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=t.route.id),x.createElement(un.Provider,{value:e},r)}function Wy(n,e,t,r){var s;if(e===void 0&&(e=[]),t===void 0&&(t=null),r===void 0&&(r=null),n==null){var i;if(!t)return null;if(t.errors)n=t.matches;else if((i=r)!=null&&i.v7_partialHydration&&e.length===0&&!t.initialized&&t.matches.length>0)n=t.matches;else return null}let o=n,c=(s=t)==null?void 0:s.errors;if(c!=null){let d=o.findIndex(p=>p.route.id&&(c==null?void 0:c[p.route.id])!==void 0);d>=0||Ne(!1),o=o.slice(0,Math.min(o.length,d+1))}let l=!1,u=-1;if(t&&r&&r.v7_partialHydration)for(let d=0;d<o.length;d++){let p=o[d];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(u=d),p.route.id){let{loaderData:g,errors:v}=t,I=p.route.loader&&g[p.route.id]===void 0&&(!v||v[p.route.id]===void 0);if(p.route.lazy||I){l=!0,u>=0?o=o.slice(0,u+1):o=[o[0]];break}}}return o.reduceRight((d,p,g)=>{let v,I=!1,A=null,T=null;t&&(v=c&&p.route.id?c[p.route.id]:void 0,A=p.route.errorElement||zy,l&&(u<0&&g===0?(Zy("route-fallback"),I=!0,T=null):u===g&&(I=!0,T=p.route.hydrateFallbackElement||null)));let N=e.concat(o.slice(0,g+1)),M=()=>{let L;return v?L=A:I?L=T:p.route.Component?L=x.createElement(p.route.Component,null):p.route.element?L=p.route.element:L=d,x.createElement(Ky,{match:p,routeContext:{outlet:d,matches:N,isDataRoute:t!=null},children:L})};return t&&(p.route.ErrorBoundary||p.route.errorElement||g===0)?x.createElement(Gy,{location:t.location,revalidation:t.revalidation,component:A,error:v,children:M(),routeContext:{outlet:null,matches:N,isDataRoute:!0}}):M()},null)}var Zf=(function(n){return n.UseBlocker="useBlocker",n.UseRevalidator="useRevalidator",n.UseNavigateStable="useNavigate",n})(Zf||{}),em=(function(n){return n.UseBlocker="useBlocker",n.UseLoaderData="useLoaderData",n.UseActionData="useActionData",n.UseRouteError="useRouteError",n.UseNavigation="useNavigation",n.UseRouteLoaderData="useRouteLoaderData",n.UseMatches="useMatches",n.UseRevalidator="useRevalidator",n.UseNavigateStable="useNavigate",n.UseRouteId="useRouteId",n})(em||{});function Hy(n){let e=x.useContext(aa);return e||Ne(!1),e}function Qy(n){let e=x.useContext(Qf);return e||Ne(!1),e}function Jy(n){let e=x.useContext(un);return e||Ne(!1),e}function tm(n){let e=Jy(),t=e.matches[e.matches.length-1];return t.route.id||Ne(!1),t.route.id}function Yy(){var n;let e=x.useContext(Jf),t=Qy(),r=tm();return e!==void 0?e:(n=t.errors)==null?void 0:n[r]}function Xy(){let{router:n}=Hy(Zf.UseNavigateStable),e=tm(em.UseNavigateStable),t=x.useRef(!1);return Yf(()=>{t.current=!0}),x.useCallback(function(s,i){i===void 0&&(i={}),t.current&&(typeof s=="number"?n.navigate(s):n.navigate(s,ai({fromRouteId:e},i)))},[n,e])}const Vh={};function Zy(n,e,t){Vh[n]||(Vh[n]=!0)}function ev(n,e){n==null||n.v7_startTransition,n==null||n.v7_relativeSplatPath}function Ec(n){let{to:e,replace:t,state:r,relative:s}=n;cs()||Ne(!1);let{future:i,static:o}=x.useContext(ln),{matches:c}=x.useContext(un),{pathname:l}=ls(),u=Xf(),d=hl(e,ul(c,i.v7_relativeSplatPath),l,s==="path"),p=JSON.stringify(d);return x.useEffect(()=>u(JSON.parse(p),{replace:t,state:r,relative:s}),[u,p,s,t,r]),null}function nm(n){return Uy(n.context)}function nt(n){Ne(!1)}function tv(n){let{basename:e="/",children:t=null,location:r,navigationType:s=Pn.Pop,navigator:i,static:o=!1,future:c}=n;cs()&&Ne(!1);let l=e.replace(/^\/*/,"/"),u=x.useMemo(()=>({basename:l,navigator:i,static:o,future:ai({v7_relativeSplatPath:!1},c)}),[l,c,i,o]);typeof r=="string"&&(r=as(r));let{pathname:d="/",search:p="",hash:g="",state:v=null,key:I="default"}=r,A=x.useMemo(()=>{let T=Kr(d,l);return T==null?null:{location:{pathname:T,search:p,hash:g,state:v,key:I},navigationType:s}},[l,d,p,g,v,I,s]);return A==null?null:x.createElement(ln.Provider,{value:u},x.createElement(ca.Provider,{children:t,value:A}))}function nv(n){let{children:e,location:t}=n;return By(Tc(e),t)}new Promise(()=>{});function Tc(n,e){e===void 0&&(e=[]);let t=[];return x.Children.forEach(n,(r,s)=>{if(!x.isValidElement(r))return;let i=[...e,s];if(r.type===x.Fragment){t.push.apply(t,Tc(r.props.children,i));return}r.type!==nt&&Ne(!1),!r.props.index||!r.props.children||Ne(!1);let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=Tc(r.props.children,i)),t.push(o)}),t}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function jo(){return jo=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(n[r]=t[r])}return n},jo.apply(null,arguments)}function rm(n,e){if(n==null)return{};var t={};for(var r in n)if({}.hasOwnProperty.call(n,r)){if(e.indexOf(r)!==-1)continue;t[r]=n[r]}return t}function rv(n){return!!(n.metaKey||n.altKey||n.ctrlKey||n.shiftKey)}function sv(n,e){return n.button===0&&(!e||e==="_self")&&!rv(n)}const iv=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],ov=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],av="6";try{window.__reactRouterVersion=av}catch{}const cv=x.createContext({isTransitioning:!1}),lv="startTransition",Oh=dy[lv];function uv(n){let{basename:e,children:t,future:r,window:s}=n,i=x.useRef();i.current==null&&(i.current=fy({window:s,v5Compat:!0}));let o=i.current,[c,l]=x.useState({action:o.action,location:o.location}),{v7_startTransition:u}=r||{},d=x.useCallback(p=>{u&&Oh?Oh(()=>l(p)):l(p)},[l,u]);return x.useLayoutEffect(()=>o.listen(d),[o,d]),x.useEffect(()=>ev(r),[r]),x.createElement(tv,{basename:e,children:t,location:c.location,navigationType:c.action,navigator:o,future:r})}const hv=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",dv=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,fv=x.forwardRef(function(e,t){let{onClick:r,relative:s,reloadDocument:i,replace:o,state:c,target:l,to:u,preventScrollReset:d,viewTransition:p}=e,g=rm(e,iv),{basename:v}=x.useContext(ln),I,A=!1;if(typeof u=="string"&&dv.test(u)&&(I=u,hv))try{let L=new URL(window.location.href),D=u.startsWith("//")?new URL(L.protocol+u):new URL(u),O=Kr(D.pathname,v);D.origin===L.origin&&O!=null?u=O+D.search+D.hash:A=!0}catch{}let T=Ly(u,{relative:s}),N=pv(u,{replace:o,state:c,target:l,preventScrollReset:d,relative:s,viewTransition:p});function M(L){r&&r(L),L.defaultPrevented||N(L)}return x.createElement("a",jo({},g,{href:I||T,onClick:A||i?r:M,ref:t,target:l}))}),sm=x.forwardRef(function(e,t){let{"aria-current":r="page",caseSensitive:s=!1,className:i="",end:o=!1,style:c,to:l,viewTransition:u,children:d}=e,p=rm(e,ov),g=la(l,{relative:p.relative}),v=ls(),I=x.useContext(Qf),{navigator:A,basename:T}=x.useContext(ln),N=I!=null&&gv(g)&&u===!0,M=A.encodeLocation?A.encodeLocation(g).pathname:g.pathname,L=v.pathname,D=I&&I.navigation&&I.navigation.location?I.navigation.location.pathname:null;s||(L=L.toLowerCase(),D=D?D.toLowerCase():null,M=M.toLowerCase()),D&&T&&(D=Kr(D,T)||D);const O=M!=="/"&&M.endsWith("/")?M.length-1:M.length;let z=L===M||!o&&L.startsWith(M)&&L.charAt(O)==="/",b=D!=null&&(D===M||!o&&D.startsWith(M)&&D.charAt(M.length)==="/"),w={isActive:z,isPending:b,isTransitioning:N},E=z?r:void 0,R;typeof i=="function"?R=i(w):R=[i,z?"active":null,b?"pending":null,N?"transitioning":null].filter(Boolean).join(" ");let S=typeof c=="function"?c(w):c;return x.createElement(fv,jo({},p,{"aria-current":E,className:R,ref:t,style:S,to:l,viewTransition:u}),typeof d=="function"?d(w):d)});var bc;(function(n){n.UseScrollRestoration="useScrollRestoration",n.UseSubmit="useSubmit",n.UseSubmitFetcher="useSubmitFetcher",n.UseFetcher="useFetcher",n.useViewTransitionState="useViewTransitionState"})(bc||(bc={}));var Mh;(function(n){n.UseFetcher="useFetcher",n.UseFetchers="useFetchers",n.UseScrollRestoration="useScrollRestoration"})(Mh||(Mh={}));function mv(n){let e=x.useContext(aa);return e||Ne(!1),e}function pv(n,e){let{target:t,replace:r,state:s,preventScrollReset:i,relative:o,viewTransition:c}=e===void 0?{}:e,l=Xf(),u=ls(),d=la(n,{relative:o});return x.useCallback(p=>{if(sv(p,t)){p.preventDefault();let g=r!==void 0?r:Lo(u)===Lo(d);l(n,{replace:g,state:s,preventScrollReset:i,relative:o,viewTransition:c})}},[u,l,d,r,s,t,n,i,o,c])}function gv(n,e){e===void 0&&(e={});let t=x.useContext(cv);t==null&&Ne(!1);let{basename:r}=mv(bc.useViewTransitionState),s=la(n,{relative:e.relative});if(!t.isTransitioning)return!1;let i=Kr(t.currentLocation.pathname,r)||t.currentLocation.pathname,o=Kr(t.nextLocation.pathname,r)||t.nextLocation.pathname;return Ic(s.pathname,o)!=null||Ic(s.pathname,i)!=null}var Lh={};/**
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
 */const im=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},_v=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=n[t++],o=n[t++],c=n[t++],l=((s&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const i=n[t++],o=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},om={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){const i=n[s],o=s+1<n.length,c=o?n[s+1]:0,l=s+2<n.length,u=l?n[s+2]:0,d=i>>2,p=(i&3)<<4|c>>4;let g=(c&15)<<2|u>>6,v=u&63;l||(v=64,o||(g=64)),r.push(t[d],t[p],t[g],t[v])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(im(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):_v(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){const i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;const u=s<n.length?t[n.charAt(s)]:64;++s;const p=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||u==null||p==null)throw new yv;const g=i<<2|c>>4;if(r.push(g),u!==64){const v=c<<4&240|u>>2;if(r.push(v),p!==64){const I=u<<6&192|p;r.push(I)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class yv extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const vv=function(n){const e=im(n);return om.encodeByteArray(e,!0)},Fo=function(n){return vv(n).replace(/\./g,"")},am=function(n){try{return om.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function wv(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const Iv=()=>wv().__FIREBASE_DEFAULTS__,Ev=()=>{if(typeof process>"u"||typeof Lh>"u")return;const n=Lh.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Tv=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&am(n[1]);return e&&JSON.parse(e)},ua=()=>{try{return Iv()||Ev()||Tv()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},cm=n=>{var e,t;return(t=(e=ua())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},bv=n=>{const e=cm(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},lm=()=>{var n;return(n=ua())===null||n===void 0?void 0:n.config},um=n=>{var e;return(e=ua())===null||e===void 0?void 0:e[`_${n}`]};/**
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
 */class xv{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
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
 */function Av(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},r=e||"demo-project",s=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Fo(JSON.stringify(t)),Fo(JSON.stringify(o)),""].join(".")}/**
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
 */function Ke(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Rv(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ke())}function Sv(){var n;const e=(n=ua())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Pv(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Cv(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Nv(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function kv(){const n=Ke();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function hm(){return!Sv()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function dm(){try{return typeof indexedDB=="object"}catch{return!1}}function Dv(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var i;e(((i=s.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}/**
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
 */const Vv="FirebaseError";class Wt extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=Vv,Object.setPrototypeOf(this,Wt.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,bi.prototype.create)}}class bi{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?Ov(i,r):"Error",c=`${this.serviceName}: ${o} (${s}).`;return new Wt(s,c,r)}}function Ov(n,e){return n.replace(Mv,(t,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const Mv=/\{\$([^}]+)}/g;function Lv(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function ci(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const s of t){if(!r.includes(s))return!1;const i=n[s],o=e[s];if(jh(i)&&jh(o)){if(!ci(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!t.includes(s))return!1;return!0}function jh(n){return n!==null&&typeof n=="object"}/**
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
 */function xi(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function qs(n){const e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function zs(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function jv(n,e){const t=new Fv(n,e);return t.subscribe.bind(t)}class Fv{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let s;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");Uv(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:r},s.next===void 0&&(s.next=Xa),s.error===void 0&&(s.error=Xa),s.complete===void 0&&(s.complete=Xa);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Uv(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Xa(){}/**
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
 */function Ee(n){return n&&n._delegate?n._delegate:n}class Ln{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const er="[DEFAULT]";/**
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
 */class Bv{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new xv;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:t});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(qv(e))try{this.getOrInitializeService({instanceIdentifier:er})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=er){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=er){return this.instances.has(e)}getOptions(e=er){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[i,o]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(i);r===c&&o.resolve(s)}return s}onInit(e,t){var r;const s=this.normalizeInstanceIdentifier(t),i=(r=this.onInitCallbacks.get(s))!==null&&r!==void 0?r:new Set;i.add(e),this.onInitCallbacks.set(s,i);const o=this.instances.get(s);return o&&e(o,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const s of r)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:$v(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=er){return this.component?this.component.multipleInstances?e:er:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function $v(n){return n===er?void 0:n}function qv(n){return n.instantiationMode==="EAGER"}/**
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
 */class zv{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Bv(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var ae;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ae||(ae={}));const Gv={debug:ae.DEBUG,verbose:ae.VERBOSE,info:ae.INFO,warn:ae.WARN,error:ae.ERROR,silent:ae.SILENT},Kv=ae.INFO,Wv={[ae.DEBUG]:"log",[ae.VERBOSE]:"log",[ae.INFO]:"info",[ae.WARN]:"warn",[ae.ERROR]:"error"},Hv=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),s=Wv[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class dl{constructor(e){this.name=e,this._logLevel=Kv,this._logHandler=Hv,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ae))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Gv[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ae.DEBUG,...e),this._logHandler(this,ae.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ae.VERBOSE,...e),this._logHandler(this,ae.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ae.INFO,...e),this._logHandler(this,ae.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ae.WARN,...e),this._logHandler(this,ae.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ae.ERROR,...e),this._logHandler(this,ae.ERROR,...e)}}const Qv=(n,e)=>e.some(t=>n instanceof t);let Fh,Uh;function Jv(){return Fh||(Fh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Yv(){return Uh||(Uh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const fm=new WeakMap,xc=new WeakMap,mm=new WeakMap,Za=new WeakMap,fl=new WeakMap;function Xv(n){const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",o)},i=()=>{t(Dn(n.result)),s()},o=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&fm.set(t,n)}).catch(()=>{}),fl.set(e,n),e}function Zv(n){if(xc.has(n))return;const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",o),n.removeEventListener("abort",o)},i=()=>{t(),s()},o=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",o),n.addEventListener("abort",o)});xc.set(n,e)}let Ac={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return xc.get(n);if(e==="objectStoreNames")return n.objectStoreNames||mm.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Dn(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function ew(n){Ac=n(Ac)}function tw(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(ec(this),e,...t);return mm.set(r,e.sort?e.sort():[e]),Dn(r)}:Yv().includes(n)?function(...e){return n.apply(ec(this),e),Dn(fm.get(this))}:function(...e){return Dn(n.apply(ec(this),e))}}function nw(n){return typeof n=="function"?tw(n):(n instanceof IDBTransaction&&Zv(n),Qv(n,Jv())?new Proxy(n,Ac):n)}function Dn(n){if(n instanceof IDBRequest)return Xv(n);if(Za.has(n))return Za.get(n);const e=nw(n);return e!==n&&(Za.set(n,e),fl.set(e,n)),e}const ec=n=>fl.get(n);function rw(n,e,{blocked:t,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(n,e),c=Dn(o);return r&&o.addEventListener("upgradeneeded",l=>{r(Dn(o.result),l.oldVersion,l.newVersion,Dn(o.transaction),l)}),t&&o.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{i&&l.addEventListener("close",()=>i()),s&&l.addEventListener("versionchange",u=>s(u.oldVersion,u.newVersion,u))}).catch(()=>{}),c}const sw=["get","getKey","getAll","getAllKeys","count"],iw=["put","add","delete","clear"],tc=new Map;function Bh(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(tc.get(e))return tc.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,s=iw.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(s||sw.includes(t)))return;const i=async function(o,...c){const l=this.transaction(o,s?"readwrite":"readonly");let u=l.store;return r&&(u=u.index(c.shift())),(await Promise.all([u[t](...c),s&&l.done]))[0]};return tc.set(e,i),i}ew(n=>({...n,get:(e,t,r)=>Bh(e,t)||n.get(e,t,r),has:(e,t)=>!!Bh(e,t)||n.has(e,t)}));/**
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
 */class ow{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(aw(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function aw(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Rc="@firebase/app",$h="0.10.13";/**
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
 */const sn=new dl("@firebase/app"),cw="@firebase/app-compat",lw="@firebase/analytics-compat",uw="@firebase/analytics",hw="@firebase/app-check-compat",dw="@firebase/app-check",fw="@firebase/auth",mw="@firebase/auth-compat",pw="@firebase/database",gw="@firebase/data-connect",_w="@firebase/database-compat",yw="@firebase/functions",vw="@firebase/functions-compat",ww="@firebase/installations",Iw="@firebase/installations-compat",Ew="@firebase/messaging",Tw="@firebase/messaging-compat",bw="@firebase/performance",xw="@firebase/performance-compat",Aw="@firebase/remote-config",Rw="@firebase/remote-config-compat",Sw="@firebase/storage",Pw="@firebase/storage-compat",Cw="@firebase/firestore",Nw="@firebase/vertexai-preview",kw="@firebase/firestore-compat",Dw="firebase",Vw="10.14.1";/**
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
 */const Sc="[DEFAULT]",Ow={[Rc]:"fire-core",[cw]:"fire-core-compat",[uw]:"fire-analytics",[lw]:"fire-analytics-compat",[dw]:"fire-app-check",[hw]:"fire-app-check-compat",[fw]:"fire-auth",[mw]:"fire-auth-compat",[pw]:"fire-rtdb",[gw]:"fire-data-connect",[_w]:"fire-rtdb-compat",[yw]:"fire-fn",[vw]:"fire-fn-compat",[ww]:"fire-iid",[Iw]:"fire-iid-compat",[Ew]:"fire-fcm",[Tw]:"fire-fcm-compat",[bw]:"fire-perf",[xw]:"fire-perf-compat",[Aw]:"fire-rc",[Rw]:"fire-rc-compat",[Sw]:"fire-gcs",[Pw]:"fire-gcs-compat",[Cw]:"fire-fst",[kw]:"fire-fst-compat",[Nw]:"fire-vertex","fire-js":"fire-js",[Dw]:"fire-js-all"};/**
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
 */const li=new Map,Mw=new Map,Pc=new Map;function qh(n,e){try{n.container.addComponent(e)}catch(t){sn.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function lr(n){const e=n.name;if(Pc.has(e))return sn.debug(`There were multiple attempts to register component ${e}.`),!1;Pc.set(e,n);for(const t of li.values())qh(t,n);for(const t of Mw.values())qh(t,n);return!0}function ha(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Ot(n){return n.settings!==void 0}/**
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
 */const Lw={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Vn=new bi("app","Firebase",Lw);/**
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
 */class jw{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Ln("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Vn.create("app-deleted",{appName:this._name})}}/**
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
 */const wr=Vw;function ml(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r=Object.assign({name:Sc,automaticDataCollectionEnabled:!1},e),s=r.name;if(typeof s!="string"||!s)throw Vn.create("bad-app-name",{appName:String(s)});if(t||(t=lm()),!t)throw Vn.create("no-options");const i=li.get(s);if(i){if(ci(t,i.options)&&ci(r,i.config))return i;throw Vn.create("duplicate-app",{appName:s})}const o=new zv(s);for(const l of Pc.values())o.addComponent(l);const c=new jw(t,r,o);return li.set(s,c),c}function pm(n=Sc){const e=li.get(n);if(!e&&n===Sc&&lm())return ml();if(!e)throw Vn.create("no-app",{appName:n});return e}function Fw(){return Array.from(li.values())}function Ft(n,e,t){var r;let s=(r=Ow[n])!==null&&r!==void 0?r:n;t&&(s+=`-${t}`);const i=s.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const c=[`Unable to register library "${s}" with version "${e}":`];i&&c.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&o&&c.push("and"),o&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),sn.warn(c.join(" "));return}lr(new Ln(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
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
 */const Uw="firebase-heartbeat-database",Bw=1,ui="firebase-heartbeat-store";let nc=null;function gm(){return nc||(nc=rw(Uw,Bw,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(ui)}catch(t){console.warn(t)}}}}).catch(n=>{throw Vn.create("idb-open",{originalErrorMessage:n.message})})),nc}async function $w(n){try{const t=(await gm()).transaction(ui),r=await t.objectStore(ui).get(_m(n));return await t.done,r}catch(e){if(e instanceof Wt)sn.warn(e.message);else{const t=Vn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});sn.warn(t.message)}}}async function zh(n,e){try{const r=(await gm()).transaction(ui,"readwrite");await r.objectStore(ui).put(e,_m(n)),await r.done}catch(t){if(t instanceof Wt)sn.warn(t.message);else{const r=Vn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});sn.warn(r.message)}}}function _m(n){return`${n.name}!${n.options.appId}`}/**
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
 */const qw=1024,zw=720*60*60*1e3;class Gw{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new Ww(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Gh();return((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i)?void 0:(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(o=>{const c=new Date(o.date).valueOf();return Date.now()-c<=zw}),this._storage.overwrite(this._heartbeatsCache))}catch(r){sn.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Gh(),{heartbeatsToSend:r,unsentEntries:s}=Kw(this._heartbeatsCache.heartbeats),i=Fo(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return sn.warn(t),""}}}function Gh(){return new Date().toISOString().substring(0,10)}function Kw(n,e=qw){const t=[];let r=n.slice();for(const s of n){const i=t.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),Kh(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),Kh(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class Ww{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return dm()?Dv().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await $w(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return zh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return zh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function Kh(n){return Fo(JSON.stringify({version:2,heartbeats:n})).length}/**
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
 */function Hw(n){lr(new Ln("platform-logger",e=>new ow(e),"PRIVATE")),lr(new Ln("heartbeat",e=>new Gw(e),"PRIVATE")),Ft(Rc,$h,n),Ft(Rc,$h,"esm2017"),Ft("fire-js","")}Hw("");function pl(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,r=Object.getOwnPropertySymbols(n);s<r.length;s++)e.indexOf(r[s])<0&&Object.prototype.propertyIsEnumerable.call(n,r[s])&&(t[r[s]]=n[r[s]]);return t}function ym(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Qw=ym,vm=new bi("auth","Firebase",ym());/**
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
 */const Uo=new dl("@firebase/auth");function Jw(n,...e){Uo.logLevel<=ae.WARN&&Uo.warn(`Auth (${wr}): ${n}`,...e)}function wo(n,...e){Uo.logLevel<=ae.ERROR&&Uo.error(`Auth (${wr}): ${n}`,...e)}/**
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
 */function Nt(n,...e){throw gl(n,...e)}function Ut(n,...e){return gl(n,...e)}function wm(n,e,t){const r=Object.assign(Object.assign({},Qw()),{[e]:t});return new bi("auth","Firebase",r).create(e,{appName:n.name})}function nn(n){return wm(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function gl(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return vm.create(n,...e)}function re(n,e,...t){if(!n)throw gl(e,...t)}function Xt(n){const e="INTERNAL ASSERTION FAILED: "+n;throw wo(e),new Error(e)}function on(n,e){n||Xt(e)}/**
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
 */function Cc(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function Yw(){return Wh()==="http:"||Wh()==="https:"}function Wh(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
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
 */function Xw(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Yw()||Cv()||"connection"in navigator)?navigator.onLine:!0}function Zw(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */class Ai{constructor(e,t){this.shortDelay=e,this.longDelay=t,on(t>e,"Short delay should be less than long delay!"),this.isMobile=Rv()||Nv()}get(){return Xw()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function _l(n,e){on(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class Im{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Xt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Xt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Xt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const eI={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const tI=new Ai(3e4,6e4);function Bn(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function $n(n,e,t,r,s={}){return Em(n,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const c=xi(Object.assign({key:n.config.apiKey},o)).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);const u=Object.assign({method:e,headers:l},i);return Pv()||(u.referrerPolicy="no-referrer"),Im.fetch()(Tm(n,n.config.apiHost,t,c),u)})}async function Em(n,e,t){n._canInitEmulator=!1;const r=Object.assign(Object.assign({},eI),e);try{const s=new rI(n),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw co(n,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const c=i.ok?o.errorMessage:o.error.message,[l,u]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw co(n,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw co(n,"email-already-in-use",o);if(l==="USER_DISABLED")throw co(n,"user-disabled",o);const d=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(u)throw wm(n,d,u);Nt(n,d)}}catch(s){if(s instanceof Wt)throw s;Nt(n,"network-request-failed",{message:String(s)})}}async function Ri(n,e,t,r,s={}){const i=await $n(n,e,t,r,s);return"mfaPendingCredential"in i&&Nt(n,"multi-factor-auth-required",{_serverResponse:i}),i}function Tm(n,e,t,r){const s=`${e}${t}?${r}`;return n.config.emulator?_l(n.config,s):`${n.config.apiScheme}://${s}`}function nI(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class rI{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(Ut(this.auth,"network-request-failed")),tI.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function co(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const s=Ut(n,e,r);return s.customData._tokenResponse=t,s}function Hh(n){return n!==void 0&&n.enterprise!==void 0}class sI{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return nI(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}}async function iI(n,e){return $n(n,"GET","/v2/recaptchaConfig",Bn(n,e))}/**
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
 */async function oI(n,e){return $n(n,"POST","/v1/accounts:delete",e)}async function bm(n,e){return $n(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function Ys(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function aI(n,e=!1){const t=Ee(n),r=await t.getIdToken(e),s=yl(r);re(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:Ys(rc(s.auth_time)),issuedAtTime:Ys(rc(s.iat)),expirationTime:Ys(rc(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function rc(n){return Number(n)*1e3}function yl(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return wo("JWT malformed, contained fewer than 3 sections"),null;try{const s=am(t);return s?JSON.parse(s):(wo("Failed to decode base64 JWT payload"),null)}catch(s){return wo("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function Qh(n){const e=yl(n);return re(e,"internal-error"),re(typeof e.exp<"u","internal-error"),re(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function hi(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof Wt&&cI(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function cI({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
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
 */class lI{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const s=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class Nc{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ys(this.lastLoginAt),this.creationTime=Ys(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Bo(n){var e;const t=n.auth,r=await n.getIdToken(),s=await hi(n,bm(t,{idToken:r}));re(s==null?void 0:s.users.length,t,"internal-error");const i=s.users[0];n._notifyReloadListener(i);const o=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?xm(i.providerUserInfo):[],c=hI(n.providerData,o),l=n.isAnonymous,u=!(n.email&&i.passwordHash)&&!(c!=null&&c.length),d=l?u:!1,p={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:c,metadata:new Nc(i.createdAt,i.lastLoginAt),isAnonymous:d};Object.assign(n,p)}async function uI(n){const e=Ee(n);await Bo(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function hI(n,e){return[...n.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function xm(n){return n.map(e=>{var{providerId:t}=e,r=pl(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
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
 */async function dI(n,e){const t=await Em(n,{},async()=>{const r=xi({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=n.config,o=Tm(n,s,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();return c["Content-Type"]="application/x-www-form-urlencoded",Im.fetch()(o,{method:"POST",headers:c,body:r})});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function fI(n,e){return $n(n,"POST","/v2/accounts:revokeToken",Bn(n,e))}/**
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
 */class Br{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){re(e.idToken,"internal-error"),re(typeof e.idToken<"u","internal-error"),re(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Qh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){re(e.length!==0,"internal-error");const t=Qh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(re(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:s,expiresIn:i}=await dI(e,t);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:s,expirationTime:i}=t,o=new Br;return r&&(re(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(re(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(re(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Br,this.toJSON())}_performRefresh(){return Xt("not implemented")}}/**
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
 */function vn(n,e){re(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class Zt{constructor(e){var{uid:t,auth:r,stsTokenManager:s}=e,i=pl(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new lI(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Nc(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await hi(this,this.stsTokenManager.getToken(this.auth,e));return re(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return aI(this,e)}reload(){return uI(this)}_assign(e){this!==e&&(re(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Zt(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){re(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Bo(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ot(this.auth.app))return Promise.reject(nn(this.auth));const e=await this.getIdToken();return await hi(this,oI(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,s,i,o,c,l,u,d;const p=(r=t.displayName)!==null&&r!==void 0?r:void 0,g=(s=t.email)!==null&&s!==void 0?s:void 0,v=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,I=(o=t.photoURL)!==null&&o!==void 0?o:void 0,A=(c=t.tenantId)!==null&&c!==void 0?c:void 0,T=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,N=(u=t.createdAt)!==null&&u!==void 0?u:void 0,M=(d=t.lastLoginAt)!==null&&d!==void 0?d:void 0,{uid:L,emailVerified:D,isAnonymous:O,providerData:z,stsTokenManager:b}=t;re(L&&b,e,"internal-error");const w=Br.fromJSON(this.name,b);re(typeof L=="string",e,"internal-error"),vn(p,e.name),vn(g,e.name),re(typeof D=="boolean",e,"internal-error"),re(typeof O=="boolean",e,"internal-error"),vn(v,e.name),vn(I,e.name),vn(A,e.name),vn(T,e.name),vn(N,e.name),vn(M,e.name);const E=new Zt({uid:L,auth:e,email:g,emailVerified:D,displayName:p,isAnonymous:O,photoURL:I,phoneNumber:v,tenantId:A,stsTokenManager:w,createdAt:N,lastLoginAt:M});return z&&Array.isArray(z)&&(E.providerData=z.map(R=>Object.assign({},R))),T&&(E._redirectEventId=T),E}static async _fromIdTokenResponse(e,t,r=!1){const s=new Br;s.updateFromServerResponse(t);const i=new Zt({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Bo(i),i}static async _fromGetAccountInfoResponse(e,t,r){const s=t.users[0];re(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?xm(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),c=new Br;c.updateFromIdToken(r);const l=new Zt({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:o}),u={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Nc(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(l,u),l}}/**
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
 */const Jh=new Map;function en(n){on(n instanceof Function,"Expected a class definition");let e=Jh.get(n);return e?(on(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Jh.set(n,e),e)}/**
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
 */class Am{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Am.type="NONE";const Yh=Am;/**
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
 */function Io(n,e,t){return`firebase:${n}:${e}:${t}`}class $r{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=Io(this.userKey,s.apiKey,i),this.fullPersistenceKey=Io("persistence",s.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?Zt._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new $r(en(Yh),e,r);const s=(await Promise.all(t.map(async u=>{if(await u._isAvailable())return u}))).filter(u=>u);let i=s[0]||en(Yh);const o=Io(r,e.config.apiKey,e.name);let c=null;for(const u of t)try{const d=await u._get(o);if(d){const p=Zt._fromJSON(e,d);u!==i&&(c=p),i=u;break}}catch{}const l=s.filter(u=>u._shouldAllowMigration);return!i._shouldAllowMigration||!l.length?new $r(i,e,r):(i=l[0],c&&await i._set(o,c.toJSON()),await Promise.all(t.map(async u=>{if(u!==i)try{await u._remove(o)}catch{}})),new $r(i,e,r))}}/**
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
 */function Xh(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Cm(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Rm(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(km(e))return"Blackberry";if(Dm(e))return"Webos";if(Sm(e))return"Safari";if((e.includes("chrome/")||Pm(e))&&!e.includes("edge/"))return"Chrome";if(Nm(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Rm(n=Ke()){return/firefox\//i.test(n)}function Sm(n=Ke()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Pm(n=Ke()){return/crios\//i.test(n)}function Cm(n=Ke()){return/iemobile/i.test(n)}function Nm(n=Ke()){return/android/i.test(n)}function km(n=Ke()){return/blackberry/i.test(n)}function Dm(n=Ke()){return/webos/i.test(n)}function vl(n=Ke()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function mI(n=Ke()){var e;return vl(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function pI(){return kv()&&document.documentMode===10}function Vm(n=Ke()){return vl(n)||Nm(n)||Dm(n)||km(n)||/windows phone/i.test(n)||Cm(n)}/**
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
 */function Om(n,e=[]){let t;switch(n){case"Browser":t=Xh(Ke());break;case"Worker":t=`${Xh(Ke())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${wr}/${r}`}/**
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
 */class gI{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=i=>new Promise((o,c)=>{try{const l=e(i);o(l)}catch(l){c(l)}});r.onAbort=t,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function _I(n,e={}){return $n(n,"GET","/v2/passwordPolicy",Bn(n,e))}/**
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
 */const yI=6;class vI{constructor(e){var t,r,s,i;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:yI,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(s=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&s!==void 0?s:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,s,i,o,c;const l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(r=l.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(s=l.containsLowercaseLetter)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(i=l.containsUppercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(o=l.containsNumericCharacter)!==null&&o!==void 0?o:!0),l.isValid&&(l.isValid=(c=l.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),l}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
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
 */class wI{constructor(e,t,r,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Zh(this),this.idTokenSubscription=new Zh(this),this.beforeStateQueue=new gI(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=vm,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=en(t)),this._initializationPromise=this.queue(async()=>{var r,s;if(!this._deleted&&(this.persistenceManager=await $r.create(this,e),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await bm(this,{idToken:e}),r=await Zt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Ot(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let s=r,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=s==null?void 0:s._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===c)&&(l!=null&&l.user)&&(s=l.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return re(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Bo(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Zw()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ot(this.app))return Promise.reject(nn(this));const t=e?Ee(e):null;return t&&re(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&re(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ot(this.app)?Promise.reject(nn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ot(this.app)?Promise.reject(nn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(en(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await _I(this),t=new vI(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new bi("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await fI(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&en(e)||this._popupRedirectResolver;re(t,this,"argument-error"),this.redirectPersistenceManager=await $r.create(this,[en(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,s){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let o=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(re(c,this,"internal-error"),c.then(()=>{o||i(this.currentUser)}),typeof t=="function"){const l=e.addObserver(t,r,s);return()=>{o=!0,l()}}else{const l=e.addObserver(t);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return re(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Om(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);const s=await this._getAppCheckToken();return s&&(t["X-Firebase-AppCheck"]=s),t}async _getAppCheckToken(){var e;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&Jw(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function Ir(n){return Ee(n)}class Zh{constructor(e){this.auth=e,this.observer=null,this.addObserver=jv(t=>this.observer=t)}get next(){return re(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let da={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function II(n){da=n}function Mm(n){return da.loadJS(n)}function EI(){return da.recaptchaEnterpriseScript}function TI(){return da.gapiScript}function bI(n){return`__${n}${Math.floor(Math.random()*1e6)}`}const xI="recaptcha-enterprise",AI="NO_RECAPTCHA";class RI{constructor(e){this.type=xI,this.auth=Ir(e)}async verify(e="verify",t=!1){async function r(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,c)=>{iI(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{const u=new sI(l);return i.tenantId==null?i._agentRecaptchaConfig=u:i._tenantRecaptchaConfigs[i.tenantId]=u,o(u.siteKey)}}).catch(l=>{c(l)})})}function s(i,o,c){const l=window.grecaptcha;Hh(l)?l.enterprise.ready(()=>{l.enterprise.execute(i,{action:e}).then(u=>{o(u)}).catch(()=>{o(AI)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return new Promise((i,o)=>{r(this.auth).then(c=>{if(!t&&Hh(window.grecaptcha))s(c,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let l=EI();l.length!==0&&(l+=c),Mm(l).then(()=>{s(c,i,o)}).catch(u=>{o(u)})}}).catch(c=>{o(c)})})}}async function ed(n,e,t,r=!1){const s=new RI(n);let i;try{i=await s.verify(t)}catch{i=await s.verify(t,!0)}const o=Object.assign({},e);return r?Object.assign(o,{captchaResp:i}):Object.assign(o,{captchaResponse:i}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function kc(n,e,t,r){var s;if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const i=await ed(n,e,t,t==="getOobCode");return r(n,i)}else return r(n,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const o=await ed(n,e,t,t==="getOobCode");return r(n,o)}else return Promise.reject(i)})}/**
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
 */function SI(n,e){const t=ha(n,"auth");if(t.isInitialized()){const s=t.getImmediate(),i=t.getOptions();if(ci(i,e??{}))return s;Nt(s,"already-initialized")}return t.initialize({options:e})}function PI(n,e){const t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(en);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function CI(n,e,t){const r=Ir(n);re(r._canInitEmulator,r,"emulator-config-failed"),re(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=Lm(e),{host:o,port:c}=NI(e),l=c===null?"":`:${c}`;r.config.emulator={url:`${i}//${o}${l}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:o,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})}),kI()}function Lm(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function NI(n){const e=Lm(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:td(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:td(o)}}}function td(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function kI(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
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
 */class wl{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Xt("not implemented")}_getIdTokenResponse(e){return Xt("not implemented")}_linkToIdToken(e,t){return Xt("not implemented")}_getReauthenticationResolver(e){return Xt("not implemented")}}async function DI(n,e){return $n(n,"POST","/v1/accounts:signUp",e)}/**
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
 */async function VI(n,e){return Ri(n,"POST","/v1/accounts:signInWithPassword",Bn(n,e))}/**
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
 */async function OI(n,e){return Ri(n,"POST","/v1/accounts:signInWithEmailLink",Bn(n,e))}async function MI(n,e){return Ri(n,"POST","/v1/accounts:signInWithEmailLink",Bn(n,e))}/**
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
 */class di extends wl{constructor(e,t,r,s=null){super("password",r),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new di(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new di(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return kc(e,t,"signInWithPassword",VI);case"emailLink":return OI(e,{email:this._email,oobCode:this._password});default:Nt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return kc(e,r,"signUpPassword",DI);case"emailLink":return MI(e,{idToken:t,email:this._email,oobCode:this._password});default:Nt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function qr(n,e){return Ri(n,"POST","/v1/accounts:signInWithIdp",Bn(n,e))}/**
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
 */const LI="http://localhost";class ur extends wl{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new ur(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Nt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s}=t,i=pl(t,["providerId","signInMethod"]);if(!r||!s)return null;const o=new ur(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const t=this.buildRequest();return qr(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,qr(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,qr(e,t)}buildRequest(){const e={requestUri:LI,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=xi(t)}return e}}/**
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
 */function jI(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function FI(n){const e=qs(zs(n)).link,t=e?qs(zs(e)).deep_link_id:null,r=qs(zs(n)).deep_link_id;return(r?qs(zs(r)).link:null)||r||t||e||n}class Il{constructor(e){var t,r,s,i,o,c;const l=qs(zs(e)),u=(t=l.apiKey)!==null&&t!==void 0?t:null,d=(r=l.oobCode)!==null&&r!==void 0?r:null,p=jI((s=l.mode)!==null&&s!==void 0?s:null);re(u&&d&&p,"argument-error"),this.apiKey=u,this.operation=p,this.code=d,this.continueUrl=(i=l.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(o=l.languageCode)!==null&&o!==void 0?o:null,this.tenantId=(c=l.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){const t=FI(e);try{return new Il(t)}catch{return null}}}/**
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
 */class us{constructor(){this.providerId=us.PROVIDER_ID}static credential(e,t){return di._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const r=Il.parseLink(t);return re(r,"argument-error"),di._fromEmailAndCode(e,r.code,r.tenantId)}}us.PROVIDER_ID="password";us.EMAIL_PASSWORD_SIGN_IN_METHOD="password";us.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class jm{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Si extends jm{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class En extends Si{constructor(){super("facebook.com")}static credential(e){return ur._fromParams({providerId:En.PROVIDER_ID,signInMethod:En.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return En.credentialFromTaggedObject(e)}static credentialFromError(e){return En.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return En.credential(e.oauthAccessToken)}catch{return null}}}En.FACEBOOK_SIGN_IN_METHOD="facebook.com";En.PROVIDER_ID="facebook.com";/**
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
 */class Tn extends Si{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return ur._fromParams({providerId:Tn.PROVIDER_ID,signInMethod:Tn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Tn.credentialFromTaggedObject(e)}static credentialFromError(e){return Tn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return Tn.credential(t,r)}catch{return null}}}Tn.GOOGLE_SIGN_IN_METHOD="google.com";Tn.PROVIDER_ID="google.com";/**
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
 */class bn extends Si{constructor(){super("github.com")}static credential(e){return ur._fromParams({providerId:bn.PROVIDER_ID,signInMethod:bn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return bn.credentialFromTaggedObject(e)}static credentialFromError(e){return bn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return bn.credential(e.oauthAccessToken)}catch{return null}}}bn.GITHUB_SIGN_IN_METHOD="github.com";bn.PROVIDER_ID="github.com";/**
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
 */class xn extends Si{constructor(){super("twitter.com")}static credential(e,t){return ur._fromParams({providerId:xn.PROVIDER_ID,signInMethod:xn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return xn.credentialFromTaggedObject(e)}static credentialFromError(e){return xn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return xn.credential(t,r)}catch{return null}}}xn.TWITTER_SIGN_IN_METHOD="twitter.com";xn.PROVIDER_ID="twitter.com";/**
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
 */async function UI(n,e){return Ri(n,"POST","/v1/accounts:signUp",Bn(n,e))}/**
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
 */class hr{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,s=!1){const i=await Zt._fromIdTokenResponse(e,r,s),o=nd(r);return new hr({user:i,providerId:o,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const s=nd(r);return new hr({user:e,providerId:s,_tokenResponse:r,operationType:t})}}function nd(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */class $o extends Wt{constructor(e,t,r,s){var i;super(t.code,t.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,$o.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,s){return new $o(e,t,r,s)}}function Fm(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?$o._fromErrorAndOperation(n,i,e,r):i})}async function BI(n,e,t=!1){const r=await hi(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return hr._forOperation(n,"link",r)}/**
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
 */async function $I(n,e,t=!1){const{auth:r}=n;if(Ot(r.app))return Promise.reject(nn(r));const s="reauthenticate";try{const i=await hi(n,Fm(r,s,e,n),t);re(i.idToken,r,"internal-error");const o=yl(i.idToken);re(o,r,"internal-error");const{sub:c}=o;return re(n.uid===c,r,"user-mismatch"),hr._forOperation(n,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&Nt(r,"user-mismatch"),i}}/**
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
 */async function Um(n,e,t=!1){if(Ot(n.app))return Promise.reject(nn(n));const r="signIn",s=await Fm(n,r,e),i=await hr._fromIdTokenResponse(n,r,s);return t||await n._updateCurrentUser(i.user),i}async function qI(n,e){return Um(Ir(n),e)}/**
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
 */async function Bm(n){const e=Ir(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function zI(n,e,t){if(Ot(n.app))return Promise.reject(nn(n));const r=Ir(n),o=await kc(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",UI).catch(l=>{throw l.code==="auth/password-does-not-meet-requirements"&&Bm(n),l}),c=await hr._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(c.user),c}function rd(n,e,t){return Ot(n.app)?Promise.reject(nn(n)):qI(Ee(n),us.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&Bm(n),r})}function GI(n,e,t,r){return Ee(n).onIdTokenChanged(e,t,r)}function KI(n,e,t){return Ee(n).beforeAuthStateChanged(e,t)}function WI(n,e,t,r){return Ee(n).onAuthStateChanged(e,t,r)}function Gs(n){return Ee(n).signOut()}const qo="__sak";/**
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
 */class $m{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(qo,"1"),this.storage.removeItem(qo),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const HI=1e3,QI=10;class qm extends $m{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Vm(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),s=this.localCache[t];r!==s&&e(t,s,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,l)=>{this.notifyListeners(o,l)});return}const r=e.key;t?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!t&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);pI()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,QI):s()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},HI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}qm.type="LOCAL";const JI=qm;/**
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
 */class zm extends $m{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}zm.type="SESSION";const Gm=zm;/**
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
 */function YI(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class fa{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;const r=new fa(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:s,data:i}=t.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const c=Array.from(o).map(async u=>u(t.origin,i)),l=await YI(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}fa.receivers=[];/**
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
 */function El(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class XI{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((c,l)=>{const u=El("",20);s.port1.start();const d=setTimeout(()=>{l(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(p){const g=p;if(g.data.eventId===u)switch(g.data.status){case"ack":clearTimeout(d),i=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(g.data.response);break;default:clearTimeout(d),clearTimeout(i),l(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:u,data:t},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function Bt(){return window}function ZI(n){Bt().location.href=n}/**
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
 */function Km(){return typeof Bt().WorkerGlobalScope<"u"&&typeof Bt().importScripts=="function"}async function eE(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function tE(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function nE(){return Km()?self:null}/**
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
 */const Wm="firebaseLocalStorageDb",rE=1,zo="firebaseLocalStorage",Hm="fbase_key";class Pi{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function ma(n,e){return n.transaction([zo],e?"readwrite":"readonly").objectStore(zo)}function sE(){const n=indexedDB.deleteDatabase(Wm);return new Pi(n).toPromise()}function Dc(){const n=indexedDB.open(Wm,rE);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const r=n.result;try{r.createObjectStore(zo,{keyPath:Hm})}catch(s){t(s)}}),n.addEventListener("success",async()=>{const r=n.result;r.objectStoreNames.contains(zo)?e(r):(r.close(),await sE(),e(await Dc()))})})}async function sd(n,e,t){const r=ma(n,!0).put({[Hm]:e,value:t});return new Pi(r).toPromise()}async function iE(n,e){const t=ma(n,!1).get(e),r=await new Pi(t).toPromise();return r===void 0?null:r.value}function id(n,e){const t=ma(n,!0).delete(e);return new Pi(t).toPromise()}const oE=800,aE=3;class Qm{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Dc(),this.db)}async _withRetries(e){let t=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(t++>aE)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Km()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=fa._getInstance(nE()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await eE(),!this.activeServiceWorker)return;this.sender=new XI(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||tE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Dc();return await sd(e,qo,"1"),await id(e,qo),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>sd(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(r=>iE(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>id(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=ma(s,!1).getAll();return new Pi(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),t.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),t.push(s));return t}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),oE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Qm.type="LOCAL";const cE=Qm;new Ai(3e4,6e4);/**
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
 */function lE(n,e){return e?en(e):(re(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class Tl extends wl{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return qr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return qr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return qr(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function uE(n){return Um(n.auth,new Tl(n),n.bypassAuthState)}function hE(n){const{auth:e,user:t}=n;return re(t,e,"internal-error"),$I(t,new Tl(n),n.bypassAuthState)}async function dE(n){const{auth:e,user:t}=n;return re(t,e,"internal-error"),BI(t,new Tl(n),n.bypassAuthState)}/**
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
 */class Jm{constructor(e,t,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:r,postBody:s,tenantId:i,error:o,type:c}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:t,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(u){this.reject(u)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return uE;case"linkViaPopup":case"linkViaRedirect":return dE;case"reauthViaPopup":case"reauthViaRedirect":return hE;default:Nt(this.auth,"internal-error")}}resolve(e){on(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){on(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const fE=new Ai(2e3,1e4);class Ur extends Jm{constructor(e,t,r,s,i){super(e,t,s,i),this.provider=r,this.authWindow=null,this.pollId=null,Ur.currentPopupAction&&Ur.currentPopupAction.cancel(),Ur.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return re(e,this.auth,"internal-error"),e}async onExecution(){on(this.filter.length===1,"Popup operations only handle one event");const e=El();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Ut(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Ut(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Ur.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Ut(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,fE.get())};e()}}Ur.currentPopupAction=null;/**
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
 */const mE="pendingRedirect",Eo=new Map;class pE extends Jm{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=Eo.get(this.auth._key());if(!e){try{const r=await gE(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}Eo.set(this.auth._key(),e)}return this.bypassAuthState||Eo.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function gE(n,e){const t=vE(e),r=yE(n);if(!await r._isAvailable())return!1;const s=await r._get(t)==="true";return await r._remove(t),s}function _E(n,e){Eo.set(n._key(),e)}function yE(n){return en(n._redirectPersistence)}function vE(n){return Io(mE,n.config.apiKey,n.name)}async function wE(n,e,t=!1){if(Ot(n.app))return Promise.reject(nn(n));const r=Ir(n),s=lE(r,e),o=await new pE(r,s,t).execute();return o&&!t&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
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
 */const IE=600*1e3;class EE{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!TE(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!Ym(e)){const s=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(Ut(this.auth,s))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=IE&&this.cachedEventUids.clear(),this.cachedEventUids.has(od(e))}saveEventToCache(e){this.cachedEventUids.add(od(e)),this.lastProcessedEventTime=Date.now()}}function od(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Ym({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function TE(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Ym(n);default:return!1}}/**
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
 */async function bE(n,e={}){return $n(n,"GET","/v1/projects",e)}/**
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
 */const xE=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,AE=/^https?/;async function RE(n){if(n.config.emulator)return;const{authorizedDomains:e}=await bE(n);for(const t of e)try{if(SE(t))return}catch{}Nt(n,"unauthorized-domain")}function SE(n){const e=Cc(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const o=new URL(n);return o.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===r}if(!AE.test(t))return!1;if(xE.test(n))return r===n;const s=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const PE=new Ai(3e4,6e4);function ad(){const n=Bt().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function CE(n){return new Promise((e,t)=>{var r,s,i;function o(){ad(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{ad(),t(Ut(n,"network-request-failed"))},timeout:PE.get()})}if(!((s=(r=Bt().gapi)===null||r===void 0?void 0:r.iframes)===null||s===void 0)&&s.Iframe)e(gapi.iframes.getContext());else if(!((i=Bt().gapi)===null||i===void 0)&&i.load)o();else{const c=bI("iframefcb");return Bt()[c]=()=>{gapi.load?o():t(Ut(n,"network-request-failed"))},Mm(`${TI()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw To=null,e})}let To=null;function NE(n){return To=To||CE(n),To}/**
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
 */const kE=new Ai(5e3,15e3),DE="__/auth/iframe",VE="emulator/auth/iframe",OE={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},ME=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function LE(n){const e=n.config;re(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?_l(e,VE):`https://${n.config.authDomain}/${DE}`,r={apiKey:e.apiKey,appName:n.name,v:wr},s=ME.get(n.config.apiHost);s&&(r.eid=s);const i=n._getFrameworks();return i.length&&(r.fw=i.join(",")),`${t}?${xi(r).slice(1)}`}async function jE(n){const e=await NE(n),t=Bt().gapi;return re(t,n,"internal-error"),e.open({where:document.body,url:LE(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:OE,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=Ut(n,"network-request-failed"),c=Bt().setTimeout(()=>{i(o)},kE.get());function l(){Bt().clearTimeout(c),s(r)}r.ping(l).then(l,()=>{i(o)})}))}/**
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
 */const FE={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},UE=500,BE=600,$E="_blank",qE="http://localhost";class cd{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function zE(n,e,t,r=UE,s=BE){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let c="";const l=Object.assign(Object.assign({},FE),{width:r.toString(),height:s.toString(),top:i,left:o}),u=Ke().toLowerCase();t&&(c=Pm(u)?$E:t),Rm(u)&&(e=e||qE,l.scrollbars="yes");const d=Object.entries(l).reduce((g,[v,I])=>`${g}${v}=${I},`,"");if(mI(u)&&c!=="_self")return GE(e||"",c),new cd(null);const p=window.open(e||"",c,d);re(p,n,"popup-blocked");try{p.focus()}catch{}return new cd(p)}function GE(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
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
 */const KE="__/auth/handler",WE="emulator/auth/handler",HE=encodeURIComponent("fac");async function ld(n,e,t,r,s,i){re(n.config.authDomain,n,"auth-domain-config-required"),re(n.config.apiKey,n,"invalid-api-key");const o={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:wr,eventId:s};if(e instanceof jm){e.setDefaultLanguage(n.languageCode),o.providerId=e.providerId||"",Lv(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[d,p]of Object.entries({}))o[d]=p}if(e instanceof Si){const d=e.getScopes().filter(p=>p!=="");d.length>0&&(o.scopes=d.join(","))}n.tenantId&&(o.tid=n.tenantId);const c=o;for(const d of Object.keys(c))c[d]===void 0&&delete c[d];const l=await n._getAppCheckToken(),u=l?`#${HE}=${encodeURIComponent(l)}`:"";return`${QE(n)}?${xi(c).slice(1)}${u}`}function QE({config:n}){return n.emulator?_l(n,WE):`https://${n.authDomain}/${KE}`}/**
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
 */const sc="webStorageSupport";class JE{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Gm,this._completeRedirectFn=wE,this._overrideRedirectResult=_E}async _openPopup(e,t,r,s){var i;on((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=await ld(e,t,r,Cc(),s);return zE(e,o,El())}async _openRedirect(e,t,r,s){await this._originValidation(e);const i=await ld(e,t,r,Cc(),s);return ZI(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(on(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await jE(e),r=new EE(e);return t.register("authEvent",s=>(re(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(sc,{type:sc},s=>{var i;const o=(i=s==null?void 0:s[0])===null||i===void 0?void 0:i[sc];o!==void 0&&t(!!o),Nt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=RE(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Vm()||Sm()||vl()}}const YE=JE;var ud="@firebase/auth",hd="1.7.9";/**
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
 */class XE{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){re(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function ZE(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function eT(n){lr(new Ln("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=r.options;re(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const l={apiKey:o,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Om(n)},u=new wI(r,s,i,l);return PI(u,t),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),lr(new Ln("auth-internal",e=>{const t=Ir(e.getProvider("auth").getImmediate());return(r=>new XE(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ft(ud,hd,ZE(n)),Ft(ud,hd,"esm2017")}/**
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
 */const tT=300,nT=um("authIdTokenMaxAge")||tT;let dd=null;const rT=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>nT)return;const s=t==null?void 0:t.token;dd!==s&&(dd=s,await fetch(n,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function Xm(n=pm()){const e=ha(n,"auth");if(e.isInitialized())return e.getImmediate();const t=SI(n,{popupRedirectResolver:YE,persistence:[cE,JI,Gm]}),r=um("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=rT(i.toString());KI(t,o,()=>o(t.currentUser)),GI(t,c=>o(c))}}const s=cm("auth");return s&&CI(t,`http://${s}`),t}function sT(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}II({loadJS(n){return new Promise((e,t)=>{const r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=s=>{const i=Ut("internal-error");i.customData=s,t(i)},r.type="text/javascript",r.charset="UTF-8",sT().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});eT("Browser");var fd=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var or,Zm;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(b,w){function E(){}E.prototype=w.prototype,b.D=w.prototype,b.prototype=new E,b.prototype.constructor=b,b.C=function(R,S,P){for(var y=Array(arguments.length-2),ne=2;ne<arguments.length;ne++)y[ne-2]=arguments[ne];return w.prototype[S].apply(R,y)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(b,w,E){E||(E=0);var R=Array(16);if(typeof w=="string")for(var S=0;16>S;++S)R[S]=w.charCodeAt(E++)|w.charCodeAt(E++)<<8|w.charCodeAt(E++)<<16|w.charCodeAt(E++)<<24;else for(S=0;16>S;++S)R[S]=w[E++]|w[E++]<<8|w[E++]<<16|w[E++]<<24;w=b.g[0],E=b.g[1],S=b.g[2];var P=b.g[3],y=w+(P^E&(S^P))+R[0]+3614090360&4294967295;w=E+(y<<7&4294967295|y>>>25),y=P+(S^w&(E^S))+R[1]+3905402710&4294967295,P=w+(y<<12&4294967295|y>>>20),y=S+(E^P&(w^E))+R[2]+606105819&4294967295,S=P+(y<<17&4294967295|y>>>15),y=E+(w^S&(P^w))+R[3]+3250441966&4294967295,E=S+(y<<22&4294967295|y>>>10),y=w+(P^E&(S^P))+R[4]+4118548399&4294967295,w=E+(y<<7&4294967295|y>>>25),y=P+(S^w&(E^S))+R[5]+1200080426&4294967295,P=w+(y<<12&4294967295|y>>>20),y=S+(E^P&(w^E))+R[6]+2821735955&4294967295,S=P+(y<<17&4294967295|y>>>15),y=E+(w^S&(P^w))+R[7]+4249261313&4294967295,E=S+(y<<22&4294967295|y>>>10),y=w+(P^E&(S^P))+R[8]+1770035416&4294967295,w=E+(y<<7&4294967295|y>>>25),y=P+(S^w&(E^S))+R[9]+2336552879&4294967295,P=w+(y<<12&4294967295|y>>>20),y=S+(E^P&(w^E))+R[10]+4294925233&4294967295,S=P+(y<<17&4294967295|y>>>15),y=E+(w^S&(P^w))+R[11]+2304563134&4294967295,E=S+(y<<22&4294967295|y>>>10),y=w+(P^E&(S^P))+R[12]+1804603682&4294967295,w=E+(y<<7&4294967295|y>>>25),y=P+(S^w&(E^S))+R[13]+4254626195&4294967295,P=w+(y<<12&4294967295|y>>>20),y=S+(E^P&(w^E))+R[14]+2792965006&4294967295,S=P+(y<<17&4294967295|y>>>15),y=E+(w^S&(P^w))+R[15]+1236535329&4294967295,E=S+(y<<22&4294967295|y>>>10),y=w+(S^P&(E^S))+R[1]+4129170786&4294967295,w=E+(y<<5&4294967295|y>>>27),y=P+(E^S&(w^E))+R[6]+3225465664&4294967295,P=w+(y<<9&4294967295|y>>>23),y=S+(w^E&(P^w))+R[11]+643717713&4294967295,S=P+(y<<14&4294967295|y>>>18),y=E+(P^w&(S^P))+R[0]+3921069994&4294967295,E=S+(y<<20&4294967295|y>>>12),y=w+(S^P&(E^S))+R[5]+3593408605&4294967295,w=E+(y<<5&4294967295|y>>>27),y=P+(E^S&(w^E))+R[10]+38016083&4294967295,P=w+(y<<9&4294967295|y>>>23),y=S+(w^E&(P^w))+R[15]+3634488961&4294967295,S=P+(y<<14&4294967295|y>>>18),y=E+(P^w&(S^P))+R[4]+3889429448&4294967295,E=S+(y<<20&4294967295|y>>>12),y=w+(S^P&(E^S))+R[9]+568446438&4294967295,w=E+(y<<5&4294967295|y>>>27),y=P+(E^S&(w^E))+R[14]+3275163606&4294967295,P=w+(y<<9&4294967295|y>>>23),y=S+(w^E&(P^w))+R[3]+4107603335&4294967295,S=P+(y<<14&4294967295|y>>>18),y=E+(P^w&(S^P))+R[8]+1163531501&4294967295,E=S+(y<<20&4294967295|y>>>12),y=w+(S^P&(E^S))+R[13]+2850285829&4294967295,w=E+(y<<5&4294967295|y>>>27),y=P+(E^S&(w^E))+R[2]+4243563512&4294967295,P=w+(y<<9&4294967295|y>>>23),y=S+(w^E&(P^w))+R[7]+1735328473&4294967295,S=P+(y<<14&4294967295|y>>>18),y=E+(P^w&(S^P))+R[12]+2368359562&4294967295,E=S+(y<<20&4294967295|y>>>12),y=w+(E^S^P)+R[5]+4294588738&4294967295,w=E+(y<<4&4294967295|y>>>28),y=P+(w^E^S)+R[8]+2272392833&4294967295,P=w+(y<<11&4294967295|y>>>21),y=S+(P^w^E)+R[11]+1839030562&4294967295,S=P+(y<<16&4294967295|y>>>16),y=E+(S^P^w)+R[14]+4259657740&4294967295,E=S+(y<<23&4294967295|y>>>9),y=w+(E^S^P)+R[1]+2763975236&4294967295,w=E+(y<<4&4294967295|y>>>28),y=P+(w^E^S)+R[4]+1272893353&4294967295,P=w+(y<<11&4294967295|y>>>21),y=S+(P^w^E)+R[7]+4139469664&4294967295,S=P+(y<<16&4294967295|y>>>16),y=E+(S^P^w)+R[10]+3200236656&4294967295,E=S+(y<<23&4294967295|y>>>9),y=w+(E^S^P)+R[13]+681279174&4294967295,w=E+(y<<4&4294967295|y>>>28),y=P+(w^E^S)+R[0]+3936430074&4294967295,P=w+(y<<11&4294967295|y>>>21),y=S+(P^w^E)+R[3]+3572445317&4294967295,S=P+(y<<16&4294967295|y>>>16),y=E+(S^P^w)+R[6]+76029189&4294967295,E=S+(y<<23&4294967295|y>>>9),y=w+(E^S^P)+R[9]+3654602809&4294967295,w=E+(y<<4&4294967295|y>>>28),y=P+(w^E^S)+R[12]+3873151461&4294967295,P=w+(y<<11&4294967295|y>>>21),y=S+(P^w^E)+R[15]+530742520&4294967295,S=P+(y<<16&4294967295|y>>>16),y=E+(S^P^w)+R[2]+3299628645&4294967295,E=S+(y<<23&4294967295|y>>>9),y=w+(S^(E|~P))+R[0]+4096336452&4294967295,w=E+(y<<6&4294967295|y>>>26),y=P+(E^(w|~S))+R[7]+1126891415&4294967295,P=w+(y<<10&4294967295|y>>>22),y=S+(w^(P|~E))+R[14]+2878612391&4294967295,S=P+(y<<15&4294967295|y>>>17),y=E+(P^(S|~w))+R[5]+4237533241&4294967295,E=S+(y<<21&4294967295|y>>>11),y=w+(S^(E|~P))+R[12]+1700485571&4294967295,w=E+(y<<6&4294967295|y>>>26),y=P+(E^(w|~S))+R[3]+2399980690&4294967295,P=w+(y<<10&4294967295|y>>>22),y=S+(w^(P|~E))+R[10]+4293915773&4294967295,S=P+(y<<15&4294967295|y>>>17),y=E+(P^(S|~w))+R[1]+2240044497&4294967295,E=S+(y<<21&4294967295|y>>>11),y=w+(S^(E|~P))+R[8]+1873313359&4294967295,w=E+(y<<6&4294967295|y>>>26),y=P+(E^(w|~S))+R[15]+4264355552&4294967295,P=w+(y<<10&4294967295|y>>>22),y=S+(w^(P|~E))+R[6]+2734768916&4294967295,S=P+(y<<15&4294967295|y>>>17),y=E+(P^(S|~w))+R[13]+1309151649&4294967295,E=S+(y<<21&4294967295|y>>>11),y=w+(S^(E|~P))+R[4]+4149444226&4294967295,w=E+(y<<6&4294967295|y>>>26),y=P+(E^(w|~S))+R[11]+3174756917&4294967295,P=w+(y<<10&4294967295|y>>>22),y=S+(w^(P|~E))+R[2]+718787259&4294967295,S=P+(y<<15&4294967295|y>>>17),y=E+(P^(S|~w))+R[9]+3951481745&4294967295,b.g[0]=b.g[0]+w&4294967295,b.g[1]=b.g[1]+(S+(y<<21&4294967295|y>>>11))&4294967295,b.g[2]=b.g[2]+S&4294967295,b.g[3]=b.g[3]+P&4294967295}r.prototype.u=function(b,w){w===void 0&&(w=b.length);for(var E=w-this.blockSize,R=this.B,S=this.h,P=0;P<w;){if(S==0)for(;P<=E;)s(this,b,P),P+=this.blockSize;if(typeof b=="string"){for(;P<w;)if(R[S++]=b.charCodeAt(P++),S==this.blockSize){s(this,R),S=0;break}}else for(;P<w;)if(R[S++]=b[P++],S==this.blockSize){s(this,R),S=0;break}}this.h=S,this.o+=w},r.prototype.v=function(){var b=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);b[0]=128;for(var w=1;w<b.length-8;++w)b[w]=0;var E=8*this.o;for(w=b.length-8;w<b.length;++w)b[w]=E&255,E/=256;for(this.u(b),b=Array(16),w=E=0;4>w;++w)for(var R=0;32>R;R+=8)b[E++]=this.g[w]>>>R&255;return b};function i(b,w){var E=c;return Object.prototype.hasOwnProperty.call(E,b)?E[b]:E[b]=w(b)}function o(b,w){this.h=w;for(var E=[],R=!0,S=b.length-1;0<=S;S--){var P=b[S]|0;R&&P==w||(E[S]=P,R=!1)}this.g=E}var c={};function l(b){return-128<=b&&128>b?i(b,function(w){return new o([w|0],0>w?-1:0)}):new o([b|0],0>b?-1:0)}function u(b){if(isNaN(b)||!isFinite(b))return p;if(0>b)return T(u(-b));for(var w=[],E=1,R=0;b>=E;R++)w[R]=b/E|0,E*=4294967296;return new o(w,0)}function d(b,w){if(b.length==0)throw Error("number format error: empty string");if(w=w||10,2>w||36<w)throw Error("radix out of range: "+w);if(b.charAt(0)=="-")return T(d(b.substring(1),w));if(0<=b.indexOf("-"))throw Error('number format error: interior "-" character');for(var E=u(Math.pow(w,8)),R=p,S=0;S<b.length;S+=8){var P=Math.min(8,b.length-S),y=parseInt(b.substring(S,S+P),w);8>P?(P=u(Math.pow(w,P)),R=R.j(P).add(u(y))):(R=R.j(E),R=R.add(u(y)))}return R}var p=l(0),g=l(1),v=l(16777216);n=o.prototype,n.m=function(){if(A(this))return-T(this).m();for(var b=0,w=1,E=0;E<this.g.length;E++){var R=this.i(E);b+=(0<=R?R:4294967296+R)*w,w*=4294967296}return b},n.toString=function(b){if(b=b||10,2>b||36<b)throw Error("radix out of range: "+b);if(I(this))return"0";if(A(this))return"-"+T(this).toString(b);for(var w=u(Math.pow(b,6)),E=this,R="";;){var S=D(E,w).g;E=N(E,S.j(w));var P=((0<E.g.length?E.g[0]:E.h)>>>0).toString(b);if(E=S,I(E))return P+R;for(;6>P.length;)P="0"+P;R=P+R}},n.i=function(b){return 0>b?0:b<this.g.length?this.g[b]:this.h};function I(b){if(b.h!=0)return!1;for(var w=0;w<b.g.length;w++)if(b.g[w]!=0)return!1;return!0}function A(b){return b.h==-1}n.l=function(b){return b=N(this,b),A(b)?-1:I(b)?0:1};function T(b){for(var w=b.g.length,E=[],R=0;R<w;R++)E[R]=~b.g[R];return new o(E,~b.h).add(g)}n.abs=function(){return A(this)?T(this):this},n.add=function(b){for(var w=Math.max(this.g.length,b.g.length),E=[],R=0,S=0;S<=w;S++){var P=R+(this.i(S)&65535)+(b.i(S)&65535),y=(P>>>16)+(this.i(S)>>>16)+(b.i(S)>>>16);R=y>>>16,P&=65535,y&=65535,E[S]=y<<16|P}return new o(E,E[E.length-1]&-2147483648?-1:0)};function N(b,w){return b.add(T(w))}n.j=function(b){if(I(this)||I(b))return p;if(A(this))return A(b)?T(this).j(T(b)):T(T(this).j(b));if(A(b))return T(this.j(T(b)));if(0>this.l(v)&&0>b.l(v))return u(this.m()*b.m());for(var w=this.g.length+b.g.length,E=[],R=0;R<2*w;R++)E[R]=0;for(R=0;R<this.g.length;R++)for(var S=0;S<b.g.length;S++){var P=this.i(R)>>>16,y=this.i(R)&65535,ne=b.i(S)>>>16,_e=b.i(S)&65535;E[2*R+2*S]+=y*_e,M(E,2*R+2*S),E[2*R+2*S+1]+=P*_e,M(E,2*R+2*S+1),E[2*R+2*S+1]+=y*ne,M(E,2*R+2*S+1),E[2*R+2*S+2]+=P*ne,M(E,2*R+2*S+2)}for(R=0;R<w;R++)E[R]=E[2*R+1]<<16|E[2*R];for(R=w;R<2*w;R++)E[R]=0;return new o(E,0)};function M(b,w){for(;(b[w]&65535)!=b[w];)b[w+1]+=b[w]>>>16,b[w]&=65535,w++}function L(b,w){this.g=b,this.h=w}function D(b,w){if(I(w))throw Error("division by zero");if(I(b))return new L(p,p);if(A(b))return w=D(T(b),w),new L(T(w.g),T(w.h));if(A(w))return w=D(b,T(w)),new L(T(w.g),w.h);if(30<b.g.length){if(A(b)||A(w))throw Error("slowDivide_ only works with positive integers.");for(var E=g,R=w;0>=R.l(b);)E=O(E),R=O(R);var S=z(E,1),P=z(R,1);for(R=z(R,2),E=z(E,2);!I(R);){var y=P.add(R);0>=y.l(b)&&(S=S.add(E),P=y),R=z(R,1),E=z(E,1)}return w=N(b,S.j(w)),new L(S,w)}for(S=p;0<=b.l(w);){for(E=Math.max(1,Math.floor(b.m()/w.m())),R=Math.ceil(Math.log(E)/Math.LN2),R=48>=R?1:Math.pow(2,R-48),P=u(E),y=P.j(w);A(y)||0<y.l(b);)E-=R,P=u(E),y=P.j(w);I(P)&&(P=g),S=S.add(P),b=N(b,y)}return new L(S,b)}n.A=function(b){return D(this,b).h},n.and=function(b){for(var w=Math.max(this.g.length,b.g.length),E=[],R=0;R<w;R++)E[R]=this.i(R)&b.i(R);return new o(E,this.h&b.h)},n.or=function(b){for(var w=Math.max(this.g.length,b.g.length),E=[],R=0;R<w;R++)E[R]=this.i(R)|b.i(R);return new o(E,this.h|b.h)},n.xor=function(b){for(var w=Math.max(this.g.length,b.g.length),E=[],R=0;R<w;R++)E[R]=this.i(R)^b.i(R);return new o(E,this.h^b.h)};function O(b){for(var w=b.g.length+1,E=[],R=0;R<w;R++)E[R]=b.i(R)<<1|b.i(R-1)>>>31;return new o(E,b.h)}function z(b,w){var E=w>>5;w%=32;for(var R=b.g.length-E,S=[],P=0;P<R;P++)S[P]=0<w?b.i(P+E)>>>w|b.i(P+E+1)<<32-w:b.i(P+E);return new o(S,b.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,Zm=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=u,o.fromString=d,or=o}).apply(typeof fd<"u"?fd:typeof self<"u"?self:typeof window<"u"?window:{});var lo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var ep,Ks,tp,bo,Vc,np,rp,sp;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,h,f){return a==Array.prototype||a==Object.prototype||(a[h]=f.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof lo=="object"&&lo];for(var h=0;h<a.length;++h){var f=a[h];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var r=t(this);function s(a,h){if(h)e:{var f=r;a=a.split(".");for(var _=0;_<a.length-1;_++){var C=a[_];if(!(C in f))break e;f=f[C]}a=a[a.length-1],_=f[a],h=h(_),h!=_&&h!=null&&e(f,a,{configurable:!0,writable:!0,value:h})}}function i(a,h){a instanceof String&&(a+="");var f=0,_=!1,C={next:function(){if(!_&&f<a.length){var V=f++;return{value:h(V,a[V]),done:!1}}return _=!0,{done:!0,value:void 0}}};return C[Symbol.iterator]=function(){return C},C}s("Array.prototype.values",function(a){return a||function(){return i(this,function(h,f){return f})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},c=this||self;function l(a){var h=typeof a;return h=h!="object"?h:a?Array.isArray(a)?"array":h:"null",h=="array"||h=="object"&&typeof a.length=="number"}function u(a){var h=typeof a;return h=="object"&&a!=null||h=="function"}function d(a,h,f){return a.call.apply(a.bind,arguments)}function p(a,h,f){if(!a)throw Error();if(2<arguments.length){var _=Array.prototype.slice.call(arguments,2);return function(){var C=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(C,_),a.apply(h,C)}}return function(){return a.apply(h,arguments)}}function g(a,h,f){return g=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?d:p,g.apply(null,arguments)}function v(a,h){var f=Array.prototype.slice.call(arguments,1);return function(){var _=f.slice();return _.push.apply(_,arguments),a.apply(this,_)}}function I(a,h){function f(){}f.prototype=h.prototype,a.aa=h.prototype,a.prototype=new f,a.prototype.constructor=a,a.Qb=function(_,C,V){for(var G=Array(arguments.length-2),Ie=2;Ie<arguments.length;Ie++)G[Ie-2]=arguments[Ie];return h.prototype[C].apply(_,G)}}function A(a){const h=a.length;if(0<h){const f=Array(h);for(let _=0;_<h;_++)f[_]=a[_];return f}return[]}function T(a,h){for(let f=1;f<arguments.length;f++){const _=arguments[f];if(l(_)){const C=a.length||0,V=_.length||0;a.length=C+V;for(let G=0;G<V;G++)a[C+G]=_[G]}else a.push(_)}}class N{constructor(h,f){this.i=h,this.j=f,this.h=0,this.g=null}get(){let h;return 0<this.h?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function M(a){return/^[\s\xa0]*$/.test(a)}function L(){var a=c.navigator;return a&&(a=a.userAgent)?a:""}function D(a){return D[" "](a),a}D[" "]=function(){};var O=L().indexOf("Gecko")!=-1&&!(L().toLowerCase().indexOf("webkit")!=-1&&L().indexOf("Edge")==-1)&&!(L().indexOf("Trident")!=-1||L().indexOf("MSIE")!=-1)&&L().indexOf("Edge")==-1;function z(a,h,f){for(const _ in a)h.call(f,a[_],_,a)}function b(a,h){for(const f in a)h.call(void 0,a[f],f,a)}function w(a){const h={};for(const f in a)h[f]=a[f];return h}const E="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function R(a,h){let f,_;for(let C=1;C<arguments.length;C++){_=arguments[C];for(f in _)a[f]=_[f];for(let V=0;V<E.length;V++)f=E[V],Object.prototype.hasOwnProperty.call(_,f)&&(a[f]=_[f])}}function S(a){var h=1;a=a.split(":");const f=[];for(;0<h&&a.length;)f.push(a.shift()),h--;return a.length&&f.push(a.join(":")),f}function P(a){c.setTimeout(()=>{throw a},0)}function y(){var a=H;let h=null;return a.g&&(h=a.g,a.g=a.g.next,a.g||(a.h=null),h.next=null),h}class ne{constructor(){this.h=this.g=null}add(h,f){const _=_e.get();_.set(h,f),this.h?this.h.next=_:this.g=_,this.h=_}}var _e=new N(()=>new Qe,a=>a.reset());class Qe{constructor(){this.next=this.g=this.h=null}set(h,f){this.h=h,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let ye,fe=!1,H=new ne,J=()=>{const a=c.Promise.resolve(void 0);ye=()=>{a.then(oe)}};var oe=()=>{for(var a;a=y();){try{a.h.call(a.g)}catch(f){P(f)}var h=_e;h.j(a),100>h.h&&(h.h++,a.next=h.g,h.g=a)}fe=!1};function Re(){this.s=this.s,this.C=this.C}Re.prototype.s=!1,Re.prototype.ma=function(){this.s||(this.s=!0,this.N())},Re.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Te(a,h){this.type=a,this.g=this.target=h,this.defaultPrevented=!1}Te.prototype.h=function(){this.defaultPrevented=!0};var Ht=(function(){if(!c.addEventListener||!Object.defineProperty)return!1;var a=!1,h=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const f=()=>{};c.addEventListener("test",f,h),c.removeEventListener("test",f,h)}catch{}return a})();function Dt(a,h){if(Te.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var f=this.type=a.type,_=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=h,h=a.relatedTarget){if(O){e:{try{D(h.nodeName);var C=!0;break e}catch{}C=!1}C||(h=null)}}else f=="mouseover"?h=a.fromElement:f=="mouseout"&&(h=a.toElement);this.relatedTarget=h,_?(this.clientX=_.clientX!==void 0?_.clientX:_.pageX,this.clientY=_.clientY!==void 0?_.clientY:_.pageY,this.screenX=_.screenX||0,this.screenY=_.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:Is[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&Dt.aa.h.call(this)}}I(Dt,Te);var Is={2:"touch",3:"pen",4:"mouse"};Dt.prototype.h=function(){Dt.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var mn="closure_listenable_"+(1e6*Math.random()|0),br=0;function xr(a,h,f,_,C){this.listener=a,this.proxy=null,this.src=h,this.type=f,this.capture=!!_,this.ha=C,this.key=++br,this.da=this.fa=!1}function pn(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Vt(a){this.src=a,this.g={},this.h=0}Vt.prototype.add=function(a,h,f,_,C){var V=a.toString();a=this.g[V],a||(a=this.g[V]=[],this.h++);var G=U(a,h,_,C);return-1<G?(h=a[G],f||(h.fa=!1)):(h=new xr(h,this.src,V,!!_,C),h.fa=f,a.push(h)),h};function Qt(a,h){var f=h.type;if(f in a.g){var _=a.g[f],C=Array.prototype.indexOf.call(_,h,void 0),V;(V=0<=C)&&Array.prototype.splice.call(_,C,1),V&&(pn(h),a.g[f].length==0&&(delete a.g[f],a.h--))}}function U(a,h,f,_){for(var C=0;C<a.length;++C){var V=a[C];if(!V.da&&V.listener==h&&V.capture==!!f&&V.ha==_)return C}return-1}var te="closure_lm_"+(1e6*Math.random()|0),me={};function Le(a,h,f,_,C){if(Array.isArray(h)){for(var V=0;V<h.length;V++)Le(a,h[V],f,_,C);return null}return f=Es(f),a&&a[mn]?a.K(h,f,u(_)?!!_.capture:!1,C):at(a,h,f,!1,_,C)}function at(a,h,f,_,C,V){if(!h)throw Error("Invalid event type");var G=u(C)?!!C.capture:!!C,Ie=we(a);if(Ie||(a[te]=Ie=new Vt(a)),f=Ie.add(h,f,_,G,V),f.proxy)return f;if(_=St(),f.proxy=_,_.src=a,_.listener=f,a.addEventListener)Ht||(C=G),C===void 0&&(C=!1),a.addEventListener(h.toString(),_,C);else if(a.attachEvent)a.attachEvent(F(h.toString()),_);else if(a.addListener&&a.removeListener)a.addListener(_);else throw Error("addEventListener and attachEvent are unavailable.");return f}function St(){function a(f){return h.call(a.src,a.listener,f)}const h=W;return a}function vt(a,h,f,_,C){if(Array.isArray(h))for(var V=0;V<h.length;V++)vt(a,h[V],f,_,C);else _=u(_)?!!_.capture:!!_,f=Es(f),a&&a[mn]?(a=a.i,h=String(h).toString(),h in a.g&&(V=a.g[h],f=U(V,f,_,C),-1<f&&(pn(V[f]),Array.prototype.splice.call(V,f,1),V.length==0&&(delete a.g[h],a.h--)))):a&&(a=we(a))&&(h=a.g[h.toString()],a=-1,h&&(a=U(h,f,_,C)),(f=-1<a?h[a]:null)&&wt(f))}function wt(a){if(typeof a!="number"&&a&&!a.da){var h=a.src;if(h&&h[mn])Qt(h.i,a);else{var f=a.type,_=a.proxy;h.removeEventListener?h.removeEventListener(f,_,a.capture):h.detachEvent?h.detachEvent(F(f),_):h.addListener&&h.removeListener&&h.removeListener(_),(f=we(h))?(Qt(f,a),f.h==0&&(f.src=null,h[te]=null)):pn(a)}}}function F(a){return a in me?me[a]:me[a]="on"+a}function W(a,h){if(a.da)a=!0;else{h=new Dt(h,this);var f=a.listener,_=a.ha||a.src;a.fa&&wt(a),a=f.call(_,h)}return a}function we(a){return a=a[te],a instanceof Vt?a:null}var ze="__closure_events_fn_"+(1e9*Math.random()>>>0);function Es(a){return typeof a=="function"?a:(a[ze]||(a[ze]=function(h){return a.handleEvent(h)}),a[ze])}function Xe(){Re.call(this),this.i=new Vt(this),this.M=this,this.F=null}I(Xe,Re),Xe.prototype[mn]=!0,Xe.prototype.removeEventListener=function(a,h,f,_){vt(this,a,h,f,_)};function ct(a,h){var f,_=a.F;if(_)for(f=[];_;_=_.F)f.push(_);if(a=a.M,_=h.type||h,typeof h=="string")h=new Te(h,a);else if(h instanceof Te)h.target=h.target||a;else{var C=h;h=new Te(_,a),R(h,C)}if(C=!0,f)for(var V=f.length-1;0<=V;V--){var G=h.g=f[V];C=Ki(G,_,!0,h)&&C}if(G=h.g=a,C=Ki(G,_,!0,h)&&C,C=Ki(G,_,!1,h)&&C,f)for(V=0;V<f.length;V++)G=h.g=f[V],C=Ki(G,_,!1,h)&&C}Xe.prototype.N=function(){if(Xe.aa.N.call(this),this.i){var a=this.i,h;for(h in a.g){for(var f=a.g[h],_=0;_<f.length;_++)pn(f[_]);delete a.g[h],a.h--}}this.F=null},Xe.prototype.K=function(a,h,f,_){return this.i.add(String(a),h,!1,f,_)},Xe.prototype.L=function(a,h,f,_){return this.i.add(String(a),h,!0,f,_)};function Ki(a,h,f,_){if(h=a.i.g[String(h)],!h)return!0;h=h.concat();for(var C=!0,V=0;V<h.length;++V){var G=h[V];if(G&&!G.da&&G.capture==f){var Ie=G.listener,Je=G.ha||G.src;G.fa&&Qt(a.i,G),C=Ie.call(Je,_)!==!1&&C}}return C&&!_.defaultPrevented}function Vu(a,h,f){if(typeof a=="function")f&&(a=g(a,f));else if(a&&typeof a.handleEvent=="function")a=g(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(h)?-1:c.setTimeout(a,h||0)}function Ou(a){a.g=Vu(()=>{a.g=null,a.i&&(a.i=!1,Ou(a))},a.l);const h=a.h;a.h=null,a.m.apply(null,h)}class F_ extends Re{constructor(h,f){super(),this.m=h,this.l=f,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:Ou(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ts(a){Re.call(this),this.h=a,this.g={}}I(Ts,Re);var Mu=[];function Lu(a){z(a.g,function(h,f){this.g.hasOwnProperty(f)&&wt(h)},a),a.g={}}Ts.prototype.N=function(){Ts.aa.N.call(this),Lu(this)},Ts.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Oa=c.JSON.stringify,U_=c.JSON.parse,B_=class{stringify(a){return c.JSON.stringify(a,void 0)}parse(a){return c.JSON.parse(a,void 0)}};function Ma(){}Ma.prototype.h=null;function ju(a){return a.h||(a.h=a.i())}function Fu(){}var bs={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function La(){Te.call(this,"d")}I(La,Te);function ja(){Te.call(this,"c")}I(ja,Te);var Hn={},Uu=null;function Wi(){return Uu=Uu||new Xe}Hn.La="serverreachability";function Bu(a){Te.call(this,Hn.La,a)}I(Bu,Te);function xs(a){const h=Wi();ct(h,new Bu(h))}Hn.STAT_EVENT="statevent";function $u(a,h){Te.call(this,Hn.STAT_EVENT,a),this.stat=h}I($u,Te);function lt(a){const h=Wi();ct(h,new $u(h,a))}Hn.Ma="timingevent";function qu(a,h){Te.call(this,Hn.Ma,a),this.size=h}I(qu,Te);function As(a,h){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){a()},h)}function Rs(){this.g=!0}Rs.prototype.xa=function(){this.g=!1};function $_(a,h,f,_,C,V){a.info(function(){if(a.g)if(V)for(var G="",Ie=V.split("&"),Je=0;Je<Ie.length;Je++){var de=Ie[Je].split("=");if(1<de.length){var Ze=de[0];de=de[1];var et=Ze.split("_");G=2<=et.length&&et[1]=="type"?G+(Ze+"="+de+"&"):G+(Ze+"=redacted&")}}else G=null;else G=V;return"XMLHTTP REQ ("+_+") [attempt "+C+"]: "+h+`
`+f+`
`+G})}function q_(a,h,f,_,C,V,G){a.info(function(){return"XMLHTTP RESP ("+_+") [ attempt "+C+"]: "+h+`
`+f+`
`+V+" "+G})}function Ar(a,h,f,_){a.info(function(){return"XMLHTTP TEXT ("+h+"): "+G_(a,f)+(_?" "+_:"")})}function z_(a,h){a.info(function(){return"TIMEOUT: "+h})}Rs.prototype.info=function(){};function G_(a,h){if(!a.g)return h;if(!h)return null;try{var f=JSON.parse(h);if(f){for(a=0;a<f.length;a++)if(Array.isArray(f[a])){var _=f[a];if(!(2>_.length)){var C=_[1];if(Array.isArray(C)&&!(1>C.length)){var V=C[0];if(V!="noop"&&V!="stop"&&V!="close")for(var G=1;G<C.length;G++)C[G]=""}}}}return Oa(f)}catch{return h}}var Hi={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},zu={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Fa;function Qi(){}I(Qi,Ma),Qi.prototype.g=function(){return new XMLHttpRequest},Qi.prototype.i=function(){return{}},Fa=new Qi;function gn(a,h,f,_){this.j=a,this.i=h,this.l=f,this.R=_||1,this.U=new Ts(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Gu}function Gu(){this.i=null,this.g="",this.h=!1}var Ku={},Ua={};function Ba(a,h,f){a.L=1,a.v=Zi(Jt(h)),a.m=f,a.P=!0,Wu(a,null)}function Wu(a,h){a.F=Date.now(),Ji(a),a.A=Jt(a.v);var f=a.A,_=a.R;Array.isArray(_)||(_=[String(_)]),ah(f.i,"t",_),a.C=0,f=a.j.J,a.h=new Gu,a.g=xh(a.j,f?h:null,!a.m),0<a.O&&(a.M=new F_(g(a.Y,a,a.g),a.O)),h=a.U,f=a.g,_=a.ca;var C="readystatechange";Array.isArray(C)||(C&&(Mu[0]=C.toString()),C=Mu);for(var V=0;V<C.length;V++){var G=Le(f,C[V],_||h.handleEvent,!1,h.h||h);if(!G)break;h.g[G.key]=G}h=a.H?w(a.H):{},a.m?(a.u||(a.u="POST"),h["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,h)):(a.u="GET",a.g.ea(a.A,a.u,null,h)),xs(),$_(a.i,a.u,a.A,a.l,a.R,a.m)}gn.prototype.ca=function(a){a=a.target;const h=this.M;h&&Yt(a)==3?h.j():this.Y(a)},gn.prototype.Y=function(a){try{if(a==this.g)e:{const et=Yt(this.g);var h=this.g.Ba();const Pr=this.g.Z();if(!(3>et)&&(et!=3||this.g&&(this.h.h||this.g.oa()||mh(this.g)))){this.J||et!=4||h==7||(h==8||0>=Pr?xs(3):xs(2)),$a(this);var f=this.g.Z();this.X=f;t:if(Hu(this)){var _=mh(this.g);a="";var C=_.length,V=Yt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Qn(this),Ss(this);var G="";break t}this.h.i=new c.TextDecoder}for(h=0;h<C;h++)this.h.h=!0,a+=this.h.i.decode(_[h],{stream:!(V&&h==C-1)});_.length=0,this.h.g+=a,this.C=0,G=this.h.g}else G=this.g.oa();if(this.o=f==200,q_(this.i,this.u,this.A,this.l,this.R,et,f),this.o){if(this.T&&!this.K){t:{if(this.g){var Ie,Je=this.g;if((Ie=Je.g?Je.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!M(Ie)){var de=Ie;break t}}de=null}if(f=de)Ar(this.i,this.l,f,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,qa(this,f);else{this.o=!1,this.s=3,lt(12),Qn(this),Ss(this);break e}}if(this.P){f=!0;let Pt;for(;!this.J&&this.C<G.length;)if(Pt=K_(this,G),Pt==Ua){et==4&&(this.s=4,lt(14),f=!1),Ar(this.i,this.l,null,"[Incomplete Response]");break}else if(Pt==Ku){this.s=4,lt(15),Ar(this.i,this.l,G,"[Invalid Chunk]"),f=!1;break}else Ar(this.i,this.l,Pt,null),qa(this,Pt);if(Hu(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),et!=4||G.length!=0||this.h.h||(this.s=1,lt(16),f=!1),this.o=this.o&&f,!f)Ar(this.i,this.l,G,"[Invalid Chunked Response]"),Qn(this),Ss(this);else if(0<G.length&&!this.W){this.W=!0;var Ze=this.j;Ze.g==this&&Ze.ba&&!Ze.M&&(Ze.j.info("Great, no buffering proxy detected. Bytes received: "+G.length),Qa(Ze),Ze.M=!0,lt(11))}}else Ar(this.i,this.l,G,null),qa(this,G);et==4&&Qn(this),this.o&&!this.J&&(et==4?Ih(this.j,this):(this.o=!1,Ji(this)))}else ly(this.g),f==400&&0<G.indexOf("Unknown SID")?(this.s=3,lt(12)):(this.s=0,lt(13)),Qn(this),Ss(this)}}}catch{}finally{}};function Hu(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function K_(a,h){var f=a.C,_=h.indexOf(`
`,f);return _==-1?Ua:(f=Number(h.substring(f,_)),isNaN(f)?Ku:(_+=1,_+f>h.length?Ua:(h=h.slice(_,_+f),a.C=_+f,h)))}gn.prototype.cancel=function(){this.J=!0,Qn(this)};function Ji(a){a.S=Date.now()+a.I,Qu(a,a.I)}function Qu(a,h){if(a.B!=null)throw Error("WatchDog timer not null");a.B=As(g(a.ba,a),h)}function $a(a){a.B&&(c.clearTimeout(a.B),a.B=null)}gn.prototype.ba=function(){this.B=null;const a=Date.now();0<=a-this.S?(z_(this.i,this.A),this.L!=2&&(xs(),lt(17)),Qn(this),this.s=2,Ss(this)):Qu(this,this.S-a)};function Ss(a){a.j.G==0||a.J||Ih(a.j,a)}function Qn(a){$a(a);var h=a.M;h&&typeof h.ma=="function"&&h.ma(),a.M=null,Lu(a.U),a.g&&(h=a.g,a.g=null,h.abort(),h.ma())}function qa(a,h){try{var f=a.j;if(f.G!=0&&(f.g==a||za(f.h,a))){if(!a.K&&za(f.h,a)&&f.G==3){try{var _=f.Da.g.parse(h)}catch{_=null}if(Array.isArray(_)&&_.length==3){var C=_;if(C[0]==0){e:if(!f.u){if(f.g)if(f.g.F+3e3<a.F)io(f),ro(f);else break e;Ha(f),lt(18)}}else f.za=C[1],0<f.za-f.T&&37500>C[2]&&f.F&&f.v==0&&!f.C&&(f.C=As(g(f.Za,f),6e3));if(1>=Xu(f.h)&&f.ca){try{f.ca()}catch{}f.ca=void 0}}else Yn(f,11)}else if((a.K||f.g==a)&&io(f),!M(h))for(C=f.Da.g.parse(h),h=0;h<C.length;h++){let de=C[h];if(f.T=de[0],de=de[1],f.G==2)if(de[0]=="c"){f.K=de[1],f.ia=de[2];const Ze=de[3];Ze!=null&&(f.la=Ze,f.j.info("VER="+f.la));const et=de[4];et!=null&&(f.Aa=et,f.j.info("SVER="+f.Aa));const Pr=de[5];Pr!=null&&typeof Pr=="number"&&0<Pr&&(_=1.5*Pr,f.L=_,f.j.info("backChannelRequestTimeoutMs_="+_)),_=f;const Pt=a.g;if(Pt){const ao=Pt.g?Pt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(ao){var V=_.h;V.g||ao.indexOf("spdy")==-1&&ao.indexOf("quic")==-1&&ao.indexOf("h2")==-1||(V.j=V.l,V.g=new Set,V.h&&(Ga(V,V.h),V.h=null))}if(_.D){const Ja=Pt.g?Pt.g.getResponseHeader("X-HTTP-Session-Id"):null;Ja&&(_.ya=Ja,xe(_.I,_.D,Ja))}}f.G=3,f.l&&f.l.ua(),f.ba&&(f.R=Date.now()-a.F,f.j.info("Handshake RTT: "+f.R+"ms")),_=f;var G=a;if(_.qa=bh(_,_.J?_.ia:null,_.W),G.K){Zu(_.h,G);var Ie=G,Je=_.L;Je&&(Ie.I=Je),Ie.B&&($a(Ie),Ji(Ie)),_.g=G}else vh(_);0<f.i.length&&so(f)}else de[0]!="stop"&&de[0]!="close"||Yn(f,7);else f.G==3&&(de[0]=="stop"||de[0]=="close"?de[0]=="stop"?Yn(f,7):Wa(f):de[0]!="noop"&&f.l&&f.l.ta(de),f.v=0)}}xs(4)}catch{}}var W_=class{constructor(a,h){this.g=a,this.map=h}};function Ju(a){this.l=a||10,c.PerformanceNavigationTiming?(a=c.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Yu(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Xu(a){return a.h?1:a.g?a.g.size:0}function za(a,h){return a.h?a.h==h:a.g?a.g.has(h):!1}function Ga(a,h){a.g?a.g.add(h):a.h=h}function Zu(a,h){a.h&&a.h==h?a.h=null:a.g&&a.g.has(h)&&a.g.delete(h)}Ju.prototype.cancel=function(){if(this.i=eh(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function eh(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let h=a.i;for(const f of a.g.values())h=h.concat(f.D);return h}return A(a.i)}function H_(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(l(a)){for(var h=[],f=a.length,_=0;_<f;_++)h.push(a[_]);return h}h=[],f=0;for(_ in a)h[f++]=a[_];return h}function Q_(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(l(a)||typeof a=="string"){var h=[];a=a.length;for(var f=0;f<a;f++)h.push(f);return h}h=[],f=0;for(const _ in a)h[f++]=_;return h}}}function th(a,h){if(a.forEach&&typeof a.forEach=="function")a.forEach(h,void 0);else if(l(a)||typeof a=="string")Array.prototype.forEach.call(a,h,void 0);else for(var f=Q_(a),_=H_(a),C=_.length,V=0;V<C;V++)h.call(void 0,_[V],f&&f[V],a)}var nh=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function J_(a,h){if(a){a=a.split("&");for(var f=0;f<a.length;f++){var _=a[f].indexOf("="),C=null;if(0<=_){var V=a[f].substring(0,_);C=a[f].substring(_+1)}else V=a[f];h(V,C?decodeURIComponent(C.replace(/\+/g," ")):"")}}}function Jn(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof Jn){this.h=a.h,Yi(this,a.j),this.o=a.o,this.g=a.g,Xi(this,a.s),this.l=a.l;var h=a.i,f=new Ns;f.i=h.i,h.g&&(f.g=new Map(h.g),f.h=h.h),rh(this,f),this.m=a.m}else a&&(h=String(a).match(nh))?(this.h=!1,Yi(this,h[1]||"",!0),this.o=Ps(h[2]||""),this.g=Ps(h[3]||"",!0),Xi(this,h[4]),this.l=Ps(h[5]||"",!0),rh(this,h[6]||"",!0),this.m=Ps(h[7]||"")):(this.h=!1,this.i=new Ns(null,this.h))}Jn.prototype.toString=function(){var a=[],h=this.j;h&&a.push(Cs(h,sh,!0),":");var f=this.g;return(f||h=="file")&&(a.push("//"),(h=this.o)&&a.push(Cs(h,sh,!0),"@"),a.push(encodeURIComponent(String(f)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.s,f!=null&&a.push(":",String(f))),(f=this.l)&&(this.g&&f.charAt(0)!="/"&&a.push("/"),a.push(Cs(f,f.charAt(0)=="/"?Z_:X_,!0))),(f=this.i.toString())&&a.push("?",f),(f=this.m)&&a.push("#",Cs(f,ty)),a.join("")};function Jt(a){return new Jn(a)}function Yi(a,h,f){a.j=f?Ps(h,!0):h,a.j&&(a.j=a.j.replace(/:$/,""))}function Xi(a,h){if(h){if(h=Number(h),isNaN(h)||0>h)throw Error("Bad port number "+h);a.s=h}else a.s=null}function rh(a,h,f){h instanceof Ns?(a.i=h,ny(a.i,a.h)):(f||(h=Cs(h,ey)),a.i=new Ns(h,a.h))}function xe(a,h,f){a.i.set(h,f)}function Zi(a){return xe(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function Ps(a,h){return a?h?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Cs(a,h,f){return typeof a=="string"?(a=encodeURI(a).replace(h,Y_),f&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Y_(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var sh=/[#\/\?@]/g,X_=/[#\?:]/g,Z_=/[#\?]/g,ey=/[#\?@]/g,ty=/#/g;function Ns(a,h){this.h=this.g=null,this.i=a||null,this.j=!!h}function _n(a){a.g||(a.g=new Map,a.h=0,a.i&&J_(a.i,function(h,f){a.add(decodeURIComponent(h.replace(/\+/g," ")),f)}))}n=Ns.prototype,n.add=function(a,h){_n(this),this.i=null,a=Rr(this,a);var f=this.g.get(a);return f||this.g.set(a,f=[]),f.push(h),this.h+=1,this};function ih(a,h){_n(a),h=Rr(a,h),a.g.has(h)&&(a.i=null,a.h-=a.g.get(h).length,a.g.delete(h))}function oh(a,h){return _n(a),h=Rr(a,h),a.g.has(h)}n.forEach=function(a,h){_n(this),this.g.forEach(function(f,_){f.forEach(function(C){a.call(h,C,_,this)},this)},this)},n.na=function(){_n(this);const a=Array.from(this.g.values()),h=Array.from(this.g.keys()),f=[];for(let _=0;_<h.length;_++){const C=a[_];for(let V=0;V<C.length;V++)f.push(h[_])}return f},n.V=function(a){_n(this);let h=[];if(typeof a=="string")oh(this,a)&&(h=h.concat(this.g.get(Rr(this,a))));else{a=Array.from(this.g.values());for(let f=0;f<a.length;f++)h=h.concat(a[f])}return h},n.set=function(a,h){return _n(this),this.i=null,a=Rr(this,a),oh(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[h]),this.h+=1,this},n.get=function(a,h){return a?(a=this.V(a),0<a.length?String(a[0]):h):h};function ah(a,h,f){ih(a,h),0<f.length&&(a.i=null,a.g.set(Rr(a,h),A(f)),a.h+=f.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],h=Array.from(this.g.keys());for(var f=0;f<h.length;f++){var _=h[f];const V=encodeURIComponent(String(_)),G=this.V(_);for(_=0;_<G.length;_++){var C=V;G[_]!==""&&(C+="="+encodeURIComponent(String(G[_]))),a.push(C)}}return this.i=a.join("&")};function Rr(a,h){return h=String(h),a.j&&(h=h.toLowerCase()),h}function ny(a,h){h&&!a.j&&(_n(a),a.i=null,a.g.forEach(function(f,_){var C=_.toLowerCase();_!=C&&(ih(this,_),ah(this,C,f))},a)),a.j=h}function ry(a,h){const f=new Rs;if(c.Image){const _=new Image;_.onload=v(yn,f,"TestLoadImage: loaded",!0,h,_),_.onerror=v(yn,f,"TestLoadImage: error",!1,h,_),_.onabort=v(yn,f,"TestLoadImage: abort",!1,h,_),_.ontimeout=v(yn,f,"TestLoadImage: timeout",!1,h,_),c.setTimeout(function(){_.ontimeout&&_.ontimeout()},1e4),_.src=a}else h(!1)}function sy(a,h){const f=new Rs,_=new AbortController,C=setTimeout(()=>{_.abort(),yn(f,"TestPingServer: timeout",!1,h)},1e4);fetch(a,{signal:_.signal}).then(V=>{clearTimeout(C),V.ok?yn(f,"TestPingServer: ok",!0,h):yn(f,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(C),yn(f,"TestPingServer: error",!1,h)})}function yn(a,h,f,_,C){try{C&&(C.onload=null,C.onerror=null,C.onabort=null,C.ontimeout=null),_(f)}catch{}}function iy(){this.g=new B_}function oy(a,h,f){const _=f||"";try{th(a,function(C,V){let G=C;u(C)&&(G=Oa(C)),h.push(_+V+"="+encodeURIComponent(G))})}catch(C){throw h.push(_+"type="+encodeURIComponent("_badmap")),C}}function eo(a){this.l=a.Ub||null,this.j=a.eb||!1}I(eo,Ma),eo.prototype.g=function(){return new to(this.l,this.j)},eo.prototype.i=(function(a){return function(){return a}})({});function to(a,h){Xe.call(this),this.D=a,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}I(to,Xe),n=to.prototype,n.open=function(a,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=h,this.readyState=1,Ds(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const h={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(h.body=a),(this.D||c).fetch(new Request(this.A,h)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,ks(this)),this.readyState=0},n.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,Ds(this)),this.g&&(this.readyState=3,Ds(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;ch(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function ch(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}n.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var h=a.value?a.value:new Uint8Array(0);(h=this.v.decode(h,{stream:!a.done}))&&(this.response=this.responseText+=h)}a.done?ks(this):Ds(this),this.readyState==3&&ch(this)}},n.Ra=function(a){this.g&&(this.response=this.responseText=a,ks(this))},n.Qa=function(a){this.g&&(this.response=a,ks(this))},n.ga=function(){this.g&&ks(this)};function ks(a){a.readyState=4,a.l=null,a.j=null,a.v=null,Ds(a)}n.setRequestHeader=function(a,h){this.u.append(a,h)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],h=this.h.entries();for(var f=h.next();!f.done;)f=f.value,a.push(f[0]+": "+f[1]),f=h.next();return a.join(`\r
`)};function Ds(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(to.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function lh(a){let h="";return z(a,function(f,_){h+=_,h+=":",h+=f,h+=`\r
`}),h}function Ka(a,h,f){e:{for(_ in f){var _=!1;break e}_=!0}_||(f=lh(f),typeof a=="string"?f!=null&&encodeURIComponent(String(f)):xe(a,h,f))}function De(a){Xe.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}I(De,Xe);var ay=/^https?$/i,cy=["POST","PUT"];n=De.prototype,n.Ha=function(a){this.J=a},n.ea=function(a,h,f,_){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);h=h?h.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Fa.g(),this.v=this.o?ju(this.o):ju(Fa),this.g.onreadystatechange=g(this.Ea,this);try{this.B=!0,this.g.open(h,String(a),!0),this.B=!1}catch(V){uh(this,V);return}if(a=f||"",f=new Map(this.headers),_)if(Object.getPrototypeOf(_)===Object.prototype)for(var C in _)f.set(C,_[C]);else if(typeof _.keys=="function"&&typeof _.get=="function")for(const V of _.keys())f.set(V,_.get(V));else throw Error("Unknown input type for opt_headers: "+String(_));_=Array.from(f.keys()).find(V=>V.toLowerCase()=="content-type"),C=c.FormData&&a instanceof c.FormData,!(0<=Array.prototype.indexOf.call(cy,h,void 0))||_||C||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[V,G]of f)this.g.setRequestHeader(V,G);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{fh(this),this.u=!0,this.g.send(a),this.u=!1}catch(V){uh(this,V)}};function uh(a,h){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=h,a.m=5,hh(a),no(a)}function hh(a){a.A||(a.A=!0,ct(a,"complete"),ct(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,ct(this,"complete"),ct(this,"abort"),no(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),no(this,!0)),De.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?dh(this):this.bb())},n.bb=function(){dh(this)};function dh(a){if(a.h&&typeof o<"u"&&(!a.v[1]||Yt(a)!=4||a.Z()!=2)){if(a.u&&Yt(a)==4)Vu(a.Ea,0,a);else if(ct(a,"readystatechange"),Yt(a)==4){a.h=!1;try{const G=a.Z();e:switch(G){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var f;if(!(f=h)){var _;if(_=G===0){var C=String(a.D).match(nh)[1]||null;!C&&c.self&&c.self.location&&(C=c.self.location.protocol.slice(0,-1)),_=!ay.test(C?C.toLowerCase():"")}f=_}if(f)ct(a,"complete"),ct(a,"success");else{a.m=6;try{var V=2<Yt(a)?a.g.statusText:""}catch{V=""}a.l=V+" ["+a.Z()+"]",hh(a)}}finally{no(a)}}}}function no(a,h){if(a.g){fh(a);const f=a.g,_=a.v[0]?()=>{}:null;a.g=null,a.v=null,h||ct(a,"ready");try{f.onreadystatechange=_}catch{}}}function fh(a){a.I&&(c.clearTimeout(a.I),a.I=null)}n.isActive=function(){return!!this.g};function Yt(a){return a.g?a.g.readyState:0}n.Z=function(){try{return 2<Yt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(a){if(this.g){var h=this.g.responseText;return a&&h.indexOf(a)==0&&(h=h.substring(a.length)),U_(h)}};function mh(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function ly(a){const h={};a=(a.g&&2<=Yt(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let _=0;_<a.length;_++){if(M(a[_]))continue;var f=S(a[_]);const C=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();const V=h[C]||[];h[C]=V,V.push(f)}b(h,function(_){return _.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Vs(a,h,f){return f&&f.internalChannelParams&&f.internalChannelParams[a]||h}function ph(a){this.Aa=0,this.i=[],this.j=new Rs,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Vs("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Vs("baseRetryDelayMs",5e3,a),this.cb=Vs("retryDelaySeedMs",1e4,a),this.Wa=Vs("forwardChannelMaxRetries",2,a),this.wa=Vs("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new Ju(a&&a.concurrentRequestLimit),this.Da=new iy,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=ph.prototype,n.la=8,n.G=1,n.connect=function(a,h,f,_){lt(0),this.W=a,this.H=h||{},f&&_!==void 0&&(this.H.OSID=f,this.H.OAID=_),this.F=this.X,this.I=bh(this,null,this.W),so(this)};function Wa(a){if(gh(a),a.G==3){var h=a.U++,f=Jt(a.I);if(xe(f,"SID",a.K),xe(f,"RID",h),xe(f,"TYPE","terminate"),Os(a,f),h=new gn(a,a.j,h),h.L=2,h.v=Zi(Jt(f)),f=!1,c.navigator&&c.navigator.sendBeacon)try{f=c.navigator.sendBeacon(h.v.toString(),"")}catch{}!f&&c.Image&&(new Image().src=h.v,f=!0),f||(h.g=xh(h.j,null),h.g.ea(h.v)),h.F=Date.now(),Ji(h)}Th(a)}function ro(a){a.g&&(Qa(a),a.g.cancel(),a.g=null)}function gh(a){ro(a),a.u&&(c.clearTimeout(a.u),a.u=null),io(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&c.clearTimeout(a.s),a.s=null)}function so(a){if(!Yu(a.h)&&!a.s){a.s=!0;var h=a.Ga;ye||J(),fe||(ye(),fe=!0),H.add(h,a),a.B=0}}function uy(a,h){return Xu(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=h.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=As(g(a.Ga,a,h),Eh(a,a.B)),a.B++,!0)}n.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;const C=new gn(this,this.j,a);let V=this.o;if(this.S&&(V?(V=w(V),R(V,this.S)):V=this.S),this.m!==null||this.O||(C.H=V,V=null),this.P)e:{for(var h=0,f=0;f<this.i.length;f++){t:{var _=this.i[f];if("__data__"in _.map&&(_=_.map.__data__,typeof _=="string")){_=_.length;break t}_=void 0}if(_===void 0)break;if(h+=_,4096<h){h=f;break e}if(h===4096||f===this.i.length-1){h=f+1;break e}}h=1e3}else h=1e3;h=yh(this,C,h),f=Jt(this.I),xe(f,"RID",a),xe(f,"CVER",22),this.D&&xe(f,"X-HTTP-Session-Id",this.D),Os(this,f),V&&(this.O?h="headers="+encodeURIComponent(String(lh(V)))+"&"+h:this.m&&Ka(f,this.m,V)),Ga(this.h,C),this.Ua&&xe(f,"TYPE","init"),this.P?(xe(f,"$req",h),xe(f,"SID","null"),C.T=!0,Ba(C,f,null)):Ba(C,f,h),this.G=2}}else this.G==3&&(a?_h(this,a):this.i.length==0||Yu(this.h)||_h(this))};function _h(a,h){var f;h?f=h.l:f=a.U++;const _=Jt(a.I);xe(_,"SID",a.K),xe(_,"RID",f),xe(_,"AID",a.T),Os(a,_),a.m&&a.o&&Ka(_,a.m,a.o),f=new gn(a,a.j,f,a.B+1),a.m===null&&(f.H=a.o),h&&(a.i=h.D.concat(a.i)),h=yh(a,f,1e3),f.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),Ga(a.h,f),Ba(f,_,h)}function Os(a,h){a.H&&z(a.H,function(f,_){xe(h,_,f)}),a.l&&th({},function(f,_){xe(h,_,f)})}function yh(a,h,f){f=Math.min(a.i.length,f);var _=a.l?g(a.l.Na,a.l,a):null;e:{var C=a.i;let V=-1;for(;;){const G=["count="+f];V==-1?0<f?(V=C[0].g,G.push("ofs="+V)):V=0:G.push("ofs="+V);let Ie=!0;for(let Je=0;Je<f;Je++){let de=C[Je].g;const Ze=C[Je].map;if(de-=V,0>de)V=Math.max(0,C[Je].g-100),Ie=!1;else try{oy(Ze,G,"req"+de+"_")}catch{_&&_(Ze)}}if(Ie){_=G.join("&");break e}}}return a=a.i.splice(0,f),h.D=a,_}function vh(a){if(!a.g&&!a.u){a.Y=1;var h=a.Fa;ye||J(),fe||(ye(),fe=!0),H.add(h,a),a.v=0}}function Ha(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=As(g(a.Fa,a),Eh(a,a.v)),a.v++,!0)}n.Fa=function(){if(this.u=null,wh(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=As(g(this.ab,this),a)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,lt(10),ro(this),wh(this))};function Qa(a){a.A!=null&&(c.clearTimeout(a.A),a.A=null)}function wh(a){a.g=new gn(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var h=Jt(a.qa);xe(h,"RID","rpc"),xe(h,"SID",a.K),xe(h,"AID",a.T),xe(h,"CI",a.F?"0":"1"),!a.F&&a.ja&&xe(h,"TO",a.ja),xe(h,"TYPE","xmlhttp"),Os(a,h),a.m&&a.o&&Ka(h,a.m,a.o),a.L&&(a.g.I=a.L);var f=a.g;a=a.ia,f.L=1,f.v=Zi(Jt(h)),f.m=null,f.P=!0,Wu(f,a)}n.Za=function(){this.C!=null&&(this.C=null,ro(this),Ha(this),lt(19))};function io(a){a.C!=null&&(c.clearTimeout(a.C),a.C=null)}function Ih(a,h){var f=null;if(a.g==h){io(a),Qa(a),a.g=null;var _=2}else if(za(a.h,h))f=h.D,Zu(a.h,h),_=1;else return;if(a.G!=0){if(h.o)if(_==1){f=h.m?h.m.length:0,h=Date.now()-h.F;var C=a.B;_=Wi(),ct(_,new qu(_,f)),so(a)}else vh(a);else if(C=h.s,C==3||C==0&&0<h.X||!(_==1&&uy(a,h)||_==2&&Ha(a)))switch(f&&0<f.length&&(h=a.h,h.i=h.i.concat(f)),C){case 1:Yn(a,5);break;case 4:Yn(a,10);break;case 3:Yn(a,6);break;default:Yn(a,2)}}}function Eh(a,h){let f=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(f*=2),f*h}function Yn(a,h){if(a.j.info("Error code "+h),h==2){var f=g(a.fb,a),_=a.Xa;const C=!_;_=new Jn(_||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||Yi(_,"https"),Zi(_),C?ry(_.toString(),f):sy(_.toString(),f)}else lt(2);a.G=0,a.l&&a.l.sa(h),Th(a),gh(a)}n.fb=function(a){a?(this.j.info("Successfully pinged google.com"),lt(2)):(this.j.info("Failed to ping google.com"),lt(1))};function Th(a){if(a.G=0,a.ka=[],a.l){const h=eh(a.h);(h.length!=0||a.i.length!=0)&&(T(a.ka,h),T(a.ka,a.i),a.h.i.length=0,A(a.i),a.i.length=0),a.l.ra()}}function bh(a,h,f){var _=f instanceof Jn?Jt(f):new Jn(f);if(_.g!="")h&&(_.g=h+"."+_.g),Xi(_,_.s);else{var C=c.location;_=C.protocol,h=h?h+"."+C.hostname:C.hostname,C=+C.port;var V=new Jn(null);_&&Yi(V,_),h&&(V.g=h),C&&Xi(V,C),f&&(V.l=f),_=V}return f=a.D,h=a.ya,f&&h&&xe(_,f,h),xe(_,"VER",a.la),Os(a,_),_}function xh(a,h,f){if(h&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return h=a.Ca&&!a.pa?new De(new eo({eb:f})):new De(a.pa),h.Ha(a.J),h}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Ah(){}n=Ah.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function oo(){}oo.prototype.g=function(a,h){return new It(a,h)};function It(a,h){Xe.call(this),this.g=new ph(h),this.l=a,this.h=h&&h.messageUrlParams||null,a=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(a?a["X-WebChannel-Content-Type"]=h.messageContentType:a={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.va&&(a?a["X-WebChannel-Client-Profile"]=h.va:a={"X-WebChannel-Client-Profile":h.va}),this.g.S=a,(a=h&&h.Sb)&&!M(a)&&(this.g.m=a),this.v=h&&h.supportsCrossDomainXhr||!1,this.u=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!M(h)&&(this.g.D=h,a=this.h,a!==null&&h in a&&(a=this.h,h in a&&delete a[h])),this.j=new Sr(this)}I(It,Xe),It.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},It.prototype.close=function(){Wa(this.g)},It.prototype.o=function(a){var h=this.g;if(typeof a=="string"){var f={};f.__data__=a,a=f}else this.u&&(f={},f.__data__=Oa(a),a=f);h.i.push(new W_(h.Ya++,a)),h.G==3&&so(h)},It.prototype.N=function(){this.g.l=null,delete this.j,Wa(this.g),delete this.g,It.aa.N.call(this)};function Rh(a){La.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var h=a.__sm__;if(h){e:{for(const f in h){a=f;break e}a=void 0}(this.i=a)&&(a=this.i,h=h!==null&&a in h?h[a]:void 0),this.data=h}else this.data=a}I(Rh,La);function Sh(){ja.call(this),this.status=1}I(Sh,ja);function Sr(a){this.g=a}I(Sr,Ah),Sr.prototype.ua=function(){ct(this.g,"a")},Sr.prototype.ta=function(a){ct(this.g,new Rh(a))},Sr.prototype.sa=function(a){ct(this.g,new Sh)},Sr.prototype.ra=function(){ct(this.g,"b")},oo.prototype.createWebChannel=oo.prototype.g,It.prototype.send=It.prototype.o,It.prototype.open=It.prototype.m,It.prototype.close=It.prototype.close,sp=function(){return new oo},rp=function(){return Wi()},np=Hn,Vc={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Hi.NO_ERROR=0,Hi.TIMEOUT=8,Hi.HTTP_ERROR=6,bo=Hi,zu.COMPLETE="complete",tp=zu,Fu.EventType=bs,bs.OPEN="a",bs.CLOSE="b",bs.ERROR="c",bs.MESSAGE="d",Xe.prototype.listen=Xe.prototype.K,Ks=Fu,De.prototype.listenOnce=De.prototype.L,De.prototype.getLastError=De.prototype.Ka,De.prototype.getLastErrorCode=De.prototype.Ba,De.prototype.getStatus=De.prototype.Z,De.prototype.getResponseJson=De.prototype.Oa,De.prototype.getResponseText=De.prototype.oa,De.prototype.send=De.prototype.ea,De.prototype.setWithCredentials=De.prototype.Ha,ep=De}).apply(typeof lo<"u"?lo:typeof self<"u"?self:typeof window<"u"?window:{});const md="@firebase/firestore";/**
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
 */class rt{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}rt.UNAUTHENTICATED=new rt(null),rt.GOOGLE_CREDENTIALS=new rt("google-credentials-uid"),rt.FIRST_PARTY=new rt("first-party-uid"),rt.MOCK_USER=new rt("mock-user");/**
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
 */let hs="10.14.0";/**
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
 */const dr=new dl("@firebase/firestore");function Mr(){return dr.logLevel}function B(n,...e){if(dr.logLevel<=ae.DEBUG){const t=e.map(bl);dr.debug(`Firestore (${hs}): ${n}`,...t)}}function Fe(n,...e){if(dr.logLevel<=ae.ERROR){const t=e.map(bl);dr.error(`Firestore (${hs}): ${n}`,...t)}}function fi(n,...e){if(dr.logLevel<=ae.WARN){const t=e.map(bl);dr.warn(`Firestore (${hs}): ${n}`,...t)}}function bl(n){if(typeof n=="string")return n;try{/**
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
 */function Y(n="Unexpected state"){const e=`FIRESTORE (${hs}) INTERNAL ASSERTION FAILED: `+n;throw Fe(e),new Error(e)}function X(n,e){n||Y()}function Q(n,e){return n}/**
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
 */const j={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class q extends Wt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class Ct{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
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
 */class iT{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class oT{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(rt.UNAUTHENTICATED)))}shutdown(){}}class aT{constructor(e){this.t=e,this.currentUser=rt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){X(this.o===void 0);let r=this.i;const s=l=>this.i!==r?(r=this.i,t(l)):Promise.resolve();let i=new Ct;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new Ct,e.enqueueRetryable((()=>s(this.currentUser)))};const o=()=>{const l=i;e.enqueueRetryable((async()=>{await l.promise,await s(this.currentUser)}))},c=l=>{B("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit((l=>c(l))),setTimeout((()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?c(l):(B("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Ct)}}),0),o()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(B("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(X(typeof r.accessToken=="string"),new iT(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return X(e===null||typeof e=="string"),new rt(e)}}class cT{constructor(e,t,r){this.l=e,this.h=t,this.P=r,this.type="FirstParty",this.user=rt.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);const e=this.T();return e&&this.I.set("Authorization",e),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}}class lT{constructor(e,t,r){this.l=e,this.h=t,this.P=r}getToken(){return Promise.resolve(new cT(this.l,this.h,this.P))}start(e,t){e.enqueueRetryable((()=>t(rt.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class uT{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class hT{constructor(e){this.A=e,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(e,t){X(this.o===void 0);const r=i=>{i.error!=null&&B("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.R;return this.R=i.token,B("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>r(i)))};const s=i=>{B("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.A.onInit((i=>s(i))),setTimeout((()=>{if(!this.appCheck){const i=this.A.getImmediate({optional:!0});i?s(i):B("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(X(typeof t.token=="string"),this.R=t.token,new uT(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function dT(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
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
 */class ip{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=Math.floor(256/e.length)*e.length;let r="";for(;r.length<20;){const s=dT(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<t&&(r+=e.charAt(s[i]%e.length))}return r}}function se(n,e){return n<e?-1:n>e?1:0}function Wr(n,e,t){return n.length===e.length&&n.every(((r,s)=>t(r,e[s])))}function op(n){return n+"\0"}/**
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
 */class Pe{constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new q(j.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new q(j.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<-62135596800)throw new q(j.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new q(j.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return Pe.fromMillis(Date.now())}static fromDate(e){return Pe.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor(1e6*(e-1e3*t));return new Pe(t,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?se(this.nanoseconds,e.nanoseconds):se(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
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
 */class ee{constructor(e){this.timestamp=e}static fromTimestamp(e){return new ee(e)}static min(){return new ee(new Pe(0,0))}static max(){return new ee(new Pe(253402300799,999999999))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */class mi{constructor(e,t,r){t===void 0?t=0:t>e.length&&Y(),r===void 0?r=e.length-t:r>e.length-t&&Y(),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return mi.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof mi?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let s=0;s<r;s++){const i=e.get(s),o=t.get(s);if(i<o)return-1;if(i>o)return 1}return e.length<t.length?-1:e.length>t.length?1:0}}class pe extends mi{construct(e,t,r){return new pe(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new q(j.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((s=>s.length>0)))}return new pe(t)}static emptyPath(){return new pe([])}}const fT=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Ce extends mi{construct(e,t,r){return new Ce(e,t,r)}static isValidIdentifier(e){return fT.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Ce.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new Ce(["__name__"])}static fromServerFormat(e){const t=[];let r="",s=0;const i=()=>{if(r.length===0)throw new q(j.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let o=!1;for(;s<e.length;){const c=e[s];if(c==="\\"){if(s+1===e.length)throw new q(j.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[s+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new q(j.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,s+=2}else c==="`"?(o=!o,s++):c!=="."||o?(r+=c,s++):(i(),s++)}if(i(),o)throw new q(j.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Ce(t)}static emptyPath(){return new Ce([])}}/**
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
 */class K{constructor(e){this.path=e}static fromPath(e){return new K(pe.fromString(e))}static fromName(e){return new K(pe.fromString(e).popFirst(5))}static empty(){return new K(pe.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&pe.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return pe.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new K(new pe(e.slice()))}}/**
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
 */class Go{constructor(e,t,r,s){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=s}}function Oc(n){return n.fields.find((e=>e.kind===2))}function tr(n){return n.fields.filter((e=>e.kind!==2))}Go.UNKNOWN_ID=-1;class xo{constructor(e,t){this.fieldPath=e,this.kind=t}}class pi{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new pi(0,xt.min())}}function ap(n,e){const t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,s=ee.fromTimestamp(r===1e9?new Pe(t+1,0):new Pe(t,r));return new xt(s,K.empty(),e)}function cp(n){return new xt(n.readTime,n.key,-1)}class xt{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new xt(ee.min(),K.empty(),-1)}static max(){return new xt(ee.max(),K.empty(),-1)}}function xl(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=K.comparator(n.documentKey,e.documentKey),t!==0?t:se(n.largestBatchId,e.largestBatchId))}/**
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
 */const lp="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class up{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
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
 */async function qn(n){if(n.code!==j.FAILED_PRECONDITION||n.message!==lp)throw n;B("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class pa{constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.V=new Ct,this.transaction.oncomplete=()=>{this.V.resolve()},this.transaction.onabort=()=>{t.error?this.V.reject(new Xs(e,t.error)):this.V.resolve()},this.transaction.onerror=r=>{const s=Al(r.target.error);this.V.reject(new Xs(e,s))}}static open(e,t,r,s){try{return new pa(t,e.transaction(s,r))}catch(i){throw new Xs(t,i)}}get m(){return this.V.promise}abort(e){e&&this.V.reject(e),this.aborted||(B("SimpleDb","Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}g(){const e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){const t=this.transaction.objectStore(e);return new pT(t)}}class On{constructor(e,t,r){this.name=e,this.version=t,this.p=r,On.S(Ke())===12.2&&Fe("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}static delete(e){return B("SimpleDb","Removing database:",e),nr(window.indexedDB.deleteDatabase(e)).toPromise()}static D(){if(!dm())return!1;if(On.v())return!0;const e=Ke(),t=On.S(e),r=0<t&&t<10,s=hp(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||r||i)}static v(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)===null||e===void 0?void 0:e.C)==="YES"}static F(e,t){return e.store(t)}static S(e){const t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),r=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(r)}async M(e){return this.db||(B("SimpleDb","Opening database:",this.name),this.db=await new Promise(((t,r)=>{const s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{const o=i.target.result;t(o)},s.onblocked=()=>{r(new Xs(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{const o=i.target.error;o.name==="VersionError"?r(new q(j.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?r(new q(j.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):r(new Xs(e,o))},s.onupgradeneeded=i=>{B("SimpleDb",'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);const o=i.target.result;this.p.O(o,s.transaction,i.oldVersion,this.version).next((()=>{B("SimpleDb","Database upgrade to version "+this.version+" complete")}))}}))),this.N&&(this.db.onversionchange=t=>this.N(t)),this.db}L(e){this.N=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,r,s){const i=t==="readonly";let o=0;for(;;){++o;try{this.db=await this.M(e);const c=pa.open(this.db,e,i?"readonly":"readwrite",r),l=s(c).next((u=>(c.g(),u))).catch((u=>(c.abort(u),k.reject(u)))).toPromise();return l.catch((()=>{})),await c.m,l}catch(c){const l=c,u=l.name!=="FirebaseError"&&o<3;if(B("SimpleDb","Transaction failed with error:",l.message,"Retrying:",u),this.close(),!u)return Promise.reject(l)}}}close(){this.db&&this.db.close(),this.db=void 0}}function hp(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}class mT{constructor(e){this.B=e,this.k=!1,this.q=null}get isDone(){return this.k}get K(){return this.q}set cursor(e){this.B=e}done(){this.k=!0}$(e){this.q=e}delete(){return nr(this.B.delete())}}class Xs extends q{constructor(e,t){super(j.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}}function zn(n){return n.name==="IndexedDbTransactionError"}class pT{constructor(e){this.store=e}put(e,t){let r;return t!==void 0?(B("SimpleDb","PUT",this.store.name,e,t),r=this.store.put(t,e)):(B("SimpleDb","PUT",this.store.name,"<auto-key>",e),r=this.store.put(e)),nr(r)}add(e){return B("SimpleDb","ADD",this.store.name,e,e),nr(this.store.add(e))}get(e){return nr(this.store.get(e)).next((t=>(t===void 0&&(t=null),B("SimpleDb","GET",this.store.name,e,t),t)))}delete(e){return B("SimpleDb","DELETE",this.store.name,e),nr(this.store.delete(e))}count(){return B("SimpleDb","COUNT",this.store.name),nr(this.store.count())}U(e,t){const r=this.options(e,t),s=r.index?this.store.index(r.index):this.store;if(typeof s.getAll=="function"){const i=s.getAll(r.range);return new k(((o,c)=>{i.onerror=l=>{c(l.target.error)},i.onsuccess=l=>{o(l.target.result)}}))}{const i=this.cursor(r),o=[];return this.W(i,((c,l)=>{o.push(l)})).next((()=>o))}}G(e,t){const r=this.store.getAll(e,t===null?void 0:t);return new k(((s,i)=>{r.onerror=o=>{i(o.target.error)},r.onsuccess=o=>{s(o.target.result)}}))}j(e,t){B("SimpleDb","DELETE ALL",this.store.name);const r=this.options(e,t);r.H=!1;const s=this.cursor(r);return this.W(s,((i,o,c)=>c.delete()))}J(e,t){let r;t?r=e:(r={},t=e);const s=this.cursor(r);return this.W(s,t)}Y(e){const t=this.cursor({});return new k(((r,s)=>{t.onerror=i=>{const o=Al(i.target.error);s(o)},t.onsuccess=i=>{const o=i.target.result;o?e(o.primaryKey,o.value).next((c=>{c?o.continue():r()})):r()}}))}W(e,t){const r=[];return new k(((s,i)=>{e.onerror=o=>{i(o.target.error)},e.onsuccess=o=>{const c=o.target.result;if(!c)return void s();const l=new mT(c),u=t(c.primaryKey,c.value,l);if(u instanceof k){const d=u.catch((p=>(l.done(),k.reject(p))));r.push(d)}l.isDone?s():l.K===null?c.continue():c.continue(l.K)}})).next((()=>k.waitFor(r)))}options(e,t){let r;return e!==void 0&&(typeof e=="string"?r=e:t=e),{index:r,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){const r=this.store.index(e.index);return e.H?r.openKeyCursor(e.range,t):r.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}}function nr(n){return new k(((e,t)=>{n.onsuccess=r=>{const s=r.target.result;e(s)},n.onerror=r=>{const s=Al(r.target.error);t(s)}}))}let pd=!1;function Al(n){const e=On.S(Ke());if(e>=12.2&&e<13){const t="An internal error was encountered in the Indexed Database server";if(n.message.indexOf(t)>=0){const r=new q("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return pd||(pd=!0,setTimeout((()=>{throw r}),0)),r}}return n}class gT{constructor(e,t){this.asyncQueue=e,this.Z=t,this.task=null}start(){this.X(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}X(e){B("IndexBackfiller",`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,(async()=>{this.task=null;try{B("IndexBackfiller",`Documents written: ${await this.Z.ee()}`)}catch(t){zn(t)?B("IndexBackfiller","Ignoring IndexedDB error during index backfill: ",t):await qn(t)}await this.X(6e4)}))}}class _T{constructor(e,t){this.localStore=e,this.persistence=t}async ee(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",(t=>this.te(t,e)))}te(e,t){const r=new Set;let s=t,i=!0;return k.doWhile((()=>i===!0&&s>0),(()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next((o=>{if(o!==null&&!r.has(o))return B("IndexBackfiller",`Processing collection: ${o}`),this.ne(e,o,s).next((c=>{s-=c,r.add(o)}));i=!1})))).next((()=>t-s))}ne(e,t,r){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next((s=>this.localStore.localDocuments.getNextDocuments(e,t,s,r).next((i=>{const o=i.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next((()=>this.re(s,i))).next((c=>(B("IndexBackfiller",`Updating offset: ${c}`),this.localStore.indexManager.updateCollectionGroup(e,t,c)))).next((()=>o.size))}))))}re(e,t){let r=e;return t.changes.forEach(((s,i)=>{const o=cp(i);xl(o,r)>0&&(r=o)})),new xt(r.readTime,r.documentKey,Math.max(t.batchId,e.largestBatchId))}}/**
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
 */class _t{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ie(r),this.se=r=>t.writeSequenceNumber(r))}ie(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.se&&this.se(e),e}}_t.oe=-1;function ga(n){return n==null}function gi(n){return n===0&&1/n==-1/0}function dp(n){return typeof n=="number"&&Number.isInteger(n)&&!gi(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */function dt(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=gd(e)),e=yT(n.get(t),e);return gd(e)}function yT(n,e){let t=e;const r=n.length;for(let s=0;s<r;s++){const i=n.charAt(s);switch(i){case"\0":t+="";break;case"":t+="";break;default:t+=i}}return t}function gd(n){return n+""}function Mt(n){const e=n.length;if(X(e>=2),e===2)return X(n.charAt(0)===""&&n.charAt(1)===""),pe.emptyPath();const t=e-2,r=[];let s="";for(let i=0;i<e;){const o=n.indexOf("",i);switch((o<0||o>t)&&Y(),n.charAt(o+1)){case"":const c=n.substring(i,o);let l;s.length===0?l=c:(s+=c,l=s,s=""),r.push(l);break;case"":s+=n.substring(i,o),s+="\0";break;case"":s+=n.substring(i,o+1);break;default:Y()}i=o+2}return new pe(r)}/**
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
 */const _d=["userId","batchId"];/**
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
 */function Ao(n,e){return[n,dt(e)]}function fp(n,e,t){return[n,dt(e),t]}const vT={},wT=["prefixPath","collectionGroup","readTime","documentId"],IT=["prefixPath","collectionGroup","documentId"],ET=["collectionGroup","readTime","prefixPath","documentId"],TT=["canonicalId","targetId"],bT=["targetId","path"],xT=["path","targetId"],AT=["collectionId","parent"],RT=["indexId","uid"],ST=["uid","sequenceNumber"],PT=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],CT=["indexId","uid","orderedDocumentKey"],NT=["userId","collectionPath","documentId"],kT=["userId","collectionPath","largestBatchId"],DT=["userId","collectionGroup","largestBatchId"],mp=["mutationQueues","mutations","documentMutations","remoteDocuments","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries"],VT=[...mp,"documentOverlays"],pp=["mutationQueues","mutations","documentMutations","remoteDocumentsV14","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries","documentOverlays"],gp=pp,Rl=[...gp,"indexConfiguration","indexState","indexEntries"],OT=Rl,MT=[...Rl,"globals"];/**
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
 */class Mc extends up{constructor(e,t){super(),this._e=e,this.currentSequenceNumber=t}}function We(n,e){const t=Q(n);return On.F(t._e,e)}/**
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
 */function yd(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Er(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function LT(n,e){const t=[];for(const r in n)Object.prototype.hasOwnProperty.call(n,r)&&t.push(e(n[r],r,n));return t}function _p(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */class be{constructor(e,t){this.comparator=e,this.root=t||Ye.EMPTY}insert(e,t){return new be(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Ye.BLACK,null,null))}remove(e){return new be(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Ye.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return t+r.left.size;s<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){const e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new uo(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new uo(this.root,e,this.comparator,!1)}getReverseIterator(){return new uo(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new uo(this.root,e,this.comparator,!0)}}class uo{constructor(e,t,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?r(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Ye{constructor(e,t,r,s,i){this.key=e,this.value=t,this.color=r??Ye.RED,this.left=s??Ye.EMPTY,this.right=i??Ye.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,s,i){return new Ye(e??this.key,t??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,r),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return Ye.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return Ye.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Ye.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Ye.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw Y();const e=this.left.check();if(e!==this.right.check())throw Y();return e+(this.isRed()?0:1)}}Ye.EMPTY=null,Ye.RED=!0,Ye.BLACK=!1;Ye.EMPTY=new class{constructor(){this.size=0}get key(){throw Y()}get value(){throw Y()}get color(){throw Y()}get left(){throw Y()}get right(){throw Y()}copy(e,t,r,s,i){return this}insert(e,t,r){return new Ye(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class ve{constructor(e){this.comparator=e,this.data=new be(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new vd(this.data.getIterator())}getIteratorFrom(e){return new vd(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof ve)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new ve(this.comparator);return t.data=e,t}}class vd{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}function Cr(n){return n.hasNext()?n.getNext():void 0}/**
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
 */class yt{constructor(e){this.fields=e,e.sort(Ce.comparator)}static empty(){return new yt([])}unionWith(e){let t=new ve(Ce.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new yt(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Wr(this.fields,e.fields,((t,r)=>t.isEqual(r)))}}/**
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
 */class yp extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class Ue{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new yp("Invalid base64 string: "+i):i}})(e);return new Ue(t)}static fromUint8Array(e){const t=(function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i})(e);return new Ue(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return se(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Ue.EMPTY_BYTE_STRING=new Ue("");const jT=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function an(n){if(X(!!n),typeof n=="string"){let e=0;const t=jT.exec(n);if(X(!!t),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Se(n.seconds),nanos:Se(n.nanos)}}function Se(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function jn(n){return typeof n=="string"?Ue.fromBase64String(n):Ue.fromUint8Array(n)}/**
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
 */function Sl(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="server_timestamp"}function Pl(n){const e=n.mapValue.fields.__previous_value__;return Sl(e)?Pl(e):e}function _i(n){const e=an(n.mapValue.fields.__local_write_time__.timestampValue);return new Pe(e.seconds,e.nanos)}/**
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
 */class FT{constructor(e,t,r,s,i,o,c,l,u){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=u}}class fr{constructor(e,t){this.projectId=e,this.database=t||"(default)"}static empty(){return new fr("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof fr&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const Cn={mapValue:{fields:{__type__:{stringValue:"__max__"}}}},Ro={nullValue:"NULL_VALUE"};function mr(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Sl(n)?4:vp(n)?9007199254740991:_a(n)?10:11:Y()}function zt(n,e){if(n===e)return!0;const t=mr(n);if(t!==mr(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return _i(n).isEqual(_i(e));case 3:return(function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=an(s.timestampValue),c=an(i.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(s,i){return jn(s.bytesValue).isEqual(jn(i.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(s,i){return Se(s.geoPointValue.latitude)===Se(i.geoPointValue.latitude)&&Se(s.geoPointValue.longitude)===Se(i.geoPointValue.longitude)})(n,e);case 2:return(function(s,i){if("integerValue"in s&&"integerValue"in i)return Se(s.integerValue)===Se(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=Se(s.doubleValue),c=Se(i.doubleValue);return o===c?gi(o)===gi(c):isNaN(o)&&isNaN(c)}return!1})(n,e);case 9:return Wr(n.arrayValue.values||[],e.arrayValue.values||[],zt);case 10:case 11:return(function(s,i){const o=s.mapValue.fields||{},c=i.mapValue.fields||{};if(yd(o)!==yd(c))return!1;for(const l in o)if(o.hasOwnProperty(l)&&(c[l]===void 0||!zt(o[l],c[l])))return!1;return!0})(n,e);default:return Y()}}function yi(n,e){return(n.values||[]).find((t=>zt(t,e)))!==void 0}function Fn(n,e){if(n===e)return 0;const t=mr(n),r=mr(e);if(t!==r)return se(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return se(n.booleanValue,e.booleanValue);case 2:return(function(i,o){const c=Se(i.integerValue||i.doubleValue),l=Se(o.integerValue||o.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1})(n,e);case 3:return wd(n.timestampValue,e.timestampValue);case 4:return wd(_i(n),_i(e));case 5:return se(n.stringValue,e.stringValue);case 6:return(function(i,o){const c=jn(i),l=jn(o);return c.compareTo(l)})(n.bytesValue,e.bytesValue);case 7:return(function(i,o){const c=i.split("/"),l=o.split("/");for(let u=0;u<c.length&&u<l.length;u++){const d=se(c[u],l[u]);if(d!==0)return d}return se(c.length,l.length)})(n.referenceValue,e.referenceValue);case 8:return(function(i,o){const c=se(Se(i.latitude),Se(o.latitude));return c!==0?c:se(Se(i.longitude),Se(o.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Id(n.arrayValue,e.arrayValue);case 10:return(function(i,o){var c,l,u,d;const p=i.fields||{},g=o.fields||{},v=(c=p.value)===null||c===void 0?void 0:c.arrayValue,I=(l=g.value)===null||l===void 0?void 0:l.arrayValue,A=se(((u=v==null?void 0:v.values)===null||u===void 0?void 0:u.length)||0,((d=I==null?void 0:I.values)===null||d===void 0?void 0:d.length)||0);return A!==0?A:Id(v,I)})(n.mapValue,e.mapValue);case 11:return(function(i,o){if(i===Cn.mapValue&&o===Cn.mapValue)return 0;if(i===Cn.mapValue)return 1;if(o===Cn.mapValue)return-1;const c=i.fields||{},l=Object.keys(c),u=o.fields||{},d=Object.keys(u);l.sort(),d.sort();for(let p=0;p<l.length&&p<d.length;++p){const g=se(l[p],d[p]);if(g!==0)return g;const v=Fn(c[l[p]],u[d[p]]);if(v!==0)return v}return se(l.length,d.length)})(n.mapValue,e.mapValue);default:throw Y()}}function wd(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return se(n,e);const t=an(n),r=an(e),s=se(t.seconds,r.seconds);return s!==0?s:se(t.nanos,r.nanos)}function Id(n,e){const t=n.values||[],r=e.values||[];for(let s=0;s<t.length&&s<r.length;++s){const i=Fn(t[s],r[s]);if(i)return i}return se(t.length,r.length)}function Hr(n){return Lc(n)}function Lc(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const r=an(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return jn(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return K.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",s=!0;for(const i of t.values||[])s?s=!1:r+=",",r+=Lc(i);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){const r=Object.keys(t.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${Lc(t.fields[o])}`;return s+"}"})(n.mapValue):Y()}function vi(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function jc(n){return!!n&&"integerValue"in n}function wi(n){return!!n&&"arrayValue"in n}function Ed(n){return!!n&&"nullValue"in n}function Td(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function So(n){return!!n&&"mapValue"in n}function _a(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="__vector__"}function Zs(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return Er(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=Zs(r))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Zs(n.arrayValue.values[t]);return e}return Object.assign({},n)}function vp(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}const wp={mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{}}}}};function UT(n){return"nullValue"in n?Ro:"booleanValue"in n?{booleanValue:!1}:"integerValue"in n||"doubleValue"in n?{doubleValue:NaN}:"timestampValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in n?{stringValue:""}:"bytesValue"in n?{bytesValue:""}:"referenceValue"in n?vi(fr.empty(),K.empty()):"geoPointValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in n?{arrayValue:{}}:"mapValue"in n?_a(n)?wp:{mapValue:{}}:Y()}function BT(n){return"nullValue"in n?{booleanValue:!1}:"booleanValue"in n?{doubleValue:NaN}:"integerValue"in n||"doubleValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in n?{stringValue:""}:"stringValue"in n?{bytesValue:""}:"bytesValue"in n?vi(fr.empty(),K.empty()):"referenceValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in n?{arrayValue:{}}:"arrayValue"in n?wp:"mapValue"in n?_a(n)?{mapValue:{}}:Cn:Y()}function bd(n,e){const t=Fn(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?-1:!n.inclusive&&e.inclusive?1:0}function xd(n,e){const t=Fn(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?1:!n.inclusive&&e.inclusive?-1:0}/**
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
 */class st{constructor(e){this.value=e}static empty(){return new st({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!So(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Zs(t)}setAll(e){let t=Ce.emptyPath(),r={},s=[];e.forEach(((o,c)=>{if(!t.isImmediateParentOf(c)){const l=this.getFieldsMap(t);this.applyChanges(l,r,s),r={},s=[],t=c.popLast()}o?r[c.lastSegment()]=Zs(o):s.push(c.lastSegment())}));const i=this.getFieldsMap(t);this.applyChanges(i,r,s)}delete(e){const t=this.field(e.popLast());So(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return zt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=t.mapValue.fields[e.get(r)];So(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,r){Er(t,((s,i)=>e[s]=i));for(const s of r)delete e[s]}clone(){return new st(Zs(this.value))}}function Ip(n){const e=[];return Er(n.fields,((t,r)=>{const s=new Ce([t]);if(So(r)){const i=Ip(r.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)})),new yt(e)}/**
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
 */class Ve{constructor(e,t,r,s,i,o,c){this.key=e,this.documentType=t,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=c}static newInvalidDocument(e){return new Ve(e,0,ee.min(),ee.min(),ee.min(),st.empty(),0)}static newFoundDocument(e,t,r,s){return new Ve(e,1,t,ee.min(),r,s,0)}static newNoDocument(e,t){return new Ve(e,2,t,ee.min(),ee.min(),st.empty(),0)}static newUnknownDocument(e,t){return new Ve(e,3,t,ee.min(),ee.min(),st.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ee.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=st.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=st.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ee.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Ve&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Ve(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class Qr{constructor(e,t){this.position=e,this.inclusive=t}}function Ad(n,e,t){let r=0;for(let s=0;s<n.position.length;s++){const i=e[s],o=n.position[s];if(i.field.isKeyField()?r=K.comparator(K.fromName(o.referenceValue),t.key):r=Fn(o,t.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function Rd(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!zt(n.position[t],e.position[t]))return!1;return!0}/**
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
 */class Ii{constructor(e,t="asc"){this.field=e,this.dir=t}}function $T(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */class Ep{}class le extends Ep{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new qT(e,t,r):t==="array-contains"?new KT(e,r):t==="in"?new Sp(e,r):t==="not-in"?new WT(e,r):t==="array-contains-any"?new HT(e,r):new le(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new zT(e,r):new GT(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&this.matchesComparison(Fn(t,this.value)):t!==null&&mr(this.value)===mr(t)&&this.matchesComparison(Fn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Y()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class ge extends Ep{constructor(e,t){super(),this.filters=e,this.op=t,this.ae=null}static create(e,t){return new ge(e,t)}matches(e){return Jr(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.ae}getFilters(){return Object.assign([],this.filters)}}function Jr(n){return n.op==="and"}function Fc(n){return n.op==="or"}function Cl(n){return Tp(n)&&Jr(n)}function Tp(n){for(const e of n.filters)if(e instanceof ge)return!1;return!0}function Uc(n){if(n instanceof le)return n.field.canonicalString()+n.op.toString()+Hr(n.value);if(Cl(n))return n.filters.map((e=>Uc(e))).join(",");{const e=n.filters.map((t=>Uc(t))).join(",");return`${n.op}(${e})`}}function bp(n,e){return n instanceof le?(function(r,s){return s instanceof le&&r.op===s.op&&r.field.isEqual(s.field)&&zt(r.value,s.value)})(n,e):n instanceof ge?(function(r,s){return s instanceof ge&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce(((i,o,c)=>i&&bp(o,s.filters[c])),!0):!1})(n,e):void Y()}function xp(n,e){const t=n.filters.concat(e);return ge.create(t,n.op)}function Ap(n){return n instanceof le?(function(t){return`${t.field.canonicalString()} ${t.op} ${Hr(t.value)}`})(n):n instanceof ge?(function(t){return t.op.toString()+" {"+t.getFilters().map(Ap).join(" ,")+"}"})(n):"Filter"}class qT extends le{constructor(e,t,r){super(e,t,r),this.key=K.fromName(r.referenceValue)}matches(e){const t=K.comparator(e.key,this.key);return this.matchesComparison(t)}}class zT extends le{constructor(e,t){super(e,"in",t),this.keys=Rp("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class GT extends le{constructor(e,t){super(e,"not-in",t),this.keys=Rp("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function Rp(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((r=>K.fromName(r.referenceValue)))}class KT extends le{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return wi(t)&&yi(t.arrayValue,this.value)}}class Sp extends le{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&yi(this.value.arrayValue,t)}}class WT extends le{constructor(e,t){super(e,"not-in",t)}matches(e){if(yi(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&!yi(this.value.arrayValue,t)}}class HT extends le{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!wi(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>yi(this.value.arrayValue,r)))}}/**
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
 */class QT{constructor(e,t=null,r=[],s=[],i=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=c,this.ue=null}}function Bc(n,e=null,t=[],r=[],s=null,i=null,o=null){return new QT(n,e,t,r,s,i,o)}function pr(n){const e=Q(n);if(e.ue===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>Uc(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(i){return i.field.canonicalString()+i.dir})(r))).join(","),ga(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>Hr(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>Hr(r))).join(",")),e.ue=t}return e.ue}function Ci(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!$T(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!bp(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Rd(n.startAt,e.startAt)&&Rd(n.endAt,e.endAt)}function Ko(n){return K.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}function Wo(n,e){return n.filters.filter((t=>t instanceof le&&t.field.isEqual(e)))}function Sd(n,e,t){let r=Ro,s=!0;for(const i of Wo(n,e)){let o=Ro,c=!0;switch(i.op){case"<":case"<=":o=UT(i.value);break;case"==":case"in":case">=":o=i.value;break;case">":o=i.value,c=!1;break;case"!=":case"not-in":o=Ro}bd({value:r,inclusive:s},{value:o,inclusive:c})<0&&(r=o,s=c)}if(t!==null){for(let i=0;i<n.orderBy.length;++i)if(n.orderBy[i].field.isEqual(e)){const o=t.position[i];bd({value:r,inclusive:s},{value:o,inclusive:t.inclusive})<0&&(r=o,s=t.inclusive);break}}return{value:r,inclusive:s}}function Pd(n,e,t){let r=Cn,s=!0;for(const i of Wo(n,e)){let o=Cn,c=!0;switch(i.op){case">=":case">":o=BT(i.value),c=!1;break;case"==":case"in":case"<=":o=i.value;break;case"<":o=i.value,c=!1;break;case"!=":case"not-in":o=Cn}xd({value:r,inclusive:s},{value:o,inclusive:c})>0&&(r=o,s=c)}if(t!==null){for(let i=0;i<n.orderBy.length;++i)if(n.orderBy[i].field.isEqual(e)){const o=t.position[i];xd({value:r,inclusive:s},{value:o,inclusive:t.inclusive})>0&&(r=o,s=t.inclusive);break}}return{value:r,inclusive:s}}/**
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
 */class ds{constructor(e,t=null,r=[],s=[],i=null,o="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=c,this.endAt=l,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}}function Pp(n,e,t,r,s,i,o,c){return new ds(n,e,t,r,s,i,o,c)}function Ni(n){return new ds(n)}function Cd(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Cp(n){return n.collectionGroup!==null}function ei(n){const e=Q(n);if(e.ce===null){e.ce=[];const t=new Set;for(const i of e.explicitOrderBy)e.ce.push(i),t.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new ve(Ce.comparator);return o.filters.forEach((l=>{l.getFlattenedFilters().forEach((u=>{u.isInequality()&&(c=c.add(u.field))}))})),c})(e).forEach((i=>{t.has(i.canonicalString())||i.isKeyField()||e.ce.push(new Ii(i,r))})),t.has(Ce.keyField().canonicalString())||e.ce.push(new Ii(Ce.keyField(),r))}return e.ce}function bt(n){const e=Q(n);return e.le||(e.le=Np(e,ei(n))),e.le}function JT(n){const e=Q(n);return e.he||(e.he=Np(e,n.explicitOrderBy)),e.he}function Np(n,e){if(n.limitType==="F")return Bc(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((s=>{const i=s.dir==="desc"?"asc":"desc";return new Ii(s.field,i)}));const t=n.endAt?new Qr(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Qr(n.startAt.position,n.startAt.inclusive):null;return Bc(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function $c(n,e){const t=n.filters.concat([e]);return new ds(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function Ho(n,e,t){return new ds(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function ya(n,e){return Ci(bt(n),bt(e))&&n.limitType===e.limitType}function kp(n){return`${pr(bt(n))}|lt:${n.limitType}`}function Lr(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((s=>Ap(s))).join(", ")}]`),ga(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((s=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(s))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((s=>Hr(s))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((s=>Hr(s))).join(",")),`Target(${r})`})(bt(n))}; limitType=${n.limitType})`}function ki(n,e){return e.isFoundDocument()&&(function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):K.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)})(n,e)&&(function(r,s){for(const i of ei(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0})(n,e)&&(function(r,s){return!(r.startAt&&!(function(o,c,l){const u=Ad(o,c,l);return o.inclusive?u<=0:u<0})(r.startAt,ei(r),s)||r.endAt&&!(function(o,c,l){const u=Ad(o,c,l);return o.inclusive?u>=0:u>0})(r.endAt,ei(r),s))})(n,e)}function Dp(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Vp(n){return(e,t)=>{let r=!1;for(const s of ei(n)){const i=YT(s,e,t);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function YT(n,e,t){const r=n.field.isKeyField()?K.comparator(e.key,t.key):(function(i,o,c){const l=o.data.field(i),u=c.data.field(i);return l!==null&&u!==null?Fn(l,u):Y()})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return Y()}}/**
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
 */class Gn{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[t]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Er(this.inner,((t,r)=>{for(const[s,i]of r)e(s,i)}))}isEmpty(){return _p(this.inner)}size(){return this.innerSize}}/**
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
 */const XT=new be(K.comparator);function Et(){return XT}const Op=new be(K.comparator);function Ws(...n){let e=Op;for(const t of n)e=e.insert(t.key,t);return e}function Mp(n){let e=Op;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function Lt(){return ti()}function Lp(){return ti()}function ti(){return new Gn((n=>n.toString()),((n,e)=>n.isEqual(e)))}const ZT=new be(K.comparator),eb=new ve(K.comparator);function ie(...n){let e=eb;for(const t of n)e=e.add(t);return e}const tb=new ve(se);function Nl(){return tb}/**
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
 */function kl(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:gi(e)?"-0":e}}function jp(n){return{integerValue:""+n}}function Fp(n,e){return dp(e)?jp(e):kl(n,e)}/**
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
 */class va{constructor(){this._=void 0}}function nb(n,e,t){return n instanceof Yr?(function(s,i){const o={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Sl(i)&&(i=Pl(i)),i&&(o.fields.__previous_value__=i),{mapValue:o}})(t,e):n instanceof Xr?Bp(n,e):n instanceof Zr?$p(n,e):(function(s,i){const o=Up(s,i),c=Nd(o)+Nd(s.Pe);return jc(o)&&jc(s.Pe)?jp(c):kl(s.serializer,c)})(n,e)}function rb(n,e,t){return n instanceof Xr?Bp(n,e):n instanceof Zr?$p(n,e):t}function Up(n,e){return n instanceof es?(function(r){return jc(r)||(function(i){return!!i&&"doubleValue"in i})(r)})(e)?e:{integerValue:0}:null}class Yr extends va{}class Xr extends va{constructor(e){super(),this.elements=e}}function Bp(n,e){const t=qp(e);for(const r of n.elements)t.some((s=>zt(s,r)))||t.push(r);return{arrayValue:{values:t}}}class Zr extends va{constructor(e){super(),this.elements=e}}function $p(n,e){let t=qp(e);for(const r of n.elements)t=t.filter((s=>!zt(s,r)));return{arrayValue:{values:t}}}class es extends va{constructor(e,t){super(),this.serializer=e,this.Pe=t}}function Nd(n){return Se(n.integerValue||n.doubleValue)}function qp(n){return wi(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */class Dl{constructor(e,t){this.field=e,this.transform=t}}function sb(n,e){return n.field.isEqual(e.field)&&(function(r,s){return r instanceof Xr&&s instanceof Xr||r instanceof Zr&&s instanceof Zr?Wr(r.elements,s.elements,zt):r instanceof es&&s instanceof es?zt(r.Pe,s.Pe):r instanceof Yr&&s instanceof Yr})(n.transform,e.transform)}class ib{constructor(e,t){this.version=e,this.transformResults=t}}class Ge{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new Ge}static exists(e){return new Ge(void 0,e)}static updateTime(e){return new Ge(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Po(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class wa{}function zp(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Di(n.key,Ge.none()):new fs(n.key,n.data,Ge.none());{const t=n.data,r=st.empty();let s=new ve(Ce.comparator);for(let i of e.fields)if(!s.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new hn(n.key,r,new yt(s.toArray()),Ge.none())}}function ob(n,e,t){n instanceof fs?(function(s,i,o){const c=s.value.clone(),l=Dd(s.fieldTransforms,i,o.transformResults);c.setAll(l),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()})(n,e,t):n instanceof hn?(function(s,i,o){if(!Po(s.precondition,i))return void i.convertToUnknownDocument(o.version);const c=Dd(s.fieldTransforms,i,o.transformResults),l=i.data;l.setAll(Gp(s)),l.setAll(c),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()})(n,e,t):(function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,t)}function ni(n,e,t,r){return n instanceof fs?(function(i,o,c,l){if(!Po(i.precondition,o))return c;const u=i.value.clone(),d=Vd(i.fieldTransforms,l,o);return u.setAll(d),o.convertToFoundDocument(o.version,u).setHasLocalMutations(),null})(n,e,t,r):n instanceof hn?(function(i,o,c,l){if(!Po(i.precondition,o))return c;const u=Vd(i.fieldTransforms,l,o),d=o.data;return d.setAll(Gp(i)),d.setAll(u),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((p=>p.field)))})(n,e,t,r):(function(i,o,c){return Po(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c})(n,e,t)}function ab(n,e){let t=null;for(const r of n.fieldTransforms){const s=e.data.field(r.field),i=Up(r.transform,s||null);i!=null&&(t===null&&(t=st.empty()),t.set(r.field,i))}return t||null}function kd(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&Wr(r,s,((i,o)=>sb(i,o)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class fs extends wa{constructor(e,t,r,s=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class hn extends wa{constructor(e,t,r,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function Gp(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const r=n.data.field(t);e.set(t,r)}})),e}function Dd(n,e,t){const r=new Map;X(n.length===t.length);for(let s=0;s<t.length;s++){const i=n[s],o=i.transform,c=e.data.field(i.field);r.set(i.field,rb(o,c,t[s]))}return r}function Vd(n,e,t){const r=new Map;for(const s of n){const i=s.transform,o=t.data.field(s.field);r.set(s.field,nb(i,o,e))}return r}class Di extends wa{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Kp extends wa{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class Vl{constructor(e,t,r,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,t){const r=t.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&ob(i,e,r[s])}}applyToLocalView(e,t){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(t=ni(r,e,t,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(t=ni(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const r=Lp();return this.mutations.forEach((s=>{const i=e.get(s.key),o=i.overlayedDocument;let c=this.applyToLocalView(o,i.mutatedFields);c=t.has(s.key)?null:c;const l=zp(o,c);l!==null&&r.set(s.key,l),o.isValidDocument()||o.convertToNoDocument(ee.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),ie())}isEqual(e){return this.batchId===e.batchId&&Wr(this.mutations,e.mutations,((t,r)=>kd(t,r)))&&Wr(this.baseMutations,e.baseMutations,((t,r)=>kd(t,r)))}}class Ol{constructor(e,t,r,s){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=s}static from(e,t,r){X(e.mutations.length===r.length);let s=(function(){return ZT})();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new Ol(e,t,r,s)}}/**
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
 */class Ml{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class cb{constructor(e,t,r){this.alias=e,this.aggregateType=t,this.fieldPath=r}}/**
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
 */class lb{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var Be,ue;function ub(n){switch(n){default:return Y();case j.CANCELLED:case j.UNKNOWN:case j.DEADLINE_EXCEEDED:case j.RESOURCE_EXHAUSTED:case j.INTERNAL:case j.UNAVAILABLE:case j.UNAUTHENTICATED:return!1;case j.INVALID_ARGUMENT:case j.NOT_FOUND:case j.ALREADY_EXISTS:case j.PERMISSION_DENIED:case j.FAILED_PRECONDITION:case j.ABORTED:case j.OUT_OF_RANGE:case j.UNIMPLEMENTED:case j.DATA_LOSS:return!0}}function Wp(n){if(n===void 0)return Fe("GRPC error has no .code"),j.UNKNOWN;switch(n){case Be.OK:return j.OK;case Be.CANCELLED:return j.CANCELLED;case Be.UNKNOWN:return j.UNKNOWN;case Be.DEADLINE_EXCEEDED:return j.DEADLINE_EXCEEDED;case Be.RESOURCE_EXHAUSTED:return j.RESOURCE_EXHAUSTED;case Be.INTERNAL:return j.INTERNAL;case Be.UNAVAILABLE:return j.UNAVAILABLE;case Be.UNAUTHENTICATED:return j.UNAUTHENTICATED;case Be.INVALID_ARGUMENT:return j.INVALID_ARGUMENT;case Be.NOT_FOUND:return j.NOT_FOUND;case Be.ALREADY_EXISTS:return j.ALREADY_EXISTS;case Be.PERMISSION_DENIED:return j.PERMISSION_DENIED;case Be.FAILED_PRECONDITION:return j.FAILED_PRECONDITION;case Be.ABORTED:return j.ABORTED;case Be.OUT_OF_RANGE:return j.OUT_OF_RANGE;case Be.UNIMPLEMENTED:return j.UNIMPLEMENTED;case Be.DATA_LOSS:return j.DATA_LOSS;default:return Y()}}(ue=Be||(Be={}))[ue.OK=0]="OK",ue[ue.CANCELLED=1]="CANCELLED",ue[ue.UNKNOWN=2]="UNKNOWN",ue[ue.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ue[ue.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ue[ue.NOT_FOUND=5]="NOT_FOUND",ue[ue.ALREADY_EXISTS=6]="ALREADY_EXISTS",ue[ue.PERMISSION_DENIED=7]="PERMISSION_DENIED",ue[ue.UNAUTHENTICATED=16]="UNAUTHENTICATED",ue[ue.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ue[ue.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ue[ue.ABORTED=10]="ABORTED",ue[ue.OUT_OF_RANGE=11]="OUT_OF_RANGE",ue[ue.UNIMPLEMENTED=12]="UNIMPLEMENTED",ue[ue.INTERNAL=13]="INTERNAL",ue[ue.UNAVAILABLE=14]="UNAVAILABLE",ue[ue.DATA_LOSS=15]="DATA_LOSS";/**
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
 */function hb(){return new TextEncoder}/**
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
 */const db=new or([4294967295,4294967295],0);function Od(n){const e=hb().encode(n),t=new Zm;return t.update(e),new Uint8Array(t.digest())}function Md(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new or([t,r],0),new or([s,i],0)]}class Ll{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new Hs(`Invalid padding: ${t}`);if(r<0)throw new Hs(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Hs(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new Hs(`Invalid padding when bitmap length is 0: ${t}`);this.Ie=8*e.length-t,this.Te=or.fromNumber(this.Ie)}Ee(e,t,r){let s=e.add(t.multiply(or.fromNumber(r)));return s.compare(db)===1&&(s=new or([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Te).toNumber()}de(e){return(this.bitmap[Math.floor(e/8)]&1<<e%8)!=0}mightContain(e){if(this.Ie===0)return!1;const t=Od(e),[r,s]=Md(t);for(let i=0;i<this.hashCount;i++){const o=this.Ee(r,s,i);if(!this.de(o))return!1}return!0}static create(e,t,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new Ll(i,s,t);return r.forEach((c=>o.insert(c))),o}insert(e){if(this.Ie===0)return;const t=Od(e),[r,s]=Md(t);for(let i=0;i<this.hashCount;i++){const o=this.Ee(r,s,i);this.Ae(o)}}Ae(e){const t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}}class Hs extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class Vi{constructor(e,t,r,s,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,r){const s=new Map;return s.set(e,Oi.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new Vi(ee.min(),s,new be(se),Et(),ie())}}class Oi{constructor(e,t,r,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new Oi(r,t,ie(),ie(),ie())}}/**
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
 */class Co{constructor(e,t,r,s){this.Re=e,this.removedTargetIds=t,this.key=r,this.Ve=s}}class Hp{constructor(e,t){this.targetId=e,this.me=t}}class Qp{constructor(e,t,r=Ue.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=s}}class Ld{constructor(){this.fe=0,this.ge=Fd(),this.pe=Ue.EMPTY_BYTE_STRING,this.ye=!1,this.we=!0}get current(){return this.ye}get resumeToken(){return this.pe}get Se(){return this.fe!==0}get be(){return this.we}De(e){e.approximateByteSize()>0&&(this.we=!0,this.pe=e)}ve(){let e=ie(),t=ie(),r=ie();return this.ge.forEach(((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:r=r.add(s);break;default:Y()}})),new Oi(this.pe,this.ye,e,t,r)}Ce(){this.we=!1,this.ge=Fd()}Fe(e,t){this.we=!0,this.ge=this.ge.insert(e,t)}Me(e){this.we=!0,this.ge=this.ge.remove(e)}xe(){this.fe+=1}Oe(){this.fe-=1,X(this.fe>=0)}Ne(){this.we=!0,this.ye=!0}}class fb{constructor(e){this.Le=e,this.Be=new Map,this.ke=Et(),this.qe=jd(),this.Qe=new be(se)}Ke(e){for(const t of e.Re)e.Ve&&e.Ve.isFoundDocument()?this.$e(t,e.Ve):this.Ue(t,e.key,e.Ve);for(const t of e.removedTargetIds)this.Ue(t,e.key,e.Ve)}We(e){this.forEachTarget(e,(t=>{const r=this.Ge(t);switch(e.state){case 0:this.ze(t)&&r.De(e.resumeToken);break;case 1:r.Oe(),r.Se||r.Ce(),r.De(e.resumeToken);break;case 2:r.Oe(),r.Se||this.removeTarget(t);break;case 3:this.ze(t)&&(r.Ne(),r.De(e.resumeToken));break;case 4:this.ze(t)&&(this.je(t),r.De(e.resumeToken));break;default:Y()}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Be.forEach(((r,s)=>{this.ze(s)&&t(s)}))}He(e){const t=e.targetId,r=e.me.count,s=this.Je(t);if(s){const i=s.target;if(Ko(i))if(r===0){const o=new K(i.path);this.Ue(t,o,Ve.newNoDocument(o,ee.min()))}else X(r===1);else{const o=this.Ye(t);if(o!==r){const c=this.Ze(e),l=c?this.Xe(c,e,o):1;if(l!==0){this.je(t);const u=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Qe=this.Qe.insert(t,u)}}}}}Ze(e){const t=e.me.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=t;let o,c;try{o=jn(r).toUint8Array()}catch(l){if(l instanceof yp)return fi("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new Ll(o,s,i)}catch(l){return fi(l instanceof Hs?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.Ie===0?null:c}Xe(e,t,r){return t.me.count===r-this.nt(e,t.targetId)?0:2}nt(e,t){const r=this.Le.getRemoteKeysForTarget(t);let s=0;return r.forEach((i=>{const o=this.Le.tt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.Ue(t,i,null),s++)})),s}rt(e){const t=new Map;this.Be.forEach(((i,o)=>{const c=this.Je(o);if(c){if(i.current&&Ko(c.target)){const l=new K(c.target.path);this.ke.get(l)!==null||this.it(o,l)||this.Ue(o,l,Ve.newNoDocument(l,e))}i.be&&(t.set(o,i.ve()),i.Ce())}}));let r=ie();this.qe.forEach(((i,o)=>{let c=!0;o.forEachWhile((l=>{const u=this.Je(l);return!u||u.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(i))})),this.ke.forEach(((i,o)=>o.setReadTime(e)));const s=new Vi(e,t,this.Qe,this.ke,r);return this.ke=Et(),this.qe=jd(),this.Qe=new be(se),s}$e(e,t){if(!this.ze(e))return;const r=this.it(e,t.key)?2:0;this.Ge(e).Fe(t.key,r),this.ke=this.ke.insert(t.key,t),this.qe=this.qe.insert(t.key,this.st(t.key).add(e))}Ue(e,t,r){if(!this.ze(e))return;const s=this.Ge(e);this.it(e,t)?s.Fe(t,1):s.Me(t),this.qe=this.qe.insert(t,this.st(t).delete(e)),r&&(this.ke=this.ke.insert(t,r))}removeTarget(e){this.Be.delete(e)}Ye(e){const t=this.Ge(e).ve();return this.Le.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}xe(e){this.Ge(e).xe()}Ge(e){let t=this.Be.get(e);return t||(t=new Ld,this.Be.set(e,t)),t}st(e){let t=this.qe.get(e);return t||(t=new ve(se),this.qe=this.qe.insert(e,t)),t}ze(e){const t=this.Je(e)!==null;return t||B("WatchChangeAggregator","Detected inactive target",e),t}Je(e){const t=this.Be.get(e);return t&&t.Se?null:this.Le.ot(e)}je(e){this.Be.set(e,new Ld),this.Le.getRemoteKeysForTarget(e).forEach((t=>{this.Ue(e,t,null)}))}it(e,t){return this.Le.getRemoteKeysForTarget(e).has(t)}}function jd(){return new be(K.comparator)}function Fd(){return new be(K.comparator)}const mb={asc:"ASCENDING",desc:"DESCENDING"},pb={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},gb={and:"AND",or:"OR"};class _b{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function qc(n,e){return n.useProto3Json||ga(e)?e:{value:e}}function ts(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Jp(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function yb(n,e){return ts(n,e.toTimestamp())}function ft(n){return X(!!n),ee.fromTimestamp((function(t){const r=an(t);return new Pe(r.seconds,r.nanos)})(n))}function jl(n,e){return zc(n,e).canonicalString()}function zc(n,e){const t=(function(s){return new pe(["projects",s.projectId,"databases",s.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Yp(n){const e=pe.fromString(n);return X(ig(e)),e}function Qo(n,e){return jl(n.databaseId,e.path)}function ar(n,e){const t=Yp(e);if(t.get(1)!==n.databaseId.projectId)throw new q(j.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new q(j.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new K(eg(t))}function Xp(n,e){return jl(n.databaseId,e)}function Zp(n){const e=Yp(n);return e.length===4?pe.emptyPath():eg(e)}function Gc(n){return new pe(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function eg(n){return X(n.length>4&&n.get(4)==="documents"),n.popFirst(5)}function Ud(n,e,t){return{name:Qo(n,e),fields:t.value.mapValue.fields}}function vb(n,e,t){const r=ar(n,e.name),s=ft(e.updateTime),i=e.createTime?ft(e.createTime):ee.min(),o=new st({mapValue:{fields:e.fields}}),c=Ve.newFoundDocument(r,s,i,o);return t&&c.setHasCommittedMutations(),t?c.setHasCommittedMutations():c}function wb(n,e){let t;if("targetChange"in e){e.targetChange;const r=(function(u){return u==="NO_CHANGE"?0:u==="ADD"?1:u==="REMOVE"?2:u==="CURRENT"?3:u==="RESET"?4:Y()})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(u,d){return u.useProto3Json?(X(d===void 0||typeof d=="string"),Ue.fromBase64String(d||"")):(X(d===void 0||d instanceof Buffer||d instanceof Uint8Array),Ue.fromUint8Array(d||new Uint8Array))})(n,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&(function(u){const d=u.code===void 0?j.UNKNOWN:Wp(u.code);return new q(d,u.message||"")})(o);t=new Qp(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=ar(n,r.document.name),i=ft(r.document.updateTime),o=r.document.createTime?ft(r.document.createTime):ee.min(),c=new st({mapValue:{fields:r.document.fields}}),l=Ve.newFoundDocument(s,i,o,c),u=r.targetIds||[],d=r.removedTargetIds||[];t=new Co(u,d,l.key,l)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=ar(n,r.document),i=r.readTime?ft(r.readTime):ee.min(),o=Ve.newNoDocument(s,i),c=r.removedTargetIds||[];t=new Co([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=ar(n,r.document),i=r.removedTargetIds||[];t=new Co([],i,s,null)}else{if(!("filter"in e))return Y();{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new lb(s,i),c=r.targetId;t=new Hp(c,o)}}return t}function Jo(n,e){let t;if(e instanceof fs)t={update:Ud(n,e.key,e.value)};else if(e instanceof Di)t={delete:Qo(n,e.key)};else if(e instanceof hn)t={update:Ud(n,e.key,e.data),updateMask:Rb(e.fieldMask)};else{if(!(e instanceof Kp))return Y();t={verify:Qo(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(i,o){const c=o.transform;if(c instanceof Yr)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Xr)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Zr)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof es)return{fieldPath:o.field.canonicalString(),increment:c.Pe};throw Y()})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:yb(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:Y()})(n,e.precondition)),t}function Kc(n,e){const t=e.currentDocument?(function(i){return i.updateTime!==void 0?Ge.updateTime(ft(i.updateTime)):i.exists!==void 0?Ge.exists(i.exists):Ge.none()})(e.currentDocument):Ge.none(),r=e.updateTransforms?e.updateTransforms.map((s=>(function(o,c){let l=null;if("setToServerValue"in c)X(c.setToServerValue==="REQUEST_TIME"),l=new Yr;else if("appendMissingElements"in c){const d=c.appendMissingElements.values||[];l=new Xr(d)}else if("removeAllFromArray"in c){const d=c.removeAllFromArray.values||[];l=new Zr(d)}else"increment"in c?l=new es(o,c.increment):Y();const u=Ce.fromServerFormat(c.fieldPath);return new Dl(u,l)})(n,s))):[];if(e.update){e.update.name;const s=ar(n,e.update.name),i=new st({mapValue:{fields:e.update.fields}});if(e.updateMask){const o=(function(l){const u=l.fieldPaths||[];return new yt(u.map((d=>Ce.fromServerFormat(d))))})(e.updateMask);return new hn(s,i,o,t,r)}return new fs(s,i,t,r)}if(e.delete){const s=ar(n,e.delete);return new Di(s,t)}if(e.verify){const s=ar(n,e.verify);return new Kp(s,t)}return Y()}function Ib(n,e){return n&&n.length>0?(X(e!==void 0),n.map((t=>(function(s,i){let o=s.updateTime?ft(s.updateTime):ft(i);return o.isEqual(ee.min())&&(o=ft(i)),new ib(o,s.transformResults||[])})(t,e)))):[]}function tg(n,e){return{documents:[Xp(n,e.path)]}}function Fl(n,e){const t={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=Xp(n,s);const i=(function(u){if(u.length!==0)return sg(ge.create(u,"and"))})(e.filters);i&&(t.structuredQuery.where=i);const o=(function(u){if(u.length!==0)return u.map((d=>(function(g){return{field:An(g.field),direction:bb(g.dir)}})(d)))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);const c=qc(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(u){return{before:u.inclusive,values:u.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(u){return{before:!u.inclusive,values:u.position}})(e.endAt)),{_t:t,parent:s}}function Eb(n,e,t,r){const{_t:s,parent:i}=Fl(n,e),o={},c=[];let l=0;return t.forEach((u=>{const d="aggregate_"+l++;o[d]=u.alias,u.aggregateType==="count"?c.push({alias:d,count:{}}):u.aggregateType==="avg"?c.push({alias:d,avg:{field:An(u.fieldPath)}}):u.aggregateType==="sum"&&c.push({alias:d,sum:{field:An(u.fieldPath)}})})),{request:{structuredAggregationQuery:{aggregations:c,structuredQuery:s.structuredQuery},parent:s.parent},ut:o,parent:i}}function ng(n){let e=Zp(n.parent);const t=n.structuredQuery,r=t.from?t.from.length:0;let s=null;if(r>0){X(r===1);const d=t.from[0];d.allDescendants?s=d.collectionId:e=e.child(d.collectionId)}let i=[];t.where&&(i=(function(p){const g=rg(p);return g instanceof ge&&Cl(g)?g.getFilters():[g]})(t.where));let o=[];t.orderBy&&(o=(function(p){return p.map((g=>(function(I){return new Ii(jr(I.field),(function(T){switch(T){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(I.direction))})(g)))})(t.orderBy));let c=null;t.limit&&(c=(function(p){let g;return g=typeof p=="object"?p.value:p,ga(g)?null:g})(t.limit));let l=null;t.startAt&&(l=(function(p){const g=!!p.before,v=p.values||[];return new Qr(v,g)})(t.startAt));let u=null;return t.endAt&&(u=(function(p){const g=!p.before,v=p.values||[];return new Qr(v,g)})(t.endAt)),Pp(e,s,o,i,c,"F",l,u)}function Tb(n,e){const t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Y()}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function rg(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const r=jr(t.unaryFilter.field);return le.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=jr(t.unaryFilter.field);return le.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=jr(t.unaryFilter.field);return le.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=jr(t.unaryFilter.field);return le.create(o,"!=",{nullValue:"NULL_VALUE"});default:return Y()}})(n):n.fieldFilter!==void 0?(function(t){return le.create(jr(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return Y()}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return ge.create(t.compositeFilter.filters.map((r=>rg(r))),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return Y()}})(t.compositeFilter.op))})(n):Y()}function bb(n){return mb[n]}function xb(n){return pb[n]}function Ab(n){return gb[n]}function An(n){return{fieldPath:n.canonicalString()}}function jr(n){return Ce.fromServerFormat(n.fieldPath)}function sg(n){return n instanceof le?(function(t){if(t.op==="=="){if(Td(t.value))return{unaryFilter:{field:An(t.field),op:"IS_NAN"}};if(Ed(t.value))return{unaryFilter:{field:An(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Td(t.value))return{unaryFilter:{field:An(t.field),op:"IS_NOT_NAN"}};if(Ed(t.value))return{unaryFilter:{field:An(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:An(t.field),op:xb(t.op),value:t.value}}})(n):n instanceof ge?(function(t){const r=t.getFilters().map((s=>sg(s)));return r.length===1?r[0]:{compositeFilter:{op:Ab(t.op),filters:r}}})(n):Y()}function Rb(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function ig(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class tn{constructor(e,t,r,s,i=ee.min(),o=ee.min(),c=Ue.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new tn(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new tn(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new tn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new tn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class og{constructor(e){this.ct=e}}function Sb(n,e){let t;if(e.document)t=vb(n.ct,e.document,!!e.hasCommittedMutations);else if(e.noDocument){const r=K.fromSegments(e.noDocument.path),s=_r(e.noDocument.readTime);t=Ve.newNoDocument(r,s),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return Y();{const r=K.fromSegments(e.unknownDocument.path),s=_r(e.unknownDocument.version);t=Ve.newUnknownDocument(r,s)}}return e.readTime&&t.setReadTime((function(s){const i=new Pe(s[0],s[1]);return ee.fromTimestamp(i)})(e.readTime)),t}function Bd(n,e){const t=e.key,r={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:Yo(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())r.document=(function(i,o){return{name:Qo(i,o.key),fields:o.data.value.mapValue.fields,updateTime:ts(i,o.version.toTimestamp()),createTime:ts(i,o.createTime.toTimestamp())}})(n.ct,e);else if(e.isNoDocument())r.noDocument={path:t.path.toArray(),readTime:gr(e.version)};else{if(!e.isUnknownDocument())return Y();r.unknownDocument={path:t.path.toArray(),version:gr(e.version)}}return r}function Yo(n){const e=n.toTimestamp();return[e.seconds,e.nanoseconds]}function gr(n){const e=n.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function _r(n){const e=new Pe(n.seconds,n.nanoseconds);return ee.fromTimestamp(e)}function rr(n,e){const t=(e.baseMutations||[]).map((i=>Kc(n.ct,i)));for(let i=0;i<e.mutations.length-1;++i){const o=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){const c=e.mutations[i+1];o.updateTransforms=c.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}const r=e.mutations.map((i=>Kc(n.ct,i))),s=Pe.fromMillis(e.localWriteTimeMs);return new Vl(e.batchId,s,t,r)}function Qs(n){const e=_r(n.readTime),t=n.lastLimboFreeSnapshotVersion!==void 0?_r(n.lastLimboFreeSnapshotVersion):ee.min();let r;return r=(function(i){return i.documents!==void 0})(n.query)?(function(i){return X(i.documents.length===1),bt(Ni(Zp(i.documents[0])))})(n.query):(function(i){return bt(ng(i))})(n.query),new tn(r,n.targetId,"TargetPurposeListen",n.lastListenSequenceNumber,e,t,Ue.fromBase64String(n.resumeToken))}function ag(n,e){const t=gr(e.snapshotVersion),r=gr(e.lastLimboFreeSnapshotVersion);let s;s=Ko(e.target)?tg(n.ct,e.target):Fl(n.ct,e.target)._t;const i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:pr(e.target),readTime:t,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:r,query:s}}function cg(n){const e=ng({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Ho(e,e.limit,"L"):e}function ic(n,e){return new Ml(e.largestBatchId,Kc(n.ct,e.overlayMutation))}function $d(n,e){const t=e.path.lastSegment();return[n,dt(e.path.popLast()),t]}function qd(n,e,t,r){return{indexId:n,uid:e,sequenceNumber:t,readTime:gr(r.readTime),documentKey:dt(r.documentKey.path),largestBatchId:r.largestBatchId}}/**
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
 */class Pb{getBundleMetadata(e,t){return zd(e).get(t).next((r=>{if(r)return(function(i){return{id:i.bundleId,createTime:_r(i.createTime),version:i.version}})(r)}))}saveBundleMetadata(e,t){return zd(e).put((function(s){return{bundleId:s.id,createTime:gr(ft(s.createTime)),version:s.version}})(t))}getNamedQuery(e,t){return Gd(e).get(t).next((r=>{if(r)return(function(i){return{name:i.name,query:cg(i.bundledQuery),readTime:_r(i.readTime)}})(r)}))}saveNamedQuery(e,t){return Gd(e).put((function(s){return{name:s.name,readTime:gr(ft(s.readTime)),bundledQuery:s.bundledQuery}})(t))}}function zd(n){return We(n,"bundles")}function Gd(n){return We(n,"namedQueries")}/**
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
 */class Ia{constructor(e,t){this.serializer=e,this.userId=t}static lt(e,t){const r=t.uid||"";return new Ia(e,r)}getOverlay(e,t){return Ms(e).get($d(this.userId,t)).next((r=>r?ic(this.serializer,r):null))}getOverlays(e,t){const r=Lt();return k.forEach(t,(s=>this.getOverlay(e,s).next((i=>{i!==null&&r.set(s,i)})))).next((()=>r))}saveOverlays(e,t,r){const s=[];return r.forEach(((i,o)=>{const c=new Ml(t,o);s.push(this.ht(e,c))})),k.waitFor(s)}removeOverlaysForBatchId(e,t,r){const s=new Set;t.forEach((o=>s.add(dt(o.getCollectionPath()))));const i=[];return s.forEach((o=>{const c=IDBKeyRange.bound([this.userId,o,r],[this.userId,o,r+1],!1,!0);i.push(Ms(e).j("collectionPathOverlayIndex",c))})),k.waitFor(i)}getOverlaysForCollection(e,t,r){const s=Lt(),i=dt(t),o=IDBKeyRange.bound([this.userId,i,r],[this.userId,i,Number.POSITIVE_INFINITY],!0);return Ms(e).U("collectionPathOverlayIndex",o).next((c=>{for(const l of c){const u=ic(this.serializer,l);s.set(u.getKey(),u)}return s}))}getOverlaysForCollectionGroup(e,t,r,s){const i=Lt();let o;const c=IDBKeyRange.bound([this.userId,t,r],[this.userId,t,Number.POSITIVE_INFINITY],!0);return Ms(e).J({index:"collectionGroupOverlayIndex",range:c},((l,u,d)=>{const p=ic(this.serializer,u);i.size()<s||p.largestBatchId===o?(i.set(p.getKey(),p),o=p.largestBatchId):d.done()})).next((()=>i))}ht(e,t){return Ms(e).put((function(s,i,o){const[c,l,u]=$d(i,o.mutation.key);return{userId:i,collectionPath:l,documentId:u,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:Jo(s.ct,o.mutation)}})(this.serializer,this.userId,t))}}function Ms(n){return We(n,"documentOverlays")}/**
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
 */class Cb{Pt(e){return We(e,"globals")}getSessionToken(e){return this.Pt(e).get("sessionToken").next((t=>{const r=t==null?void 0:t.value;return r?Ue.fromUint8Array(r):Ue.EMPTY_BYTE_STRING}))}setSessionToken(e,t){return this.Pt(e).put({name:"sessionToken",value:t.toUint8Array()})}}/**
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
 */class sr{constructor(){}It(e,t){this.Tt(e,t),t.Et()}Tt(e,t){if("nullValue"in e)this.dt(t,5);else if("booleanValue"in e)this.dt(t,10),t.At(e.booleanValue?1:0);else if("integerValue"in e)this.dt(t,15),t.At(Se(e.integerValue));else if("doubleValue"in e){const r=Se(e.doubleValue);isNaN(r)?this.dt(t,13):(this.dt(t,15),gi(r)?t.At(0):t.At(r))}else if("timestampValue"in e){let r=e.timestampValue;this.dt(t,20),typeof r=="string"&&(r=an(r)),t.Rt(`${r.seconds||""}`),t.At(r.nanos||0)}else if("stringValue"in e)this.Vt(e.stringValue,t),this.ft(t);else if("bytesValue"in e)this.dt(t,30),t.gt(jn(e.bytesValue)),this.ft(t);else if("referenceValue"in e)this.yt(e.referenceValue,t);else if("geoPointValue"in e){const r=e.geoPointValue;this.dt(t,45),t.At(r.latitude||0),t.At(r.longitude||0)}else"mapValue"in e?vp(e)?this.dt(t,Number.MAX_SAFE_INTEGER):_a(e)?this.wt(e.mapValue,t):(this.St(e.mapValue,t),this.ft(t)):"arrayValue"in e?(this.bt(e.arrayValue,t),this.ft(t)):Y()}Vt(e,t){this.dt(t,25),this.Dt(e,t)}Dt(e,t){t.Rt(e)}St(e,t){const r=e.fields||{};this.dt(t,55);for(const s of Object.keys(r))this.Vt(s,t),this.Tt(r[s],t)}wt(e,t){var r,s;const i=e.fields||{};this.dt(t,53);const o="value",c=((s=(r=i[o].arrayValue)===null||r===void 0?void 0:r.values)===null||s===void 0?void 0:s.length)||0;this.dt(t,15),t.At(Se(c)),this.Vt(o,t),this.Tt(i[o],t)}bt(e,t){const r=e.values||[];this.dt(t,50);for(const s of r)this.Tt(s,t)}yt(e,t){this.dt(t,37),K.fromName(e).path.forEach((r=>{this.dt(t,60),this.Dt(r,t)}))}dt(e,t){e.At(t)}ft(e){e.At(2)}}sr.vt=new sr;function Nb(n){if(n===0)return 8;let e=0;return n>>4==0&&(e+=4,n<<=4),n>>6==0&&(e+=2,n<<=2),n>>7==0&&(e+=1),e}function Kd(n){const e=64-(function(r){let s=0;for(let i=0;i<8;++i){const o=Nb(255&r[i]);if(s+=o,o!==8)break}return s})(n);return Math.ceil(e/8)}class kb{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Ct(e){const t=e[Symbol.iterator]();let r=t.next();for(;!r.done;)this.Ft(r.value),r=t.next();this.Mt()}xt(e){const t=e[Symbol.iterator]();let r=t.next();for(;!r.done;)this.Ot(r.value),r=t.next();this.Nt()}Lt(e){for(const t of e){const r=t.charCodeAt(0);if(r<128)this.Ft(r);else if(r<2048)this.Ft(960|r>>>6),this.Ft(128|63&r);else if(t<"\uD800"||"\uDBFF"<t)this.Ft(480|r>>>12),this.Ft(128|63&r>>>6),this.Ft(128|63&r);else{const s=t.codePointAt(0);this.Ft(240|s>>>18),this.Ft(128|63&s>>>12),this.Ft(128|63&s>>>6),this.Ft(128|63&s)}}this.Mt()}Bt(e){for(const t of e){const r=t.charCodeAt(0);if(r<128)this.Ot(r);else if(r<2048)this.Ot(960|r>>>6),this.Ot(128|63&r);else if(t<"\uD800"||"\uDBFF"<t)this.Ot(480|r>>>12),this.Ot(128|63&r>>>6),this.Ot(128|63&r);else{const s=t.codePointAt(0);this.Ot(240|s>>>18),this.Ot(128|63&s>>>12),this.Ot(128|63&s>>>6),this.Ot(128|63&s)}}this.Nt()}kt(e){const t=this.qt(e),r=Kd(t);this.Qt(1+r),this.buffer[this.position++]=255&r;for(let s=t.length-r;s<t.length;++s)this.buffer[this.position++]=255&t[s]}Kt(e){const t=this.qt(e),r=Kd(t);this.Qt(1+r),this.buffer[this.position++]=~(255&r);for(let s=t.length-r;s<t.length;++s)this.buffer[this.position++]=~(255&t[s])}$t(){this.Ut(255),this.Ut(255)}Wt(){this.Gt(255),this.Gt(255)}reset(){this.position=0}seed(e){this.Qt(e.length),this.buffer.set(e,this.position),this.position+=e.length}zt(){return this.buffer.slice(0,this.position)}qt(e){const t=(function(i){const o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,i,!1),new Uint8Array(o.buffer)})(e),r=(128&t[0])!=0;t[0]^=r?255:128;for(let s=1;s<t.length;++s)t[s]^=r?255:0;return t}Ft(e){const t=255&e;t===0?(this.Ut(0),this.Ut(255)):t===255?(this.Ut(255),this.Ut(0)):this.Ut(t)}Ot(e){const t=255&e;t===0?(this.Gt(0),this.Gt(255)):t===255?(this.Gt(255),this.Gt(0)):this.Gt(e)}Mt(){this.Ut(0),this.Ut(1)}Nt(){this.Gt(0),this.Gt(1)}Ut(e){this.Qt(1),this.buffer[this.position++]=e}Gt(e){this.Qt(1),this.buffer[this.position++]=~e}Qt(e){const t=e+this.position;if(t<=this.buffer.length)return;let r=2*this.buffer.length;r<t&&(r=t);const s=new Uint8Array(r);s.set(this.buffer),this.buffer=s}}class Db{constructor(e){this.jt=e}gt(e){this.jt.Ct(e)}Rt(e){this.jt.Lt(e)}At(e){this.jt.kt(e)}Et(){this.jt.$t()}}class Vb{constructor(e){this.jt=e}gt(e){this.jt.xt(e)}Rt(e){this.jt.Bt(e)}At(e){this.jt.Kt(e)}Et(){this.jt.Wt()}}class Ls{constructor(){this.jt=new kb,this.Ht=new Db(this.jt),this.Jt=new Vb(this.jt)}seed(e){this.jt.seed(e)}Yt(e){return e===0?this.Ht:this.Jt}zt(){return this.jt.zt()}reset(){this.jt.reset()}}/**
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
 */class ir{constructor(e,t,r,s){this.indexId=e,this.documentKey=t,this.arrayValue=r,this.directionalValue=s}Zt(){const e=this.directionalValue.length,t=e===0||this.directionalValue[e-1]===255?e+1:e,r=new Uint8Array(t);return r.set(this.directionalValue,0),t!==e?r.set([0],this.directionalValue.length):++r[r.length-1],new ir(this.indexId,this.documentKey,this.arrayValue,r)}}function wn(n,e){let t=n.indexId-e.indexId;return t!==0?t:(t=Wd(n.arrayValue,e.arrayValue),t!==0?t:(t=Wd(n.directionalValue,e.directionalValue),t!==0?t:K.comparator(n.documentKey,e.documentKey)))}function Wd(n,e){for(let t=0;t<n.length&&t<e.length;++t){const r=n[t]-e[t];if(r!==0)return r}return n.length-e.length}/**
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
 */class Hd{constructor(e){this.Xt=new ve(((t,r)=>Ce.comparator(t.field,r.field))),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.en=e.orderBy,this.tn=[];for(const t of e.filters){const r=t;r.isInequality()?this.Xt=this.Xt.add(r):this.tn.push(r)}}get nn(){return this.Xt.size>1}rn(e){if(X(e.collectionGroup===this.collectionId),this.nn)return!1;const t=Oc(e);if(t!==void 0&&!this.sn(t))return!1;const r=tr(e);let s=new Set,i=0,o=0;for(;i<r.length&&this.sn(r[i]);++i)s=s.add(r[i].fieldPath.canonicalString());if(i===r.length)return!0;if(this.Xt.size>0){const c=this.Xt.getIterator().getNext();if(!s.has(c.field.canonicalString())){const l=r[i];if(!this.on(c,l)||!this._n(this.en[o++],l))return!1}++i}for(;i<r.length;++i){const c=r[i];if(o>=this.en.length||!this._n(this.en[o++],c))return!1}return!0}an(){if(this.nn)return null;let e=new ve(Ce.comparator);const t=[];for(const r of this.tn)if(!r.field.isKeyField())if(r.op==="array-contains"||r.op==="array-contains-any")t.push(new xo(r.field,2));else{if(e.has(r.field))continue;e=e.add(r.field),t.push(new xo(r.field,0))}for(const r of this.en)r.field.isKeyField()||e.has(r.field)||(e=e.add(r.field),t.push(new xo(r.field,r.dir==="asc"?0:1)));return new Go(Go.UNKNOWN_ID,this.collectionId,t,pi.empty())}sn(e){for(const t of this.tn)if(this.on(t,e))return!0;return!1}on(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;const r=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===r}_n(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}}/**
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
 */function lg(n){var e,t;if(X(n instanceof le||n instanceof ge),n instanceof le){if(n instanceof Sp){const s=((t=(e=n.value.arrayValue)===null||e===void 0?void 0:e.values)===null||t===void 0?void 0:t.map((i=>le.create(n.field,"==",i))))||[];return ge.create(s,"or")}return n}const r=n.filters.map((s=>lg(s)));return ge.create(r,n.op)}function Ob(n){if(n.getFilters().length===0)return[];const e=Qc(lg(n));return X(ug(e)),Wc(e)||Hc(e)?[e]:e.getFilters()}function Wc(n){return n instanceof le}function Hc(n){return n instanceof ge&&Cl(n)}function ug(n){return Wc(n)||Hc(n)||(function(t){if(t instanceof ge&&Fc(t)){for(const r of t.getFilters())if(!Wc(r)&&!Hc(r))return!1;return!0}return!1})(n)}function Qc(n){if(X(n instanceof le||n instanceof ge),n instanceof le)return n;if(n.filters.length===1)return Qc(n.filters[0]);const e=n.filters.map((r=>Qc(r)));let t=ge.create(e,n.op);return t=Xo(t),ug(t)?t:(X(t instanceof ge),X(Jr(t)),X(t.filters.length>1),t.filters.reduce(((r,s)=>Ul(r,s))))}function Ul(n,e){let t;return X(n instanceof le||n instanceof ge),X(e instanceof le||e instanceof ge),t=n instanceof le?e instanceof le?(function(s,i){return ge.create([s,i],"and")})(n,e):Qd(n,e):e instanceof le?Qd(e,n):(function(s,i){if(X(s.filters.length>0&&i.filters.length>0),Jr(s)&&Jr(i))return xp(s,i.getFilters());const o=Fc(s)?s:i,c=Fc(s)?i:s,l=o.filters.map((u=>Ul(u,c)));return ge.create(l,"or")})(n,e),Xo(t)}function Qd(n,e){if(Jr(e))return xp(e,n.getFilters());{const t=e.filters.map((r=>Ul(n,r)));return ge.create(t,"or")}}function Xo(n){if(X(n instanceof le||n instanceof ge),n instanceof le)return n;const e=n.getFilters();if(e.length===1)return Xo(e[0]);if(Tp(n))return n;const t=e.map((s=>Xo(s))),r=[];return t.forEach((s=>{s instanceof le?r.push(s):s instanceof ge&&(s.op===n.op?r.push(...s.filters):r.push(s))})),r.length===1?r[0]:ge.create(r,n.op)}/**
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
 */class Mb{constructor(){this.un=new Bl}addToCollectionParentIndex(e,t){return this.un.add(t),k.resolve()}getCollectionParents(e,t){return k.resolve(this.un.getEntries(t))}addFieldIndex(e,t){return k.resolve()}deleteFieldIndex(e,t){return k.resolve()}deleteAllFieldIndexes(e){return k.resolve()}createTargetIndexes(e,t){return k.resolve()}getDocumentsMatchingTarget(e,t){return k.resolve(null)}getIndexType(e,t){return k.resolve(0)}getFieldIndexes(e,t){return k.resolve([])}getNextCollectionGroupToUpdate(e){return k.resolve(null)}getMinOffset(e,t){return k.resolve(xt.min())}getMinOffsetFromCollectionGroup(e,t){return k.resolve(xt.min())}updateCollectionGroup(e,t,r){return k.resolve()}updateIndexEntries(e,t){return k.resolve()}}class Bl{constructor(){this.index={}}add(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t]||new ve(pe.comparator),i=!s.has(r);return this.index[t]=s.add(r),i}has(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t];return s&&s.has(r)}getEntries(e){return(this.index[e]||new ve(pe.comparator)).toArray()}}/**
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
 */const ho=new Uint8Array(0);class Lb{constructor(e,t){this.databaseId=t,this.cn=new Bl,this.ln=new Gn((r=>pr(r)),((r,s)=>Ci(r,s))),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.cn.has(t)){const r=t.lastSegment(),s=t.popLast();e.addOnCommittedListener((()=>{this.cn.add(t)}));const i={collectionId:r,parent:dt(s)};return Jd(e).put(i)}return k.resolve()}getCollectionParents(e,t){const r=[],s=IDBKeyRange.bound([t,""],[op(t),""],!1,!0);return Jd(e).U(s).next((i=>{for(const o of i){if(o.collectionId!==t)break;r.push(Mt(o.parent))}return r}))}addFieldIndex(e,t){const r=js(e),s=(function(c){return{indexId:c.indexId,collectionGroup:c.collectionGroup,fields:c.fields.map((l=>[l.fieldPath.canonicalString(),l.kind]))}})(t);delete s.indexId;const i=r.add(s);if(t.indexState){const o=kr(e);return i.next((c=>{o.put(qd(c,this.uid,t.indexState.sequenceNumber,t.indexState.offset))}))}return i.next()}deleteFieldIndex(e,t){const r=js(e),s=kr(e),i=Nr(e);return r.delete(t.indexId).next((()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))).next((()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))))}deleteAllFieldIndexes(e){const t=js(e),r=Nr(e),s=kr(e);return t.j().next((()=>r.j())).next((()=>s.j()))}createTargetIndexes(e,t){return k.forEach(this.hn(t),(r=>this.getIndexType(e,r).next((s=>{if(s===0||s===1){const i=new Hd(r).an();if(i!=null)return this.addFieldIndex(e,i)}}))))}getDocumentsMatchingTarget(e,t){const r=Nr(e);let s=!0;const i=new Map;return k.forEach(this.hn(t),(o=>this.Pn(e,o).next((c=>{s&&(s=!!c),i.set(o,c)})))).next((()=>{if(s){let o=ie();const c=[];return k.forEach(i,((l,u)=>{B("IndexedDbIndexManager",`Using index ${(function(L){return`id=${L.indexId}|cg=${L.collectionGroup}|f=${L.fields.map((D=>`${D.fieldPath}:${D.kind}`)).join(",")}`})(l)} to execute ${pr(t)}`);const d=(function(L,D){const O=Oc(D);if(O===void 0)return null;for(const z of Wo(L,O.fieldPath))switch(z.op){case"array-contains-any":return z.value.arrayValue.values||[];case"array-contains":return[z.value]}return null})(u,l),p=(function(L,D){const O=new Map;for(const z of tr(D))for(const b of Wo(L,z.fieldPath))switch(b.op){case"==":case"in":O.set(z.fieldPath.canonicalString(),b.value);break;case"not-in":case"!=":return O.set(z.fieldPath.canonicalString(),b.value),Array.from(O.values())}return null})(u,l),g=(function(L,D){const O=[];let z=!0;for(const b of tr(D)){const w=b.kind===0?Sd(L,b.fieldPath,L.startAt):Pd(L,b.fieldPath,L.startAt);O.push(w.value),z&&(z=w.inclusive)}return new Qr(O,z)})(u,l),v=(function(L,D){const O=[];let z=!0;for(const b of tr(D)){const w=b.kind===0?Pd(L,b.fieldPath,L.endAt):Sd(L,b.fieldPath,L.endAt);O.push(w.value),z&&(z=w.inclusive)}return new Qr(O,z)})(u,l),I=this.In(l,u,g),A=this.In(l,u,v),T=this.Tn(l,u,p),N=this.En(l.indexId,d,I,g.inclusive,A,v.inclusive,T);return k.forEach(N,(M=>r.G(M,t.limit).next((L=>{L.forEach((D=>{const O=K.fromSegments(D.documentKey);o.has(O)||(o=o.add(O),c.push(O))}))}))))})).next((()=>c))}return k.resolve(null)}))}hn(e){let t=this.ln.get(e);return t||(e.filters.length===0?t=[e]:t=Ob(ge.create(e.filters,"and")).map((r=>Bc(e.path,e.collectionGroup,e.orderBy,r.getFilters(),e.limit,e.startAt,e.endAt))),this.ln.set(e,t),t)}En(e,t,r,s,i,o,c){const l=(t!=null?t.length:1)*Math.max(r.length,i.length),u=l/(t!=null?t.length:1),d=[];for(let p=0;p<l;++p){const g=t?this.dn(t[p/u]):ho,v=this.An(e,g,r[p%u],s),I=this.Rn(e,g,i[p%u],o),A=c.map((T=>this.An(e,g,T,!0)));d.push(...this.createRange(v,I,A))}return d}An(e,t,r,s){const i=new ir(e,K.empty(),t,r);return s?i:i.Zt()}Rn(e,t,r,s){const i=new ir(e,K.empty(),t,r);return s?i.Zt():i}Pn(e,t){const r=new Hd(t),s=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,s).next((i=>{let o=null;for(const c of i)r.rn(c)&&(!o||c.fields.length>o.fields.length)&&(o=c);return o}))}getIndexType(e,t){let r=2;const s=this.hn(t);return k.forEach(s,(i=>this.Pn(e,i).next((o=>{o?r!==0&&o.fields.length<(function(l){let u=new ve(Ce.comparator),d=!1;for(const p of l.filters)for(const g of p.getFlattenedFilters())g.field.isKeyField()||(g.op==="array-contains"||g.op==="array-contains-any"?d=!0:u=u.add(g.field));for(const p of l.orderBy)p.field.isKeyField()||(u=u.add(p.field));return u.size+(d?1:0)})(i)&&(r=1):r=0})))).next((()=>(function(o){return o.limit!==null})(t)&&s.length>1&&r===2?1:r))}Vn(e,t){const r=new Ls;for(const s of tr(e)){const i=t.data.field(s.fieldPath);if(i==null)return null;const o=r.Yt(s.kind);sr.vt.It(i,o)}return r.zt()}dn(e){const t=new Ls;return sr.vt.It(e,t.Yt(0)),t.zt()}mn(e,t){const r=new Ls;return sr.vt.It(vi(this.databaseId,t),r.Yt((function(i){const o=tr(i);return o.length===0?0:o[o.length-1].kind})(e))),r.zt()}Tn(e,t,r){if(r===null)return[];let s=[];s.push(new Ls);let i=0;for(const o of tr(e)){const c=r[i++];for(const l of s)if(this.fn(t,o.fieldPath)&&wi(c))s=this.gn(s,o,c);else{const u=l.Yt(o.kind);sr.vt.It(c,u)}}return this.pn(s)}In(e,t,r){return this.Tn(e,t,r.position)}pn(e){const t=[];for(let r=0;r<e.length;++r)t[r]=e[r].zt();return t}gn(e,t,r){const s=[...e],i=[];for(const o of r.arrayValue.values||[])for(const c of s){const l=new Ls;l.seed(c.zt()),sr.vt.It(o,l.Yt(t.kind)),i.push(l)}return i}fn(e,t){return!!e.filters.find((r=>r instanceof le&&r.field.isEqual(t)&&(r.op==="in"||r.op==="not-in")))}getFieldIndexes(e,t){const r=js(e),s=kr(e);return(t?r.U("collectionGroupIndex",IDBKeyRange.bound(t,t)):r.U()).next((i=>{const o=[];return k.forEach(i,(c=>s.get([c.indexId,this.uid]).next((l=>{o.push((function(d,p){const g=p?new pi(p.sequenceNumber,new xt(_r(p.readTime),new K(Mt(p.documentKey)),p.largestBatchId)):pi.empty(),v=d.fields.map((([I,A])=>new xo(Ce.fromServerFormat(I),A)));return new Go(d.indexId,d.collectionGroup,v,g)})(c,l))})))).next((()=>o))}))}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next((t=>t.length===0?null:(t.sort(((r,s)=>{const i=r.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:se(r.collectionGroup,s.collectionGroup)})),t[0].collectionGroup)))}updateCollectionGroup(e,t,r){const s=js(e),i=kr(e);return this.yn(e).next((o=>s.U("collectionGroupIndex",IDBKeyRange.bound(t,t)).next((c=>k.forEach(c,(l=>i.put(qd(l.indexId,this.uid,o,r))))))))}updateIndexEntries(e,t){const r=new Map;return k.forEach(t,((s,i)=>{const o=r.get(s.collectionGroup);return(o?k.resolve(o):this.getFieldIndexes(e,s.collectionGroup)).next((c=>(r.set(s.collectionGroup,c),k.forEach(c,(l=>this.wn(e,s,l).next((u=>{const d=this.Sn(i,l);return u.isEqual(d)?k.resolve():this.bn(e,i,l,u,d)})))))))}))}Dn(e,t,r,s){return Nr(e).put({indexId:s.indexId,uid:this.uid,arrayValue:s.arrayValue,directionalValue:s.directionalValue,orderedDocumentKey:this.mn(r,t.key),documentKey:t.key.path.toArray()})}vn(e,t,r,s){return Nr(e).delete([s.indexId,this.uid,s.arrayValue,s.directionalValue,this.mn(r,t.key),t.key.path.toArray()])}wn(e,t,r){const s=Nr(e);let i=new ve(wn);return s.J({index:"documentKeyIndex",range:IDBKeyRange.only([r.indexId,this.uid,this.mn(r,t)])},((o,c)=>{i=i.add(new ir(r.indexId,t,c.arrayValue,c.directionalValue))})).next((()=>i))}Sn(e,t){let r=new ve(wn);const s=this.Vn(t,e);if(s==null)return r;const i=Oc(t);if(i!=null){const o=e.data.field(i.fieldPath);if(wi(o))for(const c of o.arrayValue.values||[])r=r.add(new ir(t.indexId,e.key,this.dn(c),s))}else r=r.add(new ir(t.indexId,e.key,ho,s));return r}bn(e,t,r,s,i){B("IndexedDbIndexManager","Updating index entries for document '%s'",t.key);const o=[];return(function(l,u,d,p,g){const v=l.getIterator(),I=u.getIterator();let A=Cr(v),T=Cr(I);for(;A||T;){let N=!1,M=!1;if(A&&T){const L=d(A,T);L<0?M=!0:L>0&&(N=!0)}else A!=null?M=!0:N=!0;N?(p(T),T=Cr(I)):M?(g(A),A=Cr(v)):(A=Cr(v),T=Cr(I))}})(s,i,wn,(c=>{o.push(this.Dn(e,t,r,c))}),(c=>{o.push(this.vn(e,t,r,c))})),k.waitFor(o)}yn(e){let t=1;return kr(e).J({index:"sequenceNumberIndex",reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},((r,s,i)=>{i.done(),t=s.sequenceNumber+1})).next((()=>t))}createRange(e,t,r){r=r.sort(((o,c)=>wn(o,c))).filter(((o,c,l)=>!c||wn(o,l[c-1])!==0));const s=[];s.push(e);for(const o of r){const c=wn(o,e),l=wn(o,t);if(c===0)s[0]=e.Zt();else if(c>0&&l<0)s.push(o),s.push(o.Zt());else if(l>0)break}s.push(t);const i=[];for(let o=0;o<s.length;o+=2){if(this.Cn(s[o],s[o+1]))return[];const c=[s[o].indexId,this.uid,s[o].arrayValue,s[o].directionalValue,ho,[]],l=[s[o+1].indexId,this.uid,s[o+1].arrayValue,s[o+1].directionalValue,ho,[]];i.push(IDBKeyRange.bound(c,l))}return i}Cn(e,t){return wn(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(Yd)}getMinOffset(e,t){return k.mapArray(this.hn(t),(r=>this.Pn(e,r).next((s=>s||Y())))).next(Yd)}}function Jd(n){return We(n,"collectionParents")}function Nr(n){return We(n,"indexEntries")}function js(n){return We(n,"indexConfiguration")}function kr(n){return We(n,"indexState")}function Yd(n){X(n.length!==0);let e=n[0].indexState.offset,t=e.largestBatchId;for(let r=1;r<n.length;r++){const s=n[r].indexState.offset;xl(s,e)<0&&(e=s),t<s.largestBatchId&&(t=s.largestBatchId)}return new xt(e.readTime,e.documentKey,t)}/**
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
 */const Xd={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0};class gt{constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}static withCacheSize(e){return new gt(e,gt.DEFAULT_COLLECTION_PERCENTILE,gt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}}/**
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
 */function hg(n,e,t){const r=n.store("mutations"),s=n.store("documentMutations"),i=[],o=IDBKeyRange.only(t.batchId);let c=0;const l=r.J({range:o},((d,p,g)=>(c++,g.delete())));i.push(l.next((()=>{X(c===1)})));const u=[];for(const d of t.mutations){const p=fp(e,d.key.path,t.batchId);i.push(s.delete(p)),u.push(d.key)}return k.waitFor(i).next((()=>u))}function Zo(n){if(!n)return 0;let e;if(n.document)e=n.document;else if(n.unknownDocument)e=n.unknownDocument;else{if(!n.noDocument)throw Y();e=n.noDocument}return JSON.stringify(e).length}/**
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
 */gt.DEFAULT_COLLECTION_PERCENTILE=10,gt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,gt.DEFAULT=new gt(41943040,gt.DEFAULT_COLLECTION_PERCENTILE,gt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),gt.DISABLED=new gt(-1,0,0);class Ea{constructor(e,t,r,s){this.userId=e,this.serializer=t,this.indexManager=r,this.referenceDelegate=s,this.Fn={}}static lt(e,t,r,s){X(e.uid!=="");const i=e.isAuthenticated()?e.uid:"";return new Ea(i,t,r,s)}checkEmpty(e){let t=!0;const r=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return In(e).J({index:"userMutationsIndex",range:r},((s,i,o)=>{t=!1,o.done()})).next((()=>t))}addMutationBatch(e,t,r,s){const i=Fr(e),o=In(e);return o.add({}).next((c=>{X(typeof c=="number");const l=new Vl(c,t,r,s),u=(function(v,I,A){const T=A.baseMutations.map((M=>Jo(v.ct,M))),N=A.mutations.map((M=>Jo(v.ct,M)));return{userId:I,batchId:A.batchId,localWriteTimeMs:A.localWriteTime.toMillis(),baseMutations:T,mutations:N}})(this.serializer,this.userId,l),d=[];let p=new ve(((g,v)=>se(g.canonicalString(),v.canonicalString())));for(const g of s){const v=fp(this.userId,g.key.path,c);p=p.add(g.key.path.popLast()),d.push(o.put(u)),d.push(i.put(v,vT))}return p.forEach((g=>{d.push(this.indexManager.addToCollectionParentIndex(e,g))})),e.addOnCommittedListener((()=>{this.Fn[c]=l.keys()})),k.waitFor(d).next((()=>l))}))}lookupMutationBatch(e,t){return In(e).get(t).next((r=>r?(X(r.userId===this.userId),rr(this.serializer,r)):null))}Mn(e,t){return this.Fn[t]?k.resolve(this.Fn[t]):this.lookupMutationBatch(e,t).next((r=>{if(r){const s=r.keys();return this.Fn[t]=s,s}return null}))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,s=IDBKeyRange.lowerBound([this.userId,r]);let i=null;return In(e).J({index:"userMutationsIndex",range:s},((o,c,l)=>{c.userId===this.userId&&(X(c.batchId>=r),i=rr(this.serializer,c)),l.done()})).next((()=>i))}getHighestUnacknowledgedBatchId(e){const t=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]);let r=-1;return In(e).J({index:"userMutationsIndex",range:t,reverse:!0},((s,i,o)=>{r=i.batchId,o.done()})).next((()=>r))}getAllMutationBatches(e){const t=IDBKeyRange.bound([this.userId,-1],[this.userId,Number.POSITIVE_INFINITY]);return In(e).U("userMutationsIndex",t).next((r=>r.map((s=>rr(this.serializer,s)))))}getAllMutationBatchesAffectingDocumentKey(e,t){const r=Ao(this.userId,t.path),s=IDBKeyRange.lowerBound(r),i=[];return Fr(e).J({range:s},((o,c,l)=>{const[u,d,p]=o,g=Mt(d);if(u===this.userId&&t.path.isEqual(g))return In(e).get(p).next((v=>{if(!v)throw Y();X(v.userId===this.userId),i.push(rr(this.serializer,v))}));l.done()})).next((()=>i))}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new ve(se);const s=[];return t.forEach((i=>{const o=Ao(this.userId,i.path),c=IDBKeyRange.lowerBound(o),l=Fr(e).J({range:c},((u,d,p)=>{const[g,v,I]=u,A=Mt(v);g===this.userId&&i.path.isEqual(A)?r=r.add(I):p.done()}));s.push(l)})),k.waitFor(s).next((()=>this.xn(e,r)))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,s=r.length+1,i=Ao(this.userId,r),o=IDBKeyRange.lowerBound(i);let c=new ve(se);return Fr(e).J({range:o},((l,u,d)=>{const[p,g,v]=l,I=Mt(g);p===this.userId&&r.isPrefixOf(I)?I.length===s&&(c=c.add(v)):d.done()})).next((()=>this.xn(e,c)))}xn(e,t){const r=[],s=[];return t.forEach((i=>{s.push(In(e).get(i).next((o=>{if(o===null)throw Y();X(o.userId===this.userId),r.push(rr(this.serializer,o))})))})),k.waitFor(s).next((()=>r))}removeMutationBatch(e,t){return hg(e._e,this.userId,t).next((r=>(e.addOnCommittedListener((()=>{this.On(t.batchId)})),k.forEach(r,(s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))))}On(e){delete this.Fn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next((t=>{if(!t)return k.resolve();const r=IDBKeyRange.lowerBound((function(o){return[o]})(this.userId)),s=[];return Fr(e).J({range:r},((i,o,c)=>{if(i[0]===this.userId){const l=Mt(i[1]);s.push(l)}else c.done()})).next((()=>{X(s.length===0)}))}))}containsKey(e,t){return dg(e,this.userId,t)}Nn(e){return fg(e).get(this.userId).next((t=>t||{userId:this.userId,lastAcknowledgedBatchId:-1,lastStreamToken:""}))}}function dg(n,e,t){const r=Ao(e,t.path),s=r[1],i=IDBKeyRange.lowerBound(r);let o=!1;return Fr(n).J({range:i,H:!0},((c,l,u)=>{const[d,p,g]=c;d===e&&p===s&&(o=!0),u.done()})).next((()=>o))}function In(n){return We(n,"mutations")}function Fr(n){return We(n,"documentMutations")}function fg(n){return We(n,"mutationQueues")}/**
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
 */class yr{constructor(e){this.Ln=e}next(){return this.Ln+=2,this.Ln}static Bn(){return new yr(0)}static kn(){return new yr(-1)}}/**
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
 */class jb{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.qn(e).next((t=>{const r=new yr(t.highestTargetId);return t.highestTargetId=r.next(),this.Qn(e,t).next((()=>t.highestTargetId))}))}getLastRemoteSnapshotVersion(e){return this.qn(e).next((t=>ee.fromTimestamp(new Pe(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds))))}getHighestSequenceNumber(e){return this.qn(e).next((t=>t.highestListenSequenceNumber))}setTargetsMetadata(e,t,r){return this.qn(e).next((s=>(s.highestListenSequenceNumber=t,r&&(s.lastRemoteSnapshotVersion=r.toTimestamp()),t>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=t),this.Qn(e,s))))}addTargetData(e,t){return this.Kn(e,t).next((()=>this.qn(e).next((r=>(r.targetCount+=1,this.$n(t,r),this.Qn(e,r))))))}updateTargetData(e,t){return this.Kn(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next((()=>Dr(e).delete(t.targetId))).next((()=>this.qn(e))).next((r=>(X(r.targetCount>0),r.targetCount-=1,this.Qn(e,r))))}removeTargets(e,t,r){let s=0;const i=[];return Dr(e).J(((o,c)=>{const l=Qs(c);l.sequenceNumber<=t&&r.get(l.targetId)===null&&(s++,i.push(this.removeTargetData(e,l)))})).next((()=>k.waitFor(i))).next((()=>s))}forEachTarget(e,t){return Dr(e).J(((r,s)=>{const i=Qs(s);t(i)}))}qn(e){return Zd(e).get("targetGlobalKey").next((t=>(X(t!==null),t)))}Qn(e,t){return Zd(e).put("targetGlobalKey",t)}Kn(e,t){return Dr(e).put(ag(this.serializer,t))}$n(e,t){let r=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,r=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,r=!0),r}getTargetCount(e){return this.qn(e).next((t=>t.targetCount))}getTargetData(e,t){const r=pr(t),s=IDBKeyRange.bound([r,Number.NEGATIVE_INFINITY],[r,Number.POSITIVE_INFINITY]);let i=null;return Dr(e).J({range:s,index:"queryTargetsIndex"},((o,c,l)=>{const u=Qs(c);Ci(t,u.target)&&(i=u,l.done())})).next((()=>i))}addMatchingKeys(e,t,r){const s=[],i=Rn(e);return t.forEach((o=>{const c=dt(o.path);s.push(i.put({targetId:r,path:c})),s.push(this.referenceDelegate.addReference(e,r,o))})),k.waitFor(s)}removeMatchingKeys(e,t,r){const s=Rn(e);return k.forEach(t,(i=>{const o=dt(i.path);return k.waitFor([s.delete([r,o]),this.referenceDelegate.removeReference(e,r,i)])}))}removeMatchingKeysForTargetId(e,t){const r=Rn(e),s=IDBKeyRange.bound([t],[t+1],!1,!0);return r.delete(s)}getMatchingKeysForTargetId(e,t){const r=IDBKeyRange.bound([t],[t+1],!1,!0),s=Rn(e);let i=ie();return s.J({range:r,H:!0},((o,c,l)=>{const u=Mt(o[1]),d=new K(u);i=i.add(d)})).next((()=>i))}containsKey(e,t){const r=dt(t.path),s=IDBKeyRange.bound([r],[op(r)],!1,!0);let i=0;return Rn(e).J({index:"documentTargetsIndex",H:!0,range:s},(([o,c],l,u)=>{o!==0&&(i++,u.done())})).next((()=>i>0))}ot(e,t){return Dr(e).get(t).next((r=>r?Qs(r):null))}}function Dr(n){return We(n,"targets")}function Zd(n){return We(n,"targetGlobal")}function Rn(n){return We(n,"targetDocuments")}/**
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
 */function ef([n,e],[t,r]){const s=se(n,t);return s===0?se(e,r):s}class Fb{constructor(e){this.Un=e,this.buffer=new ve(ef),this.Wn=0}Gn(){return++this.Wn}zn(e){const t=[e,this.Gn()];if(this.buffer.size<this.Un)this.buffer=this.buffer.add(t);else{const r=this.buffer.last();ef(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}}class Ub{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.jn=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Hn(6e4)}stop(){this.jn&&(this.jn.cancel(),this.jn=null)}get started(){return this.jn!==null}Hn(e){B("LruGarbageCollector",`Garbage collection scheduled in ${e}ms`),this.jn=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.jn=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){zn(t)?B("LruGarbageCollector","Ignoring IndexedDB error during garbage collection: ",t):await qn(t)}await this.Hn(3e5)}))}}class Bb{constructor(e,t){this.Jn=e,this.params=t}calculateTargetCount(e,t){return this.Jn.Yn(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return k.resolve(_t.oe);const r=new Fb(t);return this.Jn.forEachTarget(e,(s=>r.zn(s.sequenceNumber))).next((()=>this.Jn.Zn(e,(s=>r.zn(s))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.Jn.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Jn.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(B("LruGarbageCollector","Garbage collection skipped; disabled"),k.resolve(Xd)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(B("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Xd):this.Xn(e,t)))}getCacheSize(e){return this.Jn.getCacheSize(e)}Xn(e,t){let r,s,i,o,c,l,u;const d=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((p=>(p>this.params.maximumSequenceNumbersToCollect?(B("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${p}`),s=this.params.maximumSequenceNumbersToCollect):s=p,o=Date.now(),this.nthSequenceNumber(e,s)))).next((p=>(r=p,c=Date.now(),this.removeTargets(e,r,t)))).next((p=>(i=p,l=Date.now(),this.removeOrphanedDocuments(e,r)))).next((p=>(u=Date.now(),Mr()<=ae.DEBUG&&B("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-d}ms
	Determined least recently used ${s} in `+(c-o)+`ms
	Removed ${i} targets in `+(l-c)+`ms
	Removed ${p} documents in `+(u-l)+`ms
Total Duration: ${u-d}ms`),k.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:p}))))}}function $b(n,e){return new Bb(n,e)}/**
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
 */class qb{constructor(e,t){this.db=e,this.garbageCollector=$b(this,t)}Yn(e){const t=this.er(e);return this.db.getTargetCache().getTargetCount(e).next((r=>t.next((s=>r+s))))}er(e){let t=0;return this.Zn(e,(r=>{t++})).next((()=>t))}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}Zn(e,t){return this.tr(e,((r,s)=>t(s)))}addReference(e,t,r){return fo(e,r)}removeReference(e,t,r){return fo(e,r)}removeTargets(e,t,r){return this.db.getTargetCache().removeTargets(e,t,r)}markPotentiallyOrphaned(e,t){return fo(e,t)}nr(e,t){return(function(s,i){let o=!1;return fg(s).Y((c=>dg(s,c,i).next((l=>(l&&(o=!0),k.resolve(!l)))))).next((()=>o))})(e,t)}removeOrphanedDocuments(e,t){const r=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[];let i=0;return this.tr(e,((o,c)=>{if(c<=t){const l=this.nr(e,o).next((u=>{if(!u)return i++,r.getEntry(e,o).next((()=>(r.removeEntry(o,ee.min()),Rn(e).delete((function(p){return[0,dt(p.path)]})(o)))))}));s.push(l)}})).next((()=>k.waitFor(s))).next((()=>r.apply(e))).next((()=>i))}removeTarget(e,t){const r=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,r)}updateLimboDocument(e,t){return fo(e,t)}tr(e,t){const r=Rn(e);let s,i=_t.oe;return r.J({index:"documentTargetsIndex"},(([o,c],{path:l,sequenceNumber:u})=>{o===0?(i!==_t.oe&&t(new K(Mt(s)),i),i=u,s=l):i=_t.oe})).next((()=>{i!==_t.oe&&t(new K(Mt(s)),i)}))}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}}function fo(n,e){return Rn(n).put((function(r,s){return{targetId:0,path:dt(r.path),sequenceNumber:s}})(e,n.currentSequenceNumber))}/**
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
 */class mg{constructor(){this.changes=new Gn((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Ve.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const r=this.changes.get(t);return r!==void 0?k.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class zb{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,r){return Xn(e).put(r)}removeEntry(e,t,r){return Xn(e).delete((function(i,o){const c=i.path.toArray();return[c.slice(0,c.length-2),c[c.length-2],Yo(o),c[c.length-1]]})(t,r))}updateMetadata(e,t){return this.getMetadata(e).next((r=>(r.byteSize+=t,this.rr(e,r))))}getEntry(e,t){let r=Ve.newInvalidDocument(t);return Xn(e).J({index:"documentKeyIndex",range:IDBKeyRange.only(Fs(t))},((s,i)=>{r=this.ir(t,i)})).next((()=>r))}sr(e,t){let r={size:0,document:Ve.newInvalidDocument(t)};return Xn(e).J({index:"documentKeyIndex",range:IDBKeyRange.only(Fs(t))},((s,i)=>{r={document:this.ir(t,i),size:Zo(i)}})).next((()=>r))}getEntries(e,t){let r=Et();return this._r(e,t,((s,i)=>{const o=this.ir(s,i);r=r.insert(s,o)})).next((()=>r))}ar(e,t){let r=Et(),s=new be(K.comparator);return this._r(e,t,((i,o)=>{const c=this.ir(i,o);r=r.insert(i,c),s=s.insert(i,Zo(o))})).next((()=>({documents:r,ur:s})))}_r(e,t,r){if(t.isEmpty())return k.resolve();let s=new ve(rf);t.forEach((l=>s=s.add(l)));const i=IDBKeyRange.bound(Fs(s.first()),Fs(s.last())),o=s.getIterator();let c=o.getNext();return Xn(e).J({index:"documentKeyIndex",range:i},((l,u,d)=>{const p=K.fromSegments([...u.prefixPath,u.collectionGroup,u.documentId]);for(;c&&rf(c,p)<0;)r(c,null),c=o.getNext();c&&c.isEqual(p)&&(r(c,u),c=o.hasNext()?o.getNext():null),c?d.$(Fs(c)):d.done()})).next((()=>{for(;c;)r(c,null),c=o.hasNext()?o.getNext():null}))}getDocumentsMatchingQuery(e,t,r,s,i){const o=t.path,c=[o.popLast().toArray(),o.lastSegment(),Yo(r.readTime),r.documentKey.path.isEmpty()?"":r.documentKey.path.lastSegment()],l=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return Xn(e).U(IDBKeyRange.bound(c,l,!0)).next((u=>{i==null||i.incrementDocumentReadCount(u.length);let d=Et();for(const p of u){const g=this.ir(K.fromSegments(p.prefixPath.concat(p.collectionGroup,p.documentId)),p);g.isFoundDocument()&&(ki(t,g)||s.has(g.key))&&(d=d.insert(g.key,g))}return d}))}getAllFromCollectionGroup(e,t,r,s){let i=Et();const o=nf(t,r),c=nf(t,xt.max());return Xn(e).J({index:"collectionGroupIndex",range:IDBKeyRange.bound(o,c,!0)},((l,u,d)=>{const p=this.ir(K.fromSegments(u.prefixPath.concat(u.collectionGroup,u.documentId)),u);i=i.insert(p.key,p),i.size===s&&d.done()})).next((()=>i))}newChangeBuffer(e){return new Gb(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next((t=>t.byteSize))}getMetadata(e){return tf(e).get("remoteDocumentGlobalKey").next((t=>(X(!!t),t)))}rr(e,t){return tf(e).put("remoteDocumentGlobalKey",t)}ir(e,t){if(t){const r=Sb(this.serializer,t);if(!(r.isNoDocument()&&r.version.isEqual(ee.min())))return r}return Ve.newInvalidDocument(e)}}function pg(n){return new zb(n)}class Gb extends mg{constructor(e,t){super(),this.cr=e,this.trackRemovals=t,this.lr=new Gn((r=>r.toString()),((r,s)=>r.isEqual(s)))}applyChanges(e){const t=[];let r=0,s=new ve(((i,o)=>se(i.canonicalString(),o.canonicalString())));return this.changes.forEach(((i,o)=>{const c=this.lr.get(i);if(t.push(this.cr.removeEntry(e,i,c.readTime)),o.isValidDocument()){const l=Bd(this.cr.serializer,o);s=s.add(i.path.popLast());const u=Zo(l);r+=u-c.size,t.push(this.cr.addEntry(e,i,l))}else if(r-=c.size,this.trackRemovals){const l=Bd(this.cr.serializer,o.convertToNoDocument(ee.min()));t.push(this.cr.addEntry(e,i,l))}})),s.forEach((i=>{t.push(this.cr.indexManager.addToCollectionParentIndex(e,i))})),t.push(this.cr.updateMetadata(e,r)),k.waitFor(t)}getFromCache(e,t){return this.cr.sr(e,t).next((r=>(this.lr.set(t,{size:r.size,readTime:r.document.readTime}),r.document)))}getAllFromCache(e,t){return this.cr.ar(e,t).next((({documents:r,ur:s})=>(s.forEach(((i,o)=>{this.lr.set(i,{size:o,readTime:r.get(i).readTime})})),r)))}}function tf(n){return We(n,"remoteDocumentGlobal")}function Xn(n){return We(n,"remoteDocumentsV14")}function Fs(n){const e=n.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function nf(n,e){const t=e.documentKey.path.toArray();return[n,Yo(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function rf(n,e){const t=n.path.toArray(),r=e.path.toArray();let s=0;for(let i=0;i<t.length-2&&i<r.length-2;++i)if(s=se(t[i],r[i]),s)return s;return s=se(t.length,r.length),s||(s=se(t[t.length-2],r[r.length-2]),s||se(t[t.length-1],r[r.length-1]))}/**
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
 */class Kb{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class gg{constructor(e,t,r,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((s=>(r=s,this.remoteDocumentCache.getEntry(e,t)))).next((s=>(r!==null&&ni(r.mutation,s,yt.empty(),Pe.now()),s)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,ie()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=ie()){const s=Lt();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,r).next((i=>{let o=Ws();return i.forEach(((c,l)=>{o=o.insert(c,l.overlayedDocument)})),o}))))}getOverlayedDocuments(e,t){const r=Lt();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,ie())))}populateOverlays(e,t,r){const s=[];return r.forEach((i=>{t.has(i)||s.push(i)})),this.documentOverlayCache.getOverlays(e,s).next((i=>{i.forEach(((o,c)=>{t.set(o,c)}))}))}computeViews(e,t,r,s){let i=Et();const o=ti(),c=(function(){return ti()})();return t.forEach(((l,u)=>{const d=r.get(u.key);s.has(u.key)&&(d===void 0||d.mutation instanceof hn)?i=i.insert(u.key,u):d!==void 0?(o.set(u.key,d.mutation.getFieldMask()),ni(d.mutation,u,d.mutation.getFieldMask(),Pe.now())):o.set(u.key,yt.empty())})),this.recalculateAndSaveOverlays(e,i).next((l=>(l.forEach(((u,d)=>o.set(u,d))),t.forEach(((u,d)=>{var p;return c.set(u,new Kb(d,(p=o.get(u))!==null&&p!==void 0?p:null))})),c)))}recalculateAndSaveOverlays(e,t){const r=ti();let s=new be(((o,c)=>o-c)),i=ie();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((o=>{for(const c of o)c.keys().forEach((l=>{const u=t.get(l);if(u===null)return;let d=r.get(l)||yt.empty();d=c.applyToLocalView(u,d),r.set(l,d);const p=(s.get(c.batchId)||ie()).add(l);s=s.insert(c.batchId,p)}))})).next((()=>{const o=[],c=s.getReverseIterator();for(;c.hasNext();){const l=c.getNext(),u=l.key,d=l.value,p=Lp();d.forEach((g=>{if(!i.has(g)){const v=zp(t.get(g),r.get(g));v!==null&&p.set(g,v),i=i.add(g)}})),o.push(this.documentOverlayCache.saveOverlays(e,u,p))}return k.waitFor(o)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,s){return(function(o){return K.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Cp(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,s):this.getDocumentsMatchingCollectionQuery(e,t,r,s)}getNextDocuments(e,t,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,s).next((i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,s-i.size):k.resolve(Lt());let c=-1,l=i;return o.next((u=>k.forEach(u,((d,p)=>(c<p.largestBatchId&&(c=p.largestBatchId),i.get(d)?k.resolve():this.remoteDocumentCache.getEntry(e,d).next((g=>{l=l.insert(d,g)}))))).next((()=>this.populateOverlays(e,u,i))).next((()=>this.computeViews(e,l,u,ie()))).next((d=>({batchId:c,changes:Mp(d)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new K(t)).next((r=>{let s=Ws();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,s){const i=t.collectionGroup;let o=Ws();return this.indexManager.getCollectionParents(e,i).next((c=>k.forEach(c,(l=>{const u=(function(p,g){return new ds(g,null,p.explicitOrderBy.slice(),p.filters.slice(),p.limit,p.limitType,p.startAt,p.endAt)})(t,l.child(i));return this.getDocumentsMatchingCollectionQuery(e,u,r,s).next((d=>{d.forEach(((p,g)=>{o=o.insert(p,g)}))}))})).next((()=>o))))}getDocumentsMatchingCollectionQuery(e,t,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s)))).next((o=>{i.forEach(((l,u)=>{const d=u.getKey();o.get(d)===null&&(o=o.insert(d,Ve.newInvalidDocument(d)))}));let c=Ws();return o.forEach(((l,u)=>{const d=i.get(l);d!==void 0&&ni(d.mutation,u,yt.empty(),Pe.now()),ki(t,u)&&(c=c.insert(l,u))})),c}))}}/**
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
 */class Wb{constructor(e){this.serializer=e,this.hr=new Map,this.Pr=new Map}getBundleMetadata(e,t){return k.resolve(this.hr.get(t))}saveBundleMetadata(e,t){return this.hr.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:ft(s.createTime)}})(t)),k.resolve()}getNamedQuery(e,t){return k.resolve(this.Pr.get(t))}saveNamedQuery(e,t){return this.Pr.set(t.name,(function(s){return{name:s.name,query:cg(s.bundledQuery),readTime:ft(s.readTime)}})(t)),k.resolve()}}/**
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
 */class Hb{constructor(){this.overlays=new be(K.comparator),this.Ir=new Map}getOverlay(e,t){return k.resolve(this.overlays.get(t))}getOverlays(e,t){const r=Lt();return k.forEach(t,(s=>this.getOverlay(e,s).next((i=>{i!==null&&r.set(s,i)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((s,i)=>{this.ht(e,t,i)})),k.resolve()}removeOverlaysForBatchId(e,t,r){const s=this.Ir.get(r);return s!==void 0&&(s.forEach((i=>this.overlays=this.overlays.remove(i))),this.Ir.delete(r)),k.resolve()}getOverlaysForCollection(e,t,r){const s=Lt(),i=t.length+1,o=new K(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){const l=c.getNext().value,u=l.getKey();if(!t.isPrefixOf(u.path))break;u.path.length===i&&l.largestBatchId>r&&s.set(l.getKey(),l)}return k.resolve(s)}getOverlaysForCollectionGroup(e,t,r,s){let i=new be(((u,d)=>u-d));const o=this.overlays.getIterator();for(;o.hasNext();){const u=o.getNext().value;if(u.getKey().getCollectionGroup()===t&&u.largestBatchId>r){let d=i.get(u.largestBatchId);d===null&&(d=Lt(),i=i.insert(u.largestBatchId,d)),d.set(u.getKey(),u)}}const c=Lt(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach(((u,d)=>c.set(u,d))),!(c.size()>=s)););return k.resolve(c)}ht(e,t,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.Ir.get(s.largestBatchId).delete(r.key);this.Ir.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Ml(t,r));let i=this.Ir.get(t);i===void 0&&(i=ie(),this.Ir.set(t,i)),this.Ir.set(t,i.add(r.key))}}/**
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
 */class Qb{constructor(){this.sessionToken=Ue.EMPTY_BYTE_STRING}getSessionToken(e){return k.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,k.resolve()}}/**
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
 */class $l{constructor(){this.Tr=new ve(He.Er),this.dr=new ve(He.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(e,t){const r=new He(e,t);this.Tr=this.Tr.add(r),this.dr=this.dr.add(r)}Rr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Vr(new He(e,t))}mr(e,t){e.forEach((r=>this.removeReference(r,t)))}gr(e){const t=new K(new pe([])),r=new He(t,e),s=new He(t,e+1),i=[];return this.dr.forEachInRange([r,s],(o=>{this.Vr(o),i.push(o.key)})),i}pr(){this.Tr.forEach((e=>this.Vr(e)))}Vr(e){this.Tr=this.Tr.delete(e),this.dr=this.dr.delete(e)}yr(e){const t=new K(new pe([])),r=new He(t,e),s=new He(t,e+1);let i=ie();return this.dr.forEachInRange([r,s],(o=>{i=i.add(o.key)})),i}containsKey(e){const t=new He(e,0),r=this.Tr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}}class He{constructor(e,t){this.key=e,this.wr=t}static Er(e,t){return K.comparator(e.key,t.key)||se(e.wr,t.wr)}static Ar(e,t){return se(e.wr,t.wr)||K.comparator(e.key,t.key)}}/**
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
 */class Jb{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.Sr=1,this.br=new ve(He.Er)}checkEmpty(e){return k.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,s){const i=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new Vl(i,t,r,s);this.mutationQueue.push(o);for(const c of s)this.br=this.br.add(new He(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return k.resolve(o)}lookupMutationBatch(e,t){return k.resolve(this.Dr(t))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,s=this.vr(r),i=s<0?0:s;return k.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return k.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(e){return k.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const r=new He(t,0),s=new He(t,Number.POSITIVE_INFINITY),i=[];return this.br.forEachInRange([r,s],(o=>{const c=this.Dr(o.wr);i.push(c)})),k.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new ve(se);return t.forEach((s=>{const i=new He(s,0),o=new He(s,Number.POSITIVE_INFINITY);this.br.forEachInRange([i,o],(c=>{r=r.add(c.wr)}))})),k.resolve(this.Cr(r))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,s=r.length+1;let i=r;K.isDocumentKey(i)||(i=i.child(""));const o=new He(new K(i),0);let c=new ve(se);return this.br.forEachWhile((l=>{const u=l.key.path;return!!r.isPrefixOf(u)&&(u.length===s&&(c=c.add(l.wr)),!0)}),o),k.resolve(this.Cr(c))}Cr(e){const t=[];return e.forEach((r=>{const s=this.Dr(r);s!==null&&t.push(s)})),t}removeMutationBatch(e,t){X(this.Fr(t.batchId,"removed")===0),this.mutationQueue.shift();let r=this.br;return k.forEach(t.mutations,(s=>{const i=new He(s.key,t.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)})).next((()=>{this.br=r}))}On(e){}containsKey(e,t){const r=new He(t,0),s=this.br.firstAfterOrEqual(r);return k.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,k.resolve()}Fr(e,t){return this.vr(e)}vr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Dr(e){const t=this.vr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class Yb{constructor(e){this.Mr=e,this.docs=(function(){return new be(K.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const r=t.key,s=this.docs.get(r),i=s?s.size:0,o=this.Mr(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const r=this.docs.get(t);return k.resolve(r?r.document.mutableCopy():Ve.newInvalidDocument(t))}getEntries(e,t){let r=Et();return t.forEach((s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():Ve.newInvalidDocument(s))})),k.resolve(r)}getDocumentsMatchingQuery(e,t,r,s){let i=Et();const o=t.path,c=new K(o.child("")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){const{key:u,value:{document:d}}=l.getNext();if(!o.isPrefixOf(u.path))break;u.path.length>o.length+1||xl(cp(d),r)<=0||(s.has(d.key)||ki(t,d))&&(i=i.insert(d.key,d.mutableCopy()))}return k.resolve(i)}getAllFromCollectionGroup(e,t,r,s){Y()}Or(e,t){return k.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new Xb(this)}getSize(e){return k.resolve(this.size)}}class Xb extends mg{constructor(e){super(),this.cr=e}applyChanges(e){const t=[];return this.changes.forEach(((r,s)=>{s.isValidDocument()?t.push(this.cr.addEntry(e,s)):this.cr.removeEntry(r)})),k.waitFor(t)}getFromCache(e,t){return this.cr.getEntry(e,t)}getAllFromCache(e,t){return this.cr.getEntries(e,t)}}/**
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
 */class Zb{constructor(e){this.persistence=e,this.Nr=new Gn((t=>pr(t)),Ci),this.lastRemoteSnapshotVersion=ee.min(),this.highestTargetId=0,this.Lr=0,this.Br=new $l,this.targetCount=0,this.kr=yr.Bn()}forEachTarget(e,t){return this.Nr.forEach(((r,s)=>t(s))),k.resolve()}getLastRemoteSnapshotVersion(e){return k.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return k.resolve(this.Lr)}allocateTargetId(e){return this.highestTargetId=this.kr.next(),k.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Lr&&(this.Lr=t),k.resolve()}Kn(e){this.Nr.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.kr=new yr(t),this.highestTargetId=t),e.sequenceNumber>this.Lr&&(this.Lr=e.sequenceNumber)}addTargetData(e,t){return this.Kn(t),this.targetCount+=1,k.resolve()}updateTargetData(e,t){return this.Kn(t),k.resolve()}removeTargetData(e,t){return this.Nr.delete(t.target),this.Br.gr(t.targetId),this.targetCount-=1,k.resolve()}removeTargets(e,t,r){let s=0;const i=[];return this.Nr.forEach(((o,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.Nr.delete(o),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)})),k.waitFor(i).next((()=>s))}getTargetCount(e){return k.resolve(this.targetCount)}getTargetData(e,t){const r=this.Nr.get(t)||null;return k.resolve(r)}addMatchingKeys(e,t,r){return this.Br.Rr(t,r),k.resolve()}removeMatchingKeys(e,t,r){this.Br.mr(t,r);const s=this.persistence.referenceDelegate,i=[];return s&&t.forEach((o=>{i.push(s.markPotentiallyOrphaned(e,o))})),k.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.Br.gr(t),k.resolve()}getMatchingKeysForTargetId(e,t){const r=this.Br.yr(t);return k.resolve(r)}containsKey(e,t){return k.resolve(this.Br.containsKey(t))}}/**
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
 */class _g{constructor(e,t){this.qr={},this.overlays={},this.Qr=new _t(0),this.Kr=!1,this.Kr=!0,this.$r=new Qb,this.referenceDelegate=e(this),this.Ur=new Zb(this),this.indexManager=new Mb,this.remoteDocumentCache=(function(s){return new Yb(s)})((r=>this.referenceDelegate.Wr(r))),this.serializer=new og(t),this.Gr=new Wb(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Hb,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.qr[e.toKey()];return r||(r=new Jb(t,this.referenceDelegate),this.qr[e.toKey()]=r),r}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(e,t,r){B("MemoryPersistence","Starting transaction:",e);const s=new e0(this.Qr.next());return this.referenceDelegate.zr(),r(s).next((i=>this.referenceDelegate.jr(s).next((()=>i)))).toPromise().then((i=>(s.raiseOnCommittedEvent(),i)))}Hr(e,t){return k.or(Object.values(this.qr).map((r=>()=>r.containsKey(e,t))))}}class e0 extends up{constructor(e){super(),this.currentSequenceNumber=e}}class Ta{constructor(e){this.persistence=e,this.Jr=new $l,this.Yr=null}static Zr(e){return new Ta(e)}get Xr(){if(this.Yr)return this.Yr;throw Y()}addReference(e,t,r){return this.Jr.addReference(r,t),this.Xr.delete(r.toString()),k.resolve()}removeReference(e,t,r){return this.Jr.removeReference(r,t),this.Xr.add(r.toString()),k.resolve()}markPotentiallyOrphaned(e,t){return this.Xr.add(t.toString()),k.resolve()}removeTarget(e,t){this.Jr.gr(t.targetId).forEach((s=>this.Xr.add(s.toString())));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((s=>{s.forEach((i=>this.Xr.add(i.toString())))})).next((()=>r.removeTargetData(e,t)))}zr(){this.Yr=new Set}jr(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return k.forEach(this.Xr,(r=>{const s=K.fromPath(r);return this.ei(e,s).next((i=>{i||t.removeEntry(s,ee.min())}))})).next((()=>(this.Yr=null,t.apply(e))))}updateLimboDocument(e,t){return this.ei(e,t).next((r=>{r?this.Xr.delete(t.toString()):this.Xr.add(t.toString())}))}Wr(e){return 0}ei(e,t){return k.or([()=>k.resolve(this.Jr.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Hr(e,t)])}}/**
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
 */class t0{constructor(e){this.serializer=e}O(e,t,r,s){const i=new pa("createOrUpgrade",t);r<1&&s>=1&&((function(l){l.createObjectStore("owner")})(e),(function(l){l.createObjectStore("mutationQueues",{keyPath:"userId"}),l.createObjectStore("mutations",{keyPath:"batchId",autoIncrement:!0}).createIndex("userMutationsIndex",_d,{unique:!0}),l.createObjectStore("documentMutations")})(e),sf(e),(function(l){l.createObjectStore("remoteDocuments")})(e));let o=k.resolve();return r<3&&s>=3&&(r!==0&&((function(l){l.deleteObjectStore("targetDocuments"),l.deleteObjectStore("targets"),l.deleteObjectStore("targetGlobal")})(e),sf(e)),o=o.next((()=>(function(l){const u=l.store("targetGlobal"),d={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:ee.min().toTimestamp(),targetCount:0};return u.put("targetGlobalKey",d)})(i)))),r<4&&s>=4&&(r!==0&&(o=o.next((()=>(function(l,u){return u.store("mutations").U().next((d=>{l.deleteObjectStore("mutations"),l.createObjectStore("mutations",{keyPath:"batchId",autoIncrement:!0}).createIndex("userMutationsIndex",_d,{unique:!0});const p=u.store("mutations"),g=d.map((v=>p.put(v)));return k.waitFor(g)}))})(e,i)))),o=o.next((()=>{(function(l){l.createObjectStore("clientMetadata",{keyPath:"clientId"})})(e)}))),r<5&&s>=5&&(o=o.next((()=>this.ni(i)))),r<6&&s>=6&&(o=o.next((()=>((function(l){l.createObjectStore("remoteDocumentGlobal")})(e),this.ri(i))))),r<7&&s>=7&&(o=o.next((()=>this.ii(i)))),r<8&&s>=8&&(o=o.next((()=>this.si(e,i)))),r<9&&s>=9&&(o=o.next((()=>{(function(l){l.objectStoreNames.contains("remoteDocumentChanges")&&l.deleteObjectStore("remoteDocumentChanges")})(e)}))),r<10&&s>=10&&(o=o.next((()=>this.oi(i)))),r<11&&s>=11&&(o=o.next((()=>{(function(l){l.createObjectStore("bundles",{keyPath:"bundleId"})})(e),(function(l){l.createObjectStore("namedQueries",{keyPath:"name"})})(e)}))),r<12&&s>=12&&(o=o.next((()=>{(function(l){const u=l.createObjectStore("documentOverlays",{keyPath:NT});u.createIndex("collectionPathOverlayIndex",kT,{unique:!1}),u.createIndex("collectionGroupOverlayIndex",DT,{unique:!1})})(e)}))),r<13&&s>=13&&(o=o.next((()=>(function(l){const u=l.createObjectStore("remoteDocumentsV14",{keyPath:wT});u.createIndex("documentKeyIndex",IT),u.createIndex("collectionGroupIndex",ET)})(e))).next((()=>this._i(e,i))).next((()=>e.deleteObjectStore("remoteDocuments")))),r<14&&s>=14&&(o=o.next((()=>this.ai(e,i)))),r<15&&s>=15&&(o=o.next((()=>(function(l){l.createObjectStore("indexConfiguration",{keyPath:"indexId",autoIncrement:!0}).createIndex("collectionGroupIndex","collectionGroup",{unique:!1}),l.createObjectStore("indexState",{keyPath:RT}).createIndex("sequenceNumberIndex",ST,{unique:!1}),l.createObjectStore("indexEntries",{keyPath:PT}).createIndex("documentKeyIndex",CT,{unique:!1})})(e)))),r<16&&s>=16&&(o=o.next((()=>{t.objectStore("indexState").clear()})).next((()=>{t.objectStore("indexEntries").clear()}))),r<17&&s>=17&&(o=o.next((()=>{(function(l){l.createObjectStore("globals",{keyPath:"name"})})(e)}))),o}ri(e){let t=0;return e.store("remoteDocuments").J(((r,s)=>{t+=Zo(s)})).next((()=>{const r={byteSize:t};return e.store("remoteDocumentGlobal").put("remoteDocumentGlobalKey",r)}))}ni(e){const t=e.store("mutationQueues"),r=e.store("mutations");return t.U().next((s=>k.forEach(s,(i=>{const o=IDBKeyRange.bound([i.userId,-1],[i.userId,i.lastAcknowledgedBatchId]);return r.U("userMutationsIndex",o).next((c=>k.forEach(c,(l=>{X(l.userId===i.userId);const u=rr(this.serializer,l);return hg(e,i.userId,u).next((()=>{}))}))))}))))}ii(e){const t=e.store("targetDocuments"),r=e.store("remoteDocuments");return e.store("targetGlobal").get("targetGlobalKey").next((s=>{const i=[];return r.J(((o,c)=>{const l=new pe(o),u=(function(p){return[0,dt(p)]})(l);i.push(t.get(u).next((d=>d?k.resolve():(p=>t.put({targetId:0,path:dt(p),sequenceNumber:s.highestListenSequenceNumber}))(l))))})).next((()=>k.waitFor(i)))}))}si(e,t){e.createObjectStore("collectionParents",{keyPath:AT});const r=t.store("collectionParents"),s=new Bl,i=o=>{if(s.add(o)){const c=o.lastSegment(),l=o.popLast();return r.put({collectionId:c,parent:dt(l)})}};return t.store("remoteDocuments").J({H:!0},((o,c)=>{const l=new pe(o);return i(l.popLast())})).next((()=>t.store("documentMutations").J({H:!0},(([o,c,l],u)=>{const d=Mt(c);return i(d.popLast())}))))}oi(e){const t=e.store("targets");return t.J(((r,s)=>{const i=Qs(s),o=ag(this.serializer,i);return t.put(o)}))}_i(e,t){const r=t.store("remoteDocuments"),s=[];return r.J(((i,o)=>{const c=t.store("remoteDocumentsV14"),l=(function(p){return p.document?new K(pe.fromString(p.document.name).popFirst(5)):p.noDocument?K.fromSegments(p.noDocument.path):p.unknownDocument?K.fromSegments(p.unknownDocument.path):Y()})(o).path.toArray(),u={prefixPath:l.slice(0,l.length-2),collectionGroup:l[l.length-2],documentId:l[l.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};s.push(c.put(u))})).next((()=>k.waitFor(s)))}ai(e,t){const r=t.store("mutations"),s=pg(this.serializer),i=new _g(Ta.Zr,this.serializer.ct);return r.U().next((o=>{const c=new Map;return o.forEach((l=>{var u;let d=(u=c.get(l.userId))!==null&&u!==void 0?u:ie();rr(this.serializer,l).keys().forEach((p=>d=d.add(p))),c.set(l.userId,d)})),k.forEach(c,((l,u)=>{const d=new rt(u),p=Ia.lt(this.serializer,d),g=i.getIndexManager(d),v=Ea.lt(d,this.serializer,g,i.referenceDelegate);return new gg(s,v,p,g).recalculateAndSaveOverlaysForDocumentKeys(new Mc(t,_t.oe),l).next()}))}))}}function sf(n){n.createObjectStore("targetDocuments",{keyPath:bT}).createIndex("documentTargetsIndex",xT,{unique:!0}),n.createObjectStore("targets",{keyPath:"targetId"}).createIndex("queryTargetsIndex",TT,{unique:!0}),n.createObjectStore("targetGlobal")}const oc="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.";class ql{constructor(e,t,r,s,i,o,c,l,u,d,p=17){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=r,this.ui=i,this.window=o,this.document=c,this.ci=u,this.li=d,this.hi=p,this.Qr=null,this.Kr=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Pi=null,this.inForeground=!1,this.Ii=null,this.Ti=null,this.Ei=Number.NEGATIVE_INFINITY,this.di=g=>Promise.resolve(),!ql.D())throw new q(j.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new qb(this,s),this.Ai=t+"main",this.serializer=new og(l),this.Ri=new On(this.Ai,this.hi,new t0(this.serializer)),this.$r=new Cb,this.Ur=new jb(this.referenceDelegate,this.serializer),this.remoteDocumentCache=pg(this.serializer),this.Gr=new Pb,this.window&&this.window.localStorage?this.Vi=this.window.localStorage:(this.Vi=null,d===!1&&Fe("IndexedDbPersistence","LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.mi().then((()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new q(j.FAILED_PRECONDITION,oc);return this.fi(),this.gi(),this.pi(),this.runTransaction("getHighestListenSequenceNumber","readonly",(e=>this.Ur.getHighestSequenceNumber(e)))})).then((e=>{this.Qr=new _t(e,this.ci)})).then((()=>{this.Kr=!0})).catch((e=>(this.Ri&&this.Ri.close(),Promise.reject(e))))}yi(e){return this.di=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ri.L((async t=>{t.newVersion===null&&await e()}))}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.ui.enqueueAndForget((async()=>{this.started&&await this.mi()})))}mi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",(e=>mo(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next((()=>{if(this.isPrimary)return this.wi(e).next((t=>{t||(this.isPrimary=!1,this.ui.enqueueRetryable((()=>this.di(!1))))}))})).next((()=>this.Si(e))).next((t=>this.isPrimary&&!t?this.bi(e).next((()=>!1)):!!t&&this.Di(e).next((()=>!0)))))).catch((e=>{if(zn(e))return B("IndexedDbPersistence","Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return B("IndexedDbPersistence","Releasing owner lease after error during lease refresh",e),!1})).then((e=>{this.isPrimary!==e&&this.ui.enqueueRetryable((()=>this.di(e))),this.isPrimary=e}))}wi(e){return Us(e).get("owner").next((t=>k.resolve(this.vi(t))))}Ci(e){return mo(e).delete(this.clientId)}async Fi(){if(this.isPrimary&&!this.Mi(this.Ei,18e5)){this.Ei=Date.now();const e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",(t=>{const r=We(t,"clientMetadata");return r.U().next((s=>{const i=this.xi(s,18e5),o=s.filter((c=>i.indexOf(c)===-1));return k.forEach(o,(c=>r.delete(c.clientId))).next((()=>o))}))})).catch((()=>[]));if(this.Vi)for(const t of e)this.Vi.removeItem(this.Oi(t.clientId))}}pi(){this.Ti=this.ui.enqueueAfterDelay("client_metadata_refresh",4e3,(()=>this.mi().then((()=>this.Fi())).then((()=>this.pi()))))}vi(e){return!!e&&e.ownerId===this.clientId}Si(e){return this.li?k.resolve(!0):Us(e).get("owner").next((t=>{if(t!==null&&this.Mi(t.leaseTimestampMs,5e3)&&!this.Ni(t.ownerId)){if(this.vi(t)&&this.networkEnabled)return!0;if(!this.vi(t)){if(!t.allowTabSynchronization)throw new q(j.FAILED_PRECONDITION,oc);return!1}}return!(!this.networkEnabled||!this.inForeground)||mo(e).U().next((r=>this.xi(r,5e3).find((s=>{if(this.clientId!==s.clientId){const i=!this.networkEnabled&&s.networkEnabled,o=!this.inForeground&&s.inForeground,c=this.networkEnabled===s.networkEnabled;if(i||o&&c)return!0}return!1}))===void 0))})).next((t=>(this.isPrimary!==t&&B("IndexedDbPersistence",`Client ${t?"is":"is not"} eligible for a primary lease.`),t)))}async shutdown(){this.Kr=!1,this.Li(),this.Ti&&(this.Ti.cancel(),this.Ti=null),this.Bi(),this.ki(),await this.Ri.runTransaction("shutdown","readwrite",["owner","clientMetadata"],(e=>{const t=new Mc(e,_t.oe);return this.bi(t).next((()=>this.Ci(t)))})),this.Ri.close(),this.qi()}xi(e,t){return e.filter((r=>this.Mi(r.updateTimeMs,t)&&!this.Ni(r.clientId)))}Qi(){return this.runTransaction("getActiveClients","readonly",(e=>mo(e).U().next((t=>this.xi(t,18e5).map((r=>r.clientId))))))}get started(){return this.Kr}getGlobalsCache(){return this.$r}getMutationQueue(e,t){return Ea.lt(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new Lb(e,this.serializer.ct.databaseId)}getDocumentOverlayCache(e){return Ia.lt(this.serializer,e)}getBundleCache(){return this.Gr}runTransaction(e,t,r){B("IndexedDbPersistence","Starting transaction:",e);const s=t==="readonly"?"readonly":"readwrite",i=(function(l){return l===17?MT:l===16?OT:l===15?Rl:l===14?gp:l===13?pp:l===12?VT:l===11?mp:void Y()})(this.hi);let o;return this.Ri.runTransaction(e,s,i,(c=>(o=new Mc(c,this.Qr?this.Qr.next():_t.oe),t==="readwrite-primary"?this.wi(o).next((l=>!!l||this.Si(o))).next((l=>{if(!l)throw Fe(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.ui.enqueueRetryable((()=>this.di(!1))),new q(j.FAILED_PRECONDITION,lp);return r(o)})).next((l=>this.Di(o).next((()=>l)))):this.Ki(o).next((()=>r(o)))))).then((c=>(o.raiseOnCommittedEvent(),c)))}Ki(e){return Us(e).get("owner").next((t=>{if(t!==null&&this.Mi(t.leaseTimestampMs,5e3)&&!this.Ni(t.ownerId)&&!this.vi(t)&&!(this.li||this.allowTabSynchronization&&t.allowTabSynchronization))throw new q(j.FAILED_PRECONDITION,oc)}))}Di(e){const t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return Us(e).put("owner",t)}static D(){return On.D()}bi(e){const t=Us(e);return t.get("owner").next((r=>this.vi(r)?(B("IndexedDbPersistence","Releasing primary lease."),t.delete("owner")):k.resolve()))}Mi(e,t){const r=Date.now();return!(e<r-t)&&(!(e>r)||(Fe(`Detected an update time that is in the future: ${e} > ${r}`),!1))}fi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Ii=()=>{this.ui.enqueueAndForget((()=>(this.inForeground=this.document.visibilityState==="visible",this.mi())))},this.document.addEventListener("visibilitychange",this.Ii),this.inForeground=this.document.visibilityState==="visible")}Bi(){this.Ii&&(this.document.removeEventListener("visibilitychange",this.Ii),this.Ii=null)}gi(){var e;typeof((e=this.window)===null||e===void 0?void 0:e.addEventListener)=="function"&&(this.Pi=()=>{this.Li();const t=/(?:Version|Mobile)\/1[456]/;hm()&&(navigator.appVersion.match(t)||navigator.userAgent.match(t))&&this.ui.enterRestrictedMode(!0),this.ui.enqueueAndForget((()=>this.shutdown()))},this.window.addEventListener("pagehide",this.Pi))}ki(){this.Pi&&(this.window.removeEventListener("pagehide",this.Pi),this.Pi=null)}Ni(e){var t;try{const r=((t=this.Vi)===null||t===void 0?void 0:t.getItem(this.Oi(e)))!==null;return B("IndexedDbPersistence",`Client '${e}' ${r?"is":"is not"} zombied in LocalStorage`),r}catch(r){return Fe("IndexedDbPersistence","Failed to get zombied client id.",r),!1}}Li(){if(this.Vi)try{this.Vi.setItem(this.Oi(this.clientId),String(Date.now()))}catch(e){Fe("Failed to set zombie client id.",e)}}qi(){if(this.Vi)try{this.Vi.removeItem(this.Oi(this.clientId))}catch{}}Oi(e){return`firestore_zombie_${this.persistenceKey}_${e}`}}function Us(n){return We(n,"owner")}function mo(n){return We(n,"clientMetadata")}function yg(n,e){let t=n.projectId;return n.isDefaultDatabase||(t+="."+n.database),"firestore/"+e+"/"+t+"/"}/**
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
 */class zl{constructor(e,t,r,s){this.targetId=e,this.fromCache=t,this.$i=r,this.Ui=s}static Wi(e,t){let r=ie(),s=ie();for(const i of t.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new zl(e,t.fromCache,r,s)}}/**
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
 */class n0{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class vg{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=(function(){return hm()?8:hp(Ke())>0?6:4})()}initialize(e,t){this.Ji=e,this.indexManager=t,this.Gi=!0}getDocumentsMatchingQuery(e,t,r,s){const i={result:null};return this.Yi(e,t).next((o=>{i.result=o})).next((()=>{if(!i.result)return this.Zi(e,t,s,r).next((o=>{i.result=o}))})).next((()=>{if(i.result)return;const o=new n0;return this.Xi(e,t,o).next((c=>{if(i.result=c,this.zi)return this.es(e,t,o,c.size)}))})).next((()=>i.result))}es(e,t,r,s){return r.documentReadCount<this.ji?(Mr()<=ae.DEBUG&&B("QueryEngine","SDK will not create cache indexes for query:",Lr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),k.resolve()):(Mr()<=ae.DEBUG&&B("QueryEngine","Query:",Lr(t),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.Hi*s?(Mr()<=ae.DEBUG&&B("QueryEngine","The SDK decides to create cache indexes for query:",Lr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,bt(t))):k.resolve())}Yi(e,t){if(Cd(t))return k.resolve(null);let r=bt(t);return this.indexManager.getIndexType(e,r).next((s=>s===0?null:(t.limit!==null&&s===1&&(t=Ho(t,null,"F"),r=bt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((i=>{const o=ie(...i);return this.Ji.getDocuments(e,o).next((c=>this.indexManager.getMinOffset(e,r).next((l=>{const u=this.ts(t,c);return this.ns(t,u,o,l.readTime)?this.Yi(e,Ho(t,null,"F")):this.rs(e,u,t,l)}))))})))))}Zi(e,t,r,s){return Cd(t)||s.isEqual(ee.min())?k.resolve(null):this.Ji.getDocuments(e,r).next((i=>{const o=this.ts(t,i);return this.ns(t,o,r,s)?k.resolve(null):(Mr()<=ae.DEBUG&&B("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Lr(t)),this.rs(e,o,t,ap(s,-1)).next((c=>c)))}))}ts(e,t){let r=new ve(Vp(e));return t.forEach(((s,i)=>{ki(e,i)&&(r=r.add(i))})),r}ns(e,t,r,s){if(e.limit===null)return!1;if(r.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Xi(e,t,r){return Mr()<=ae.DEBUG&&B("QueryEngine","Using full collection scan to execute query:",Lr(t)),this.Ji.getDocumentsMatchingQuery(e,t,xt.min(),r)}rs(e,t,r,s){return this.Ji.getDocumentsMatchingQuery(e,r,s).next((i=>(t.forEach((o=>{i=i.insert(o.key,o)})),i)))}}/**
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
 */class r0{constructor(e,t,r,s){this.persistence=e,this.ss=t,this.serializer=s,this.os=new be(se),this._s=new Gn((i=>pr(i)),Ci),this.us=new Map,this.cs=e.getRemoteDocumentCache(),this.Ur=e.getTargetCache(),this.Gr=e.getBundleCache(),this.ls(r)}ls(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new gg(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.os)))}}function wg(n,e,t,r){return new r0(n,e,t,r)}async function Ig(n,e){const t=Q(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let s;return t.mutationQueue.getAllMutationBatches(r).next((i=>(s=i,t.ls(e),t.mutationQueue.getAllMutationBatches(r)))).next((i=>{const o=[],c=[];let l=ie();for(const u of s){o.push(u.batchId);for(const d of u.mutations)l=l.add(d.key)}for(const u of i){c.push(u.batchId);for(const d of u.mutations)l=l.add(d.key)}return t.localDocuments.getDocuments(r,l).next((u=>({hs:u,removedBatchIds:o,addedBatchIds:c})))}))}))}function s0(n,e){const t=Q(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{const s=e.batch.keys(),i=t.cs.newChangeBuffer({trackRemovals:!0});return(function(c,l,u,d){const p=u.batch,g=p.keys();let v=k.resolve();return g.forEach((I=>{v=v.next((()=>d.getEntry(l,I))).next((A=>{const T=u.docVersions.get(I);X(T!==null),A.version.compareTo(T)<0&&(p.applyToRemoteDocument(A,u),A.isValidDocument()&&(A.setReadTime(u.commitVersion),d.addEntry(A)))}))})),v.next((()=>c.mutationQueue.removeMutationBatch(l,p)))})(t,r,e,i).next((()=>i.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let l=ie();for(let u=0;u<c.mutationResults.length;++u)c.mutationResults[u].transformResults.length>0&&(l=l.add(c.batch.mutations[u].key));return l})(e)))).next((()=>t.localDocuments.getDocuments(r,s)))}))}function Eg(n){const e=Q(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.Ur.getLastRemoteSnapshotVersion(t)))}function i0(n,e){const t=Q(n),r=e.snapshotVersion;let s=t.os;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{const o=t.cs.newChangeBuffer({trackRemovals:!0});s=t.os;const c=[];e.targetChanges.forEach(((d,p)=>{const g=s.get(p);if(!g)return;c.push(t.Ur.removeMatchingKeys(i,d.removedDocuments,p).next((()=>t.Ur.addMatchingKeys(i,d.addedDocuments,p))));let v=g.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(p)!==null?v=v.withResumeToken(Ue.EMPTY_BYTE_STRING,ee.min()).withLastLimboFreeSnapshotVersion(ee.min()):d.resumeToken.approximateByteSize()>0&&(v=v.withResumeToken(d.resumeToken,r)),s=s.insert(p,v),(function(A,T,N){return A.resumeToken.approximateByteSize()===0||T.snapshotVersion.toMicroseconds()-A.snapshotVersion.toMicroseconds()>=3e8?!0:N.addedDocuments.size+N.modifiedDocuments.size+N.removedDocuments.size>0})(g,v,d)&&c.push(t.Ur.updateTargetData(i,v))}));let l=Et(),u=ie();if(e.documentUpdates.forEach((d=>{e.resolvedLimboDocuments.has(d)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,d))})),c.push(o0(i,o,e.documentUpdates).next((d=>{l=d.Ps,u=d.Is}))),!r.isEqual(ee.min())){const d=t.Ur.getLastRemoteSnapshotVersion(i).next((p=>t.Ur.setTargetsMetadata(i,i.currentSequenceNumber,r)));c.push(d)}return k.waitFor(c).next((()=>o.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,l,u))).next((()=>l))})).then((i=>(t.os=s,i)))}function o0(n,e,t){let r=ie(),s=ie();return t.forEach((i=>r=r.add(i))),e.getEntries(n,r).next((i=>{let o=Et();return t.forEach(((c,l)=>{const u=i.get(c);l.isFoundDocument()!==u.isFoundDocument()&&(s=s.add(c)),l.isNoDocument()&&l.version.isEqual(ee.min())?(e.removeEntry(c,l.readTime),o=o.insert(c,l)):!u.isValidDocument()||l.version.compareTo(u.version)>0||l.version.compareTo(u.version)===0&&u.hasPendingWrites?(e.addEntry(l),o=o.insert(c,l)):B("LocalStore","Ignoring outdated watch update for ",c,". Current version:",u.version," Watch version:",l.version)})),{Ps:o,Is:s}}))}function a0(n,e){const t=Q(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=-1),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function ea(n,e){const t=Q(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let s;return t.Ur.getTargetData(r,e).next((i=>i?(s=i,k.resolve(s)):t.Ur.allocateTargetId(r).next((o=>(s=new tn(e,o,"TargetPurposeListen",r.currentSequenceNumber),t.Ur.addTargetData(r,s).next((()=>s)))))))})).then((r=>{const s=t.os.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.os=t.os.insert(r.targetId,r),t._s.set(e,r.targetId)),r}))}async function ns(n,e,t){const r=Q(n),s=r.os.get(e),i=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",i,(o=>r.persistence.referenceDelegate.removeTarget(o,s)))}catch(o){if(!zn(o))throw o;B("LocalStore",`Failed to update sequence numbers for target ${e}: ${o}`)}r.os=r.os.remove(e),r._s.delete(s.target)}function Jc(n,e,t){const r=Q(n);let s=ee.min(),i=ie();return r.persistence.runTransaction("Execute query","readwrite",(o=>(function(l,u,d){const p=Q(l),g=p._s.get(d);return g!==void 0?k.resolve(p.os.get(g)):p.Ur.getTargetData(u,d)})(r,o,bt(e)).next((c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.Ur.getMatchingKeysForTargetId(o,c.targetId).next((l=>{i=l}))})).next((()=>r.ss.getDocumentsMatchingQuery(o,e,t?s:ee.min(),t?i:ie()))).next((c=>(xg(r,Dp(e),c),{documents:c,Ts:i})))))}function Tg(n,e){const t=Q(n),r=Q(t.Ur),s=t.os.get(e);return s?Promise.resolve(s.target):t.persistence.runTransaction("Get target data","readonly",(i=>r.ot(i,e).next((o=>o?o.target:null))))}function bg(n,e){const t=Q(n),r=t.us.get(e)||ee.min();return t.persistence.runTransaction("Get new document changes","readonly",(s=>t.cs.getAllFromCollectionGroup(s,e,ap(r,-1),Number.MAX_SAFE_INTEGER))).then((s=>(xg(t,e,s),s)))}function xg(n,e,t){let r=n.us.get(e)||ee.min();t.forEach(((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)})),n.us.set(e,r)}function of(n,e){return`firestore_clients_${n}_${e}`}function af(n,e,t){let r=`firestore_mutations_${n}_${t}`;return e.isAuthenticated()&&(r+=`_${e.uid}`),r}function ac(n,e){return`firestore_targets_${n}_${e}`}class ta{constructor(e,t,r,s){this.user=e,this.batchId=t,this.state=r,this.error=s}static Rs(e,t,r){const s=JSON.parse(r);let i,o=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return o&&s.error&&(o=typeof s.error.message=="string"&&typeof s.error.code=="string",o&&(i=new q(s.error.code,s.error.message))),o?new ta(e,t,s.state,i):(Fe("SharedClientState",`Failed to parse mutation state for ID '${t}': ${r}`),null)}Vs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class ri{constructor(e,t,r){this.targetId=e,this.state=t,this.error=r}static Rs(e,t){const r=JSON.parse(t);let s,i=typeof r=="object"&&["not-current","current","rejected"].indexOf(r.state)!==-1&&(r.error===void 0||typeof r.error=="object");return i&&r.error&&(i=typeof r.error.message=="string"&&typeof r.error.code=="string",i&&(s=new q(r.error.code,r.error.message))),i?new ri(e,r.state,s):(Fe("SharedClientState",`Failed to parse target state for ID '${e}': ${t}`),null)}Vs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class na{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static Rs(e,t){const r=JSON.parse(t);let s=typeof r=="object"&&r.activeTargetIds instanceof Array,i=Nl();for(let o=0;s&&o<r.activeTargetIds.length;++o)s=dp(r.activeTargetIds[o]),i=i.add(r.activeTargetIds[o]);return s?new na(e,i):(Fe("SharedClientState",`Failed to parse client data for instance '${e}': ${t}`),null)}}class Gl{constructor(e,t){this.clientId=e,this.onlineState=t}static Rs(e){const t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new Gl(t.clientId,t.onlineState):(Fe("SharedClientState",`Failed to parse online state: ${e}`),null)}}class Yc{constructor(){this.activeTargetIds=Nl()}fs(e){this.activeTargetIds=this.activeTargetIds.add(e)}gs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Vs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class cc{constructor(e,t,r,s,i){this.window=e,this.ui=t,this.persistenceKey=r,this.ps=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.ys=this.ws.bind(this),this.Ss=new be(se),this.started=!1,this.bs=[];const o=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.Ds=of(this.persistenceKey,this.ps),this.vs=(function(l){return`firestore_sequence_number_${l}`})(this.persistenceKey),this.Ss=this.Ss.insert(this.ps,new Yc),this.Cs=new RegExp(`^firestore_clients_${o}_([^_]*)$`),this.Fs=new RegExp(`^firestore_mutations_${o}_(\\d+)(?:_(.*))?$`),this.Ms=new RegExp(`^firestore_targets_${o}_(\\d+)$`),this.xs=(function(l){return`firestore_online_state_${l}`})(this.persistenceKey),this.Os=(function(l){return`firestore_bundle_loaded_v2_${l}`})(this.persistenceKey),this.window.addEventListener("storage",this.ys)}static D(e){return!(!e||!e.localStorage)}async start(){const e=await this.syncEngine.Qi();for(const r of e){if(r===this.ps)continue;const s=this.getItem(of(this.persistenceKey,r));if(s){const i=na.Rs(r,s);i&&(this.Ss=this.Ss.insert(i.clientId,i))}}this.Ns();const t=this.storage.getItem(this.xs);if(t){const r=this.Ls(t);r&&this.Bs(r)}for(const r of this.bs)this.ws(r);this.bs=[],this.window.addEventListener("pagehide",(()=>this.shutdown())),this.started=!0}writeSequenceNumber(e){this.setItem(this.vs,JSON.stringify(e))}getAllActiveQueryTargets(){return this.ks(this.Ss)}isActiveQueryTarget(e){let t=!1;return this.Ss.forEach(((r,s)=>{s.activeTargetIds.has(e)&&(t=!0)})),t}addPendingMutation(e){this.qs(e,"pending")}updateMutationState(e,t,r){this.qs(e,t,r),this.Qs(e)}addLocalQueryTarget(e,t=!0){let r="not-current";if(this.isActiveQueryTarget(e)){const s=this.storage.getItem(ac(this.persistenceKey,e));if(s){const i=ri.Rs(e,s);i&&(r=i.state)}}return t&&this.Ks.fs(e),this.Ns(),r}removeLocalQueryTarget(e){this.Ks.gs(e),this.Ns()}isLocalQueryTarget(e){return this.Ks.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(ac(this.persistenceKey,e))}updateQueryState(e,t,r){this.$s(e,t,r)}handleUserChange(e,t,r){t.forEach((s=>{this.Qs(s)})),this.currentUser=e,r.forEach((s=>{this.addPendingMutation(s)}))}setOnlineState(e){this.Us(e)}notifyBundleLoaded(e){this.Ws(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.ys),this.removeItem(this.Ds),this.started=!1)}getItem(e){const t=this.storage.getItem(e);return B("SharedClientState","READ",e,t),t}setItem(e,t){B("SharedClientState","SET",e,t),this.storage.setItem(e,t)}removeItem(e){B("SharedClientState","REMOVE",e),this.storage.removeItem(e)}ws(e){const t=e;if(t.storageArea===this.storage){if(B("SharedClientState","EVENT",t.key,t.newValue),t.key===this.Ds)return void Fe("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.ui.enqueueRetryable((async()=>{if(this.started){if(t.key!==null){if(this.Cs.test(t.key)){if(t.newValue==null){const r=this.Gs(t.key);return this.zs(r,null)}{const r=this.js(t.key,t.newValue);if(r)return this.zs(r.clientId,r)}}else if(this.Fs.test(t.key)){if(t.newValue!==null){const r=this.Hs(t.key,t.newValue);if(r)return this.Js(r)}}else if(this.Ms.test(t.key)){if(t.newValue!==null){const r=this.Ys(t.key,t.newValue);if(r)return this.Zs(r)}}else if(t.key===this.xs){if(t.newValue!==null){const r=this.Ls(t.newValue);if(r)return this.Bs(r)}}else if(t.key===this.vs){const r=(function(i){let o=_t.oe;if(i!=null)try{const c=JSON.parse(i);X(typeof c=="number"),o=c}catch(c){Fe("SharedClientState","Failed to read sequence number from WebStorage",c)}return o})(t.newValue);r!==_t.oe&&this.sequenceNumberHandler(r)}else if(t.key===this.Os){const r=this.Xs(t.newValue);await Promise.all(r.map((s=>this.syncEngine.eo(s))))}}}else this.bs.push(t)}))}}get Ks(){return this.Ss.get(this.ps)}Ns(){this.setItem(this.Ds,this.Ks.Vs())}qs(e,t,r){const s=new ta(this.currentUser,e,t,r),i=af(this.persistenceKey,this.currentUser,e);this.setItem(i,s.Vs())}Qs(e){const t=af(this.persistenceKey,this.currentUser,e);this.removeItem(t)}Us(e){const t={clientId:this.ps,onlineState:e};this.storage.setItem(this.xs,JSON.stringify(t))}$s(e,t,r){const s=ac(this.persistenceKey,e),i=new ri(e,t,r);this.setItem(s,i.Vs())}Ws(e){const t=JSON.stringify(Array.from(e));this.setItem(this.Os,t)}Gs(e){const t=this.Cs.exec(e);return t?t[1]:null}js(e,t){const r=this.Gs(e);return na.Rs(r,t)}Hs(e,t){const r=this.Fs.exec(e),s=Number(r[1]),i=r[2]!==void 0?r[2]:null;return ta.Rs(new rt(i),s,t)}Ys(e,t){const r=this.Ms.exec(e),s=Number(r[1]);return ri.Rs(s,t)}Ls(e){return Gl.Rs(e)}Xs(e){return JSON.parse(e)}async Js(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.no(e.batchId,e.state,e.error);B("SharedClientState",`Ignoring mutation for non-active user ${e.user.uid}`)}Zs(e){return this.syncEngine.ro(e.targetId,e.state,e.error)}zs(e,t){const r=t?this.Ss.insert(e,t):this.Ss.remove(e),s=this.ks(this.Ss),i=this.ks(r),o=[],c=[];return i.forEach((l=>{s.has(l)||o.push(l)})),s.forEach((l=>{i.has(l)||c.push(l)})),this.syncEngine.io(o,c).then((()=>{this.Ss=r}))}Bs(e){this.Ss.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}ks(e){let t=Nl();return e.forEach(((r,s)=>{t=t.unionWith(s.activeTargetIds)})),t}}class Ag{constructor(){this.so=new Yc,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.so.fs(e),this.oo[e]||"not-current"}updateQueryState(e,t,r){this.oo[e]=t}removeLocalQueryTarget(e){this.so.gs(e)}isLocalQueryTarget(e){return this.so.activeTargetIds.has(e)}clearQueryState(e){delete this.oo[e]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(e){return this.so.activeTargetIds.has(e)}start(){return this.so=new Yc,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class c0{_o(e){}shutdown(){}}/**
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
 */class cf{constructor(){this.ao=()=>this.uo(),this.co=()=>this.lo(),this.ho=[],this.Po()}_o(e){this.ho.push(e)}shutdown(){window.removeEventListener("online",this.ao),window.removeEventListener("offline",this.co)}Po(){window.addEventListener("online",this.ao),window.addEventListener("offline",this.co)}uo(){B("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const e of this.ho)e(0)}lo(){B("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const e of this.ho)e(1)}static D(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let po=null;function lc(){return po===null?po=(function(){return 268435456+Math.round(2147483648*Math.random())})():po++,"0x"+po.toString(16)}/**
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
 */const l0={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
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
 */class u0{constructor(e){this.Io=e.Io,this.To=e.To}Eo(e){this.Ao=e}Ro(e){this.Vo=e}mo(e){this.fo=e}onMessage(e){this.po=e}close(){this.To()}send(e){this.Io(e)}yo(){this.Ao()}wo(){this.Vo()}So(e){this.fo(e)}bo(e){this.po(e)}}/**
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
 */const tt="WebChannelConnection";class h0 extends class{constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;const r=t.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Do=r+"://"+t.host,this.vo=`projects/${s}/databases/${i}`,this.Co=this.databaseId.database==="(default)"?`project_id=${s}`:`project_id=${s}&database_id=${i}`}get Fo(){return!1}Mo(t,r,s,i,o){const c=lc(),l=this.xo(t,r.toUriEncodedString());B("RestConnection",`Sending RPC '${t}' ${c}:`,l,s);const u={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(u,i,o),this.No(t,l,u,s).then((d=>(B("RestConnection",`Received RPC '${t}' ${c}: `,d),d)),(d=>{throw fi("RestConnection",`RPC '${t}' ${c} failed with error: `,d,"url: ",l,"request:",s),d}))}Lo(t,r,s,i,o,c){return this.Mo(t,r,s,i,o)}Oo(t,r,s){t["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+hs})(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),r&&r.headers.forEach(((i,o)=>t[o]=i)),s&&s.headers.forEach(((i,o)=>t[o]=i))}xo(t,r){const s=l0[t];return`${this.Do}/v1/${r}:${s}`}terminate(){}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}No(e,t,r,s){const i=lc();return new Promise(((o,c)=>{const l=new ep;l.setWithCredentials(!0),l.listenOnce(tp.COMPLETE,(()=>{try{switch(l.getLastErrorCode()){case bo.NO_ERROR:const d=l.getResponseJson();B(tt,`XHR for RPC '${e}' ${i} received:`,JSON.stringify(d)),o(d);break;case bo.TIMEOUT:B(tt,`RPC '${e}' ${i} timed out`),c(new q(j.DEADLINE_EXCEEDED,"Request time out"));break;case bo.HTTP_ERROR:const p=l.getStatus();if(B(tt,`RPC '${e}' ${i} failed with status:`,p,"response text:",l.getResponseText()),p>0){let g=l.getResponseJson();Array.isArray(g)&&(g=g[0]);const v=g==null?void 0:g.error;if(v&&v.status&&v.message){const I=(function(T){const N=T.toLowerCase().replace(/_/g,"-");return Object.values(j).indexOf(N)>=0?N:j.UNKNOWN})(v.status);c(new q(I,v.message))}else c(new q(j.UNKNOWN,"Server responded with status "+l.getStatus()))}else c(new q(j.UNAVAILABLE,"Connection failed."));break;default:Y()}}finally{B(tt,`RPC '${e}' ${i} completed.`)}}));const u=JSON.stringify(s);B(tt,`RPC '${e}' ${i} sending request:`,s),l.send(t,"POST",u,r,15)}))}Bo(e,t,r){const s=lc(),i=[this.Do,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=sp(),c=rp(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(l.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(l.useFetchStreams=!0),this.Oo(l.initMessageHeaders,t,r),l.encodeInitMessageHeaders=!0;const d=i.join("");B(tt,`Creating RPC '${e}' stream ${s}: ${d}`,l);const p=o.createWebChannel(d,l);let g=!1,v=!1;const I=new u0({Io:T=>{v?B(tt,`Not sending because RPC '${e}' stream ${s} is closed:`,T):(g||(B(tt,`Opening RPC '${e}' stream ${s} transport.`),p.open(),g=!0),B(tt,`RPC '${e}' stream ${s} sending:`,T),p.send(T))},To:()=>p.close()}),A=(T,N,M)=>{T.listen(N,(L=>{try{M(L)}catch(D){setTimeout((()=>{throw D}),0)}}))};return A(p,Ks.EventType.OPEN,(()=>{v||(B(tt,`RPC '${e}' stream ${s} transport opened.`),I.yo())})),A(p,Ks.EventType.CLOSE,(()=>{v||(v=!0,B(tt,`RPC '${e}' stream ${s} transport closed`),I.So())})),A(p,Ks.EventType.ERROR,(T=>{v||(v=!0,fi(tt,`RPC '${e}' stream ${s} transport errored:`,T),I.So(new q(j.UNAVAILABLE,"The operation could not be completed")))})),A(p,Ks.EventType.MESSAGE,(T=>{var N;if(!v){const M=T.data[0];X(!!M);const L=M,D=L.error||((N=L[0])===null||N===void 0?void 0:N.error);if(D){B(tt,`RPC '${e}' stream ${s} received error:`,D);const O=D.status;let z=(function(E){const R=Be[E];if(R!==void 0)return Wp(R)})(O),b=D.message;z===void 0&&(z=j.INTERNAL,b="Unknown error status: "+O+" with message "+D.message),v=!0,I.So(new q(z,b)),p.close()}else B(tt,`RPC '${e}' stream ${s} received:`,M),I.bo(M)}})),A(c,np.STAT_EVENT,(T=>{T.stat===Vc.PROXY?B(tt,`RPC '${e}' stream ${s} detected buffering proxy`):T.stat===Vc.NOPROXY&&B(tt,`RPC '${e}' stream ${s} detected no buffering proxy`)})),setTimeout((()=>{I.wo()}),0),I}}/**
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
 */function Rg(){return typeof window<"u"?window:null}function No(){return typeof document<"u"?document:null}/**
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
 */function ba(n){return new _b(n,!0)}/**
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
 */class Sg{constructor(e,t,r=1e3,s=1.5,i=6e4){this.ui=e,this.timerId=t,this.ko=r,this.qo=s,this.Qo=i,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(e){this.cancel();const t=Math.floor(this.Ko+this.zo()),r=Math.max(0,Date.now()-this.Uo),s=Math.max(0,t-r);s>0&&B("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.Ko} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,s,(()=>(this.Uo=Date.now(),e()))),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}}/**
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
 */class Pg{constructor(e,t,r,s,i,o,c,l){this.ui=e,this.Ho=r,this.Jo=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new Sg(e,t)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,(()=>this.__())))}a_(e){this.u_(),this.stream.send(e)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(e,t){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,e!==4?this.t_.reset():t&&t.code===j.RESOURCE_EXHAUSTED?(Fe(t.toString()),Fe("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):t&&t.code===j.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.mo(t)}l_(){}auth(){this.state=1;const e=this.h_(this.Yo),t=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,s])=>{this.Yo===t&&this.P_(r,s)}),(r=>{e((()=>{const s=new q(j.UNKNOWN,"Fetching auth token failed: "+r.message);return this.I_(s)}))}))}P_(e,t){const r=this.h_(this.Yo);this.stream=this.T_(e,t),this.stream.Eo((()=>{r((()=>this.listener.Eo()))})),this.stream.Ro((()=>{r((()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,(()=>(this.r_()&&(this.state=3),Promise.resolve()))),this.listener.Ro())))})),this.stream.mo((s=>{r((()=>this.I_(s)))})),this.stream.onMessage((s=>{r((()=>++this.e_==1?this.E_(s):this.onNext(s)))}))}i_(){this.state=5,this.t_.Go((async()=>{this.state=0,this.start()}))}I_(e){return B("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}h_(e){return t=>{this.ui.enqueueAndForget((()=>this.Yo===e?t():(B("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class d0 extends Pg{constructor(e,t,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}T_(e,t){return this.connection.Bo("Listen",e,t)}E_(e){return this.onNext(e)}onNext(e){this.t_.reset();const t=wb(this.serializer,e),r=(function(i){if(!("targetChange"in i))return ee.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?ee.min():o.readTime?ft(o.readTime):ee.min()})(e);return this.listener.d_(t,r)}A_(e){const t={};t.database=Gc(this.serializer),t.addTarget=(function(i,o){let c;const l=o.target;if(c=Ko(l)?{documents:tg(i,l)}:{query:Fl(i,l)._t},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=Jp(i,o.resumeToken);const u=qc(i,o.expectedCount);u!==null&&(c.expectedCount=u)}else if(o.snapshotVersion.compareTo(ee.min())>0){c.readTime=ts(i,o.snapshotVersion.toTimestamp());const u=qc(i,o.expectedCount);u!==null&&(c.expectedCount=u)}return c})(this.serializer,e);const r=Tb(this.serializer,e);r&&(t.labels=r),this.a_(t)}R_(e){const t={};t.database=Gc(this.serializer),t.removeTarget=e,this.a_(t)}}class f0 extends Pg{constructor(e,t,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(e,t){return this.connection.Bo("Write",e,t)}E_(e){return X(!!e.streamToken),this.lastStreamToken=e.streamToken,X(!e.writeResults||e.writeResults.length===0),this.listener.f_()}onNext(e){X(!!e.streamToken),this.lastStreamToken=e.streamToken,this.t_.reset();const t=Ib(e.writeResults,e.commitTime),r=ft(e.commitTime);return this.listener.g_(r,t)}p_(){const e={};e.database=Gc(this.serializer),this.a_(e)}m_(e){const t={streamToken:this.lastStreamToken,writes:e.map((r=>Jo(this.serializer,r)))};this.a_(t)}}/**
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
 */class m0 extends class{}{constructor(e,t,r,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=s,this.y_=!1}w_(){if(this.y_)throw new q(j.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(e,t,r,s){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,o])=>this.connection.Mo(e,zc(t,r),s,i,o))).catch((i=>{throw i.name==="FirebaseError"?(i.code===j.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new q(j.UNKNOWN,i.toString())}))}Lo(e,t,r,s,i){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([o,c])=>this.connection.Lo(e,zc(t,r),s,o,c,i))).catch((o=>{throw o.name==="FirebaseError"?(o.code===j.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new q(j.UNKNOWN,o.toString())}))}terminate(){this.y_=!0,this.connection.terminate()}}class p0{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve()))))}M_(e){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.C_("Offline")))}set(e){this.x_(),this.S_=0,e==="Online"&&(this.D_=!1),this.C_(e)}C_(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}F_(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?(Fe(t),this.D_=!1):B("OnlineStateTracker",t)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}}/**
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
 */class g0{constructor(e,t,r,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=i,this.k_._o((o=>{r.enqueueAndForget((async()=>{Tr(this)&&(B("RemoteStore","Restarting streams for network reachability change."),await(async function(l){const u=Q(l);u.L_.add(4),await Mi(u),u.q_.set("Unknown"),u.L_.delete(4),await xa(u)})(this))}))})),this.q_=new p0(r,s)}}async function xa(n){if(Tr(n))for(const e of n.B_)await e(!0)}async function Mi(n){for(const e of n.B_)await e(!1)}function Aa(n,e){const t=Q(n);t.N_.has(e.targetId)||(t.N_.set(e.targetId,e),Hl(t)?Wl(t):ps(t).r_()&&Kl(t,e))}function rs(n,e){const t=Q(n),r=ps(t);t.N_.delete(e),r.r_()&&Cg(t,e),t.N_.size===0&&(r.r_()?r.o_():Tr(t)&&t.q_.set("Unknown"))}function Kl(n,e){if(n.Q_.xe(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ee.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}ps(n).A_(e)}function Cg(n,e){n.Q_.xe(e),ps(n).R_(e)}function Wl(n){n.Q_=new fb({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),ot:e=>n.N_.get(e)||null,tt:()=>n.datastore.serializer.databaseId}),ps(n).start(),n.q_.v_()}function Hl(n){return Tr(n)&&!ps(n).n_()&&n.N_.size>0}function Tr(n){return Q(n).L_.size===0}function Ng(n){n.Q_=void 0}async function _0(n){n.q_.set("Online")}async function y0(n){n.N_.forEach(((e,t)=>{Kl(n,e)}))}async function v0(n,e){Ng(n),Hl(n)?(n.q_.M_(e),Wl(n)):n.q_.set("Unknown")}async function w0(n,e,t){if(n.q_.set("Online"),e instanceof Qp&&e.state===2&&e.cause)try{await(async function(s,i){const o=i.cause;for(const c of i.targetIds)s.N_.has(c)&&(await s.remoteSyncer.rejectListen(c,o),s.N_.delete(c),s.Q_.removeTarget(c))})(n,e)}catch(r){B("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),r),await ra(n,r)}else if(e instanceof Co?n.Q_.Ke(e):e instanceof Hp?n.Q_.He(e):n.Q_.We(e),!t.isEqual(ee.min()))try{const r=await Eg(n.localStore);t.compareTo(r)>=0&&await(function(i,o){const c=i.Q_.rt(o);return c.targetChanges.forEach(((l,u)=>{if(l.resumeToken.approximateByteSize()>0){const d=i.N_.get(u);d&&i.N_.set(u,d.withResumeToken(l.resumeToken,o))}})),c.targetMismatches.forEach(((l,u)=>{const d=i.N_.get(l);if(!d)return;i.N_.set(l,d.withResumeToken(Ue.EMPTY_BYTE_STRING,d.snapshotVersion)),Cg(i,l);const p=new tn(d.target,l,u,d.sequenceNumber);Kl(i,p)})),i.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){B("RemoteStore","Failed to raise snapshot:",r),await ra(n,r)}}async function ra(n,e,t){if(!zn(e))throw e;n.L_.add(1),await Mi(n),n.q_.set("Offline"),t||(t=()=>Eg(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{B("RemoteStore","Retrying IndexedDB access"),await t(),n.L_.delete(1),await xa(n)}))}function kg(n,e){return e().catch((t=>ra(n,t,e)))}async function ms(n){const e=Q(n),t=Un(e);let r=e.O_.length>0?e.O_[e.O_.length-1].batchId:-1;for(;I0(e);)try{const s=await a0(e.localStore,r);if(s===null){e.O_.length===0&&t.o_();break}r=s.batchId,E0(e,s)}catch(s){await ra(e,s)}Dg(e)&&Vg(e)}function I0(n){return Tr(n)&&n.O_.length<10}function E0(n,e){n.O_.push(e);const t=Un(n);t.r_()&&t.V_&&t.m_(e.mutations)}function Dg(n){return Tr(n)&&!Un(n).n_()&&n.O_.length>0}function Vg(n){Un(n).start()}async function T0(n){Un(n).p_()}async function b0(n){const e=Un(n);for(const t of n.O_)e.m_(t.mutations)}async function x0(n,e,t){const r=n.O_.shift(),s=Ol.from(r,e,t);await kg(n,(()=>n.remoteSyncer.applySuccessfulWrite(s))),await ms(n)}async function A0(n,e){e&&Un(n).V_&&await(async function(r,s){if((function(o){return ub(o)&&o!==j.ABORTED})(s.code)){const i=r.O_.shift();Un(r).s_(),await kg(r,(()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s))),await ms(r)}})(n,e),Dg(n)&&Vg(n)}async function lf(n,e){const t=Q(n);t.asyncQueue.verifyOperationInProgress(),B("RemoteStore","RemoteStore received new credentials");const r=Tr(t);t.L_.add(3),await Mi(t),r&&t.q_.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.L_.delete(3),await xa(t)}async function Xc(n,e){const t=Q(n);e?(t.L_.delete(2),await xa(t)):e||(t.L_.add(2),await Mi(t),t.q_.set("Unknown"))}function ps(n){return n.K_||(n.K_=(function(t,r,s){const i=Q(t);return i.w_(),new d0(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{Eo:_0.bind(null,n),Ro:y0.bind(null,n),mo:v0.bind(null,n),d_:w0.bind(null,n)}),n.B_.push((async e=>{e?(n.K_.s_(),Hl(n)?Wl(n):n.q_.set("Unknown")):(await n.K_.stop(),Ng(n))}))),n.K_}function Un(n){return n.U_||(n.U_=(function(t,r,s){const i=Q(t);return i.w_(),new f0(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{Eo:()=>Promise.resolve(),Ro:T0.bind(null,n),mo:A0.bind(null,n),f_:b0.bind(null,n),g_:x0.bind(null,n)}),n.B_.push((async e=>{e?(n.U_.s_(),await ms(n)):(await n.U_.stop(),n.O_.length>0&&(B("RemoteStore",`Stopping write stream with ${n.O_.length} pending writes`),n.O_=[]))}))),n.U_}/**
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
 */class Ql{constructor(e,t,r,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new Ct,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((o=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,s,i){const o=Date.now()+r,c=new Ql(e,t,o,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new q(j.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Jl(n,e){if(Fe("AsyncQueue",`${e}: ${n}`),zn(n))return new q(j.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */class zr{constructor(e){this.comparator=e?(t,r)=>e(t,r)||K.comparator(t.key,r.key):(t,r)=>K.comparator(t.key,r.key),this.keyedMap=Ws(),this.sortedSet=new be(this.comparator)}static emptySet(e){return new zr(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof zr)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const r=new zr;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}}/**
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
 */class uf{constructor(){this.W_=new be(K.comparator)}track(e){const t=e.doc.key,r=this.W_.get(t);r?e.type!==0&&r.type===3?this.W_=this.W_.insert(t,e):e.type===3&&r.type!==1?this.W_=this.W_.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.W_=this.W_.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.W_=this.W_.remove(t):e.type===1&&r.type===2?this.W_=this.W_.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):Y():this.W_=this.W_.insert(t,e)}G_(){const e=[];return this.W_.inorderTraversal(((t,r)=>{e.push(r)})),e}}class ss{constructor(e,t,r,s,i,o,c,l,u){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=u}static fromInitialDocuments(e,t,r,s,i){const o=[];return t.forEach((c=>{o.push({type:0,doc:c})})),new ss(e,t,zr.emptySet(t),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&ya(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==r[s].type||!t[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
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
 */class R0{constructor(){this.z_=void 0,this.j_=[]}H_(){return this.j_.some((e=>e.J_()))}}class S0{constructor(){this.queries=hf(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(t,r){const s=Q(t),i=s.queries;s.queries=hf(),i.forEach(((o,c)=>{for(const l of c.j_)l.onError(r)}))})(this,new q(j.ABORTED,"Firestore shutting down"))}}function hf(){return new Gn((n=>kp(n)),ya)}async function Yl(n,e){const t=Q(n);let r=3;const s=e.query;let i=t.queries.get(s);i?!i.H_()&&e.J_()&&(r=2):(i=new R0,r=e.J_()?0:1);try{switch(r){case 0:i.z_=await t.onListen(s,!0);break;case 1:i.z_=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(o){const c=Jl(o,`Initialization of query '${Lr(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.j_.push(e),e.Z_(t.onlineState),i.z_&&e.X_(i.z_)&&Zl(t)}async function Xl(n,e){const t=Q(n),r=e.query;let s=3;const i=t.queries.get(r);if(i){const o=i.j_.indexOf(e);o>=0&&(i.j_.splice(o,1),i.j_.length===0?s=e.J_()?0:1:!i.H_()&&e.J_()&&(s=2))}switch(s){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function P0(n,e){const t=Q(n);let r=!1;for(const s of e){const i=s.query,o=t.queries.get(i);if(o){for(const c of o.j_)c.X_(s)&&(r=!0);o.z_=s}}r&&Zl(t)}function C0(n,e,t){const r=Q(n),s=r.queries.get(e);if(s)for(const i of s.j_)i.onError(t);r.queries.delete(e)}function Zl(n){n.Y_.forEach((e=>{e.next()}))}var Zc,df;(df=Zc||(Zc={})).ea="default",df.Cache="cache";class eu{constructor(e,t,r){this.query=e,this.ta=t,this.na=!1,this.ra=null,this.onlineState="Unknown",this.options=r||{}}X_(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new ss(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.na?this.ia(e)&&(this.ta.next(e),t=!0):this.sa(e,this.onlineState)&&(this.oa(e),t=!0),this.ra=e,t}onError(e){this.ta.error(e)}Z_(e){this.onlineState=e;let t=!1;return this.ra&&!this.na&&this.sa(this.ra,e)&&(this.oa(this.ra),t=!0),t}sa(e,t){if(!e.fromCache||!this.J_())return!0;const r=t!=="Offline";return(!this.options._a||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}ia(e){if(e.docChanges.length>0)return!0;const t=this.ra&&this.ra.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}oa(e){e=ss.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.na=!0,this.ta.next(e)}J_(){return this.options.source!==Zc.Cache}}/**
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
 */class Og{constructor(e){this.key=e}}class Mg{constructor(e){this.key=e}}class N0{constructor(e,t){this.query=e,this.Ta=t,this.Ea=null,this.hasCachedResults=!1,this.current=!1,this.da=ie(),this.mutatedKeys=ie(),this.Aa=Vp(e),this.Ra=new zr(this.Aa)}get Va(){return this.Ta}ma(e,t){const r=t?t.fa:new uf,s=t?t.Ra:this.Ra;let i=t?t.mutatedKeys:this.mutatedKeys,o=s,c=!1;const l=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,u=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal(((d,p)=>{const g=s.get(d),v=ki(this.query,p)?p:null,I=!!g&&this.mutatedKeys.has(g.key),A=!!v&&(v.hasLocalMutations||this.mutatedKeys.has(v.key)&&v.hasCommittedMutations);let T=!1;g&&v?g.data.isEqual(v.data)?I!==A&&(r.track({type:3,doc:v}),T=!0):this.ga(g,v)||(r.track({type:2,doc:v}),T=!0,(l&&this.Aa(v,l)>0||u&&this.Aa(v,u)<0)&&(c=!0)):!g&&v?(r.track({type:0,doc:v}),T=!0):g&&!v&&(r.track({type:1,doc:g}),T=!0,(l||u)&&(c=!0)),T&&(v?(o=o.add(v),i=A?i.add(d):i.delete(d)):(o=o.delete(d),i=i.delete(d)))})),this.query.limit!==null)for(;o.size>this.query.limit;){const d=this.query.limitType==="F"?o.last():o.first();o=o.delete(d.key),i=i.delete(d.key),r.track({type:1,doc:d})}return{Ra:o,fa:r,ns:c,mutatedKeys:i}}ga(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,s){const i=this.Ra;this.Ra=e.Ra,this.mutatedKeys=e.mutatedKeys;const o=e.fa.G_();o.sort(((d,p)=>(function(v,I){const A=T=>{switch(T){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Y()}};return A(v)-A(I)})(d.type,p.type)||this.Aa(d.doc,p.doc))),this.pa(r),s=s!=null&&s;const c=t&&!s?this.ya():[],l=this.da.size===0&&this.current&&!s?1:0,u=l!==this.Ea;return this.Ea=l,o.length!==0||u?{snapshot:new ss(this.query,e.Ra,i,o,e.mutatedKeys,l===0,u,!1,!!r&&r.resumeToken.approximateByteSize()>0),wa:c}:{wa:c}}Z_(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Ra:this.Ra,fa:new uf,mutatedKeys:this.mutatedKeys,ns:!1},!1)):{wa:[]}}Sa(e){return!this.Ta.has(e)&&!!this.Ra.has(e)&&!this.Ra.get(e).hasLocalMutations}pa(e){e&&(e.addedDocuments.forEach((t=>this.Ta=this.Ta.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ta=this.Ta.delete(t))),this.current=e.current)}ya(){if(!this.current)return[];const e=this.da;this.da=ie(),this.Ra.forEach((r=>{this.Sa(r.key)&&(this.da=this.da.add(r.key))}));const t=[];return e.forEach((r=>{this.da.has(r)||t.push(new Mg(r))})),this.da.forEach((r=>{e.has(r)||t.push(new Og(r))})),t}ba(e){this.Ta=e.Ts,this.da=ie();const t=this.ma(e.documents);return this.applyChanges(t,!0)}Da(){return ss.fromInitialDocuments(this.query,this.Ra,this.mutatedKeys,this.Ea===0,this.hasCachedResults)}}class k0{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class D0{constructor(e){this.key=e,this.va=!1}}class V0{constructor(e,t,r,s,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Ca={},this.Fa=new Gn((c=>kp(c)),ya),this.Ma=new Map,this.xa=new Set,this.Oa=new be(K.comparator),this.Na=new Map,this.La=new $l,this.Ba={},this.ka=new Map,this.qa=yr.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}}async function O0(n,e,t=!0){const r=Ra(n);let s;const i=r.Fa.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Da()):s=await Lg(r,e,t,!0),s}async function M0(n,e){const t=Ra(n);await Lg(t,e,!0,!1)}async function Lg(n,e,t,r){const s=await ea(n.localStore,bt(e)),i=s.targetId,o=n.sharedClientState.addLocalQueryTarget(i,t);let c;return r&&(c=await tu(n,e,i,o==="current",s.resumeToken)),n.isPrimaryClient&&t&&Aa(n.remoteStore,s),c}async function tu(n,e,t,r,s){n.Ka=(p,g,v)=>(async function(A,T,N,M){let L=T.view.ma(N);L.ns&&(L=await Jc(A.localStore,T.query,!1).then((({documents:b})=>T.view.ma(b,L))));const D=M&&M.targetChanges.get(T.targetId),O=M&&M.targetMismatches.get(T.targetId)!=null,z=T.view.applyChanges(L,A.isPrimaryClient,D,O);return el(A,T.targetId,z.wa),z.snapshot})(n,p,g,v);const i=await Jc(n.localStore,e,!0),o=new N0(e,i.Ts),c=o.ma(i.documents),l=Oi.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",s),u=o.applyChanges(c,n.isPrimaryClient,l);el(n,t,u.wa);const d=new k0(e,t,o);return n.Fa.set(e,d),n.Ma.has(t)?n.Ma.get(t).push(e):n.Ma.set(t,[e]),u.snapshot}async function L0(n,e,t){const r=Q(n),s=r.Fa.get(e),i=r.Ma.get(s.targetId);if(i.length>1)return r.Ma.set(s.targetId,i.filter((o=>!ya(o,e)))),void r.Fa.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await ns(r.localStore,s.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(s.targetId),t&&rs(r.remoteStore,s.targetId),is(r,s.targetId)})).catch(qn)):(is(r,s.targetId),await ns(r.localStore,s.targetId,!0))}async function j0(n,e){const t=Q(n),r=t.Fa.get(e),s=t.Ma.get(r.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),rs(t.remoteStore,r.targetId))}async function F0(n,e,t){const r=iu(n);try{const s=await(function(o,c){const l=Q(o),u=Pe.now(),d=c.reduce(((v,I)=>v.add(I.key)),ie());let p,g;return l.persistence.runTransaction("Locally write mutations","readwrite",(v=>{let I=Et(),A=ie();return l.cs.getEntries(v,d).next((T=>{I=T,I.forEach(((N,M)=>{M.isValidDocument()||(A=A.add(N))}))})).next((()=>l.localDocuments.getOverlayedDocuments(v,I))).next((T=>{p=T;const N=[];for(const M of c){const L=ab(M,p.get(M.key).overlayedDocument);L!=null&&N.push(new hn(M.key,L,Ip(L.value.mapValue),Ge.exists(!0)))}return l.mutationQueue.addMutationBatch(v,u,N,c)})).next((T=>{g=T;const N=T.applyToLocalDocumentSet(p,A);return l.documentOverlayCache.saveOverlays(v,T.batchId,N)}))})).then((()=>({batchId:g.batchId,changes:Mp(p)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),(function(o,c,l){let u=o.Ba[o.currentUser.toKey()];u||(u=new be(se)),u=u.insert(c,l),o.Ba[o.currentUser.toKey()]=u})(r,s.batchId,t),await Kn(r,s.changes),await ms(r.remoteStore)}catch(s){const i=Jl(s,"Failed to persist write");t.reject(i)}}async function jg(n,e){const t=Q(n);try{const r=await i0(t.localStore,e);e.targetChanges.forEach(((s,i)=>{const o=t.Na.get(i);o&&(X(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1),s.addedDocuments.size>0?o.va=!0:s.modifiedDocuments.size>0?X(o.va):s.removedDocuments.size>0&&(X(o.va),o.va=!1))})),await Kn(t,r,e)}catch(r){await qn(r)}}function ff(n,e,t){const r=Q(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){const s=[];r.Fa.forEach(((i,o)=>{const c=o.view.Z_(e);c.snapshot&&s.push(c.snapshot)})),(function(o,c){const l=Q(o);l.onlineState=c;let u=!1;l.queries.forEach(((d,p)=>{for(const g of p.j_)g.Z_(c)&&(u=!0)})),u&&Zl(l)})(r.eventManager,e),s.length&&r.Ca.d_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function U0(n,e,t){const r=Q(n);r.sharedClientState.updateQueryState(e,"rejected",t);const s=r.Na.get(e),i=s&&s.key;if(i){let o=new be(K.comparator);o=o.insert(i,Ve.newNoDocument(i,ee.min()));const c=ie().add(i),l=new Vi(ee.min(),new Map,new be(se),o,c);await jg(r,l),r.Oa=r.Oa.remove(i),r.Na.delete(e),su(r)}else await ns(r.localStore,e,!1).then((()=>is(r,e,t))).catch(qn)}async function B0(n,e){const t=Q(n),r=e.batch.batchId;try{const s=await s0(t.localStore,e);ru(t,r,null),nu(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await Kn(t,s)}catch(s){await qn(s)}}async function $0(n,e,t){const r=Q(n);try{const s=await(function(o,c){const l=Q(o);return l.persistence.runTransaction("Reject batch","readwrite-primary",(u=>{let d;return l.mutationQueue.lookupMutationBatch(u,c).next((p=>(X(p!==null),d=p.keys(),l.mutationQueue.removeMutationBatch(u,p)))).next((()=>l.mutationQueue.performConsistencyCheck(u))).next((()=>l.documentOverlayCache.removeOverlaysForBatchId(u,d,c))).next((()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(u,d))).next((()=>l.localDocuments.getDocuments(u,d)))}))})(r.localStore,e);ru(r,e,t),nu(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await Kn(r,s)}catch(s){await qn(s)}}function nu(n,e){(n.ka.get(e)||[]).forEach((t=>{t.resolve()})),n.ka.delete(e)}function ru(n,e,t){const r=Q(n);let s=r.Ba[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),r.Ba[r.currentUser.toKey()]=s}}function is(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const r of n.Ma.get(e))n.Fa.delete(r),t&&n.Ca.$a(r,t);n.Ma.delete(e),n.isPrimaryClient&&n.La.gr(e).forEach((r=>{n.La.containsKey(r)||Fg(n,r)}))}function Fg(n,e){n.xa.delete(e.path.canonicalString());const t=n.Oa.get(e);t!==null&&(rs(n.remoteStore,t),n.Oa=n.Oa.remove(e),n.Na.delete(t),su(n))}function el(n,e,t){for(const r of t)r instanceof Og?(n.La.addReference(r.key,e),q0(n,r)):r instanceof Mg?(B("SyncEngine","Document no longer in limbo: "+r.key),n.La.removeReference(r.key,e),n.La.containsKey(r.key)||Fg(n,r.key)):Y()}function q0(n,e){const t=e.key,r=t.path.canonicalString();n.Oa.get(t)||n.xa.has(r)||(B("SyncEngine","New document in limbo: "+t),n.xa.add(r),su(n))}function su(n){for(;n.xa.size>0&&n.Oa.size<n.maxConcurrentLimboResolutions;){const e=n.xa.values().next().value;n.xa.delete(e);const t=new K(pe.fromString(e)),r=n.qa.next();n.Na.set(r,new D0(t)),n.Oa=n.Oa.insert(t,r),Aa(n.remoteStore,new tn(bt(Ni(t.path)),r,"TargetPurposeLimboResolution",_t.oe))}}async function Kn(n,e,t){const r=Q(n),s=[],i=[],o=[];r.Fa.isEmpty()||(r.Fa.forEach(((c,l)=>{o.push(r.Ka(l,e,t).then((u=>{var d;if((u||t)&&r.isPrimaryClient){const p=u?!u.fromCache:(d=t==null?void 0:t.targetChanges.get(l.targetId))===null||d===void 0?void 0:d.current;r.sharedClientState.updateQueryState(l.targetId,p?"current":"not-current")}if(u){s.push(u);const p=zl.Wi(l.targetId,u);i.push(p)}})))})),await Promise.all(o),r.Ca.d_(s),await(async function(l,u){const d=Q(l);try{await d.persistence.runTransaction("notifyLocalViewChanges","readwrite",(p=>k.forEach(u,(g=>k.forEach(g.$i,(v=>d.persistence.referenceDelegate.addReference(p,g.targetId,v))).next((()=>k.forEach(g.Ui,(v=>d.persistence.referenceDelegate.removeReference(p,g.targetId,v)))))))))}catch(p){if(!zn(p))throw p;B("LocalStore","Failed to update sequence numbers: "+p)}for(const p of u){const g=p.targetId;if(!p.fromCache){const v=d.os.get(g),I=v.snapshotVersion,A=v.withLastLimboFreeSnapshotVersion(I);d.os=d.os.insert(g,A)}}})(r.localStore,i))}async function z0(n,e){const t=Q(n);if(!t.currentUser.isEqual(e)){B("SyncEngine","User change. New user:",e.toKey());const r=await Ig(t.localStore,e);t.currentUser=e,(function(i,o){i.ka.forEach((c=>{c.forEach((l=>{l.reject(new q(j.CANCELLED,o))}))})),i.ka.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Kn(t,r.hs)}}function G0(n,e){const t=Q(n),r=t.Na.get(e);if(r&&r.va)return ie().add(r.key);{let s=ie();const i=t.Ma.get(e);if(!i)return s;for(const o of i){const c=t.Fa.get(o);s=s.unionWith(c.view.Va)}return s}}async function K0(n,e){const t=Q(n),r=await Jc(t.localStore,e.query,!0),s=e.view.ba(r);return t.isPrimaryClient&&el(t,e.targetId,s.wa),s}async function W0(n,e){const t=Q(n);return bg(t.localStore,e).then((r=>Kn(t,r)))}async function H0(n,e,t,r){const s=Q(n),i=await(function(c,l){const u=Q(c),d=Q(u.mutationQueue);return u.persistence.runTransaction("Lookup mutation documents","readonly",(p=>d.Mn(p,l).next((g=>g?u.localDocuments.getDocuments(p,g):k.resolve(null)))))})(s.localStore,e);i!==null?(t==="pending"?await ms(s.remoteStore):t==="acknowledged"||t==="rejected"?(ru(s,e,r||null),nu(s,e),(function(c,l){Q(Q(c).mutationQueue).On(l)})(s.localStore,e)):Y(),await Kn(s,i)):B("SyncEngine","Cannot apply mutation batch with id: "+e)}async function Q0(n,e){const t=Q(n);if(Ra(t),iu(t),e===!0&&t.Qa!==!0){const r=t.sharedClientState.getAllActiveQueryTargets(),s=await mf(t,r.toArray());t.Qa=!0,await Xc(t.remoteStore,!0);for(const i of s)Aa(t.remoteStore,i)}else if(e===!1&&t.Qa!==!1){const r=[];let s=Promise.resolve();t.Ma.forEach(((i,o)=>{t.sharedClientState.isLocalQueryTarget(o)?r.push(o):s=s.then((()=>(is(t,o),ns(t.localStore,o,!0)))),rs(t.remoteStore,o)})),await s,await mf(t,r),(function(o){const c=Q(o);c.Na.forEach(((l,u)=>{rs(c.remoteStore,u)})),c.La.pr(),c.Na=new Map,c.Oa=new be(K.comparator)})(t),t.Qa=!1,await Xc(t.remoteStore,!1)}}async function mf(n,e,t){const r=Q(n),s=[],i=[];for(const o of e){let c;const l=r.Ma.get(o);if(l&&l.length!==0){c=await ea(r.localStore,bt(l[0]));for(const u of l){const d=r.Fa.get(u),p=await K0(r,d);p.snapshot&&i.push(p.snapshot)}}else{const u=await Tg(r.localStore,o);c=await ea(r.localStore,u),await tu(r,Ug(u),o,!1,c.resumeToken)}s.push(c)}return r.Ca.d_(i),s}function Ug(n){return Pp(n.path,n.collectionGroup,n.orderBy,n.filters,n.limit,"F",n.startAt,n.endAt)}function J0(n){return(function(t){return Q(Q(t).persistence).Qi()})(Q(n).localStore)}async function Y0(n,e,t,r){const s=Q(n);if(s.Qa)return void B("SyncEngine","Ignoring unexpected query state notification.");const i=s.Ma.get(e);if(i&&i.length>0)switch(t){case"current":case"not-current":{const o=await bg(s.localStore,Dp(i[0])),c=Vi.createSynthesizedRemoteEventForCurrentChange(e,t==="current",Ue.EMPTY_BYTE_STRING);await Kn(s,o,c);break}case"rejected":await ns(s.localStore,e,!0),is(s,e,r);break;default:Y()}}async function X0(n,e,t){const r=Ra(n);if(r.Qa){for(const s of e){if(r.Ma.has(s)&&r.sharedClientState.isActiveQueryTarget(s)){B("SyncEngine","Adding an already active target "+s);continue}const i=await Tg(r.localStore,s),o=await ea(r.localStore,i);await tu(r,Ug(i),o.targetId,!1,o.resumeToken),Aa(r.remoteStore,o)}for(const s of t)r.Ma.has(s)&&await ns(r.localStore,s,!1).then((()=>{rs(r.remoteStore,s),is(r,s)})).catch(qn)}}function Ra(n){const e=Q(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=jg.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=G0.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=U0.bind(null,e),e.Ca.d_=P0.bind(null,e.eventManager),e.Ca.$a=C0.bind(null,e.eventManager),e}function iu(n){const e=Q(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=B0.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=$0.bind(null,e),e}class Ei{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=ba(e.databaseInfo.databaseId),this.sharedClientState=this.Wa(e),this.persistence=this.Ga(e),await this.persistence.start(),this.localStore=this.za(e),this.gcScheduler=this.ja(e,this.localStore),this.indexBackfillerScheduler=this.Ha(e,this.localStore)}ja(e,t){return null}Ha(e,t){return null}za(e){return wg(this.persistence,new vg,e.initialUser,this.serializer)}Ga(e){return new _g(Ta.Zr,this.serializer)}Wa(e){return new Ag}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Ei.provider={build:()=>new Ei};class Bg extends Ei{constructor(e,t,r){super(),this.Ja=e,this.cacheSizeBytes=t,this.forceOwnership=r,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Ja.initialize(this,e),await iu(this.Ja.syncEngine),await ms(this.Ja.remoteStore),await this.persistence.yi((()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve())))}za(e){return wg(this.persistence,new vg,e.initialUser,this.serializer)}ja(e,t){const r=this.persistence.referenceDelegate.garbageCollector;return new Ub(r,e.asyncQueue,t)}Ha(e,t){const r=new _T(t,this.persistence);return new gT(e.asyncQueue,r)}Ga(e){const t=yg(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),r=this.cacheSizeBytes!==void 0?gt.withCacheSize(this.cacheSizeBytes):gt.DEFAULT;return new ql(this.synchronizeTabs,t,e.clientId,r,e.asyncQueue,Rg(),No(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Wa(e){return new Ag}}class Z0 extends Bg{constructor(e,t){super(e,t,!1),this.Ja=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);const t=this.Ja.syncEngine;this.sharedClientState instanceof cc&&(this.sharedClientState.syncEngine={no:H0.bind(null,t),ro:Y0.bind(null,t),io:X0.bind(null,t),Qi:J0.bind(null,t),eo:W0.bind(null,t)},await this.sharedClientState.start()),await this.persistence.yi((async r=>{await Q0(this.Ja.syncEngine,r),this.gcScheduler&&(r&&!this.gcScheduler.started?this.gcScheduler.start():r||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(r&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():r||this.indexBackfillerScheduler.stop())}))}Wa(e){const t=Rg();if(!cc.D(t))throw new q(j.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");const r=yg(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new cc(t,e.asyncQueue,r,e.clientId,e.initialUser)}}class Ti{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>ff(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=z0.bind(null,this.syncEngine),await Xc(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new S0})()}createDatastore(e){const t=ba(e.databaseInfo.databaseId),r=(function(i){return new h0(i)})(e.databaseInfo);return(function(i,o,c,l){return new m0(i,o,c,l)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,s,i,o,c){return new g0(r,s,i,o,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>ff(this.syncEngine,t,0)),(function(){return cf.D()?new cf:new c0})())}createSyncEngine(e,t){return(function(s,i,o,c,l,u,d){const p=new V0(s,i,o,c,l,u);return d&&(p.Qa=!0),p})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(s){const i=Q(s);B("RemoteStore","RemoteStore shutting down."),i.L_.add(5),await Mi(i),i.k_.shutdown(),i.q_.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}Ti.provider={build:()=>new Ti};/**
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
 */class ou{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ya(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ya(this.observer.error,e):Fe("Uncaught Error in snapshot listener:",e.toString()))}Za(){this.muted=!0}Ya(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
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
 */class ex{constructor(e,t,r,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=s,this.user=rt.UNAUTHENTICATED,this.clientId=ip.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,(async o=>{B("FirestoreClient","Received user=",o.uid),await this.authCredentialListener(o),this.user=o})),this.appCheckCredentials.start(r,(o=>(B("FirestoreClient","Received new app check token=",o),this.appCheckCredentialListener(o,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Ct;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const r=Jl(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}}async function uc(n,e){n.asyncQueue.verifyOperationInProgress(),B("FirestoreClient","Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async s=>{r.isEqual(s)||(await Ig(e.localStore,s),r=s)})),e.persistence.setDatabaseDeletedListener((()=>n.terminate())),n._offlineComponents=e}async function pf(n,e){n.asyncQueue.verifyOperationInProgress();const t=await tx(n);B("FirestoreClient","Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>lf(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,s)=>lf(e.remoteStore,s))),n._onlineComponents=e}async function tx(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){B("FirestoreClient","Using user provided OfflineComponentProvider");try{await uc(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===j.FAILED_PRECONDITION||s.code===j.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;fi("Error using user provided cache. Falling back to memory cache: "+t),await uc(n,new Ei)}}else B("FirestoreClient","Using default OfflineComponentProvider"),await uc(n,new Ei);return n._offlineComponents}async function au(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(B("FirestoreClient","Using user provided OnlineComponentProvider"),await pf(n,n._uninitializedComponentsProvider._online)):(B("FirestoreClient","Using default OnlineComponentProvider"),await pf(n,new Ti))),n._onlineComponents}function nx(n){return au(n).then((e=>e.syncEngine))}function rx(n){return au(n).then((e=>e.datastore))}async function sa(n){const e=await au(n),t=e.eventManager;return t.onListen=O0.bind(null,e.syncEngine),t.onUnlisten=L0.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=M0.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=j0.bind(null,e.syncEngine),t}function sx(n,e,t={}){const r=new Ct;return n.asyncQueue.enqueueAndForget((async()=>(function(i,o,c,l,u){const d=new ou({next:g=>{d.Za(),o.enqueueAndForget((()=>Xl(i,p)));const v=g.docs.has(c);!v&&g.fromCache?u.reject(new q(j.UNAVAILABLE,"Failed to get document because the client is offline.")):v&&g.fromCache&&l&&l.source==="server"?u.reject(new q(j.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):u.resolve(g)},error:g=>u.reject(g)}),p=new eu(Ni(c.path),d,{includeMetadataChanges:!0,_a:!0});return Yl(i,p)})(await sa(n),n.asyncQueue,e,t,r))),r.promise}function ix(n,e,t={}){const r=new Ct;return n.asyncQueue.enqueueAndForget((async()=>(function(i,o,c,l,u){const d=new ou({next:g=>{d.Za(),o.enqueueAndForget((()=>Xl(i,p))),g.fromCache&&l.source==="server"?u.reject(new q(j.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):u.resolve(g)},error:g=>u.reject(g)}),p=new eu(c,d,{includeMetadataChanges:!0,_a:!0});return Yl(i,p)})(await sa(n),n.asyncQueue,e,t,r))),r.promise}function ox(n,e,t){const r=new Ct;return n.asyncQueue.enqueueAndForget((async()=>{try{const s=await rx(n);r.resolve((async function(o,c,l){var u;const d=Q(o),{request:p,ut:g,parent:v}=Eb(d.serializer,JT(c),l);d.connection.Fo||delete p.parent;const I=(await d.Lo("RunAggregationQuery",d.serializer.databaseId,v,p,1)).filter((T=>!!T.result));X(I.length===1);const A=(u=I[0].result)===null||u===void 0?void 0:u.aggregateFields;return Object.keys(A).reduce(((T,N)=>(T[g[N]]=A[N],T)),{})})(s,e,t))}catch(s){r.reject(s)}})),r.promise}/**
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
 */function $g(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */const gf=new Map;/**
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
 */function qg(n,e,t){if(!t)throw new q(j.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function ax(n,e,t,r){if(e===!0&&r===!0)throw new q(j.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function _f(n){if(!K.isDocumentKey(n))throw new q(j.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function yf(n){if(K.isDocumentKey(n))throw new q(j.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Sa(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":Y()}function mt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new q(j.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Sa(n);throw new q(j.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function cx(n,e){if(e<=0)throw new q(j.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}/**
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
 */class vf{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new q(j.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(t=e.ssl)===null||t===void 0||t;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new q(j.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}ax("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=$g((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new q(j.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new q(j.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new q(j.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,s){return r.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class cu{constructor(e,t,r,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new vf({}),this._settingsFrozen=!1,this._terminateTask="notTerminated"}get app(){if(!this._app)throw new q(j.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new q(j.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new vf(e),e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new oT;switch(r.type){case"firstParty":return new lT(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new q(j.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const r=gf.get(t);r&&(B("ComponentProvider","Removing Datastore"),gf.delete(t),r.terminate())})(this),Promise.resolve()}}/**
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
 */class dn{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new dn(this.firestore,e,this._query)}}class it{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Mn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new it(this.firestore,e,this._key)}}class Mn extends dn{constructor(e,t,r){super(e,t,Ni(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new it(this.firestore,null,new K(e))}withConverter(e){return new Mn(this.firestore,e,this._path)}}function Ae(n,e,...t){if(n=Ee(n),qg("collection","path",e),n instanceof cu){const r=pe.fromString(e,...t);return yf(r),new Mn(n,null,r)}{if(!(n instanceof it||n instanceof Mn))throw new q(j.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(pe.fromString(e,...t));return yf(r),new Mn(n.firestore,null,r)}}function Z(n,e,...t){if(n=Ee(n),arguments.length===1&&(e=ip.newId()),qg("doc","path",e),n instanceof cu){const r=pe.fromString(e,...t);return _f(r),new it(n,null,new K(r))}{if(!(n instanceof it||n instanceof Mn))throw new q(j.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(pe.fromString(e,...t));return _f(r),new it(n.firestore,n instanceof Mn?n.converter:null,new K(r))}}/**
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
 */class wf{constructor(e=Promise.resolve()){this.Pu=[],this.Iu=!1,this.Tu=[],this.Eu=null,this.du=!1,this.Au=!1,this.Ru=[],this.t_=new Sg(this,"async_queue_retry"),this.Vu=()=>{const r=No();r&&B("AsyncQueue","Visibility state changed to "+r.visibilityState),this.t_.jo()},this.mu=e;const t=No();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.Vu)}get isShuttingDown(){return this.Iu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.fu(),this.gu(e)}enterRestrictedMode(e){if(!this.Iu){this.Iu=!0,this.Au=e||!1;const t=No();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.Vu)}}enqueue(e){if(this.fu(),this.Iu)return new Promise((()=>{}));const t=new Ct;return this.gu((()=>this.Iu&&this.Au?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Pu.push(e),this.pu())))}async pu(){if(this.Pu.length!==0){try{await this.Pu[0](),this.Pu.shift(),this.t_.reset()}catch(e){if(!zn(e))throw e;B("AsyncQueue","Operation failed with retryable error: "+e)}this.Pu.length>0&&this.t_.Go((()=>this.pu()))}}gu(e){const t=this.mu.then((()=>(this.du=!0,e().catch((r=>{this.Eu=r,this.du=!1;const s=(function(o){let c=o.message||"";return o.stack&&(c=o.stack.includes(o.message)?o.stack:o.message+`
`+o.stack),c})(r);throw Fe("INTERNAL UNHANDLED ERROR: ",s),r})).then((r=>(this.du=!1,r))))));return this.mu=t,t}enqueueAfterDelay(e,t,r){this.fu(),this.Ru.indexOf(e)>-1&&(t=0);const s=Ql.createAndSchedule(this,e,t,r,(i=>this.yu(i)));return this.Tu.push(s),s}fu(){this.Eu&&Y()}verifyOperationInProgress(){}async wu(){let e;do e=this.mu,await e;while(e!==this.mu)}Su(e){for(const t of this.Tu)if(t.timerId===e)return!0;return!1}bu(e){return this.wu().then((()=>{this.Tu.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(const t of this.Tu)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.wu()}))}Du(e){this.Ru.push(e)}yu(e){const t=this.Tu.indexOf(e);this.Tu.splice(t,1)}}function If(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;const s=t;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1})(n,["next","error","complete"])}class kt extends cu{constructor(e,t,r,s){super(e,t,r,s),this.type="firestore",this._queue=new wf,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new wf(e),this._firestoreClient=void 0,await e}}}function lx(n,e,t){t||(t="(default)");const r=ha(n,"firestore");if(r.isInitialized(t)){const s=r.getImmediate({identifier:t}),i=r.getOptions(t);if(ci(i,e))return s;throw new q(j.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new q(j.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new q(j.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return r.initialize({options:e,instanceIdentifier:t})}function gs(n){if(n._terminated)throw new q(j.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||ux(n),n._firestoreClient}function ux(n){var e,t,r;const s=n._freezeSettings(),i=(function(c,l,u,d){return new FT(c,l,u,d.host,d.ssl,d.experimentalForceLongPolling,d.experimentalAutoDetectLongPolling,$g(d.experimentalLongPollingOptions),d.useFetchStreams)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,s);n._componentsProvider||!((t=s.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=s.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:s.localCache._offlineComponentProvider,_online:s.localCache._onlineComponentProvider}),n._firestoreClient=new ex(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&(function(c){const l=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(l),_online:l}})(n._componentsProvider))}/**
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
 */class hx{constructor(e="count",t){this._internalFieldPath=t,this.type="AggregateField",this.aggregateType=e}}class dx{constructor(e,t,r){this._userDataWriter=t,this._data=r,this.type="AggregateQuerySnapshot",this.query=e}data(){return this._userDataWriter.convertObjectMap(this._data)}}/**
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
 */class os{constructor(e){this._byteString=e}static fromBase64String(e){try{return new os(Ue.fromBase64String(e))}catch(t){throw new q(j.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new os(Ue.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}}/**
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
 */class Li{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new q(j.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ce(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class ji{constructor(e){this._methodName=e}}/**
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
 */class lu{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new q(j.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new q(j.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return se(this._lat,e._lat)||se(this._long,e._long)}}/**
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
 */class uu{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0})(this._values,e._values)}}/**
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
 */const fx=/^__.*__$/;class mx{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new hn(e,this.data,this.fieldMask,t,this.fieldTransforms):new fs(e,this.data,t,this.fieldTransforms)}}class zg{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new hn(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function Gg(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Y()}}class hu{constructor(e,t,r,s,i,o){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.vu(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Cu(){return this.settings.Cu}Fu(e){return new hu(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Mu(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Fu({path:r,xu:!1});return s.Ou(e),s}Nu(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Fu({path:r,xu:!1});return s.vu(),s}Lu(e){return this.Fu({path:void 0,xu:!0})}Bu(e){return ia(e,this.settings.methodName,this.settings.ku||!1,this.path,this.settings.qu)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}vu(){if(this.path)for(let e=0;e<this.path.length;e++)this.Ou(this.path.get(e))}Ou(e){if(e.length===0)throw this.Bu("Document fields must not be empty");if(Gg(this.Cu)&&fx.test(e))throw this.Bu('Document fields cannot begin and end with "__"')}}class px{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||ba(e)}Qu(e,t,r,s=!1){return new hu({Cu:e,methodName:t,qu:r,path:Ce.emptyPath(),xu:!1,ku:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Fi(n){const e=n._freezeSettings(),t=ba(n._databaseId);return new px(n._databaseId,!!e.ignoreUndefinedProperties,t)}function du(n,e,t,r,s,i={}){const o=n.Qu(i.merge||i.mergeFields?2:0,e,t,s);pu("Data must be an object, but it was:",o,r);const c=Hg(r,o);let l,u;if(i.merge)l=new yt(o.fieldMask),u=o.fieldTransforms;else if(i.mergeFields){const d=[];for(const p of i.mergeFields){const g=tl(e,p,t);if(!o.contains(g))throw new q(j.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);Jg(d,g)||d.push(g)}l=new yt(d),u=o.fieldTransforms.filter((p=>l.covers(p.field)))}else l=null,u=o.fieldTransforms;return new mx(new st(c),l,u)}class Pa extends ji{_toFieldTransform(e){if(e.Cu!==2)throw e.Cu===1?e.Bu(`${this._methodName}() can only appear at the top level of your update data`):e.Bu(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Pa}}class fu extends ji{_toFieldTransform(e){return new Dl(e.path,new Yr)}isEqual(e){return e instanceof fu}}class mu extends ji{constructor(e,t){super(e),this.$u=t}_toFieldTransform(e){const t=new es(e.serializer,Fp(e.serializer,this.$u));return new Dl(e.path,t)}isEqual(e){return e instanceof mu&&this.$u===e.$u}}function Kg(n,e,t,r){const s=n.Qu(1,e,t);pu("Data must be an object, but it was:",s,r);const i=[],o=st.empty();Er(r,((l,u)=>{const d=gu(e,l,t);u=Ee(u);const p=s.Nu(d);if(u instanceof Pa)i.push(d);else{const g=Ui(u,p);g!=null&&(i.push(d),o.set(d,g))}}));const c=new yt(i);return new zg(o,c,s.fieldTransforms)}function Wg(n,e,t,r,s,i){const o=n.Qu(1,e,t),c=[tl(e,r,t)],l=[s];if(i.length%2!=0)throw new q(j.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<i.length;g+=2)c.push(tl(e,i[g])),l.push(i[g+1]);const u=[],d=st.empty();for(let g=c.length-1;g>=0;--g)if(!Jg(u,c[g])){const v=c[g];let I=l[g];I=Ee(I);const A=o.Nu(v);if(I instanceof Pa)u.push(v);else{const T=Ui(I,A);T!=null&&(u.push(v),d.set(v,T))}}const p=new yt(u);return new zg(d,p,o.fieldTransforms)}function gx(n,e,t,r=!1){return Ui(t,n.Qu(r?4:3,e))}function Ui(n,e){if(Qg(n=Ee(n)))return pu("Unsupported field value:",e,n),Hg(n,e);if(n instanceof ji)return(function(r,s){if(!Gg(s.Cu))throw s.Bu(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Bu(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.xu&&e.Cu!==4)throw e.Bu("Nested arrays are not supported");return(function(r,s){const i=[];let o=0;for(const c of r){let l=Ui(c,s.Lu(o));l==null&&(l={nullValue:"NULL_VALUE"}),i.push(l),o++}return{arrayValue:{values:i}}})(n,e)}return(function(r,s){if((r=Ee(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return Fp(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=Pe.fromDate(r);return{timestampValue:ts(s.serializer,i)}}if(r instanceof Pe){const i=new Pe(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:ts(s.serializer,i)}}if(r instanceof lu)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof os)return{bytesValue:Jp(s.serializer,r._byteString)};if(r instanceof it){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Bu(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:jl(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof uu)return(function(o,c){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:o.toArray().map((l=>{if(typeof l!="number")throw c.Bu("VectorValues must only contain numeric values.");return kl(c.serializer,l)}))}}}}}})(r,s);throw s.Bu(`Unsupported field value: ${Sa(r)}`)})(n,e)}function Hg(n,e){const t={};return _p(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Er(n,((r,s)=>{const i=Ui(s,e.Mu(r));i!=null&&(t[r]=i)})),{mapValue:{fields:t}}}function Qg(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Pe||n instanceof lu||n instanceof os||n instanceof it||n instanceof ji||n instanceof uu)}function pu(n,e,t){if(!Qg(t)||!(function(s){return typeof s=="object"&&s!==null&&(Object.getPrototypeOf(s)===Object.prototype||Object.getPrototypeOf(s)===null)})(t)){const r=Sa(t);throw r==="an object"?e.Bu(n+" a custom object"):e.Bu(n+" "+r)}}function tl(n,e,t){if((e=Ee(e))instanceof Li)return e._internalPath;if(typeof e=="string")return gu(n,e);throw ia("Field path arguments must be of type string or ",n,!1,void 0,t)}const _x=new RegExp("[~\\*/\\[\\]]");function gu(n,e,t){if(e.search(_x)>=0)throw ia(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Li(...e.split("."))._internalPath}catch{throw ia(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function ia(n,e,t,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(i||o)&&(l+=" (found",i&&(l+=` in field ${r}`),o&&(l+=` in document ${s}`),l+=")"),new q(j.INVALID_ARGUMENT,c+n+l)}function Jg(n,e){return n.some((t=>t.isEqual(e)))}/**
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
 */class Yg{constructor(e,t,r,s,i){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new it(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new yx(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Ca("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class yx extends Yg{data(){return super.data()}}function Ca(n,e){return typeof e=="string"?gu(n,e):e instanceof Li?e._internalPath:e._delegate._internalPath}/**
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
 */function Xg(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new q(j.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class _u{}class yu extends _u{}function At(n,e,...t){let r=[];e instanceof _u&&r.push(e),r=r.concat(t),(function(i){const o=i.filter((l=>l instanceof vu)).length,c=i.filter((l=>l instanceof Na)).length;if(o>1||o>0&&c>0)throw new q(j.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(const s of r)n=s._apply(n);return n}class Na extends yu{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new Na(e,t,r)}_apply(e){const t=this._parse(e);return Zg(e._query,t),new dn(e.firestore,e.converter,$c(e._query,t))}_parse(e){const t=Fi(e.firestore);return(function(i,o,c,l,u,d,p){let g;if(u.isKeyField()){if(d==="array-contains"||d==="array-contains-any")throw new q(j.INVALID_ARGUMENT,`Invalid Query. You can't perform '${d}' queries on documentId().`);if(d==="in"||d==="not-in"){Tf(p,d);const v=[];for(const I of p)v.push(Ef(l,i,I));g={arrayValue:{values:v}}}else g=Ef(l,i,p)}else d!=="in"&&d!=="not-in"&&d!=="array-contains-any"||Tf(p,d),g=gx(c,o,p,d==="in"||d==="not-in");return le.create(u,d,g)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function cn(n,e,t){const r=e,s=Ca("where",n);return Na._create(s,r,t)}class vu extends _u{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new vu(e,t)}_parse(e){const t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:ge.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let o=s;const c=i.getFlattenedFilters();for(const l of c)Zg(o,l),o=$c(o,l)})(e._query,t),new dn(e.firestore,e.converter,$c(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class wu extends yu{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new wu(e,t)}_apply(e){const t=(function(s,i,o){if(s.startAt!==null)throw new q(j.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(s.endAt!==null)throw new q(j.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Ii(i,o)})(e._query,this._field,this._direction);return new dn(e.firestore,e.converter,(function(s,i){const o=s.explicitOrderBy.concat([i]);return new ds(s.path,s.collectionGroup,o,s.filters.slice(),s.limit,s.limitType,s.startAt,s.endAt)})(e._query,t))}}function _s(n,e="asc"){const t=e,r=Ca("orderBy",n);return wu._create(r,t)}class Iu extends yu{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new Iu(e,t,r)}_apply(e){return new dn(e.firestore,e.converter,Ho(e._query,this._limit,this._limitType))}}function oa(n){return cx("limit",n),Iu._create("limit",n,"F")}function Ef(n,e,t){if(typeof(t=Ee(t))=="string"){if(t==="")throw new q(j.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Cp(e)&&t.indexOf("/")!==-1)throw new q(j.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const r=e.path.child(pe.fromString(t));if(!K.isDocumentKey(r))throw new q(j.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return vi(n,new K(r))}if(t instanceof it)return vi(n,t._key);throw new q(j.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Sa(t)}.`)}function Tf(n,e){if(!Array.isArray(n)||n.length===0)throw new q(j.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Zg(n,e){const t=(function(s,i){for(const o of s)for(const c of o.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new q(j.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new q(j.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class vx{convertValue(e,t="none"){switch(mr(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Se(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(jn(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw Y()}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return Er(e,((s,i)=>{r[s]=this.convertValue(i,t)})),r}convertVectorValue(e){var t,r,s;const i=(s=(r=(t=e.fields)===null||t===void 0?void 0:t.value.arrayValue)===null||r===void 0?void 0:r.values)===null||s===void 0?void 0:s.map((o=>Se(o.doubleValue)));return new uu(i)}convertGeoPoint(e){return new lu(Se(e.latitude),Se(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const r=Pl(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(_i(e));default:return null}}convertTimestamp(e){const t=an(e);return new Pe(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=pe.fromString(e);X(ig(r));const s=new fr(r.get(1),r.get(3)),i=new K(r.popFirst(5));return s.isEqual(t)||Fe(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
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
 */function Eu(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}function wx(){return new hx("count")}/**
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
 */class Js{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class e_ extends Yg{constructor(e,t,r,s,i,o){super(e,t,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new ko(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const r=this._document.data.field(Ca("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}}class ko extends e_{data(e={}){return super.data(e)}}class t_{constructor(e,t,r,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Js(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new ko(this._firestore,this._userDataWriter,r.key,r,new Js(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new q(j.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map((c=>{const l=new ko(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Js(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:o++}}))}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter((c=>i||c.type!==3)).map((c=>{const l=new ko(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Js(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);let u=-1,d=-1;return c.type!==0&&(u=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),d=o.indexOf(c.doc.key)),{type:Ix(c.type),doc:l,oldIndex:u,newIndex:d}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}}function Ix(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Y()}}/**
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
 */function ot(n){n=mt(n,it);const e=mt(n.firestore,kt);return sx(gs(e),n._key).then((t=>n_(e,n,t)))}class ka extends vx{constructor(e){super(),this.firestore=e}convertBytes(e){return new os(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new it(this.firestore,null,t)}}function rn(n){n=mt(n,dn);const e=mt(n.firestore,kt),t=gs(e),r=new ka(e);return Xg(n._query),ix(t,n._query).then((s=>new t_(e,r,n,s)))}function $e(n,e,t){n=mt(n,it);const r=mt(n.firestore,kt),s=Eu(n.converter,e,t);return $i(r,[du(Fi(r),"setDoc",n._key,s,n.converter!==null,t).toMutation(n._key,Ge.none())])}function $t(n,e,t,...r){n=mt(n,it);const s=mt(n.firestore,kt),i=Fi(s);let o;return o=typeof(e=Ee(e))=="string"||e instanceof Li?Wg(i,"updateDoc",n._key,e,t,r):Kg(i,"updateDoc",n._key,e),$i(s,[o.toMutation(n._key,Ge.exists(!0))])}function Tu(n){return $i(mt(n.firestore,kt),[new Di(n._key,Ge.none())])}function Bi(n,e){const t=mt(n.firestore,kt),r=Z(n),s=Eu(n.converter,e);return $i(t,[du(Fi(n.firestore),"addDoc",r._key,s,n.converter!==null,{}).toMutation(r._key,Ge.exists(!1))]).then((()=>r))}function Gt(n,...e){var t,r,s;n=Ee(n);let i={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||If(e[o])||(i=e[o],o++);const c={includeMetadataChanges:i.includeMetadataChanges,source:i.source};if(If(e[o])){const p=e[o];e[o]=(t=p.next)===null||t===void 0?void 0:t.bind(p),e[o+1]=(r=p.error)===null||r===void 0?void 0:r.bind(p),e[o+2]=(s=p.complete)===null||s===void 0?void 0:s.bind(p)}let l,u,d;if(n instanceof it)u=mt(n.firestore,kt),d=Ni(n._key.path),l={next:p=>{e[o]&&e[o](n_(u,n,p))},error:e[o+1],complete:e[o+2]};else{const p=mt(n,dn);u=mt(p.firestore,kt),d=p._query;const g=new ka(u);l={next:v=>{e[o]&&e[o](new t_(u,g,p,v))},error:e[o+1],complete:e[o+2]},Xg(n._query)}return(function(g,v,I,A){const T=new ou(A),N=new eu(v,T,I);return g.asyncQueue.enqueueAndForget((async()=>Yl(await sa(g),N))),()=>{T.Za(),g.asyncQueue.enqueueAndForget((async()=>Xl(await sa(g),N)))}})(gs(u),d,c,l)}function $i(n,e){return(function(r,s){const i=new Ct;return r.asyncQueue.enqueueAndForget((async()=>F0(await nx(r),s,i))),i.promise})(gs(n),e)}function n_(n,e,t){const r=t.docs.get(e._key),s=new ka(n);return new e_(n,s,e._key,r,new Js(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */function dS(n){return Ex(n,{count:wx()})}function Ex(n,e){const t=mt(n.firestore,kt),r=gs(t),s=LT(e,((i,o)=>new cb(o,i.aggregateType,i._internalFieldPath)));return ox(r,n._query,s).then((i=>(function(c,l,u){const d=new ka(c);return new dx(l,d,u)})(t,n,i)))}class Tx{constructor(e){let t;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=Rx(),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}}function bx(n){return new Tx(n)}class xx{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Ti.provider,this._offlineComponentProvider={build:t=>new Bg(t,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}}class Ax{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Ti.provider,this._offlineComponentProvider={build:t=>new Z0(t,e==null?void 0:e.cacheSizeBytes)}}}function Rx(n){return new xx(void 0)}function Sx(){return new Ax}/**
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
 */class Px{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Fi(e)}set(e,t,r){this._verifyNotCommitted();const s=hc(e,this._firestore),i=Eu(s.converter,t,r),o=du(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(o.toMutation(s._key,Ge.none())),this}update(e,t,r,...s){this._verifyNotCommitted();const i=hc(e,this._firestore);let o;return o=typeof(t=Ee(t))=="string"||t instanceof Li?Wg(this._dataReader,"WriteBatch.update",i._key,t,r,s):Kg(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(o.toMutation(i._key,Ge.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=hc(e,this._firestore);return this._mutations=this._mutations.concat(new Di(t._key,Ge.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new q(j.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function hc(n,e){if((n=Ee(n)).firestore!==e)throw new q(j.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}function pt(){return new fu("serverTimestamp")}function si(n){return new mu("increment",n)}/**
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
 */function qi(n){return gs(n=mt(n,kt)),new Px(n,(e=>$i(n,e)))}(function(e,t=!0){(function(s){hs=s})(wr),lr(new Ln("firestore",((r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),c=new kt(new aT(r.getProvider("auth-internal")),new hT(r.getProvider("app-check-internal")),(function(u,d){if(!Object.prototype.hasOwnProperty.apply(u.options,["projectId"]))throw new q(j.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new fr(u.options.projectId,d)})(o,s),o);return i=Object.assign({useFetchStreams:t},i),c._setSettings(i),c}),"PUBLIC").setMultipleInstances(!0)),Ft(md,"4.7.3",e),Ft(md,"4.7.3","esm2017")})();var Cx="firebase",Nx="10.14.1";/**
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
 */Ft(Cx,Nx,"app");/**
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
 */const r_="firebasestorage.googleapis.com",s_="storageBucket",kx=120*1e3,Dx=600*1e3;/**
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
 */class Me extends Wt{constructor(e,t,r=0){super(dc(e),`Firebase Storage: ${t} (${dc(e)})`),this.status_=r,this.customData={serverResponse:null},this._baseMessage=this.message,Object.setPrototypeOf(this,Me.prototype)}get status(){return this.status_}set status(e){this.status_=e}_codeEquals(e){return dc(e)===this.code}get serverResponse(){return this.customData.serverResponse}set serverResponse(e){this.customData.serverResponse=e,this.customData.serverResponse?this.message=`${this._baseMessage}
${this.customData.serverResponse}`:this.message=this._baseMessage}}var Oe;(function(n){n.UNKNOWN="unknown",n.OBJECT_NOT_FOUND="object-not-found",n.BUCKET_NOT_FOUND="bucket-not-found",n.PROJECT_NOT_FOUND="project-not-found",n.QUOTA_EXCEEDED="quota-exceeded",n.UNAUTHENTICATED="unauthenticated",n.UNAUTHORIZED="unauthorized",n.UNAUTHORIZED_APP="unauthorized-app",n.RETRY_LIMIT_EXCEEDED="retry-limit-exceeded",n.INVALID_CHECKSUM="invalid-checksum",n.CANCELED="canceled",n.INVALID_EVENT_NAME="invalid-event-name",n.INVALID_URL="invalid-url",n.INVALID_DEFAULT_BUCKET="invalid-default-bucket",n.NO_DEFAULT_BUCKET="no-default-bucket",n.CANNOT_SLICE_BLOB="cannot-slice-blob",n.SERVER_FILE_WRONG_SIZE="server-file-wrong-size",n.NO_DOWNLOAD_URL="no-download-url",n.INVALID_ARGUMENT="invalid-argument",n.INVALID_ARGUMENT_COUNT="invalid-argument-count",n.APP_DELETED="app-deleted",n.INVALID_ROOT_OPERATION="invalid-root-operation",n.INVALID_FORMAT="invalid-format",n.INTERNAL_ERROR="internal-error",n.UNSUPPORTED_ENVIRONMENT="unsupported-environment"})(Oe||(Oe={}));function dc(n){return"storage/"+n}function bu(){const n="An unknown error occurred, please check the error payload for server response.";return new Me(Oe.UNKNOWN,n)}function Vx(n){return new Me(Oe.OBJECT_NOT_FOUND,"Object '"+n+"' does not exist.")}function Ox(n){return new Me(Oe.QUOTA_EXCEEDED,"Quota for bucket '"+n+"' exceeded, please view quota on https://firebase.google.com/pricing/.")}function Mx(){const n="User is not authenticated, please authenticate using Firebase Authentication and try again.";return new Me(Oe.UNAUTHENTICATED,n)}function Lx(){return new Me(Oe.UNAUTHORIZED_APP,"This app does not have permission to access Firebase Storage on this project.")}function jx(n){return new Me(Oe.UNAUTHORIZED,"User does not have permission to access '"+n+"'.")}function Fx(){return new Me(Oe.RETRY_LIMIT_EXCEEDED,"Max retry time for operation exceeded, please try again.")}function Ux(){return new Me(Oe.CANCELED,"User canceled the upload/download.")}function Bx(n){return new Me(Oe.INVALID_URL,"Invalid URL '"+n+"'.")}function $x(n){return new Me(Oe.INVALID_DEFAULT_BUCKET,"Invalid default bucket '"+n+"'.")}function qx(){return new Me(Oe.NO_DEFAULT_BUCKET,"No default bucket found. Did you set the '"+s_+"' property when initializing the app?")}function zx(){return new Me(Oe.CANNOT_SLICE_BLOB,"Cannot slice blob for upload. Please retry the upload.")}function Gx(){return new Me(Oe.NO_DOWNLOAD_URL,"The given file does not have any download URLs.")}function Kx(n){return new Me(Oe.UNSUPPORTED_ENVIRONMENT,`${n} is missing. Make sure to install the required polyfills. See https://firebase.google.com/docs/web/environments-js-sdk#polyfills for more information.`)}function nl(n){return new Me(Oe.INVALID_ARGUMENT,n)}function i_(){return new Me(Oe.APP_DELETED,"The Firebase app was deleted.")}function Wx(n){return new Me(Oe.INVALID_ROOT_OPERATION,"The operation '"+n+"' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').")}function ii(n,e){return new Me(Oe.INVALID_FORMAT,"String does not match format '"+n+"': "+e)}function Bs(n){throw new Me(Oe.INTERNAL_ERROR,"Internal error: "+n)}/**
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
 */class ht{constructor(e,t){this.bucket=e,this.path_=t}get path(){return this.path_}get isRoot(){return this.path.length===0}fullServerUrl(){const e=encodeURIComponent;return"/b/"+e(this.bucket)+"/o/"+e(this.path)}bucketOnlyServerUrl(){return"/b/"+encodeURIComponent(this.bucket)+"/o"}static makeFromBucketSpec(e,t){let r;try{r=ht.makeFromUrl(e,t)}catch{return new ht(e,"")}if(r.path==="")return r;throw $x(e)}static makeFromUrl(e,t){let r=null;const s="([A-Za-z0-9.\\-_]+)";function i(D){D.path.charAt(D.path.length-1)==="/"&&(D.path_=D.path_.slice(0,-1))}const o="(/(.*))?$",c=new RegExp("^gs://"+s+o,"i"),l={bucket:1,path:3};function u(D){D.path_=decodeURIComponent(D.path)}const d="v[A-Za-z0-9_]+",p=t.replace(/[.]/g,"\\."),g="(/([^?#]*).*)?$",v=new RegExp(`^https?://${p}/${d}/b/${s}/o${g}`,"i"),I={bucket:1,path:3},A=t===r_?"(?:storage.googleapis.com|storage.cloud.google.com)":t,T="([^?#]*)",N=new RegExp(`^https?://${A}/${s}/${T}`,"i"),L=[{regex:c,indices:l,postModify:i},{regex:v,indices:I,postModify:u},{regex:N,indices:{bucket:1,path:2},postModify:u}];for(let D=0;D<L.length;D++){const O=L[D],z=O.regex.exec(e);if(z){const b=z[O.indices.bucket];let w=z[O.indices.path];w||(w=""),r=new ht(b,w),O.postModify(r);break}}if(r==null)throw Bx(e);return r}}class Hx{constructor(e){this.promise_=Promise.reject(e)}getPromise(){return this.promise_}cancel(e=!1){}}/**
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
 */function Qx(n,e,t){let r=1,s=null,i=null,o=!1,c=0;function l(){return c===2}let u=!1;function d(...T){u||(u=!0,e.apply(null,T))}function p(T){s=setTimeout(()=>{s=null,n(v,l())},T)}function g(){i&&clearTimeout(i)}function v(T,...N){if(u){g();return}if(T){g(),d.call(null,T,...N);return}if(l()||o){g(),d.call(null,T,...N);return}r<64&&(r*=2);let L;c===1?(c=2,L=0):L=(r+Math.random())*1e3,p(L)}let I=!1;function A(T){I||(I=!0,g(),!u&&(s!==null?(T||(c=2),clearTimeout(s),p(0)):T||(c=1)))}return p(0),i=setTimeout(()=>{o=!0,A(!0)},t),A}function Jx(n){n(!1)}/**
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
 */function Yx(n){return n!==void 0}function Xx(n){return typeof n=="object"&&!Array.isArray(n)}function xu(n){return typeof n=="string"||n instanceof String}function bf(n){return Au()&&n instanceof Blob}function Au(){return typeof Blob<"u"}function rl(n,e,t,r){if(r<e)throw nl(`Invalid value for '${n}'. Expected ${e} or greater.`);if(r>t)throw nl(`Invalid value for '${n}'. Expected ${t} or less.`)}/**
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
 */function zi(n,e,t){let r=e;return t==null&&(r=`https://${e}`),`${t}://${r}/v0${n}`}function o_(n){const e=encodeURIComponent;let t="?";for(const r in n)if(n.hasOwnProperty(r)){const s=e(r)+"="+e(n[r]);t=t+s+"&"}return t=t.slice(0,-1),t}var cr;(function(n){n[n.NO_ERROR=0]="NO_ERROR",n[n.NETWORK_ERROR=1]="NETWORK_ERROR",n[n.ABORT=2]="ABORT"})(cr||(cr={}));/**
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
 */function Zx(n,e){const t=n>=500&&n<600,s=[408,429].indexOf(n)!==-1,i=e.indexOf(n)!==-1;return t||s||i}/**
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
 */class eA{constructor(e,t,r,s,i,o,c,l,u,d,p,g=!0){this.url_=e,this.method_=t,this.headers_=r,this.body_=s,this.successCodes_=i,this.additionalRetryCodes_=o,this.callback_=c,this.errorCallback_=l,this.timeout_=u,this.progressCallback_=d,this.connectionFactory_=p,this.retry=g,this.pendingConnection_=null,this.backoffId_=null,this.canceled_=!1,this.appDelete_=!1,this.promise_=new Promise((v,I)=>{this.resolve_=v,this.reject_=I,this.start_()})}start_(){const e=(r,s)=>{if(s){r(!1,new go(!1,null,!0));return}const i=this.connectionFactory_();this.pendingConnection_=i;const o=c=>{const l=c.loaded,u=c.lengthComputable?c.total:-1;this.progressCallback_!==null&&this.progressCallback_(l,u)};this.progressCallback_!==null&&i.addUploadProgressListener(o),i.send(this.url_,this.method_,this.body_,this.headers_).then(()=>{this.progressCallback_!==null&&i.removeUploadProgressListener(o),this.pendingConnection_=null;const c=i.getErrorCode()===cr.NO_ERROR,l=i.getStatus();if(!c||Zx(l,this.additionalRetryCodes_)&&this.retry){const d=i.getErrorCode()===cr.ABORT;r(!1,new go(!1,null,d));return}const u=this.successCodes_.indexOf(l)!==-1;r(!0,new go(u,i))})},t=(r,s)=>{const i=this.resolve_,o=this.reject_,c=s.connection;if(s.wasSuccessCode)try{const l=this.callback_(c,c.getResponse());Yx(l)?i(l):i()}catch(l){o(l)}else if(c!==null){const l=bu();l.serverResponse=c.getErrorText(),this.errorCallback_?o(this.errorCallback_(c,l)):o(l)}else if(s.canceled){const l=this.appDelete_?i_():Ux();o(l)}else{const l=Fx();o(l)}};this.canceled_?t(!1,new go(!1,null,!0)):this.backoffId_=Qx(e,t,this.timeout_)}getPromise(){return this.promise_}cancel(e){this.canceled_=!0,this.appDelete_=e||!1,this.backoffId_!==null&&Jx(this.backoffId_),this.pendingConnection_!==null&&this.pendingConnection_.abort()}}class go{constructor(e,t,r){this.wasSuccessCode=e,this.connection=t,this.canceled=!!r}}function tA(n,e){e!==null&&e.length>0&&(n.Authorization="Firebase "+e)}function nA(n,e){n["X-Firebase-Storage-Version"]="webjs/"+(e??"AppManager")}function rA(n,e){e&&(n["X-Firebase-GMPID"]=e)}function sA(n,e){e!==null&&(n["X-Firebase-AppCheck"]=e)}function iA(n,e,t,r,s,i,o=!0){const c=o_(n.urlParams),l=n.url+c,u=Object.assign({},n.headers);return rA(u,e),tA(u,t),nA(u,i),sA(u,r),new eA(l,n.method,u,n.body,n.successCodes,n.additionalRetryCodes,n.handler,n.errorHandler,n.timeout,n.progressCallback,s,o)}/**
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
 */function oA(){return typeof BlobBuilder<"u"?BlobBuilder:typeof WebKitBlobBuilder<"u"?WebKitBlobBuilder:void 0}function aA(...n){const e=oA();if(e!==void 0){const t=new e;for(let r=0;r<n.length;r++)t.append(n[r]);return t.getBlob()}else{if(Au())return new Blob(n);throw new Me(Oe.UNSUPPORTED_ENVIRONMENT,"This browser doesn't seem to support creating Blobs")}}function cA(n,e,t){return n.webkitSlice?n.webkitSlice(e,t):n.mozSlice?n.mozSlice(e,t):n.slice?n.slice(e,t):null}/**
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
 */function lA(n){if(typeof atob>"u")throw Kx("base-64");return atob(n)}/**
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
 */const jt={RAW:"raw",BASE64:"base64",BASE64URL:"base64url",DATA_URL:"data_url"};class fc{constructor(e,t){this.data=e,this.contentType=t||null}}function uA(n,e){switch(n){case jt.RAW:return new fc(a_(e));case jt.BASE64:case jt.BASE64URL:return new fc(c_(n,e));case jt.DATA_URL:return new fc(dA(e),fA(e))}throw bu()}function a_(n){const e=[];for(let t=0;t<n.length;t++){let r=n.charCodeAt(t);if(r<=127)e.push(r);else if(r<=2047)e.push(192|r>>6,128|r&63);else if((r&64512)===55296)if(!(t<n.length-1&&(n.charCodeAt(t+1)&64512)===56320))e.push(239,191,189);else{const i=r,o=n.charCodeAt(++t);r=65536|(i&1023)<<10|o&1023,e.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63)}else(r&64512)===56320?e.push(239,191,189):e.push(224|r>>12,128|r>>6&63,128|r&63)}return new Uint8Array(e)}function hA(n){let e;try{e=decodeURIComponent(n)}catch{throw ii(jt.DATA_URL,"Malformed data URL.")}return a_(e)}function c_(n,e){switch(n){case jt.BASE64:{const s=e.indexOf("-")!==-1,i=e.indexOf("_")!==-1;if(s||i)throw ii(n,"Invalid character '"+(s?"-":"_")+"' found: is it base64url encoded?");break}case jt.BASE64URL:{const s=e.indexOf("+")!==-1,i=e.indexOf("/")!==-1;if(s||i)throw ii(n,"Invalid character '"+(s?"+":"/")+"' found: is it base64 encoded?");e=e.replace(/-/g,"+").replace(/_/g,"/");break}}let t;try{t=lA(e)}catch(s){throw s.message.includes("polyfill")?s:ii(n,"Invalid character found")}const r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r}class l_{constructor(e){this.base64=!1,this.contentType=null;const t=e.match(/^data:([^,]+)?,/);if(t===null)throw ii(jt.DATA_URL,"Must be formatted 'data:[<mediatype>][;base64],<data>");const r=t[1]||null;r!=null&&(this.base64=mA(r,";base64"),this.contentType=this.base64?r.substring(0,r.length-7):r),this.rest=e.substring(e.indexOf(",")+1)}}function dA(n){const e=new l_(n);return e.base64?c_(jt.BASE64,e.rest):hA(e.rest)}function fA(n){return new l_(n).contentType}function mA(n,e){return n.length>=e.length?n.substring(n.length-e.length)===e:!1}/**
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
 */class Sn{constructor(e,t){let r=0,s="";bf(e)?(this.data_=e,r=e.size,s=e.type):e instanceof ArrayBuffer?(t?this.data_=new Uint8Array(e):(this.data_=new Uint8Array(e.byteLength),this.data_.set(new Uint8Array(e))),r=this.data_.length):e instanceof Uint8Array&&(t?this.data_=e:(this.data_=new Uint8Array(e.length),this.data_.set(e)),r=e.length),this.size_=r,this.type_=s}size(){return this.size_}type(){return this.type_}slice(e,t){if(bf(this.data_)){const r=this.data_,s=cA(r,e,t);return s===null?null:new Sn(s)}else{const r=new Uint8Array(this.data_.buffer,e,t-e);return new Sn(r,!0)}}static getBlob(...e){if(Au()){const t=e.map(r=>r instanceof Sn?r.data_:r);return new Sn(aA.apply(null,t))}else{const t=e.map(o=>xu(o)?uA(jt.RAW,o).data:o.data_);let r=0;t.forEach(o=>{r+=o.byteLength});const s=new Uint8Array(r);let i=0;return t.forEach(o=>{for(let c=0;c<o.length;c++)s[i++]=o[c]}),new Sn(s,!0)}}uploadData(){return this.data_}}/**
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
 */function Ru(n){let e;try{e=JSON.parse(n)}catch{return null}return Xx(e)?e:null}/**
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
 */function pA(n){if(n.length===0)return null;const e=n.lastIndexOf("/");return e===-1?"":n.slice(0,e)}function gA(n,e){const t=e.split("/").filter(r=>r.length>0).join("/");return n.length===0?t:n+"/"+t}function u_(n){const e=n.lastIndexOf("/",n.length-2);return e===-1?n:n.slice(e+1)}/**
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
 */function _A(n,e){return e}class ut{constructor(e,t,r,s){this.server=e,this.local=t||e,this.writable=!!r,this.xform=s||_A}}let _o=null;function yA(n){return!xu(n)||n.length<2?n:u_(n)}function h_(){if(_o)return _o;const n=[];n.push(new ut("bucket")),n.push(new ut("generation")),n.push(new ut("metageneration")),n.push(new ut("name","fullPath",!0));function e(i,o){return yA(o)}const t=new ut("name");t.xform=e,n.push(t);function r(i,o){return o!==void 0?Number(o):o}const s=new ut("size");return s.xform=r,n.push(s),n.push(new ut("timeCreated")),n.push(new ut("updated")),n.push(new ut("md5Hash",null,!0)),n.push(new ut("cacheControl",null,!0)),n.push(new ut("contentDisposition",null,!0)),n.push(new ut("contentEncoding",null,!0)),n.push(new ut("contentLanguage",null,!0)),n.push(new ut("contentType",null,!0)),n.push(new ut("metadata","customMetadata",!0)),_o=n,_o}function vA(n,e){function t(){const r=n.bucket,s=n.fullPath,i=new ht(r,s);return e._makeStorageReference(i)}Object.defineProperty(n,"ref",{get:t})}function wA(n,e,t){const r={};r.type="file";const s=t.length;for(let i=0;i<s;i++){const o=t[i];r[o.local]=o.xform(r,e[o.server])}return vA(r,n),r}function d_(n,e,t){const r=Ru(e);return r===null?null:wA(n,r,t)}function IA(n,e,t,r){const s=Ru(e);if(s===null||!xu(s.downloadTokens))return null;const i=s.downloadTokens;if(i.length===0)return null;const o=encodeURIComponent;return i.split(",").map(u=>{const d=n.bucket,p=n.fullPath,g="/b/"+o(d)+"/o/"+o(p),v=zi(g,t,r),I=o_({alt:"media",token:u});return v+I})[0]}function EA(n,e){const t={},r=e.length;for(let s=0;s<r;s++){const i=e[s];i.writable&&(t[i.server]=n[i.local])}return JSON.stringify(t)}/**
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
 */const xf="prefixes",Af="items";function TA(n,e,t){const r={prefixes:[],items:[],nextPageToken:t.nextPageToken};if(t[xf])for(const s of t[xf]){const i=s.replace(/\/$/,""),o=n._makeStorageReference(new ht(e,i));r.prefixes.push(o)}if(t[Af])for(const s of t[Af]){const i=n._makeStorageReference(new ht(e,s.name));r.items.push(i)}return r}function bA(n,e,t){const r=Ru(t);return r===null?null:TA(n,e,r)}class Da{constructor(e,t,r,s){this.url=e,this.method=t,this.handler=r,this.timeout=s,this.urlParams={},this.headers={},this.body=null,this.errorHandler=null,this.progressCallback=null,this.successCodes=[200],this.additionalRetryCodes=[]}}/**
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
 */function Su(n){if(!n)throw bu()}function xA(n,e){function t(r,s){const i=d_(n,s,e);return Su(i!==null),i}return t}function AA(n,e){function t(r,s){const i=bA(n,e,s);return Su(i!==null),i}return t}function RA(n,e){function t(r,s){const i=d_(n,s,e);return Su(i!==null),IA(i,s,n.host,n._protocol)}return t}function Pu(n){function e(t,r){let s;return t.getStatus()===401?t.getErrorText().includes("Firebase App Check token is invalid")?s=Lx():s=Mx():t.getStatus()===402?s=Ox(n.bucket):t.getStatus()===403?s=jx(n.path):s=r,s.status=t.getStatus(),s.serverResponse=r.serverResponse,s}return e}function f_(n){const e=Pu(n);function t(r,s){let i=e(r,s);return r.getStatus()===404&&(i=Vx(n.path)),i.serverResponse=s.serverResponse,i}return t}function SA(n,e,t,r,s){const i={};e.isRoot?i.prefix="":i.prefix=e.path+"/",t.length>0&&(i.delimiter=t),r&&(i.pageToken=r),s&&(i.maxResults=s);const o=e.bucketOnlyServerUrl(),c=zi(o,n.host,n._protocol),l="GET",u=n.maxOperationRetryTime,d=new Da(c,l,AA(n,e.bucket),u);return d.urlParams=i,d.errorHandler=Pu(e),d}function PA(n,e,t){const r=e.fullServerUrl(),s=zi(r,n.host,n._protocol),i="GET",o=n.maxOperationRetryTime,c=new Da(s,i,RA(n,t),o);return c.errorHandler=f_(e),c}function CA(n,e){const t=e.fullServerUrl(),r=zi(t,n.host,n._protocol),s="DELETE",i=n.maxOperationRetryTime;function o(l,u){}const c=new Da(r,s,o,i);return c.successCodes=[200,204],c.errorHandler=f_(e),c}function NA(n,e){return n&&n.contentType||e&&e.type()||"application/octet-stream"}function kA(n,e,t){const r=Object.assign({},t);return r.fullPath=n.path,r.size=e.size(),r.contentType||(r.contentType=NA(null,e)),r}function DA(n,e,t,r,s){const i=e.bucketOnlyServerUrl(),o={"X-Goog-Upload-Protocol":"multipart"};function c(){let L="";for(let D=0;D<2;D++)L=L+Math.random().toString().slice(2);return L}const l=c();o["Content-Type"]="multipart/related; boundary="+l;const u=kA(e,r,s),d=EA(u,t),p="--"+l+`\r
Content-Type: application/json; charset=utf-8\r
\r
`+d+`\r
--`+l+`\r
Content-Type: `+u.contentType+`\r
\r
`,g=`\r
--`+l+"--",v=Sn.getBlob(p,r,g);if(v===null)throw zx();const I={name:u.fullPath},A=zi(i,n.host,n._protocol),T="POST",N=n.maxUploadRetryTime,M=new Da(A,T,xA(n,t),N);return M.urlParams=I,M.headers=o,M.body=v.uploadData(),M.errorHandler=Pu(e),M}class VA{constructor(){this.sent_=!1,this.xhr_=new XMLHttpRequest,this.initXhr(),this.errorCode_=cr.NO_ERROR,this.sendPromise_=new Promise(e=>{this.xhr_.addEventListener("abort",()=>{this.errorCode_=cr.ABORT,e()}),this.xhr_.addEventListener("error",()=>{this.errorCode_=cr.NETWORK_ERROR,e()}),this.xhr_.addEventListener("load",()=>{e()})})}send(e,t,r,s){if(this.sent_)throw Bs("cannot .send() more than once");if(this.sent_=!0,this.xhr_.open(t,e,!0),s!==void 0)for(const i in s)s.hasOwnProperty(i)&&this.xhr_.setRequestHeader(i,s[i].toString());return r!==void 0?this.xhr_.send(r):this.xhr_.send(),this.sendPromise_}getErrorCode(){if(!this.sent_)throw Bs("cannot .getErrorCode() before sending");return this.errorCode_}getStatus(){if(!this.sent_)throw Bs("cannot .getStatus() before sending");try{return this.xhr_.status}catch{return-1}}getResponse(){if(!this.sent_)throw Bs("cannot .getResponse() before sending");return this.xhr_.response}getErrorText(){if(!this.sent_)throw Bs("cannot .getErrorText() before sending");return this.xhr_.statusText}abort(){this.xhr_.abort()}getResponseHeader(e){return this.xhr_.getResponseHeader(e)}addUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.addEventListener("progress",e)}removeUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.removeEventListener("progress",e)}}class OA extends VA{initXhr(){this.xhr_.responseType="text"}}function Va(){return new OA}/**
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
 */class vr{constructor(e,t){this._service=e,t instanceof ht?this._location=t:this._location=ht.makeFromUrl(t,e.host)}toString(){return"gs://"+this._location.bucket+"/"+this._location.path}_newRef(e,t){return new vr(e,t)}get root(){const e=new ht(this._location.bucket,"");return this._newRef(this._service,e)}get bucket(){return this._location.bucket}get fullPath(){return this._location.path}get name(){return u_(this._location.path)}get storage(){return this._service}get parent(){const e=pA(this._location.path);if(e===null)return null;const t=new ht(this._location.bucket,e);return new vr(this._service,t)}_throwIfRoot(e){if(this._location.path==="")throw Wx(e)}}function MA(n,e,t){n._throwIfRoot("uploadBytes");const r=DA(n.storage,n._location,h_(),new Sn(e,!0),t);return n.storage.makeRequestWithTokens(r,Va).then(s=>({metadata:s,ref:n}))}function LA(n){const e={prefixes:[],items:[]};return m_(n,e).then(()=>e)}async function m_(n,e,t){const s=await jA(n,{pageToken:t});e.prefixes.push(...s.prefixes),e.items.push(...s.items),s.nextPageToken!=null&&await m_(n,e,s.nextPageToken)}function jA(n,e){e!=null&&typeof e.maxResults=="number"&&rl("options.maxResults",1,1e3,e.maxResults);const t=e||{},r=SA(n.storage,n._location,"/",t.pageToken,t.maxResults);return n.storage.makeRequestWithTokens(r,Va)}function FA(n){n._throwIfRoot("getDownloadURL");const e=PA(n.storage,n._location,h_());return n.storage.makeRequestWithTokens(e,Va).then(t=>{if(t===null)throw Gx();return t})}function UA(n){n._throwIfRoot("deleteObject");const e=CA(n.storage,n._location);return n.storage.makeRequestWithTokens(e,Va)}function BA(n,e){const t=gA(n._location.path,e),r=new ht(n._location.bucket,t);return new vr(n.storage,r)}/**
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
 */function $A(n){return/^[A-Za-z]+:\/\//.test(n)}function qA(n,e){return new vr(n,e)}function p_(n,e){if(n instanceof Cu){const t=n;if(t._bucket==null)throw qx();const r=new vr(t,t._bucket);return e!=null?p_(r,e):r}else return e!==void 0?BA(n,e):n}function zA(n,e){if(e&&$A(e)){if(n instanceof Cu)return qA(n,e);throw nl("To use ref(service, url), the first argument must be a Storage instance.")}else return p_(n,e)}function Rf(n,e){const t=e==null?void 0:e[s_];return t==null?null:ht.makeFromBucketSpec(t,n)}function GA(n,e,t,r={}){n.host=`${e}:${t}`,n._protocol="http";const{mockUserToken:s}=r;s&&(n._overrideAuthToken=typeof s=="string"?s:Av(s,n.app.options.projectId))}class Cu{constructor(e,t,r,s,i){this.app=e,this._authProvider=t,this._appCheckProvider=r,this._url=s,this._firebaseVersion=i,this._bucket=null,this._host=r_,this._protocol="https",this._appId=null,this._deleted=!1,this._maxOperationRetryTime=kx,this._maxUploadRetryTime=Dx,this._requests=new Set,s!=null?this._bucket=ht.makeFromBucketSpec(s,this._host):this._bucket=Rf(this._host,this.app.options)}get host(){return this._host}set host(e){this._host=e,this._url!=null?this._bucket=ht.makeFromBucketSpec(this._url,e):this._bucket=Rf(e,this.app.options)}get maxUploadRetryTime(){return this._maxUploadRetryTime}set maxUploadRetryTime(e){rl("time",0,Number.POSITIVE_INFINITY,e),this._maxUploadRetryTime=e}get maxOperationRetryTime(){return this._maxOperationRetryTime}set maxOperationRetryTime(e){rl("time",0,Number.POSITIVE_INFINITY,e),this._maxOperationRetryTime=e}async _getAuthToken(){if(this._overrideAuthToken)return this._overrideAuthToken;const e=this._authProvider.getImmediate({optional:!0});if(e){const t=await e.getToken();if(t!==null)return t.accessToken}return null}async _getAppCheckToken(){const e=this._appCheckProvider.getImmediate({optional:!0});return e?(await e.getToken()).token:null}_delete(){return this._deleted||(this._deleted=!0,this._requests.forEach(e=>e.cancel()),this._requests.clear()),Promise.resolve()}_makeStorageReference(e){return new vr(this,e)}_makeRequest(e,t,r,s,i=!0){if(this._deleted)return new Hx(i_());{const o=iA(e,this._appId,r,s,t,this._firebaseVersion,i);return this._requests.add(o),o.getPromise().then(()=>this._requests.delete(o),()=>this._requests.delete(o)),o}}async makeRequestWithTokens(e,t){const[r,s]=await Promise.all([this._getAuthToken(),this._getAppCheckToken()]);return this._makeRequest(e,t,r,s).getPromise()}}const Sf="@firebase/storage",Pf="0.13.2";/**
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
 */const g_="storage";function Cf(n,e,t){return n=Ee(n),MA(n,e,t)}function KA(n){return n=Ee(n),LA(n)}function Nf(n){return n=Ee(n),FA(n)}function WA(n){return n=Ee(n),UA(n)}function sl(n,e){return n=Ee(n),zA(n,e)}function HA(n=pm(),e){n=Ee(n);const r=ha(n,g_).getImmediate({identifier:e}),s=bv("storage");return s&&QA(r,...s),r}function QA(n,e,t,r={}){GA(n,e,t,r)}function JA(n,{instanceIdentifier:e}){const t=n.getProvider("app").getImmediate(),r=n.getProvider("auth-internal"),s=n.getProvider("app-check-internal");return new Cu(t,r,s,e,wr)}function YA(){lr(new Ln(g_,JA,"PUBLIC").setMultipleInstances(!0)),Ft(Sf,Pf,""),Ft(Sf,Pf,"esm2017")}YA();const XA={VITE_FB_API_KEY:"AIzaSyBS3JxGvdFXQoVTFIbS49D6jU5BVsWCbkM",VITE_FB_APP_ID:"1:601100444779:web:21bd1032f50bb3b4513d2e",VITE_FB_AUTH_DOMAIN:"stock-taking-radha-group.firebaseapp.com",VITE_FB_MESSAGING_SENDER_ID:"601100444779",VITE_FB_PROJECT_ID:"stock-taking-radha-group",VITE_FB_STORAGE_BUCKET:"stock-taking-radha-group.firebasestorage.app"},Vr=XA,__={apiKey:Vr.VITE_FB_API_KEY,authDomain:Vr.VITE_FB_AUTH_DOMAIN,projectId:Vr.VITE_FB_PROJECT_ID,storageBucket:Vr.VITE_FB_STORAGE_BUCKET,messagingSenderId:Vr.VITE_FB_MESSAGING_SENDER_ID,appId:Vr.VITE_FB_APP_ID},Nu=ml(__),Zn=Xm(Nu),$=lx(Nu,{localCache:bx({tabManager:Sx()})}),il=HA(Nu);let ol={uid:"",name:""};const mc=n=>{ol=n};function ke(n,e=""){return Bi(Ae($,"auditLog"),{action:n,details:String(e),uid:ol.uid,name:ol.name,at:pt()}).catch(()=>{})}const y_=x.createContext(null),Wn=()=>x.useContext(y_),v_=(n,e)=>`${n}-${e}@staff.local`,kf=12*3600*1e3,$s="staffLoginAt";function ZA({children:n}){const[e,t]=x.useState({loading:!0,user:null,role:null,name:"",denied:!1});x.useEffect(()=>WI(Zn,async s=>{if(!s){mc({uid:"",name:""}),t({loading:!1,user:null,role:null,name:"",denied:!1});return}try{const i=await ot(Z($,"admins",s.uid));if(i.exists()){const c=i.data().name||"Admin";mc({uid:s.uid,name:c}),t({loading:!1,user:s,role:"admin",name:c,denied:!1});return}const o=await ot(Z($,"staff",s.uid));if(o.exists()&&o.data().active){const c=Number(localStorage.getItem($s)||0);if(c&&Date.now()-c>kf){await Gs(Zn);return}c||localStorage.setItem($s,String(Date.now()));const l=o.data().name;mc({uid:s.uid,name:l}),t({loading:!1,user:s,role:"staff",name:l,denied:!1});return}}catch{}await Gs(Zn),t({loading:!1,user:null,role:null,name:"",denied:!0})}),[]),x.useEffect(()=>{if(e.role!=="staff")return;const s=setInterval(()=>{const i=Number(localStorage.getItem($s)||0);i&&Date.now()-i>kf&&Gs(Zn)},6e4);return()=>clearInterval(s)},[e.role]);const r={...e,loginAdmin:(s,i)=>rd(Zn,s,i),loginStaff:async(s,i,o)=>{localStorage.setItem($s,String(Date.now())),await rd(Zn,v_(s,i),o)},logout:()=>(localStorage.removeItem($s),Gs(Zn))};return m.jsx(y_.Provider,{value:r,children:n})}const w_=()=>new Promise((n,e)=>{const t=indexedDB.open("stock",1);t.onupgradeneeded=()=>t.result.createObjectStore("kv"),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)});async function I_(n){try{const e=await w_();return await new Promise((t,r)=>{const s=e.transaction("kv").objectStore("kv").get(n);s.onsuccess=()=>t(s.result),s.onerror=()=>r(s.error)})}catch{return}}async function E_(n,e){try{const t=await w_();await new Promise((r,s)=>{const i=t.transaction("kv","readwrite");i.objectStore("kv").put(e,n),i.oncomplete=r,i.onerror=()=>s(i.error)})}catch{}}const T_=40,eR=n=>String(n??"").toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{M}\p{N}]+/gu,""),b_=(n,e,t)=>[n,e,t].map(r=>eR(r)||"-").join("__"),x_=n=>String(n??"").trim().replace(/\s+/g,"");function qt(n){let e=5381;for(let t=0;t<n.length;t++)e=(e<<5)+e+n.charCodeAt(t)>>>0;return e%T_}function tR(n,e){const t=new Map;e.forEach(r=>t.set(r,{}));for(const[r,s]of n){const i=qt(r);e.has(i)&&(t.get(i)[r]=s)}return t}const A_=x.createContext(null),ys=()=>x.useContext(A_);async function pc(){try{return(await ot(Z($,"meta","catalogVersion"))).data()||{}}catch{return null}}async function gc(n,e,t){const r=await I_(e)||{chunks:{}};if(t){const i=[];for(let o=0;o<T_;o++){const c=t[o]||0,l=r.chunks[o];c&&(!l||l.v!==c)&&i.push([o,c]),!c&&l&&delete r.chunks[o]}for(let o=0;o<i.length;o+=8)await Promise.all(i.slice(o,o+8).map(async([c,l])=>{const u=await ot(Z($,n,String(c)));r.chunks[c]={v:l,m:u.exists()?u.data().m||{}:{}}}));i.length&&await E_(e,r)}const s=new Map;for(const i of Object.values(r.chunks))for(const[o,c]of Object.entries(i.m))s.set(o,c);return s}function nR({children:n}){const{user:e,role:t}=Wn(),[r,s]=x.useState({status:"idle",map:new Map,error:null}),[i,o]=x.useState(new Map),c=x.useRef(null),l=x.useRef(null),u=x.useCallback(async()=>{s(v=>({...v,status:"loading"})),c.current=null,l.current=null;try{const v=await pc(),I=await gc("catalog","catalog",v==null?void 0:v.cv);s({status:"ready",map:I,error:null})}catch(v){s(I=>({...I,status:"error",error:v}))}},[]);x.useEffect(()=>{e?u():s({status:"idle",map:new Map,error:null})},[e,u]),x.useEffect(()=>{if(e)return Gt(Ae($,"newItems"),v=>{const I=new Map;v.forEach(A=>{const T=A.data();I.set(A.id,[T.name,T.brand,T.size||"",T.style||"",T.gid])}),o(I)},()=>{})},[e]);const d=x.useCallback(async()=>{if(t!=="admin")return new Map;if(c.current)return c.current;const v=await pc();return c.current=await gc("catalogPrices","prices",v==null?void 0:v.pv),c.current},[t]),p=x.useCallback(async v=>{if(l.current&&!v)return l.current;const I=await pc();return l.current=await gc("catalogRates","rates",I==null?void 0:I.rv),l.current},[]),g=x.useMemo(()=>{const{map:v}=r,I=D=>v.get(D)||i.get(D)||null,A=()=>[...v.entries(),...i.entries()],T=D=>{const O=D.toLowerCase().split(/\s+/).filter(Boolean),z=[];for(const[b,w]of A()){const E=`${w[0]} ${w[1]} ${w[2]} ${w[3]} ${b}`.toLowerCase();if(O.every(R=>E.includes(R))&&(z.push([b,w]),z.length>=30))break}return z},N=new Map;for(const[,D]of A()){let O=N.get(D[4]);O||(O={gid:D[4],name:D[0],brand:D[1],style:D[3],sizes:[]},N.set(D[4],O)),D[2]&&O.sizes.push(D[2])}const M=[...N.values()].sort((D,O)=>D.brand.localeCompare(O.brand)||String(D.name).localeCompare(String(O.name),void 0,{numeric:!0}));return{...r,news:i,lookup:I,search:T,designs:M,sizesOf:D=>{var O;return((O=N.get(D))==null?void 0:O.sizes)||[]},reload:u,loadPrices:d,loadRates:p,newItemGids:new Set([...i.values()].map(D=>D[4]))}},[r,i,u,d,p]);return m.jsx(A_.Provider,{value:g,children:n})}const qe="rounded-lg px-3 py-2 text-sm font-medium bg-slate-900 text-white active:opacity-80 disabled:opacity-40",ce="rounded-lg px-3 py-2 text-sm font-medium border border-slate-300 bg-white active:bg-slate-100 disabled:opacity-40",al="rounded-lg px-3 py-2 text-sm font-medium border border-red-300 text-red-700 bg-white active:bg-red-50 disabled:opacity-40",he="w-full rounded-lg border border-slate-300 px-3 py-2 text-base bg-white",je=({children:n,className:e=""})=>m.jsx("div",{className:`rounded-xl bg-white border border-slate-200 p-4 ${e}`,children:n}),fn=({e:n})=>n?m.jsx("p",{className:"text-sm text-red-600 mt-2",children:String(n.message||n)}):null,Kt=({children:n,tone:e="slate"})=>{const t={slate:"bg-slate-100 text-slate-700",green:"bg-green-100 text-green-800",amber:"bg-amber-100 text-amber-800",red:"bg-red-100 text-red-800"}[e];return m.jsx("span",{className:`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${t}`,children:n})},cl=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");function rR(){const{loginAdmin:n,loginStaff:e,denied:t}=Wn(),[r,s]=x.useState("staff"),[i,o]=x.useState([]),[c,l]=x.useState(""),[u,d]=x.useState(""),[p,g]=x.useState(""),[v,I]=x.useState(""),[A,T]=x.useState(t?new Error("This account has no access."):null),[N,M]=x.useState(!1);x.useEffect(()=>{ot(Z($,"meta","staffList")).then(O=>{var z;return o((((z=O.data())==null?void 0:z.list)||[]).filter(b=>b.active))}).catch(T)},[]);const L=async O=>{M(!0),T(null);try{await O()}catch(z){T(["auth/invalid-credential","auth/wrong-password","auth/user-not-found","auth/invalid-email"].includes(z.code)?new Error(r==="staff"?"Wrong PIN.":"Wrong email or password."):z.code==="auth/too-many-requests"?new Error("Too many attempts. Wait a few minutes and try again."):z)}M(!1)},D=O=>{O.preventDefault();const z=i.find(b=>b.id===c);if(!z)return T(new Error("Pick your name."));L(()=>e(z.id,z.ver,u))};return m.jsx("div",{className:"min-h-screen flex items-center justify-center p-4",children:m.jsxs(je,{className:"w-full max-w-sm",children:[m.jsx("h1",{className:"text-xl font-semibold mb-3",children:"Stock Taking"}),m.jsx("div",{className:"flex gap-1 mb-4",children:[["staff","Staff PIN"],["admin","Admin"]].map(([O,z])=>m.jsx("button",{onClick:()=>{s(O),T(null)},className:`flex-1 py-2 rounded-lg text-sm font-medium ${r===O?"bg-slate-900 text-white":"bg-slate-100"}`,children:z},O))}),r==="staff"?m.jsxs("form",{onSubmit:D,className:"space-y-3",children:[m.jsxs("select",{className:he,value:c,onChange:O=>l(O.target.value),children:[m.jsx("option",{value:"",children:"Select your name"}),i.map(O=>m.jsx("option",{value:O.id,children:O.name},O.id))]}),m.jsx("input",{className:he,type:"password",inputMode:"numeric",pattern:"\\d{6}",maxLength:6,placeholder:"6-digit PIN",value:u,onChange:O=>d(O.target.value.replace(/\D/g,""))}),m.jsx("button",{className:`${qe} w-full`,disabled:N||u.length!==6,children:"Log in"})]}):m.jsxs("form",{onSubmit:O=>{O.preventDefault(),L(()=>n(p.trim(),v))},className:"space-y-3",children:[m.jsx("input",{className:he,type:"email",placeholder:"Email",value:p,onChange:O=>g(O.target.value)}),m.jsx("input",{className:he,type:"password",placeholder:"Password",value:v,onChange:O=>I(O.target.value)}),m.jsx("button",{className:`${qe} w-full`,disabled:N||!p||!v,children:"Log in"})]}),m.jsx(fn,{e:A}),m.jsx("div",{className:"mt-4 text-center",children:m.jsx(qf,{})})]})})}const sR=[["locations","Locations"],["sessions","Sessions"],["designs","Designs"],["fields","Fields"],["staff","Staff"],["audit","Audit"],["backup","Backup"]];function iR(){return m.jsxs("div",{children:[m.jsx("div",{className:"flex gap-1 overflow-x-auto mb-3",children:sR.map(([n,e])=>m.jsx(sm,{to:n,className:({isActive:t})=>`px-3 py-1.5 rounded-full text-sm whitespace-nowrap ${t?"bg-slate-900 text-white":"bg-white border border-slate-300"}`,children:e},n))}),m.jsx(nm,{})]})}function R_(n,e){const[t,r]=x.useState({list:[],loaded:!1});return x.useEffect(()=>Gt(n(),s=>r({list:s.docs.map(i=>({id:i.id,...i.data()})).filter(e),loaded:!0}),()=>r(s=>({...s,loaded:!0}))),[]),t}const oR=()=>R_(()=>At(Ae($,"sessions"),cn("status","==","open")),()=>!0),aR=(n=!1)=>R_(()=>At(Ae($,"locations"),_s("sortOrder")),e=>n||e.active),cR=()=>new Date().toISOString().slice(0,13);function lR({sid:n,locId:e,barcode:t,qty:r,source:s,user:i,onErr:o}){const c=qi($),l=Z(Ae($,"sessions",n,"scans"));return c.set(l,{barcode:t,locationId:e,qty:r,source:s,uid:i.uid,name:i.name,at:pt()}),c.set(Z($,"sessions",n,"counts",`${e}__${t}`),{barcode:t,locationId:e,qty:si(r),u:pt()},{merge:!0}),c.set(Z($,"sessions",n,"stats",i.uid),{name:i.name,scans:si(r),last:pt(),h:{[cR()]:si(r)}},{merge:!0}),c.commit().catch(u=>o==null?void 0:o(u)),l.id}function Df({sid:n,scan:e,user:t,onErr:r}){const s=qi($);s.delete(Z($,"sessions",n,"scans",e.id)),s.set(Z($,"sessions",n,"counts",`${e.locationId}__${e.barcode}`),{qty:si(-e.qty),u:pt()},{merge:!0}),s.set(Z($,"sessions",n,"stats",t.uid),{scans:si(-e.qty)},{merge:!0}),s.commit().catch(i=>r==null?void 0:r(i))}async function uR(n,e){const[t,r]=await Promise.all([rn(At(Ae($,"sessions",n,"scans"),cn("locationId","==",e))),rn(At(Ae($,"sessions",n,"counts"),cn("locationId","==",e)))]),s=[...t.docs.map(i=>o=>o.delete(i.ref)),...r.docs.map(i=>o=>o.set(i.ref,{qty:0,u:pt()},{merge:!0}))];for(let i=0;i<s.length;i+=450){const o=qi($);s.slice(i,i+450).forEach(c=>c(o)),await o.commit()}return t.size}let Or;const hR={ok:880,warn:520,bad:200},dR={ok:.08,warn:.18,bad:.35};function _c(n){var e;try{Or=Or||new(window.AudioContext||window.webkitAudioContext);const t=Or.createOscillator(),r=Or.createGain();t.frequency.value=hR[n],r.gain.value=.08,t.connect(r),r.connect(Or.destination),t.start(),t.stop(Or.currentTime+dR[n])}catch{}try{(e=navigator.vibrate)==null||e.call(navigator,n==="ok"?30:[80,60,80])}catch{}}async function fR(n){try{const e=await createImageBitmap(n,{imageOrientation:"from-image"});return{src:e,w:e.width,h:e.height,cleanup:()=>{var t;return(t=e.close)==null?void 0:t.call(e)}}}catch{const e=URL.createObjectURL(n),t=await new Promise((r,s)=>{const i=new Image;i.onload=()=>r(i),i.onerror=s,i.src=e});return{src:t,w:t.naturalWidth,h:t.naturalHeight,cleanup:()=>URL.revokeObjectURL(e)}}}function ku(n,e){const t=Math.min(1,e/Math.max(n.w,n.h)),r=document.createElement("canvas");return r.width=Math.max(1,Math.round(n.w*t)),r.height=Math.max(1,Math.round(n.h*t)),r.getContext("2d",{willReadFrequently:!0}).drawImage(n.src,0,0,r.width,r.height),r}const mR=(n,e)=>new Promise((t,r)=>n.toBlob(s=>s?t(s):r(new Error("Could not process the photo")),"image/jpeg",e)),Vf=(n,e,t)=>mR(ku(n,e),t);function pR(n,e,t){return ku(n,e).toDataURL("image/jpeg",t)}function gR(n,e){const t=ku(n,e);return{data:t.getContext("2d").getImageData(0,0,t.width,t.height).data,w:t.width,h:t.height}}const Do={Red:"#d32f2f",Maroon:"#7b1e2b",Orange:"#f57c00",Peach:"#ffc9a3",Coral:"#ff7f6e",Yellow:"#fdd835",Mustard:"#c9a227",Gold:"#d4af37",Green:"#2e9d4a",Olive:"#7a7d2a",Teal:"#00796b",Turquoise:"#26c6da",Blue:"#1e66d0",Navy:"#1a2a5e",Purple:"#7b3fa8",Pink:"#f06292",Magenta:"#c2188b",Brown:"#7a4a2a",Beige:"#d9c3a0",Cream:"#fff3d1",White:"#ffffff",Grey:"#8a8f98",Silver:"#c4c8cf",Black:"#16181d",Multicolour:"conic"},S_=new Set(["Red","Orange","Yellow","Green","Turquoise","Blue","Purple","Pink","Magenta"]),P_=[...Object.keys(Do),...[...S_].filter(n=>n!=="Red"&&n!=="Magenta").map(n=>`Pastel ${n.toLowerCase()}`)];function _R(n,e){const t=parseInt(n.slice(1),16);return`#${[t>>16&255,t>>8&255,t&255].map(s=>Math.round(s+(255-s)*e)).map(s=>s.toString(16).padStart(2,"0")).join("")}`}function yR(n){if(!n)return"";const e=/^pastel /i.test(n),t=n.replace(/^pastel /i,""),r=Object.keys(Do).find(s=>s.toLowerCase()===t.toLowerCase());return r?r==="Multicolour"?"conic-gradient(#d32f2f, #fdd835, #2e9d4a, #1e66d0, #7b3fa8, #d32f2f)":e?_R(Do[r],.6):Do[r]:"#cbd5e1"}function vR(n,e,t){n/=255,e/=255,t/=255;const r=Math.max(n,e,t),s=Math.min(n,e,t),i=r-s;let o=0;return i&&(r===n?o=(e-t)/i%6:r===e?o=(t-n)/i+2:o=(n-e)/i+4,o*=60,o<0&&(o+=360)),[o,r?i/r:0,r]}function wR(n,e,t){const[r,s,i]=vR(n,e,t);if(i<.18)return["Black",!1];if(s<.1)return[i>.85?"White":i>.62?"Silver":"Grey",!1];if(r>=25&&r<65&&s<.3&&i>.85)return["Cream",!1];if(r>=20&&r<55&&s<.38&&i>=.55&&i<=.85)return["Beige",!1];if(r>=8&&r<40&&s>=.2&&s<.45&&i>.85)return["Peach",!1];if(r>=8&&r<20&&s>=.45&&s<=.78&&i>.85)return["Coral",!1];const o=s<=.42&&i>=.75;return r>=340||r<8?o?["Pink",!0]:[i<.5?"Maroon":"Red",!1]:r<20?[i<.55?"Brown":"Red",!1]:r<40?i<.55?["Brown",!1]:o?["Peach",!1]:["Orange",!1]:r<52?o?["Yellow",!0]:i<.5?["Brown",!1]:i<.8&&s>=.6?["Mustard",!1]:s<.65&&i<.95?["Gold",!1]:["Yellow",!1]:r<68?i<.55?["Olive",!1]:["Yellow",o]:r<160?i<.6&&r<100?["Olive",!1]:["Green",o]:r<190?o?["Turquoise",!0]:i<.6?["Teal",!1]:["Turquoise",!1]:r<255?i<.45?["Navy",!1]:["Blue",o]:r<290?["Purple",o]:r<320?o?["Pink",!0]:s>.5?["Magenta",!1]:["Purple",!1]:o?["Pink",!0]:s>.7?["Magenta",!1]:["Pink",!1]}function IR(n,e,t){var I;const r=Math.floor(e*.2),s=Math.ceil(e*.8),i=Math.floor(t*.2),o=Math.ceil(t*.8),c={},l={};let u=0;for(let A=i;A<o;A++)for(let T=r;T<s;T++){const N=(A*e+T)*4;if(n[N+3]<128)continue;const[M,L]=wR(n[N],n[N+1],n[N+2]);c[M]=(c[M]||0)+1,L&&(l[M]=(l[M]||0)+1),u++}if(!u)return"";const d=Object.entries(c).sort((A,T)=>T[1]-A[1]),[p,g]=d[0],v=((I=d[1])==null?void 0:I[1])||0;return g/u<.6&&v/u>=.25?"Multicolour":S_.has(p)&&(l[p]||0)/g>.5?`Pastel ${p.toLowerCase()}`:p}function C_(n){const[e,t]=x.useState({loaded:!1,data:null});return x.useEffect(()=>{if(t({loaded:!1,data:null}),!!n)return Gt(Z($,"groups",n),r=>t({loaded:!0,data:r.exists()?r.data():null}),()=>t({loaded:!0,data:null}))},[n]),e}const Vo=new Map;function ER(n){return Vo.has(n)||Vo.set(n,ot(Z($,"groups",n)).then(e=>e.exists()?e.data():null).catch(()=>null)),Vo.get(n)}const N_=n=>Vo.delete(n);function k_(n){const[e,t]=x.useState(void 0);return x.useEffect(()=>{let r=!0;return t(void 0),ER(n).then(s=>r&&t(s)),()=>{r=!1}},[n]),e}const TR=(n,{brand:e,style:t,name:r},s,i)=>$e(Z($,"groups",n),{...i?{}:{brand:e,style:t,itemName:r},needsPhoto:!0,lastScanned:pt(),lastLoc:s||""},{merge:!0});async function D_(n,e){var u;const t=await fR(e);let r,s,i;try{[r,s]=await Promise.all([Vf(t,800,.8),Vf(t,200,.7)]),i={tiny:pR(t,80,.65)};try{if(((u=(await ot(Z($,"groups",n))).data())==null?void 0:u.colourSrc)!=="manual"){const p=gR(t,96),g=IR(p.data,p.w,p.h);g&&Object.assign(i,{colour:g,colourSrc:"auto"})}}catch{}}finally{t.cleanup()}try{await $e(Z($,"groups",n),i,{merge:!0})}catch{}const o=sl(il,`groupImages/${n}.jpg`),c=sl(il,`groupImages/${n}_t.jpg`),l=(async()=>{await Promise.all([Cf(o,r,{contentType:"image/jpeg"}),Cf(c,s,{contentType:"image/jpeg"})]);const[d,p]=await Promise.all([Nf(o),Nf(c)]);await $e(Z($,"groups",n),{imageUrl:d,thumbUrl:p},{merge:!0}),N_(n)})();return l.catch(()=>{}),{done:l}}async function V_(n,e){await(await D_(n,e)).done}function Gi({label:n,size:e=14}){return n?m.jsxs("span",{className:"inline-flex items-center gap-1 text-xs text-slate-600 align-middle whitespace-nowrap",children:[m.jsx("span",{className:"inline-block rounded-full border border-slate-300",style:{width:e,height:e,background:yR(n)}}),n]}):null}const bR=({gid:n})=>{var e;return m.jsx(Gi,{label:(e=k_(n))==null?void 0:e.colour})},xR=["code_128"],Of={facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1080}};function AR({onCode:n,onClose:e}){const t=x.useRef(null),r=x.useRef(n);r.current=n;const[s,i]=x.useState("Starting camera…"),[o,c]=x.useState(0),[l,u]=x.useState(null),d=()=>{var v,I,A;return(A=(I=(v=t.current)==null?void 0:v.srcObject)==null?void 0:I.getVideoTracks)==null?void 0:A.call(I)[0]};async function p(){const v=d();try{await v.applyConstraints({advanced:[{focusMode:"single-shot"}]}),await v.applyConstraints({advanced:[{focusMode:"continuous"}]})}catch{}}async function g(){try{await d().applyConstraints({advanced:[{torch:!l}]}),u(!l)}catch{}}return x.useEffect(()=>{let v,I,A;const T={until:0},N=D=>{const O=Date.now();!D||O<T.until||(T.until=O+1500,c(z=>z+1),i("Last: "+D),r.current(D))},M=async()=>{var O;const D=d();try{await D.applyConstraints({advanced:[{focusMode:"continuous"}]})}catch{}try{(O=D.getCapabilities)!=null&&O.call(D).torch&&u(!1)}catch{}i("Hold 15-20 cm away, barcode flat and sharp")};return(async()=>{try{if("BarcodeDetector"in window){const D=new window.BarcodeDetector({formats:xR});A=await navigator.mediaDevices.getUserMedia({video:Of}),t.current.srcObject=A,await t.current.play(),await M(),v=setInterval(async()=>{try{const O=await D.detect(t.current);O[0]&&N(O[0].rawValue)}catch{}},200)}else{const{BrowserMultiFormatReader:D}=await Gr(async()=>{const{BrowserMultiFormatReader:E}=await import("./esm-f6718664.js");return{BrowserMultiFormatReader:E}},__vite__mapDeps([0,1])),{DecodeHintType:O,BarcodeFormat:z}=await Gr(async()=>{const{DecodeHintType:E,BarcodeFormat:R}=await import("./esm-db8eec43.js");return{DecodeHintType:E,BarcodeFormat:R}},[]),b=new Map([[O.POSSIBLE_FORMATS,[z.CODE_128]],[O.TRY_HARDER,!0]]);I=await new D(b,{delayBetweenScanAttempts:80}).decodeFromConstraints({video:Of},t.current,E=>{E&&N(E.getText())}),await M()}}catch(D){i("Camera error: "+(D.message||D))}})(),()=>{clearInterval(v),I==null||I.stop(),A==null||A.getTracks().forEach(D=>D.stop())}},[]),m.jsxs("div",{className:"fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 gap-3",children:[m.jsx("video",{ref:t,playsInline:!0,muted:!0,onClick:p,className:"w-full max-w-md rounded-xl bg-black"}),m.jsxs("p",{className:"text-white text-sm text-center",children:[s," ",o>0&&m.jsxs("span",{className:"opacity-70",children:["· ",o," scanned"]})]}),m.jsx("p",{className:"text-white/60 text-xs",children:"Tap the picture to refocus"}),m.jsxs("div",{className:"flex gap-2",children:[l!==null&&m.jsx("button",{className:ce,onClick:g,children:l?"Light off":"Light on"}),m.jsx("button",{className:qe,onClick:e,children:"Close camera"})]})]})}function RR(){const[n,e]=x.useState(!1),[t,r]=x.useState(""),s=`${window.location.origin}/photos`;return x.useEffect(()=>{!n||t||Gr(()=>import("./browser-873730b5.js").then(i=>i.b),__vite__mapDeps([2,3,4])).then(i=>i.toDataURL(s,{margin:1,width:220})).then(r).catch(()=>{})},[n,t,s]),m.jsxs("span",{className:"relative",children:[m.jsx("button",{className:ce,onClick:()=>e(!n),children:"Phone photos link"}),n&&m.jsxs("div",{className:"absolute right-0 z-20 mt-1 bg-white border border-slate-300 rounded-xl p-3 text-center shadow-lg",children:[t?m.jsx("img",{src:t,alt:"QR",width:220,height:220}):m.jsx("p",{className:"text-sm p-6",children:"Loading…"}),m.jsx("p",{className:"text-xs text-slate-600 mt-1 max-w-[220px] break-all",children:s}),m.jsx("p",{className:"text-xs text-slate-500 mt-1",children:"Scan with the phone, log in with your PIN."})]})]})}const SR={notStarted:"slate",inProgress:"amber",done:"green"},PR=n=>n!=null&&n.toDate?n.toDate().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"";function CR(){var p;const{name:n}=Wn(),e=ys(),t=oR(),r=aR(),[s,i]=x.useState(localStorage.getItem("sid")||""),[o,c]=x.useState(localStorage.getItem("loc")||""),l=t.list.find(g=>g.id===s),u=r.list.find(g=>g.id===o);if(x.useEffect(()=>{t.loaded&&!l&&t.list.length===1&&(i(t.list[0].id),localStorage.setItem("sid",t.list[0].id))},[t,l]),e.status==="loading"||e.status==="idle")return m.jsx(je,{children:"Loading catalog…"});if(e.status==="error")return m.jsxs(je,{children:[m.jsxs("p",{className:"text-red-600 text-sm",children:["Could not load the catalog: ",String(((p=e.error)==null?void 0:p.message)||e.error)]}),m.jsx("button",{className:`${qe} mt-2`,onClick:e.reload,children:"Retry"})]});if(!e.map.size&&!e.news.size)return m.jsx(je,{children:"The catalog is empty. An admin needs to import the Excel file first."});if(!l)return m.jsxs(je,{children:[m.jsx("h2",{className:"text-lg font-semibold mb-2",children:"Choose a stock-take session"}),!t.loaded&&m.jsx("p",{className:"text-sm text-slate-500",children:"Loading…"}),t.loaded&&!t.list.length&&m.jsx("p",{className:"text-sm text-slate-600",children:"No open session. Ask an admin to create one (Setup > Sessions)."}),m.jsx("div",{className:"flex flex-wrap gap-2",children:t.list.map(g=>m.jsx("button",{className:qe,onClick:()=>{i(g.id),localStorage.setItem("sid",g.id)},children:g.name},g.id))})]});async function d(g){if(!(g.status==="inProgress"&&g.claimedBy&&g.claimedBy!==n&&!window.confirm(`${g.claimedBy} is already counting ${g.name}. Join anyway?`))&&!(g.status==="done"&&!window.confirm(`${g.name} is marked done. Count it again?`))){try{await $t(Z($,"locations",g.id),{status:"inProgress",claimedBy:n})}catch{}localStorage.setItem("loc",g.id),c(g.id)}}return u?m.jsx(NR,{session:l,loc:u,onChangeLoc:()=>{localStorage.removeItem("loc"),c("")}},`${s}:${u.id}`):m.jsxs(je,{children:[m.jsxs("div",{className:"flex items-center justify-between mb-2",children:[m.jsx("h2",{className:"text-lg font-semibold",children:"Select location"}),m.jsxs("span",{className:"text-sm text-slate-600",children:[l.name," · ",m.jsx("button",{className:"underline",onClick:()=>{i(""),localStorage.removeItem("sid")},children:"change"})]})]}),m.jsx("p",{className:"text-sm text-slate-600 mb-3",children:"Scanning stays locked until you choose where you are counting."}),m.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-2",children:r.list.map(g=>m.jsxs("button",{onClick:()=>d(g),className:"rounded-xl border border-slate-300 bg-white p-3 text-left active:bg-slate-100",children:[m.jsx("div",{className:"font-medium",children:g.name}),m.jsxs(Kt,{tone:SR[g.status],children:[g.status,g.claimedBy?` · ${g.claimedBy}`:""]})]},g.id))}),r.loaded&&!r.list.length&&m.jsx("p",{className:"text-sm text-slate-600",children:"No locations yet. An admin adds them under Setup > Locations."})]})}function NR({session:n,loc:e,onChangeLoc:t}){var te,me,Le,at,St,vt,wt;const{user:r,name:s,role:i}=Wn(),o=ys(),c=n.id,l=x.useMemo(()=>({uid:r.uid,name:s}),[r.uid,s]),[u,d]=x.useState(new Map),[p,g]=x.useState([]),[v,I]=x.useState("live"),[A,T]=x.useState(!1),[N,M]=x.useState(null),[L,D]=x.useState(null),[O,z]=x.useState(""),[b,w]=x.useState(!1),[E,R]=x.useState(0),[S,P]=x.useState(""),y=x.useRef(null),ne=x.useRef({code:"",t:0}),_e=x.useRef(!0),Qe=x.useRef(new Set),ye=C_((te=N==null?void 0:N.entry)==null?void 0:te[4]);x.useEffect(()=>Gt(At(Ae($,"sessions",c,"counts"),cn("locationId","==",e.id)),F=>{const W=new Map;F.forEach(we=>{const ze=we.data();ze.qty>0&&W.set(ze.barcode,ze.qty)}),d(W),_e.current&&(_e.current=!1,R([...W.values()].reduce((we,ze)=>we+ze,0)))},F=>z(F.message)),[c,e.id]),x.useEffect(()=>Gt(At(Ae($,"sessions",c,"scans"),cn("locationId","==",e.id),_s("at","desc"),oa(100)),F=>g(F.docs.map(W=>({id:W.id,pending:W.metadata.hasPendingWrites,...W.data({serverTimestamps:"estimate"})}))),F=>z(F.message)),[c,e.id]),x.useEffect(()=>{var W;if(!N||!ye.loaded||(W=ye.data)!=null&&W.imageUrl)return;const F=N.entry[4];Qe.current.has(F)||(Qe.current.add(F),TR(F,{brand:N.entry[1],style:N.entry[3],name:N.entry[0]},e.name,!!ye.data).catch(()=>{}))},[N,ye.loaded,(me=ye.data)==null?void 0:me.imageUrl,e.name]),x.useEffect(()=>{const F=setInterval(()=>{var we;const W=document.activeElement;!b&&!L&&(!W||W===document.body)&&((we=y.current)==null||we.focus())},800);return()=>clearInterval(F)},[b,L]);const fe=x.useMemo(()=>[...u.values()].reduce((F,W)=>F+W,0),[u]),H=p.filter(F=>F.uid===r.uid),J=F=>z(String(F.message||F)),oe=(F,W,we)=>lR({sid:c,locId:e.id,barcode:F,qty:W,source:we,user:l,onErr:J});function Re(F){const W=x_(F);if(!W)return;const we=o.lookup(W);if(!we){_c("bad"),D(W);return}const ze=Date.now(),Es=ne.current.code===W&&ze-ne.current.t<2e3;ne.current={code:W,t:ze},oe(W,1,"scan"),_c(Es?"warn":"ok"),z(""),M({code:W,entry:we,dup:Es,at:ze})}const Te=F=>{if(F.key==="Enter"||F.key==="Tab"){F.preventDefault();const W=F.currentTarget.value;F.currentTarget.value="",W.trim()&&Re(W)}},Ht=()=>{H[0]&&Df({sid:c,scan:H[0],user:l,onErr:J}),M(null)},Dt=F=>{window.confirm("Delete this scan?")&&(Df({sid:c,scan:F,user:l,onErr:J}),ke("scan.delete",`${F.barcode} x${F.qty} at ${e.name} (scanned by ${F.name})`))},Is=(F,W)=>{const we=window.prompt(`Exact quantity of this item at ${e.name}`,String(W));if(we===null)return;const ze=parseInt(we,10);if(!(ze>=0))return z("Enter a whole number, 0 or more.");ze!==W&&oe(F,ze-W,"manual")};async function mn(){try{await Bi(Ae($,"sessions",c,"unknown"),{barcode:L,locationId:e.id,uid:r.uid,name:s,at:pt()})}catch(F){J(F)}D(null)}async function br(F){const W={barcode:L,name:F.name.trim(),brand:F.brand.trim(),size:F.size.trim(),style:F.style.trim()};W.gid=b_(W.brand,W.style,W.name);try{await $e(Z($,"newItems",L),{...W,by:s,at:pt()})}catch(ze){return J(new Error("Could not add the item (it may already exist): "+ze.message))}const we=L;D(null),oe(we,1,"scan"),_c("ok"),M({code:we,entry:[W.name,W.brand,W.size,W.style,W.gid],dup:!1,at:Date.now()})}async function xr(){if(window.confirm(`Mark ${e.name} as done?`)){try{await $t(Z($,"locations",e.id),{status:"done",claimedBy:""})}catch{}t()}}async function pn(){if(window.confirm(`Delete ALL counts at ${e.name} in this session and start again?`))try{const F=await uR(c,e.id);ke("location.clear",`${e.name}: ${F} scans removed`),R(0),M(null)}catch(F){J(F)}}const Vt=x.useMemo(()=>S.trim().length>=2?o.search(S):[],[S,o]),Qt=A?H:p,U=N&&ye.loaded&&!((Le=ye.data)!=null&&Le.imageUrl);return m.jsxs("div",{className:"space-y-3",children:[m.jsxs(je,{className:"flex flex-wrap items-center gap-2 !p-3",children:[m.jsxs("div",{className:"min-w-0",children:[m.jsx("div",{className:"text-xs text-slate-500",children:n.name}),m.jsx("div",{className:"font-semibold text-lg leading-tight",children:e.name})]}),m.jsxs("div",{className:"ml-auto flex flex-wrap gap-2 print:hidden",children:[m.jsx(RR,{}),m.jsx("button",{className:ce,onClick:()=>w(!0),children:"Camera"}),m.jsx("button",{className:ce,onClick:t,children:"Change location"}),m.jsx("button",{className:ce,onClick:xr,children:"Mark done"})]})]}),E>0&&m.jsxs("div",{className:"rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm flex flex-wrap items-center gap-2",children:[m.jsxs("span",{children:[e.name," already has ",E," pieces counted in this session."]}),m.jsx("button",{className:ce,onClick:()=>R(0),children:"Continue adding"}),i==="admin"&&m.jsx("button",{className:al,onClick:pn,children:"Clear and restart"})]}),m.jsxs(je,{className:"!p-3",children:[m.jsx("input",{ref:y,autoFocus:!0,onKeyDown:Te,className:`${he} text-lg`,placeholder:"Scan barcode here…",inputMode:"none","aria-label":"Scan barcode"}),m.jsxs("div",{className:"mt-2 flex gap-4 text-sm text-slate-600",children:[m.jsxs("span",{children:[m.jsx("b",{className:"text-slate-900",children:fe})," pieces here"]}),m.jsxs("span",{children:[m.jsx("b",{className:"text-slate-900",children:u.size})," barcodes"]})]}),O&&m.jsx("p",{className:"text-sm text-red-600 mt-1",children:O})]}),N&&m.jsxs(je,{className:`!p-3 flex gap-3 ${N.dup?"border-amber-400 bg-amber-50":"border-green-300 bg-green-50"}`,children:[(at=ye.data)!=null&&at.thumbUrl||(St=ye.data)!=null&&St.imageUrl||(vt=ye.data)!=null&&vt.tiny?m.jsx("img",{src:ye.data.thumbUrl||ye.data.imageUrl||ye.data.tiny,alt:"",className:"w-24 h-24 rounded-lg object-cover bg-white shrink-0"}):m.jsx("div",{className:"w-24 h-24 rounded-lg bg-white text-slate-400 text-xs flex items-center justify-center shrink-0",children:"no photo"}),m.jsxs("div",{className:"min-w-0 flex-1",children:[m.jsx("div",{className:"text-lg font-semibold leading-tight",children:N.entry[0]}),m.jsxs("div",{className:"text-sm text-slate-700",children:[N.entry[1],N.entry[3]?` · ${N.entry[3]}`:"",N.entry[2]?` · Size ${N.entry[2]}`:""," ",m.jsx(Gi,{label:(wt=ye.data)==null?void 0:wt.colour})]}),m.jsxs("div",{className:"text-sm mt-1",children:["At ",e.name,": ",m.jsx("b",{className:"text-xl",children:u.get(N.code)||0})]}),m.jsxs("div",{className:"flex flex-wrap gap-1 mt-1 items-center",children:[N.dup&&m.jsx(Kt,{tone:"amber",children:"Possible double scan"}),U&&m.jsx(Kt,{tone:"amber",children:"Photo pending"}),m.jsx("button",{className:`${N.dup?qe:ce} !py-1`,onClick:Ht,children:"Undo"})]})]})]}),m.jsxs(je,{className:"!p-3",children:[m.jsx("input",{className:he,placeholder:"Barcode damaged? Search item by name, brand or size…",value:S,onChange:F=>P(F.target.value)}),Vt.length>0&&m.jsx("ul",{className:"mt-2 divide-y divide-slate-100 max-h-72 overflow-auto",children:Vt.map(([F,W])=>m.jsxs("li",{className:"py-1.5 flex items-center gap-2",children:[m.jsxs("div",{className:"min-w-0 flex-1 text-sm",children:[m.jsx("b",{children:W[0]})," · ",W[1]," ",W[3]," ",W[2]&&`· ${W[2]}`,m.jsx("div",{className:"text-xs text-slate-500",children:F})]}),m.jsx("button",{className:qe,onClick:()=>{Re(F),P("")},children:"+1"})]},F))})]}),m.jsxs("div",{className:"flex items-center gap-2 print:hidden",children:[[["live","Live scans"],["items","Counted items"]].map(([F,W])=>m.jsx("button",{onClick:()=>I(F),className:`px-3 py-1.5 rounded-full text-sm ${v===F?"bg-slate-900 text-white":"bg-white border border-slate-300"}`,children:W},F)),m.jsx("button",{className:`${al} ml-auto`,onClick:Ht,disabled:!H.length,children:"Undo last scan"})]}),v==="live"?m.jsxs(je,{className:"!p-3",children:[m.jsxs("label",{className:"text-sm flex items-center gap-2 mb-2",children:[m.jsx("input",{type:"checkbox",checked:A,onChange:F=>T(F.target.checked)})," Only my scans"]}),m.jsxs("ul",{className:"divide-y divide-slate-100",children:[Qt.map(F=>{const W=o.lookup(F.barcode);return m.jsxs("li",{className:"py-1.5 flex items-center gap-2 text-sm",children:[m.jsx("span",{className:"text-xs text-slate-500 w-16 shrink-0",children:PR(F.at)}),m.jsx("span",{className:"min-w-0 flex-1 truncate",children:W?`${W[0]} · ${W[1]}${W[2]?" · "+W[2]:""}`:F.barcode}),m.jsxs("span",{className:`font-semibold ${F.qty<0?"text-red-600":""}`,children:[F.qty>0?"+":"",F.qty]}),m.jsx("span",{className:"text-xs text-slate-500 hidden sm:inline",children:F.name}),F.pending&&m.jsx("span",{className:"text-xs text-amber-600",children:"syncing"}),(F.uid===r.uid||i==="admin")&&m.jsx("button",{className:"text-red-600 text-xs underline",onClick:()=>Dt(F),children:"delete"})]},F.id)}),!Qt.length&&m.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No scans yet."})]})]}):m.jsx(je,{className:"!p-3",children:m.jsxs("ul",{className:"divide-y divide-slate-100",children:[[...u].sort((F,W)=>W[1]-F[1]).map(([F,W])=>{const we=o.lookup(F);return m.jsxs("li",{className:"py-1.5 flex items-center gap-2 text-sm",children:[m.jsx("span",{className:"min-w-0 flex-1 truncate",children:we?`${we[0]} · ${we[1]}${we[2]?" · "+we[2]:""}`:F}),m.jsx("button",{className:ce,onClick:()=>oe(F,-1,"manual"),children:"−"}),m.jsx("button",{className:"min-w-10 font-semibold underline",onClick:()=>Is(F,W),children:W}),m.jsx("button",{className:ce,onClick:()=>oe(F,1,"manual"),children:"+"})]},F)}),!u.size&&m.jsx("li",{className:"py-2 text-sm text-slate-500",children:"Nothing counted here yet."})]})}),L&&m.jsx(kR,{code:L,onSave:mn,onAdd:br,onClose:()=>D(null)}),b&&m.jsx(AR,{onCode:Re,onClose:()=>w(!1)})]})}function kR({code:n,onSave:e,onAdd:t,onClose:r}){const[s,i]=x.useState({name:"",brand:"",size:"",style:""}),[o,c]=x.useState(!1),l=u=>d=>i({...s,[u]:d.target.value});return m.jsx("div",{className:"fixed inset-0 z-40 bg-black/50 flex items-end sm:items-center justify-center p-3",children:m.jsxs("div",{className:"bg-white rounded-2xl p-4 w-full max-w-md border-2 border-red-400",children:[m.jsx("h3",{className:"font-semibold text-red-700",children:"Unknown barcode"}),m.jsx("p",{className:"font-mono text-sm mb-3",children:n}),o?m.jsxs("form",{className:"space-y-2",onSubmit:u=>{u.preventDefault(),t(s)},children:[m.jsx("input",{className:he,placeholder:"Item name *",value:s.name,onChange:l("name"),autoFocus:!0}),m.jsx("input",{className:he,placeholder:"Brand *",value:s.brand,onChange:l("brand")}),m.jsxs("div",{className:"flex gap-2",children:[m.jsx("input",{className:he,placeholder:"Size",value:s.size,onChange:l("size")}),m.jsx("input",{className:he,placeholder:"Style",value:s.style,onChange:l("style")})]}),m.jsxs("div",{className:"flex gap-2",children:[m.jsx("button",{className:qe,disabled:!s.name.trim()||!s.brand.trim(),children:"Add and count"}),m.jsx("button",{type:"button",className:ce,onClick:r,children:"Cancel"})]}),m.jsx("p",{className:"text-xs text-slate-500",children:"Prices are added later by an admin."})]}):m.jsxs("div",{className:"flex flex-col gap-2",children:[m.jsx("button",{className:qe,onClick:()=>c(!0),children:"Add as new item and count it"}),m.jsx("button",{className:ce,onClick:e,children:"Save to unknown list (not counted)"}),m.jsx("button",{className:ce,onClick:r,children:"Dismiss"})]})]})})}const Oo=n=>"₹"+Math.round(n||0).toLocaleString("en-IN");function O_(n){const e=new Map;for(const[t,r]of n){const s=e.get(r[4]);s?s.push(t):e.set(r[4],[t])}return e}function Mf(n,e){let t=1/0,r=-1/0;for(const s of n||[]){const i=e.get(s);typeof i=="number"&&(i<t&&(t=i),i>r&&(r=i))}return t===1/0?null:[t,r]}const DR=n=>n?n[0]===n[1]?Oo(n[0]):`${Oo(n[0])} – ${Oo(n[1])}`:"not set";function VR({edits:n,existing:e,existingPrices:t,chunkOf:r}){const s=O_(e),i=new Map(e),o=new Map(t),c=new Set,l=new Set;let u=0;for(const{gid:p,rate:g}of n)for(const v of s.get(p)||[]){const I=[...o.get(v)||[null,null,null,null]];I[2]=g,o.set(v,I),l.add(r(v)),i.set(v,[...e.get(v).slice(0,5),1]),c.add(r(v)),u++}const d=new Map;for(const[p,g]of o)typeof g[2]=="number"&&d.set(p,g[2]);return{cat:i,pr:o,rates:d,tc:c,tp:l,n:u}}const Lf=n=>String(n??"").toLowerCase().replace(/[^a-z0-9]+/g,""),OR={barcode:"barcode",itemname:"name",brand:"brand",size:"size",style:"style",purp:"pur",mrp:"mrp",rate:"rate",wp:"wp"},MR=n=>typeof n=="number"?n.toLocaleString("en-US",{useGrouping:!1,maximumFractionDigits:0}):String(n??""),yo=n=>n==null?"":String(n).trim(),Nn=n=>{if(n===""||n==null)return null;const e=typeof n=="number"?n:parseFloat(String(n).replace(/[₹,\s]/g,""));return Number.isFinite(e)?e:null};function fS(n){const e=n.findIndex(l=>l.some(u=>Lf(u)==="barcode"));if(e<0)throw new Error('No "Barcode" header row found in the file.');const t={};n[e].forEach((l,u)=>{const d=OR[Lf(l)];d&&t[d]===void 0&&(t[d]=u)});const r=["barcode","name","brand"].filter(l=>t[l]===void 0);if(r.length)throw new Error(`Missing column(s): ${r.join(", ")}`);const s=[],i=[];for(let l=e+1;l<n.length;l++){const u=n[l];if(!u||u.every(I=>I===""||I==null))continue;const d=I=>t[I]===void 0?"":u[t[I]],p=x_(MR(d("barcode"))),g=yo(d("name")),v=yo(d("brand"));if(!p){i.push({row:l+1,reason:"empty barcode"});continue}if(!g||!v){i.push({row:l+1,barcode:p,reason:"empty item name or brand"});continue}s.push({row:l+1,barcode:p,name:g,brand:v,size:yo(d("size")),style:yo(d("style")),pur:Nn(d("pur")),mrp:Nn(d("mrp")),rate:Nn(d("rate")),wp:Nn(d("wp"))})}const o=new Map,c=[];for(const l of s)o.has(l.barcode)&&c.push({row:o.get(l.barcode).row,barcode:l.barcode,reason:"duplicate barcode, later row used"}),o.set(l.barcode,l);return{rows:[...o.values()],skipped:i,dups:c}}async function ll(n){const e=qi($);n.forEach(t=>t(e));try{await e.commit()}catch(t){if(n.length>1&&/too big|exceed|size/i.test(String(t.message))){const r=n.length>>1;await ll(n.slice(0,r)),await ll(n.slice(r))}else throw t}}async function Tt(n,e,t=400){for(let r=0;r<n.length;r+=t){const s=n.slice(r,r+t);await ll(s),e==null||e(s.length)}}const Rt=(n,e,t)=>[...tR(n,e)].map(([r,s])=>i=>i.set(Z($,t,String(r)),{m:s})),vs=3;async function ws(n,e,t=new Set){const r=Date.now(),s={},i={},o={};n.forEach(l=>{s[l]=r}),e.forEach(l=>{i[l]=r}),t.forEach(l=>{o[l]=r});const c={};n.size&&(c.cv=s),e.size&&(c.pv=i),t.size&&(c.rv=o),Object.keys(c).length&&await $e(Z($,"meta","catalogVersion"),c,{merge:!0})}const Du=n=>{const e=new Map;for(const[t,r]of n)typeof r[2]=="number"&&e.set(t,r[2]);return e},LR=n=>n.nextPrice[2]!==n.oldPrice[2];async function mS({plan:n,existing:e,existingPrices:t,fileName:r,parsed:s,onProgress:i}){const o=new Map(e),c=new Map(t),l=new Set,u=new Set,d=new Set;for(const N of n.entries)N.apply&&(N.catChanged&&(o.set(N.barcode,N.next),l.add(qt(N.barcode))),N.priceChanged&&(c.set(N.barcode,N.nextPrice),u.add(qt(N.barcode)),LR(N)&&d.add(qt(N.barcode))));const p=[...Rt(o,l,"catalog"),...Rt(c,u,"catalogPrices"),...Rt(Du(c),d,"catalogRates")],g=[...n.newGids].map(([N,M])=>L=>L.set(Z($,"groups",N),{...M,imageUrl:"",thumbUrl:"",needsPhoto:!1,lastScanned:null,custom:{}})),v=p.length+g.length||1;let I=0;const A=N=>{I+=N,i==null||i(Math.min(1,I/v))};await Tt(p,A,vs),await Tt(g,A,400),await ws(l,u,d);const T=n.counts;await Bi(Ae($,"importLogs"),{fileName:r,at:pt(),new:T.new,changed:T.changed,unchanged:T.unchanged,regrouped:T.regrouped,regroupSkipped:T.regroupSkipped,lockedFound:T.locked,overridden:n.entries.filter(N=>N.status==="locked"&&N.apply).length,skipped:s.skipped.length,duplicates:s.dups.length}),ke("import",`${r}: ${T.new} new, ${T.changed} changed, ${T.locked} locked`)}async function pS({existing:n,onProgress:e}){const t=await rn(Ae($,"newItems")),r=new Map(n),s=new Set;let i=0;return t.forEach(o=>{const c=o.data();r.has(o.id)||(r.set(o.id,[c.name,c.brand,c.size||"",c.style||"",c.gid]),s.add(qt(o.id)),i++)}),await Tt(Rt(r,s,"catalog"),null,vs),await Tt(t.docs.map(o=>c=>c.delete(o.ref)),e,400),await ws(s,new Set),ke("newItems.apply",`${i} items`),i}async function jR({src:n,tgt:e,existing:t}){if(n===e)throw new Error("Pick two different designs.");const r=new Map(t),s=new Set;let i=0;for(const[l,u]of t)u[4]===n&&(r.set(l,[...u.slice(0,4),e,...u.slice(5)]),s.add(qt(l)),i++);await Tt(Rt(r,s,"catalog"),null,vs),await $e(Z($,"settings","gidAlias"),{map:{[n]:e}},{merge:!0});const[o,c]=await Promise.all([ot(Z($,"groups",n)),ot(Z($,"groups",e))]);if(o.exists()&&o.data().imageUrl&&!(c.exists()&&c.data().imageUrl)){const{imageUrl:l,thumbUrl:u}=o.data();await $e(Z($,"groups",e),{imageUrl:l,thumbUrl:u,needsPhoto:!1},{merge:!0})}return o.exists()&&await Tu(Z($,"groups",n)),await ws(s,new Set),ke("design.merge",`${n} -> ${e} (${i} barcodes)`),i}async function FR({gid:n,design:e,rows:t,custom:r,colour:s,existing:i,existingPrices:o}){const c=e.name.trim(),l=e.brand.trim(),u=e.style.trim();if(!c||!l)throw new Error("Item name and brand are required.");const d=b_(l,u,c);if(d!==n){for(const O of i.values())if(O[4]===d)throw new Error("Another design already has this name, brand and style. Use Merge instead.")}const p=new Map(i),g=new Map(o),v=new Set,I=new Set,A=new Set;let T=0;for(const O of t){const z=i.get(O.barcode);if(!z)continue;const b=[c,l,String(O.size??"").trim(),u,d],w=[Nn(O.pur),Nn(O.mrp),Nn(O.rate),Nn(O.wp)],E=o.get(O.barcode)||[null,null,null,null],R=b.some((P,y)=>P!==z[y]),S=w.some((P,y)=>P!==E[y]);!R&&!S||(p.set(O.barcode,[...b,1]),v.add(qt(O.barcode)),T++,S&&(g.set(O.barcode,w),I.add(qt(O.barcode)),w[2]!==E[2]&&A.add(qt(O.barcode))))}const N=Z($,"groups",n),M=await ot(N),L=M.exists()?M.data():{imageUrl:"",thumbUrl:"",needsPhoto:!1,lastScanned:null},D=s===void 0||s===(L.colour||"")?{}:{colour:s,colourSrc:s?"manual":""};return d!==n?await $e(Z($,"groups",d),{...L,brand:l,style:u,itemName:c,custom:r,...D}):await $e(N,{brand:l,style:u,itemName:c,custom:r,...D},{merge:!0}),await Tt([...Rt(p,v,"catalog"),...Rt(g,I,"catalogPrices"),...Rt(Du(g),A,"catalogRates")],null,vs),await ws(v,I,A),d!==n&&(M.exists()&&await Tu(N),await $e(Z($,"settings","gidAlias"),{map:{[n]:d}},{merge:!0})),ke("item.edit",`${n}${d!==n?" -> "+d:""} (${T} barcodes)`),d}async function gS({onStep:n}){n==null||n("Removing catalog and prices…");const e=[];for(let i=0;i<40;i++)e.push(o=>o.delete(Z($,"catalog",String(i)))),e.push(o=>o.delete(Z($,"catalogPrices",String(i)))),e.push(o=>o.delete(Z($,"catalogRates",String(i))));await Tt(e,null,4),n==null||n("Removing designs…");const t=await rn(Ae($,"groups"));await Tt(t.docs.map(i=>o=>o.delete(i.ref)),null,400),n==null||n("Removing staff-added items…");const r=await rn(Ae($,"newItems"));await Tt(r.docs.map(i=>o=>o.delete(i.ref)),null,400);const s=await rn(Ae($,"rateEdits"));await Tt(s.docs.map(i=>o=>o.delete(i.ref)),null,400),n==null||n("Removing photos…");try{const i=await KA(sl(il,"groupImages"));for(let o=0;o<i.items.length;o+=10)await Promise.all(i.items.slice(o,o+10).map(c=>WA(c).catch(()=>{})))}catch{}await Tu(Z($,"settings","gidAlias")).catch(()=>{}),await $e(Z($,"meta","catalogVersion"),{cv:{},pv:{},rv:{}}),ke("items.reset","all item data erased")}async function UR({edits:n,existing:e,existingPrices:t}){if(!n.length)return 0;const{cat:r,pr:s,rates:i,tc:o,tp:c,n:l}=VR({edits:n,existing:e,existingPrices:t,chunkOf:qt});return await Tt([...Rt(r,o,"catalog"),...Rt(s,c,"catalogPrices"),...Rt(i,c,"catalogRates")],null,vs),await ws(o,c,c),await Tt(n.map(u=>d=>d.delete(Z($,"rateEdits",u.gid))),null,400).catch(()=>{}),ke("rate.apply",n.map(u=>`${u.gid}=${u.rate}`).join(", ").slice(0,900)),l}async function _S(){const n=await rn(Ae($,"catalogPrices")),e=new Map;n.forEach(s=>{for(const[i,o]of Object.entries(s.data().m||{}))e.set(i,o)});const t=Du(e),r=new Set(Array.from({length:40},(s,i)=>i));return await Tt(Rt(t,r,"catalogRates"),null,vs),await ws(r,r,r),ke("rates.publish",`${t.size} rates`),t.size}const jf=["XXS","XS","S","M","L","XL","XXL","2XL","3XL","4XL","5XL","FREE","FREE SIZE"],M_=(n,e)=>{const t=String(n).toUpperCase(),r=String(e).toUpperCase(),s=jf.indexOf(t),i=jf.indexOf(r);if(s>=0&&i>=0)return s-i;const o=parseFloat(t),c=parseFloat(r);return!isNaN(o)&&!isNaN(c)?o-c:s>=0?-1:i>=0?1:t.localeCompare(r)},yS={pieces:"Pieces",cost:"Value at cost",wp:"Value at WP",mrp:"Value at MRP",rate:"Value at Rate"},L_={brand:{label:"Brand",key:n=>n.brand},design:{label:"Design",key:n=>n.gid,text:n=>`${n.brand} · ${n.name}${n.style!=="-"?" · "+n.style:""}`},size:{label:"Size",key:n=>n.size},location:{label:"Location",key:n=>n.locationId,text:n=>n.loc},style:{label:"Style",key:n=>n.style}};function BR(n,{lookup:e,prices:t,locName:r}){return n.map(s=>{const i=e(s.barcode),o=t.get(s.barcode),c=(o==null?void 0:o[0])??null,l=(o==null?void 0:o[1])??null,u=(o==null?void 0:o[2])??null,d=(o==null?void 0:o[3])??null;return{barcode:s.barcode,locationId:s.locationId,loc:r(s.locationId),qty:s.qty,known:!!i,name:(i==null?void 0:i[0])??"(unknown)",brand:(i==null?void 0:i[1])??"(unknown)",size:(i==null?void 0:i[2])||"-",style:(i==null?void 0:i[3])||"-",gid:(i==null?void 0:i[4])??"unknown:"+s.barcode,pur:c,mrp:l,rate:u,wp:d,priced:c!=null,cost:(c??0)*s.qty,vwp:(d??0)*s.qty,vmrp:(l??0)*s.qty,vrate:(u??0)*s.qty}})}function vS(n,e,t=L_){const r=t[e],s=new Map;for(const i of n){const o=r.key(i);let c=s.get(o);c||(c={key:o,label:(r.text||r.key)(i),pieces:0,cost:0,wp:0,mrp:0,rate:0,unpriced:0,barcodes:new Set,sample:i},s.set(o,c)),c.pieces+=i.qty,c.cost+=i.cost,c.wp+=i.vwp,c.mrp+=i.vmrp,c.rate+=i.vrate,i.priced||(c.unpriced+=i.qty),c.barcodes.add(i.barcode)}return[...s.values()]}function wS(n,e){const t=[...n].sort((i,o)=>o[e]-i[e]),r=t.reduce((i,o)=>i+o[e],0)||1;let s=0;return t.map((i,o)=>{const c=s/r;return s+=i[e],{...i,rank:o+1,cumPct:s/r,cls:c<.8?"A":c<.95?"B":"C"}})}const $R=(n,e)=>n.qty;function IS(n,e,t,r,s=L_){const i=s[e],o=s[t],c=new Map,l=new Map,u=new Map,d=new Map;for(const v of n){const I=i.key(v),A=o.key(v),T=$R(v);l.set(I,(i.text||i.key)(v)),u.set(A,(o.text||o.key)(v)),c.set(I+"||"+A,(c.get(I+"||"+A)||0)+T),d.set(I,(d.get(I)||0)+T)}const p=[...l].map(([v,I])=>({key:v,label:I})).sort((v,I)=>d.get(I.key)-d.get(v.key));let g=[...u].map(([v,I])=>({key:v,label:I}));return g=t==="size"?g.sort((v,I)=>M_(v.label,I.label)):g.sort((v,I)=>v.label.localeCompare(I.label)),{rows:p,cols:g,cell:c}}function qR(n){var s,i;const e={pieces:0,cost:0,wp:0,mrp:0,rate:0,unpriced:0,byBrand:{}},t=new Set,r=new Set;for(const o of n){e.pieces+=o.qty,e.cost+=o.cost,e.wp+=o.vwp,e.mrp+=o.vmrp,e.rate+=o.vrate,o.priced||(e.unpriced+=o.qty),t.add(o.barcode),r.add(o.gid);const c=(s=e.byBrand)[i=o.brand]||(s[i]={pieces:0,cost:0});c.pieces+=o.qty,c.cost+=o.cost}return e.barcodes=t.size,e.designs=r.size,e}function j_({gid:n,counts:e,onClose:t}){var S,P;const r=ys(),s=C_(n),[i,o]=x.useState(null),[c,l]=x.useState([]),[u,d]=x.useState({name:"",brand:"",style:""}),[p,g]=x.useState([]),[v,I]=x.useState({}),[A,T]=x.useState(""),[N,M]=x.useState(""),[L,D]=x.useState(null),O=x.useRef(!1);x.useEffect(()=>{Promise.all([r.loadPrices(),ot(Z($,"settings","customFields"))]).then(([y,ne])=>{var _e;o(y),l(((_e=ne.data())==null?void 0:_e.fields)||[])}).catch(D)},[]),x.useEffect(()=>{var _e,Qe,ye,fe,H,J;if(O.current||!i||!s.loaded)return;O.current=!0;const y=[...r.map].filter(([,oe])=>oe[4]===n).sort((oe,Re)=>M_(oe[1][2],Re[1][2])),ne=(_e=y[0])==null?void 0:_e[1];d({name:(ne==null?void 0:ne[0])??((Qe=s.data)==null?void 0:Qe.itemName)??"",brand:(ne==null?void 0:ne[1])??((ye=s.data)==null?void 0:ye.brand)??"",style:(ne==null?void 0:ne[3])??((fe=s.data)==null?void 0:fe.style)??""}),g(y.map(([oe,Re])=>{const Te=i.get(oe)||[];return{barcode:oe,size:Re[2],pur:Te[0]??"",mrp:Te[1]??"",rate:Te[2]??"",wp:Te[3]??"",locked:Re[5]===1}})),I(((H=s.data)==null?void 0:H.custom)||{}),T(((J=s.data)==null?void 0:J.colour)||"")},[i,s.loaded]);const z=(y,ne)=>g(p.map((_e,Qe)=>Qe===y?{..._e,...ne}:_e)),b=y=>ne=>d({...u,[y]:ne.target.value});async function w(y){if(y){M("photo"),D(null);try{await V_(n,y)}catch(ne){D(ne)}M("")}}async function E(){M("save"),D(null);try{await FR({gid:n,design:u,rows:p,custom:v,colour:A.trim(),existing:r.map,existingPrices:i}),await r.reload(),t()}catch(y){D(y),M("")}}const R=i&&s.loaded&&O.current;return m.jsx("div",{className:"fixed inset-0 z-40 bg-black/50 flex items-start justify-center p-2 sm:p-6 overflow-auto print:hidden",children:m.jsxs("div",{className:"bg-white rounded-2xl w-full max-w-4xl p-4 my-2",children:[m.jsxs("div",{className:"flex items-start justify-between gap-2 mb-3",children:[m.jsx("h2",{className:"text-lg font-semibold",children:"Item details"}),m.jsx("button",{className:ce,onClick:t,disabled:N==="save",children:"Close"})]}),R?m.jsxs(m.Fragment,{children:[m.jsxs("div",{className:"flex flex-col sm:flex-row gap-4",children:[m.jsxs("div",{className:"sm:w-56 shrink-0",children:[(S=s.data)!=null&&S.imageUrl||(P=s.data)!=null&&P.tiny?m.jsx("img",{src:s.data.imageUrl||s.data.tiny,alt:"",className:"w-full rounded-xl bg-slate-100 object-cover"}):m.jsx("div",{className:"w-full aspect-square rounded-xl bg-slate-100 text-slate-400 text-sm flex items-center justify-center",children:"no photo"}),m.jsxs("label",{className:`${ce} mt-2 block text-center cursor-pointer`,children:[N==="photo"?"Uploading…":"Change photo",m.jsx("input",{type:"file",accept:"image/*",capture:"environment",className:"hidden",disabled:!!N,onChange:y=>{w(y.target.files[0]),y.target.value=""}})]})]}),m.jsxs("div",{className:"flex-1 grid gap-2 sm:grid-cols-3 content-start",children:[m.jsxs("label",{className:"text-sm",children:["Item name",m.jsx("input",{className:he,value:u.name,onChange:b("name")})]}),m.jsxs("label",{className:"text-sm",children:["Brand",m.jsx("input",{className:he,value:u.brand,onChange:b("brand")})]}),m.jsxs("label",{className:"text-sm",children:["Style",m.jsx("input",{className:he,value:u.style,onChange:b("style")})]}),m.jsxs("label",{className:"text-sm",children:["Colour ",m.jsx(Gi,{label:A}),m.jsx("input",{className:he,list:"colour-names",placeholder:"found from the photo",value:A,onChange:y=>T(y.target.value)}),m.jsx("datalist",{id:"colour-names",children:P_.map(y=>m.jsx("option",{value:y},y))})]}),c.map(y=>m.jsxs("label",{className:"text-sm",children:[y.label,y.type==="dropdown"?m.jsxs("select",{className:he,value:v[y.key]??"",onChange:ne=>I({...v,[y.key]:ne.target.value}),children:[m.jsx("option",{value:"",children:"-"}),y.options.map(ne=>m.jsx("option",{children:ne},ne))]}):m.jsx("input",{className:he,type:y.type==="number"?"number":"text",value:v[y.key]??"",onChange:ne=>I({...v,[y.key]:ne.target.value})})]},y.key)),m.jsx("p",{className:"text-xs text-slate-500 sm:col-span-3",children:"Changing name, brand or style renames the design; the photo moves with it. Edited barcodes are locked against the Excel import."})]})]}),m.jsx("div",{className:"overflow-x-auto mt-4",children:m.jsxs("table",{className:"w-full text-sm",children:[m.jsx("thead",{children:m.jsxs("tr",{className:"text-left text-slate-500",children:[m.jsx("th",{className:"p-1",children:"Barcode"}),m.jsx("th",{className:"p-1",children:"Size"}),m.jsx("th",{className:"p-1",children:"Pur.P."}),m.jsx("th",{className:"p-1",children:"MRP"}),m.jsx("th",{className:"p-1",children:"Rate"}),m.jsx("th",{className:"p-1",children:"WP"}),e&&m.jsx("th",{className:"p-1",children:"Counted"})]})}),m.jsxs("tbody",{children:[p.map((y,ne)=>m.jsxs("tr",{className:"border-t border-slate-100",children:[m.jsxs("td",{className:"p-1 font-mono text-xs whitespace-nowrap",children:[y.barcode," ",y.locked&&m.jsx(Kt,{tone:"amber",children:"locked"})]}),m.jsx("td",{className:"p-1",children:m.jsx("input",{className:`${he} !w-20 !py-1`,value:y.size,onChange:_e=>z(ne,{size:_e.target.value})})}),["pur","mrp","rate","wp"].map(_e=>m.jsx("td",{className:"p-1",children:m.jsx("input",{className:`${he} !w-24 !py-1`,inputMode:"decimal",value:y[_e],onChange:Qe=>z(ne,{[_e]:Qe.target.value})})},_e)),e&&m.jsx("td",{className:"p-1 text-xs",children:e.get(y.barcode)||"–"})]},y.barcode)),!p.length&&m.jsx("tr",{children:m.jsx("td",{colSpan:7,className:"p-2 text-slate-500",children:"No catalog items for this design. If staff added it while scanning, apply it on the Import page first."})})]})]})})]}):m.jsx("p",{className:"text-sm text-slate-500",children:"Loading…"}),m.jsx(fn,{e:L}),m.jsxs("div",{className:"flex gap-2 mt-4",children:[m.jsx("button",{className:qe,onClick:E,disabled:!R||!!N,children:N==="save"?"Saving…":"Save changes"}),m.jsx("button",{className:ce,onClick:t,disabled:N==="save",children:"Cancel"})]})]})})}const zR=/fabric/i;function GR(){var Vt,Qt;const n=ys(),{role:e,user:t,name:r}=Wn(),[s,i]=x.useState("flagged"),[o,c]=x.useState([]),[l,u]=x.useState(null),[d,p]=x.useState(""),[g,v]=x.useState([]),[I,A]=x.useState(new Map),[T,N]=x.useState(new Map),[M,L]=x.useState(""),[D,O]=x.useState({colour:"",custom:{},rate:""}),[z,b]=x.useState(!1),[w,E]=x.useState(""),[R,S]=x.useState({}),P=x.useRef({}),y=x.useRef({}),ne=x.useRef({}),_e=x.useMemo(()=>O_(n.map),[n.map]);x.useEffect(()=>{ot(Z($,"settings","customFields")).then(U=>{var te;return v(((te=U.data())==null?void 0:te.fields)||[])}).catch(()=>{})},[]);const[Qe,ye]=x.useState("Rates: loading…");x.useEffect(()=>{let U=!0;return(async()=>{const te=new Map(await n.loadRates(!0));if(e==="admin")for(const[me,Le]of await n.loadPrices())typeof Le[2]=="number"&&te.set(me,Le[2]);U&&(A(te),ye(`Rates loaded: ${te.size}${te.size?"":" (none published yet)"}`))})().catch(te=>{U&&ye(`Rates could not be read: ${te.code||""} ${te.message||te}`)}),()=>{U=!1}},[n.map,e]),x.useEffect(()=>Gt(Ae($,"rateEdits"),U=>{const te=new Map;U.forEach(me=>te.set(me.id,me.data())),N(te)},()=>{}),[]),x.useEffect(()=>{const U=Ae($,"groups"),te=s==="flagged"?At(U,cn("needsPhoto","==",!0),_s("lastScanned","desc"),oa(100)):At(U,cn("imageUrl","==",""),oa(100));return Gt(te,me=>c(me.docs.map(Le=>({id:Le.id,...Le.data()}))),u)},[s]);const fe=o.find(U=>U.id===M)||o[0],H=fe==null?void 0:fe.id;x.useEffect(()=>{ne.current={},b(!1),O({colour:(fe==null?void 0:fe.colour)||"",custom:{...(fe==null?void 0:fe.custom)||{}},rate:""})},[H]);const J=fe?((Vt=T.get(fe.id))==null?void 0:Vt.rate)??((Qt=Mf(_e.get(fe.id),I))==null?void 0:Qt[0]):void 0;x.useEffect(()=>{J!==void 0&&!ne.current.rate&&O(U=>({...U,rate:String(J)}))},[H,J]),x.useEffect(()=>{fe&&!ne.current.colour&&O(U=>({...U,colour:fe.colour||""}))},[fe==null?void 0:fe.colour]);const oe=U=>`${U.brand} · ${U.itemName}${U.style?" · "+U.style:""}`,Re=g.find(U=>zR.test(U.label)),Te=(U,te=D)=>[!(U.imageUrl||U.tiny)&&"photo",!te.colour.trim()&&"colour",Re&&!String(te.custom[Re.key]??"").trim()&&Re.label].filter(Boolean),Ht=(U,te)=>S(me=>{const Le={...me};return te?Le[U]=te:delete Le[U],Le});async function Dt(U,te){if(te){P.current[U.id]=te,y.current[U.id]=oe(U),p("photo"),u(null),Ht(U.id,"up");try{const{done:me}=await D_(U.id,te);p(""),me.then(()=>{Ht(U.id),delete P.current[U.id]}).catch(()=>Ht(U.id,"fail"))}catch(me){u(me),p(""),Ht(U.id,"fail")}}}async function Is(U,te){if(e==="admin"){const me=await n.loadPrices();await UR({edits:[{gid:U.id,rate:te}],existing:n.map,existingPrices:me}),await n.reload()}else await $e(Z($,"rateEdits",U.id),{rate:te,uid:t.uid,by:r||"",label:oe(U),at:pt()}),ke("rate.propose",`${U.id}=${te}`)}async function mn(){var Le;const U=fe;if(b(!0),u(null),Te(U).length)return;const te=ne.current.rate?D.rate.trim().replace(/,/g,""):"",me=Number(te);if(te!==""&&(!Number.isFinite(me)||me<0)){u(new Error("Enter a valid Rate, or leave it empty."));return}p("save");try{const at={custom:D.custom,checked:!0,needsPhoto:!1},St=D.colour.trim();St!==(U.colour||"")&&(at.colour=St,at.colourSrc="manual");const vt=o.findIndex(F=>F.id===U.id),wt=((Le=o[vt+1]||o[vt-1])==null?void 0:Le.id)||"";if(await $e(Z($,"groups",U.id),at,{merge:!0}),L(wt),ke("design.check",U.id),p(""),te!==""){p("rate");try{await Is(U,me)}catch(F){u(new Error(`Rate for "${oe(U)}" was not saved: ${F.message||F}`))}}}catch(at){u(at)}p("")}const br=Object.keys(R).filter(U=>R[U]==="fail"&&P.current[U]),xr=(U,te)=>O(me=>({...me,custom:{...me.custom,[U]:te}})),pn=U=>{var te;return[["photo",U.imageUrl||U.tiny],["colour",U.colour],...Re?[[Re.label,(te=U.custom)==null?void 0:te[Re.key]]]:[]]};return m.jsxs("div",{className:"space-y-3",children:[m.jsxs("div",{className:"flex gap-2 items-center flex-wrap",children:[[["flagged","To check"],["all","No photo yet"]].map(([U,te])=>m.jsx("button",{onClick:()=>{i(U),L("")},className:`px-3 py-1.5 rounded-full text-sm ${s===U?"bg-slate-900 text-white":"bg-white border border-slate-300"}`,children:te},U)),m.jsxs("span",{className:"text-sm text-slate-500",children:[o.length," design",o.length===1?"":"s"]})]}),m.jsx("p",{className:"text-sm text-slate-600",children:"New designs appear here when scanned. Check the details, add the photo, then press Save and next. One photo is shared by every size."}),m.jsx("p",{className:`text-xs ${Qe.includes("not be read")||Qe.includes("none")?"text-red-600":"text-slate-400"}`,children:Qe}),m.jsx(fn,{e:l}),d==="rate"&&m.jsx("p",{className:"text-sm text-amber-700",children:"Saving the Rate… you can keep working."}),br.length>0&&m.jsxs(je,{className:"!p-3 border-red-300 bg-red-50",children:[m.jsx("p",{className:"text-sm font-medium text-red-700",children:"Photo upload failed:"}),br.map(U=>m.jsxs("div",{className:"flex items-center gap-2 mt-1 text-sm",children:[m.jsx("span",{className:"flex-1",children:y.current[U]||U}),m.jsx("button",{className:qe,onClick:()=>Dt({id:U,brand:"",itemName:y.current[U]||U,style:""},P.current[U]),children:"Retry upload"})]},U))]}),m.jsxs("ul",{className:"space-y-2",children:[o.map(U=>{const te=[...new Set(n.sizesOf(U.id))],me=U.id===H,Le=DR(Mf(_e.get(U.id),I)),at=T.get(U.id);if(!me)return m.jsxs(je,{className:"!p-3 flex items-center gap-3",children:[U.tiny?m.jsx("img",{src:U.tiny,alt:"",className:"w-12 h-12 rounded-lg object-cover shrink-0"}):m.jsx("div",{className:"w-12 h-12 rounded-lg bg-slate-100 shrink-0"}),m.jsxs("div",{className:"min-w-0 flex-1",children:[m.jsx("div",{className:"font-medium leading-tight",children:U.itemName}),m.jsxs("div",{className:"text-xs text-slate-600",children:[U.brand,U.style?` · ${U.style}`:"",te.length?` · ${te.join(", ")}`:""]}),m.jsx("div",{className:"flex gap-1 mt-0.5 flex-wrap",children:pn(U).map(([F,W])=>m.jsxs(Kt,{tone:W?"green":"amber",children:[W?"✓":"–"," ",F]},F))})]}),m.jsx("button",{className:ce,onClick:()=>L(U.id),children:"Open"})]},U.id);const St=z?Te(U):[],vt=F=>St.includes(F)?"ring-2 ring-red-400":"",wt=U.imageUrl||U.thumbUrl||U.tiny;return m.jsxs(je,{className:"!p-3 border-slate-900",children:[m.jsxs("div",{className:"flex gap-3",children:[m.jsxs("div",{className:"w-32 shrink-0",children:[wt?m.jsx("img",{src:wt,alt:"",className:"w-32 h-32 rounded-xl object-cover bg-slate-100"}):m.jsx("div",{className:`w-32 h-32 rounded-xl bg-slate-100 text-slate-400 text-sm flex items-center justify-center ${vt("photo")}`,children:"no photo"}),m.jsxs("label",{className:`${wt?ce:qe} mt-2 block text-center cursor-pointer`,children:[d==="photo"?"Preparing…":wt?"Retake":"Take photo",m.jsx("input",{type:"file",accept:"image/*",capture:"environment",className:"hidden",disabled:!!d,onChange:F=>{Dt(U,F.target.files[0]),F.target.value=""}})]}),R[U.id]==="up"&&m.jsx("div",{className:"text-xs text-amber-700 mt-1 text-center",children:"Uploading…"})]}),m.jsxs("div",{className:"min-w-0 flex-1",children:[m.jsx("div",{className:"font-semibold text-lg leading-tight",children:U.itemName}),m.jsxs("div",{className:"text-sm text-slate-600",children:[U.brand,U.style?` · ${U.style}`:""]}),m.jsxs("div",{className:"text-xs text-slate-500",children:[te.length?`Sizes: ${te.join(", ")}`:"",U.lastLoc?` · at ${U.lastLoc}`:""]}),e==="admin"&&m.jsx("button",{className:"text-xs text-blue-700 underline",onClick:()=>E(U.id),children:"Edit name, brand, style or prices…"})]})]}),m.jsxs("div",{className:"grid gap-2 sm:grid-cols-2 mt-3",children:[m.jsxs("label",{className:"text-sm",children:["Rate (all sizes) ",m.jsxs("span",{className:"text-slate-500",children:["was ",Le]}),Le.includes("–")&&m.jsx("span",{className:"text-xs text-amber-700",children:" (sizes differ: saving sets all sizes to the box value)"}),at&&m.jsxs(m.Fragment,{children:[" ",m.jsxs(Kt,{tone:"amber",children:["pending ",Oo(at.rate),at.by?` by ${at.by}`:""]})]}),m.jsx("input",{className:he,inputMode:"decimal",placeholder:"Rate",value:D.rate,onChange:F=>{ne.current.rate=!0,O({...D,rate:F.target.value})}})]}),m.jsxs("label",{className:"text-sm",children:["Colour ",m.jsx(Gi,{label:D.colour}),m.jsx("input",{className:`${he} ${vt("colour")}`,list:"colour-names",placeholder:"from the photo, or type",value:D.colour,onChange:F=>{ne.current.colour=!0,O({...D,colour:F.target.value})}}),m.jsx("datalist",{id:"colour-names",children:P_.map(F=>m.jsx("option",{value:F},F))})]}),g.map(F=>m.jsxs("label",{className:"text-sm",children:[F.label,F.type==="dropdown"?m.jsxs("select",{className:`${he} ${vt(F.label)}`,value:D.custom[F.key]??"",onChange:W=>xr(F.key,W.target.value),children:[m.jsx("option",{value:"",children:"-"}),F.options.map(W=>m.jsx("option",{children:W},W))]}):m.jsx("input",{className:`${he} ${vt(F.label)}`,type:F.type==="number"?"number":"text",value:D.custom[F.key]??"",onChange:W=>xr(F.key,W.target.value)})]},F.key))]}),St.length>0&&m.jsxs("p",{className:"text-sm text-red-600 mt-2",children:["Still needed: ",St.join(", "),"."]}),m.jsxs("div",{className:"flex gap-2 mt-3",children:[m.jsx("button",{className:qe,disabled:d==="save"||d==="photo",onClick:mn,children:d==="save"?"Saving…":"Save and next"}),o.length>1&&m.jsx("button",{className:ce,onClick:()=>L((o[o.findIndex(F=>F.id===U.id)+1]||o[0]).id),children:"Skip"})]})]},U.id)}),!o.length&&m.jsx("p",{className:"text-sm text-slate-500",children:"Nothing waiting. 🎉 New designs will appear here when they are scanned."})]}),w&&m.jsx(j_,{gid:w,onClose:()=>E("")})]})}const KR={notStarted:"slate",inProgress:"amber",done:"green"};function WR(){const[n,e]=x.useState([]),[t,r]=x.useState(""),[s,i]=x.useState(null),[o,c]=x.useState(null);x.useEffect(()=>Gt(At(Ae($,"locations"),_s("sortOrder")),I=>e(I.docs.map(A=>({id:A.id,...A.data()}))),c),[]);const l=I=>async(...A)=>{try{c(null),await I(...A)}catch(T){c(T)}},u=l(async()=>{t.trim()&&(await Bi(Ae($,"locations"),{name:t.trim(),active:!0,sortOrder:Date.now(),status:"notStarted",claimedBy:""}),ke("location.add",t.trim()),r(""))}),d=l(async()=>{s.name.trim()&&(await $t(Z($,"locations",s.id),{name:s.name.trim()}),ke("location.rename",s.name.trim()),i(null))}),p=l(I=>$t(Z($,"locations",I.id),{active:!I.active})),g=l(async I=>{window.confirm(`Reset status of "${I.name}" to not started?`)&&(await $t(Z($,"locations",I.id),{status:"notStarted",claimedBy:""}),ke("location.reset",I.name))}),v=l(async(I,A)=>{const T=n[I],N=n[A];if(!N)return;const M=qi($);M.update(Z($,"locations",T.id),{sortOrder:N.sortOrder}),M.update(Z($,"locations",N.id),{sortOrder:T.sortOrder}),await M.commit()});return m.jsxs(je,{children:[m.jsx("h2",{className:"text-lg font-semibold mb-3",children:"Locations"}),m.jsxs("form",{className:"flex gap-2 mb-4",onSubmit:I=>{I.preventDefault(),u()},children:[m.jsx("input",{className:he,placeholder:"New location (e.g. Rack A, Godown)",value:t,onChange:I=>r(I.target.value)}),m.jsx("button",{className:qe,children:"Add"})]}),m.jsxs("ul",{className:"divide-y divide-slate-100",children:[n.map((I,A)=>m.jsx("li",{className:"py-2 flex items-center gap-2 flex-wrap",children:(s==null?void 0:s.id)===I.id?m.jsxs(m.Fragment,{children:[m.jsx("input",{className:`${he} max-w-xs`,value:s.name,onChange:T=>i({...s,name:T.target.value})}),m.jsx("button",{className:qe,onClick:d,children:"Save"}),m.jsx("button",{className:ce,onClick:()=>i(null),children:"Cancel"})]}):m.jsxs(m.Fragment,{children:[m.jsx("span",{className:`font-medium ${I.active?"":"text-slate-400 line-through"}`,children:I.name}),m.jsxs(Kt,{tone:KR[I.status],children:[I.status,I.claimedBy?` · ${I.claimedBy}`:""]}),m.jsxs("span",{className:"ml-auto flex gap-1",children:[m.jsx("button",{className:ce,onClick:()=>v(A,A-1),disabled:A===0,children:"↑"}),m.jsx("button",{className:ce,onClick:()=>v(A,A+1),disabled:A===n.length-1,children:"↓"}),m.jsx("button",{className:ce,onClick:()=>i({id:I.id,name:I.name}),children:"Rename"}),m.jsx("button",{className:ce,onClick:()=>g(I),children:"Reset"}),m.jsx("button",{className:ce,onClick:()=>p(I),children:I.active?"Disable":"Enable"})]})]})},I.id)),!n.length&&m.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No locations yet."})]}),m.jsx(fn,{e:o})]})}async function HR(n){const e="counts:"+n,t=await I_(e)||{last:0,docs:{}},r=Ae($,"sessions",n,"counts"),s=await rn(t.last?At(r,cn("u",">=",Pe.fromMillis(t.last))):r);let i=t.last;return s.forEach(o=>{var u,d;const c=o.data();t.docs[o.id]=[c.barcode,c.locationId,c.qty||0];const l=((d=(u=c.u)==null?void 0:u.toMillis)==null?void 0:d.call(u))||0;l>i&&(i=l)}),t.last=i,await E_(e,t),Object.values(t.docs).map(([o,c,l])=>({barcode:o,locationId:c,qty:l})).filter(o=>o.qty>0)}const QR=n=>n!=null&&n.toDate?n.toDate().toLocaleString("en-IN"):"";function JR(){const[n,e]=x.useState([]),[t,r]=x.useState(""),[s,i]=x.useState(null),o=ys();x.useEffect(()=>Gt(At(Ae($,"sessions"),_s("createdAt","desc")),p=>e(p.docs.map(g=>({id:g.id,...g.data()}))),i),[]);const c=p=>async(...g)=>{try{i(null),await p(...g)}catch(v){i(v)}},l=c(async()=>{t.trim()&&(await Bi(Ae($,"sessions"),{name:t.trim(),status:"open",createdAt:pt(),closedAt:null,totals:null}),ke("session.create",t.trim()),r(""))}),u=c(async p=>{if(!window.confirm(`Close "${p.name}"? Nobody can scan into it afterwards.`))return;await $t(Z($,"sessions",p.id),{status:"closed",closedAt:pt()}),ke("session.close",p.name);const[g,v]=await Promise.all([HR(p.id),o.loadPrices()]),I=qR(BR(g,{lookup:o.lookup,prices:v,locName:()=>""}));await $t(Z($,"sessions",p.id),{totals:I})}),d=c(async p=>{window.confirm(`Reopen "${p.name}"?`)&&(await $t(Z($,"sessions",p.id),{status:"open",closedAt:null}),ke("session.reopen",p.name))});return m.jsxs(je,{children:[m.jsx("h2",{className:"text-lg font-semibold mb-3",children:"Stock-take sessions"}),m.jsx("p",{className:"text-sm text-slate-600 mb-3",children:"One session can cover many locations. Staff can only scan into open sessions."}),m.jsxs("form",{className:"flex gap-2 mb-4",onSubmit:p=>{p.preventDefault(),l()},children:[m.jsx("input",{className:he,placeholder:"New session (e.g. Dec 2026 full count)",value:t,onChange:p=>r(p.target.value)}),m.jsx("button",{className:qe,children:"Create"})]}),m.jsxs("ul",{className:"divide-y divide-slate-100",children:[n.map(p=>m.jsxs("li",{className:"py-2 flex items-center gap-2 flex-wrap",children:[m.jsx("span",{className:"font-medium",children:p.name}),m.jsx(Kt,{tone:p.status==="open"?"green":"slate",children:p.status}),m.jsx("span",{className:"text-xs text-slate-500",children:QR(p.createdAt)}),p.totals&&m.jsxs("span",{className:"text-xs text-slate-600",children:[p.totals.pieces," pcs · ₹",Math.round(p.totals.cost).toLocaleString("en-IN")]}),m.jsx("span",{className:"ml-auto",children:p.status==="open"?m.jsx("button",{className:ce,onClick:()=>u(p),children:"Close"}):m.jsx("button",{className:ce,onClick:()=>d(p),children:"Reopen"})})]},p.id)),!n.length&&m.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No sessions yet."})]}),m.jsx(fn,{e:s})]})}const Ff=Z($,"settings","customFields"),Uf=8;function YR(){const[n,e]=x.useState([]),[t,r]=x.useState(null),[s,i]=x.useState(!1);x.useEffect(()=>{ot(Ff).then(d=>{var p;return e(((p=d.data())==null?void 0:p.fields)||[])}).catch(r)},[]);const o=(d,p)=>{i(!1),e(n.map((g,v)=>v===d?{...g,...p}:g))},c=()=>{i(!1),e([...n,{label:"",type:"text",scope:"group",options:""}])},l=d=>{i(!1),e(n.filter((p,g)=>g!==d))},u=async()=>{try{r(null);const d=n.filter(g=>g.label.trim()).map(g=>({key:cl(g.label).replace(/-/g,"_"),label:g.label.trim(),type:g.type,scope:"group",options:g.type==="dropdown"?String(g.options).split(",").map(v=>v.trim()).filter(Boolean):[]})),p=d.map(g=>g.key);if(new Set(p).size!==p.length)throw new Error("Two fields have the same name.");await $e(Ff,{fields:d}),ke("fields.save",d.map(g=>g.label).join(", ")),e(d.map(g=>({...g,options:g.options.join(", ")}))),i(!0)}catch(d){r(d)}};return m.jsxs(je,{children:[m.jsx("h2",{className:"text-lg font-semibold",children:"Custom fields"}),m.jsxs("p",{className:"text-sm text-slate-600 mb-3",children:["Up to ",Uf,". Values are shared by all sizes of a design and are filled in under Setup > Designs."]}),m.jsxs("div",{className:"space-y-2",children:[n.map((d,p)=>m.jsxs("div",{className:"flex gap-2 flex-wrap items-center",children:[m.jsx("input",{className:`${he} max-w-[11rem]`,placeholder:"Label",value:d.label,onChange:g=>o(p,{label:g.target.value})}),m.jsxs("select",{className:`${he} max-w-[8rem]`,value:d.type,onChange:g=>o(p,{type:g.target.value}),children:[m.jsx("option",{value:"text",children:"Text"}),m.jsx("option",{value:"number",children:"Number"}),m.jsx("option",{value:"dropdown",children:"Dropdown"})]}),d.type==="dropdown"&&m.jsx("input",{className:`${he} max-w-xs`,placeholder:"Options, comma separated",value:d.options,onChange:g=>o(p,{options:g.target.value})}),m.jsx("button",{className:al,onClick:()=>l(p),children:"Remove"})]},p)),!n.length&&m.jsx("p",{className:"text-sm text-slate-500",children:"No custom fields yet."})]}),m.jsxs("div",{className:"flex gap-2 mt-4 items-center",children:[m.jsx("button",{className:ce,onClick:c,disabled:n.length>=Uf,children:"Add field"}),m.jsx("button",{className:qe,onClick:u,children:"Save"}),s&&m.jsx("span",{className:"text-sm text-green-700",children:"Saved"})]}),m.jsx(fn,{e:t})]})}const Mo=Z($,"meta","staffList"),vo=async()=>{var n;return((n=(await ot(Mo)).data())==null?void 0:n.list)||[]};async function Bf(n,e,t){const r=Fw().find(o=>o.name==="sec")||ml(__,"sec"),s=Xm(r),i=await zI(s,v_(n,e),t);return await Gs(s),i.user.uid}const $f=n=>/^\d{6}$/.test(n||"");function XR(){const[n,e]=x.useState([]),[t,r]=x.useState(""),[s,i]=x.useState(""),[o,c]=x.useState(!1),[l,u]=x.useState(null),d=()=>vo().then(e).catch(u);x.useEffect(()=>{d()},[]);const p=async A=>{c(!0),u(null);try{await A(),await d()}catch(T){u(T.code==="auth/email-already-in-use"?new Error("That staff login already exists."):T)}c(!1)},g=()=>p(async()=>{if(!t.trim()||!$f(s))throw new Error("Enter a name and a 6-digit PIN.");const A=await vo();let T=cl(t)||"staff",N=1;for(;A.some(L=>L.id===T);)T=`${cl(t)}-${++N}`;const M=await Bf(T,1,s);await $e(Z($,"staff",M),{name:t.trim(),id:T,ver:1,active:!0,createdAt:pt()}),await $e(Mo,{list:[...A,{id:T,name:t.trim(),ver:1,uid:M,active:!0}]}),ke("staff.add",t.trim()),r(""),i("")}),v=A=>p(async()=>{const T=await vo();await $t(Z($,"staff",A.uid),{active:!A.active}),await $e(Mo,{list:T.map(N=>N.uid===A.uid?{...N,active:!N.active}:N)}),ke(A.active?"staff.disable":"staff.enable",A.name)}),I=A=>p(async()=>{const T=window.prompt(`New 6-digit PIN for ${A.name}`);if(T===null)return;if(!$f(T))throw new Error("PIN must be exactly 6 digits.");const N=await vo(),M=A.ver+1,L=await Bf(A.id,M,T);await $t(Z($,"staff",A.uid),{active:!1}),await $e(Z($,"staff",L),{name:A.name,id:A.id,ver:M,active:!0,createdAt:pt()}),await $e(Mo,{list:N.map(D=>D.id===A.id?{...D,ver:M,uid:L,active:!0}:D)}),ke("staff.resetPin",A.name)});return m.jsxs(je,{children:[m.jsx("h2",{className:"text-lg font-semibold mb-3",children:"Staff"}),m.jsxs("form",{className:"flex gap-2 mb-4 flex-wrap",onSubmit:A=>{A.preventDefault(),g()},children:[m.jsx("input",{className:`${he} max-w-xs`,placeholder:"Name",value:t,onChange:A=>r(A.target.value)}),m.jsx("input",{className:`${he} max-w-[10rem]`,inputMode:"numeric",maxLength:6,placeholder:"6-digit PIN",value:s,onChange:A=>i(A.target.value.replace(/\D/g,""))}),m.jsx("button",{className:qe,disabled:o,children:"Add staff"})]}),m.jsxs("ul",{className:"divide-y divide-slate-100",children:[n.map(A=>m.jsxs("li",{className:"py-2 flex items-center gap-2 flex-wrap",children:[m.jsx("span",{className:`font-medium ${A.active?"":"text-slate-400 line-through"}`,children:A.name}),m.jsx(Kt,{tone:A.active?"green":"slate",children:A.active?"active":"disabled"}),m.jsxs("span",{className:"ml-auto flex gap-1",children:[m.jsx("button",{className:ce,disabled:o,onClick:()=>I(A),children:"Reset PIN"}),m.jsx("button",{className:ce,disabled:o,onClick:()=>v(A),children:A.active?"Disable":"Enable"})]})]},A.id)),!n.length&&m.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No staff yet."})]}),m.jsx(fn,{e:l})]})}function ZR(){const[n,e]=x.useState([]),[t,r]=x.useState(null);return x.useEffect(()=>Gt(At(Ae($,"auditLog"),_s("at","desc"),oa(100)),s=>e(s.docs.map(i=>({id:i.id,...i.data()}))),r),[]),m.jsxs(je,{children:[m.jsxs("h2",{className:"text-lg font-semibold mb-3",children:["Audit log ",m.jsx("span",{className:"text-sm font-normal text-slate-500",children:"(last 100)"})]}),m.jsxs("div",{className:"overflow-x-auto",children:[m.jsxs("table",{className:"w-full text-sm",children:[m.jsx("thead",{children:m.jsxs("tr",{className:"text-left text-slate-500",children:[m.jsx("th",{className:"py-1 pr-3",children:"When"}),m.jsx("th",{className:"pr-3",children:"Who"}),m.jsx("th",{className:"pr-3",children:"Action"}),m.jsx("th",{children:"Details"})]})}),m.jsx("tbody",{children:n.map(s=>{var i;return m.jsxs("tr",{className:"border-t border-slate-100",children:[m.jsx("td",{className:"py-1 pr-3 whitespace-nowrap",children:(i=s.at)!=null&&i.toDate?s.at.toDate().toLocaleString("en-IN"):""}),m.jsx("td",{className:"pr-3",children:s.name}),m.jsx("td",{className:"pr-3 font-mono text-xs",children:s.action}),m.jsx("td",{children:s.details})]},s.id)})})]}),!n.length&&m.jsx("p",{className:"text-sm text-slate-500 py-2",children:"Nothing logged yet."})]}),m.jsx(fn,{e:t})]})}function eS({gid:n,size:e=48}){const t=k_(n),r={width:e,height:e},s=(t==null?void 0:t.thumbUrl)||(t==null?void 0:t.imageUrl)||(t==null?void 0:t.tiny);return s?m.jsx("img",{src:s,alt:"",style:r,className:"rounded-lg object-cover bg-slate-100 shrink-0",loading:"lazy"}):m.jsx("div",{style:r,className:"rounded-lg bg-slate-100 text-slate-400 text-[10px] flex items-center justify-center shrink-0 text-center leading-tight",children:"no photo"})}const yc=n=>`${n.brand} · ${n.name}${n.style?" · "+n.style:""}`;function tS(){const n=ys(),[e,t]=x.useState(""),[r,s]=x.useState([]),[i,o]=x.useState(null),[c,l]=x.useState({}),[u,d]=x.useState(null),[p,g]=x.useState(""),[v,I]=x.useState(""),[A,T]=x.useState(null),[N,M]=x.useState(0),[L,D]=x.useState(""),[O,z]=x.useState(null),[b,w]=x.useState("");x.useEffect(()=>{ot(Z($,"settings","customFields")).then(H=>{var J;return s(((J=H.data())==null?void 0:J.fields)||[])}).catch(()=>{})},[]);const E=H=>J=>`${J.brand} ${J.name} ${J.style}`.toLowerCase().includes(H.trim().toLowerCase()),R=x.useMemo(()=>n.designs.filter(E(e)).filter(H=>!b||(O==null?void 0:O.get(H.gid))===b).slice(0,40),[n.designs,e,b,O]),S=x.useMemo(()=>{const H=new Map;return O==null||O.forEach(J=>H.set(J,(H.get(J)||0)+1)),[...H].sort((J,oe)=>oe[1]-J[1])},[O]),P=x.useMemo(()=>p.trim()?n.designs.filter(E(p)).slice(0,8):[],[n.designs,p]),y=H=>async(...J)=>{T(null);try{await H(...J)}catch(oe){T(oe),I("")}},ne=y(async()=>{const H=await rn(At(Ae($,"groups"),cn("colour","!=","")));z(new Map(H.docs.map(J=>[J.id,J.data().colour])))}),_e=y(async(H,J)=>{J&&(I(H),await V_(H,J),ke("design.photo",H),I(""),M(oe=>oe+1))}),Qe=y(async H=>{var oe;const J=await ot(Z($,"groups",H));l(((oe=J.data())==null?void 0:oe.custom)||{}),o(H)}),ye=y(async()=>{await $e(Z($,"groups",i),{custom:c},{merge:!0}),N_(i),ke("design.fields",i),o(null)}),fe=y(async H=>{if(!window.confirm(`Merge "${u}" into "${H}"? All its barcodes move to the target design.`))return;I("merge");const J=await jR({src:u,tgt:H,existing:n.map});await n.reload(),d(null),g(""),I(""),M(oe=>oe+1),window.alert(`${J} barcode(s) moved.`)});return m.jsxs(je,{children:[m.jsx("h2",{className:"text-lg font-semibold",children:"Designs"}),m.jsx("p",{className:"text-sm text-slate-600 mb-3",children:'Replace a photo, fill custom fields, or merge duplicate designs (for example "EV" and "E V"). Showing the first 40 matches.'}),m.jsx("input",{className:he,placeholder:"Search brand, item name or style…",value:e,onChange:H=>t(H.target.value)}),m.jsxs("div",{className:"flex flex-wrap gap-1.5 mt-2 items-center",children:[m.jsx("button",{className:ce,onClick:ne,children:O?"Refresh colours":"Filter by colour"}),O&&!S.length&&m.jsx("span",{className:"text-sm text-slate-500",children:"No colours found yet. They are detected when a photo is uploaded."}),S.map(([H,J])=>m.jsxs("button",{onClick:()=>w(b===H?"":H),className:`px-2 py-1 rounded-full text-sm border ${b===H?"bg-slate-900 text-white border-slate-900":"bg-white border-slate-300"}`,children:[m.jsx(Gi,{label:H})," ",m.jsx("span",{className:b===H?"text-white":"text-slate-500",children:J})]},H))]}),m.jsx(fn,{e:A}),m.jsxs("ul",{className:"divide-y divide-slate-100 mt-2",children:[R.map(H=>m.jsxs("li",{className:"py-2",children:[m.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[m.jsx(eS,{gid:H.gid,size:56}),m.jsxs("div",{className:"min-w-0 flex-1",children:[m.jsx("div",{className:"font-medium",children:yc(H)}),m.jsxs("div",{className:"text-xs text-slate-500",children:[[...new Set(H.sizes)].join(", ")||"no sizes"," ",m.jsx(bR,{gid:H.gid})]})]}),m.jsxs("label",{className:`${ce} cursor-pointer`,children:[v===H.gid?"Uploading…":"Photo",m.jsx("input",{type:"file",accept:"image/*",capture:"environment",className:"hidden",onChange:J=>{_e(H.gid,J.target.files[0]),J.target.value=""}})]}),m.jsx("button",{className:ce,onClick:()=>D(H.gid),children:"Details"}),r.length>0&&m.jsx("button",{className:ce,onClick:()=>Qe(H.gid),children:"Fields"}),m.jsx("button",{className:ce,onClick:()=>{d(H.gid),g("")},children:"Merge…"})]}),i===H.gid&&m.jsxs("div",{className:"mt-2 p-3 rounded-lg bg-slate-50 grid gap-2 sm:grid-cols-2",children:[r.map(J=>m.jsxs("label",{className:"text-sm",children:[J.label,J.type==="dropdown"?m.jsxs("select",{className:he,value:c[J.key]??"",onChange:oe=>l({...c,[J.key]:oe.target.value}),children:[m.jsx("option",{value:"",children:"-"}),J.options.map(oe=>m.jsx("option",{children:oe},oe))]}):m.jsx("input",{className:he,type:J.type==="number"?"number":"text",value:c[J.key]??"",onChange:oe=>l({...c,[J.key]:oe.target.value})})]},J.key)),m.jsxs("div",{className:"flex gap-2",children:[m.jsx("button",{className:qe,onClick:ye,children:"Save"}),m.jsx("button",{className:ce,onClick:()=>o(null),children:"Cancel"})]})]}),u===H.gid&&m.jsxs("div",{className:"mt-2 p-3 rounded-lg bg-amber-50 border border-amber-200",children:[m.jsxs("p",{className:"text-sm mb-2",children:["Merge ",m.jsx("b",{children:yc(H)})," into which design? (This one disappears; the target keeps its photo, or inherits this one's if it has none.)"]}),m.jsx("input",{className:he,placeholder:"Search target design…",value:p,onChange:J=>g(J.target.value),autoFocus:!0}),m.jsx("ul",{className:"mt-1",children:P.filter(J=>J.gid!==H.gid).map(J=>m.jsxs("li",{className:"py-1 flex items-center gap-2",children:[m.jsx("span",{className:"text-sm flex-1",children:yc(J)}),m.jsx("button",{className:qe,disabled:v==="merge",onClick:()=>fe(J.gid),children:"Merge into this"})]},J.gid))}),m.jsx("button",{className:`${ce} mt-2`,onClick:()=>d(null),children:"Cancel"})]})]},H.gid+N)),!R.length&&m.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No designs found."})]}),L&&m.jsx(j_,{gid:L,onClose:()=>{D(""),M(H=>H+1)}})]})}const nS=x.lazy(()=>Gr(()=>import("./reports-2ae09671.js"),__vite__mapDeps([5,3,4,6]))),rS=x.lazy(()=>Gr(()=>import("./import-1d2f9b9c.js"),__vite__mapDeps([7,3,4,6]))),sS=x.lazy(()=>Gr(()=>import("./backup-b65c0c44.js"),__vite__mapDeps([8,3,4,6])));function iS(){const{role:n,name:e,logout:t}=Wn(),r=[["/scan","Scan"],["/photos","Photos"],...n==="admin"?[["/reports","Reports"],["/import","Import"],["/setup","Setup"]]:[]];return m.jsxs("div",{className:"min-h-screen pb-20 print:pb-0",children:[m.jsxs("header",{className:"flex items-center justify-between px-3 py-2 bg-slate-900 text-white print:hidden",children:[m.jsx("div",{className:"font-semibold",children:"Stock Taking"}),m.jsxs("div",{className:"flex items-center gap-2 text-sm",children:[m.jsx("span",{children:e}),m.jsx(Kt,{tone:n==="admin"?"amber":"green",children:n}),m.jsx("button",{onClick:t,className:"underline",children:"Logout"})]})]}),m.jsxs("main",{className:"p-3 max-w-5xl mx-auto",children:[m.jsx(x.Suspense,{fallback:m.jsx("div",{className:"p-4 text-slate-500",children:"Loading…"}),children:m.jsx(nm,{})}),m.jsx("div",{className:"text-center mt-6 print:hidden",children:m.jsx(qf,{})})]}),m.jsx("nav",{className:"fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 flex print:hidden",children:r.map(([s,i])=>m.jsx(sm,{to:s,className:({isActive:o})=>`flex-1 text-center py-3 text-sm font-medium ${o?"text-slate-900 border-t-2 border-slate-900":"text-slate-500"}`,children:i},s))})]})}const vc=({children:n})=>Wn().role==="admin"?n:m.jsx(Ec,{to:"/scan",replace:!0});function oS(){const{loading:n,user:e}=Wn();return n?m.jsx("div",{className:"p-6 text-slate-500",children:"Loading…"}):e?m.jsx(nv,{children:m.jsxs(nt,{element:m.jsx(iS,{}),children:[m.jsx(nt,{path:"/scan",element:m.jsx(CR,{})}),m.jsx(nt,{path:"/photos",element:m.jsx(GR,{})}),m.jsx(nt,{path:"/reports",element:m.jsx(vc,{children:m.jsx(nS,{})})}),m.jsx(nt,{path:"/import",element:m.jsx(vc,{children:m.jsx(rS,{})})}),m.jsxs(nt,{path:"/setup",element:m.jsx(vc,{children:m.jsx(iR,{})}),children:[m.jsx(nt,{index:!0,element:m.jsx(Ec,{to:"locations",replace:!0})}),m.jsx(nt,{path:"locations",element:m.jsx(WR,{})}),m.jsx(nt,{path:"sessions",element:m.jsx(JR,{})}),m.jsx(nt,{path:"designs",element:m.jsx(tS,{})}),m.jsx(nt,{path:"fields",element:m.jsx(YR,{})}),m.jsx(nt,{path:"staff",element:m.jsx(XR,{})}),m.jsx(nt,{path:"audit",element:m.jsx(ZR,{})}),m.jsx(nt,{path:"backup",element:m.jsx(sS,{})})]}),m.jsx(nt,{path:"*",element:m.jsx(Ec,{to:"/scan",replace:!0})})]})}):m.jsx(rR,{})}function aS(){return m.jsx(uv,{children:m.jsx(ZA,{children:m.jsx(nR,{children:m.jsx(oS,{})})})})}const ES=Object.freeze(Object.defineProperty({__proto__:null,default:aS},Symbol.toStringTag,{value:"Module"}));export{mS as A,Kt as B,je as C,pS as D,fn as E,_S as F,aR as G,L_ as H,qR as I,vS as J,wS as K,dS as L,cn as M,yS as N,IS as O,j_ as P,ES as Q,eS as T,al as a,qe as b,Ae as c,$ as d,ke as e,BR as f,rn as g,O_ as h,he as i,Gt as j,DR as k,HR as l,b_ as m,Mf as n,_s as o,Oo as p,At as q,gS as r,ce as s,UR as t,ys as u,Tu as v,Z as w,oa as x,fS as y,ot as z};
