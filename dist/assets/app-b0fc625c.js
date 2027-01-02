const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/heic2any-11772c3b.js","assets/index-aa40d5ad.js","assets/index-5bd4b55a.css","assets/esm-f6718664.js","assets/esm-db8eec43.js","assets/browser-c9181cbf.js","assets/reports-8d5eb329.js","assets/xl-4397c461.js","assets/import-8f93902d.js","assets/backup-177e4eff.js"])))=>i.map(i=>d[i]);
import{j as f,a as Iy,r as E,R as Ey,_ as Rr}from"./index-aa40d5ad.js";function Zf({className:n=""}){return f.jsxs("span",{className:`text-xs text-slate-400 ${n}`,children:["v","1.41"," · ","2 Jan 2027, 2:26 pm"]})}Iy();/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function vi(){return vi=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(n[r]=t[r])}return n},vi.apply(null,arguments)}var $n;(function(n){n.Pop="POP",n.Push="PUSH",n.Replace="REPLACE"})($n||($n={}));const Lh="popstate";function Ty(n){n===void 0&&(n={});function e(r,s){let{pathname:i,search:o,hash:c}=r.location;return kc("",{pathname:i,search:o,hash:c},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function t(r,s){return typeof s=="string"?s:Wo(s)}return xy(e,t,null,n)}function je(n,e){if(n===!1||n===null||typeof n>"u")throw new Error(e)}function em(n,e){if(!n){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function by(){return Math.random().toString(36).substr(2,8)}function jh(n,e){return{usr:n.state,key:n.key,idx:e}}function kc(n,e,t,r){return t===void 0&&(t=null),vi({pathname:typeof n=="string"?n:n.pathname,search:"",hash:""},typeof e=="string"?xs(e):e,{state:t,key:e&&e.key||r||by()})}function Wo(n){let{pathname:e="/",search:t="",hash:r=""}=n;return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),r&&r!=="#"&&(e+=r.charAt(0)==="#"?r:"#"+r),e}function xs(n){let e={};if(n){let t=n.indexOf("#");t>=0&&(e.hash=n.substr(t),n=n.substr(0,t));let r=n.indexOf("?");r>=0&&(e.search=n.substr(r),n=n.substr(0,r)),n&&(e.pathname=n)}return e}function xy(n,e,t,r){r===void 0&&(r={});let{window:s=document.defaultView,v5Compat:i=!1}=r,o=s.history,c=$n.Pop,l=null,u=d();u==null&&(u=0,o.replaceState(vi({},o.state,{idx:u}),""));function d(){return(o.state||{idx:null}).idx}function m(){c=$n.Pop;let T=d(),N=T==null?null:T-u;u=T,l&&l({action:c,location:x.location,delta:N})}function g(T,N){c=$n.Push;let U=kc(x.location,T,N);u=d()+1;let F=jh(U,u),O=x.createHref(U);try{o.pushState(F,"",O)}catch(V){if(V instanceof DOMException&&V.name==="DataCloneError")throw V;s.location.assign(O)}i&&l&&l({action:c,location:x.location,delta:1})}function _(T,N){c=$n.Replace;let U=kc(x.location,T,N);u=d();let F=jh(U,u),O=x.createHref(U);o.replaceState(F,"",O),i&&l&&l({action:c,location:x.location,delta:0})}function v(T){let N=s.location.origin!=="null"?s.location.origin:s.location.href,U=typeof T=="string"?T:Wo(T);return U=U.replace(/ $/,"%20"),je(N,"No window.location.(origin|href) available to create URL for href: "+U),new URL(U,N)}let x={get action(){return c},get location(){return n(s,o)},listen(T){if(l)throw new Error("A history only accepts one active listener");return s.addEventListener(Lh,m),l=T,()=>{s.removeEventListener(Lh,m),l=null}},createHref(T){return e(s,T)},createURL:v,encodeLocation(T){let N=v(T);return{pathname:N.pathname,search:N.search,hash:N.hash}},push:g,replace:_,go(T){return o.go(T)}};return x}var Fh;(function(n){n.data="data",n.deferred="deferred",n.redirect="redirect",n.error="error"})(Fh||(Fh={}));function Ay(n,e,t){return t===void 0&&(t="/"),Sy(n,e,t)}function Sy(n,e,t,r){let s=typeof e=="string"?xs(e):e,i=us(s.pathname||"/",t);if(i==null)return null;let o=tm(n);Ry(o);let c=null,l=Fy(i);for(let u=0;c==null&&u<o.length;++u)c=Ly(o[u],l);return c}function tm(n,e,t,r){e===void 0&&(e=[]),t===void 0&&(t=[]),r===void 0&&(r="");let s=(i,o,c)=>{let l={relativePath:c===void 0?i.path||"":c,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};l.relativePath.startsWith("/")&&(je(l.relativePath.startsWith(r),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(r.length));let u=zn([r,l.relativePath]),d=t.concat(l);i.children&&i.children.length>0&&(je(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),tm(i.children,e,d,u)),!(i.path==null&&!i.index)&&e.push({path:u,score:Oy(u,i.index),routesMeta:d})};return n.forEach((i,o)=>{var c;if(i.path===""||!((c=i.path)!=null&&c.includes("?")))s(i,o);else for(let l of nm(i.path))s(i,o,l)}),e}function nm(n){let e=n.split("/");if(e.length===0)return[];let[t,...r]=e,s=t.endsWith("?"),i=t.replace(/\?$/,"");if(r.length===0)return s?[i,""]:[i];let o=nm(r.join("/")),c=[];return c.push(...o.map(l=>l===""?i:[i,l].join("/"))),s&&c.push(...o),c.map(l=>n.startsWith("/")&&l===""?"/":l)}function Ry(n){n.sort((e,t)=>e.score!==t.score?t.score-e.score:My(e.routesMeta.map(r=>r.childrenIndex),t.routesMeta.map(r=>r.childrenIndex)))}const Py=/^:[\w-]+$/,Cy=3,Ny=2,ky=1,Dy=10,Vy=-2,Uh=n=>n==="*";function Oy(n,e){let t=n.split("/"),r=t.length;return t.some(Uh)&&(r+=Vy),e&&(r+=Ny),t.filter(s=>!Uh(s)).reduce((s,i)=>s+(Py.test(i)?Cy:i===""?ky:Dy),r)}function My(n,e){return n.length===e.length&&n.slice(0,-1).every((r,s)=>r===e[s])?n[n.length-1]-e[e.length-1]:0}function Ly(n,e,t){let{routesMeta:r}=n,s={},i="/",o=[];for(let c=0;c<r.length;++c){let l=r[c],u=c===r.length-1,d=i==="/"?e:e.slice(i.length)||"/",m=Dc({path:l.relativePath,caseSensitive:l.caseSensitive,end:u},d),g=l.route;if(!m)return null;Object.assign(s,m.params),o.push({params:s,pathname:zn([i,m.pathname]),pathnameBase:$y(zn([i,m.pathnameBase])),route:g}),m.pathnameBase!=="/"&&(i=zn([i,m.pathnameBase]))}return o}function Dc(n,e){typeof n=="string"&&(n={path:n,caseSensitive:!1,end:!0});let[t,r]=jy(n.path,n.caseSensitive,n.end),s=e.match(t);if(!s)return null;let i=s[0],o=i.replace(/(.)\/+$/,"$1"),c=s.slice(1);return{params:r.reduce((u,d,m)=>{let{paramName:g,isOptional:_}=d;if(g==="*"){let x=c[m]||"";o=i.slice(0,i.length-x.length).replace(/(.)\/+$/,"$1")}const v=c[m];return _&&!v?u[g]=void 0:u[g]=(v||"").replace(/%2F/g,"/"),u},{}),pathname:i,pathnameBase:o,pattern:n}}function jy(n,e,t){e===void 0&&(e=!1),t===void 0&&(t=!0),em(n==="*"||!n.endsWith("*")||n.endsWith("/*"),'Route path "'+n+'" will be treated as if it were '+('"'+n.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+n.replace(/\*$/,"/*")+'".'));let r=[],s="^"+n.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,c,l)=>(r.push({paramName:c,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return n.endsWith("*")?(r.push({paramName:"*"}),s+=n==="*"||n==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?s+="\\/*$":n!==""&&n!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,e?void 0:"i"),r]}function Fy(n){try{return n.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return em(!1,'The URL path "'+n+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),n}}function us(n,e){if(e==="/")return n;if(!n.toLowerCase().startsWith(e.toLowerCase()))return null;let t=e.endsWith("/")?e.length-1:e.length,r=n.charAt(t);return r&&r!=="/"?null:n.slice(t)||"/"}function Uy(n,e){e===void 0&&(e="/");let{pathname:t,search:r="",hash:s=""}=typeof n=="string"?xs(n):n,i;return t?(t=rm(t),t.startsWith("/")?i=Bh(t.substring(1),"/"):i=Bh(t,e)):i=e,{pathname:i,search:qy(r),hash:zy(s)}}function Bh(n,e){let t=e.replace(/\/+$/,"").split("/");return n.split("/").forEach(s=>{s===".."?t.length>1&&t.pop():s!=="."&&t.push(s)}),t.length>1?t.join("/"):"/"}function ac(n,e,t,r){return"Cannot include a '"+n+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function By(n){return n.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function El(n,e){let t=By(n);return e?t.map((r,s)=>s===t.length-1?r.pathname:r.pathnameBase):t.map(r=>r.pathnameBase)}function Tl(n,e,t,r){r===void 0&&(r=!1);let s;typeof n=="string"?s=xs(n):(s=vi({},n),je(!s.pathname||!s.pathname.includes("?"),ac("?","pathname","search",s)),je(!s.pathname||!s.pathname.includes("#"),ac("#","pathname","hash",s)),je(!s.search||!s.search.includes("#"),ac("#","search","hash",s)));let i=n===""||s.pathname==="",o=i?"/":s.pathname,c;if(o==null)c=t;else{let m=e.length-1;if(!r&&o.startsWith("..")){let g=o.split("/");for(;g[0]==="..";)g.shift(),m-=1;s.pathname=g.join("/")}c=m>=0?e[m]:"/"}let l=Uy(s,c),u=o&&o!=="/"&&o.endsWith("/"),d=(i||o===".")&&t.endsWith("/");return!l.pathname.endsWith("/")&&(u||d)&&(l.pathname+="/"),l}const rm=n=>n.replace(/\/\/+/g,"/"),zn=n=>rm(n.join("/")),$y=n=>n.replace(/\/+$/,"").replace(/^\/*/,"/"),qy=n=>!n||n==="?"?"":n.startsWith("?")?n:"?"+n,zy=n=>!n||n==="#"?"":n.startsWith("#")?n:"#"+n;function Gy(n){return n!=null&&typeof n.status=="number"&&typeof n.statusText=="string"&&typeof n.internal=="boolean"&&"data"in n}const sm=["post","put","patch","delete"];new Set(sm);const Ky=["get",...sm];new Set(Ky);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function wi(){return wi=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(n[r]=t[r])}return n},wi.apply(null,arguments)}const _a=E.createContext(null),im=E.createContext(null),In=E.createContext(null),ya=E.createContext(null),En=E.createContext({outlet:null,matches:[],isDataRoute:!1}),om=E.createContext(null);function Wy(n,e){let{relative:t}=e===void 0?{}:e;As()||je(!1);let{basename:r,navigator:s}=E.useContext(In),{hash:i,pathname:o,search:c}=va(n,{relative:t}),l=o;return r!=="/"&&(l=o==="/"?r:zn([r,o])),s.createHref({pathname:l,search:c,hash:i})}function As(){return E.useContext(ya)!=null}function Ss(){return As()||je(!1),E.useContext(ya).location}function am(n){E.useContext(In).static||E.useLayoutEffect(n)}function cm(){let{isDataRoute:n}=E.useContext(En);return n?cv():Hy()}function Hy(){As()||je(!1);let n=E.useContext(_a),{basename:e,future:t,navigator:r}=E.useContext(In),{matches:s}=E.useContext(En),{pathname:i}=Ss(),o=JSON.stringify(El(s,t.v7_relativeSplatPath)),c=E.useRef(!1);return am(()=>{c.current=!0}),E.useCallback(function(u,d){if(d===void 0&&(d={}),!c.current)return;if(typeof u=="number"){r.go(u);return}let m=Tl(u,JSON.parse(o),i,d.relative==="path");n==null&&e!=="/"&&(m.pathname=m.pathname==="/"?e:zn([e,m.pathname])),(d.replace?r.replace:r.push)(m,d.state,d)},[e,r,o,i,n])}const Qy=E.createContext(null);function Jy(n){let e=E.useContext(En).outlet;return e&&E.createElement(Qy.Provider,{value:n},e)}function va(n,e){let{relative:t}=e===void 0?{}:e,{future:r}=E.useContext(In),{matches:s}=E.useContext(En),{pathname:i}=Ss(),o=JSON.stringify(El(s,r.v7_relativeSplatPath));return E.useMemo(()=>Tl(n,JSON.parse(o),i,t==="path"),[n,o,i,t])}function Yy(n,e){return Xy(n,e)}function Xy(n,e,t,r){As()||je(!1);let{navigator:s}=E.useContext(In),{matches:i}=E.useContext(En),o=i[i.length-1],c=o?o.params:{};o&&o.pathname;let l=o?o.pathnameBase:"/";o&&o.route;let u=Ss(),d;if(e){var m;let T=typeof e=="string"?xs(e):e;l==="/"||(m=T.pathname)!=null&&m.startsWith(l)||je(!1),d=T}else d=u;let g=d.pathname||"/",_=g;if(l!=="/"){let T=l.replace(/^\//,"").split("/");_="/"+g.replace(/^\//,"").split("/").slice(T.length).join("/")}let v=Ay(n,{pathname:_}),x=rv(v&&v.map(T=>Object.assign({},T,{params:Object.assign({},c,T.params),pathname:zn([l,s.encodeLocation?s.encodeLocation(T.pathname).pathname:T.pathname]),pathnameBase:T.pathnameBase==="/"?l:zn([l,s.encodeLocation?s.encodeLocation(T.pathnameBase).pathname:T.pathnameBase])})),i,t,r);return e&&x?E.createElement(ya.Provider,{value:{location:wi({pathname:"/",search:"",hash:"",state:null,key:"default"},d),navigationType:$n.Pop}},x):x}function Zy(){let n=av(),e=Gy(n)?n.status+" "+n.statusText:n instanceof Error?n.message:JSON.stringify(n),t=n instanceof Error?n.stack:null,s={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return E.createElement(E.Fragment,null,E.createElement("h2",null,"Unexpected Application Error!"),E.createElement("h3",{style:{fontStyle:"italic"}},e),t?E.createElement("pre",{style:s},t):null,null)}const ev=E.createElement(Zy,null);class tv extends E.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error("React Router caught the following error during render",e,t)}render(){return this.state.error!==void 0?E.createElement(En.Provider,{value:this.props.routeContext},E.createElement(om.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function nv(n){let{routeContext:e,match:t,children:r}=n,s=E.useContext(_a);return s&&s.static&&s.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=t.route.id),E.createElement(En.Provider,{value:e},r)}function rv(n,e,t,r){var s;if(e===void 0&&(e=[]),t===void 0&&(t=null),r===void 0&&(r=null),n==null){var i;if(!t)return null;if(t.errors)n=t.matches;else if((i=r)!=null&&i.v7_partialHydration&&e.length===0&&!t.initialized&&t.matches.length>0)n=t.matches;else return null}let o=n,c=(s=t)==null?void 0:s.errors;if(c!=null){let d=o.findIndex(m=>m.route.id&&(c==null?void 0:c[m.route.id])!==void 0);d>=0||je(!1),o=o.slice(0,Math.min(o.length,d+1))}let l=!1,u=-1;if(t&&r&&r.v7_partialHydration)for(let d=0;d<o.length;d++){let m=o[d];if((m.route.HydrateFallback||m.route.hydrateFallbackElement)&&(u=d),m.route.id){let{loaderData:g,errors:_}=t,v=m.route.loader&&g[m.route.id]===void 0&&(!_||_[m.route.id]===void 0);if(m.route.lazy||v){l=!0,u>=0?o=o.slice(0,u+1):o=[o[0]];break}}}return o.reduceRight((d,m,g)=>{let _,v=!1,x=null,T=null;t&&(_=c&&m.route.id?c[m.route.id]:void 0,x=m.route.errorElement||ev,l&&(u<0&&g===0?(lv("route-fallback"),v=!0,T=null):u===g&&(v=!0,T=m.route.hydrateFallbackElement||null)));let N=e.concat(o.slice(0,g+1)),U=()=>{let F;return _?F=x:v?F=T:m.route.Component?F=E.createElement(m.route.Component,null):m.route.element?F=m.route.element:F=d,E.createElement(nv,{match:m,routeContext:{outlet:d,matches:N,isDataRoute:t!=null},children:F})};return t&&(m.route.ErrorBoundary||m.route.errorElement||g===0)?E.createElement(tv,{location:t.location,revalidation:t.revalidation,component:x,error:_,children:U(),routeContext:{outlet:null,matches:N,isDataRoute:!0}}):U()},null)}var lm=(function(n){return n.UseBlocker="useBlocker",n.UseRevalidator="useRevalidator",n.UseNavigateStable="useNavigate",n})(lm||{}),um=(function(n){return n.UseBlocker="useBlocker",n.UseLoaderData="useLoaderData",n.UseActionData="useActionData",n.UseRouteError="useRouteError",n.UseNavigation="useNavigation",n.UseRouteLoaderData="useRouteLoaderData",n.UseMatches="useMatches",n.UseRevalidator="useRevalidator",n.UseNavigateStable="useNavigate",n.UseRouteId="useRouteId",n})(um||{});function sv(n){let e=E.useContext(_a);return e||je(!1),e}function iv(n){let e=E.useContext(im);return e||je(!1),e}function ov(n){let e=E.useContext(En);return e||je(!1),e}function hm(n){let e=ov(),t=e.matches[e.matches.length-1];return t.route.id||je(!1),t.route.id}function av(){var n;let e=E.useContext(om),t=iv(),r=hm();return e!==void 0?e:(n=t.errors)==null?void 0:n[r]}function cv(){let{router:n}=sv(lm.UseNavigateStable),e=hm(um.UseNavigateStable),t=E.useRef(!1);return am(()=>{t.current=!0}),E.useCallback(function(s,i){i===void 0&&(i={}),t.current&&(typeof s=="number"?n.navigate(s):n.navigate(s,wi({fromRouteId:e},i)))},[n,e])}const $h={};function lv(n,e,t){$h[n]||($h[n]=!0)}function uv(n,e){n==null||n.v7_startTransition,n==null||n.v7_relativeSplatPath}function Vc(n){let{to:e,replace:t,state:r,relative:s}=n;As()||je(!1);let{future:i,static:o}=E.useContext(In),{matches:c}=E.useContext(En),{pathname:l}=Ss(),u=cm(),d=Tl(e,El(c,i.v7_relativeSplatPath),l,s==="path"),m=JSON.stringify(d);return E.useEffect(()=>u(JSON.parse(m),{replace:t,state:r,relative:s}),[u,m,s,t,r]),null}function dm(n){return Jy(n.context)}function gt(n){je(!1)}function hv(n){let{basename:e="/",children:t=null,location:r,navigationType:s=$n.Pop,navigator:i,static:o=!1,future:c}=n;As()&&je(!1);let l=e.replace(/^\/*/,"/"),u=E.useMemo(()=>({basename:l,navigator:i,static:o,future:wi({v7_relativeSplatPath:!1},c)}),[l,c,i,o]);typeof r=="string"&&(r=xs(r));let{pathname:d="/",search:m="",hash:g="",state:_=null,key:v="default"}=r,x=E.useMemo(()=>{let T=us(d,l);return T==null?null:{location:{pathname:T,search:m,hash:g,state:_,key:v},navigationType:s}},[l,d,m,g,_,v,s]);return x==null?null:E.createElement(In.Provider,{value:u},E.createElement(ya.Provider,{children:t,value:x}))}function dv(n){let{children:e,location:t}=n;return Yy(Oc(e),t)}new Promise(()=>{});function Oc(n,e){e===void 0&&(e=[]);let t=[];return E.Children.forEach(n,(r,s)=>{if(!E.isValidElement(r))return;let i=[...e,s];if(r.type===E.Fragment){t.push.apply(t,Oc(r.props.children,i));return}r.type!==gt&&je(!1),!r.props.index||!r.props.children||je(!1);let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=Oc(r.props.children,i)),t.push(o)}),t}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ho(){return Ho=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(n[r]=t[r])}return n},Ho.apply(null,arguments)}function fm(n,e){if(n==null)return{};var t={};for(var r in n)if({}.hasOwnProperty.call(n,r)){if(e.indexOf(r)!==-1)continue;t[r]=n[r]}return t}function fv(n){return!!(n.metaKey||n.altKey||n.ctrlKey||n.shiftKey)}function mv(n,e){return n.button===0&&(!e||e==="_self")&&!fv(n)}const pv=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],gv=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],_v="6";try{window.__reactRouterVersion=_v}catch{}const yv=E.createContext({isTransitioning:!1}),vv="startTransition",qh=Ey[vv];function wv(n){let{basename:e,children:t,future:r,window:s}=n,i=E.useRef();i.current==null&&(i.current=Ty({window:s,v5Compat:!0}));let o=i.current,[c,l]=E.useState({action:o.action,location:o.location}),{v7_startTransition:u}=r||{},d=E.useCallback(m=>{u&&qh?qh(()=>l(m)):l(m)},[l,u]);return E.useLayoutEffect(()=>o.listen(d),[o,d]),E.useEffect(()=>uv(r),[r]),E.createElement(hv,{basename:e,children:t,location:c.location,navigationType:c.action,navigator:o,future:r})}const Iv=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Ev=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Tv=E.forwardRef(function(e,t){let{onClick:r,relative:s,reloadDocument:i,replace:o,state:c,target:l,to:u,preventScrollReset:d,viewTransition:m}=e,g=fm(e,pv),{basename:_}=E.useContext(In),v,x=!1;if(typeof u=="string"&&Ev.test(u)&&(v=u,Iv))try{let F=new URL(window.location.href),O=u.startsWith("//")?new URL(F.protocol+u):new URL(u),V=us(O.pathname,_);O.origin===F.origin&&V!=null?u=V+O.search+O.hash:x=!0}catch{}let T=Wy(u,{relative:s}),N=xv(u,{replace:o,state:c,target:l,preventScrollReset:d,relative:s,viewTransition:m});function U(F){r&&r(F),F.defaultPrevented||N(F)}return E.createElement("a",Ho({},g,{href:v||T,onClick:x||i?r:U,ref:t,target:l}))}),mm=E.forwardRef(function(e,t){let{"aria-current":r="page",caseSensitive:s=!1,className:i="",end:o=!1,style:c,to:l,viewTransition:u,children:d}=e,m=fm(e,gv),g=va(l,{relative:m.relative}),_=Ss(),v=E.useContext(im),{navigator:x,basename:T}=E.useContext(In),N=v!=null&&Av(g)&&u===!0,U=x.encodeLocation?x.encodeLocation(g).pathname:g.pathname,F=_.pathname,O=v&&v.navigation&&v.navigation.location?v.navigation.location.pathname:null;s||(F=F.toLowerCase(),O=O?O.toLowerCase():null,U=U.toLowerCase()),O&&T&&(O=us(O,T)||O);const V=U!=="/"&&U.endsWith("/")?U.length-1:U.length;let K=F===U||!o&&F.startsWith(U)&&F.charAt(V)==="/",A=O!=null&&(O===U||!o&&O.startsWith(U)&&O.charAt(U.length)==="/"),w={isActive:K,isPending:A,isTransitioning:N},I=K?r:void 0,S;typeof i=="function"?S=i(w):S=[i,K?"active":null,A?"pending":null,N?"transitioning":null].filter(Boolean).join(" ");let R=typeof c=="function"?c(w):c;return E.createElement(Tv,Ho({},m,{"aria-current":I,className:S,ref:t,style:R,to:l,viewTransition:u}),typeof d=="function"?d(w):d)});var Mc;(function(n){n.UseScrollRestoration="useScrollRestoration",n.UseSubmit="useSubmit",n.UseSubmitFetcher="useSubmitFetcher",n.UseFetcher="useFetcher",n.useViewTransitionState="useViewTransitionState"})(Mc||(Mc={}));var zh;(function(n){n.UseFetcher="useFetcher",n.UseFetchers="useFetchers",n.UseScrollRestoration="useScrollRestoration"})(zh||(zh={}));function bv(n){let e=E.useContext(_a);return e||je(!1),e}function xv(n,e){let{target:t,replace:r,state:s,preventScrollReset:i,relative:o,viewTransition:c}=e===void 0?{}:e,l=cm(),u=Ss(),d=va(n,{relative:o});return E.useCallback(m=>{if(mv(m,t)){m.preventDefault();let g=r!==void 0?r:Wo(u)===Wo(d);l(n,{replace:g,state:s,preventScrollReset:i,relative:o,viewTransition:c})}},[u,l,d,r,s,t,n,i,o,c])}function Av(n,e){e===void 0&&(e={});let t=E.useContext(yv);t==null&&je(!1);let{basename:r}=bv(Mc.useViewTransitionState),s=va(n,{relative:e.relative});if(!t.isTransitioning)return!1;let i=us(t.currentLocation.pathname,r)||t.currentLocation.pathname,o=us(t.nextLocation.pathname,r)||t.nextLocation.pathname;return Dc(s.pathname,o)!=null||Dc(s.pathname,i)!=null}var Gh={};/**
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
 */const pm=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},Sv=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=n[t++],o=n[t++],c=n[t++],l=((s&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const i=n[t++],o=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},gm={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){const i=n[s],o=s+1<n.length,c=o?n[s+1]:0,l=s+2<n.length,u=l?n[s+2]:0,d=i>>2,m=(i&3)<<4|c>>4;let g=(c&15)<<2|u>>6,_=u&63;l||(_=64,o||(g=64)),r.push(t[d],t[m],t[g],t[_])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(pm(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Sv(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){const i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;const u=s<n.length?t[n.charAt(s)]:64;++s;const m=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||u==null||m==null)throw new Rv;const g=i<<2|c>>4;if(r.push(g),u!==64){const _=c<<4&240|u>>2;if(r.push(_),m!==64){const v=u<<6&192|m;r.push(v)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class Rv extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Pv=function(n){const e=pm(n);return gm.encodeByteArray(e,!0)},Qo=function(n){return Pv(n).replace(/\./g,"")},_m=function(n){try{return gm.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function Cv(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const Nv=()=>Cv().__FIREBASE_DEFAULTS__,kv=()=>{if(typeof process>"u"||typeof Gh>"u")return;const n=Gh.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Dv=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&_m(n[1]);return e&&JSON.parse(e)},wa=()=>{try{return Nv()||kv()||Dv()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},ym=n=>{var e,t;return(t=(e=wa())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},Vv=n=>{const e=ym(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},vm=()=>{var n;return(n=wa())===null||n===void 0?void 0:n.config},wm=n=>{var e;return(e=wa())===null||e===void 0?void 0:e[`_${n}`]};/**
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
 */class Ov{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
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
 */function Mv(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},r=e||"demo-project",s=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Qo(JSON.stringify(t)),Qo(JSON.stringify(o)),""].join(".")}/**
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
 */function rt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Lv(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(rt())}function jv(){var n;const e=(n=wa())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Fv(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Uv(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Bv(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function $v(){const n=rt();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Im(){return!jv()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Em(){try{return typeof indexedDB=="object"}catch{return!1}}function qv(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var i;e(((i=s.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}/**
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
 */const zv="FirebaseError";class on extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=zv,Object.setPrototypeOf(this,on.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Li.prototype.create)}}class Li{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?Gv(i,r):"Error",c=`${this.serviceName}: ${o} (${s}).`;return new on(s,c,r)}}function Gv(n,e){return n.replace(Kv,(t,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const Kv=/\{\$([^}]+)}/g;function Wv(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Ii(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const s of t){if(!r.includes(s))return!1;const i=n[s],o=e[s];if(Kh(i)&&Kh(o)){if(!Ii(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!t.includes(s))return!1;return!0}function Kh(n){return n!==null&&typeof n=="object"}/**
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
 */function ji(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function ri(n){const e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function si(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Hv(n,e){const t=new Qv(n,e);return t.subscribe.bind(t)}class Qv{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let s;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");Jv(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:r},s.next===void 0&&(s.next=cc),s.error===void 0&&(s.error=cc),s.complete===void 0&&(s.complete=cc);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Jv(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function cc(){}/**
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
 */function Se(n){return n&&n._delegate?n._delegate:n}class Qn{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const yr="[DEFAULT]";/**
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
 */class Yv{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new Ov;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:t});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Zv(e))try{this.getOrInitializeService({instanceIdentifier:yr})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=yr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=yr){return this.instances.has(e)}getOptions(e=yr){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[i,o]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(i);r===c&&o.resolve(s)}return s}onInit(e,t){var r;const s=this.normalizeInstanceIdentifier(t),i=(r=this.onInitCallbacks.get(s))!==null&&r!==void 0?r:new Set;i.add(e),this.onInitCallbacks.set(s,i);const o=this.instances.get(s);return o&&e(o,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const s of r)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Xv(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=yr){return this.component?this.component.multipleInstances?e:yr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Xv(n){return n===yr?void 0:n}function Zv(n){return n.instantiationMode==="EAGER"}/**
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
 */class ew{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Yv(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var pe;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(pe||(pe={}));const tw={debug:pe.DEBUG,verbose:pe.VERBOSE,info:pe.INFO,warn:pe.WARN,error:pe.ERROR,silent:pe.SILENT},nw=pe.INFO,rw={[pe.DEBUG]:"log",[pe.VERBOSE]:"log",[pe.INFO]:"info",[pe.WARN]:"warn",[pe.ERROR]:"error"},sw=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),s=rw[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class bl{constructor(e){this.name=e,this._logLevel=nw,this._logHandler=sw,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in pe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?tw[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,pe.DEBUG,...e),this._logHandler(this,pe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,pe.VERBOSE,...e),this._logHandler(this,pe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,pe.INFO,...e),this._logHandler(this,pe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,pe.WARN,...e),this._logHandler(this,pe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,pe.ERROR,...e),this._logHandler(this,pe.ERROR,...e)}}const iw=(n,e)=>e.some(t=>n instanceof t);let Wh,Hh;function ow(){return Wh||(Wh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function aw(){return Hh||(Hh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Tm=new WeakMap,Lc=new WeakMap,bm=new WeakMap,lc=new WeakMap,xl=new WeakMap;function cw(n){const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",o)},i=()=>{t(Gn(n.result)),s()},o=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Tm.set(t,n)}).catch(()=>{}),xl.set(e,n),e}function lw(n){if(Lc.has(n))return;const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",o),n.removeEventListener("abort",o)},i=()=>{t(),s()},o=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",o),n.addEventListener("abort",o)});Lc.set(n,e)}let jc={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Lc.get(n);if(e==="objectStoreNames")return n.objectStoreNames||bm.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Gn(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function uw(n){jc=n(jc)}function hw(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(uc(this),e,...t);return bm.set(r,e.sort?e.sort():[e]),Gn(r)}:aw().includes(n)?function(...e){return n.apply(uc(this),e),Gn(Tm.get(this))}:function(...e){return Gn(n.apply(uc(this),e))}}function dw(n){return typeof n=="function"?hw(n):(n instanceof IDBTransaction&&lw(n),iw(n,ow())?new Proxy(n,jc):n)}function Gn(n){if(n instanceof IDBRequest)return cw(n);if(lc.has(n))return lc.get(n);const e=dw(n);return e!==n&&(lc.set(n,e),xl.set(e,n)),e}const uc=n=>xl.get(n);function fw(n,e,{blocked:t,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(n,e),c=Gn(o);return r&&o.addEventListener("upgradeneeded",l=>{r(Gn(o.result),l.oldVersion,l.newVersion,Gn(o.transaction),l)}),t&&o.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{i&&l.addEventListener("close",()=>i()),s&&l.addEventListener("versionchange",u=>s(u.oldVersion,u.newVersion,u))}).catch(()=>{}),c}const mw=["get","getKey","getAll","getAllKeys","count"],pw=["put","add","delete","clear"],hc=new Map;function Qh(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(hc.get(e))return hc.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,s=pw.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(s||mw.includes(t)))return;const i=async function(o,...c){const l=this.transaction(o,s?"readwrite":"readonly");let u=l.store;return r&&(u=u.index(c.shift())),(await Promise.all([u[t](...c),s&&l.done]))[0]};return hc.set(e,i),i}uw(n=>({...n,get:(e,t,r)=>Qh(e,t)||n.get(e,t,r),has:(e,t)=>!!Qh(e,t)||n.has(e,t)}));/**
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
 */class gw{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(_w(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function _w(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Fc="@firebase/app",Jh="0.10.13";/**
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
 */const yn=new bl("@firebase/app"),yw="@firebase/app-compat",vw="@firebase/analytics-compat",ww="@firebase/analytics",Iw="@firebase/app-check-compat",Ew="@firebase/app-check",Tw="@firebase/auth",bw="@firebase/auth-compat",xw="@firebase/database",Aw="@firebase/data-connect",Sw="@firebase/database-compat",Rw="@firebase/functions",Pw="@firebase/functions-compat",Cw="@firebase/installations",Nw="@firebase/installations-compat",kw="@firebase/messaging",Dw="@firebase/messaging-compat",Vw="@firebase/performance",Ow="@firebase/performance-compat",Mw="@firebase/remote-config",Lw="@firebase/remote-config-compat",jw="@firebase/storage",Fw="@firebase/storage-compat",Uw="@firebase/firestore",Bw="@firebase/vertexai-preview",$w="@firebase/firestore-compat",qw="firebase",zw="10.14.1";/**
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
 */const Uc="[DEFAULT]",Gw={[Fc]:"fire-core",[yw]:"fire-core-compat",[ww]:"fire-analytics",[vw]:"fire-analytics-compat",[Ew]:"fire-app-check",[Iw]:"fire-app-check-compat",[Tw]:"fire-auth",[bw]:"fire-auth-compat",[xw]:"fire-rtdb",[Aw]:"fire-data-connect",[Sw]:"fire-rtdb-compat",[Rw]:"fire-fn",[Pw]:"fire-fn-compat",[Cw]:"fire-iid",[Nw]:"fire-iid-compat",[kw]:"fire-fcm",[Dw]:"fire-fcm-compat",[Vw]:"fire-perf",[Ow]:"fire-perf-compat",[Mw]:"fire-rc",[Lw]:"fire-rc-compat",[jw]:"fire-gcs",[Fw]:"fire-gcs-compat",[Uw]:"fire-fst",[$w]:"fire-fst-compat",[Bw]:"fire-vertex","fire-js":"fire-js",[qw]:"fire-js-all"};/**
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
 */const Ei=new Map,Kw=new Map,Bc=new Map;function Yh(n,e){try{n.container.addComponent(e)}catch(t){yn.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Pr(n){const e=n.name;if(Bc.has(e))return yn.debug(`There were multiple attempts to register component ${e}.`),!1;Bc.set(e,n);for(const t of Ei.values())Yh(t,n);for(const t of Kw.values())Yh(t,n);return!0}function Ia(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Yt(n){return n.settings!==void 0}/**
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
 */const Ww={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Kn=new Li("app","Firebase",Ww);/**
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
 */class Hw{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Qn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Kn.create("app-deleted",{appName:this._name})}}/**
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
 */const Ur=zw;function Al(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r=Object.assign({name:Uc,automaticDataCollectionEnabled:!1},e),s=r.name;if(typeof s!="string"||!s)throw Kn.create("bad-app-name",{appName:String(s)});if(t||(t=vm()),!t)throw Kn.create("no-options");const i=Ei.get(s);if(i){if(Ii(t,i.options)&&Ii(r,i.config))return i;throw Kn.create("duplicate-app",{appName:s})}const o=new ew(s);for(const l of Bc.values())o.addComponent(l);const c=new Hw(t,r,o);return Ei.set(s,c),c}function xm(n=Uc){const e=Ei.get(n);if(!e&&n===Uc&&vm())return Al();if(!e)throw Kn.create("no-app",{appName:n});return e}function Qw(){return Array.from(Ei.values())}function tn(n,e,t){var r;let s=(r=Gw[n])!==null&&r!==void 0?r:n;t&&(s+=`-${t}`);const i=s.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const c=[`Unable to register library "${s}" with version "${e}":`];i&&c.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&o&&c.push("and"),o&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),yn.warn(c.join(" "));return}Pr(new Qn(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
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
 */const Jw="firebase-heartbeat-database",Yw=1,Ti="firebase-heartbeat-store";let dc=null;function Am(){return dc||(dc=fw(Jw,Yw,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Ti)}catch(t){console.warn(t)}}}}).catch(n=>{throw Kn.create("idb-open",{originalErrorMessage:n.message})})),dc}async function Xw(n){try{const t=(await Am()).transaction(Ti),r=await t.objectStore(Ti).get(Sm(n));return await t.done,r}catch(e){if(e instanceof on)yn.warn(e.message);else{const t=Kn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});yn.warn(t.message)}}}async function Xh(n,e){try{const r=(await Am()).transaction(Ti,"readwrite");await r.objectStore(Ti).put(e,Sm(n)),await r.done}catch(t){if(t instanceof on)yn.warn(t.message);else{const r=Kn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});yn.warn(r.message)}}}function Sm(n){return`${n.name}!${n.options.appId}`}/**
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
 */const Zw=1024,eI=720*60*60*1e3;class tI{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new rI(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Zh();return((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i)?void 0:(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(o=>{const c=new Date(o.date).valueOf();return Date.now()-c<=eI}),this._storage.overwrite(this._heartbeatsCache))}catch(r){yn.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Zh(),{heartbeatsToSend:r,unsentEntries:s}=nI(this._heartbeatsCache.heartbeats),i=Qo(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return yn.warn(t),""}}}function Zh(){return new Date().toISOString().substring(0,10)}function nI(n,e=Zw){const t=[];let r=n.slice();for(const s of n){const i=t.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),ed(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),ed(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class rI{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Em()?qv().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await Xw(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return Xh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return Xh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function ed(n){return Qo(JSON.stringify({version:2,heartbeats:n})).length}/**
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
 */function sI(n){Pr(new Qn("platform-logger",e=>new gw(e),"PRIVATE")),Pr(new Qn("heartbeat",e=>new tI(e),"PRIVATE")),tn(Fc,Jh,n),tn(Fc,Jh,"esm2017"),tn("fire-js","")}sI("");function Sl(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,r=Object.getOwnPropertySymbols(n);s<r.length;s++)e.indexOf(r[s])<0&&Object.prototype.propertyIsEnumerable.call(n,r[s])&&(t[r[s]]=n[r[s]]);return t}function Rm(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const iI=Rm,Pm=new Li("auth","Firebase",Rm());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jo=new bl("@firebase/auth");function oI(n,...e){Jo.logLevel<=pe.WARN&&Jo.warn(`Auth (${Ur}): ${n}`,...e)}function Co(n,...e){Jo.logLevel<=pe.ERROR&&Jo.error(`Auth (${Ur}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ht(n,...e){throw Rl(n,...e)}function nn(n,...e){return Rl(n,...e)}function Cm(n,e,t){const r=Object.assign(Object.assign({},iI()),{[e]:t});return new Li("auth","Firebase",r).create(e,{appName:n.name})}function _n(n){return Cm(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Rl(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return Pm.create(n,...e)}function ce(n,e,...t){if(!n)throw Rl(e,...t)}function fn(n){const e="INTERNAL ASSERTION FAILED: "+n;throw Co(e),new Error(e)}function vn(n,e){n||fn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $c(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function aI(){return td()==="http:"||td()==="https:"}function td(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cI(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(aI()||Uv()||"connection"in navigator)?navigator.onLine:!0}function lI(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fi{constructor(e,t){this.shortDelay=e,this.longDelay=t,vn(t>e,"Short delay should be less than long delay!"),this.isMobile=Lv()||Bv()}get(){return cI()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pl(n,e){vn(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nm{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;fn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;fn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;fn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uI={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hI=new Fi(3e4,6e4);function Zn(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function er(n,e,t,r,s={}){return km(n,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const c=ji(Object.assign({key:n.config.apiKey},o)).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);const u=Object.assign({method:e,headers:l},i);return Fv()||(u.referrerPolicy="no-referrer"),Nm.fetch()(Dm(n,n.config.apiHost,t,c),u)})}async function km(n,e,t){n._canInitEmulator=!1;const r=Object.assign(Object.assign({},uI),e);try{const s=new fI(n),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw vo(n,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const c=i.ok?o.errorMessage:o.error.message,[l,u]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw vo(n,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw vo(n,"email-already-in-use",o);if(l==="USER_DISABLED")throw vo(n,"user-disabled",o);const d=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(u)throw Cm(n,d,u);Ht(n,d)}}catch(s){if(s instanceof on)throw s;Ht(n,"network-request-failed",{message:String(s)})}}async function Ui(n,e,t,r,s={}){const i=await er(n,e,t,r,s);return"mfaPendingCredential"in i&&Ht(n,"multi-factor-auth-required",{_serverResponse:i}),i}function Dm(n,e,t,r){const s=`${e}${t}?${r}`;return n.config.emulator?Pl(n.config,s):`${n.config.apiScheme}://${s}`}function dI(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class fI{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(nn(this.auth,"network-request-failed")),hI.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function vo(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const s=nn(n,e,r);return s.customData._tokenResponse=t,s}function nd(n){return n!==void 0&&n.enterprise!==void 0}class mI{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return dI(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}}async function pI(n,e){return er(n,"GET","/v2/recaptchaConfig",Zn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gI(n,e){return er(n,"POST","/v1/accounts:delete",e)}async function Vm(n,e){return er(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hi(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function _I(n,e=!1){const t=Se(n),r=await t.getIdToken(e),s=Cl(r);ce(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:hi(fc(s.auth_time)),issuedAtTime:hi(fc(s.iat)),expirationTime:hi(fc(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function fc(n){return Number(n)*1e3}function Cl(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Co("JWT malformed, contained fewer than 3 sections"),null;try{const s=_m(t);return s?JSON.parse(s):(Co("Failed to decode base64 JWT payload"),null)}catch(s){return Co("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function rd(n){const e=Cl(n);return ce(e,"internal-error"),ce(typeof e.exp<"u","internal-error"),ce(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function bi(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof on&&yI(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function yI({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vI{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const s=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qc{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=hi(this.lastLoginAt),this.creationTime=hi(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Yo(n){var e;const t=n.auth,r=await n.getIdToken(),s=await bi(n,Vm(t,{idToken:r}));ce(s==null?void 0:s.users.length,t,"internal-error");const i=s.users[0];n._notifyReloadListener(i);const o=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?Om(i.providerUserInfo):[],c=II(n.providerData,o),l=n.isAnonymous,u=!(n.email&&i.passwordHash)&&!(c!=null&&c.length),d=l?u:!1,m={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:c,metadata:new qc(i.createdAt,i.lastLoginAt),isAnonymous:d};Object.assign(n,m)}async function wI(n){const e=Se(n);await Yo(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function II(n,e){return[...n.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function Om(n){return n.map(e=>{var{providerId:t}=e,r=Sl(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function EI(n,e){const t=await km(n,{},async()=>{const r=ji({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=n.config,o=Dm(n,s,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();return c["Content-Type"]="application/x-www-form-urlencoded",Nm.fetch()(o,{method:"POST",headers:c,body:r})});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function TI(n,e){return er(n,"POST","/v2/accounts:revokeToken",Zn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class os{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ce(e.idToken,"internal-error"),ce(typeof e.idToken<"u","internal-error"),ce(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):rd(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ce(e.length!==0,"internal-error");const t=rd(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ce(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:s,expiresIn:i}=await EI(e,t);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:s,expirationTime:i}=t,o=new os;return r&&(ce(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(ce(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(ce(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new os,this.toJSON())}_performRefresh(){return fn("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kn(n,e){ce(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class mn{constructor(e){var{uid:t,auth:r,stsTokenManager:s}=e,i=Sl(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new vI(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new qc(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await bi(this,this.stsTokenManager.getToken(this.auth,e));return ce(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return _I(this,e)}reload(){return wI(this)}_assign(e){this!==e&&(ce(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new mn(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){ce(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Yo(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Yt(this.auth.app))return Promise.reject(_n(this.auth));const e=await this.getIdToken();return await bi(this,gI(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,s,i,o,c,l,u,d;const m=(r=t.displayName)!==null&&r!==void 0?r:void 0,g=(s=t.email)!==null&&s!==void 0?s:void 0,_=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,v=(o=t.photoURL)!==null&&o!==void 0?o:void 0,x=(c=t.tenantId)!==null&&c!==void 0?c:void 0,T=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,N=(u=t.createdAt)!==null&&u!==void 0?u:void 0,U=(d=t.lastLoginAt)!==null&&d!==void 0?d:void 0,{uid:F,emailVerified:O,isAnonymous:V,providerData:K,stsTokenManager:A}=t;ce(F&&A,e,"internal-error");const w=os.fromJSON(this.name,A);ce(typeof F=="string",e,"internal-error"),kn(m,e.name),kn(g,e.name),ce(typeof O=="boolean",e,"internal-error"),ce(typeof V=="boolean",e,"internal-error"),kn(_,e.name),kn(v,e.name),kn(x,e.name),kn(T,e.name),kn(N,e.name),kn(U,e.name);const I=new mn({uid:F,auth:e,email:g,emailVerified:O,displayName:m,isAnonymous:V,photoURL:v,phoneNumber:_,tenantId:x,stsTokenManager:w,createdAt:N,lastLoginAt:U});return K&&Array.isArray(K)&&(I.providerData=K.map(S=>Object.assign({},S))),T&&(I._redirectEventId=T),I}static async _fromIdTokenResponse(e,t,r=!1){const s=new os;s.updateFromServerResponse(t);const i=new mn({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Yo(i),i}static async _fromGetAccountInfoResponse(e,t,r){const s=t.users[0];ce(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?Om(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),c=new os;c.updateFromIdToken(r);const l=new mn({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:o}),u={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new qc(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(l,u),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sd=new Map;function pn(n){vn(n instanceof Function,"Expected a class definition");let e=sd.get(n);return e?(vn(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,sd.set(n,e),e)}/**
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
 */class Mm{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Mm.type="NONE";const id=Mm;/**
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
 */function No(n,e,t){return`firebase:${n}:${e}:${t}`}class as{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=No(this.userKey,s.apiKey,i),this.fullPersistenceKey=No("persistence",s.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?mn._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new as(pn(id),e,r);const s=(await Promise.all(t.map(async u=>{if(await u._isAvailable())return u}))).filter(u=>u);let i=s[0]||pn(id);const o=No(r,e.config.apiKey,e.name);let c=null;for(const u of t)try{const d=await u._get(o);if(d){const m=mn._fromJSON(e,d);u!==i&&(c=m),i=u;break}}catch{}const l=s.filter(u=>u._shouldAllowMigration);return!i._shouldAllowMigration||!l.length?new as(i,e,r):(i=l[0],c&&await i._set(o,c.toJSON()),await Promise.all(t.map(async u=>{if(u!==i)try{await u._remove(o)}catch{}})),new as(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function od(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Um(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Lm(e))return"Firefox";if(e.includes("silk/"))return"Silk";if($m(e))return"Blackberry";if(qm(e))return"Webos";if(jm(e))return"Safari";if((e.includes("chrome/")||Fm(e))&&!e.includes("edge/"))return"Chrome";if(Bm(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Lm(n=rt()){return/firefox\//i.test(n)}function jm(n=rt()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Fm(n=rt()){return/crios\//i.test(n)}function Um(n=rt()){return/iemobile/i.test(n)}function Bm(n=rt()){return/android/i.test(n)}function $m(n=rt()){return/blackberry/i.test(n)}function qm(n=rt()){return/webos/i.test(n)}function Nl(n=rt()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function bI(n=rt()){var e;return Nl(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function xI(){return $v()&&document.documentMode===10}function zm(n=rt()){return Nl(n)||Bm(n)||qm(n)||$m(n)||/windows phone/i.test(n)||Um(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gm(n,e=[]){let t;switch(n){case"Browser":t=od(rt());break;case"Worker":t=`${od(rt())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Ur}/${r}`}/**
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
 */class AI{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=i=>new Promise((o,c)=>{try{const l=e(i);o(l)}catch(l){c(l)}});r.onAbort=t,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function SI(n,e={}){return er(n,"GET","/v2/passwordPolicy",Zn(n,e))}/**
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
 */const RI=6;class PI{constructor(e){var t,r,s,i;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:RI,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(s=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&s!==void 0?s:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,s,i,o,c;const l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(r=l.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(s=l.containsLowercaseLetter)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(i=l.containsUppercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(o=l.containsNumericCharacter)!==null&&o!==void 0?o:!0),l.isValid&&(l.isValid=(c=l.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),l}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class CI{constructor(e,t,r,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new ad(this),this.idTokenSubscription=new ad(this),this.beforeStateQueue=new AI(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Pm,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=pn(t)),this._initializationPromise=this.queue(async()=>{var r,s;if(!this._deleted&&(this.persistenceManager=await as.create(this,e),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Vm(this,{idToken:e}),r=await mn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Yt(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let s=r,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=s==null?void 0:s._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===c)&&(l!=null&&l.user)&&(s=l.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return ce(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Yo(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=lI()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Yt(this.app))return Promise.reject(_n(this));const t=e?Se(e):null;return t&&ce(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ce(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Yt(this.app)?Promise.reject(_n(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Yt(this.app)?Promise.reject(_n(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(pn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await SI(this),t=new PI(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new Li("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await TI(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&pn(e)||this._popupRedirectResolver;ce(t,this,"argument-error"),this.redirectPersistenceManager=await as.create(this,[pn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,s){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let o=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(ce(c,this,"internal-error"),c.then(()=>{o||i(this.currentUser)}),typeof t=="function"){const l=e.addObserver(t,r,s);return()=>{o=!0,l()}}else{const l=e.addObserver(t);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ce(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Gm(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);const s=await this._getAppCheckToken();return s&&(t["X-Firebase-AppCheck"]=s),t}async _getAppCheckToken(){var e;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&oI(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function Br(n){return Se(n)}class ad{constructor(e){this.auth=e,this.observer=null,this.addObserver=Hv(t=>this.observer=t)}get next(){return ce(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ea={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function NI(n){Ea=n}function Km(n){return Ea.loadJS(n)}function kI(){return Ea.recaptchaEnterpriseScript}function DI(){return Ea.gapiScript}function VI(n){return`__${n}${Math.floor(Math.random()*1e6)}`}const OI="recaptcha-enterprise",MI="NO_RECAPTCHA";class LI{constructor(e){this.type=OI,this.auth=Br(e)}async verify(e="verify",t=!1){async function r(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,c)=>{pI(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{const u=new mI(l);return i.tenantId==null?i._agentRecaptchaConfig=u:i._tenantRecaptchaConfigs[i.tenantId]=u,o(u.siteKey)}}).catch(l=>{c(l)})})}function s(i,o,c){const l=window.grecaptcha;nd(l)?l.enterprise.ready(()=>{l.enterprise.execute(i,{action:e}).then(u=>{o(u)}).catch(()=>{o(MI)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return new Promise((i,o)=>{r(this.auth).then(c=>{if(!t&&nd(window.grecaptcha))s(c,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let l=kI();l.length!==0&&(l+=c),Km(l).then(()=>{s(c,i,o)}).catch(u=>{o(u)})}}).catch(c=>{o(c)})})}}async function cd(n,e,t,r=!1){const s=new LI(n);let i;try{i=await s.verify(t)}catch{i=await s.verify(t,!0)}const o=Object.assign({},e);return r?Object.assign(o,{captchaResp:i}):Object.assign(o,{captchaResponse:i}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function zc(n,e,t,r){var s;if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const i=await cd(n,e,t,t==="getOobCode");return r(n,i)}else return r(n,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const o=await cd(n,e,t,t==="getOobCode");return r(n,o)}else return Promise.reject(i)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jI(n,e){const t=Ia(n,"auth");if(t.isInitialized()){const s=t.getImmediate(),i=t.getOptions();if(Ii(i,e??{}))return s;Ht(s,"already-initialized")}return t.initialize({options:e})}function FI(n,e){const t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(pn);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function UI(n,e,t){const r=Br(n);ce(r._canInitEmulator,r,"emulator-config-failed"),ce(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=Wm(e),{host:o,port:c}=BI(e),l=c===null?"":`:${c}`;r.config.emulator={url:`${i}//${o}${l}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:o,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})}),$I()}function Wm(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function BI(n){const e=Wm(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:ld(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:ld(o)}}}function ld(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function $I(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kl{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return fn("not implemented")}_getIdTokenResponse(e){return fn("not implemented")}_linkToIdToken(e,t){return fn("not implemented")}_getReauthenticationResolver(e){return fn("not implemented")}}async function qI(n,e){return er(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function zI(n,e){return Ui(n,"POST","/v1/accounts:signInWithPassword",Zn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function GI(n,e){return Ui(n,"POST","/v1/accounts:signInWithEmailLink",Zn(n,e))}async function KI(n,e){return Ui(n,"POST","/v1/accounts:signInWithEmailLink",Zn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xi extends kl{constructor(e,t,r,s=null){super("password",r),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new xi(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new xi(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return zc(e,t,"signInWithPassword",zI);case"emailLink":return GI(e,{email:this._email,oobCode:this._password});default:Ht(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return zc(e,r,"signUpPassword",qI);case"emailLink":return KI(e,{idToken:t,email:this._email,oobCode:this._password});default:Ht(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function cs(n,e){return Ui(n,"POST","/v1/accounts:signInWithIdp",Zn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const WI="http://localhost";class Cr extends kl{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Cr(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Ht("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s}=t,i=Sl(t,["providerId","signInMethod"]);if(!r||!s)return null;const o=new Cr(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const t=this.buildRequest();return cs(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,cs(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,cs(e,t)}buildRequest(){const e={requestUri:WI,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=ji(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function HI(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function QI(n){const e=ri(si(n)).link,t=e?ri(si(e)).deep_link_id:null,r=ri(si(n)).deep_link_id;return(r?ri(si(r)).link:null)||r||t||e||n}class Dl{constructor(e){var t,r,s,i,o,c;const l=ri(si(e)),u=(t=l.apiKey)!==null&&t!==void 0?t:null,d=(r=l.oobCode)!==null&&r!==void 0?r:null,m=HI((s=l.mode)!==null&&s!==void 0?s:null);ce(u&&d&&m,"argument-error"),this.apiKey=u,this.operation=m,this.code=d,this.continueUrl=(i=l.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(o=l.languageCode)!==null&&o!==void 0?o:null,this.tenantId=(c=l.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){const t=QI(e);try{return new Dl(t)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rs{constructor(){this.providerId=Rs.PROVIDER_ID}static credential(e,t){return xi._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const r=Dl.parseLink(t);return ce(r,"argument-error"),xi._fromEmailAndCode(e,r.code,r.tenantId)}}Rs.PROVIDER_ID="password";Rs.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Rs.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hm{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Bi extends Hm{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class On extends Bi{constructor(){super("facebook.com")}static credential(e){return Cr._fromParams({providerId:On.PROVIDER_ID,signInMethod:On.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return On.credentialFromTaggedObject(e)}static credentialFromError(e){return On.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return On.credential(e.oauthAccessToken)}catch{return null}}}On.FACEBOOK_SIGN_IN_METHOD="facebook.com";On.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mn extends Bi{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Cr._fromParams({providerId:Mn.PROVIDER_ID,signInMethod:Mn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Mn.credentialFromTaggedObject(e)}static credentialFromError(e){return Mn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return Mn.credential(t,r)}catch{return null}}}Mn.GOOGLE_SIGN_IN_METHOD="google.com";Mn.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ln extends Bi{constructor(){super("github.com")}static credential(e){return Cr._fromParams({providerId:Ln.PROVIDER_ID,signInMethod:Ln.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ln.credentialFromTaggedObject(e)}static credentialFromError(e){return Ln.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ln.credential(e.oauthAccessToken)}catch{return null}}}Ln.GITHUB_SIGN_IN_METHOD="github.com";Ln.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jn extends Bi{constructor(){super("twitter.com")}static credential(e,t){return Cr._fromParams({providerId:jn.PROVIDER_ID,signInMethod:jn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return jn.credentialFromTaggedObject(e)}static credentialFromError(e){return jn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return jn.credential(t,r)}catch{return null}}}jn.TWITTER_SIGN_IN_METHOD="twitter.com";jn.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function JI(n,e){return Ui(n,"POST","/v1/accounts:signUp",Zn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nr{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,s=!1){const i=await mn._fromIdTokenResponse(e,r,s),o=ud(r);return new Nr({user:i,providerId:o,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const s=ud(r);return new Nr({user:e,providerId:s,_tokenResponse:r,operationType:t})}}function ud(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xo extends on{constructor(e,t,r,s){var i;super(t.code,t.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Xo.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,s){return new Xo(e,t,r,s)}}function Qm(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Xo._fromErrorAndOperation(n,i,e,r):i})}async function YI(n,e,t=!1){const r=await bi(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Nr._forOperation(n,"link",r)}/**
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
 */async function XI(n,e,t=!1){const{auth:r}=n;if(Yt(r.app))return Promise.reject(_n(r));const s="reauthenticate";try{const i=await bi(n,Qm(r,s,e,n),t);ce(i.idToken,r,"internal-error");const o=Cl(i.idToken);ce(o,r,"internal-error");const{sub:c}=o;return ce(n.uid===c,r,"user-mismatch"),Nr._forOperation(n,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&Ht(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Jm(n,e,t=!1){if(Yt(n.app))return Promise.reject(_n(n));const r="signIn",s=await Qm(n,r,e),i=await Nr._fromIdTokenResponse(n,r,s);return t||await n._updateCurrentUser(i.user),i}async function ZI(n,e){return Jm(Br(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ym(n){const e=Br(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function eE(n,e,t){if(Yt(n.app))return Promise.reject(_n(n));const r=Br(n),o=await zc(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",JI).catch(l=>{throw l.code==="auth/password-does-not-meet-requirements"&&Ym(n),l}),c=await Nr._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(c.user),c}function hd(n,e,t){return Yt(n.app)?Promise.reject(_n(n)):ZI(Se(n),Rs.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&Ym(n),r})}function tE(n,e,t,r){return Se(n).onIdTokenChanged(e,t,r)}function nE(n,e,t){return Se(n).beforeAuthStateChanged(e,t)}function rE(n,e,t,r){return Se(n).onAuthStateChanged(e,t,r)}function ii(n){return Se(n).signOut()}const Zo="__sak";/**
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
 */class Xm{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Zo,"1"),this.storage.removeItem(Zo),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sE=1e3,iE=10;class Zm extends Xm{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=zm(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),s=this.localCache[t];r!==s&&e(t,s,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,l)=>{this.notifyListeners(o,l)});return}const r=e.key;t?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!t&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);xI()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,iE):s()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},sE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}Zm.type="LOCAL";const oE=Zm;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ep extends Xm{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}ep.type="SESSION";const tp=ep;/**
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
 */function aE(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class Ta{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;const r=new Ta(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:s,data:i}=t.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const c=Array.from(o).map(async u=>u(t.origin,i)),l=await aE(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Ta.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vl(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class cE{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((c,l)=>{const u=Vl("",20);s.port1.start();const d=setTimeout(()=>{l(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(m){const g=m;if(g.data.eventId===u)switch(g.data.status){case"ack":clearTimeout(d),i=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(g.data.response);break;default:clearTimeout(d),clearTimeout(i),l(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:u,data:t},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rn(){return window}function lE(n){rn().location.href=n}/**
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
 */function np(){return typeof rn().WorkerGlobalScope<"u"&&typeof rn().importScripts=="function"}async function uE(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function hE(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function dE(){return np()?self:null}/**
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
 */const rp="firebaseLocalStorageDb",fE=1,ea="firebaseLocalStorage",sp="fbase_key";class $i{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function ba(n,e){return n.transaction([ea],e?"readwrite":"readonly").objectStore(ea)}function mE(){const n=indexedDB.deleteDatabase(rp);return new $i(n).toPromise()}function Gc(){const n=indexedDB.open(rp,fE);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const r=n.result;try{r.createObjectStore(ea,{keyPath:sp})}catch(s){t(s)}}),n.addEventListener("success",async()=>{const r=n.result;r.objectStoreNames.contains(ea)?e(r):(r.close(),await mE(),e(await Gc()))})})}async function dd(n,e,t){const r=ba(n,!0).put({[sp]:e,value:t});return new $i(r).toPromise()}async function pE(n,e){const t=ba(n,!1).get(e),r=await new $i(t).toPromise();return r===void 0?null:r.value}function fd(n,e){const t=ba(n,!0).delete(e);return new $i(t).toPromise()}const gE=800,_E=3;class ip{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Gc(),this.db)}async _withRetries(e){let t=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(t++>_E)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return np()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ta._getInstance(dE()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await uE(),!this.activeServiceWorker)return;this.sender=new cE(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||hE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Gc();return await dd(e,Zo,"1"),await fd(e,Zo),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>dd(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(r=>pE(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>fd(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=ba(s,!1).getAll();return new $i(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),t.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),t.push(s));return t}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),gE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}ip.type="LOCAL";const yE=ip;new Fi(3e4,6e4);/**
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
 */function vE(n,e){return e?pn(e):(ce(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class Ol extends kl{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return cs(e,this._buildIdpRequest())}_linkToIdToken(e,t){return cs(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return cs(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function wE(n){return Jm(n.auth,new Ol(n),n.bypassAuthState)}function IE(n){const{auth:e,user:t}=n;return ce(t,e,"internal-error"),XI(t,new Ol(n),n.bypassAuthState)}async function EE(n){const{auth:e,user:t}=n;return ce(t,e,"internal-error"),YI(t,new Ol(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class op{constructor(e,t,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:r,postBody:s,tenantId:i,error:o,type:c}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:t,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(u){this.reject(u)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return wE;case"linkViaPopup":case"linkViaRedirect":return EE;case"reauthViaPopup":case"reauthViaRedirect":return IE;default:Ht(this.auth,"internal-error")}}resolve(e){vn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){vn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const TE=new Fi(2e3,1e4);class is extends op{constructor(e,t,r,s,i){super(e,t,s,i),this.provider=r,this.authWindow=null,this.pollId=null,is.currentPopupAction&&is.currentPopupAction.cancel(),is.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ce(e,this.auth,"internal-error"),e}async onExecution(){vn(this.filter.length===1,"Popup operations only handle one event");const e=Vl();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(nn(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(nn(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,is.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(nn(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,TE.get())};e()}}is.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bE="pendingRedirect",ko=new Map;class xE extends op{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=ko.get(this.auth._key());if(!e){try{const r=await AE(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}ko.set(this.auth._key(),e)}return this.bypassAuthState||ko.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function AE(n,e){const t=PE(e),r=RE(n);if(!await r._isAvailable())return!1;const s=await r._get(t)==="true";return await r._remove(t),s}function SE(n,e){ko.set(n._key(),e)}function RE(n){return pn(n._redirectPersistence)}function PE(n){return No(bE,n.config.apiKey,n.name)}async function CE(n,e,t=!1){if(Yt(n.app))return Promise.reject(_n(n));const r=Br(n),s=vE(r,e),o=await new xE(r,s,t).execute();return o&&!t&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const NE=600*1e3;class kE{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!DE(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!ap(e)){const s=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(nn(this.auth,s))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=NE&&this.cachedEventUids.clear(),this.cachedEventUids.has(md(e))}saveEventToCache(e){this.cachedEventUids.add(md(e)),this.lastProcessedEventTime=Date.now()}}function md(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function ap({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function DE(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return ap(n);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function VE(n,e={}){return er(n,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const OE=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,ME=/^https?/;async function LE(n){if(n.config.emulator)return;const{authorizedDomains:e}=await VE(n);for(const t of e)try{if(jE(t))return}catch{}Ht(n,"unauthorized-domain")}function jE(n){const e=$c(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const o=new URL(n);return o.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===r}if(!ME.test(t))return!1;if(OE.test(n))return r===n;const s=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const FE=new Fi(3e4,6e4);function pd(){const n=rn().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function UE(n){return new Promise((e,t)=>{var r,s,i;function o(){pd(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{pd(),t(nn(n,"network-request-failed"))},timeout:FE.get()})}if(!((s=(r=rn().gapi)===null||r===void 0?void 0:r.iframes)===null||s===void 0)&&s.Iframe)e(gapi.iframes.getContext());else if(!((i=rn().gapi)===null||i===void 0)&&i.load)o();else{const c=VI("iframefcb");return rn()[c]=()=>{gapi.load?o():t(nn(n,"network-request-failed"))},Km(`${DI()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw Do=null,e})}let Do=null;function BE(n){return Do=Do||UE(n),Do}/**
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
 */const $E=new Fi(5e3,15e3),qE="__/auth/iframe",zE="emulator/auth/iframe",GE={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},KE=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function WE(n){const e=n.config;ce(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?Pl(e,zE):`https://${n.config.authDomain}/${qE}`,r={apiKey:e.apiKey,appName:n.name,v:Ur},s=KE.get(n.config.apiHost);s&&(r.eid=s);const i=n._getFrameworks();return i.length&&(r.fw=i.join(",")),`${t}?${ji(r).slice(1)}`}async function HE(n){const e=await BE(n),t=rn().gapi;return ce(t,n,"internal-error"),e.open({where:document.body,url:WE(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:GE,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=nn(n,"network-request-failed"),c=rn().setTimeout(()=>{i(o)},$E.get());function l(){rn().clearTimeout(c),s(r)}r.ping(l).then(l,()=>{i(o)})}))}/**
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
 */const QE={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},JE=500,YE=600,XE="_blank",ZE="http://localhost";class gd{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function eT(n,e,t,r=JE,s=YE){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let c="";const l=Object.assign(Object.assign({},QE),{width:r.toString(),height:s.toString(),top:i,left:o}),u=rt().toLowerCase();t&&(c=Fm(u)?XE:t),Lm(u)&&(e=e||ZE,l.scrollbars="yes");const d=Object.entries(l).reduce((g,[_,v])=>`${g}${_}=${v},`,"");if(bI(u)&&c!=="_self")return tT(e||"",c),new gd(null);const m=window.open(e||"",c,d);ce(m,n,"popup-blocked");try{m.focus()}catch{}return new gd(m)}function tT(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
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
 */const nT="__/auth/handler",rT="emulator/auth/handler",sT=encodeURIComponent("fac");async function _d(n,e,t,r,s,i){ce(n.config.authDomain,n,"auth-domain-config-required"),ce(n.config.apiKey,n,"invalid-api-key");const o={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:Ur,eventId:s};if(e instanceof Hm){e.setDefaultLanguage(n.languageCode),o.providerId=e.providerId||"",Wv(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[d,m]of Object.entries({}))o[d]=m}if(e instanceof Bi){const d=e.getScopes().filter(m=>m!=="");d.length>0&&(o.scopes=d.join(","))}n.tenantId&&(o.tid=n.tenantId);const c=o;for(const d of Object.keys(c))c[d]===void 0&&delete c[d];const l=await n._getAppCheckToken(),u=l?`#${sT}=${encodeURIComponent(l)}`:"";return`${iT(n)}?${ji(c).slice(1)}${u}`}function iT({config:n}){return n.emulator?Pl(n,rT):`https://${n.authDomain}/${nT}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mc="webStorageSupport";class oT{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=tp,this._completeRedirectFn=CE,this._overrideRedirectResult=SE}async _openPopup(e,t,r,s){var i;vn((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=await _d(e,t,r,$c(),s);return eT(e,o,Vl())}async _openRedirect(e,t,r,s){await this._originValidation(e);const i=await _d(e,t,r,$c(),s);return lE(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(vn(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await HE(e),r=new kE(e);return t.register("authEvent",s=>(ce(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(mc,{type:mc},s=>{var i;const o=(i=s==null?void 0:s[0])===null||i===void 0?void 0:i[mc];o!==void 0&&t(!!o),Ht(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=LE(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return zm()||jm()||Nl()}}const aT=oT;var yd="@firebase/auth",vd="1.7.9";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cT{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ce(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lT(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function uT(n){Pr(new Qn("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=r.options;ce(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const l={apiKey:o,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Gm(n)},u=new CI(r,s,i,l);return FI(u,t),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),Pr(new Qn("auth-internal",e=>{const t=Br(e.getProvider("auth").getImmediate());return(r=>new cT(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),tn(yd,vd,lT(n)),tn(yd,vd,"esm2017")}/**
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
 */const hT=300,dT=wm("authIdTokenMaxAge")||hT;let wd=null;const fT=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>dT)return;const s=t==null?void 0:t.token;wd!==s&&(wd=s,await fetch(n,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function cp(n=xm()){const e=Ia(n,"auth");if(e.isInitialized())return e.getImmediate();const t=jI(n,{popupRedirectResolver:aT,persistence:[yE,oE,tp]}),r=wm("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=fT(i.toString());nE(t,o,()=>o(t.currentUser)),tE(t,c=>o(c))}}const s=ym("auth");return s&&UI(t,`http://${s}`),t}function mT(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}NI({loadJS(n){return new Promise((e,t)=>{const r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=s=>{const i=nn("internal-error");i.customData=s,t(i)},r.type="text/javascript",r.charset="UTF-8",mT().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});uT("Browser");var Id=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var br,lp;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(A,w){function I(){}I.prototype=w.prototype,A.D=w.prototype,A.prototype=new I,A.prototype.constructor=A,A.C=function(S,R,C){for(var b=Array(arguments.length-2),Ne=2;Ne<arguments.length;Ne++)b[Ne-2]=arguments[Ne];return w.prototype[R].apply(S,b)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(A,w,I){I||(I=0);var S=Array(16);if(typeof w=="string")for(var R=0;16>R;++R)S[R]=w.charCodeAt(I++)|w.charCodeAt(I++)<<8|w.charCodeAt(I++)<<16|w.charCodeAt(I++)<<24;else for(R=0;16>R;++R)S[R]=w[I++]|w[I++]<<8|w[I++]<<16|w[I++]<<24;w=A.g[0],I=A.g[1],R=A.g[2];var C=A.g[3],b=w+(C^I&(R^C))+S[0]+3614090360&4294967295;w=I+(b<<7&4294967295|b>>>25),b=C+(R^w&(I^R))+S[1]+3905402710&4294967295,C=w+(b<<12&4294967295|b>>>20),b=R+(I^C&(w^I))+S[2]+606105819&4294967295,R=C+(b<<17&4294967295|b>>>15),b=I+(w^R&(C^w))+S[3]+3250441966&4294967295,I=R+(b<<22&4294967295|b>>>10),b=w+(C^I&(R^C))+S[4]+4118548399&4294967295,w=I+(b<<7&4294967295|b>>>25),b=C+(R^w&(I^R))+S[5]+1200080426&4294967295,C=w+(b<<12&4294967295|b>>>20),b=R+(I^C&(w^I))+S[6]+2821735955&4294967295,R=C+(b<<17&4294967295|b>>>15),b=I+(w^R&(C^w))+S[7]+4249261313&4294967295,I=R+(b<<22&4294967295|b>>>10),b=w+(C^I&(R^C))+S[8]+1770035416&4294967295,w=I+(b<<7&4294967295|b>>>25),b=C+(R^w&(I^R))+S[9]+2336552879&4294967295,C=w+(b<<12&4294967295|b>>>20),b=R+(I^C&(w^I))+S[10]+4294925233&4294967295,R=C+(b<<17&4294967295|b>>>15),b=I+(w^R&(C^w))+S[11]+2304563134&4294967295,I=R+(b<<22&4294967295|b>>>10),b=w+(C^I&(R^C))+S[12]+1804603682&4294967295,w=I+(b<<7&4294967295|b>>>25),b=C+(R^w&(I^R))+S[13]+4254626195&4294967295,C=w+(b<<12&4294967295|b>>>20),b=R+(I^C&(w^I))+S[14]+2792965006&4294967295,R=C+(b<<17&4294967295|b>>>15),b=I+(w^R&(C^w))+S[15]+1236535329&4294967295,I=R+(b<<22&4294967295|b>>>10),b=w+(R^C&(I^R))+S[1]+4129170786&4294967295,w=I+(b<<5&4294967295|b>>>27),b=C+(I^R&(w^I))+S[6]+3225465664&4294967295,C=w+(b<<9&4294967295|b>>>23),b=R+(w^I&(C^w))+S[11]+643717713&4294967295,R=C+(b<<14&4294967295|b>>>18),b=I+(C^w&(R^C))+S[0]+3921069994&4294967295,I=R+(b<<20&4294967295|b>>>12),b=w+(R^C&(I^R))+S[5]+3593408605&4294967295,w=I+(b<<5&4294967295|b>>>27),b=C+(I^R&(w^I))+S[10]+38016083&4294967295,C=w+(b<<9&4294967295|b>>>23),b=R+(w^I&(C^w))+S[15]+3634488961&4294967295,R=C+(b<<14&4294967295|b>>>18),b=I+(C^w&(R^C))+S[4]+3889429448&4294967295,I=R+(b<<20&4294967295|b>>>12),b=w+(R^C&(I^R))+S[9]+568446438&4294967295,w=I+(b<<5&4294967295|b>>>27),b=C+(I^R&(w^I))+S[14]+3275163606&4294967295,C=w+(b<<9&4294967295|b>>>23),b=R+(w^I&(C^w))+S[3]+4107603335&4294967295,R=C+(b<<14&4294967295|b>>>18),b=I+(C^w&(R^C))+S[8]+1163531501&4294967295,I=R+(b<<20&4294967295|b>>>12),b=w+(R^C&(I^R))+S[13]+2850285829&4294967295,w=I+(b<<5&4294967295|b>>>27),b=C+(I^R&(w^I))+S[2]+4243563512&4294967295,C=w+(b<<9&4294967295|b>>>23),b=R+(w^I&(C^w))+S[7]+1735328473&4294967295,R=C+(b<<14&4294967295|b>>>18),b=I+(C^w&(R^C))+S[12]+2368359562&4294967295,I=R+(b<<20&4294967295|b>>>12),b=w+(I^R^C)+S[5]+4294588738&4294967295,w=I+(b<<4&4294967295|b>>>28),b=C+(w^I^R)+S[8]+2272392833&4294967295,C=w+(b<<11&4294967295|b>>>21),b=R+(C^w^I)+S[11]+1839030562&4294967295,R=C+(b<<16&4294967295|b>>>16),b=I+(R^C^w)+S[14]+4259657740&4294967295,I=R+(b<<23&4294967295|b>>>9),b=w+(I^R^C)+S[1]+2763975236&4294967295,w=I+(b<<4&4294967295|b>>>28),b=C+(w^I^R)+S[4]+1272893353&4294967295,C=w+(b<<11&4294967295|b>>>21),b=R+(C^w^I)+S[7]+4139469664&4294967295,R=C+(b<<16&4294967295|b>>>16),b=I+(R^C^w)+S[10]+3200236656&4294967295,I=R+(b<<23&4294967295|b>>>9),b=w+(I^R^C)+S[13]+681279174&4294967295,w=I+(b<<4&4294967295|b>>>28),b=C+(w^I^R)+S[0]+3936430074&4294967295,C=w+(b<<11&4294967295|b>>>21),b=R+(C^w^I)+S[3]+3572445317&4294967295,R=C+(b<<16&4294967295|b>>>16),b=I+(R^C^w)+S[6]+76029189&4294967295,I=R+(b<<23&4294967295|b>>>9),b=w+(I^R^C)+S[9]+3654602809&4294967295,w=I+(b<<4&4294967295|b>>>28),b=C+(w^I^R)+S[12]+3873151461&4294967295,C=w+(b<<11&4294967295|b>>>21),b=R+(C^w^I)+S[15]+530742520&4294967295,R=C+(b<<16&4294967295|b>>>16),b=I+(R^C^w)+S[2]+3299628645&4294967295,I=R+(b<<23&4294967295|b>>>9),b=w+(R^(I|~C))+S[0]+4096336452&4294967295,w=I+(b<<6&4294967295|b>>>26),b=C+(I^(w|~R))+S[7]+1126891415&4294967295,C=w+(b<<10&4294967295|b>>>22),b=R+(w^(C|~I))+S[14]+2878612391&4294967295,R=C+(b<<15&4294967295|b>>>17),b=I+(C^(R|~w))+S[5]+4237533241&4294967295,I=R+(b<<21&4294967295|b>>>11),b=w+(R^(I|~C))+S[12]+1700485571&4294967295,w=I+(b<<6&4294967295|b>>>26),b=C+(I^(w|~R))+S[3]+2399980690&4294967295,C=w+(b<<10&4294967295|b>>>22),b=R+(w^(C|~I))+S[10]+4293915773&4294967295,R=C+(b<<15&4294967295|b>>>17),b=I+(C^(R|~w))+S[1]+2240044497&4294967295,I=R+(b<<21&4294967295|b>>>11),b=w+(R^(I|~C))+S[8]+1873313359&4294967295,w=I+(b<<6&4294967295|b>>>26),b=C+(I^(w|~R))+S[15]+4264355552&4294967295,C=w+(b<<10&4294967295|b>>>22),b=R+(w^(C|~I))+S[6]+2734768916&4294967295,R=C+(b<<15&4294967295|b>>>17),b=I+(C^(R|~w))+S[13]+1309151649&4294967295,I=R+(b<<21&4294967295|b>>>11),b=w+(R^(I|~C))+S[4]+4149444226&4294967295,w=I+(b<<6&4294967295|b>>>26),b=C+(I^(w|~R))+S[11]+3174756917&4294967295,C=w+(b<<10&4294967295|b>>>22),b=R+(w^(C|~I))+S[2]+718787259&4294967295,R=C+(b<<15&4294967295|b>>>17),b=I+(C^(R|~w))+S[9]+3951481745&4294967295,A.g[0]=A.g[0]+w&4294967295,A.g[1]=A.g[1]+(R+(b<<21&4294967295|b>>>11))&4294967295,A.g[2]=A.g[2]+R&4294967295,A.g[3]=A.g[3]+C&4294967295}r.prototype.u=function(A,w){w===void 0&&(w=A.length);for(var I=w-this.blockSize,S=this.B,R=this.h,C=0;C<w;){if(R==0)for(;C<=I;)s(this,A,C),C+=this.blockSize;if(typeof A=="string"){for(;C<w;)if(S[R++]=A.charCodeAt(C++),R==this.blockSize){s(this,S),R=0;break}}else for(;C<w;)if(S[R++]=A[C++],R==this.blockSize){s(this,S),R=0;break}}this.h=R,this.o+=w},r.prototype.v=function(){var A=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);A[0]=128;for(var w=1;w<A.length-8;++w)A[w]=0;var I=8*this.o;for(w=A.length-8;w<A.length;++w)A[w]=I&255,I/=256;for(this.u(A),A=Array(16),w=I=0;4>w;++w)for(var S=0;32>S;S+=8)A[I++]=this.g[w]>>>S&255;return A};function i(A,w){var I=c;return Object.prototype.hasOwnProperty.call(I,A)?I[A]:I[A]=w(A)}function o(A,w){this.h=w;for(var I=[],S=!0,R=A.length-1;0<=R;R--){var C=A[R]|0;S&&C==w||(I[R]=C,S=!1)}this.g=I}var c={};function l(A){return-128<=A&&128>A?i(A,function(w){return new o([w|0],0>w?-1:0)}):new o([A|0],0>A?-1:0)}function u(A){if(isNaN(A)||!isFinite(A))return m;if(0>A)return T(u(-A));for(var w=[],I=1,S=0;A>=I;S++)w[S]=A/I|0,I*=4294967296;return new o(w,0)}function d(A,w){if(A.length==0)throw Error("number format error: empty string");if(w=w||10,2>w||36<w)throw Error("radix out of range: "+w);if(A.charAt(0)=="-")return T(d(A.substring(1),w));if(0<=A.indexOf("-"))throw Error('number format error: interior "-" character');for(var I=u(Math.pow(w,8)),S=m,R=0;R<A.length;R+=8){var C=Math.min(8,A.length-R),b=parseInt(A.substring(R,R+C),w);8>C?(C=u(Math.pow(w,C)),S=S.j(C).add(u(b))):(S=S.j(I),S=S.add(u(b)))}return S}var m=l(0),g=l(1),_=l(16777216);n=o.prototype,n.m=function(){if(x(this))return-T(this).m();for(var A=0,w=1,I=0;I<this.g.length;I++){var S=this.i(I);A+=(0<=S?S:4294967296+S)*w,w*=4294967296}return A},n.toString=function(A){if(A=A||10,2>A||36<A)throw Error("radix out of range: "+A);if(v(this))return"0";if(x(this))return"-"+T(this).toString(A);for(var w=u(Math.pow(A,6)),I=this,S="";;){var R=O(I,w).g;I=N(I,R.j(w));var C=((0<I.g.length?I.g[0]:I.h)>>>0).toString(A);if(I=R,v(I))return C+S;for(;6>C.length;)C="0"+C;S=C+S}},n.i=function(A){return 0>A?0:A<this.g.length?this.g[A]:this.h};function v(A){if(A.h!=0)return!1;for(var w=0;w<A.g.length;w++)if(A.g[w]!=0)return!1;return!0}function x(A){return A.h==-1}n.l=function(A){return A=N(this,A),x(A)?-1:v(A)?0:1};function T(A){for(var w=A.g.length,I=[],S=0;S<w;S++)I[S]=~A.g[S];return new o(I,~A.h).add(g)}n.abs=function(){return x(this)?T(this):this},n.add=function(A){for(var w=Math.max(this.g.length,A.g.length),I=[],S=0,R=0;R<=w;R++){var C=S+(this.i(R)&65535)+(A.i(R)&65535),b=(C>>>16)+(this.i(R)>>>16)+(A.i(R)>>>16);S=b>>>16,C&=65535,b&=65535,I[R]=b<<16|C}return new o(I,I[I.length-1]&-2147483648?-1:0)};function N(A,w){return A.add(T(w))}n.j=function(A){if(v(this)||v(A))return m;if(x(this))return x(A)?T(this).j(T(A)):T(T(this).j(A));if(x(A))return T(this.j(T(A)));if(0>this.l(_)&&0>A.l(_))return u(this.m()*A.m());for(var w=this.g.length+A.g.length,I=[],S=0;S<2*w;S++)I[S]=0;for(S=0;S<this.g.length;S++)for(var R=0;R<A.g.length;R++){var C=this.i(S)>>>16,b=this.i(S)&65535,Ne=A.i(R)>>>16,ct=A.i(R)&65535;I[2*S+2*R]+=b*ct,U(I,2*S+2*R),I[2*S+2*R+1]+=C*ct,U(I,2*S+2*R+1),I[2*S+2*R+1]+=b*Ne,U(I,2*S+2*R+1),I[2*S+2*R+2]+=C*Ne,U(I,2*S+2*R+2)}for(S=0;S<w;S++)I[S]=I[2*S+1]<<16|I[2*S];for(S=w;S<2*w;S++)I[S]=0;return new o(I,0)};function U(A,w){for(;(A[w]&65535)!=A[w];)A[w+1]+=A[w]>>>16,A[w]&=65535,w++}function F(A,w){this.g=A,this.h=w}function O(A,w){if(v(w))throw Error("division by zero");if(v(A))return new F(m,m);if(x(A))return w=O(T(A),w),new F(T(w.g),T(w.h));if(x(w))return w=O(A,T(w)),new F(T(w.g),w.h);if(30<A.g.length){if(x(A)||x(w))throw Error("slowDivide_ only works with positive integers.");for(var I=g,S=w;0>=S.l(A);)I=V(I),S=V(S);var R=K(I,1),C=K(S,1);for(S=K(S,2),I=K(I,2);!v(S);){var b=C.add(S);0>=b.l(A)&&(R=R.add(I),C=b),S=K(S,1),I=K(I,1)}return w=N(A,R.j(w)),new F(R,w)}for(R=m;0<=A.l(w);){for(I=Math.max(1,Math.floor(A.m()/w.m())),S=Math.ceil(Math.log(I)/Math.LN2),S=48>=S?1:Math.pow(2,S-48),C=u(I),b=C.j(w);x(b)||0<b.l(A);)I-=S,C=u(I),b=C.j(w);v(C)&&(C=g),R=R.add(C),A=N(A,b)}return new F(R,A)}n.A=function(A){return O(this,A).h},n.and=function(A){for(var w=Math.max(this.g.length,A.g.length),I=[],S=0;S<w;S++)I[S]=this.i(S)&A.i(S);return new o(I,this.h&A.h)},n.or=function(A){for(var w=Math.max(this.g.length,A.g.length),I=[],S=0;S<w;S++)I[S]=this.i(S)|A.i(S);return new o(I,this.h|A.h)},n.xor=function(A){for(var w=Math.max(this.g.length,A.g.length),I=[],S=0;S<w;S++)I[S]=this.i(S)^A.i(S);return new o(I,this.h^A.h)};function V(A){for(var w=A.g.length+1,I=[],S=0;S<w;S++)I[S]=A.i(S)<<1|A.i(S-1)>>>31;return new o(I,A.h)}function K(A,w){var I=w>>5;w%=32;for(var S=A.g.length-I,R=[],C=0;C<S;C++)R[C]=0<w?A.i(C+I)>>>w|A.i(C+I+1)<<32-w:A.i(C+I);return new o(R,A.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,lp=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=u,o.fromString=d,br=o}).apply(typeof Id<"u"?Id:typeof self<"u"?self:typeof window<"u"?window:{});var wo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var up,oi,hp,Vo,Kc,dp,fp,mp;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,h,p){return a==Array.prototype||a==Object.prototype||(a[h]=p.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof wo=="object"&&wo];for(var h=0;h<a.length;++h){var p=a[h];if(p&&p.Math==Math)return p}throw Error("Cannot find global object")}var r=t(this);function s(a,h){if(h)e:{var p=r;a=a.split(".");for(var y=0;y<a.length-1;y++){var k=a[y];if(!(k in p))break e;p=p[k]}a=a[a.length-1],y=p[a],h=h(y),h!=y&&h!=null&&e(p,a,{configurable:!0,writable:!0,value:h})}}function i(a,h){a instanceof String&&(a+="");var p=0,y=!1,k={next:function(){if(!y&&p<a.length){var M=p++;return{value:h(M,a[M]),done:!1}}return y=!0,{done:!0,value:void 0}}};return k[Symbol.iterator]=function(){return k},k}s("Array.prototype.values",function(a){return a||function(){return i(this,function(h,p){return p})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},c=this||self;function l(a){var h=typeof a;return h=h!="object"?h:a?Array.isArray(a)?"array":h:"null",h=="array"||h=="object"&&typeof a.length=="number"}function u(a){var h=typeof a;return h=="object"&&a!=null||h=="function"}function d(a,h,p){return a.call.apply(a.bind,arguments)}function m(a,h,p){if(!a)throw Error();if(2<arguments.length){var y=Array.prototype.slice.call(arguments,2);return function(){var k=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(k,y),a.apply(h,k)}}return function(){return a.apply(h,arguments)}}function g(a,h,p){return g=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?d:m,g.apply(null,arguments)}function _(a,h){var p=Array.prototype.slice.call(arguments,1);return function(){var y=p.slice();return y.push.apply(y,arguments),a.apply(this,y)}}function v(a,h){function p(){}p.prototype=h.prototype,a.aa=h.prototype,a.prototype=new p,a.prototype.constructor=a,a.Qb=function(y,k,M){for(var W=Array(arguments.length-2),Ae=2;Ae<arguments.length;Ae++)W[Ae-2]=arguments[Ae];return h.prototype[k].apply(y,W)}}function x(a){const h=a.length;if(0<h){const p=Array(h);for(let y=0;y<h;y++)p[y]=a[y];return p}return[]}function T(a,h){for(let p=1;p<arguments.length;p++){const y=arguments[p];if(l(y)){const k=a.length||0,M=y.length||0;a.length=k+M;for(let W=0;W<M;W++)a[k+W]=y[W]}else a.push(y)}}class N{constructor(h,p){this.i=h,this.j=p,this.h=0,this.g=null}get(){let h;return 0<this.h?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function U(a){return/^[\s\xa0]*$/.test(a)}function F(){var a=c.navigator;return a&&(a=a.userAgent)?a:""}function O(a){return O[" "](a),a}O[" "]=function(){};var V=F().indexOf("Gecko")!=-1&&!(F().toLowerCase().indexOf("webkit")!=-1&&F().indexOf("Edge")==-1)&&!(F().indexOf("Trident")!=-1||F().indexOf("MSIE")!=-1)&&F().indexOf("Edge")==-1;function K(a,h,p){for(const y in a)h.call(p,a[y],y,a)}function A(a,h){for(const p in a)h.call(void 0,a[p],p,a)}function w(a){const h={};for(const p in a)h[p]=a[p];return h}const I="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function S(a,h){let p,y;for(let k=1;k<arguments.length;k++){y=arguments[k];for(p in y)a[p]=y[p];for(let M=0;M<I.length;M++)p=I[M],Object.prototype.hasOwnProperty.call(y,p)&&(a[p]=y[p])}}function R(a){var h=1;a=a.split(":");const p=[];for(;0<h&&a.length;)p.push(a.shift()),h--;return a.length&&p.push(a.join(":")),p}function C(a){c.setTimeout(()=>{throw a},0)}function b(){var a=ie;let h=null;return a.g&&(h=a.g,a.g=a.g.next,a.g||(a.h=null),h.next=null),h}class Ne{constructor(){this.h=this.g=null}add(h,p){const y=ct.get();y.set(h,p),this.h?this.h.next=y:this.g=y,this.h=y}}var ct=new N(()=>new ke,a=>a.reset());class ke{constructor(){this.next=this.g=this.h=null}set(h,p){this.h=h,this.g=p,this.next=null}reset(){this.next=this.g=this.h=null}}let ee,le=!1,ie=new Ne,xe=()=>{const a=c.Promise.resolve(void 0);ee=()=>{a.then(Jt)}};var Jt=()=>{for(var a;a=b();){try{a.h.call(a.g)}catch(p){C(p)}var h=ct;h.j(a),100>h.h&&(h.h++,a.next=h.g,h.g=a)}le=!1};function Ze(){this.s=this.s,this.C=this.C}Ze.prototype.s=!1,Ze.prototype.ma=function(){this.s||(this.s=!0,this.N())},Ze.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function H(a,h){this.type=a,this.g=this.target=h,this.defaultPrevented=!1}H.prototype.h=function(){this.defaultPrevented=!0};var Y=(function(){if(!c.addEventListener||!Object.defineProperty)return!1;var a=!1,h=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const p=()=>{};c.addEventListener("test",p,h),c.removeEventListener("test",p,h)}catch{}return a})();function ne(a,h){if(H.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var p=this.type=a.type,y=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=h,h=a.relatedTarget){if(V){e:{try{O(h.nodeName);var k=!0;break e}catch{}k=!1}k||(h=null)}}else p=="mouseover"?h=a.fromElement:p=="mouseout"&&(h=a.toElement);this.relatedTarget=h,y?(this.clientX=y.clientX!==void 0?y.clientX:y.pageX,this.clientY=y.clientY!==void 0?y.clientY:y.pageY,this.screenX=y.screenX||0,this.screenY=y.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:De[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&ne.aa.h.call(this)}}v(ne,H);var De={2:"touch",3:"pen",4:"mouse"};ne.prototype.h=function(){ne.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var _e="closure_listenable_"+(1e6*Math.random()|0),et=0;function ze(a,h,p,y,k){this.listener=a,this.proxy=null,this.src=h,this.type=p,this.capture=!!y,this.ha=k,this.key=++et,this.da=this.fa=!1}function dt(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Dt(a){this.src=a,this.g={},this.h=0}Dt.prototype.add=function(a,h,p,y,k){var M=a.toString();a=this.g[M],a||(a=this.g[M]=[],this.h++);var W=or(a,h,y,k);return-1<W?(h=a[W],p||(h.fa=!1)):(h=new ze(h,this.src,M,!!y,k),h.fa=p,a.push(h)),h};function An(a,h){var p=h.type;if(p in a.g){var y=a.g[p],k=Array.prototype.indexOf.call(y,h,void 0),M;(M=0<=k)&&Array.prototype.splice.call(y,k,1),M&&(dt(h),a.g[p].length==0&&(delete a.g[p],a.h--))}}function or(a,h,p,y){for(var k=0;k<a.length;++k){var M=a[k];if(!M.da&&M.listener==h&&M.capture==!!p&&M.ha==y)return k}return-1}var ar="closure_lm_"+(1e6*Math.random()|0),tt={};function Me(a,h,p,y,k){if(Array.isArray(h)){for(var M=0;M<h.length;M++)Me(a,h[M],p,y,k);return null}return p=hr(p),a&&a[_e]?a.K(h,p,u(y)?!!y.capture:!1,k):cr(a,h,p,!1,y,k)}function cr(a,h,p,y,k,M){if(!h)throw Error("Invalid event type");var W=u(k)?!!k.capture:!!k,Ae=ln(a);if(Ae||(a[ar]=Ae=new Dt(a)),p=Ae.add(h,p,y,W,M),p.proxy)return p;if(y=lr(),p.proxy=y,y.src=a,y.listener=p,a.addEventListener)Y||(k=W),k===void 0&&(k=!1),a.addEventListener(h.toString(),y,k);else if(a.attachEvent)a.attachEvent(ur(h.toString()),y);else if(a.addListener&&a.removeListener)a.addListener(y);else throw Error("addEventListener and attachEvent are unavailable.");return p}function lr(){function a(p){return h.call(a.src,a.listener,p)}const h=cn;return a}function an(a,h,p,y,k){if(Array.isArray(h))for(var M=0;M<h.length;M++)an(a,h[M],p,y,k);else y=u(y)?!!y.capture:!!y,p=hr(p),a&&a[_e]?(a=a.i,h=String(h).toString(),h in a.g&&(M=a.g[h],p=or(M,p,y,k),-1<p&&(dt(M[p]),Array.prototype.splice.call(M,p,1),M.length==0&&(delete a.g[h],a.h--)))):a&&(a=ln(a))&&(h=a.g[h.toString()],a=-1,h&&(a=or(h,p,y,k)),(p=-1<a?h[a]:null)&&Vt(p))}function Vt(a){if(typeof a!="number"&&a&&!a.da){var h=a.src;if(h&&h[_e])An(h.i,a);else{var p=a.type,y=a.proxy;h.removeEventListener?h.removeEventListener(p,y,a.capture):h.detachEvent?h.detachEvent(ur(p),y):h.addListener&&h.removeListener&&h.removeListener(y),(p=ln(h))?(An(p,a),p.h==0&&(p.src=null,h[ar]=null)):dt(a)}}}function ur(a){return a in tt?tt[a]:tt[a]="on"+a}function cn(a,h){if(a.da)a=!0;else{h=new ne(h,this);var p=a.listener,y=a.ha||a.src;a.fa&&Vt(a),a=p.call(y,h)}return a}function ln(a){return a=a[ar],a instanceof Dt?a:null}var Sn="__closure_events_fn_"+(1e9*Math.random()>>>0);function hr(a){return typeof a=="function"?a:(a[Sn]||(a[Sn]=function(h){return a.handleEvent(h)}),a[Sn])}function Fe(){Ze.call(this),this.i=new Dt(this),this.M=this,this.F=null}v(Fe,Ze),Fe.prototype[_e]=!0,Fe.prototype.removeEventListener=function(a,h,p,y){an(this,a,h,p,y)};function Ge(a,h){var p,y=a.F;if(y)for(p=[];y;y=y.F)p.push(y);if(a=a.M,y=h.type||h,typeof h=="string")h=new H(h,a);else if(h instanceof H)h.target=h.target||a;else{var k=h;h=new H(y,a),S(h,k)}if(k=!0,p)for(var M=p.length-1;0<=M;M--){var W=h.g=p[M];k=un(W,y,!0,h)&&k}if(W=h.g=a,k=un(W,y,!0,h)&&k,k=un(W,y,!1,h)&&k,p)for(M=0;M<p.length;M++)W=h.g=p[M],k=un(W,y,!1,h)&&k}Fe.prototype.N=function(){if(Fe.aa.N.call(this),this.i){var a=this.i,h;for(h in a.g){for(var p=a.g[h],y=0;y<p.length;y++)dt(p[y]);delete a.g[h],a.h--}}this.F=null},Fe.prototype.K=function(a,h,p,y){return this.i.add(String(a),h,!1,p,y)},Fe.prototype.L=function(a,h,p,y){return this.i.add(String(a),h,!0,p,y)};function un(a,h,p,y){if(h=a.i.g[String(h)],!h)return!0;h=h.concat();for(var k=!0,M=0;M<h.length;++M){var W=h[M];if(W&&!W.da&&W.capture==p){var Ae=W.listener,lt=W.ha||W.src;W.fa&&An(a.i,W),k=Ae.call(lt,y)!==!1&&k}}return k&&!y.defaultPrevented}function Rn(a,h,p){if(typeof a=="function")p&&(a=g(a,p));else if(a&&typeof a.handleEvent=="function")a=g(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(h)?-1:c.setTimeout(a,h||0)}function L(a){a.g=Rn(()=>{a.g=null,a.i&&(a.i=!1,L(a))},a.l);const h=a.h;a.h=null,a.m.apply(null,h)}class $ extends Ze{constructor(h,p){super(),this.m=h,this.l=p,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:L(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function P(a){Ze.call(this),this.h=a,this.g={}}v(P,Ze);var q=[];function se(a){K(a.g,function(h,p){this.g.hasOwnProperty(p)&&Vt(h)},a),a.g={}}P.prototype.N=function(){P.aa.N.call(this),se(this)},P.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var oe=c.JSON.stringify,ae=c.JSON.parse,ve=class{stringify(a){return c.JSON.stringify(a,void 0)}parse(a){return c.JSON.parse(a,void 0)}};function it(){}it.prototype.h=null;function St(a){return a.h||(a.h=a.i())}function he(){}var wt={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Wa(){H.call(this,"d")}v(Wa,H);function Ha(){H.call(this,"c")}v(Ha,H);var dr={},Hu=null;function ro(){return Hu=Hu||new Fe}dr.La="serverreachability";function Qu(a){H.call(this,dr.La,a)}v(Qu,H);function Fs(a){const h=ro();Ge(h,new Qu(h))}dr.STAT_EVENT="statevent";function Ju(a,h){H.call(this,dr.STAT_EVENT,a),this.stat=h}v(Ju,H);function It(a){const h=ro();Ge(h,new Ju(h,a))}dr.Ma="timingevent";function Yu(a,h){H.call(this,dr.Ma,a),this.size=h}v(Yu,H);function Us(a,h){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){a()},h)}function Bs(){this.g=!0}Bs.prototype.xa=function(){this.g=!1};function X_(a,h,p,y,k,M){a.info(function(){if(a.g)if(M)for(var W="",Ae=M.split("&"),lt=0;lt<Ae.length;lt++){var we=Ae[lt].split("=");if(1<we.length){var ft=we[0];we=we[1];var mt=ft.split("_");W=2<=mt.length&&mt[1]=="type"?W+(ft+"="+we+"&"):W+(ft+"=redacted&")}}else W=null;else W=M;return"XMLHTTP REQ ("+y+") [attempt "+k+"]: "+h+`
`+p+`
`+W})}function Z_(a,h,p,y,k,M,W){a.info(function(){return"XMLHTTP RESP ("+y+") [ attempt "+k+"]: "+h+`
`+p+`
`+M+" "+W})}function Gr(a,h,p,y){a.info(function(){return"XMLHTTP TEXT ("+h+"): "+ty(a,p)+(y?" "+y:"")})}function ey(a,h){a.info(function(){return"TIMEOUT: "+h})}Bs.prototype.info=function(){};function ty(a,h){if(!a.g)return h;if(!h)return null;try{var p=JSON.parse(h);if(p){for(a=0;a<p.length;a++)if(Array.isArray(p[a])){var y=p[a];if(!(2>y.length)){var k=y[1];if(Array.isArray(k)&&!(1>k.length)){var M=k[0];if(M!="noop"&&M!="stop"&&M!="close")for(var W=1;W<k.length;W++)k[W]=""}}}}return oe(p)}catch{return h}}var so={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Xu={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Qa;function io(){}v(io,it),io.prototype.g=function(){return new XMLHttpRequest},io.prototype.i=function(){return{}},Qa=new io;function Pn(a,h,p,y){this.j=a,this.i=h,this.l=p,this.R=y||1,this.U=new P(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Zu}function Zu(){this.i=null,this.g="",this.h=!1}var eh={},Ja={};function Ya(a,h,p){a.L=1,a.v=lo(hn(h)),a.m=p,a.P=!0,th(a,null)}function th(a,h){a.F=Date.now(),oo(a),a.A=hn(a.v);var p=a.A,y=a.R;Array.isArray(y)||(y=[String(y)]),ph(p.i,"t",y),a.C=0,p=a.j.J,a.h=new Zu,a.g=Dh(a.j,p?h:null,!a.m),0<a.O&&(a.M=new $(g(a.Y,a,a.g),a.O)),h=a.U,p=a.g,y=a.ca;var k="readystatechange";Array.isArray(k)||(k&&(q[0]=k.toString()),k=q);for(var M=0;M<k.length;M++){var W=Me(p,k[M],y||h.handleEvent,!1,h.h||h);if(!W)break;h.g[W.key]=W}h=a.H?w(a.H):{},a.m?(a.u||(a.u="POST"),h["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,h)):(a.u="GET",a.g.ea(a.A,a.u,null,h)),Fs(),X_(a.i,a.u,a.A,a.l,a.R,a.m)}Pn.prototype.ca=function(a){a=a.target;const h=this.M;h&&dn(a)==3?h.j():this.Y(a)},Pn.prototype.Y=function(a){try{if(a==this.g)e:{const mt=dn(this.g);var h=this.g.Ba();const Hr=this.g.Z();if(!(3>mt)&&(mt!=3||this.g&&(this.h.h||this.g.oa()||Eh(this.g)))){this.J||mt!=4||h==7||(h==8||0>=Hr?Fs(3):Fs(2)),Xa(this);var p=this.g.Z();this.X=p;t:if(nh(this)){var y=Eh(this.g);a="";var k=y.length,M=dn(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){fr(this),$s(this);var W="";break t}this.h.i=new c.TextDecoder}for(h=0;h<k;h++)this.h.h=!0,a+=this.h.i.decode(y[h],{stream:!(M&&h==k-1)});y.length=0,this.h.g+=a,this.C=0,W=this.h.g}else W=this.g.oa();if(this.o=p==200,Z_(this.i,this.u,this.A,this.l,this.R,mt,p),this.o){if(this.T&&!this.K){t:{if(this.g){var Ae,lt=this.g;if((Ae=lt.g?lt.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!U(Ae)){var we=Ae;break t}}we=null}if(p=we)Gr(this.i,this.l,p,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Za(this,p);else{this.o=!1,this.s=3,It(12),fr(this),$s(this);break e}}if(this.P){p=!0;let zt;for(;!this.J&&this.C<W.length;)if(zt=ny(this,W),zt==Ja){mt==4&&(this.s=4,It(14),p=!1),Gr(this.i,this.l,null,"[Incomplete Response]");break}else if(zt==eh){this.s=4,It(15),Gr(this.i,this.l,W,"[Invalid Chunk]"),p=!1;break}else Gr(this.i,this.l,zt,null),Za(this,zt);if(nh(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),mt!=4||W.length!=0||this.h.h||(this.s=1,It(16),p=!1),this.o=this.o&&p,!p)Gr(this.i,this.l,W,"[Invalid Chunked Response]"),fr(this),$s(this);else if(0<W.length&&!this.W){this.W=!0;var ft=this.j;ft.g==this&&ft.ba&&!ft.M&&(ft.j.info("Great, no buffering proxy detected. Bytes received: "+W.length),ic(ft),ft.M=!0,It(11))}}else Gr(this.i,this.l,W,null),Za(this,W);mt==4&&fr(this),this.o&&!this.J&&(mt==4?Ph(this.j,this):(this.o=!1,oo(this)))}else vy(this.g),p==400&&0<W.indexOf("Unknown SID")?(this.s=3,It(12)):(this.s=0,It(13)),fr(this),$s(this)}}}catch{}finally{}};function nh(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function ny(a,h){var p=a.C,y=h.indexOf(`
`,p);return y==-1?Ja:(p=Number(h.substring(p,y)),isNaN(p)?eh:(y+=1,y+p>h.length?Ja:(h=h.slice(y,y+p),a.C=y+p,h)))}Pn.prototype.cancel=function(){this.J=!0,fr(this)};function oo(a){a.S=Date.now()+a.I,rh(a,a.I)}function rh(a,h){if(a.B!=null)throw Error("WatchDog timer not null");a.B=Us(g(a.ba,a),h)}function Xa(a){a.B&&(c.clearTimeout(a.B),a.B=null)}Pn.prototype.ba=function(){this.B=null;const a=Date.now();0<=a-this.S?(ey(this.i,this.A),this.L!=2&&(Fs(),It(17)),fr(this),this.s=2,$s(this)):rh(this,this.S-a)};function $s(a){a.j.G==0||a.J||Ph(a.j,a)}function fr(a){Xa(a);var h=a.M;h&&typeof h.ma=="function"&&h.ma(),a.M=null,se(a.U),a.g&&(h=a.g,a.g=null,h.abort(),h.ma())}function Za(a,h){try{var p=a.j;if(p.G!=0&&(p.g==a||ec(p.h,a))){if(!a.K&&ec(p.h,a)&&p.G==3){try{var y=p.Da.g.parse(h)}catch{y=null}if(Array.isArray(y)&&y.length==3){var k=y;if(k[0]==0){e:if(!p.u){if(p.g)if(p.g.F+3e3<a.F)go(p),mo(p);else break e;sc(p),It(18)}}else p.za=k[1],0<p.za-p.T&&37500>k[2]&&p.F&&p.v==0&&!p.C&&(p.C=Us(g(p.Za,p),6e3));if(1>=oh(p.h)&&p.ca){try{p.ca()}catch{}p.ca=void 0}}else pr(p,11)}else if((a.K||p.g==a)&&go(p),!U(h))for(k=p.Da.g.parse(h),h=0;h<k.length;h++){let we=k[h];if(p.T=we[0],we=we[1],p.G==2)if(we[0]=="c"){p.K=we[1],p.ia=we[2];const ft=we[3];ft!=null&&(p.la=ft,p.j.info("VER="+p.la));const mt=we[4];mt!=null&&(p.Aa=mt,p.j.info("SVER="+p.Aa));const Hr=we[5];Hr!=null&&typeof Hr=="number"&&0<Hr&&(y=1.5*Hr,p.L=y,p.j.info("backChannelRequestTimeoutMs_="+y)),y=p;const zt=a.g;if(zt){const yo=zt.g?zt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(yo){var M=y.h;M.g||yo.indexOf("spdy")==-1&&yo.indexOf("quic")==-1&&yo.indexOf("h2")==-1||(M.j=M.l,M.g=new Set,M.h&&(tc(M,M.h),M.h=null))}if(y.D){const oc=zt.g?zt.g.getResponseHeader("X-HTTP-Session-Id"):null;oc&&(y.ya=oc,Ce(y.I,y.D,oc))}}p.G=3,p.l&&p.l.ua(),p.ba&&(p.R=Date.now()-a.F,p.j.info("Handshake RTT: "+p.R+"ms")),y=p;var W=a;if(y.qa=kh(y,y.J?y.ia:null,y.W),W.K){ah(y.h,W);var Ae=W,lt=y.L;lt&&(Ae.I=lt),Ae.B&&(Xa(Ae),oo(Ae)),y.g=W}else Sh(y);0<p.i.length&&po(p)}else we[0]!="stop"&&we[0]!="close"||pr(p,7);else p.G==3&&(we[0]=="stop"||we[0]=="close"?we[0]=="stop"?pr(p,7):rc(p):we[0]!="noop"&&p.l&&p.l.ta(we),p.v=0)}}Fs(4)}catch{}}var ry=class{constructor(a,h){this.g=a,this.map=h}};function sh(a){this.l=a||10,c.PerformanceNavigationTiming?(a=c.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function ih(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function oh(a){return a.h?1:a.g?a.g.size:0}function ec(a,h){return a.h?a.h==h:a.g?a.g.has(h):!1}function tc(a,h){a.g?a.g.add(h):a.h=h}function ah(a,h){a.h&&a.h==h?a.h=null:a.g&&a.g.has(h)&&a.g.delete(h)}sh.prototype.cancel=function(){if(this.i=ch(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function ch(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let h=a.i;for(const p of a.g.values())h=h.concat(p.D);return h}return x(a.i)}function sy(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(l(a)){for(var h=[],p=a.length,y=0;y<p;y++)h.push(a[y]);return h}h=[],p=0;for(y in a)h[p++]=a[y];return h}function iy(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(l(a)||typeof a=="string"){var h=[];a=a.length;for(var p=0;p<a;p++)h.push(p);return h}h=[],p=0;for(const y in a)h[p++]=y;return h}}}function lh(a,h){if(a.forEach&&typeof a.forEach=="function")a.forEach(h,void 0);else if(l(a)||typeof a=="string")Array.prototype.forEach.call(a,h,void 0);else for(var p=iy(a),y=sy(a),k=y.length,M=0;M<k;M++)h.call(void 0,y[M],p&&p[M],a)}var uh=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function oy(a,h){if(a){a=a.split("&");for(var p=0;p<a.length;p++){var y=a[p].indexOf("="),k=null;if(0<=y){var M=a[p].substring(0,y);k=a[p].substring(y+1)}else M=a[p];h(M,k?decodeURIComponent(k.replace(/\+/g," ")):"")}}}function mr(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof mr){this.h=a.h,ao(this,a.j),this.o=a.o,this.g=a.g,co(this,a.s),this.l=a.l;var h=a.i,p=new Gs;p.i=h.i,h.g&&(p.g=new Map(h.g),p.h=h.h),hh(this,p),this.m=a.m}else a&&(h=String(a).match(uh))?(this.h=!1,ao(this,h[1]||"",!0),this.o=qs(h[2]||""),this.g=qs(h[3]||"",!0),co(this,h[4]),this.l=qs(h[5]||"",!0),hh(this,h[6]||"",!0),this.m=qs(h[7]||"")):(this.h=!1,this.i=new Gs(null,this.h))}mr.prototype.toString=function(){var a=[],h=this.j;h&&a.push(zs(h,dh,!0),":");var p=this.g;return(p||h=="file")&&(a.push("//"),(h=this.o)&&a.push(zs(h,dh,!0),"@"),a.push(encodeURIComponent(String(p)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),p=this.s,p!=null&&a.push(":",String(p))),(p=this.l)&&(this.g&&p.charAt(0)!="/"&&a.push("/"),a.push(zs(p,p.charAt(0)=="/"?ly:cy,!0))),(p=this.i.toString())&&a.push("?",p),(p=this.m)&&a.push("#",zs(p,hy)),a.join("")};function hn(a){return new mr(a)}function ao(a,h,p){a.j=p?qs(h,!0):h,a.j&&(a.j=a.j.replace(/:$/,""))}function co(a,h){if(h){if(h=Number(h),isNaN(h)||0>h)throw Error("Bad port number "+h);a.s=h}else a.s=null}function hh(a,h,p){h instanceof Gs?(a.i=h,dy(a.i,a.h)):(p||(h=zs(h,uy)),a.i=new Gs(h,a.h))}function Ce(a,h,p){a.i.set(h,p)}function lo(a){return Ce(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function qs(a,h){return a?h?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function zs(a,h,p){return typeof a=="string"?(a=encodeURI(a).replace(h,ay),p&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function ay(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var dh=/[#\/\?@]/g,cy=/[#\?:]/g,ly=/[#\?]/g,uy=/[#\?@]/g,hy=/#/g;function Gs(a,h){this.h=this.g=null,this.i=a||null,this.j=!!h}function Cn(a){a.g||(a.g=new Map,a.h=0,a.i&&oy(a.i,function(h,p){a.add(decodeURIComponent(h.replace(/\+/g," ")),p)}))}n=Gs.prototype,n.add=function(a,h){Cn(this),this.i=null,a=Kr(this,a);var p=this.g.get(a);return p||this.g.set(a,p=[]),p.push(h),this.h+=1,this};function fh(a,h){Cn(a),h=Kr(a,h),a.g.has(h)&&(a.i=null,a.h-=a.g.get(h).length,a.g.delete(h))}function mh(a,h){return Cn(a),h=Kr(a,h),a.g.has(h)}n.forEach=function(a,h){Cn(this),this.g.forEach(function(p,y){p.forEach(function(k){a.call(h,k,y,this)},this)},this)},n.na=function(){Cn(this);const a=Array.from(this.g.values()),h=Array.from(this.g.keys()),p=[];for(let y=0;y<h.length;y++){const k=a[y];for(let M=0;M<k.length;M++)p.push(h[y])}return p},n.V=function(a){Cn(this);let h=[];if(typeof a=="string")mh(this,a)&&(h=h.concat(this.g.get(Kr(this,a))));else{a=Array.from(this.g.values());for(let p=0;p<a.length;p++)h=h.concat(a[p])}return h},n.set=function(a,h){return Cn(this),this.i=null,a=Kr(this,a),mh(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[h]),this.h+=1,this},n.get=function(a,h){return a?(a=this.V(a),0<a.length?String(a[0]):h):h};function ph(a,h,p){fh(a,h),0<p.length&&(a.i=null,a.g.set(Kr(a,h),x(p)),a.h+=p.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],h=Array.from(this.g.keys());for(var p=0;p<h.length;p++){var y=h[p];const M=encodeURIComponent(String(y)),W=this.V(y);for(y=0;y<W.length;y++){var k=M;W[y]!==""&&(k+="="+encodeURIComponent(String(W[y]))),a.push(k)}}return this.i=a.join("&")};function Kr(a,h){return h=String(h),a.j&&(h=h.toLowerCase()),h}function dy(a,h){h&&!a.j&&(Cn(a),a.i=null,a.g.forEach(function(p,y){var k=y.toLowerCase();y!=k&&(fh(this,y),ph(this,k,p))},a)),a.j=h}function fy(a,h){const p=new Bs;if(c.Image){const y=new Image;y.onload=_(Nn,p,"TestLoadImage: loaded",!0,h,y),y.onerror=_(Nn,p,"TestLoadImage: error",!1,h,y),y.onabort=_(Nn,p,"TestLoadImage: abort",!1,h,y),y.ontimeout=_(Nn,p,"TestLoadImage: timeout",!1,h,y),c.setTimeout(function(){y.ontimeout&&y.ontimeout()},1e4),y.src=a}else h(!1)}function my(a,h){const p=new Bs,y=new AbortController,k=setTimeout(()=>{y.abort(),Nn(p,"TestPingServer: timeout",!1,h)},1e4);fetch(a,{signal:y.signal}).then(M=>{clearTimeout(k),M.ok?Nn(p,"TestPingServer: ok",!0,h):Nn(p,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(k),Nn(p,"TestPingServer: error",!1,h)})}function Nn(a,h,p,y,k){try{k&&(k.onload=null,k.onerror=null,k.onabort=null,k.ontimeout=null),y(p)}catch{}}function py(){this.g=new ve}function gy(a,h,p){const y=p||"";try{lh(a,function(k,M){let W=k;u(k)&&(W=oe(k)),h.push(y+M+"="+encodeURIComponent(W))})}catch(k){throw h.push(y+"type="+encodeURIComponent("_badmap")),k}}function uo(a){this.l=a.Ub||null,this.j=a.eb||!1}v(uo,it),uo.prototype.g=function(){return new ho(this.l,this.j)},uo.prototype.i=(function(a){return function(){return a}})({});function ho(a,h){Fe.call(this),this.D=a,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}v(ho,Fe),n=ho.prototype,n.open=function(a,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=h,this.readyState=1,Ws(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const h={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(h.body=a),(this.D||c).fetch(new Request(this.A,h)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Ks(this)),this.readyState=0},n.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,Ws(this)),this.g&&(this.readyState=3,Ws(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;gh(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function gh(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}n.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var h=a.value?a.value:new Uint8Array(0);(h=this.v.decode(h,{stream:!a.done}))&&(this.response=this.responseText+=h)}a.done?Ks(this):Ws(this),this.readyState==3&&gh(this)}},n.Ra=function(a){this.g&&(this.response=this.responseText=a,Ks(this))},n.Qa=function(a){this.g&&(this.response=a,Ks(this))},n.ga=function(){this.g&&Ks(this)};function Ks(a){a.readyState=4,a.l=null,a.j=null,a.v=null,Ws(a)}n.setRequestHeader=function(a,h){this.u.append(a,h)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],h=this.h.entries();for(var p=h.next();!p.done;)p=p.value,a.push(p[0]+": "+p[1]),p=h.next();return a.join(`\r
`)};function Ws(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(ho.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function _h(a){let h="";return K(a,function(p,y){h+=y,h+=":",h+=p,h+=`\r
`}),h}function nc(a,h,p){e:{for(y in p){var y=!1;break e}y=!0}y||(p=_h(p),typeof a=="string"?p!=null&&encodeURIComponent(String(p)):Ce(a,h,p))}function Ue(a){Fe.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}v(Ue,Fe);var _y=/^https?$/i,yy=["POST","PUT"];n=Ue.prototype,n.Ha=function(a){this.J=a},n.ea=function(a,h,p,y){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);h=h?h.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Qa.g(),this.v=this.o?St(this.o):St(Qa),this.g.onreadystatechange=g(this.Ea,this);try{this.B=!0,this.g.open(h,String(a),!0),this.B=!1}catch(M){yh(this,M);return}if(a=p||"",p=new Map(this.headers),y)if(Object.getPrototypeOf(y)===Object.prototype)for(var k in y)p.set(k,y[k]);else if(typeof y.keys=="function"&&typeof y.get=="function")for(const M of y.keys())p.set(M,y.get(M));else throw Error("Unknown input type for opt_headers: "+String(y));y=Array.from(p.keys()).find(M=>M.toLowerCase()=="content-type"),k=c.FormData&&a instanceof c.FormData,!(0<=Array.prototype.indexOf.call(yy,h,void 0))||y||k||p.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[M,W]of p)this.g.setRequestHeader(M,W);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Ih(this),this.u=!0,this.g.send(a),this.u=!1}catch(M){yh(this,M)}};function yh(a,h){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=h,a.m=5,vh(a),fo(a)}function vh(a){a.A||(a.A=!0,Ge(a,"complete"),Ge(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,Ge(this,"complete"),Ge(this,"abort"),fo(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),fo(this,!0)),Ue.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?wh(this):this.bb())},n.bb=function(){wh(this)};function wh(a){if(a.h&&typeof o<"u"&&(!a.v[1]||dn(a)!=4||a.Z()!=2)){if(a.u&&dn(a)==4)Rn(a.Ea,0,a);else if(Ge(a,"readystatechange"),dn(a)==4){a.h=!1;try{const W=a.Z();e:switch(W){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var p;if(!(p=h)){var y;if(y=W===0){var k=String(a.D).match(uh)[1]||null;!k&&c.self&&c.self.location&&(k=c.self.location.protocol.slice(0,-1)),y=!_y.test(k?k.toLowerCase():"")}p=y}if(p)Ge(a,"complete"),Ge(a,"success");else{a.m=6;try{var M=2<dn(a)?a.g.statusText:""}catch{M=""}a.l=M+" ["+a.Z()+"]",vh(a)}}finally{fo(a)}}}}function fo(a,h){if(a.g){Ih(a);const p=a.g,y=a.v[0]?()=>{}:null;a.g=null,a.v=null,h||Ge(a,"ready");try{p.onreadystatechange=y}catch{}}}function Ih(a){a.I&&(c.clearTimeout(a.I),a.I=null)}n.isActive=function(){return!!this.g};function dn(a){return a.g?a.g.readyState:0}n.Z=function(){try{return 2<dn(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(a){if(this.g){var h=this.g.responseText;return a&&h.indexOf(a)==0&&(h=h.substring(a.length)),ae(h)}};function Eh(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function vy(a){const h={};a=(a.g&&2<=dn(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let y=0;y<a.length;y++){if(U(a[y]))continue;var p=R(a[y]);const k=p[0];if(p=p[1],typeof p!="string")continue;p=p.trim();const M=h[k]||[];h[k]=M,M.push(p)}A(h,function(y){return y.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Hs(a,h,p){return p&&p.internalChannelParams&&p.internalChannelParams[a]||h}function Th(a){this.Aa=0,this.i=[],this.j=new Bs,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Hs("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Hs("baseRetryDelayMs",5e3,a),this.cb=Hs("retryDelaySeedMs",1e4,a),this.Wa=Hs("forwardChannelMaxRetries",2,a),this.wa=Hs("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new sh(a&&a.concurrentRequestLimit),this.Da=new py,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Th.prototype,n.la=8,n.G=1,n.connect=function(a,h,p,y){It(0),this.W=a,this.H=h||{},p&&y!==void 0&&(this.H.OSID=p,this.H.OAID=y),this.F=this.X,this.I=kh(this,null,this.W),po(this)};function rc(a){if(bh(a),a.G==3){var h=a.U++,p=hn(a.I);if(Ce(p,"SID",a.K),Ce(p,"RID",h),Ce(p,"TYPE","terminate"),Qs(a,p),h=new Pn(a,a.j,h),h.L=2,h.v=lo(hn(p)),p=!1,c.navigator&&c.navigator.sendBeacon)try{p=c.navigator.sendBeacon(h.v.toString(),"")}catch{}!p&&c.Image&&(new Image().src=h.v,p=!0),p||(h.g=Dh(h.j,null),h.g.ea(h.v)),h.F=Date.now(),oo(h)}Nh(a)}function mo(a){a.g&&(ic(a),a.g.cancel(),a.g=null)}function bh(a){mo(a),a.u&&(c.clearTimeout(a.u),a.u=null),go(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&c.clearTimeout(a.s),a.s=null)}function po(a){if(!ih(a.h)&&!a.s){a.s=!0;var h=a.Ga;ee||xe(),le||(ee(),le=!0),ie.add(h,a),a.B=0}}function wy(a,h){return oh(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=h.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=Us(g(a.Ga,a,h),Ch(a,a.B)),a.B++,!0)}n.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;const k=new Pn(this,this.j,a);let M=this.o;if(this.S&&(M?(M=w(M),S(M,this.S)):M=this.S),this.m!==null||this.O||(k.H=M,M=null),this.P)e:{for(var h=0,p=0;p<this.i.length;p++){t:{var y=this.i[p];if("__data__"in y.map&&(y=y.map.__data__,typeof y=="string")){y=y.length;break t}y=void 0}if(y===void 0)break;if(h+=y,4096<h){h=p;break e}if(h===4096||p===this.i.length-1){h=p+1;break e}}h=1e3}else h=1e3;h=Ah(this,k,h),p=hn(this.I),Ce(p,"RID",a),Ce(p,"CVER",22),this.D&&Ce(p,"X-HTTP-Session-Id",this.D),Qs(this,p),M&&(this.O?h="headers="+encodeURIComponent(String(_h(M)))+"&"+h:this.m&&nc(p,this.m,M)),tc(this.h,k),this.Ua&&Ce(p,"TYPE","init"),this.P?(Ce(p,"$req",h),Ce(p,"SID","null"),k.T=!0,Ya(k,p,null)):Ya(k,p,h),this.G=2}}else this.G==3&&(a?xh(this,a):this.i.length==0||ih(this.h)||xh(this))};function xh(a,h){var p;h?p=h.l:p=a.U++;const y=hn(a.I);Ce(y,"SID",a.K),Ce(y,"RID",p),Ce(y,"AID",a.T),Qs(a,y),a.m&&a.o&&nc(y,a.m,a.o),p=new Pn(a,a.j,p,a.B+1),a.m===null&&(p.H=a.o),h&&(a.i=h.D.concat(a.i)),h=Ah(a,p,1e3),p.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),tc(a.h,p),Ya(p,y,h)}function Qs(a,h){a.H&&K(a.H,function(p,y){Ce(h,y,p)}),a.l&&lh({},function(p,y){Ce(h,y,p)})}function Ah(a,h,p){p=Math.min(a.i.length,p);var y=a.l?g(a.l.Na,a.l,a):null;e:{var k=a.i;let M=-1;for(;;){const W=["count="+p];M==-1?0<p?(M=k[0].g,W.push("ofs="+M)):M=0:W.push("ofs="+M);let Ae=!0;for(let lt=0;lt<p;lt++){let we=k[lt].g;const ft=k[lt].map;if(we-=M,0>we)M=Math.max(0,k[lt].g-100),Ae=!1;else try{gy(ft,W,"req"+we+"_")}catch{y&&y(ft)}}if(Ae){y=W.join("&");break e}}}return a=a.i.splice(0,p),h.D=a,y}function Sh(a){if(!a.g&&!a.u){a.Y=1;var h=a.Fa;ee||xe(),le||(ee(),le=!0),ie.add(h,a),a.v=0}}function sc(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=Us(g(a.Fa,a),Ch(a,a.v)),a.v++,!0)}n.Fa=function(){if(this.u=null,Rh(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=Us(g(this.ab,this),a)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,It(10),mo(this),Rh(this))};function ic(a){a.A!=null&&(c.clearTimeout(a.A),a.A=null)}function Rh(a){a.g=new Pn(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var h=hn(a.qa);Ce(h,"RID","rpc"),Ce(h,"SID",a.K),Ce(h,"AID",a.T),Ce(h,"CI",a.F?"0":"1"),!a.F&&a.ja&&Ce(h,"TO",a.ja),Ce(h,"TYPE","xmlhttp"),Qs(a,h),a.m&&a.o&&nc(h,a.m,a.o),a.L&&(a.g.I=a.L);var p=a.g;a=a.ia,p.L=1,p.v=lo(hn(h)),p.m=null,p.P=!0,th(p,a)}n.Za=function(){this.C!=null&&(this.C=null,mo(this),sc(this),It(19))};function go(a){a.C!=null&&(c.clearTimeout(a.C),a.C=null)}function Ph(a,h){var p=null;if(a.g==h){go(a),ic(a),a.g=null;var y=2}else if(ec(a.h,h))p=h.D,ah(a.h,h),y=1;else return;if(a.G!=0){if(h.o)if(y==1){p=h.m?h.m.length:0,h=Date.now()-h.F;var k=a.B;y=ro(),Ge(y,new Yu(y,p)),po(a)}else Sh(a);else if(k=h.s,k==3||k==0&&0<h.X||!(y==1&&wy(a,h)||y==2&&sc(a)))switch(p&&0<p.length&&(h=a.h,h.i=h.i.concat(p)),k){case 1:pr(a,5);break;case 4:pr(a,10);break;case 3:pr(a,6);break;default:pr(a,2)}}}function Ch(a,h){let p=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(p*=2),p*h}function pr(a,h){if(a.j.info("Error code "+h),h==2){var p=g(a.fb,a),y=a.Xa;const k=!y;y=new mr(y||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||ao(y,"https"),lo(y),k?fy(y.toString(),p):my(y.toString(),p)}else It(2);a.G=0,a.l&&a.l.sa(h),Nh(a),bh(a)}n.fb=function(a){a?(this.j.info("Successfully pinged google.com"),It(2)):(this.j.info("Failed to ping google.com"),It(1))};function Nh(a){if(a.G=0,a.ka=[],a.l){const h=ch(a.h);(h.length!=0||a.i.length!=0)&&(T(a.ka,h),T(a.ka,a.i),a.h.i.length=0,x(a.i),a.i.length=0),a.l.ra()}}function kh(a,h,p){var y=p instanceof mr?hn(p):new mr(p);if(y.g!="")h&&(y.g=h+"."+y.g),co(y,y.s);else{var k=c.location;y=k.protocol,h=h?h+"."+k.hostname:k.hostname,k=+k.port;var M=new mr(null);y&&ao(M,y),h&&(M.g=h),k&&co(M,k),p&&(M.l=p),y=M}return p=a.D,h=a.ya,p&&h&&Ce(y,p,h),Ce(y,"VER",a.la),Qs(a,y),y}function Dh(a,h,p){if(h&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return h=a.Ca&&!a.pa?new Ue(new uo({eb:p})):new Ue(a.pa),h.Ha(a.J),h}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Vh(){}n=Vh.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function _o(){}_o.prototype.g=function(a,h){return new Ot(a,h)};function Ot(a,h){Fe.call(this),this.g=new Th(h),this.l=a,this.h=h&&h.messageUrlParams||null,a=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(a?a["X-WebChannel-Content-Type"]=h.messageContentType:a={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.va&&(a?a["X-WebChannel-Client-Profile"]=h.va:a={"X-WebChannel-Client-Profile":h.va}),this.g.S=a,(a=h&&h.Sb)&&!U(a)&&(this.g.m=a),this.v=h&&h.supportsCrossDomainXhr||!1,this.u=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!U(h)&&(this.g.D=h,a=this.h,a!==null&&h in a&&(a=this.h,h in a&&delete a[h])),this.j=new Wr(this)}v(Ot,Fe),Ot.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Ot.prototype.close=function(){rc(this.g)},Ot.prototype.o=function(a){var h=this.g;if(typeof a=="string"){var p={};p.__data__=a,a=p}else this.u&&(p={},p.__data__=oe(a),a=p);h.i.push(new ry(h.Ya++,a)),h.G==3&&po(h)},Ot.prototype.N=function(){this.g.l=null,delete this.j,rc(this.g),delete this.g,Ot.aa.N.call(this)};function Oh(a){Wa.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var h=a.__sm__;if(h){e:{for(const p in h){a=p;break e}a=void 0}(this.i=a)&&(a=this.i,h=h!==null&&a in h?h[a]:void 0),this.data=h}else this.data=a}v(Oh,Wa);function Mh(){Ha.call(this),this.status=1}v(Mh,Ha);function Wr(a){this.g=a}v(Wr,Vh),Wr.prototype.ua=function(){Ge(this.g,"a")},Wr.prototype.ta=function(a){Ge(this.g,new Oh(a))},Wr.prototype.sa=function(a){Ge(this.g,new Mh)},Wr.prototype.ra=function(){Ge(this.g,"b")},_o.prototype.createWebChannel=_o.prototype.g,Ot.prototype.send=Ot.prototype.o,Ot.prototype.open=Ot.prototype.m,Ot.prototype.close=Ot.prototype.close,mp=function(){return new _o},fp=function(){return ro()},dp=dr,Kc={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},so.NO_ERROR=0,so.TIMEOUT=8,so.HTTP_ERROR=6,Vo=so,Xu.COMPLETE="complete",hp=Xu,he.EventType=wt,wt.OPEN="a",wt.CLOSE="b",wt.ERROR="c",wt.MESSAGE="d",Fe.prototype.listen=Fe.prototype.K,oi=he,Ue.prototype.listenOnce=Ue.prototype.L,Ue.prototype.getLastError=Ue.prototype.Ka,Ue.prototype.getLastErrorCode=Ue.prototype.Ba,Ue.prototype.getStatus=Ue.prototype.Z,Ue.prototype.getResponseJson=Ue.prototype.Oa,Ue.prototype.getResponseText=Ue.prototype.oa,Ue.prototype.send=Ue.prototype.ea,Ue.prototype.setWithCredentials=Ue.prototype.Ha,up=Ue}).apply(typeof wo<"u"?wo:typeof self<"u"?self:typeof window<"u"?window:{});const Ed="@firebase/firestore";/**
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
 */class _t{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}_t.UNAUTHENTICATED=new _t(null),_t.GOOGLE_CREDENTIALS=new _t("google-credentials-uid"),_t.FIRST_PARTY=new _t("first-party-uid"),_t.MOCK_USER=new _t("mock-user");/**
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
 */let Ps="10.14.0";/**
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
 */const kr=new bl("@firebase/firestore");function ts(){return kr.logLevel}function B(n,...e){if(kr.logLevel<=pe.DEBUG){const t=e.map(Ml);kr.debug(`Firestore (${Ps}): ${n}`,...t)}}function We(n,...e){if(kr.logLevel<=pe.ERROR){const t=e.map(Ml);kr.error(`Firestore (${Ps}): ${n}`,...t)}}function Ai(n,...e){if(kr.logLevel<=pe.WARN){const t=e.map(Ml);kr.warn(`Firestore (${Ps}): ${n}`,...t)}}function Ml(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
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
 */function Z(n="Unexpected state"){const e=`FIRESTORE (${Ps}) INTERNAL ASSERTION FAILED: `+n;throw We(e),new Error(e)}function te(n,e){n||Z()}function X(n,e){return n}/**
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
 */const j={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class G extends on{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class Gt{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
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
 */class pT{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class gT{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(_t.UNAUTHENTICATED)))}shutdown(){}}class _T{constructor(e){this.t=e,this.currentUser=_t.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){te(this.o===void 0);let r=this.i;const s=l=>this.i!==r?(r=this.i,t(l)):Promise.resolve();let i=new Gt;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new Gt,e.enqueueRetryable((()=>s(this.currentUser)))};const o=()=>{const l=i;e.enqueueRetryable((async()=>{await l.promise,await s(this.currentUser)}))},c=l=>{B("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit((l=>c(l))),setTimeout((()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?c(l):(B("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Gt)}}),0),o()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(B("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(te(typeof r.accessToken=="string"),new pT(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return te(e===null||typeof e=="string"),new _t(e)}}class yT{constructor(e,t,r){this.l=e,this.h=t,this.P=r,this.type="FirstParty",this.user=_t.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);const e=this.T();return e&&this.I.set("Authorization",e),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}}class vT{constructor(e,t,r){this.l=e,this.h=t,this.P=r}getToken(){return Promise.resolve(new yT(this.l,this.h,this.P))}start(e,t){e.enqueueRetryable((()=>t(_t.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class wT{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class IT{constructor(e){this.A=e,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(e,t){te(this.o===void 0);const r=i=>{i.error!=null&&B("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.R;return this.R=i.token,B("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>r(i)))};const s=i=>{B("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.A.onInit((i=>s(i))),setTimeout((()=>{if(!this.appCheck){const i=this.A.getImmediate({optional:!0});i?s(i):B("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(te(typeof t.token=="string"),this.R=t.token,new wT(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ET(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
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
 */class pp{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=Math.floor(256/e.length)*e.length;let r="";for(;r.length<20;){const s=ET(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<t&&(r+=e.charAt(s[i]%e.length))}return r}}function ue(n,e){return n<e?-1:n>e?1:0}function hs(n,e,t){return n.length===e.length&&n.every(((r,s)=>t(r,e[s])))}function gp(n){return n+"\0"}/**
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
 */class Oe{constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new G(j.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new G(j.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<-62135596800)throw new G(j.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new G(j.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return Oe.fromMillis(Date.now())}static fromDate(e){return Oe.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor(1e6*(e-1e3*t));return new Oe(t,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?ue(this.nanoseconds,e.nanoseconds):ue(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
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
 */class re{constructor(e){this.timestamp=e}static fromTimestamp(e){return new re(e)}static min(){return new re(new Oe(0,0))}static max(){return new re(new Oe(253402300799,999999999))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */class Si{constructor(e,t,r){t===void 0?t=0:t>e.length&&Z(),r===void 0?r=e.length-t:r>e.length-t&&Z(),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return Si.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Si?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let s=0;s<r;s++){const i=e.get(s),o=t.get(s);if(i<o)return-1;if(i>o)return 1}return e.length<t.length?-1:e.length>t.length?1:0}}class Ee extends Si{construct(e,t,r){return new Ee(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new G(j.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((s=>s.length>0)))}return new Ee(t)}static emptyPath(){return new Ee([])}}const TT=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Le extends Si{construct(e,t,r){return new Le(e,t,r)}static isValidIdentifier(e){return TT.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Le.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new Le(["__name__"])}static fromServerFormat(e){const t=[];let r="",s=0;const i=()=>{if(r.length===0)throw new G(j.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let o=!1;for(;s<e.length;){const c=e[s];if(c==="\\"){if(s+1===e.length)throw new G(j.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[s+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new G(j.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,s+=2}else c==="`"?(o=!o,s++):c!=="."||o?(r+=c,s++):(i(),s++)}if(i(),o)throw new G(j.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Le(t)}static emptyPath(){return new Le([])}}/**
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
 */class Q{constructor(e){this.path=e}static fromPath(e){return new Q(Ee.fromString(e))}static fromName(e){return new Q(Ee.fromString(e).popFirst(5))}static empty(){return new Q(Ee.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ee.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Ee.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new Q(new Ee(e.slice()))}}/**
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
 */class ta{constructor(e,t,r,s){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=s}}function Wc(n){return n.fields.find((e=>e.kind===2))}function vr(n){return n.fields.filter((e=>e.kind!==2))}ta.UNKNOWN_ID=-1;class Oo{constructor(e,t){this.fieldPath=e,this.kind=t}}class Ri{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new Ri(0,Bt.min())}}function _p(n,e){const t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,s=re.fromTimestamp(r===1e9?new Oe(t+1,0):new Oe(t,r));return new Bt(s,Q.empty(),e)}function yp(n){return new Bt(n.readTime,n.key,-1)}class Bt{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new Bt(re.min(),Q.empty(),-1)}static max(){return new Bt(re.max(),Q.empty(),-1)}}function Ll(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=Q.comparator(n.documentKey,e.documentKey),t!==0?t:ue(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vp="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class wp{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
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
 */async function tr(n){if(n.code!==j.FAILED_PRECONDITION||n.message!==vp)throw n;B("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class D{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&Z(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new D(((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(r,s)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof D?t:D.resolve(t)}catch(t){return D.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):D.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):D.reject(t)}static resolve(e){return new D(((t,r)=>{t(e)}))}static reject(e){return new D(((t,r)=>{r(e)}))}static waitFor(e){return new D(((t,r)=>{let s=0,i=0,o=!1;e.forEach((c=>{++s,c.next((()=>{++i,o&&i===s&&t()}),(l=>r(l)))})),o=!0,i===s&&t()}))}static or(e){let t=D.resolve(!1);for(const r of e)t=t.next((s=>s?D.resolve(s):r()));return t}static forEach(e,t){const r=[];return e.forEach(((s,i)=>{r.push(t.call(this,s,i))})),this.waitFor(r)}static mapArray(e,t){return new D(((r,s)=>{const i=e.length,o=new Array(i);let c=0;for(let l=0;l<i;l++){const u=l;t(e[u]).next((d=>{o[u]=d,++c,c===i&&r(o)}),(d=>s(d)))}}))}static doWhile(e,t){return new D(((r,s)=>{const i=()=>{e()===!0?t().next((()=>{i()}),s):r()};i()}))}}/**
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
 */class xa{constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.V=new Gt,this.transaction.oncomplete=()=>{this.V.resolve()},this.transaction.onabort=()=>{t.error?this.V.reject(new di(e,t.error)):this.V.resolve()},this.transaction.onerror=r=>{const s=jl(r.target.error);this.V.reject(new di(e,s))}}static open(e,t,r,s){try{return new xa(t,e.transaction(s,r))}catch(i){throw new di(t,i)}}get m(){return this.V.promise}abort(e){e&&this.V.reject(e),this.aborted||(B("SimpleDb","Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}g(){const e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){const t=this.transaction.objectStore(e);return new xT(t)}}class Wn{constructor(e,t,r){this.name=e,this.version=t,this.p=r,Wn.S(rt())===12.2&&We("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}static delete(e){return B("SimpleDb","Removing database:",e),wr(window.indexedDB.deleteDatabase(e)).toPromise()}static D(){if(!Em())return!1;if(Wn.v())return!0;const e=rt(),t=Wn.S(e),r=0<t&&t<10,s=Ip(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||r||i)}static v(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)===null||e===void 0?void 0:e.C)==="YES"}static F(e,t){return e.store(t)}static S(e){const t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),r=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(r)}async M(e){return this.db||(B("SimpleDb","Opening database:",this.name),this.db=await new Promise(((t,r)=>{const s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{const o=i.target.result;t(o)},s.onblocked=()=>{r(new di(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{const o=i.target.error;o.name==="VersionError"?r(new G(j.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?r(new G(j.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):r(new di(e,o))},s.onupgradeneeded=i=>{B("SimpleDb",'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);const o=i.target.result;this.p.O(o,s.transaction,i.oldVersion,this.version).next((()=>{B("SimpleDb","Database upgrade to version "+this.version+" complete")}))}}))),this.N&&(this.db.onversionchange=t=>this.N(t)),this.db}L(e){this.N=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,r,s){const i=t==="readonly";let o=0;for(;;){++o;try{this.db=await this.M(e);const c=xa.open(this.db,e,i?"readonly":"readwrite",r),l=s(c).next((u=>(c.g(),u))).catch((u=>(c.abort(u),D.reject(u)))).toPromise();return l.catch((()=>{})),await c.m,l}catch(c){const l=c,u=l.name!=="FirebaseError"&&o<3;if(B("SimpleDb","Transaction failed with error:",l.message,"Retrying:",u),this.close(),!u)return Promise.reject(l)}}}close(){this.db&&this.db.close(),this.db=void 0}}function Ip(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}class bT{constructor(e){this.B=e,this.k=!1,this.q=null}get isDone(){return this.k}get K(){return this.q}set cursor(e){this.B=e}done(){this.k=!0}$(e){this.q=e}delete(){return wr(this.B.delete())}}class di extends G{constructor(e,t){super(j.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}}function nr(n){return n.name==="IndexedDbTransactionError"}class xT{constructor(e){this.store=e}put(e,t){let r;return t!==void 0?(B("SimpleDb","PUT",this.store.name,e,t),r=this.store.put(t,e)):(B("SimpleDb","PUT",this.store.name,"<auto-key>",e),r=this.store.put(e)),wr(r)}add(e){return B("SimpleDb","ADD",this.store.name,e,e),wr(this.store.add(e))}get(e){return wr(this.store.get(e)).next((t=>(t===void 0&&(t=null),B("SimpleDb","GET",this.store.name,e,t),t)))}delete(e){return B("SimpleDb","DELETE",this.store.name,e),wr(this.store.delete(e))}count(){return B("SimpleDb","COUNT",this.store.name),wr(this.store.count())}U(e,t){const r=this.options(e,t),s=r.index?this.store.index(r.index):this.store;if(typeof s.getAll=="function"){const i=s.getAll(r.range);return new D(((o,c)=>{i.onerror=l=>{c(l.target.error)},i.onsuccess=l=>{o(l.target.result)}}))}{const i=this.cursor(r),o=[];return this.W(i,((c,l)=>{o.push(l)})).next((()=>o))}}G(e,t){const r=this.store.getAll(e,t===null?void 0:t);return new D(((s,i)=>{r.onerror=o=>{i(o.target.error)},r.onsuccess=o=>{s(o.target.result)}}))}j(e,t){B("SimpleDb","DELETE ALL",this.store.name);const r=this.options(e,t);r.H=!1;const s=this.cursor(r);return this.W(s,((i,o,c)=>c.delete()))}J(e,t){let r;t?r=e:(r={},t=e);const s=this.cursor(r);return this.W(s,t)}Y(e){const t=this.cursor({});return new D(((r,s)=>{t.onerror=i=>{const o=jl(i.target.error);s(o)},t.onsuccess=i=>{const o=i.target.result;o?e(o.primaryKey,o.value).next((c=>{c?o.continue():r()})):r()}}))}W(e,t){const r=[];return new D(((s,i)=>{e.onerror=o=>{i(o.target.error)},e.onsuccess=o=>{const c=o.target.result;if(!c)return void s();const l=new bT(c),u=t(c.primaryKey,c.value,l);if(u instanceof D){const d=u.catch((m=>(l.done(),D.reject(m))));r.push(d)}l.isDone?s():l.K===null?c.continue():c.continue(l.K)}})).next((()=>D.waitFor(r)))}options(e,t){let r;return e!==void 0&&(typeof e=="string"?r=e:t=e),{index:r,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){const r=this.store.index(e.index);return e.H?r.openKeyCursor(e.range,t):r.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}}function wr(n){return new D(((e,t)=>{n.onsuccess=r=>{const s=r.target.result;e(s)},n.onerror=r=>{const s=jl(r.target.error);t(s)}}))}let Td=!1;function jl(n){const e=Wn.S(rt());if(e>=12.2&&e<13){const t="An internal error was encountered in the Indexed Database server";if(n.message.indexOf(t)>=0){const r=new G("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return Td||(Td=!0,setTimeout((()=>{throw r}),0)),r}}return n}class AT{constructor(e,t){this.asyncQueue=e,this.Z=t,this.task=null}start(){this.X(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}X(e){B("IndexBackfiller",`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,(async()=>{this.task=null;try{B("IndexBackfiller",`Documents written: ${await this.Z.ee()}`)}catch(t){nr(t)?B("IndexBackfiller","Ignoring IndexedDB error during index backfill: ",t):await tr(t)}await this.X(6e4)}))}}class ST{constructor(e,t){this.localStore=e,this.persistence=t}async ee(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",(t=>this.te(t,e)))}te(e,t){const r=new Set;let s=t,i=!0;return D.doWhile((()=>i===!0&&s>0),(()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next((o=>{if(o!==null&&!r.has(o))return B("IndexBackfiller",`Processing collection: ${o}`),this.ne(e,o,s).next((c=>{s-=c,r.add(o)}));i=!1})))).next((()=>t-s))}ne(e,t,r){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next((s=>this.localStore.localDocuments.getNextDocuments(e,t,s,r).next((i=>{const o=i.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next((()=>this.re(s,i))).next((c=>(B("IndexBackfiller",`Updating offset: ${c}`),this.localStore.indexManager.updateCollectionGroup(e,t,c)))).next((()=>o.size))}))))}re(e,t){let r=e;return t.changes.forEach(((s,i)=>{const o=yp(i);Ll(o,r)>0&&(r=o)})),new Bt(r.readTime,r.documentKey,Math.max(t.batchId,e.largestBatchId))}}/**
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
 */class Pt{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ie(r),this.se=r=>t.writeSequenceNumber(r))}ie(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.se&&this.se(e),e}}Pt.oe=-1;function Aa(n){return n==null}function Pi(n){return n===0&&1/n==-1/0}function Ep(n){return typeof n=="number"&&Number.isInteger(n)&&!Pi(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */function bt(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=bd(e)),e=RT(n.get(t),e);return bd(e)}function RT(n,e){let t=e;const r=n.length;for(let s=0;s<r;s++){const i=n.charAt(s);switch(i){case"\0":t+="";break;case"":t+="";break;default:t+=i}}return t}function bd(n){return n+""}function Xt(n){const e=n.length;if(te(e>=2),e===2)return te(n.charAt(0)===""&&n.charAt(1)===""),Ee.emptyPath();const t=e-2,r=[];let s="";for(let i=0;i<e;){const o=n.indexOf("",i);switch((o<0||o>t)&&Z(),n.charAt(o+1)){case"":const c=n.substring(i,o);let l;s.length===0?l=c:(s+=c,l=s,s=""),r.push(l);break;case"":s+=n.substring(i,o),s+="\0";break;case"":s+=n.substring(i,o+1);break;default:Z()}i=o+2}return new Ee(r)}/**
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
 */function Mo(n,e){return[n,bt(e)]}function Tp(n,e,t){return[n,bt(e),t]}const PT={},CT=["prefixPath","collectionGroup","readTime","documentId"],NT=["prefixPath","collectionGroup","documentId"],kT=["collectionGroup","readTime","prefixPath","documentId"],DT=["canonicalId","targetId"],VT=["targetId","path"],OT=["path","targetId"],MT=["collectionId","parent"],LT=["indexId","uid"],jT=["uid","sequenceNumber"],FT=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],UT=["indexId","uid","orderedDocumentKey"],BT=["userId","collectionPath","documentId"],$T=["userId","collectionPath","largestBatchId"],qT=["userId","collectionGroup","largestBatchId"],bp=["mutationQueues","mutations","documentMutations","remoteDocuments","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries"],zT=[...bp,"documentOverlays"],xp=["mutationQueues","mutations","documentMutations","remoteDocumentsV14","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries","documentOverlays"],Ap=xp,Fl=[...Ap,"indexConfiguration","indexState","indexEntries"],GT=Fl,KT=[...Fl,"globals"];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hc extends wp{constructor(e,t){super(),this._e=e,this.currentSequenceNumber=t}}function st(n,e){const t=X(n);return Wn.F(t._e,e)}/**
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
 */function Ad(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function $r(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function WT(n,e){const t=[];for(const r in n)Object.prototype.hasOwnProperty.call(n,r)&&t.push(e(n[r],r,n));return t}function Sp(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */class Pe{constructor(e,t){this.comparator=e,this.root=t||ut.EMPTY}insert(e,t){return new Pe(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,ut.BLACK,null,null))}remove(e){return new Pe(this.comparator,this.root.remove(e,this.comparator).copy(null,null,ut.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return t+r.left.size;s<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){const e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Io(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Io(this.root,e,this.comparator,!1)}getReverseIterator(){return new Io(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Io(this.root,e,this.comparator,!0)}}class Io{constructor(e,t,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?r(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class ut{constructor(e,t,r,s,i){this.key=e,this.value=t,this.color=r??ut.RED,this.left=s??ut.EMPTY,this.right=i??ut.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,s,i){return new ut(e??this.key,t??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,r),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return ut.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return ut.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,ut.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,ut.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw Z();const e=this.left.check();if(e!==this.right.check())throw Z();return e+(this.isRed()?0:1)}}ut.EMPTY=null,ut.RED=!0,ut.BLACK=!1;ut.EMPTY=new class{constructor(){this.size=0}get key(){throw Z()}get value(){throw Z()}get color(){throw Z()}get left(){throw Z()}get right(){throw Z()}copy(e,t,r,s,i){return this}insert(e,t,r){return new ut(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class be{constructor(e){this.comparator=e,this.data=new Pe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Sd(this.data.getIterator())}getIteratorFrom(e){return new Sd(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof be)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new be(this.comparator);return t.data=e,t}}class Sd{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}function Qr(n){return n.hasNext()?n.getNext():void 0}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ct{constructor(e){this.fields=e,e.sort(Le.comparator)}static empty(){return new Ct([])}unionWith(e){let t=new be(Le.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new Ct(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return hs(this.fields,e.fields,((t,r)=>t.isEqual(r)))}}/**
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
 */class Rp extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Je{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Rp("Invalid base64 string: "+i):i}})(e);return new Je(t)}static fromUint8Array(e){const t=(function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i})(e);return new Je(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ue(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Je.EMPTY_BYTE_STRING=new Je("");const HT=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function wn(n){if(te(!!n),typeof n=="string"){let e=0;const t=HT.exec(n);if(te(!!t),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Ve(n.seconds),nanos:Ve(n.nanos)}}function Ve(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Jn(n){return typeof n=="string"?Je.fromBase64String(n):Je.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ul(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="server_timestamp"}function Bl(n){const e=n.mapValue.fields.__previous_value__;return Ul(e)?Bl(e):e}function Ci(n){const e=wn(n.mapValue.fields.__local_write_time__.timestampValue);return new Oe(e.seconds,e.nanos)}/**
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
 */class QT{constructor(e,t,r,s,i,o,c,l,u){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=u}}class Dr{constructor(e,t){this.projectId=e,this.database=t||"(default)"}static empty(){return new Dr("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof Dr&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qn={mapValue:{fields:{__type__:{stringValue:"__max__"}}}},Lo={nullValue:"NULL_VALUE"};function Vr(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Ul(n)?4:Pp(n)?9007199254740991:Sa(n)?10:11:Z()}function sn(n,e){if(n===e)return!0;const t=Vr(n);if(t!==Vr(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Ci(n).isEqual(Ci(e));case 3:return(function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=wn(s.timestampValue),c=wn(i.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(s,i){return Jn(s.bytesValue).isEqual(Jn(i.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(s,i){return Ve(s.geoPointValue.latitude)===Ve(i.geoPointValue.latitude)&&Ve(s.geoPointValue.longitude)===Ve(i.geoPointValue.longitude)})(n,e);case 2:return(function(s,i){if("integerValue"in s&&"integerValue"in i)return Ve(s.integerValue)===Ve(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=Ve(s.doubleValue),c=Ve(i.doubleValue);return o===c?Pi(o)===Pi(c):isNaN(o)&&isNaN(c)}return!1})(n,e);case 9:return hs(n.arrayValue.values||[],e.arrayValue.values||[],sn);case 10:case 11:return(function(s,i){const o=s.mapValue.fields||{},c=i.mapValue.fields||{};if(Ad(o)!==Ad(c))return!1;for(const l in o)if(o.hasOwnProperty(l)&&(c[l]===void 0||!sn(o[l],c[l])))return!1;return!0})(n,e);default:return Z()}}function Ni(n,e){return(n.values||[]).find((t=>sn(t,e)))!==void 0}function Yn(n,e){if(n===e)return 0;const t=Vr(n),r=Vr(e);if(t!==r)return ue(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return ue(n.booleanValue,e.booleanValue);case 2:return(function(i,o){const c=Ve(i.integerValue||i.doubleValue),l=Ve(o.integerValue||o.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1})(n,e);case 3:return Rd(n.timestampValue,e.timestampValue);case 4:return Rd(Ci(n),Ci(e));case 5:return ue(n.stringValue,e.stringValue);case 6:return(function(i,o){const c=Jn(i),l=Jn(o);return c.compareTo(l)})(n.bytesValue,e.bytesValue);case 7:return(function(i,o){const c=i.split("/"),l=o.split("/");for(let u=0;u<c.length&&u<l.length;u++){const d=ue(c[u],l[u]);if(d!==0)return d}return ue(c.length,l.length)})(n.referenceValue,e.referenceValue);case 8:return(function(i,o){const c=ue(Ve(i.latitude),Ve(o.latitude));return c!==0?c:ue(Ve(i.longitude),Ve(o.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Pd(n.arrayValue,e.arrayValue);case 10:return(function(i,o){var c,l,u,d;const m=i.fields||{},g=o.fields||{},_=(c=m.value)===null||c===void 0?void 0:c.arrayValue,v=(l=g.value)===null||l===void 0?void 0:l.arrayValue,x=ue(((u=_==null?void 0:_.values)===null||u===void 0?void 0:u.length)||0,((d=v==null?void 0:v.values)===null||d===void 0?void 0:d.length)||0);return x!==0?x:Pd(_,v)})(n.mapValue,e.mapValue);case 11:return(function(i,o){if(i===qn.mapValue&&o===qn.mapValue)return 0;if(i===qn.mapValue)return 1;if(o===qn.mapValue)return-1;const c=i.fields||{},l=Object.keys(c),u=o.fields||{},d=Object.keys(u);l.sort(),d.sort();for(let m=0;m<l.length&&m<d.length;++m){const g=ue(l[m],d[m]);if(g!==0)return g;const _=Yn(c[l[m]],u[d[m]]);if(_!==0)return _}return ue(l.length,d.length)})(n.mapValue,e.mapValue);default:throw Z()}}function Rd(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return ue(n,e);const t=wn(n),r=wn(e),s=ue(t.seconds,r.seconds);return s!==0?s:ue(t.nanos,r.nanos)}function Pd(n,e){const t=n.values||[],r=e.values||[];for(let s=0;s<t.length&&s<r.length;++s){const i=Yn(t[s],r[s]);if(i)return i}return ue(t.length,r.length)}function ds(n){return Qc(n)}function Qc(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const r=wn(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Jn(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return Q.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",s=!0;for(const i of t.values||[])s?s=!1:r+=",",r+=Qc(i);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){const r=Object.keys(t.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${Qc(t.fields[o])}`;return s+"}"})(n.mapValue):Z()}function ki(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Jc(n){return!!n&&"integerValue"in n}function Di(n){return!!n&&"arrayValue"in n}function Cd(n){return!!n&&"nullValue"in n}function Nd(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function jo(n){return!!n&&"mapValue"in n}function Sa(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="__vector__"}function fi(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return $r(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=fi(r))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=fi(n.arrayValue.values[t]);return e}return Object.assign({},n)}function Pp(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}const Cp={mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{}}}}};function JT(n){return"nullValue"in n?Lo:"booleanValue"in n?{booleanValue:!1}:"integerValue"in n||"doubleValue"in n?{doubleValue:NaN}:"timestampValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in n?{stringValue:""}:"bytesValue"in n?{bytesValue:""}:"referenceValue"in n?ki(Dr.empty(),Q.empty()):"geoPointValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in n?{arrayValue:{}}:"mapValue"in n?Sa(n)?Cp:{mapValue:{}}:Z()}function YT(n){return"nullValue"in n?{booleanValue:!1}:"booleanValue"in n?{doubleValue:NaN}:"integerValue"in n||"doubleValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in n?{stringValue:""}:"stringValue"in n?{bytesValue:""}:"bytesValue"in n?ki(Dr.empty(),Q.empty()):"referenceValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in n?{arrayValue:{}}:"arrayValue"in n?Cp:"mapValue"in n?Sa(n)?{mapValue:{}}:qn:Z()}function kd(n,e){const t=Yn(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?-1:!n.inclusive&&e.inclusive?1:0}function Dd(n,e){const t=Yn(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?1:!n.inclusive&&e.inclusive?-1:0}/**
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
 */class yt{constructor(e){this.value=e}static empty(){return new yt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!jo(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=fi(t)}setAll(e){let t=Le.emptyPath(),r={},s=[];e.forEach(((o,c)=>{if(!t.isImmediateParentOf(c)){const l=this.getFieldsMap(t);this.applyChanges(l,r,s),r={},s=[],t=c.popLast()}o?r[c.lastSegment()]=fi(o):s.push(c.lastSegment())}));const i=this.getFieldsMap(t);this.applyChanges(i,r,s)}delete(e){const t=this.field(e.popLast());jo(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return sn(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=t.mapValue.fields[e.get(r)];jo(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,r){$r(t,((s,i)=>e[s]=i));for(const s of r)delete e[s]}clone(){return new yt(fi(this.value))}}function Np(n){const e=[];return $r(n.fields,((t,r)=>{const s=new Le([t]);if(jo(r)){const i=Np(r.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)})),new Ct(e)}/**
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
 */class Be{constructor(e,t,r,s,i,o,c){this.key=e,this.documentType=t,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=c}static newInvalidDocument(e){return new Be(e,0,re.min(),re.min(),re.min(),yt.empty(),0)}static newFoundDocument(e,t,r,s){return new Be(e,1,t,re.min(),r,s,0)}static newNoDocument(e,t){return new Be(e,2,t,re.min(),re.min(),yt.empty(),0)}static newUnknownDocument(e,t){return new Be(e,3,t,re.min(),re.min(),yt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(re.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=yt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=yt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=re.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Be&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Be(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class fs{constructor(e,t){this.position=e,this.inclusive=t}}function Vd(n,e,t){let r=0;for(let s=0;s<n.position.length;s++){const i=e[s],o=n.position[s];if(i.field.isKeyField()?r=Q.comparator(Q.fromName(o.referenceValue),t.key):r=Yn(o,t.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function Od(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!sn(n.position[t],e.position[t]))return!1;return!0}/**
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
 */class Vi{constructor(e,t="asc"){this.field=e,this.dir=t}}function XT(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */class kp{}class ge extends kp{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new ZT(e,t,r):t==="array-contains"?new nb(e,r):t==="in"?new jp(e,r):t==="not-in"?new rb(e,r):t==="array-contains-any"?new sb(e,r):new ge(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new eb(e,r):new tb(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&this.matchesComparison(Yn(t,this.value)):t!==null&&Vr(this.value)===Vr(t)&&this.matchesComparison(Yn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Z()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Te extends kp{constructor(e,t){super(),this.filters=e,this.op=t,this.ae=null}static create(e,t){return new Te(e,t)}matches(e){return ms(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.ae}getFilters(){return Object.assign([],this.filters)}}function ms(n){return n.op==="and"}function Yc(n){return n.op==="or"}function $l(n){return Dp(n)&&ms(n)}function Dp(n){for(const e of n.filters)if(e instanceof Te)return!1;return!0}function Xc(n){if(n instanceof ge)return n.field.canonicalString()+n.op.toString()+ds(n.value);if($l(n))return n.filters.map((e=>Xc(e))).join(",");{const e=n.filters.map((t=>Xc(t))).join(",");return`${n.op}(${e})`}}function Vp(n,e){return n instanceof ge?(function(r,s){return s instanceof ge&&r.op===s.op&&r.field.isEqual(s.field)&&sn(r.value,s.value)})(n,e):n instanceof Te?(function(r,s){return s instanceof Te&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce(((i,o,c)=>i&&Vp(o,s.filters[c])),!0):!1})(n,e):void Z()}function Op(n,e){const t=n.filters.concat(e);return Te.create(t,n.op)}function Mp(n){return n instanceof ge?(function(t){return`${t.field.canonicalString()} ${t.op} ${ds(t.value)}`})(n):n instanceof Te?(function(t){return t.op.toString()+" {"+t.getFilters().map(Mp).join(" ,")+"}"})(n):"Filter"}class ZT extends ge{constructor(e,t,r){super(e,t,r),this.key=Q.fromName(r.referenceValue)}matches(e){const t=Q.comparator(e.key,this.key);return this.matchesComparison(t)}}class eb extends ge{constructor(e,t){super(e,"in",t),this.keys=Lp("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class tb extends ge{constructor(e,t){super(e,"not-in",t),this.keys=Lp("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function Lp(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((r=>Q.fromName(r.referenceValue)))}class nb extends ge{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Di(t)&&Ni(t.arrayValue,this.value)}}class jp extends ge{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Ni(this.value.arrayValue,t)}}class rb extends ge{constructor(e,t){super(e,"not-in",t)}matches(e){if(Ni(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&!Ni(this.value.arrayValue,t)}}class sb extends ge{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Di(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>Ni(this.value.arrayValue,r)))}}/**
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
 */class ib{constructor(e,t=null,r=[],s=[],i=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=c,this.ue=null}}function Zc(n,e=null,t=[],r=[],s=null,i=null,o=null){return new ib(n,e,t,r,s,i,o)}function Or(n){const e=X(n);if(e.ue===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>Xc(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(i){return i.field.canonicalString()+i.dir})(r))).join(","),Aa(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>ds(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>ds(r))).join(",")),e.ue=t}return e.ue}function qi(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!XT(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Vp(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Od(n.startAt,e.startAt)&&Od(n.endAt,e.endAt)}function na(n){return Q.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}function ra(n,e){return n.filters.filter((t=>t instanceof ge&&t.field.isEqual(e)))}function Md(n,e,t){let r=Lo,s=!0;for(const i of ra(n,e)){let o=Lo,c=!0;switch(i.op){case"<":case"<=":o=JT(i.value);break;case"==":case"in":case">=":o=i.value;break;case">":o=i.value,c=!1;break;case"!=":case"not-in":o=Lo}kd({value:r,inclusive:s},{value:o,inclusive:c})<0&&(r=o,s=c)}if(t!==null){for(let i=0;i<n.orderBy.length;++i)if(n.orderBy[i].field.isEqual(e)){const o=t.position[i];kd({value:r,inclusive:s},{value:o,inclusive:t.inclusive})<0&&(r=o,s=t.inclusive);break}}return{value:r,inclusive:s}}function Ld(n,e,t){let r=qn,s=!0;for(const i of ra(n,e)){let o=qn,c=!0;switch(i.op){case">=":case">":o=YT(i.value),c=!1;break;case"==":case"in":case"<=":o=i.value;break;case"<":o=i.value,c=!1;break;case"!=":case"not-in":o=qn}Dd({value:r,inclusive:s},{value:o,inclusive:c})>0&&(r=o,s=c)}if(t!==null){for(let i=0;i<n.orderBy.length;++i)if(n.orderBy[i].field.isEqual(e)){const o=t.position[i];Dd({value:r,inclusive:s},{value:o,inclusive:t.inclusive})>0&&(r=o,s=t.inclusive);break}}return{value:r,inclusive:s}}/**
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
 */class Cs{constructor(e,t=null,r=[],s=[],i=null,o="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=c,this.endAt=l,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}}function Fp(n,e,t,r,s,i,o,c){return new Cs(n,e,t,r,s,i,o,c)}function zi(n){return new Cs(n)}function jd(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Up(n){return n.collectionGroup!==null}function mi(n){const e=X(n);if(e.ce===null){e.ce=[];const t=new Set;for(const i of e.explicitOrderBy)e.ce.push(i),t.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new be(Le.comparator);return o.filters.forEach((l=>{l.getFlattenedFilters().forEach((u=>{u.isInequality()&&(c=c.add(u.field))}))})),c})(e).forEach((i=>{t.has(i.canonicalString())||i.isKeyField()||e.ce.push(new Vi(i,r))})),t.has(Le.keyField().canonicalString())||e.ce.push(new Vi(Le.keyField(),r))}return e.ce}function Ft(n){const e=X(n);return e.le||(e.le=Bp(e,mi(n))),e.le}function ob(n){const e=X(n);return e.he||(e.he=Bp(e,n.explicitOrderBy)),e.he}function Bp(n,e){if(n.limitType==="F")return Zc(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((s=>{const i=s.dir==="desc"?"asc":"desc";return new Vi(s.field,i)}));const t=n.endAt?new fs(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new fs(n.startAt.position,n.startAt.inclusive):null;return Zc(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function el(n,e){const t=n.filters.concat([e]);return new Cs(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function sa(n,e,t){return new Cs(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Ra(n,e){return qi(Ft(n),Ft(e))&&n.limitType===e.limitType}function $p(n){return`${Or(Ft(n))}|lt:${n.limitType}`}function ns(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((s=>Mp(s))).join(", ")}]`),Aa(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((s=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(s))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((s=>ds(s))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((s=>ds(s))).join(",")),`Target(${r})`})(Ft(n))}; limitType=${n.limitType})`}function Gi(n,e){return e.isFoundDocument()&&(function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):Q.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)})(n,e)&&(function(r,s){for(const i of mi(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0})(n,e)&&(function(r,s){return!(r.startAt&&!(function(o,c,l){const u=Vd(o,c,l);return o.inclusive?u<=0:u<0})(r.startAt,mi(r),s)||r.endAt&&!(function(o,c,l){const u=Vd(o,c,l);return o.inclusive?u>=0:u>0})(r.endAt,mi(r),s))})(n,e)}function qp(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function zp(n){return(e,t)=>{let r=!1;for(const s of mi(n)){const i=ab(s,e,t);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function ab(n,e,t){const r=n.field.isKeyField()?Q.comparator(e.key,t.key):(function(i,o,c){const l=o.data.field(i),u=c.data.field(i);return l!==null&&u!==null?Yn(l,u):Z()})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return Z()}}/**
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
 */class rr{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[t]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){$r(this.inner,((t,r)=>{for(const[s,i]of r)e(s,i)}))}isEmpty(){return Sp(this.inner)}size(){return this.innerSize}}/**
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
 */const cb=new Pe(Q.comparator);function Mt(){return cb}const Gp=new Pe(Q.comparator);function ai(...n){let e=Gp;for(const t of n)e=e.insert(t.key,t);return e}function Kp(n){let e=Gp;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function Zt(){return pi()}function Wp(){return pi()}function pi(){return new rr((n=>n.toString()),((n,e)=>n.isEqual(e)))}const lb=new Pe(Q.comparator),ub=new be(Q.comparator);function me(...n){let e=ub;for(const t of n)e=e.add(t);return e}const hb=new be(ue);function ql(){return hb}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zl(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Pi(e)?"-0":e}}function Hp(n){return{integerValue:""+n}}function Qp(n,e){return Ep(e)?Hp(e):zl(n,e)}/**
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
 */class Pa{constructor(){this._=void 0}}function db(n,e,t){return n instanceof ps?(function(s,i){const o={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Ul(i)&&(i=Bl(i)),i&&(o.fields.__previous_value__=i),{mapValue:o}})(t,e):n instanceof gs?Yp(n,e):n instanceof _s?Xp(n,e):(function(s,i){const o=Jp(s,i),c=Fd(o)+Fd(s.Pe);return Jc(o)&&Jc(s.Pe)?Hp(c):zl(s.serializer,c)})(n,e)}function fb(n,e,t){return n instanceof gs?Yp(n,e):n instanceof _s?Xp(n,e):t}function Jp(n,e){return n instanceof ys?(function(r){return Jc(r)||(function(i){return!!i&&"doubleValue"in i})(r)})(e)?e:{integerValue:0}:null}class ps extends Pa{}class gs extends Pa{constructor(e){super(),this.elements=e}}function Yp(n,e){const t=Zp(e);for(const r of n.elements)t.some((s=>sn(s,r)))||t.push(r);return{arrayValue:{values:t}}}class _s extends Pa{constructor(e){super(),this.elements=e}}function Xp(n,e){let t=Zp(e);for(const r of n.elements)t=t.filter((s=>!sn(s,r)));return{arrayValue:{values:t}}}class ys extends Pa{constructor(e,t){super(),this.serializer=e,this.Pe=t}}function Fd(n){return Ve(n.integerValue||n.doubleValue)}function Zp(n){return Di(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */class Gl{constructor(e,t){this.field=e,this.transform=t}}function mb(n,e){return n.field.isEqual(e.field)&&(function(r,s){return r instanceof gs&&s instanceof gs||r instanceof _s&&s instanceof _s?hs(r.elements,s.elements,sn):r instanceof ys&&s instanceof ys?sn(r.Pe,s.Pe):r instanceof ps&&s instanceof ps})(n.transform,e.transform)}class pb{constructor(e,t){this.version=e,this.transformResults=t}}class nt{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new nt}static exists(e){return new nt(void 0,e)}static updateTime(e){return new nt(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Fo(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Ca{}function eg(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Ki(n.key,nt.none()):new Ns(n.key,n.data,nt.none());{const t=n.data,r=yt.empty();let s=new be(Le.comparator);for(let i of e.fields)if(!s.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new Tn(n.key,r,new Ct(s.toArray()),nt.none())}}function gb(n,e,t){n instanceof Ns?(function(s,i,o){const c=s.value.clone(),l=Bd(s.fieldTransforms,i,o.transformResults);c.setAll(l),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()})(n,e,t):n instanceof Tn?(function(s,i,o){if(!Fo(s.precondition,i))return void i.convertToUnknownDocument(o.version);const c=Bd(s.fieldTransforms,i,o.transformResults),l=i.data;l.setAll(tg(s)),l.setAll(c),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()})(n,e,t):(function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,t)}function gi(n,e,t,r){return n instanceof Ns?(function(i,o,c,l){if(!Fo(i.precondition,o))return c;const u=i.value.clone(),d=$d(i.fieldTransforms,l,o);return u.setAll(d),o.convertToFoundDocument(o.version,u).setHasLocalMutations(),null})(n,e,t,r):n instanceof Tn?(function(i,o,c,l){if(!Fo(i.precondition,o))return c;const u=$d(i.fieldTransforms,l,o),d=o.data;return d.setAll(tg(i)),d.setAll(u),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((m=>m.field)))})(n,e,t,r):(function(i,o,c){return Fo(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c})(n,e,t)}function _b(n,e){let t=null;for(const r of n.fieldTransforms){const s=e.data.field(r.field),i=Jp(r.transform,s||null);i!=null&&(t===null&&(t=yt.empty()),t.set(r.field,i))}return t||null}function Ud(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&hs(r,s,((i,o)=>mb(i,o)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class Ns extends Ca{constructor(e,t,r,s=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class Tn extends Ca{constructor(e,t,r,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function tg(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const r=n.data.field(t);e.set(t,r)}})),e}function Bd(n,e,t){const r=new Map;te(n.length===t.length);for(let s=0;s<t.length;s++){const i=n[s],o=i.transform,c=e.data.field(i.field);r.set(i.field,fb(o,c,t[s]))}return r}function $d(n,e,t){const r=new Map;for(const s of n){const i=s.transform,o=t.data.field(s.field);r.set(s.field,db(i,o,e))}return r}class Ki extends Ca{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class ng extends Ca{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class Kl{constructor(e,t,r,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,t){const r=t.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&gb(i,e,r[s])}}applyToLocalView(e,t){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(t=gi(r,e,t,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(t=gi(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const r=Wp();return this.mutations.forEach((s=>{const i=e.get(s.key),o=i.overlayedDocument;let c=this.applyToLocalView(o,i.mutatedFields);c=t.has(s.key)?null:c;const l=eg(o,c);l!==null&&r.set(s.key,l),o.isValidDocument()||o.convertToNoDocument(re.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),me())}isEqual(e){return this.batchId===e.batchId&&hs(this.mutations,e.mutations,((t,r)=>Ud(t,r)))&&hs(this.baseMutations,e.baseMutations,((t,r)=>Ud(t,r)))}}class Wl{constructor(e,t,r,s){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=s}static from(e,t,r){te(e.mutations.length===r.length);let s=(function(){return lb})();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new Wl(e,t,r,s)}}/**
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
 */class Hl{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class yb{constructor(e,t,r){this.alias=e,this.aggregateType=t,this.fieldPath=r}}/**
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
 */class vb{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var Ye,ye;function wb(n){switch(n){default:return Z();case j.CANCELLED:case j.UNKNOWN:case j.DEADLINE_EXCEEDED:case j.RESOURCE_EXHAUSTED:case j.INTERNAL:case j.UNAVAILABLE:case j.UNAUTHENTICATED:return!1;case j.INVALID_ARGUMENT:case j.NOT_FOUND:case j.ALREADY_EXISTS:case j.PERMISSION_DENIED:case j.FAILED_PRECONDITION:case j.ABORTED:case j.OUT_OF_RANGE:case j.UNIMPLEMENTED:case j.DATA_LOSS:return!0}}function rg(n){if(n===void 0)return We("GRPC error has no .code"),j.UNKNOWN;switch(n){case Ye.OK:return j.OK;case Ye.CANCELLED:return j.CANCELLED;case Ye.UNKNOWN:return j.UNKNOWN;case Ye.DEADLINE_EXCEEDED:return j.DEADLINE_EXCEEDED;case Ye.RESOURCE_EXHAUSTED:return j.RESOURCE_EXHAUSTED;case Ye.INTERNAL:return j.INTERNAL;case Ye.UNAVAILABLE:return j.UNAVAILABLE;case Ye.UNAUTHENTICATED:return j.UNAUTHENTICATED;case Ye.INVALID_ARGUMENT:return j.INVALID_ARGUMENT;case Ye.NOT_FOUND:return j.NOT_FOUND;case Ye.ALREADY_EXISTS:return j.ALREADY_EXISTS;case Ye.PERMISSION_DENIED:return j.PERMISSION_DENIED;case Ye.FAILED_PRECONDITION:return j.FAILED_PRECONDITION;case Ye.ABORTED:return j.ABORTED;case Ye.OUT_OF_RANGE:return j.OUT_OF_RANGE;case Ye.UNIMPLEMENTED:return j.UNIMPLEMENTED;case Ye.DATA_LOSS:return j.DATA_LOSS;default:return Z()}}(ye=Ye||(Ye={}))[ye.OK=0]="OK",ye[ye.CANCELLED=1]="CANCELLED",ye[ye.UNKNOWN=2]="UNKNOWN",ye[ye.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ye[ye.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ye[ye.NOT_FOUND=5]="NOT_FOUND",ye[ye.ALREADY_EXISTS=6]="ALREADY_EXISTS",ye[ye.PERMISSION_DENIED=7]="PERMISSION_DENIED",ye[ye.UNAUTHENTICATED=16]="UNAUTHENTICATED",ye[ye.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ye[ye.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ye[ye.ABORTED=10]="ABORTED",ye[ye.OUT_OF_RANGE=11]="OUT_OF_RANGE",ye[ye.UNIMPLEMENTED=12]="UNIMPLEMENTED",ye[ye.INTERNAL=13]="INTERNAL",ye[ye.UNAVAILABLE=14]="UNAVAILABLE",ye[ye.DATA_LOSS=15]="DATA_LOSS";/**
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
 */function Ib(){return new TextEncoder}/**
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
 */const Eb=new br([4294967295,4294967295],0);function qd(n){const e=Ib().encode(n),t=new lp;return t.update(e),new Uint8Array(t.digest())}function zd(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new br([t,r],0),new br([s,i],0)]}class Ql{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new ci(`Invalid padding: ${t}`);if(r<0)throw new ci(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new ci(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new ci(`Invalid padding when bitmap length is 0: ${t}`);this.Ie=8*e.length-t,this.Te=br.fromNumber(this.Ie)}Ee(e,t,r){let s=e.add(t.multiply(br.fromNumber(r)));return s.compare(Eb)===1&&(s=new br([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Te).toNumber()}de(e){return(this.bitmap[Math.floor(e/8)]&1<<e%8)!=0}mightContain(e){if(this.Ie===0)return!1;const t=qd(e),[r,s]=zd(t);for(let i=0;i<this.hashCount;i++){const o=this.Ee(r,s,i);if(!this.de(o))return!1}return!0}static create(e,t,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new Ql(i,s,t);return r.forEach((c=>o.insert(c))),o}insert(e){if(this.Ie===0)return;const t=qd(e),[r,s]=zd(t);for(let i=0;i<this.hashCount;i++){const o=this.Ee(r,s,i);this.Ae(o)}}Ae(e){const t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}}class ci extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class Wi{constructor(e,t,r,s,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,r){const s=new Map;return s.set(e,Hi.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new Wi(re.min(),s,new Pe(ue),Mt(),me())}}class Hi{constructor(e,t,r,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new Hi(r,t,me(),me(),me())}}/**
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
 */class Uo{constructor(e,t,r,s){this.Re=e,this.removedTargetIds=t,this.key=r,this.Ve=s}}class sg{constructor(e,t){this.targetId=e,this.me=t}}class ig{constructor(e,t,r=Je.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=s}}class Gd{constructor(){this.fe=0,this.ge=Wd(),this.pe=Je.EMPTY_BYTE_STRING,this.ye=!1,this.we=!0}get current(){return this.ye}get resumeToken(){return this.pe}get Se(){return this.fe!==0}get be(){return this.we}De(e){e.approximateByteSize()>0&&(this.we=!0,this.pe=e)}ve(){let e=me(),t=me(),r=me();return this.ge.forEach(((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:r=r.add(s);break;default:Z()}})),new Hi(this.pe,this.ye,e,t,r)}Ce(){this.we=!1,this.ge=Wd()}Fe(e,t){this.we=!0,this.ge=this.ge.insert(e,t)}Me(e){this.we=!0,this.ge=this.ge.remove(e)}xe(){this.fe+=1}Oe(){this.fe-=1,te(this.fe>=0)}Ne(){this.we=!0,this.ye=!0}}class Tb{constructor(e){this.Le=e,this.Be=new Map,this.ke=Mt(),this.qe=Kd(),this.Qe=new Pe(ue)}Ke(e){for(const t of e.Re)e.Ve&&e.Ve.isFoundDocument()?this.$e(t,e.Ve):this.Ue(t,e.key,e.Ve);for(const t of e.removedTargetIds)this.Ue(t,e.key,e.Ve)}We(e){this.forEachTarget(e,(t=>{const r=this.Ge(t);switch(e.state){case 0:this.ze(t)&&r.De(e.resumeToken);break;case 1:r.Oe(),r.Se||r.Ce(),r.De(e.resumeToken);break;case 2:r.Oe(),r.Se||this.removeTarget(t);break;case 3:this.ze(t)&&(r.Ne(),r.De(e.resumeToken));break;case 4:this.ze(t)&&(this.je(t),r.De(e.resumeToken));break;default:Z()}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Be.forEach(((r,s)=>{this.ze(s)&&t(s)}))}He(e){const t=e.targetId,r=e.me.count,s=this.Je(t);if(s){const i=s.target;if(na(i))if(r===0){const o=new Q(i.path);this.Ue(t,o,Be.newNoDocument(o,re.min()))}else te(r===1);else{const o=this.Ye(t);if(o!==r){const c=this.Ze(e),l=c?this.Xe(c,e,o):1;if(l!==0){this.je(t);const u=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Qe=this.Qe.insert(t,u)}}}}}Ze(e){const t=e.me.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=t;let o,c;try{o=Jn(r).toUint8Array()}catch(l){if(l instanceof Rp)return Ai("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new Ql(o,s,i)}catch(l){return Ai(l instanceof ci?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.Ie===0?null:c}Xe(e,t,r){return t.me.count===r-this.nt(e,t.targetId)?0:2}nt(e,t){const r=this.Le.getRemoteKeysForTarget(t);let s=0;return r.forEach((i=>{const o=this.Le.tt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.Ue(t,i,null),s++)})),s}rt(e){const t=new Map;this.Be.forEach(((i,o)=>{const c=this.Je(o);if(c){if(i.current&&na(c.target)){const l=new Q(c.target.path);this.ke.get(l)!==null||this.it(o,l)||this.Ue(o,l,Be.newNoDocument(l,e))}i.be&&(t.set(o,i.ve()),i.Ce())}}));let r=me();this.qe.forEach(((i,o)=>{let c=!0;o.forEachWhile((l=>{const u=this.Je(l);return!u||u.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(i))})),this.ke.forEach(((i,o)=>o.setReadTime(e)));const s=new Wi(e,t,this.Qe,this.ke,r);return this.ke=Mt(),this.qe=Kd(),this.Qe=new Pe(ue),s}$e(e,t){if(!this.ze(e))return;const r=this.it(e,t.key)?2:0;this.Ge(e).Fe(t.key,r),this.ke=this.ke.insert(t.key,t),this.qe=this.qe.insert(t.key,this.st(t.key).add(e))}Ue(e,t,r){if(!this.ze(e))return;const s=this.Ge(e);this.it(e,t)?s.Fe(t,1):s.Me(t),this.qe=this.qe.insert(t,this.st(t).delete(e)),r&&(this.ke=this.ke.insert(t,r))}removeTarget(e){this.Be.delete(e)}Ye(e){const t=this.Ge(e).ve();return this.Le.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}xe(e){this.Ge(e).xe()}Ge(e){let t=this.Be.get(e);return t||(t=new Gd,this.Be.set(e,t)),t}st(e){let t=this.qe.get(e);return t||(t=new be(ue),this.qe=this.qe.insert(e,t)),t}ze(e){const t=this.Je(e)!==null;return t||B("WatchChangeAggregator","Detected inactive target",e),t}Je(e){const t=this.Be.get(e);return t&&t.Se?null:this.Le.ot(e)}je(e){this.Be.set(e,new Gd),this.Le.getRemoteKeysForTarget(e).forEach((t=>{this.Ue(e,t,null)}))}it(e,t){return this.Le.getRemoteKeysForTarget(e).has(t)}}function Kd(){return new Pe(Q.comparator)}function Wd(){return new Pe(Q.comparator)}const bb={asc:"ASCENDING",desc:"DESCENDING"},xb={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Ab={and:"AND",or:"OR"};class Sb{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function tl(n,e){return n.useProto3Json||Aa(e)?e:{value:e}}function vs(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function og(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function Rb(n,e){return vs(n,e.toTimestamp())}function xt(n){return te(!!n),re.fromTimestamp((function(t){const r=wn(t);return new Oe(r.seconds,r.nanos)})(n))}function Jl(n,e){return nl(n,e).canonicalString()}function nl(n,e){const t=(function(s){return new Ee(["projects",s.projectId,"databases",s.database])})(n).child("documents");return e===void 0?t:t.child(e)}function ag(n){const e=Ee.fromString(n);return te(pg(e)),e}function ia(n,e){return Jl(n.databaseId,e.path)}function xr(n,e){const t=ag(e);if(t.get(1)!==n.databaseId.projectId)throw new G(j.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new G(j.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new Q(ug(t))}function cg(n,e){return Jl(n.databaseId,e)}function lg(n){const e=ag(n);return e.length===4?Ee.emptyPath():ug(e)}function rl(n){return new Ee(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function ug(n){return te(n.length>4&&n.get(4)==="documents"),n.popFirst(5)}function Hd(n,e,t){return{name:ia(n,e),fields:t.value.mapValue.fields}}function Pb(n,e,t){const r=xr(n,e.name),s=xt(e.updateTime),i=e.createTime?xt(e.createTime):re.min(),o=new yt({mapValue:{fields:e.fields}}),c=Be.newFoundDocument(r,s,i,o);return t&&c.setHasCommittedMutations(),t?c.setHasCommittedMutations():c}function Cb(n,e){let t;if("targetChange"in e){e.targetChange;const r=(function(u){return u==="NO_CHANGE"?0:u==="ADD"?1:u==="REMOVE"?2:u==="CURRENT"?3:u==="RESET"?4:Z()})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(u,d){return u.useProto3Json?(te(d===void 0||typeof d=="string"),Je.fromBase64String(d||"")):(te(d===void 0||d instanceof Buffer||d instanceof Uint8Array),Je.fromUint8Array(d||new Uint8Array))})(n,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&(function(u){const d=u.code===void 0?j.UNKNOWN:rg(u.code);return new G(d,u.message||"")})(o);t=new ig(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=xr(n,r.document.name),i=xt(r.document.updateTime),o=r.document.createTime?xt(r.document.createTime):re.min(),c=new yt({mapValue:{fields:r.document.fields}}),l=Be.newFoundDocument(s,i,o,c),u=r.targetIds||[],d=r.removedTargetIds||[];t=new Uo(u,d,l.key,l)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=xr(n,r.document),i=r.readTime?xt(r.readTime):re.min(),o=Be.newNoDocument(s,i),c=r.removedTargetIds||[];t=new Uo([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=xr(n,r.document),i=r.removedTargetIds||[];t=new Uo([],i,s,null)}else{if(!("filter"in e))return Z();{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new vb(s,i),c=r.targetId;t=new sg(c,o)}}return t}function oa(n,e){let t;if(e instanceof Ns)t={update:Hd(n,e.key,e.value)};else if(e instanceof Ki)t={delete:ia(n,e.key)};else if(e instanceof Tn)t={update:Hd(n,e.key,e.data),updateMask:Lb(e.fieldMask)};else{if(!(e instanceof ng))return Z();t={verify:ia(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(i,o){const c=o.transform;if(c instanceof ps)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof gs)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof _s)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof ys)return{fieldPath:o.field.canonicalString(),increment:c.Pe};throw Z()})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:Rb(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:Z()})(n,e.precondition)),t}function sl(n,e){const t=e.currentDocument?(function(i){return i.updateTime!==void 0?nt.updateTime(xt(i.updateTime)):i.exists!==void 0?nt.exists(i.exists):nt.none()})(e.currentDocument):nt.none(),r=e.updateTransforms?e.updateTransforms.map((s=>(function(o,c){let l=null;if("setToServerValue"in c)te(c.setToServerValue==="REQUEST_TIME"),l=new ps;else if("appendMissingElements"in c){const d=c.appendMissingElements.values||[];l=new gs(d)}else if("removeAllFromArray"in c){const d=c.removeAllFromArray.values||[];l=new _s(d)}else"increment"in c?l=new ys(o,c.increment):Z();const u=Le.fromServerFormat(c.fieldPath);return new Gl(u,l)})(n,s))):[];if(e.update){e.update.name;const s=xr(n,e.update.name),i=new yt({mapValue:{fields:e.update.fields}});if(e.updateMask){const o=(function(l){const u=l.fieldPaths||[];return new Ct(u.map((d=>Le.fromServerFormat(d))))})(e.updateMask);return new Tn(s,i,o,t,r)}return new Ns(s,i,t,r)}if(e.delete){const s=xr(n,e.delete);return new Ki(s,t)}if(e.verify){const s=xr(n,e.verify);return new ng(s,t)}return Z()}function Nb(n,e){return n&&n.length>0?(te(e!==void 0),n.map((t=>(function(s,i){let o=s.updateTime?xt(s.updateTime):xt(i);return o.isEqual(re.min())&&(o=xt(i)),new pb(o,s.transformResults||[])})(t,e)))):[]}function hg(n,e){return{documents:[cg(n,e.path)]}}function Yl(n,e){const t={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=cg(n,s);const i=(function(u){if(u.length!==0)return mg(Te.create(u,"and"))})(e.filters);i&&(t.structuredQuery.where=i);const o=(function(u){if(u.length!==0)return u.map((d=>(function(g){return{field:Fn(g.field),direction:Vb(g.dir)}})(d)))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);const c=tl(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(u){return{before:u.inclusive,values:u.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(u){return{before:!u.inclusive,values:u.position}})(e.endAt)),{_t:t,parent:s}}function kb(n,e,t,r){const{_t:s,parent:i}=Yl(n,e),o={},c=[];let l=0;return t.forEach((u=>{const d="aggregate_"+l++;o[d]=u.alias,u.aggregateType==="count"?c.push({alias:d,count:{}}):u.aggregateType==="avg"?c.push({alias:d,avg:{field:Fn(u.fieldPath)}}):u.aggregateType==="sum"&&c.push({alias:d,sum:{field:Fn(u.fieldPath)}})})),{request:{structuredAggregationQuery:{aggregations:c,structuredQuery:s.structuredQuery},parent:s.parent},ut:o,parent:i}}function dg(n){let e=lg(n.parent);const t=n.structuredQuery,r=t.from?t.from.length:0;let s=null;if(r>0){te(r===1);const d=t.from[0];d.allDescendants?s=d.collectionId:e=e.child(d.collectionId)}let i=[];t.where&&(i=(function(m){const g=fg(m);return g instanceof Te&&$l(g)?g.getFilters():[g]})(t.where));let o=[];t.orderBy&&(o=(function(m){return m.map((g=>(function(v){return new Vi(rs(v.field),(function(T){switch(T){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(v.direction))})(g)))})(t.orderBy));let c=null;t.limit&&(c=(function(m){let g;return g=typeof m=="object"?m.value:m,Aa(g)?null:g})(t.limit));let l=null;t.startAt&&(l=(function(m){const g=!!m.before,_=m.values||[];return new fs(_,g)})(t.startAt));let u=null;return t.endAt&&(u=(function(m){const g=!m.before,_=m.values||[];return new fs(_,g)})(t.endAt)),Fp(e,s,o,i,c,"F",l,u)}function Db(n,e){const t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Z()}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function fg(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const r=rs(t.unaryFilter.field);return ge.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=rs(t.unaryFilter.field);return ge.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=rs(t.unaryFilter.field);return ge.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=rs(t.unaryFilter.field);return ge.create(o,"!=",{nullValue:"NULL_VALUE"});default:return Z()}})(n):n.fieldFilter!==void 0?(function(t){return ge.create(rs(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return Z()}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Te.create(t.compositeFilter.filters.map((r=>fg(r))),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return Z()}})(t.compositeFilter.op))})(n):Z()}function Vb(n){return bb[n]}function Ob(n){return xb[n]}function Mb(n){return Ab[n]}function Fn(n){return{fieldPath:n.canonicalString()}}function rs(n){return Le.fromServerFormat(n.fieldPath)}function mg(n){return n instanceof ge?(function(t){if(t.op==="=="){if(Nd(t.value))return{unaryFilter:{field:Fn(t.field),op:"IS_NAN"}};if(Cd(t.value))return{unaryFilter:{field:Fn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Nd(t.value))return{unaryFilter:{field:Fn(t.field),op:"IS_NOT_NAN"}};if(Cd(t.value))return{unaryFilter:{field:Fn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Fn(t.field),op:Ob(t.op),value:t.value}}})(n):n instanceof Te?(function(t){const r=t.getFilters().map((s=>mg(s)));return r.length===1?r[0]:{compositeFilter:{op:Mb(t.op),filters:r}}})(n):Z()}function Lb(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function pg(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class gn{constructor(e,t,r,s,i=re.min(),o=re.min(),c=Je.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new gn(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new gn(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new gn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new gn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class gg{constructor(e){this.ct=e}}function jb(n,e){let t;if(e.document)t=Pb(n.ct,e.document,!!e.hasCommittedMutations);else if(e.noDocument){const r=Q.fromSegments(e.noDocument.path),s=Lr(e.noDocument.readTime);t=Be.newNoDocument(r,s),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return Z();{const r=Q.fromSegments(e.unknownDocument.path),s=Lr(e.unknownDocument.version);t=Be.newUnknownDocument(r,s)}}return e.readTime&&t.setReadTime((function(s){const i=new Oe(s[0],s[1]);return re.fromTimestamp(i)})(e.readTime)),t}function Qd(n,e){const t=e.key,r={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:aa(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())r.document=(function(i,o){return{name:ia(i,o.key),fields:o.data.value.mapValue.fields,updateTime:vs(i,o.version.toTimestamp()),createTime:vs(i,o.createTime.toTimestamp())}})(n.ct,e);else if(e.isNoDocument())r.noDocument={path:t.path.toArray(),readTime:Mr(e.version)};else{if(!e.isUnknownDocument())return Z();r.unknownDocument={path:t.path.toArray(),version:Mr(e.version)}}return r}function aa(n){const e=n.toTimestamp();return[e.seconds,e.nanoseconds]}function Mr(n){const e=n.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Lr(n){const e=new Oe(n.seconds,n.nanoseconds);return re.fromTimestamp(e)}function Ir(n,e){const t=(e.baseMutations||[]).map((i=>sl(n.ct,i)));for(let i=0;i<e.mutations.length-1;++i){const o=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){const c=e.mutations[i+1];o.updateTransforms=c.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}const r=e.mutations.map((i=>sl(n.ct,i))),s=Oe.fromMillis(e.localWriteTimeMs);return new Kl(e.batchId,s,t,r)}function li(n){const e=Lr(n.readTime),t=n.lastLimboFreeSnapshotVersion!==void 0?Lr(n.lastLimboFreeSnapshotVersion):re.min();let r;return r=(function(i){return i.documents!==void 0})(n.query)?(function(i){return te(i.documents.length===1),Ft(zi(lg(i.documents[0])))})(n.query):(function(i){return Ft(dg(i))})(n.query),new gn(r,n.targetId,"TargetPurposeListen",n.lastListenSequenceNumber,e,t,Je.fromBase64String(n.resumeToken))}function _g(n,e){const t=Mr(e.snapshotVersion),r=Mr(e.lastLimboFreeSnapshotVersion);let s;s=na(e.target)?hg(n.ct,e.target):Yl(n.ct,e.target)._t;const i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:Or(e.target),readTime:t,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:r,query:s}}function yg(n){const e=dg({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?sa(e,e.limit,"L"):e}function pc(n,e){return new Hl(e.largestBatchId,sl(n.ct,e.overlayMutation))}function Jd(n,e){const t=e.path.lastSegment();return[n,bt(e.path.popLast()),t]}function Yd(n,e,t,r){return{indexId:n,uid:e,sequenceNumber:t,readTime:Mr(r.readTime),documentKey:bt(r.documentKey.path),largestBatchId:r.largestBatchId}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fb{getBundleMetadata(e,t){return Xd(e).get(t).next((r=>{if(r)return(function(i){return{id:i.bundleId,createTime:Lr(i.createTime),version:i.version}})(r)}))}saveBundleMetadata(e,t){return Xd(e).put((function(s){return{bundleId:s.id,createTime:Mr(xt(s.createTime)),version:s.version}})(t))}getNamedQuery(e,t){return Zd(e).get(t).next((r=>{if(r)return(function(i){return{name:i.name,query:yg(i.bundledQuery),readTime:Lr(i.readTime)}})(r)}))}saveNamedQuery(e,t){return Zd(e).put((function(s){return{name:s.name,readTime:Mr(xt(s.readTime)),bundledQuery:s.bundledQuery}})(t))}}function Xd(n){return st(n,"bundles")}function Zd(n){return st(n,"namedQueries")}/**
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
 */class Na{constructor(e,t){this.serializer=e,this.userId=t}static lt(e,t){const r=t.uid||"";return new Na(e,r)}getOverlay(e,t){return Js(e).get(Jd(this.userId,t)).next((r=>r?pc(this.serializer,r):null))}getOverlays(e,t){const r=Zt();return D.forEach(t,(s=>this.getOverlay(e,s).next((i=>{i!==null&&r.set(s,i)})))).next((()=>r))}saveOverlays(e,t,r){const s=[];return r.forEach(((i,o)=>{const c=new Hl(t,o);s.push(this.ht(e,c))})),D.waitFor(s)}removeOverlaysForBatchId(e,t,r){const s=new Set;t.forEach((o=>s.add(bt(o.getCollectionPath()))));const i=[];return s.forEach((o=>{const c=IDBKeyRange.bound([this.userId,o,r],[this.userId,o,r+1],!1,!0);i.push(Js(e).j("collectionPathOverlayIndex",c))})),D.waitFor(i)}getOverlaysForCollection(e,t,r){const s=Zt(),i=bt(t),o=IDBKeyRange.bound([this.userId,i,r],[this.userId,i,Number.POSITIVE_INFINITY],!0);return Js(e).U("collectionPathOverlayIndex",o).next((c=>{for(const l of c){const u=pc(this.serializer,l);s.set(u.getKey(),u)}return s}))}getOverlaysForCollectionGroup(e,t,r,s){const i=Zt();let o;const c=IDBKeyRange.bound([this.userId,t,r],[this.userId,t,Number.POSITIVE_INFINITY],!0);return Js(e).J({index:"collectionGroupOverlayIndex",range:c},((l,u,d)=>{const m=pc(this.serializer,u);i.size()<s||m.largestBatchId===o?(i.set(m.getKey(),m),o=m.largestBatchId):d.done()})).next((()=>i))}ht(e,t){return Js(e).put((function(s,i,o){const[c,l,u]=Jd(i,o.mutation.key);return{userId:i,collectionPath:l,documentId:u,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:oa(s.ct,o.mutation)}})(this.serializer,this.userId,t))}}function Js(n){return st(n,"documentOverlays")}/**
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
 */class Ub{Pt(e){return st(e,"globals")}getSessionToken(e){return this.Pt(e).get("sessionToken").next((t=>{const r=t==null?void 0:t.value;return r?Je.fromUint8Array(r):Je.EMPTY_BYTE_STRING}))}setSessionToken(e,t){return this.Pt(e).put({name:"sessionToken",value:t.toUint8Array()})}}/**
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
 */class Er{constructor(){}It(e,t){this.Tt(e,t),t.Et()}Tt(e,t){if("nullValue"in e)this.dt(t,5);else if("booleanValue"in e)this.dt(t,10),t.At(e.booleanValue?1:0);else if("integerValue"in e)this.dt(t,15),t.At(Ve(e.integerValue));else if("doubleValue"in e){const r=Ve(e.doubleValue);isNaN(r)?this.dt(t,13):(this.dt(t,15),Pi(r)?t.At(0):t.At(r))}else if("timestampValue"in e){let r=e.timestampValue;this.dt(t,20),typeof r=="string"&&(r=wn(r)),t.Rt(`${r.seconds||""}`),t.At(r.nanos||0)}else if("stringValue"in e)this.Vt(e.stringValue,t),this.ft(t);else if("bytesValue"in e)this.dt(t,30),t.gt(Jn(e.bytesValue)),this.ft(t);else if("referenceValue"in e)this.yt(e.referenceValue,t);else if("geoPointValue"in e){const r=e.geoPointValue;this.dt(t,45),t.At(r.latitude||0),t.At(r.longitude||0)}else"mapValue"in e?Pp(e)?this.dt(t,Number.MAX_SAFE_INTEGER):Sa(e)?this.wt(e.mapValue,t):(this.St(e.mapValue,t),this.ft(t)):"arrayValue"in e?(this.bt(e.arrayValue,t),this.ft(t)):Z()}Vt(e,t){this.dt(t,25),this.Dt(e,t)}Dt(e,t){t.Rt(e)}St(e,t){const r=e.fields||{};this.dt(t,55);for(const s of Object.keys(r))this.Vt(s,t),this.Tt(r[s],t)}wt(e,t){var r,s;const i=e.fields||{};this.dt(t,53);const o="value",c=((s=(r=i[o].arrayValue)===null||r===void 0?void 0:r.values)===null||s===void 0?void 0:s.length)||0;this.dt(t,15),t.At(Ve(c)),this.Vt(o,t),this.Tt(i[o],t)}bt(e,t){const r=e.values||[];this.dt(t,50);for(const s of r)this.Tt(s,t)}yt(e,t){this.dt(t,37),Q.fromName(e).path.forEach((r=>{this.dt(t,60),this.Dt(r,t)}))}dt(e,t){e.At(t)}ft(e){e.At(2)}}Er.vt=new Er;function Bb(n){if(n===0)return 8;let e=0;return n>>4==0&&(e+=4,n<<=4),n>>6==0&&(e+=2,n<<=2),n>>7==0&&(e+=1),e}function ef(n){const e=64-(function(r){let s=0;for(let i=0;i<8;++i){const o=Bb(255&r[i]);if(s+=o,o!==8)break}return s})(n);return Math.ceil(e/8)}class $b{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Ct(e){const t=e[Symbol.iterator]();let r=t.next();for(;!r.done;)this.Ft(r.value),r=t.next();this.Mt()}xt(e){const t=e[Symbol.iterator]();let r=t.next();for(;!r.done;)this.Ot(r.value),r=t.next();this.Nt()}Lt(e){for(const t of e){const r=t.charCodeAt(0);if(r<128)this.Ft(r);else if(r<2048)this.Ft(960|r>>>6),this.Ft(128|63&r);else if(t<"\uD800"||"\uDBFF"<t)this.Ft(480|r>>>12),this.Ft(128|63&r>>>6),this.Ft(128|63&r);else{const s=t.codePointAt(0);this.Ft(240|s>>>18),this.Ft(128|63&s>>>12),this.Ft(128|63&s>>>6),this.Ft(128|63&s)}}this.Mt()}Bt(e){for(const t of e){const r=t.charCodeAt(0);if(r<128)this.Ot(r);else if(r<2048)this.Ot(960|r>>>6),this.Ot(128|63&r);else if(t<"\uD800"||"\uDBFF"<t)this.Ot(480|r>>>12),this.Ot(128|63&r>>>6),this.Ot(128|63&r);else{const s=t.codePointAt(0);this.Ot(240|s>>>18),this.Ot(128|63&s>>>12),this.Ot(128|63&s>>>6),this.Ot(128|63&s)}}this.Nt()}kt(e){const t=this.qt(e),r=ef(t);this.Qt(1+r),this.buffer[this.position++]=255&r;for(let s=t.length-r;s<t.length;++s)this.buffer[this.position++]=255&t[s]}Kt(e){const t=this.qt(e),r=ef(t);this.Qt(1+r),this.buffer[this.position++]=~(255&r);for(let s=t.length-r;s<t.length;++s)this.buffer[this.position++]=~(255&t[s])}$t(){this.Ut(255),this.Ut(255)}Wt(){this.Gt(255),this.Gt(255)}reset(){this.position=0}seed(e){this.Qt(e.length),this.buffer.set(e,this.position),this.position+=e.length}zt(){return this.buffer.slice(0,this.position)}qt(e){const t=(function(i){const o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,i,!1),new Uint8Array(o.buffer)})(e),r=(128&t[0])!=0;t[0]^=r?255:128;for(let s=1;s<t.length;++s)t[s]^=r?255:0;return t}Ft(e){const t=255&e;t===0?(this.Ut(0),this.Ut(255)):t===255?(this.Ut(255),this.Ut(0)):this.Ut(t)}Ot(e){const t=255&e;t===0?(this.Gt(0),this.Gt(255)):t===255?(this.Gt(255),this.Gt(0)):this.Gt(e)}Mt(){this.Ut(0),this.Ut(1)}Nt(){this.Gt(0),this.Gt(1)}Ut(e){this.Qt(1),this.buffer[this.position++]=e}Gt(e){this.Qt(1),this.buffer[this.position++]=~e}Qt(e){const t=e+this.position;if(t<=this.buffer.length)return;let r=2*this.buffer.length;r<t&&(r=t);const s=new Uint8Array(r);s.set(this.buffer),this.buffer=s}}class qb{constructor(e){this.jt=e}gt(e){this.jt.Ct(e)}Rt(e){this.jt.Lt(e)}At(e){this.jt.kt(e)}Et(){this.jt.$t()}}class zb{constructor(e){this.jt=e}gt(e){this.jt.xt(e)}Rt(e){this.jt.Bt(e)}At(e){this.jt.Kt(e)}Et(){this.jt.Wt()}}class Ys{constructor(){this.jt=new $b,this.Ht=new qb(this.jt),this.Jt=new zb(this.jt)}seed(e){this.jt.seed(e)}Yt(e){return e===0?this.Ht:this.Jt}zt(){return this.jt.zt()}reset(){this.jt.reset()}}/**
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
 */class Tr{constructor(e,t,r,s){this.indexId=e,this.documentKey=t,this.arrayValue=r,this.directionalValue=s}Zt(){const e=this.directionalValue.length,t=e===0||this.directionalValue[e-1]===255?e+1:e,r=new Uint8Array(t);return r.set(this.directionalValue,0),t!==e?r.set([0],this.directionalValue.length):++r[r.length-1],new Tr(this.indexId,this.documentKey,this.arrayValue,r)}}function Dn(n,e){let t=n.indexId-e.indexId;return t!==0?t:(t=tf(n.arrayValue,e.arrayValue),t!==0?t:(t=tf(n.directionalValue,e.directionalValue),t!==0?t:Q.comparator(n.documentKey,e.documentKey)))}function tf(n,e){for(let t=0;t<n.length&&t<e.length;++t){const r=n[t]-e[t];if(r!==0)return r}return n.length-e.length}/**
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
 */class nf{constructor(e){this.Xt=new be(((t,r)=>Le.comparator(t.field,r.field))),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.en=e.orderBy,this.tn=[];for(const t of e.filters){const r=t;r.isInequality()?this.Xt=this.Xt.add(r):this.tn.push(r)}}get nn(){return this.Xt.size>1}rn(e){if(te(e.collectionGroup===this.collectionId),this.nn)return!1;const t=Wc(e);if(t!==void 0&&!this.sn(t))return!1;const r=vr(e);let s=new Set,i=0,o=0;for(;i<r.length&&this.sn(r[i]);++i)s=s.add(r[i].fieldPath.canonicalString());if(i===r.length)return!0;if(this.Xt.size>0){const c=this.Xt.getIterator().getNext();if(!s.has(c.field.canonicalString())){const l=r[i];if(!this.on(c,l)||!this._n(this.en[o++],l))return!1}++i}for(;i<r.length;++i){const c=r[i];if(o>=this.en.length||!this._n(this.en[o++],c))return!1}return!0}an(){if(this.nn)return null;let e=new be(Le.comparator);const t=[];for(const r of this.tn)if(!r.field.isKeyField())if(r.op==="array-contains"||r.op==="array-contains-any")t.push(new Oo(r.field,2));else{if(e.has(r.field))continue;e=e.add(r.field),t.push(new Oo(r.field,0))}for(const r of this.en)r.field.isKeyField()||e.has(r.field)||(e=e.add(r.field),t.push(new Oo(r.field,r.dir==="asc"?0:1)));return new ta(ta.UNKNOWN_ID,this.collectionId,t,Ri.empty())}sn(e){for(const t of this.tn)if(this.on(t,e))return!0;return!1}on(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;const r=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===r}_n(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}}/**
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
 */function vg(n){var e,t;if(te(n instanceof ge||n instanceof Te),n instanceof ge){if(n instanceof jp){const s=((t=(e=n.value.arrayValue)===null||e===void 0?void 0:e.values)===null||t===void 0?void 0:t.map((i=>ge.create(n.field,"==",i))))||[];return Te.create(s,"or")}return n}const r=n.filters.map((s=>vg(s)));return Te.create(r,n.op)}function Gb(n){if(n.getFilters().length===0)return[];const e=al(vg(n));return te(wg(e)),il(e)||ol(e)?[e]:e.getFilters()}function il(n){return n instanceof ge}function ol(n){return n instanceof Te&&$l(n)}function wg(n){return il(n)||ol(n)||(function(t){if(t instanceof Te&&Yc(t)){for(const r of t.getFilters())if(!il(r)&&!ol(r))return!1;return!0}return!1})(n)}function al(n){if(te(n instanceof ge||n instanceof Te),n instanceof ge)return n;if(n.filters.length===1)return al(n.filters[0]);const e=n.filters.map((r=>al(r)));let t=Te.create(e,n.op);return t=ca(t),wg(t)?t:(te(t instanceof Te),te(ms(t)),te(t.filters.length>1),t.filters.reduce(((r,s)=>Xl(r,s))))}function Xl(n,e){let t;return te(n instanceof ge||n instanceof Te),te(e instanceof ge||e instanceof Te),t=n instanceof ge?e instanceof ge?(function(s,i){return Te.create([s,i],"and")})(n,e):rf(n,e):e instanceof ge?rf(e,n):(function(s,i){if(te(s.filters.length>0&&i.filters.length>0),ms(s)&&ms(i))return Op(s,i.getFilters());const o=Yc(s)?s:i,c=Yc(s)?i:s,l=o.filters.map((u=>Xl(u,c)));return Te.create(l,"or")})(n,e),ca(t)}function rf(n,e){if(ms(e))return Op(e,n.getFilters());{const t=e.filters.map((r=>Xl(n,r)));return Te.create(t,"or")}}function ca(n){if(te(n instanceof ge||n instanceof Te),n instanceof ge)return n;const e=n.getFilters();if(e.length===1)return ca(e[0]);if(Dp(n))return n;const t=e.map((s=>ca(s))),r=[];return t.forEach((s=>{s instanceof ge?r.push(s):s instanceof Te&&(s.op===n.op?r.push(...s.filters):r.push(s))})),r.length===1?r[0]:Te.create(r,n.op)}/**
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
 */class Kb{constructor(){this.un=new Zl}addToCollectionParentIndex(e,t){return this.un.add(t),D.resolve()}getCollectionParents(e,t){return D.resolve(this.un.getEntries(t))}addFieldIndex(e,t){return D.resolve()}deleteFieldIndex(e,t){return D.resolve()}deleteAllFieldIndexes(e){return D.resolve()}createTargetIndexes(e,t){return D.resolve()}getDocumentsMatchingTarget(e,t){return D.resolve(null)}getIndexType(e,t){return D.resolve(0)}getFieldIndexes(e,t){return D.resolve([])}getNextCollectionGroupToUpdate(e){return D.resolve(null)}getMinOffset(e,t){return D.resolve(Bt.min())}getMinOffsetFromCollectionGroup(e,t){return D.resolve(Bt.min())}updateCollectionGroup(e,t,r){return D.resolve()}updateIndexEntries(e,t){return D.resolve()}}class Zl{constructor(){this.index={}}add(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t]||new be(Ee.comparator),i=!s.has(r);return this.index[t]=s.add(r),i}has(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t];return s&&s.has(r)}getEntries(e){return(this.index[e]||new be(Ee.comparator)).toArray()}}/**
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
 */const Eo=new Uint8Array(0);class Wb{constructor(e,t){this.databaseId=t,this.cn=new Zl,this.ln=new rr((r=>Or(r)),((r,s)=>qi(r,s))),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.cn.has(t)){const r=t.lastSegment(),s=t.popLast();e.addOnCommittedListener((()=>{this.cn.add(t)}));const i={collectionId:r,parent:bt(s)};return sf(e).put(i)}return D.resolve()}getCollectionParents(e,t){const r=[],s=IDBKeyRange.bound([t,""],[gp(t),""],!1,!0);return sf(e).U(s).next((i=>{for(const o of i){if(o.collectionId!==t)break;r.push(Xt(o.parent))}return r}))}addFieldIndex(e,t){const r=Xs(e),s=(function(c){return{indexId:c.indexId,collectionGroup:c.collectionGroup,fields:c.fields.map((l=>[l.fieldPath.canonicalString(),l.kind]))}})(t);delete s.indexId;const i=r.add(s);if(t.indexState){const o=Yr(e);return i.next((c=>{o.put(Yd(c,this.uid,t.indexState.sequenceNumber,t.indexState.offset))}))}return i.next()}deleteFieldIndex(e,t){const r=Xs(e),s=Yr(e),i=Jr(e);return r.delete(t.indexId).next((()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))).next((()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))))}deleteAllFieldIndexes(e){const t=Xs(e),r=Jr(e),s=Yr(e);return t.j().next((()=>r.j())).next((()=>s.j()))}createTargetIndexes(e,t){return D.forEach(this.hn(t),(r=>this.getIndexType(e,r).next((s=>{if(s===0||s===1){const i=new nf(r).an();if(i!=null)return this.addFieldIndex(e,i)}}))))}getDocumentsMatchingTarget(e,t){const r=Jr(e);let s=!0;const i=new Map;return D.forEach(this.hn(t),(o=>this.Pn(e,o).next((c=>{s&&(s=!!c),i.set(o,c)})))).next((()=>{if(s){let o=me();const c=[];return D.forEach(i,((l,u)=>{B("IndexedDbIndexManager",`Using index ${(function(F){return`id=${F.indexId}|cg=${F.collectionGroup}|f=${F.fields.map((O=>`${O.fieldPath}:${O.kind}`)).join(",")}`})(l)} to execute ${Or(t)}`);const d=(function(F,O){const V=Wc(O);if(V===void 0)return null;for(const K of ra(F,V.fieldPath))switch(K.op){case"array-contains-any":return K.value.arrayValue.values||[];case"array-contains":return[K.value]}return null})(u,l),m=(function(F,O){const V=new Map;for(const K of vr(O))for(const A of ra(F,K.fieldPath))switch(A.op){case"==":case"in":V.set(K.fieldPath.canonicalString(),A.value);break;case"not-in":case"!=":return V.set(K.fieldPath.canonicalString(),A.value),Array.from(V.values())}return null})(u,l),g=(function(F,O){const V=[];let K=!0;for(const A of vr(O)){const w=A.kind===0?Md(F,A.fieldPath,F.startAt):Ld(F,A.fieldPath,F.startAt);V.push(w.value),K&&(K=w.inclusive)}return new fs(V,K)})(u,l),_=(function(F,O){const V=[];let K=!0;for(const A of vr(O)){const w=A.kind===0?Ld(F,A.fieldPath,F.endAt):Md(F,A.fieldPath,F.endAt);V.push(w.value),K&&(K=w.inclusive)}return new fs(V,K)})(u,l),v=this.In(l,u,g),x=this.In(l,u,_),T=this.Tn(l,u,m),N=this.En(l.indexId,d,v,g.inclusive,x,_.inclusive,T);return D.forEach(N,(U=>r.G(U,t.limit).next((F=>{F.forEach((O=>{const V=Q.fromSegments(O.documentKey);o.has(V)||(o=o.add(V),c.push(V))}))}))))})).next((()=>c))}return D.resolve(null)}))}hn(e){let t=this.ln.get(e);return t||(e.filters.length===0?t=[e]:t=Gb(Te.create(e.filters,"and")).map((r=>Zc(e.path,e.collectionGroup,e.orderBy,r.getFilters(),e.limit,e.startAt,e.endAt))),this.ln.set(e,t),t)}En(e,t,r,s,i,o,c){const l=(t!=null?t.length:1)*Math.max(r.length,i.length),u=l/(t!=null?t.length:1),d=[];for(let m=0;m<l;++m){const g=t?this.dn(t[m/u]):Eo,_=this.An(e,g,r[m%u],s),v=this.Rn(e,g,i[m%u],o),x=c.map((T=>this.An(e,g,T,!0)));d.push(...this.createRange(_,v,x))}return d}An(e,t,r,s){const i=new Tr(e,Q.empty(),t,r);return s?i:i.Zt()}Rn(e,t,r,s){const i=new Tr(e,Q.empty(),t,r);return s?i.Zt():i}Pn(e,t){const r=new nf(t),s=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,s).next((i=>{let o=null;for(const c of i)r.rn(c)&&(!o||c.fields.length>o.fields.length)&&(o=c);return o}))}getIndexType(e,t){let r=2;const s=this.hn(t);return D.forEach(s,(i=>this.Pn(e,i).next((o=>{o?r!==0&&o.fields.length<(function(l){let u=new be(Le.comparator),d=!1;for(const m of l.filters)for(const g of m.getFlattenedFilters())g.field.isKeyField()||(g.op==="array-contains"||g.op==="array-contains-any"?d=!0:u=u.add(g.field));for(const m of l.orderBy)m.field.isKeyField()||(u=u.add(m.field));return u.size+(d?1:0)})(i)&&(r=1):r=0})))).next((()=>(function(o){return o.limit!==null})(t)&&s.length>1&&r===2?1:r))}Vn(e,t){const r=new Ys;for(const s of vr(e)){const i=t.data.field(s.fieldPath);if(i==null)return null;const o=r.Yt(s.kind);Er.vt.It(i,o)}return r.zt()}dn(e){const t=new Ys;return Er.vt.It(e,t.Yt(0)),t.zt()}mn(e,t){const r=new Ys;return Er.vt.It(ki(this.databaseId,t),r.Yt((function(i){const o=vr(i);return o.length===0?0:o[o.length-1].kind})(e))),r.zt()}Tn(e,t,r){if(r===null)return[];let s=[];s.push(new Ys);let i=0;for(const o of vr(e)){const c=r[i++];for(const l of s)if(this.fn(t,o.fieldPath)&&Di(c))s=this.gn(s,o,c);else{const u=l.Yt(o.kind);Er.vt.It(c,u)}}return this.pn(s)}In(e,t,r){return this.Tn(e,t,r.position)}pn(e){const t=[];for(let r=0;r<e.length;++r)t[r]=e[r].zt();return t}gn(e,t,r){const s=[...e],i=[];for(const o of r.arrayValue.values||[])for(const c of s){const l=new Ys;l.seed(c.zt()),Er.vt.It(o,l.Yt(t.kind)),i.push(l)}return i}fn(e,t){return!!e.filters.find((r=>r instanceof ge&&r.field.isEqual(t)&&(r.op==="in"||r.op==="not-in")))}getFieldIndexes(e,t){const r=Xs(e),s=Yr(e);return(t?r.U("collectionGroupIndex",IDBKeyRange.bound(t,t)):r.U()).next((i=>{const o=[];return D.forEach(i,(c=>s.get([c.indexId,this.uid]).next((l=>{o.push((function(d,m){const g=m?new Ri(m.sequenceNumber,new Bt(Lr(m.readTime),new Q(Xt(m.documentKey)),m.largestBatchId)):Ri.empty(),_=d.fields.map((([v,x])=>new Oo(Le.fromServerFormat(v),x)));return new ta(d.indexId,d.collectionGroup,_,g)})(c,l))})))).next((()=>o))}))}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next((t=>t.length===0?null:(t.sort(((r,s)=>{const i=r.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:ue(r.collectionGroup,s.collectionGroup)})),t[0].collectionGroup)))}updateCollectionGroup(e,t,r){const s=Xs(e),i=Yr(e);return this.yn(e).next((o=>s.U("collectionGroupIndex",IDBKeyRange.bound(t,t)).next((c=>D.forEach(c,(l=>i.put(Yd(l.indexId,this.uid,o,r))))))))}updateIndexEntries(e,t){const r=new Map;return D.forEach(t,((s,i)=>{const o=r.get(s.collectionGroup);return(o?D.resolve(o):this.getFieldIndexes(e,s.collectionGroup)).next((c=>(r.set(s.collectionGroup,c),D.forEach(c,(l=>this.wn(e,s,l).next((u=>{const d=this.Sn(i,l);return u.isEqual(d)?D.resolve():this.bn(e,i,l,u,d)})))))))}))}Dn(e,t,r,s){return Jr(e).put({indexId:s.indexId,uid:this.uid,arrayValue:s.arrayValue,directionalValue:s.directionalValue,orderedDocumentKey:this.mn(r,t.key),documentKey:t.key.path.toArray()})}vn(e,t,r,s){return Jr(e).delete([s.indexId,this.uid,s.arrayValue,s.directionalValue,this.mn(r,t.key),t.key.path.toArray()])}wn(e,t,r){const s=Jr(e);let i=new be(Dn);return s.J({index:"documentKeyIndex",range:IDBKeyRange.only([r.indexId,this.uid,this.mn(r,t)])},((o,c)=>{i=i.add(new Tr(r.indexId,t,c.arrayValue,c.directionalValue))})).next((()=>i))}Sn(e,t){let r=new be(Dn);const s=this.Vn(t,e);if(s==null)return r;const i=Wc(t);if(i!=null){const o=e.data.field(i.fieldPath);if(Di(o))for(const c of o.arrayValue.values||[])r=r.add(new Tr(t.indexId,e.key,this.dn(c),s))}else r=r.add(new Tr(t.indexId,e.key,Eo,s));return r}bn(e,t,r,s,i){B("IndexedDbIndexManager","Updating index entries for document '%s'",t.key);const o=[];return(function(l,u,d,m,g){const _=l.getIterator(),v=u.getIterator();let x=Qr(_),T=Qr(v);for(;x||T;){let N=!1,U=!1;if(x&&T){const F=d(x,T);F<0?U=!0:F>0&&(N=!0)}else x!=null?U=!0:N=!0;N?(m(T),T=Qr(v)):U?(g(x),x=Qr(_)):(x=Qr(_),T=Qr(v))}})(s,i,Dn,(c=>{o.push(this.Dn(e,t,r,c))}),(c=>{o.push(this.vn(e,t,r,c))})),D.waitFor(o)}yn(e){let t=1;return Yr(e).J({index:"sequenceNumberIndex",reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},((r,s,i)=>{i.done(),t=s.sequenceNumber+1})).next((()=>t))}createRange(e,t,r){r=r.sort(((o,c)=>Dn(o,c))).filter(((o,c,l)=>!c||Dn(o,l[c-1])!==0));const s=[];s.push(e);for(const o of r){const c=Dn(o,e),l=Dn(o,t);if(c===0)s[0]=e.Zt();else if(c>0&&l<0)s.push(o),s.push(o.Zt());else if(l>0)break}s.push(t);const i=[];for(let o=0;o<s.length;o+=2){if(this.Cn(s[o],s[o+1]))return[];const c=[s[o].indexId,this.uid,s[o].arrayValue,s[o].directionalValue,Eo,[]],l=[s[o+1].indexId,this.uid,s[o+1].arrayValue,s[o+1].directionalValue,Eo,[]];i.push(IDBKeyRange.bound(c,l))}return i}Cn(e,t){return Dn(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(of)}getMinOffset(e,t){return D.mapArray(this.hn(t),(r=>this.Pn(e,r).next((s=>s||Z())))).next(of)}}function sf(n){return st(n,"collectionParents")}function Jr(n){return st(n,"indexEntries")}function Xs(n){return st(n,"indexConfiguration")}function Yr(n){return st(n,"indexState")}function of(n){te(n.length!==0);let e=n[0].indexState.offset,t=e.largestBatchId;for(let r=1;r<n.length;r++){const s=n[r].indexState.offset;Ll(s,e)<0&&(e=s),t<s.largestBatchId&&(t=s.largestBatchId)}return new Bt(e.readTime,e.documentKey,t)}/**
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
 */const af={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0};class Rt{constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}static withCacheSize(e){return new Rt(e,Rt.DEFAULT_COLLECTION_PERCENTILE,Rt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ig(n,e,t){const r=n.store("mutations"),s=n.store("documentMutations"),i=[],o=IDBKeyRange.only(t.batchId);let c=0;const l=r.J({range:o},((d,m,g)=>(c++,g.delete())));i.push(l.next((()=>{te(c===1)})));const u=[];for(const d of t.mutations){const m=Tp(e,d.key.path,t.batchId);i.push(s.delete(m)),u.push(d.key)}return D.waitFor(i).next((()=>u))}function la(n){if(!n)return 0;let e;if(n.document)e=n.document;else if(n.unknownDocument)e=n.unknownDocument;else{if(!n.noDocument)throw Z();e=n.noDocument}return JSON.stringify(e).length}/**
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
 */Rt.DEFAULT_COLLECTION_PERCENTILE=10,Rt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Rt.DEFAULT=new Rt(41943040,Rt.DEFAULT_COLLECTION_PERCENTILE,Rt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Rt.DISABLED=new Rt(-1,0,0);class ka{constructor(e,t,r,s){this.userId=e,this.serializer=t,this.indexManager=r,this.referenceDelegate=s,this.Fn={}}static lt(e,t,r,s){te(e.uid!=="");const i=e.isAuthenticated()?e.uid:"";return new ka(i,t,r,s)}checkEmpty(e){let t=!0;const r=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Vn(e).J({index:"userMutationsIndex",range:r},((s,i,o)=>{t=!1,o.done()})).next((()=>t))}addMutationBatch(e,t,r,s){const i=ss(e),o=Vn(e);return o.add({}).next((c=>{te(typeof c=="number");const l=new Kl(c,t,r,s),u=(function(_,v,x){const T=x.baseMutations.map((U=>oa(_.ct,U))),N=x.mutations.map((U=>oa(_.ct,U)));return{userId:v,batchId:x.batchId,localWriteTimeMs:x.localWriteTime.toMillis(),baseMutations:T,mutations:N}})(this.serializer,this.userId,l),d=[];let m=new be(((g,_)=>ue(g.canonicalString(),_.canonicalString())));for(const g of s){const _=Tp(this.userId,g.key.path,c);m=m.add(g.key.path.popLast()),d.push(o.put(u)),d.push(i.put(_,PT))}return m.forEach((g=>{d.push(this.indexManager.addToCollectionParentIndex(e,g))})),e.addOnCommittedListener((()=>{this.Fn[c]=l.keys()})),D.waitFor(d).next((()=>l))}))}lookupMutationBatch(e,t){return Vn(e).get(t).next((r=>r?(te(r.userId===this.userId),Ir(this.serializer,r)):null))}Mn(e,t){return this.Fn[t]?D.resolve(this.Fn[t]):this.lookupMutationBatch(e,t).next((r=>{if(r){const s=r.keys();return this.Fn[t]=s,s}return null}))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,s=IDBKeyRange.lowerBound([this.userId,r]);let i=null;return Vn(e).J({index:"userMutationsIndex",range:s},((o,c,l)=>{c.userId===this.userId&&(te(c.batchId>=r),i=Ir(this.serializer,c)),l.done()})).next((()=>i))}getHighestUnacknowledgedBatchId(e){const t=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]);let r=-1;return Vn(e).J({index:"userMutationsIndex",range:t,reverse:!0},((s,i,o)=>{r=i.batchId,o.done()})).next((()=>r))}getAllMutationBatches(e){const t=IDBKeyRange.bound([this.userId,-1],[this.userId,Number.POSITIVE_INFINITY]);return Vn(e).U("userMutationsIndex",t).next((r=>r.map((s=>Ir(this.serializer,s)))))}getAllMutationBatchesAffectingDocumentKey(e,t){const r=Mo(this.userId,t.path),s=IDBKeyRange.lowerBound(r),i=[];return ss(e).J({range:s},((o,c,l)=>{const[u,d,m]=o,g=Xt(d);if(u===this.userId&&t.path.isEqual(g))return Vn(e).get(m).next((_=>{if(!_)throw Z();te(_.userId===this.userId),i.push(Ir(this.serializer,_))}));l.done()})).next((()=>i))}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new be(ue);const s=[];return t.forEach((i=>{const o=Mo(this.userId,i.path),c=IDBKeyRange.lowerBound(o),l=ss(e).J({range:c},((u,d,m)=>{const[g,_,v]=u,x=Xt(_);g===this.userId&&i.path.isEqual(x)?r=r.add(v):m.done()}));s.push(l)})),D.waitFor(s).next((()=>this.xn(e,r)))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,s=r.length+1,i=Mo(this.userId,r),o=IDBKeyRange.lowerBound(i);let c=new be(ue);return ss(e).J({range:o},((l,u,d)=>{const[m,g,_]=l,v=Xt(g);m===this.userId&&r.isPrefixOf(v)?v.length===s&&(c=c.add(_)):d.done()})).next((()=>this.xn(e,c)))}xn(e,t){const r=[],s=[];return t.forEach((i=>{s.push(Vn(e).get(i).next((o=>{if(o===null)throw Z();te(o.userId===this.userId),r.push(Ir(this.serializer,o))})))})),D.waitFor(s).next((()=>r))}removeMutationBatch(e,t){return Ig(e._e,this.userId,t).next((r=>(e.addOnCommittedListener((()=>{this.On(t.batchId)})),D.forEach(r,(s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))))}On(e){delete this.Fn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next((t=>{if(!t)return D.resolve();const r=IDBKeyRange.lowerBound((function(o){return[o]})(this.userId)),s=[];return ss(e).J({range:r},((i,o,c)=>{if(i[0]===this.userId){const l=Xt(i[1]);s.push(l)}else c.done()})).next((()=>{te(s.length===0)}))}))}containsKey(e,t){return Eg(e,this.userId,t)}Nn(e){return Tg(e).get(this.userId).next((t=>t||{userId:this.userId,lastAcknowledgedBatchId:-1,lastStreamToken:""}))}}function Eg(n,e,t){const r=Mo(e,t.path),s=r[1],i=IDBKeyRange.lowerBound(r);let o=!1;return ss(n).J({range:i,H:!0},((c,l,u)=>{const[d,m,g]=c;d===e&&m===s&&(o=!0),u.done()})).next((()=>o))}function Vn(n){return st(n,"mutations")}function ss(n){return st(n,"documentMutations")}function Tg(n){return st(n,"mutationQueues")}/**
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
 */class jr{constructor(e){this.Ln=e}next(){return this.Ln+=2,this.Ln}static Bn(){return new jr(0)}static kn(){return new jr(-1)}}/**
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
 */class Hb{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.qn(e).next((t=>{const r=new jr(t.highestTargetId);return t.highestTargetId=r.next(),this.Qn(e,t).next((()=>t.highestTargetId))}))}getLastRemoteSnapshotVersion(e){return this.qn(e).next((t=>re.fromTimestamp(new Oe(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds))))}getHighestSequenceNumber(e){return this.qn(e).next((t=>t.highestListenSequenceNumber))}setTargetsMetadata(e,t,r){return this.qn(e).next((s=>(s.highestListenSequenceNumber=t,r&&(s.lastRemoteSnapshotVersion=r.toTimestamp()),t>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=t),this.Qn(e,s))))}addTargetData(e,t){return this.Kn(e,t).next((()=>this.qn(e).next((r=>(r.targetCount+=1,this.$n(t,r),this.Qn(e,r))))))}updateTargetData(e,t){return this.Kn(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next((()=>Xr(e).delete(t.targetId))).next((()=>this.qn(e))).next((r=>(te(r.targetCount>0),r.targetCount-=1,this.Qn(e,r))))}removeTargets(e,t,r){let s=0;const i=[];return Xr(e).J(((o,c)=>{const l=li(c);l.sequenceNumber<=t&&r.get(l.targetId)===null&&(s++,i.push(this.removeTargetData(e,l)))})).next((()=>D.waitFor(i))).next((()=>s))}forEachTarget(e,t){return Xr(e).J(((r,s)=>{const i=li(s);t(i)}))}qn(e){return cf(e).get("targetGlobalKey").next((t=>(te(t!==null),t)))}Qn(e,t){return cf(e).put("targetGlobalKey",t)}Kn(e,t){return Xr(e).put(_g(this.serializer,t))}$n(e,t){let r=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,r=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,r=!0),r}getTargetCount(e){return this.qn(e).next((t=>t.targetCount))}getTargetData(e,t){const r=Or(t),s=IDBKeyRange.bound([r,Number.NEGATIVE_INFINITY],[r,Number.POSITIVE_INFINITY]);let i=null;return Xr(e).J({range:s,index:"queryTargetsIndex"},((o,c,l)=>{const u=li(c);qi(t,u.target)&&(i=u,l.done())})).next((()=>i))}addMatchingKeys(e,t,r){const s=[],i=Un(e);return t.forEach((o=>{const c=bt(o.path);s.push(i.put({targetId:r,path:c})),s.push(this.referenceDelegate.addReference(e,r,o))})),D.waitFor(s)}removeMatchingKeys(e,t,r){const s=Un(e);return D.forEach(t,(i=>{const o=bt(i.path);return D.waitFor([s.delete([r,o]),this.referenceDelegate.removeReference(e,r,i)])}))}removeMatchingKeysForTargetId(e,t){const r=Un(e),s=IDBKeyRange.bound([t],[t+1],!1,!0);return r.delete(s)}getMatchingKeysForTargetId(e,t){const r=IDBKeyRange.bound([t],[t+1],!1,!0),s=Un(e);let i=me();return s.J({range:r,H:!0},((o,c,l)=>{const u=Xt(o[1]),d=new Q(u);i=i.add(d)})).next((()=>i))}containsKey(e,t){const r=bt(t.path),s=IDBKeyRange.bound([r],[gp(r)],!1,!0);let i=0;return Un(e).J({index:"documentTargetsIndex",H:!0,range:s},(([o,c],l,u)=>{o!==0&&(i++,u.done())})).next((()=>i>0))}ot(e,t){return Xr(e).get(t).next((r=>r?li(r):null))}}function Xr(n){return st(n,"targets")}function cf(n){return st(n,"targetGlobal")}function Un(n){return st(n,"targetDocuments")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lf([n,e],[t,r]){const s=ue(n,t);return s===0?ue(e,r):s}class Qb{constructor(e){this.Un=e,this.buffer=new be(lf),this.Wn=0}Gn(){return++this.Wn}zn(e){const t=[e,this.Gn()];if(this.buffer.size<this.Un)this.buffer=this.buffer.add(t);else{const r=this.buffer.last();lf(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}}class Jb{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.jn=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Hn(6e4)}stop(){this.jn&&(this.jn.cancel(),this.jn=null)}get started(){return this.jn!==null}Hn(e){B("LruGarbageCollector",`Garbage collection scheduled in ${e}ms`),this.jn=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.jn=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){nr(t)?B("LruGarbageCollector","Ignoring IndexedDB error during garbage collection: ",t):await tr(t)}await this.Hn(3e5)}))}}class Yb{constructor(e,t){this.Jn=e,this.params=t}calculateTargetCount(e,t){return this.Jn.Yn(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return D.resolve(Pt.oe);const r=new Qb(t);return this.Jn.forEachTarget(e,(s=>r.zn(s.sequenceNumber))).next((()=>this.Jn.Zn(e,(s=>r.zn(s))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.Jn.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Jn.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(B("LruGarbageCollector","Garbage collection skipped; disabled"),D.resolve(af)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(B("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),af):this.Xn(e,t)))}getCacheSize(e){return this.Jn.getCacheSize(e)}Xn(e,t){let r,s,i,o,c,l,u;const d=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((m=>(m>this.params.maximumSequenceNumbersToCollect?(B("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${m}`),s=this.params.maximumSequenceNumbersToCollect):s=m,o=Date.now(),this.nthSequenceNumber(e,s)))).next((m=>(r=m,c=Date.now(),this.removeTargets(e,r,t)))).next((m=>(i=m,l=Date.now(),this.removeOrphanedDocuments(e,r)))).next((m=>(u=Date.now(),ts()<=pe.DEBUG&&B("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-d}ms
	Determined least recently used ${s} in `+(c-o)+`ms
	Removed ${i} targets in `+(l-c)+`ms
	Removed ${m} documents in `+(u-l)+`ms
Total Duration: ${u-d}ms`),D.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:m}))))}}function Xb(n,e){return new Yb(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zb{constructor(e,t){this.db=e,this.garbageCollector=Xb(this,t)}Yn(e){const t=this.er(e);return this.db.getTargetCache().getTargetCount(e).next((r=>t.next((s=>r+s))))}er(e){let t=0;return this.Zn(e,(r=>{t++})).next((()=>t))}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}Zn(e,t){return this.tr(e,((r,s)=>t(s)))}addReference(e,t,r){return To(e,r)}removeReference(e,t,r){return To(e,r)}removeTargets(e,t,r){return this.db.getTargetCache().removeTargets(e,t,r)}markPotentiallyOrphaned(e,t){return To(e,t)}nr(e,t){return(function(s,i){let o=!1;return Tg(s).Y((c=>Eg(s,c,i).next((l=>(l&&(o=!0),D.resolve(!l)))))).next((()=>o))})(e,t)}removeOrphanedDocuments(e,t){const r=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[];let i=0;return this.tr(e,((o,c)=>{if(c<=t){const l=this.nr(e,o).next((u=>{if(!u)return i++,r.getEntry(e,o).next((()=>(r.removeEntry(o,re.min()),Un(e).delete((function(m){return[0,bt(m.path)]})(o)))))}));s.push(l)}})).next((()=>D.waitFor(s))).next((()=>r.apply(e))).next((()=>i))}removeTarget(e,t){const r=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,r)}updateLimboDocument(e,t){return To(e,t)}tr(e,t){const r=Un(e);let s,i=Pt.oe;return r.J({index:"documentTargetsIndex"},(([o,c],{path:l,sequenceNumber:u})=>{o===0?(i!==Pt.oe&&t(new Q(Xt(s)),i),i=u,s=l):i=Pt.oe})).next((()=>{i!==Pt.oe&&t(new Q(Xt(s)),i)}))}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}}function To(n,e){return Un(n).put((function(r,s){return{targetId:0,path:bt(r.path),sequenceNumber:s}})(e,n.currentSequenceNumber))}/**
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
 */class bg{constructor(){this.changes=new rr((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Be.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const r=this.changes.get(t);return r!==void 0?D.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class e0{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,r){return gr(e).put(r)}removeEntry(e,t,r){return gr(e).delete((function(i,o){const c=i.path.toArray();return[c.slice(0,c.length-2),c[c.length-2],aa(o),c[c.length-1]]})(t,r))}updateMetadata(e,t){return this.getMetadata(e).next((r=>(r.byteSize+=t,this.rr(e,r))))}getEntry(e,t){let r=Be.newInvalidDocument(t);return gr(e).J({index:"documentKeyIndex",range:IDBKeyRange.only(Zs(t))},((s,i)=>{r=this.ir(t,i)})).next((()=>r))}sr(e,t){let r={size:0,document:Be.newInvalidDocument(t)};return gr(e).J({index:"documentKeyIndex",range:IDBKeyRange.only(Zs(t))},((s,i)=>{r={document:this.ir(t,i),size:la(i)}})).next((()=>r))}getEntries(e,t){let r=Mt();return this._r(e,t,((s,i)=>{const o=this.ir(s,i);r=r.insert(s,o)})).next((()=>r))}ar(e,t){let r=Mt(),s=new Pe(Q.comparator);return this._r(e,t,((i,o)=>{const c=this.ir(i,o);r=r.insert(i,c),s=s.insert(i,la(o))})).next((()=>({documents:r,ur:s})))}_r(e,t,r){if(t.isEmpty())return D.resolve();let s=new be(df);t.forEach((l=>s=s.add(l)));const i=IDBKeyRange.bound(Zs(s.first()),Zs(s.last())),o=s.getIterator();let c=o.getNext();return gr(e).J({index:"documentKeyIndex",range:i},((l,u,d)=>{const m=Q.fromSegments([...u.prefixPath,u.collectionGroup,u.documentId]);for(;c&&df(c,m)<0;)r(c,null),c=o.getNext();c&&c.isEqual(m)&&(r(c,u),c=o.hasNext()?o.getNext():null),c?d.$(Zs(c)):d.done()})).next((()=>{for(;c;)r(c,null),c=o.hasNext()?o.getNext():null}))}getDocumentsMatchingQuery(e,t,r,s,i){const o=t.path,c=[o.popLast().toArray(),o.lastSegment(),aa(r.readTime),r.documentKey.path.isEmpty()?"":r.documentKey.path.lastSegment()],l=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return gr(e).U(IDBKeyRange.bound(c,l,!0)).next((u=>{i==null||i.incrementDocumentReadCount(u.length);let d=Mt();for(const m of u){const g=this.ir(Q.fromSegments(m.prefixPath.concat(m.collectionGroup,m.documentId)),m);g.isFoundDocument()&&(Gi(t,g)||s.has(g.key))&&(d=d.insert(g.key,g))}return d}))}getAllFromCollectionGroup(e,t,r,s){let i=Mt();const o=hf(t,r),c=hf(t,Bt.max());return gr(e).J({index:"collectionGroupIndex",range:IDBKeyRange.bound(o,c,!0)},((l,u,d)=>{const m=this.ir(Q.fromSegments(u.prefixPath.concat(u.collectionGroup,u.documentId)),u);i=i.insert(m.key,m),i.size===s&&d.done()})).next((()=>i))}newChangeBuffer(e){return new t0(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next((t=>t.byteSize))}getMetadata(e){return uf(e).get("remoteDocumentGlobalKey").next((t=>(te(!!t),t)))}rr(e,t){return uf(e).put("remoteDocumentGlobalKey",t)}ir(e,t){if(t){const r=jb(this.serializer,t);if(!(r.isNoDocument()&&r.version.isEqual(re.min())))return r}return Be.newInvalidDocument(e)}}function xg(n){return new e0(n)}class t0 extends bg{constructor(e,t){super(),this.cr=e,this.trackRemovals=t,this.lr=new rr((r=>r.toString()),((r,s)=>r.isEqual(s)))}applyChanges(e){const t=[];let r=0,s=new be(((i,o)=>ue(i.canonicalString(),o.canonicalString())));return this.changes.forEach(((i,o)=>{const c=this.lr.get(i);if(t.push(this.cr.removeEntry(e,i,c.readTime)),o.isValidDocument()){const l=Qd(this.cr.serializer,o);s=s.add(i.path.popLast());const u=la(l);r+=u-c.size,t.push(this.cr.addEntry(e,i,l))}else if(r-=c.size,this.trackRemovals){const l=Qd(this.cr.serializer,o.convertToNoDocument(re.min()));t.push(this.cr.addEntry(e,i,l))}})),s.forEach((i=>{t.push(this.cr.indexManager.addToCollectionParentIndex(e,i))})),t.push(this.cr.updateMetadata(e,r)),D.waitFor(t)}getFromCache(e,t){return this.cr.sr(e,t).next((r=>(this.lr.set(t,{size:r.size,readTime:r.document.readTime}),r.document)))}getAllFromCache(e,t){return this.cr.ar(e,t).next((({documents:r,ur:s})=>(s.forEach(((i,o)=>{this.lr.set(i,{size:o,readTime:r.get(i).readTime})})),r)))}}function uf(n){return st(n,"remoteDocumentGlobal")}function gr(n){return st(n,"remoteDocumentsV14")}function Zs(n){const e=n.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function hf(n,e){const t=e.documentKey.path.toArray();return[n,aa(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function df(n,e){const t=n.path.toArray(),r=e.path.toArray();let s=0;for(let i=0;i<t.length-2&&i<r.length-2;++i)if(s=ue(t[i],r[i]),s)return s;return s=ue(t.length,r.length),s||(s=ue(t[t.length-2],r[r.length-2]),s||ue(t[t.length-1],r[r.length-1]))}/**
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
 */class n0{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class Ag{constructor(e,t,r,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((s=>(r=s,this.remoteDocumentCache.getEntry(e,t)))).next((s=>(r!==null&&gi(r.mutation,s,Ct.empty(),Oe.now()),s)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,me()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=me()){const s=Zt();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,r).next((i=>{let o=ai();return i.forEach(((c,l)=>{o=o.insert(c,l.overlayedDocument)})),o}))))}getOverlayedDocuments(e,t){const r=Zt();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,me())))}populateOverlays(e,t,r){const s=[];return r.forEach((i=>{t.has(i)||s.push(i)})),this.documentOverlayCache.getOverlays(e,s).next((i=>{i.forEach(((o,c)=>{t.set(o,c)}))}))}computeViews(e,t,r,s){let i=Mt();const o=pi(),c=(function(){return pi()})();return t.forEach(((l,u)=>{const d=r.get(u.key);s.has(u.key)&&(d===void 0||d.mutation instanceof Tn)?i=i.insert(u.key,u):d!==void 0?(o.set(u.key,d.mutation.getFieldMask()),gi(d.mutation,u,d.mutation.getFieldMask(),Oe.now())):o.set(u.key,Ct.empty())})),this.recalculateAndSaveOverlays(e,i).next((l=>(l.forEach(((u,d)=>o.set(u,d))),t.forEach(((u,d)=>{var m;return c.set(u,new n0(d,(m=o.get(u))!==null&&m!==void 0?m:null))})),c)))}recalculateAndSaveOverlays(e,t){const r=pi();let s=new Pe(((o,c)=>o-c)),i=me();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((o=>{for(const c of o)c.keys().forEach((l=>{const u=t.get(l);if(u===null)return;let d=r.get(l)||Ct.empty();d=c.applyToLocalView(u,d),r.set(l,d);const m=(s.get(c.batchId)||me()).add(l);s=s.insert(c.batchId,m)}))})).next((()=>{const o=[],c=s.getReverseIterator();for(;c.hasNext();){const l=c.getNext(),u=l.key,d=l.value,m=Wp();d.forEach((g=>{if(!i.has(g)){const _=eg(t.get(g),r.get(g));_!==null&&m.set(g,_),i=i.add(g)}})),o.push(this.documentOverlayCache.saveOverlays(e,u,m))}return D.waitFor(o)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,s){return(function(o){return Q.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Up(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,s):this.getDocumentsMatchingCollectionQuery(e,t,r,s)}getNextDocuments(e,t,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,s).next((i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,s-i.size):D.resolve(Zt());let c=-1,l=i;return o.next((u=>D.forEach(u,((d,m)=>(c<m.largestBatchId&&(c=m.largestBatchId),i.get(d)?D.resolve():this.remoteDocumentCache.getEntry(e,d).next((g=>{l=l.insert(d,g)}))))).next((()=>this.populateOverlays(e,u,i))).next((()=>this.computeViews(e,l,u,me()))).next((d=>({batchId:c,changes:Kp(d)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new Q(t)).next((r=>{let s=ai();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,s){const i=t.collectionGroup;let o=ai();return this.indexManager.getCollectionParents(e,i).next((c=>D.forEach(c,(l=>{const u=(function(m,g){return new Cs(g,null,m.explicitOrderBy.slice(),m.filters.slice(),m.limit,m.limitType,m.startAt,m.endAt)})(t,l.child(i));return this.getDocumentsMatchingCollectionQuery(e,u,r,s).next((d=>{d.forEach(((m,g)=>{o=o.insert(m,g)}))}))})).next((()=>o))))}getDocumentsMatchingCollectionQuery(e,t,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s)))).next((o=>{i.forEach(((l,u)=>{const d=u.getKey();o.get(d)===null&&(o=o.insert(d,Be.newInvalidDocument(d)))}));let c=ai();return o.forEach(((l,u)=>{const d=i.get(l);d!==void 0&&gi(d.mutation,u,Ct.empty(),Oe.now()),Gi(t,u)&&(c=c.insert(l,u))})),c}))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class r0{constructor(e){this.serializer=e,this.hr=new Map,this.Pr=new Map}getBundleMetadata(e,t){return D.resolve(this.hr.get(t))}saveBundleMetadata(e,t){return this.hr.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:xt(s.createTime)}})(t)),D.resolve()}getNamedQuery(e,t){return D.resolve(this.Pr.get(t))}saveNamedQuery(e,t){return this.Pr.set(t.name,(function(s){return{name:s.name,query:yg(s.bundledQuery),readTime:xt(s.readTime)}})(t)),D.resolve()}}/**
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
 */class s0{constructor(){this.overlays=new Pe(Q.comparator),this.Ir=new Map}getOverlay(e,t){return D.resolve(this.overlays.get(t))}getOverlays(e,t){const r=Zt();return D.forEach(t,(s=>this.getOverlay(e,s).next((i=>{i!==null&&r.set(s,i)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((s,i)=>{this.ht(e,t,i)})),D.resolve()}removeOverlaysForBatchId(e,t,r){const s=this.Ir.get(r);return s!==void 0&&(s.forEach((i=>this.overlays=this.overlays.remove(i))),this.Ir.delete(r)),D.resolve()}getOverlaysForCollection(e,t,r){const s=Zt(),i=t.length+1,o=new Q(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){const l=c.getNext().value,u=l.getKey();if(!t.isPrefixOf(u.path))break;u.path.length===i&&l.largestBatchId>r&&s.set(l.getKey(),l)}return D.resolve(s)}getOverlaysForCollectionGroup(e,t,r,s){let i=new Pe(((u,d)=>u-d));const o=this.overlays.getIterator();for(;o.hasNext();){const u=o.getNext().value;if(u.getKey().getCollectionGroup()===t&&u.largestBatchId>r){let d=i.get(u.largestBatchId);d===null&&(d=Zt(),i=i.insert(u.largestBatchId,d)),d.set(u.getKey(),u)}}const c=Zt(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach(((u,d)=>c.set(u,d))),!(c.size()>=s)););return D.resolve(c)}ht(e,t,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.Ir.get(s.largestBatchId).delete(r.key);this.Ir.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Hl(t,r));let i=this.Ir.get(t);i===void 0&&(i=me(),this.Ir.set(t,i)),this.Ir.set(t,i.add(r.key))}}/**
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
 */class i0{constructor(){this.sessionToken=Je.EMPTY_BYTE_STRING}getSessionToken(e){return D.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,D.resolve()}}/**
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
 */class eu{constructor(){this.Tr=new be(ot.Er),this.dr=new be(ot.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(e,t){const r=new ot(e,t);this.Tr=this.Tr.add(r),this.dr=this.dr.add(r)}Rr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Vr(new ot(e,t))}mr(e,t){e.forEach((r=>this.removeReference(r,t)))}gr(e){const t=new Q(new Ee([])),r=new ot(t,e),s=new ot(t,e+1),i=[];return this.dr.forEachInRange([r,s],(o=>{this.Vr(o),i.push(o.key)})),i}pr(){this.Tr.forEach((e=>this.Vr(e)))}Vr(e){this.Tr=this.Tr.delete(e),this.dr=this.dr.delete(e)}yr(e){const t=new Q(new Ee([])),r=new ot(t,e),s=new ot(t,e+1);let i=me();return this.dr.forEachInRange([r,s],(o=>{i=i.add(o.key)})),i}containsKey(e){const t=new ot(e,0),r=this.Tr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}}class ot{constructor(e,t){this.key=e,this.wr=t}static Er(e,t){return Q.comparator(e.key,t.key)||ue(e.wr,t.wr)}static Ar(e,t){return ue(e.wr,t.wr)||Q.comparator(e.key,t.key)}}/**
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
 */class o0{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.Sr=1,this.br=new be(ot.Er)}checkEmpty(e){return D.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,s){const i=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new Kl(i,t,r,s);this.mutationQueue.push(o);for(const c of s)this.br=this.br.add(new ot(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return D.resolve(o)}lookupMutationBatch(e,t){return D.resolve(this.Dr(t))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,s=this.vr(r),i=s<0?0:s;return D.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return D.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(e){return D.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const r=new ot(t,0),s=new ot(t,Number.POSITIVE_INFINITY),i=[];return this.br.forEachInRange([r,s],(o=>{const c=this.Dr(o.wr);i.push(c)})),D.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new be(ue);return t.forEach((s=>{const i=new ot(s,0),o=new ot(s,Number.POSITIVE_INFINITY);this.br.forEachInRange([i,o],(c=>{r=r.add(c.wr)}))})),D.resolve(this.Cr(r))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,s=r.length+1;let i=r;Q.isDocumentKey(i)||(i=i.child(""));const o=new ot(new Q(i),0);let c=new be(ue);return this.br.forEachWhile((l=>{const u=l.key.path;return!!r.isPrefixOf(u)&&(u.length===s&&(c=c.add(l.wr)),!0)}),o),D.resolve(this.Cr(c))}Cr(e){const t=[];return e.forEach((r=>{const s=this.Dr(r);s!==null&&t.push(s)})),t}removeMutationBatch(e,t){te(this.Fr(t.batchId,"removed")===0),this.mutationQueue.shift();let r=this.br;return D.forEach(t.mutations,(s=>{const i=new ot(s.key,t.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)})).next((()=>{this.br=r}))}On(e){}containsKey(e,t){const r=new ot(t,0),s=this.br.firstAfterOrEqual(r);return D.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,D.resolve()}Fr(e,t){return this.vr(e)}vr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Dr(e){const t=this.vr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class a0{constructor(e){this.Mr=e,this.docs=(function(){return new Pe(Q.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const r=t.key,s=this.docs.get(r),i=s?s.size:0,o=this.Mr(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const r=this.docs.get(t);return D.resolve(r?r.document.mutableCopy():Be.newInvalidDocument(t))}getEntries(e,t){let r=Mt();return t.forEach((s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():Be.newInvalidDocument(s))})),D.resolve(r)}getDocumentsMatchingQuery(e,t,r,s){let i=Mt();const o=t.path,c=new Q(o.child("")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){const{key:u,value:{document:d}}=l.getNext();if(!o.isPrefixOf(u.path))break;u.path.length>o.length+1||Ll(yp(d),r)<=0||(s.has(d.key)||Gi(t,d))&&(i=i.insert(d.key,d.mutableCopy()))}return D.resolve(i)}getAllFromCollectionGroup(e,t,r,s){Z()}Or(e,t){return D.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new c0(this)}getSize(e){return D.resolve(this.size)}}class c0 extends bg{constructor(e){super(),this.cr=e}applyChanges(e){const t=[];return this.changes.forEach(((r,s)=>{s.isValidDocument()?t.push(this.cr.addEntry(e,s)):this.cr.removeEntry(r)})),D.waitFor(t)}getFromCache(e,t){return this.cr.getEntry(e,t)}getAllFromCache(e,t){return this.cr.getEntries(e,t)}}/**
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
 */class l0{constructor(e){this.persistence=e,this.Nr=new rr((t=>Or(t)),qi),this.lastRemoteSnapshotVersion=re.min(),this.highestTargetId=0,this.Lr=0,this.Br=new eu,this.targetCount=0,this.kr=jr.Bn()}forEachTarget(e,t){return this.Nr.forEach(((r,s)=>t(s))),D.resolve()}getLastRemoteSnapshotVersion(e){return D.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return D.resolve(this.Lr)}allocateTargetId(e){return this.highestTargetId=this.kr.next(),D.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Lr&&(this.Lr=t),D.resolve()}Kn(e){this.Nr.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.kr=new jr(t),this.highestTargetId=t),e.sequenceNumber>this.Lr&&(this.Lr=e.sequenceNumber)}addTargetData(e,t){return this.Kn(t),this.targetCount+=1,D.resolve()}updateTargetData(e,t){return this.Kn(t),D.resolve()}removeTargetData(e,t){return this.Nr.delete(t.target),this.Br.gr(t.targetId),this.targetCount-=1,D.resolve()}removeTargets(e,t,r){let s=0;const i=[];return this.Nr.forEach(((o,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.Nr.delete(o),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)})),D.waitFor(i).next((()=>s))}getTargetCount(e){return D.resolve(this.targetCount)}getTargetData(e,t){const r=this.Nr.get(t)||null;return D.resolve(r)}addMatchingKeys(e,t,r){return this.Br.Rr(t,r),D.resolve()}removeMatchingKeys(e,t,r){this.Br.mr(t,r);const s=this.persistence.referenceDelegate,i=[];return s&&t.forEach((o=>{i.push(s.markPotentiallyOrphaned(e,o))})),D.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.Br.gr(t),D.resolve()}getMatchingKeysForTargetId(e,t){const r=this.Br.yr(t);return D.resolve(r)}containsKey(e,t){return D.resolve(this.Br.containsKey(t))}}/**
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
 */class Sg{constructor(e,t){this.qr={},this.overlays={},this.Qr=new Pt(0),this.Kr=!1,this.Kr=!0,this.$r=new i0,this.referenceDelegate=e(this),this.Ur=new l0(this),this.indexManager=new Kb,this.remoteDocumentCache=(function(s){return new a0(s)})((r=>this.referenceDelegate.Wr(r))),this.serializer=new gg(t),this.Gr=new r0(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new s0,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.qr[e.toKey()];return r||(r=new o0(t,this.referenceDelegate),this.qr[e.toKey()]=r),r}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(e,t,r){B("MemoryPersistence","Starting transaction:",e);const s=new u0(this.Qr.next());return this.referenceDelegate.zr(),r(s).next((i=>this.referenceDelegate.jr(s).next((()=>i)))).toPromise().then((i=>(s.raiseOnCommittedEvent(),i)))}Hr(e,t){return D.or(Object.values(this.qr).map((r=>()=>r.containsKey(e,t))))}}class u0 extends wp{constructor(e){super(),this.currentSequenceNumber=e}}class Da{constructor(e){this.persistence=e,this.Jr=new eu,this.Yr=null}static Zr(e){return new Da(e)}get Xr(){if(this.Yr)return this.Yr;throw Z()}addReference(e,t,r){return this.Jr.addReference(r,t),this.Xr.delete(r.toString()),D.resolve()}removeReference(e,t,r){return this.Jr.removeReference(r,t),this.Xr.add(r.toString()),D.resolve()}markPotentiallyOrphaned(e,t){return this.Xr.add(t.toString()),D.resolve()}removeTarget(e,t){this.Jr.gr(t.targetId).forEach((s=>this.Xr.add(s.toString())));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((s=>{s.forEach((i=>this.Xr.add(i.toString())))})).next((()=>r.removeTargetData(e,t)))}zr(){this.Yr=new Set}jr(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return D.forEach(this.Xr,(r=>{const s=Q.fromPath(r);return this.ei(e,s).next((i=>{i||t.removeEntry(s,re.min())}))})).next((()=>(this.Yr=null,t.apply(e))))}updateLimboDocument(e,t){return this.ei(e,t).next((r=>{r?this.Xr.delete(t.toString()):this.Xr.add(t.toString())}))}Wr(e){return 0}ei(e,t){return D.or([()=>D.resolve(this.Jr.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Hr(e,t)])}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class h0{constructor(e){this.serializer=e}O(e,t,r,s){const i=new xa("createOrUpgrade",t);r<1&&s>=1&&((function(l){l.createObjectStore("owner")})(e),(function(l){l.createObjectStore("mutationQueues",{keyPath:"userId"}),l.createObjectStore("mutations",{keyPath:"batchId",autoIncrement:!0}).createIndex("userMutationsIndex",xd,{unique:!0}),l.createObjectStore("documentMutations")})(e),ff(e),(function(l){l.createObjectStore("remoteDocuments")})(e));let o=D.resolve();return r<3&&s>=3&&(r!==0&&((function(l){l.deleteObjectStore("targetDocuments"),l.deleteObjectStore("targets"),l.deleteObjectStore("targetGlobal")})(e),ff(e)),o=o.next((()=>(function(l){const u=l.store("targetGlobal"),d={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:re.min().toTimestamp(),targetCount:0};return u.put("targetGlobalKey",d)})(i)))),r<4&&s>=4&&(r!==0&&(o=o.next((()=>(function(l,u){return u.store("mutations").U().next((d=>{l.deleteObjectStore("mutations"),l.createObjectStore("mutations",{keyPath:"batchId",autoIncrement:!0}).createIndex("userMutationsIndex",xd,{unique:!0});const m=u.store("mutations"),g=d.map((_=>m.put(_)));return D.waitFor(g)}))})(e,i)))),o=o.next((()=>{(function(l){l.createObjectStore("clientMetadata",{keyPath:"clientId"})})(e)}))),r<5&&s>=5&&(o=o.next((()=>this.ni(i)))),r<6&&s>=6&&(o=o.next((()=>((function(l){l.createObjectStore("remoteDocumentGlobal")})(e),this.ri(i))))),r<7&&s>=7&&(o=o.next((()=>this.ii(i)))),r<8&&s>=8&&(o=o.next((()=>this.si(e,i)))),r<9&&s>=9&&(o=o.next((()=>{(function(l){l.objectStoreNames.contains("remoteDocumentChanges")&&l.deleteObjectStore("remoteDocumentChanges")})(e)}))),r<10&&s>=10&&(o=o.next((()=>this.oi(i)))),r<11&&s>=11&&(o=o.next((()=>{(function(l){l.createObjectStore("bundles",{keyPath:"bundleId"})})(e),(function(l){l.createObjectStore("namedQueries",{keyPath:"name"})})(e)}))),r<12&&s>=12&&(o=o.next((()=>{(function(l){const u=l.createObjectStore("documentOverlays",{keyPath:BT});u.createIndex("collectionPathOverlayIndex",$T,{unique:!1}),u.createIndex("collectionGroupOverlayIndex",qT,{unique:!1})})(e)}))),r<13&&s>=13&&(o=o.next((()=>(function(l){const u=l.createObjectStore("remoteDocumentsV14",{keyPath:CT});u.createIndex("documentKeyIndex",NT),u.createIndex("collectionGroupIndex",kT)})(e))).next((()=>this._i(e,i))).next((()=>e.deleteObjectStore("remoteDocuments")))),r<14&&s>=14&&(o=o.next((()=>this.ai(e,i)))),r<15&&s>=15&&(o=o.next((()=>(function(l){l.createObjectStore("indexConfiguration",{keyPath:"indexId",autoIncrement:!0}).createIndex("collectionGroupIndex","collectionGroup",{unique:!1}),l.createObjectStore("indexState",{keyPath:LT}).createIndex("sequenceNumberIndex",jT,{unique:!1}),l.createObjectStore("indexEntries",{keyPath:FT}).createIndex("documentKeyIndex",UT,{unique:!1})})(e)))),r<16&&s>=16&&(o=o.next((()=>{t.objectStore("indexState").clear()})).next((()=>{t.objectStore("indexEntries").clear()}))),r<17&&s>=17&&(o=o.next((()=>{(function(l){l.createObjectStore("globals",{keyPath:"name"})})(e)}))),o}ri(e){let t=0;return e.store("remoteDocuments").J(((r,s)=>{t+=la(s)})).next((()=>{const r={byteSize:t};return e.store("remoteDocumentGlobal").put("remoteDocumentGlobalKey",r)}))}ni(e){const t=e.store("mutationQueues"),r=e.store("mutations");return t.U().next((s=>D.forEach(s,(i=>{const o=IDBKeyRange.bound([i.userId,-1],[i.userId,i.lastAcknowledgedBatchId]);return r.U("userMutationsIndex",o).next((c=>D.forEach(c,(l=>{te(l.userId===i.userId);const u=Ir(this.serializer,l);return Ig(e,i.userId,u).next((()=>{}))}))))}))))}ii(e){const t=e.store("targetDocuments"),r=e.store("remoteDocuments");return e.store("targetGlobal").get("targetGlobalKey").next((s=>{const i=[];return r.J(((o,c)=>{const l=new Ee(o),u=(function(m){return[0,bt(m)]})(l);i.push(t.get(u).next((d=>d?D.resolve():(m=>t.put({targetId:0,path:bt(m),sequenceNumber:s.highestListenSequenceNumber}))(l))))})).next((()=>D.waitFor(i)))}))}si(e,t){e.createObjectStore("collectionParents",{keyPath:MT});const r=t.store("collectionParents"),s=new Zl,i=o=>{if(s.add(o)){const c=o.lastSegment(),l=o.popLast();return r.put({collectionId:c,parent:bt(l)})}};return t.store("remoteDocuments").J({H:!0},((o,c)=>{const l=new Ee(o);return i(l.popLast())})).next((()=>t.store("documentMutations").J({H:!0},(([o,c,l],u)=>{const d=Xt(c);return i(d.popLast())}))))}oi(e){const t=e.store("targets");return t.J(((r,s)=>{const i=li(s),o=_g(this.serializer,i);return t.put(o)}))}_i(e,t){const r=t.store("remoteDocuments"),s=[];return r.J(((i,o)=>{const c=t.store("remoteDocumentsV14"),l=(function(m){return m.document?new Q(Ee.fromString(m.document.name).popFirst(5)):m.noDocument?Q.fromSegments(m.noDocument.path):m.unknownDocument?Q.fromSegments(m.unknownDocument.path):Z()})(o).path.toArray(),u={prefixPath:l.slice(0,l.length-2),collectionGroup:l[l.length-2],documentId:l[l.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};s.push(c.put(u))})).next((()=>D.waitFor(s)))}ai(e,t){const r=t.store("mutations"),s=xg(this.serializer),i=new Sg(Da.Zr,this.serializer.ct);return r.U().next((o=>{const c=new Map;return o.forEach((l=>{var u;let d=(u=c.get(l.userId))!==null&&u!==void 0?u:me();Ir(this.serializer,l).keys().forEach((m=>d=d.add(m))),c.set(l.userId,d)})),D.forEach(c,((l,u)=>{const d=new _t(u),m=Na.lt(this.serializer,d),g=i.getIndexManager(d),_=ka.lt(d,this.serializer,g,i.referenceDelegate);return new Ag(s,_,m,g).recalculateAndSaveOverlaysForDocumentKeys(new Hc(t,Pt.oe),l).next()}))}))}}function ff(n){n.createObjectStore("targetDocuments",{keyPath:VT}).createIndex("documentTargetsIndex",OT,{unique:!0}),n.createObjectStore("targets",{keyPath:"targetId"}).createIndex("queryTargetsIndex",DT,{unique:!0}),n.createObjectStore("targetGlobal")}const gc="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.";class tu{constructor(e,t,r,s,i,o,c,l,u,d,m=17){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=r,this.ui=i,this.window=o,this.document=c,this.ci=u,this.li=d,this.hi=m,this.Qr=null,this.Kr=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Pi=null,this.inForeground=!1,this.Ii=null,this.Ti=null,this.Ei=Number.NEGATIVE_INFINITY,this.di=g=>Promise.resolve(),!tu.D())throw new G(j.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new Zb(this,s),this.Ai=t+"main",this.serializer=new gg(l),this.Ri=new Wn(this.Ai,this.hi,new h0(this.serializer)),this.$r=new Ub,this.Ur=new Hb(this.referenceDelegate,this.serializer),this.remoteDocumentCache=xg(this.serializer),this.Gr=new Fb,this.window&&this.window.localStorage?this.Vi=this.window.localStorage:(this.Vi=null,d===!1&&We("IndexedDbPersistence","LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.mi().then((()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new G(j.FAILED_PRECONDITION,gc);return this.fi(),this.gi(),this.pi(),this.runTransaction("getHighestListenSequenceNumber","readonly",(e=>this.Ur.getHighestSequenceNumber(e)))})).then((e=>{this.Qr=new Pt(e,this.ci)})).then((()=>{this.Kr=!0})).catch((e=>(this.Ri&&this.Ri.close(),Promise.reject(e))))}yi(e){return this.di=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ri.L((async t=>{t.newVersion===null&&await e()}))}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.ui.enqueueAndForget((async()=>{this.started&&await this.mi()})))}mi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",(e=>bo(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next((()=>{if(this.isPrimary)return this.wi(e).next((t=>{t||(this.isPrimary=!1,this.ui.enqueueRetryable((()=>this.di(!1))))}))})).next((()=>this.Si(e))).next((t=>this.isPrimary&&!t?this.bi(e).next((()=>!1)):!!t&&this.Di(e).next((()=>!0)))))).catch((e=>{if(nr(e))return B("IndexedDbPersistence","Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return B("IndexedDbPersistence","Releasing owner lease after error during lease refresh",e),!1})).then((e=>{this.isPrimary!==e&&this.ui.enqueueRetryable((()=>this.di(e))),this.isPrimary=e}))}wi(e){return ei(e).get("owner").next((t=>D.resolve(this.vi(t))))}Ci(e){return bo(e).delete(this.clientId)}async Fi(){if(this.isPrimary&&!this.Mi(this.Ei,18e5)){this.Ei=Date.now();const e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",(t=>{const r=st(t,"clientMetadata");return r.U().next((s=>{const i=this.xi(s,18e5),o=s.filter((c=>i.indexOf(c)===-1));return D.forEach(o,(c=>r.delete(c.clientId))).next((()=>o))}))})).catch((()=>[]));if(this.Vi)for(const t of e)this.Vi.removeItem(this.Oi(t.clientId))}}pi(){this.Ti=this.ui.enqueueAfterDelay("client_metadata_refresh",4e3,(()=>this.mi().then((()=>this.Fi())).then((()=>this.pi()))))}vi(e){return!!e&&e.ownerId===this.clientId}Si(e){return this.li?D.resolve(!0):ei(e).get("owner").next((t=>{if(t!==null&&this.Mi(t.leaseTimestampMs,5e3)&&!this.Ni(t.ownerId)){if(this.vi(t)&&this.networkEnabled)return!0;if(!this.vi(t)){if(!t.allowTabSynchronization)throw new G(j.FAILED_PRECONDITION,gc);return!1}}return!(!this.networkEnabled||!this.inForeground)||bo(e).U().next((r=>this.xi(r,5e3).find((s=>{if(this.clientId!==s.clientId){const i=!this.networkEnabled&&s.networkEnabled,o=!this.inForeground&&s.inForeground,c=this.networkEnabled===s.networkEnabled;if(i||o&&c)return!0}return!1}))===void 0))})).next((t=>(this.isPrimary!==t&&B("IndexedDbPersistence",`Client ${t?"is":"is not"} eligible for a primary lease.`),t)))}async shutdown(){this.Kr=!1,this.Li(),this.Ti&&(this.Ti.cancel(),this.Ti=null),this.Bi(),this.ki(),await this.Ri.runTransaction("shutdown","readwrite",["owner","clientMetadata"],(e=>{const t=new Hc(e,Pt.oe);return this.bi(t).next((()=>this.Ci(t)))})),this.Ri.close(),this.qi()}xi(e,t){return e.filter((r=>this.Mi(r.updateTimeMs,t)&&!this.Ni(r.clientId)))}Qi(){return this.runTransaction("getActiveClients","readonly",(e=>bo(e).U().next((t=>this.xi(t,18e5).map((r=>r.clientId))))))}get started(){return this.Kr}getGlobalsCache(){return this.$r}getMutationQueue(e,t){return ka.lt(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new Wb(e,this.serializer.ct.databaseId)}getDocumentOverlayCache(e){return Na.lt(this.serializer,e)}getBundleCache(){return this.Gr}runTransaction(e,t,r){B("IndexedDbPersistence","Starting transaction:",e);const s=t==="readonly"?"readonly":"readwrite",i=(function(l){return l===17?KT:l===16?GT:l===15?Fl:l===14?Ap:l===13?xp:l===12?zT:l===11?bp:void Z()})(this.hi);let o;return this.Ri.runTransaction(e,s,i,(c=>(o=new Hc(c,this.Qr?this.Qr.next():Pt.oe),t==="readwrite-primary"?this.wi(o).next((l=>!!l||this.Si(o))).next((l=>{if(!l)throw We(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.ui.enqueueRetryable((()=>this.di(!1))),new G(j.FAILED_PRECONDITION,vp);return r(o)})).next((l=>this.Di(o).next((()=>l)))):this.Ki(o).next((()=>r(o)))))).then((c=>(o.raiseOnCommittedEvent(),c)))}Ki(e){return ei(e).get("owner").next((t=>{if(t!==null&&this.Mi(t.leaseTimestampMs,5e3)&&!this.Ni(t.ownerId)&&!this.vi(t)&&!(this.li||this.allowTabSynchronization&&t.allowTabSynchronization))throw new G(j.FAILED_PRECONDITION,gc)}))}Di(e){const t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return ei(e).put("owner",t)}static D(){return Wn.D()}bi(e){const t=ei(e);return t.get("owner").next((r=>this.vi(r)?(B("IndexedDbPersistence","Releasing primary lease."),t.delete("owner")):D.resolve()))}Mi(e,t){const r=Date.now();return!(e<r-t)&&(!(e>r)||(We(`Detected an update time that is in the future: ${e} > ${r}`),!1))}fi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Ii=()=>{this.ui.enqueueAndForget((()=>(this.inForeground=this.document.visibilityState==="visible",this.mi())))},this.document.addEventListener("visibilitychange",this.Ii),this.inForeground=this.document.visibilityState==="visible")}Bi(){this.Ii&&(this.document.removeEventListener("visibilitychange",this.Ii),this.Ii=null)}gi(){var e;typeof((e=this.window)===null||e===void 0?void 0:e.addEventListener)=="function"&&(this.Pi=()=>{this.Li();const t=/(?:Version|Mobile)\/1[456]/;Im()&&(navigator.appVersion.match(t)||navigator.userAgent.match(t))&&this.ui.enterRestrictedMode(!0),this.ui.enqueueAndForget((()=>this.shutdown()))},this.window.addEventListener("pagehide",this.Pi))}ki(){this.Pi&&(this.window.removeEventListener("pagehide",this.Pi),this.Pi=null)}Ni(e){var t;try{const r=((t=this.Vi)===null||t===void 0?void 0:t.getItem(this.Oi(e)))!==null;return B("IndexedDbPersistence",`Client '${e}' ${r?"is":"is not"} zombied in LocalStorage`),r}catch(r){return We("IndexedDbPersistence","Failed to get zombied client id.",r),!1}}Li(){if(this.Vi)try{this.Vi.setItem(this.Oi(this.clientId),String(Date.now()))}catch(e){We("Failed to set zombie client id.",e)}}qi(){if(this.Vi)try{this.Vi.removeItem(this.Oi(this.clientId))}catch{}}Oi(e){return`firestore_zombie_${this.persistenceKey}_${e}`}}function ei(n){return st(n,"owner")}function bo(n){return st(n,"clientMetadata")}function Rg(n,e){let t=n.projectId;return n.isDefaultDatabase||(t+="."+n.database),"firestore/"+e+"/"+t+"/"}/**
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
 */class nu{constructor(e,t,r,s){this.targetId=e,this.fromCache=t,this.$i=r,this.Ui=s}static Wi(e,t){let r=me(),s=me();for(const i of t.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new nu(e,t.fromCache,r,s)}}/**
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
 */class d0{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class Pg{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=(function(){return Im()?8:Ip(rt())>0?6:4})()}initialize(e,t){this.Ji=e,this.indexManager=t,this.Gi=!0}getDocumentsMatchingQuery(e,t,r,s){const i={result:null};return this.Yi(e,t).next((o=>{i.result=o})).next((()=>{if(!i.result)return this.Zi(e,t,s,r).next((o=>{i.result=o}))})).next((()=>{if(i.result)return;const o=new d0;return this.Xi(e,t,o).next((c=>{if(i.result=c,this.zi)return this.es(e,t,o,c.size)}))})).next((()=>i.result))}es(e,t,r,s){return r.documentReadCount<this.ji?(ts()<=pe.DEBUG&&B("QueryEngine","SDK will not create cache indexes for query:",ns(t),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),D.resolve()):(ts()<=pe.DEBUG&&B("QueryEngine","Query:",ns(t),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.Hi*s?(ts()<=pe.DEBUG&&B("QueryEngine","The SDK decides to create cache indexes for query:",ns(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Ft(t))):D.resolve())}Yi(e,t){if(jd(t))return D.resolve(null);let r=Ft(t);return this.indexManager.getIndexType(e,r).next((s=>s===0?null:(t.limit!==null&&s===1&&(t=sa(t,null,"F"),r=Ft(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((i=>{const o=me(...i);return this.Ji.getDocuments(e,o).next((c=>this.indexManager.getMinOffset(e,r).next((l=>{const u=this.ts(t,c);return this.ns(t,u,o,l.readTime)?this.Yi(e,sa(t,null,"F")):this.rs(e,u,t,l)}))))})))))}Zi(e,t,r,s){return jd(t)||s.isEqual(re.min())?D.resolve(null):this.Ji.getDocuments(e,r).next((i=>{const o=this.ts(t,i);return this.ns(t,o,r,s)?D.resolve(null):(ts()<=pe.DEBUG&&B("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),ns(t)),this.rs(e,o,t,_p(s,-1)).next((c=>c)))}))}ts(e,t){let r=new be(zp(e));return t.forEach(((s,i)=>{Gi(e,i)&&(r=r.add(i))})),r}ns(e,t,r,s){if(e.limit===null)return!1;if(r.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Xi(e,t,r){return ts()<=pe.DEBUG&&B("QueryEngine","Using full collection scan to execute query:",ns(t)),this.Ji.getDocumentsMatchingQuery(e,t,Bt.min(),r)}rs(e,t,r,s){return this.Ji.getDocumentsMatchingQuery(e,r,s).next((i=>(t.forEach((o=>{i=i.insert(o.key,o)})),i)))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class f0{constructor(e,t,r,s){this.persistence=e,this.ss=t,this.serializer=s,this.os=new Pe(ue),this._s=new rr((i=>Or(i)),qi),this.us=new Map,this.cs=e.getRemoteDocumentCache(),this.Ur=e.getTargetCache(),this.Gr=e.getBundleCache(),this.ls(r)}ls(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Ag(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.os)))}}function Cg(n,e,t,r){return new f0(n,e,t,r)}async function Ng(n,e){const t=X(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let s;return t.mutationQueue.getAllMutationBatches(r).next((i=>(s=i,t.ls(e),t.mutationQueue.getAllMutationBatches(r)))).next((i=>{const o=[],c=[];let l=me();for(const u of s){o.push(u.batchId);for(const d of u.mutations)l=l.add(d.key)}for(const u of i){c.push(u.batchId);for(const d of u.mutations)l=l.add(d.key)}return t.localDocuments.getDocuments(r,l).next((u=>({hs:u,removedBatchIds:o,addedBatchIds:c})))}))}))}function m0(n,e){const t=X(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{const s=e.batch.keys(),i=t.cs.newChangeBuffer({trackRemovals:!0});return(function(c,l,u,d){const m=u.batch,g=m.keys();let _=D.resolve();return g.forEach((v=>{_=_.next((()=>d.getEntry(l,v))).next((x=>{const T=u.docVersions.get(v);te(T!==null),x.version.compareTo(T)<0&&(m.applyToRemoteDocument(x,u),x.isValidDocument()&&(x.setReadTime(u.commitVersion),d.addEntry(x)))}))})),_.next((()=>c.mutationQueue.removeMutationBatch(l,m)))})(t,r,e,i).next((()=>i.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let l=me();for(let u=0;u<c.mutationResults.length;++u)c.mutationResults[u].transformResults.length>0&&(l=l.add(c.batch.mutations[u].key));return l})(e)))).next((()=>t.localDocuments.getDocuments(r,s)))}))}function kg(n){const e=X(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.Ur.getLastRemoteSnapshotVersion(t)))}function p0(n,e){const t=X(n),r=e.snapshotVersion;let s=t.os;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{const o=t.cs.newChangeBuffer({trackRemovals:!0});s=t.os;const c=[];e.targetChanges.forEach(((d,m)=>{const g=s.get(m);if(!g)return;c.push(t.Ur.removeMatchingKeys(i,d.removedDocuments,m).next((()=>t.Ur.addMatchingKeys(i,d.addedDocuments,m))));let _=g.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(m)!==null?_=_.withResumeToken(Je.EMPTY_BYTE_STRING,re.min()).withLastLimboFreeSnapshotVersion(re.min()):d.resumeToken.approximateByteSize()>0&&(_=_.withResumeToken(d.resumeToken,r)),s=s.insert(m,_),(function(x,T,N){return x.resumeToken.approximateByteSize()===0||T.snapshotVersion.toMicroseconds()-x.snapshotVersion.toMicroseconds()>=3e8?!0:N.addedDocuments.size+N.modifiedDocuments.size+N.removedDocuments.size>0})(g,_,d)&&c.push(t.Ur.updateTargetData(i,_))}));let l=Mt(),u=me();if(e.documentUpdates.forEach((d=>{e.resolvedLimboDocuments.has(d)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,d))})),c.push(g0(i,o,e.documentUpdates).next((d=>{l=d.Ps,u=d.Is}))),!r.isEqual(re.min())){const d=t.Ur.getLastRemoteSnapshotVersion(i).next((m=>t.Ur.setTargetsMetadata(i,i.currentSequenceNumber,r)));c.push(d)}return D.waitFor(c).next((()=>o.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,l,u))).next((()=>l))})).then((i=>(t.os=s,i)))}function g0(n,e,t){let r=me(),s=me();return t.forEach((i=>r=r.add(i))),e.getEntries(n,r).next((i=>{let o=Mt();return t.forEach(((c,l)=>{const u=i.get(c);l.isFoundDocument()!==u.isFoundDocument()&&(s=s.add(c)),l.isNoDocument()&&l.version.isEqual(re.min())?(e.removeEntry(c,l.readTime),o=o.insert(c,l)):!u.isValidDocument()||l.version.compareTo(u.version)>0||l.version.compareTo(u.version)===0&&u.hasPendingWrites?(e.addEntry(l),o=o.insert(c,l)):B("LocalStore","Ignoring outdated watch update for ",c,". Current version:",u.version," Watch version:",l.version)})),{Ps:o,Is:s}}))}function _0(n,e){const t=X(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=-1),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function ua(n,e){const t=X(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let s;return t.Ur.getTargetData(r,e).next((i=>i?(s=i,D.resolve(s)):t.Ur.allocateTargetId(r).next((o=>(s=new gn(e,o,"TargetPurposeListen",r.currentSequenceNumber),t.Ur.addTargetData(r,s).next((()=>s)))))))})).then((r=>{const s=t.os.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.os=t.os.insert(r.targetId,r),t._s.set(e,r.targetId)),r}))}async function ws(n,e,t){const r=X(n),s=r.os.get(e),i=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",i,(o=>r.persistence.referenceDelegate.removeTarget(o,s)))}catch(o){if(!nr(o))throw o;B("LocalStore",`Failed to update sequence numbers for target ${e}: ${o}`)}r.os=r.os.remove(e),r._s.delete(s.target)}function cl(n,e,t){const r=X(n);let s=re.min(),i=me();return r.persistence.runTransaction("Execute query","readwrite",(o=>(function(l,u,d){const m=X(l),g=m._s.get(d);return g!==void 0?D.resolve(m.os.get(g)):m.Ur.getTargetData(u,d)})(r,o,Ft(e)).next((c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.Ur.getMatchingKeysForTargetId(o,c.targetId).next((l=>{i=l}))})).next((()=>r.ss.getDocumentsMatchingQuery(o,e,t?s:re.min(),t?i:me()))).next((c=>(Og(r,qp(e),c),{documents:c,Ts:i})))))}function Dg(n,e){const t=X(n),r=X(t.Ur),s=t.os.get(e);return s?Promise.resolve(s.target):t.persistence.runTransaction("Get target data","readonly",(i=>r.ot(i,e).next((o=>o?o.target:null))))}function Vg(n,e){const t=X(n),r=t.us.get(e)||re.min();return t.persistence.runTransaction("Get new document changes","readonly",(s=>t.cs.getAllFromCollectionGroup(s,e,_p(r,-1),Number.MAX_SAFE_INTEGER))).then((s=>(Og(t,e,s),s)))}function Og(n,e,t){let r=n.us.get(e)||re.min();t.forEach(((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)})),n.us.set(e,r)}function mf(n,e){return`firestore_clients_${n}_${e}`}function pf(n,e,t){let r=`firestore_mutations_${n}_${t}`;return e.isAuthenticated()&&(r+=`_${e.uid}`),r}function _c(n,e){return`firestore_targets_${n}_${e}`}class ha{constructor(e,t,r,s){this.user=e,this.batchId=t,this.state=r,this.error=s}static Rs(e,t,r){const s=JSON.parse(r);let i,o=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return o&&s.error&&(o=typeof s.error.message=="string"&&typeof s.error.code=="string",o&&(i=new G(s.error.code,s.error.message))),o?new ha(e,t,s.state,i):(We("SharedClientState",`Failed to parse mutation state for ID '${t}': ${r}`),null)}Vs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class _i{constructor(e,t,r){this.targetId=e,this.state=t,this.error=r}static Rs(e,t){const r=JSON.parse(t);let s,i=typeof r=="object"&&["not-current","current","rejected"].indexOf(r.state)!==-1&&(r.error===void 0||typeof r.error=="object");return i&&r.error&&(i=typeof r.error.message=="string"&&typeof r.error.code=="string",i&&(s=new G(r.error.code,r.error.message))),i?new _i(e,r.state,s):(We("SharedClientState",`Failed to parse target state for ID '${e}': ${t}`),null)}Vs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class da{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static Rs(e,t){const r=JSON.parse(t);let s=typeof r=="object"&&r.activeTargetIds instanceof Array,i=ql();for(let o=0;s&&o<r.activeTargetIds.length;++o)s=Ep(r.activeTargetIds[o]),i=i.add(r.activeTargetIds[o]);return s?new da(e,i):(We("SharedClientState",`Failed to parse client data for instance '${e}': ${t}`),null)}}class ru{constructor(e,t){this.clientId=e,this.onlineState=t}static Rs(e){const t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new ru(t.clientId,t.onlineState):(We("SharedClientState",`Failed to parse online state: ${e}`),null)}}class ll{constructor(){this.activeTargetIds=ql()}fs(e){this.activeTargetIds=this.activeTargetIds.add(e)}gs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Vs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class yc{constructor(e,t,r,s,i){this.window=e,this.ui=t,this.persistenceKey=r,this.ps=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.ys=this.ws.bind(this),this.Ss=new Pe(ue),this.started=!1,this.bs=[];const o=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.Ds=mf(this.persistenceKey,this.ps),this.vs=(function(l){return`firestore_sequence_number_${l}`})(this.persistenceKey),this.Ss=this.Ss.insert(this.ps,new ll),this.Cs=new RegExp(`^firestore_clients_${o}_([^_]*)$`),this.Fs=new RegExp(`^firestore_mutations_${o}_(\\d+)(?:_(.*))?$`),this.Ms=new RegExp(`^firestore_targets_${o}_(\\d+)$`),this.xs=(function(l){return`firestore_online_state_${l}`})(this.persistenceKey),this.Os=(function(l){return`firestore_bundle_loaded_v2_${l}`})(this.persistenceKey),this.window.addEventListener("storage",this.ys)}static D(e){return!(!e||!e.localStorage)}async start(){const e=await this.syncEngine.Qi();for(const r of e){if(r===this.ps)continue;const s=this.getItem(mf(this.persistenceKey,r));if(s){const i=da.Rs(r,s);i&&(this.Ss=this.Ss.insert(i.clientId,i))}}this.Ns();const t=this.storage.getItem(this.xs);if(t){const r=this.Ls(t);r&&this.Bs(r)}for(const r of this.bs)this.ws(r);this.bs=[],this.window.addEventListener("pagehide",(()=>this.shutdown())),this.started=!0}writeSequenceNumber(e){this.setItem(this.vs,JSON.stringify(e))}getAllActiveQueryTargets(){return this.ks(this.Ss)}isActiveQueryTarget(e){let t=!1;return this.Ss.forEach(((r,s)=>{s.activeTargetIds.has(e)&&(t=!0)})),t}addPendingMutation(e){this.qs(e,"pending")}updateMutationState(e,t,r){this.qs(e,t,r),this.Qs(e)}addLocalQueryTarget(e,t=!0){let r="not-current";if(this.isActiveQueryTarget(e)){const s=this.storage.getItem(_c(this.persistenceKey,e));if(s){const i=_i.Rs(e,s);i&&(r=i.state)}}return t&&this.Ks.fs(e),this.Ns(),r}removeLocalQueryTarget(e){this.Ks.gs(e),this.Ns()}isLocalQueryTarget(e){return this.Ks.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(_c(this.persistenceKey,e))}updateQueryState(e,t,r){this.$s(e,t,r)}handleUserChange(e,t,r){t.forEach((s=>{this.Qs(s)})),this.currentUser=e,r.forEach((s=>{this.addPendingMutation(s)}))}setOnlineState(e){this.Us(e)}notifyBundleLoaded(e){this.Ws(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.ys),this.removeItem(this.Ds),this.started=!1)}getItem(e){const t=this.storage.getItem(e);return B("SharedClientState","READ",e,t),t}setItem(e,t){B("SharedClientState","SET",e,t),this.storage.setItem(e,t)}removeItem(e){B("SharedClientState","REMOVE",e),this.storage.removeItem(e)}ws(e){const t=e;if(t.storageArea===this.storage){if(B("SharedClientState","EVENT",t.key,t.newValue),t.key===this.Ds)return void We("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.ui.enqueueRetryable((async()=>{if(this.started){if(t.key!==null){if(this.Cs.test(t.key)){if(t.newValue==null){const r=this.Gs(t.key);return this.zs(r,null)}{const r=this.js(t.key,t.newValue);if(r)return this.zs(r.clientId,r)}}else if(this.Fs.test(t.key)){if(t.newValue!==null){const r=this.Hs(t.key,t.newValue);if(r)return this.Js(r)}}else if(this.Ms.test(t.key)){if(t.newValue!==null){const r=this.Ys(t.key,t.newValue);if(r)return this.Zs(r)}}else if(t.key===this.xs){if(t.newValue!==null){const r=this.Ls(t.newValue);if(r)return this.Bs(r)}}else if(t.key===this.vs){const r=(function(i){let o=Pt.oe;if(i!=null)try{const c=JSON.parse(i);te(typeof c=="number"),o=c}catch(c){We("SharedClientState","Failed to read sequence number from WebStorage",c)}return o})(t.newValue);r!==Pt.oe&&this.sequenceNumberHandler(r)}else if(t.key===this.Os){const r=this.Xs(t.newValue);await Promise.all(r.map((s=>this.syncEngine.eo(s))))}}}else this.bs.push(t)}))}}get Ks(){return this.Ss.get(this.ps)}Ns(){this.setItem(this.Ds,this.Ks.Vs())}qs(e,t,r){const s=new ha(this.currentUser,e,t,r),i=pf(this.persistenceKey,this.currentUser,e);this.setItem(i,s.Vs())}Qs(e){const t=pf(this.persistenceKey,this.currentUser,e);this.removeItem(t)}Us(e){const t={clientId:this.ps,onlineState:e};this.storage.setItem(this.xs,JSON.stringify(t))}$s(e,t,r){const s=_c(this.persistenceKey,e),i=new _i(e,t,r);this.setItem(s,i.Vs())}Ws(e){const t=JSON.stringify(Array.from(e));this.setItem(this.Os,t)}Gs(e){const t=this.Cs.exec(e);return t?t[1]:null}js(e,t){const r=this.Gs(e);return da.Rs(r,t)}Hs(e,t){const r=this.Fs.exec(e),s=Number(r[1]),i=r[2]!==void 0?r[2]:null;return ha.Rs(new _t(i),s,t)}Ys(e,t){const r=this.Ms.exec(e),s=Number(r[1]);return _i.Rs(s,t)}Ls(e){return ru.Rs(e)}Xs(e){return JSON.parse(e)}async Js(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.no(e.batchId,e.state,e.error);B("SharedClientState",`Ignoring mutation for non-active user ${e.user.uid}`)}Zs(e){return this.syncEngine.ro(e.targetId,e.state,e.error)}zs(e,t){const r=t?this.Ss.insert(e,t):this.Ss.remove(e),s=this.ks(this.Ss),i=this.ks(r),o=[],c=[];return i.forEach((l=>{s.has(l)||o.push(l)})),s.forEach((l=>{i.has(l)||c.push(l)})),this.syncEngine.io(o,c).then((()=>{this.Ss=r}))}Bs(e){this.Ss.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}ks(e){let t=ql();return e.forEach(((r,s)=>{t=t.unionWith(s.activeTargetIds)})),t}}class Mg{constructor(){this.so=new ll,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.so.fs(e),this.oo[e]||"not-current"}updateQueryState(e,t,r){this.oo[e]=t}removeLocalQueryTarget(e){this.so.gs(e)}isLocalQueryTarget(e){return this.so.activeTargetIds.has(e)}clearQueryState(e){delete this.oo[e]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(e){return this.so.activeTargetIds.has(e)}start(){return this.so=new ll,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class y0{_o(e){}shutdown(){}}/**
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
 */let xo=null;function vc(){return xo===null?xo=(function(){return 268435456+Math.round(2147483648*Math.random())})():xo++,"0x"+xo.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const v0={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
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
 */class w0{constructor(e){this.Io=e.Io,this.To=e.To}Eo(e){this.Ao=e}Ro(e){this.Vo=e}mo(e){this.fo=e}onMessage(e){this.po=e}close(){this.To()}send(e){this.Io(e)}yo(){this.Ao()}wo(){this.Vo()}So(e){this.fo(e)}bo(e){this.po(e)}}/**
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
 */const pt="WebChannelConnection";class I0 extends class{constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;const r=t.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Do=r+"://"+t.host,this.vo=`projects/${s}/databases/${i}`,this.Co=this.databaseId.database==="(default)"?`project_id=${s}`:`project_id=${s}&database_id=${i}`}get Fo(){return!1}Mo(t,r,s,i,o){const c=vc(),l=this.xo(t,r.toUriEncodedString());B("RestConnection",`Sending RPC '${t}' ${c}:`,l,s);const u={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(u,i,o),this.No(t,l,u,s).then((d=>(B("RestConnection",`Received RPC '${t}' ${c}: `,d),d)),(d=>{throw Ai("RestConnection",`RPC '${t}' ${c} failed with error: `,d,"url: ",l,"request:",s),d}))}Lo(t,r,s,i,o,c){return this.Mo(t,r,s,i,o)}Oo(t,r,s){t["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Ps})(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),r&&r.headers.forEach(((i,o)=>t[o]=i)),s&&s.headers.forEach(((i,o)=>t[o]=i))}xo(t,r){const s=v0[t];return`${this.Do}/v1/${r}:${s}`}terminate(){}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}No(e,t,r,s){const i=vc();return new Promise(((o,c)=>{const l=new up;l.setWithCredentials(!0),l.listenOnce(hp.COMPLETE,(()=>{try{switch(l.getLastErrorCode()){case Vo.NO_ERROR:const d=l.getResponseJson();B(pt,`XHR for RPC '${e}' ${i} received:`,JSON.stringify(d)),o(d);break;case Vo.TIMEOUT:B(pt,`RPC '${e}' ${i} timed out`),c(new G(j.DEADLINE_EXCEEDED,"Request time out"));break;case Vo.HTTP_ERROR:const m=l.getStatus();if(B(pt,`RPC '${e}' ${i} failed with status:`,m,"response text:",l.getResponseText()),m>0){let g=l.getResponseJson();Array.isArray(g)&&(g=g[0]);const _=g==null?void 0:g.error;if(_&&_.status&&_.message){const v=(function(T){const N=T.toLowerCase().replace(/_/g,"-");return Object.values(j).indexOf(N)>=0?N:j.UNKNOWN})(_.status);c(new G(v,_.message))}else c(new G(j.UNKNOWN,"Server responded with status "+l.getStatus()))}else c(new G(j.UNAVAILABLE,"Connection failed."));break;default:Z()}}finally{B(pt,`RPC '${e}' ${i} completed.`)}}));const u=JSON.stringify(s);B(pt,`RPC '${e}' ${i} sending request:`,s),l.send(t,"POST",u,r,15)}))}Bo(e,t,r){const s=vc(),i=[this.Do,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=mp(),c=fp(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(l.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(l.useFetchStreams=!0),this.Oo(l.initMessageHeaders,t,r),l.encodeInitMessageHeaders=!0;const d=i.join("");B(pt,`Creating RPC '${e}' stream ${s}: ${d}`,l);const m=o.createWebChannel(d,l);let g=!1,_=!1;const v=new w0({Io:T=>{_?B(pt,`Not sending because RPC '${e}' stream ${s} is closed:`,T):(g||(B(pt,`Opening RPC '${e}' stream ${s} transport.`),m.open(),g=!0),B(pt,`RPC '${e}' stream ${s} sending:`,T),m.send(T))},To:()=>m.close()}),x=(T,N,U)=>{T.listen(N,(F=>{try{U(F)}catch(O){setTimeout((()=>{throw O}),0)}}))};return x(m,oi.EventType.OPEN,(()=>{_||(B(pt,`RPC '${e}' stream ${s} transport opened.`),v.yo())})),x(m,oi.EventType.CLOSE,(()=>{_||(_=!0,B(pt,`RPC '${e}' stream ${s} transport closed`),v.So())})),x(m,oi.EventType.ERROR,(T=>{_||(_=!0,Ai(pt,`RPC '${e}' stream ${s} transport errored:`,T),v.So(new G(j.UNAVAILABLE,"The operation could not be completed")))})),x(m,oi.EventType.MESSAGE,(T=>{var N;if(!_){const U=T.data[0];te(!!U);const F=U,O=F.error||((N=F[0])===null||N===void 0?void 0:N.error);if(O){B(pt,`RPC '${e}' stream ${s} received error:`,O);const V=O.status;let K=(function(I){const S=Ye[I];if(S!==void 0)return rg(S)})(V),A=O.message;K===void 0&&(K=j.INTERNAL,A="Unknown error status: "+V+" with message "+O.message),_=!0,v.So(new G(K,A)),m.close()}else B(pt,`RPC '${e}' stream ${s} received:`,U),v.bo(U)}})),x(c,dp.STAT_EVENT,(T=>{T.stat===Kc.PROXY?B(pt,`RPC '${e}' stream ${s} detected buffering proxy`):T.stat===Kc.NOPROXY&&B(pt,`RPC '${e}' stream ${s} detected no buffering proxy`)})),setTimeout((()=>{v.wo()}),0),v}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function Lg(){return typeof window<"u"?window:null}function Bo(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Va(n){return new Sb(n,!0)}/**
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
 */class jg{constructor(e,t,r=1e3,s=1.5,i=6e4){this.ui=e,this.timerId=t,this.ko=r,this.qo=s,this.Qo=i,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(e){this.cancel();const t=Math.floor(this.Ko+this.zo()),r=Math.max(0,Date.now()-this.Uo),s=Math.max(0,t-r);s>0&&B("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.Ko} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,s,(()=>(this.Uo=Date.now(),e()))),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}}/**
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
 */class Fg{constructor(e,t,r,s,i,o,c,l){this.ui=e,this.Ho=r,this.Jo=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new jg(e,t)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,(()=>this.__())))}a_(e){this.u_(),this.stream.send(e)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(e,t){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,e!==4?this.t_.reset():t&&t.code===j.RESOURCE_EXHAUSTED?(We(t.toString()),We("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):t&&t.code===j.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.mo(t)}l_(){}auth(){this.state=1;const e=this.h_(this.Yo),t=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,s])=>{this.Yo===t&&this.P_(r,s)}),(r=>{e((()=>{const s=new G(j.UNKNOWN,"Fetching auth token failed: "+r.message);return this.I_(s)}))}))}P_(e,t){const r=this.h_(this.Yo);this.stream=this.T_(e,t),this.stream.Eo((()=>{r((()=>this.listener.Eo()))})),this.stream.Ro((()=>{r((()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,(()=>(this.r_()&&(this.state=3),Promise.resolve()))),this.listener.Ro())))})),this.stream.mo((s=>{r((()=>this.I_(s)))})),this.stream.onMessage((s=>{r((()=>++this.e_==1?this.E_(s):this.onNext(s)))}))}i_(){this.state=5,this.t_.Go((async()=>{this.state=0,this.start()}))}I_(e){return B("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}h_(e){return t=>{this.ui.enqueueAndForget((()=>this.Yo===e?t():(B("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class E0 extends Fg{constructor(e,t,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}T_(e,t){return this.connection.Bo("Listen",e,t)}E_(e){return this.onNext(e)}onNext(e){this.t_.reset();const t=Cb(this.serializer,e),r=(function(i){if(!("targetChange"in i))return re.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?re.min():o.readTime?xt(o.readTime):re.min()})(e);return this.listener.d_(t,r)}A_(e){const t={};t.database=rl(this.serializer),t.addTarget=(function(i,o){let c;const l=o.target;if(c=na(l)?{documents:hg(i,l)}:{query:Yl(i,l)._t},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=og(i,o.resumeToken);const u=tl(i,o.expectedCount);u!==null&&(c.expectedCount=u)}else if(o.snapshotVersion.compareTo(re.min())>0){c.readTime=vs(i,o.snapshotVersion.toTimestamp());const u=tl(i,o.expectedCount);u!==null&&(c.expectedCount=u)}return c})(this.serializer,e);const r=Db(this.serializer,e);r&&(t.labels=r),this.a_(t)}R_(e){const t={};t.database=rl(this.serializer),t.removeTarget=e,this.a_(t)}}class T0 extends Fg{constructor(e,t,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(e,t){return this.connection.Bo("Write",e,t)}E_(e){return te(!!e.streamToken),this.lastStreamToken=e.streamToken,te(!e.writeResults||e.writeResults.length===0),this.listener.f_()}onNext(e){te(!!e.streamToken),this.lastStreamToken=e.streamToken,this.t_.reset();const t=Nb(e.writeResults,e.commitTime),r=xt(e.commitTime);return this.listener.g_(r,t)}p_(){const e={};e.database=rl(this.serializer),this.a_(e)}m_(e){const t={streamToken:this.lastStreamToken,writes:e.map((r=>oa(this.serializer,r)))};this.a_(t)}}/**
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
 */class b0 extends class{}{constructor(e,t,r,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=s,this.y_=!1}w_(){if(this.y_)throw new G(j.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(e,t,r,s){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,o])=>this.connection.Mo(e,nl(t,r),s,i,o))).catch((i=>{throw i.name==="FirebaseError"?(i.code===j.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new G(j.UNKNOWN,i.toString())}))}Lo(e,t,r,s,i){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([o,c])=>this.connection.Lo(e,nl(t,r),s,o,c,i))).catch((o=>{throw o.name==="FirebaseError"?(o.code===j.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new G(j.UNKNOWN,o.toString())}))}terminate(){this.y_=!0,this.connection.terminate()}}class x0{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve()))))}M_(e){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.C_("Offline")))}set(e){this.x_(),this.S_=0,e==="Online"&&(this.D_=!1),this.C_(e)}C_(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}F_(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?(We(t),this.D_=!1):B("OnlineStateTracker",t)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}}/**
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
 */class A0{constructor(e,t,r,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=i,this.k_._o((o=>{r.enqueueAndForget((async()=>{qr(this)&&(B("RemoteStore","Restarting streams for network reachability change."),await(async function(l){const u=X(l);u.L_.add(4),await Qi(u),u.q_.set("Unknown"),u.L_.delete(4),await Oa(u)})(this))}))})),this.q_=new x0(r,s)}}async function Oa(n){if(qr(n))for(const e of n.B_)await e(!0)}async function Qi(n){for(const e of n.B_)await e(!1)}function Ma(n,e){const t=X(n);t.N_.has(e.targetId)||(t.N_.set(e.targetId,e),ou(t)?iu(t):Ds(t).r_()&&su(t,e))}function Is(n,e){const t=X(n),r=Ds(t);t.N_.delete(e),r.r_()&&Ug(t,e),t.N_.size===0&&(r.r_()?r.o_():qr(t)&&t.q_.set("Unknown"))}function su(n,e){if(n.Q_.xe(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(re.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}Ds(n).A_(e)}function Ug(n,e){n.Q_.xe(e),Ds(n).R_(e)}function iu(n){n.Q_=new Tb({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),ot:e=>n.N_.get(e)||null,tt:()=>n.datastore.serializer.databaseId}),Ds(n).start(),n.q_.v_()}function ou(n){return qr(n)&&!Ds(n).n_()&&n.N_.size>0}function qr(n){return X(n).L_.size===0}function Bg(n){n.Q_=void 0}async function S0(n){n.q_.set("Online")}async function R0(n){n.N_.forEach(((e,t)=>{su(n,e)}))}async function P0(n,e){Bg(n),ou(n)?(n.q_.M_(e),iu(n)):n.q_.set("Unknown")}async function C0(n,e,t){if(n.q_.set("Online"),e instanceof ig&&e.state===2&&e.cause)try{await(async function(s,i){const o=i.cause;for(const c of i.targetIds)s.N_.has(c)&&(await s.remoteSyncer.rejectListen(c,o),s.N_.delete(c),s.Q_.removeTarget(c))})(n,e)}catch(r){B("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),r),await fa(n,r)}else if(e instanceof Uo?n.Q_.Ke(e):e instanceof sg?n.Q_.He(e):n.Q_.We(e),!t.isEqual(re.min()))try{const r=await kg(n.localStore);t.compareTo(r)>=0&&await(function(i,o){const c=i.Q_.rt(o);return c.targetChanges.forEach(((l,u)=>{if(l.resumeToken.approximateByteSize()>0){const d=i.N_.get(u);d&&i.N_.set(u,d.withResumeToken(l.resumeToken,o))}})),c.targetMismatches.forEach(((l,u)=>{const d=i.N_.get(l);if(!d)return;i.N_.set(l,d.withResumeToken(Je.EMPTY_BYTE_STRING,d.snapshotVersion)),Ug(i,l);const m=new gn(d.target,l,u,d.sequenceNumber);su(i,m)})),i.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){B("RemoteStore","Failed to raise snapshot:",r),await fa(n,r)}}async function fa(n,e,t){if(!nr(e))throw e;n.L_.add(1),await Qi(n),n.q_.set("Offline"),t||(t=()=>kg(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{B("RemoteStore","Retrying IndexedDB access"),await t(),n.L_.delete(1),await Oa(n)}))}function $g(n,e){return e().catch((t=>fa(n,t,e)))}async function ks(n){const e=X(n),t=Xn(e);let r=e.O_.length>0?e.O_[e.O_.length-1].batchId:-1;for(;N0(e);)try{const s=await _0(e.localStore,r);if(s===null){e.O_.length===0&&t.o_();break}r=s.batchId,k0(e,s)}catch(s){await fa(e,s)}qg(e)&&zg(e)}function N0(n){return qr(n)&&n.O_.length<10}function k0(n,e){n.O_.push(e);const t=Xn(n);t.r_()&&t.V_&&t.m_(e.mutations)}function qg(n){return qr(n)&&!Xn(n).n_()&&n.O_.length>0}function zg(n){Xn(n).start()}async function D0(n){Xn(n).p_()}async function V0(n){const e=Xn(n);for(const t of n.O_)e.m_(t.mutations)}async function O0(n,e,t){const r=n.O_.shift(),s=Wl.from(r,e,t);await $g(n,(()=>n.remoteSyncer.applySuccessfulWrite(s))),await ks(n)}async function M0(n,e){e&&Xn(n).V_&&await(async function(r,s){if((function(o){return wb(o)&&o!==j.ABORTED})(s.code)){const i=r.O_.shift();Xn(r).s_(),await $g(r,(()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s))),await ks(r)}})(n,e),qg(n)&&zg(n)}async function _f(n,e){const t=X(n);t.asyncQueue.verifyOperationInProgress(),B("RemoteStore","RemoteStore received new credentials");const r=qr(t);t.L_.add(3),await Qi(t),r&&t.q_.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.L_.delete(3),await Oa(t)}async function ul(n,e){const t=X(n);e?(t.L_.delete(2),await Oa(t)):e||(t.L_.add(2),await Qi(t),t.q_.set("Unknown"))}function Ds(n){return n.K_||(n.K_=(function(t,r,s){const i=X(t);return i.w_(),new E0(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{Eo:S0.bind(null,n),Ro:R0.bind(null,n),mo:P0.bind(null,n),d_:C0.bind(null,n)}),n.B_.push((async e=>{e?(n.K_.s_(),ou(n)?iu(n):n.q_.set("Unknown")):(await n.K_.stop(),Bg(n))}))),n.K_}function Xn(n){return n.U_||(n.U_=(function(t,r,s){const i=X(t);return i.w_(),new T0(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{Eo:()=>Promise.resolve(),Ro:D0.bind(null,n),mo:M0.bind(null,n),f_:V0.bind(null,n),g_:O0.bind(null,n)}),n.B_.push((async e=>{e?(n.U_.s_(),await ks(n)):(await n.U_.stop(),n.O_.length>0&&(B("RemoteStore",`Stopping write stream with ${n.O_.length} pending writes`),n.O_=[]))}))),n.U_}/**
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
 */class au{constructor(e,t,r,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new Gt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((o=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,s,i){const o=Date.now()+r,c=new au(e,t,o,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new G(j.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function cu(n,e){if(We("AsyncQueue",`${e}: ${n}`),nr(n))return new G(j.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */class ls{constructor(e){this.comparator=e?(t,r)=>e(t,r)||Q.comparator(t.key,r.key):(t,r)=>Q.comparator(t.key,r.key),this.keyedMap=ai(),this.sortedSet=new Pe(this.comparator)}static emptySet(e){return new ls(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof ls)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const r=new ls;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}}/**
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
 */class yf{constructor(){this.W_=new Pe(Q.comparator)}track(e){const t=e.doc.key,r=this.W_.get(t);r?e.type!==0&&r.type===3?this.W_=this.W_.insert(t,e):e.type===3&&r.type!==1?this.W_=this.W_.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.W_=this.W_.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.W_=this.W_.remove(t):e.type===1&&r.type===2?this.W_=this.W_.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):Z():this.W_=this.W_.insert(t,e)}G_(){const e=[];return this.W_.inorderTraversal(((t,r)=>{e.push(r)})),e}}class Es{constructor(e,t,r,s,i,o,c,l,u){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=u}static fromInitialDocuments(e,t,r,s,i){const o=[];return t.forEach((c=>{o.push({type:0,doc:c})})),new Es(e,t,ls.emptySet(t),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Ra(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==r[s].type||!t[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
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
 */class L0{constructor(){this.z_=void 0,this.j_=[]}H_(){return this.j_.some((e=>e.J_()))}}class j0{constructor(){this.queries=vf(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(t,r){const s=X(t),i=s.queries;s.queries=vf(),i.forEach(((o,c)=>{for(const l of c.j_)l.onError(r)}))})(this,new G(j.ABORTED,"Firestore shutting down"))}}function vf(){return new rr((n=>$p(n)),Ra)}async function lu(n,e){const t=X(n);let r=3;const s=e.query;let i=t.queries.get(s);i?!i.H_()&&e.J_()&&(r=2):(i=new L0,r=e.J_()?0:1);try{switch(r){case 0:i.z_=await t.onListen(s,!0);break;case 1:i.z_=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(o){const c=cu(o,`Initialization of query '${ns(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.j_.push(e),e.Z_(t.onlineState),i.z_&&e.X_(i.z_)&&hu(t)}async function uu(n,e){const t=X(n),r=e.query;let s=3;const i=t.queries.get(r);if(i){const o=i.j_.indexOf(e);o>=0&&(i.j_.splice(o,1),i.j_.length===0?s=e.J_()?0:1:!i.H_()&&e.J_()&&(s=2))}switch(s){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function F0(n,e){const t=X(n);let r=!1;for(const s of e){const i=s.query,o=t.queries.get(i);if(o){for(const c of o.j_)c.X_(s)&&(r=!0);o.z_=s}}r&&hu(t)}function U0(n,e,t){const r=X(n),s=r.queries.get(e);if(s)for(const i of s.j_)i.onError(t);r.queries.delete(e)}function hu(n){n.Y_.forEach((e=>{e.next()}))}var hl,wf;(wf=hl||(hl={})).ea="default",wf.Cache="cache";class du{constructor(e,t,r){this.query=e,this.ta=t,this.na=!1,this.ra=null,this.onlineState="Unknown",this.options=r||{}}X_(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new Es(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.na?this.ia(e)&&(this.ta.next(e),t=!0):this.sa(e,this.onlineState)&&(this.oa(e),t=!0),this.ra=e,t}onError(e){this.ta.error(e)}Z_(e){this.onlineState=e;let t=!1;return this.ra&&!this.na&&this.sa(this.ra,e)&&(this.oa(this.ra),t=!0),t}sa(e,t){if(!e.fromCache||!this.J_())return!0;const r=t!=="Offline";return(!this.options._a||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}ia(e){if(e.docChanges.length>0)return!0;const t=this.ra&&this.ra.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}oa(e){e=Es.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.na=!0,this.ta.next(e)}J_(){return this.options.source!==hl.Cache}}/**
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
 */class Gg{constructor(e){this.key=e}}class Kg{constructor(e){this.key=e}}class B0{constructor(e,t){this.query=e,this.Ta=t,this.Ea=null,this.hasCachedResults=!1,this.current=!1,this.da=me(),this.mutatedKeys=me(),this.Aa=zp(e),this.Ra=new ls(this.Aa)}get Va(){return this.Ta}ma(e,t){const r=t?t.fa:new yf,s=t?t.Ra:this.Ra;let i=t?t.mutatedKeys:this.mutatedKeys,o=s,c=!1;const l=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,u=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal(((d,m)=>{const g=s.get(d),_=Gi(this.query,m)?m:null,v=!!g&&this.mutatedKeys.has(g.key),x=!!_&&(_.hasLocalMutations||this.mutatedKeys.has(_.key)&&_.hasCommittedMutations);let T=!1;g&&_?g.data.isEqual(_.data)?v!==x&&(r.track({type:3,doc:_}),T=!0):this.ga(g,_)||(r.track({type:2,doc:_}),T=!0,(l&&this.Aa(_,l)>0||u&&this.Aa(_,u)<0)&&(c=!0)):!g&&_?(r.track({type:0,doc:_}),T=!0):g&&!_&&(r.track({type:1,doc:g}),T=!0,(l||u)&&(c=!0)),T&&(_?(o=o.add(_),i=x?i.add(d):i.delete(d)):(o=o.delete(d),i=i.delete(d)))})),this.query.limit!==null)for(;o.size>this.query.limit;){const d=this.query.limitType==="F"?o.last():o.first();o=o.delete(d.key),i=i.delete(d.key),r.track({type:1,doc:d})}return{Ra:o,fa:r,ns:c,mutatedKeys:i}}ga(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,s){const i=this.Ra;this.Ra=e.Ra,this.mutatedKeys=e.mutatedKeys;const o=e.fa.G_();o.sort(((d,m)=>(function(_,v){const x=T=>{switch(T){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Z()}};return x(_)-x(v)})(d.type,m.type)||this.Aa(d.doc,m.doc))),this.pa(r),s=s!=null&&s;const c=t&&!s?this.ya():[],l=this.da.size===0&&this.current&&!s?1:0,u=l!==this.Ea;return this.Ea=l,o.length!==0||u?{snapshot:new Es(this.query,e.Ra,i,o,e.mutatedKeys,l===0,u,!1,!!r&&r.resumeToken.approximateByteSize()>0),wa:c}:{wa:c}}Z_(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Ra:this.Ra,fa:new yf,mutatedKeys:this.mutatedKeys,ns:!1},!1)):{wa:[]}}Sa(e){return!this.Ta.has(e)&&!!this.Ra.has(e)&&!this.Ra.get(e).hasLocalMutations}pa(e){e&&(e.addedDocuments.forEach((t=>this.Ta=this.Ta.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ta=this.Ta.delete(t))),this.current=e.current)}ya(){if(!this.current)return[];const e=this.da;this.da=me(),this.Ra.forEach((r=>{this.Sa(r.key)&&(this.da=this.da.add(r.key))}));const t=[];return e.forEach((r=>{this.da.has(r)||t.push(new Kg(r))})),this.da.forEach((r=>{e.has(r)||t.push(new Gg(r))})),t}ba(e){this.Ta=e.Ts,this.da=me();const t=this.ma(e.documents);return this.applyChanges(t,!0)}Da(){return Es.fromInitialDocuments(this.query,this.Ra,this.mutatedKeys,this.Ea===0,this.hasCachedResults)}}class $0{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class q0{constructor(e){this.key=e,this.va=!1}}class z0{constructor(e,t,r,s,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Ca={},this.Fa=new rr((c=>$p(c)),Ra),this.Ma=new Map,this.xa=new Set,this.Oa=new Pe(Q.comparator),this.Na=new Map,this.La=new eu,this.Ba={},this.ka=new Map,this.qa=jr.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}}async function G0(n,e,t=!0){const r=La(n);let s;const i=r.Fa.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Da()):s=await Wg(r,e,t,!0),s}async function K0(n,e){const t=La(n);await Wg(t,e,!0,!1)}async function Wg(n,e,t,r){const s=await ua(n.localStore,Ft(e)),i=s.targetId,o=n.sharedClientState.addLocalQueryTarget(i,t);let c;return r&&(c=await fu(n,e,i,o==="current",s.resumeToken)),n.isPrimaryClient&&t&&Ma(n.remoteStore,s),c}async function fu(n,e,t,r,s){n.Ka=(m,g,_)=>(async function(x,T,N,U){let F=T.view.ma(N);F.ns&&(F=await cl(x.localStore,T.query,!1).then((({documents:A})=>T.view.ma(A,F))));const O=U&&U.targetChanges.get(T.targetId),V=U&&U.targetMismatches.get(T.targetId)!=null,K=T.view.applyChanges(F,x.isPrimaryClient,O,V);return dl(x,T.targetId,K.wa),K.snapshot})(n,m,g,_);const i=await cl(n.localStore,e,!0),o=new B0(e,i.Ts),c=o.ma(i.documents),l=Hi.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",s),u=o.applyChanges(c,n.isPrimaryClient,l);dl(n,t,u.wa);const d=new $0(e,t,o);return n.Fa.set(e,d),n.Ma.has(t)?n.Ma.get(t).push(e):n.Ma.set(t,[e]),u.snapshot}async function W0(n,e,t){const r=X(n),s=r.Fa.get(e),i=r.Ma.get(s.targetId);if(i.length>1)return r.Ma.set(s.targetId,i.filter((o=>!Ra(o,e)))),void r.Fa.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await ws(r.localStore,s.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(s.targetId),t&&Is(r.remoteStore,s.targetId),Ts(r,s.targetId)})).catch(tr)):(Ts(r,s.targetId),await ws(r.localStore,s.targetId,!0))}async function H0(n,e){const t=X(n),r=t.Fa.get(e),s=t.Ma.get(r.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Is(t.remoteStore,r.targetId))}async function Q0(n,e,t){const r=_u(n);try{const s=await(function(o,c){const l=X(o),u=Oe.now(),d=c.reduce(((_,v)=>_.add(v.key)),me());let m,g;return l.persistence.runTransaction("Locally write mutations","readwrite",(_=>{let v=Mt(),x=me();return l.cs.getEntries(_,d).next((T=>{v=T,v.forEach(((N,U)=>{U.isValidDocument()||(x=x.add(N))}))})).next((()=>l.localDocuments.getOverlayedDocuments(_,v))).next((T=>{m=T;const N=[];for(const U of c){const F=_b(U,m.get(U.key).overlayedDocument);F!=null&&N.push(new Tn(U.key,F,Np(F.value.mapValue),nt.exists(!0)))}return l.mutationQueue.addMutationBatch(_,u,N,c)})).next((T=>{g=T;const N=T.applyToLocalDocumentSet(m,x);return l.documentOverlayCache.saveOverlays(_,T.batchId,N)}))})).then((()=>({batchId:g.batchId,changes:Kp(m)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),(function(o,c,l){let u=o.Ba[o.currentUser.toKey()];u||(u=new Pe(ue)),u=u.insert(c,l),o.Ba[o.currentUser.toKey()]=u})(r,s.batchId,t),await sr(r,s.changes),await ks(r.remoteStore)}catch(s){const i=cu(s,"Failed to persist write");t.reject(i)}}async function Hg(n,e){const t=X(n);try{const r=await p0(t.localStore,e);e.targetChanges.forEach(((s,i)=>{const o=t.Na.get(i);o&&(te(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1),s.addedDocuments.size>0?o.va=!0:s.modifiedDocuments.size>0?te(o.va):s.removedDocuments.size>0&&(te(o.va),o.va=!1))})),await sr(t,r,e)}catch(r){await tr(r)}}function If(n,e,t){const r=X(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){const s=[];r.Fa.forEach(((i,o)=>{const c=o.view.Z_(e);c.snapshot&&s.push(c.snapshot)})),(function(o,c){const l=X(o);l.onlineState=c;let u=!1;l.queries.forEach(((d,m)=>{for(const g of m.j_)g.Z_(c)&&(u=!0)})),u&&hu(l)})(r.eventManager,e),s.length&&r.Ca.d_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function J0(n,e,t){const r=X(n);r.sharedClientState.updateQueryState(e,"rejected",t);const s=r.Na.get(e),i=s&&s.key;if(i){let o=new Pe(Q.comparator);o=o.insert(i,Be.newNoDocument(i,re.min()));const c=me().add(i),l=new Wi(re.min(),new Map,new Pe(ue),o,c);await Hg(r,l),r.Oa=r.Oa.remove(i),r.Na.delete(e),gu(r)}else await ws(r.localStore,e,!1).then((()=>Ts(r,e,t))).catch(tr)}async function Y0(n,e){const t=X(n),r=e.batch.batchId;try{const s=await m0(t.localStore,e);pu(t,r,null),mu(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await sr(t,s)}catch(s){await tr(s)}}async function X0(n,e,t){const r=X(n);try{const s=await(function(o,c){const l=X(o);return l.persistence.runTransaction("Reject batch","readwrite-primary",(u=>{let d;return l.mutationQueue.lookupMutationBatch(u,c).next((m=>(te(m!==null),d=m.keys(),l.mutationQueue.removeMutationBatch(u,m)))).next((()=>l.mutationQueue.performConsistencyCheck(u))).next((()=>l.documentOverlayCache.removeOverlaysForBatchId(u,d,c))).next((()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(u,d))).next((()=>l.localDocuments.getDocuments(u,d)))}))})(r.localStore,e);pu(r,e,t),mu(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await sr(r,s)}catch(s){await tr(s)}}function mu(n,e){(n.ka.get(e)||[]).forEach((t=>{t.resolve()})),n.ka.delete(e)}function pu(n,e,t){const r=X(n);let s=r.Ba[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),r.Ba[r.currentUser.toKey()]=s}}function Ts(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const r of n.Ma.get(e))n.Fa.delete(r),t&&n.Ca.$a(r,t);n.Ma.delete(e),n.isPrimaryClient&&n.La.gr(e).forEach((r=>{n.La.containsKey(r)||Qg(n,r)}))}function Qg(n,e){n.xa.delete(e.path.canonicalString());const t=n.Oa.get(e);t!==null&&(Is(n.remoteStore,t),n.Oa=n.Oa.remove(e),n.Na.delete(t),gu(n))}function dl(n,e,t){for(const r of t)r instanceof Gg?(n.La.addReference(r.key,e),Z0(n,r)):r instanceof Kg?(B("SyncEngine","Document no longer in limbo: "+r.key),n.La.removeReference(r.key,e),n.La.containsKey(r.key)||Qg(n,r.key)):Z()}function Z0(n,e){const t=e.key,r=t.path.canonicalString();n.Oa.get(t)||n.xa.has(r)||(B("SyncEngine","New document in limbo: "+t),n.xa.add(r),gu(n))}function gu(n){for(;n.xa.size>0&&n.Oa.size<n.maxConcurrentLimboResolutions;){const e=n.xa.values().next().value;n.xa.delete(e);const t=new Q(Ee.fromString(e)),r=n.qa.next();n.Na.set(r,new q0(t)),n.Oa=n.Oa.insert(t,r),Ma(n.remoteStore,new gn(Ft(zi(t.path)),r,"TargetPurposeLimboResolution",Pt.oe))}}async function sr(n,e,t){const r=X(n),s=[],i=[],o=[];r.Fa.isEmpty()||(r.Fa.forEach(((c,l)=>{o.push(r.Ka(l,e,t).then((u=>{var d;if((u||t)&&r.isPrimaryClient){const m=u?!u.fromCache:(d=t==null?void 0:t.targetChanges.get(l.targetId))===null||d===void 0?void 0:d.current;r.sharedClientState.updateQueryState(l.targetId,m?"current":"not-current")}if(u){s.push(u);const m=nu.Wi(l.targetId,u);i.push(m)}})))})),await Promise.all(o),r.Ca.d_(s),await(async function(l,u){const d=X(l);try{await d.persistence.runTransaction("notifyLocalViewChanges","readwrite",(m=>D.forEach(u,(g=>D.forEach(g.$i,(_=>d.persistence.referenceDelegate.addReference(m,g.targetId,_))).next((()=>D.forEach(g.Ui,(_=>d.persistence.referenceDelegate.removeReference(m,g.targetId,_)))))))))}catch(m){if(!nr(m))throw m;B("LocalStore","Failed to update sequence numbers: "+m)}for(const m of u){const g=m.targetId;if(!m.fromCache){const _=d.os.get(g),v=_.snapshotVersion,x=_.withLastLimboFreeSnapshotVersion(v);d.os=d.os.insert(g,x)}}})(r.localStore,i))}async function ex(n,e){const t=X(n);if(!t.currentUser.isEqual(e)){B("SyncEngine","User change. New user:",e.toKey());const r=await Ng(t.localStore,e);t.currentUser=e,(function(i,o){i.ka.forEach((c=>{c.forEach((l=>{l.reject(new G(j.CANCELLED,o))}))})),i.ka.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await sr(t,r.hs)}}function tx(n,e){const t=X(n),r=t.Na.get(e);if(r&&r.va)return me().add(r.key);{let s=me();const i=t.Ma.get(e);if(!i)return s;for(const o of i){const c=t.Fa.get(o);s=s.unionWith(c.view.Va)}return s}}async function nx(n,e){const t=X(n),r=await cl(t.localStore,e.query,!0),s=e.view.ba(r);return t.isPrimaryClient&&dl(t,e.targetId,s.wa),s}async function rx(n,e){const t=X(n);return Vg(t.localStore,e).then((r=>sr(t,r)))}async function sx(n,e,t,r){const s=X(n),i=await(function(c,l){const u=X(c),d=X(u.mutationQueue);return u.persistence.runTransaction("Lookup mutation documents","readonly",(m=>d.Mn(m,l).next((g=>g?u.localDocuments.getDocuments(m,g):D.resolve(null)))))})(s.localStore,e);i!==null?(t==="pending"?await ks(s.remoteStore):t==="acknowledged"||t==="rejected"?(pu(s,e,r||null),mu(s,e),(function(c,l){X(X(c).mutationQueue).On(l)})(s.localStore,e)):Z(),await sr(s,i)):B("SyncEngine","Cannot apply mutation batch with id: "+e)}async function ix(n,e){const t=X(n);if(La(t),_u(t),e===!0&&t.Qa!==!0){const r=t.sharedClientState.getAllActiveQueryTargets(),s=await Ef(t,r.toArray());t.Qa=!0,await ul(t.remoteStore,!0);for(const i of s)Ma(t.remoteStore,i)}else if(e===!1&&t.Qa!==!1){const r=[];let s=Promise.resolve();t.Ma.forEach(((i,o)=>{t.sharedClientState.isLocalQueryTarget(o)?r.push(o):s=s.then((()=>(Ts(t,o),ws(t.localStore,o,!0)))),Is(t.remoteStore,o)})),await s,await Ef(t,r),(function(o){const c=X(o);c.Na.forEach(((l,u)=>{Is(c.remoteStore,u)})),c.La.pr(),c.Na=new Map,c.Oa=new Pe(Q.comparator)})(t),t.Qa=!1,await ul(t.remoteStore,!1)}}async function Ef(n,e,t){const r=X(n),s=[],i=[];for(const o of e){let c;const l=r.Ma.get(o);if(l&&l.length!==0){c=await ua(r.localStore,Ft(l[0]));for(const u of l){const d=r.Fa.get(u),m=await nx(r,d);m.snapshot&&i.push(m.snapshot)}}else{const u=await Dg(r.localStore,o);c=await ua(r.localStore,u),await fu(r,Jg(u),o,!1,c.resumeToken)}s.push(c)}return r.Ca.d_(i),s}function Jg(n){return Fp(n.path,n.collectionGroup,n.orderBy,n.filters,n.limit,"F",n.startAt,n.endAt)}function ox(n){return(function(t){return X(X(t).persistence).Qi()})(X(n).localStore)}async function ax(n,e,t,r){const s=X(n);if(s.Qa)return void B("SyncEngine","Ignoring unexpected query state notification.");const i=s.Ma.get(e);if(i&&i.length>0)switch(t){case"current":case"not-current":{const o=await Vg(s.localStore,qp(i[0])),c=Wi.createSynthesizedRemoteEventForCurrentChange(e,t==="current",Je.EMPTY_BYTE_STRING);await sr(s,o,c);break}case"rejected":await ws(s.localStore,e,!0),Ts(s,e,r);break;default:Z()}}async function cx(n,e,t){const r=La(n);if(r.Qa){for(const s of e){if(r.Ma.has(s)&&r.sharedClientState.isActiveQueryTarget(s)){B("SyncEngine","Adding an already active target "+s);continue}const i=await Dg(r.localStore,s),o=await ua(r.localStore,i);await fu(r,Jg(i),o.targetId,!1,o.resumeToken),Ma(r.remoteStore,o)}for(const s of t)r.Ma.has(s)&&await ws(r.localStore,s,!1).then((()=>{Is(r.remoteStore,s),Ts(r,s)})).catch(tr)}}function La(n){const e=X(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Hg.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=tx.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=J0.bind(null,e),e.Ca.d_=F0.bind(null,e.eventManager),e.Ca.$a=U0.bind(null,e.eventManager),e}function _u(n){const e=X(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=Y0.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=X0.bind(null,e),e}class Oi{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Va(e.databaseInfo.databaseId),this.sharedClientState=this.Wa(e),this.persistence=this.Ga(e),await this.persistence.start(),this.localStore=this.za(e),this.gcScheduler=this.ja(e,this.localStore),this.indexBackfillerScheduler=this.Ha(e,this.localStore)}ja(e,t){return null}Ha(e,t){return null}za(e){return Cg(this.persistence,new Pg,e.initialUser,this.serializer)}Ga(e){return new Sg(Da.Zr,this.serializer)}Wa(e){return new Mg}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Oi.provider={build:()=>new Oi};class Yg extends Oi{constructor(e,t,r){super(),this.Ja=e,this.cacheSizeBytes=t,this.forceOwnership=r,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Ja.initialize(this,e),await _u(this.Ja.syncEngine),await ks(this.Ja.remoteStore),await this.persistence.yi((()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve())))}za(e){return Cg(this.persistence,new Pg,e.initialUser,this.serializer)}ja(e,t){const r=this.persistence.referenceDelegate.garbageCollector;return new Jb(r,e.asyncQueue,t)}Ha(e,t){const r=new ST(t,this.persistence);return new AT(e.asyncQueue,r)}Ga(e){const t=Rg(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),r=this.cacheSizeBytes!==void 0?Rt.withCacheSize(this.cacheSizeBytes):Rt.DEFAULT;return new tu(this.synchronizeTabs,t,e.clientId,r,e.asyncQueue,Lg(),Bo(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Wa(e){return new Mg}}class lx extends Yg{constructor(e,t){super(e,t,!1),this.Ja=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);const t=this.Ja.syncEngine;this.sharedClientState instanceof yc&&(this.sharedClientState.syncEngine={no:sx.bind(null,t),ro:ax.bind(null,t),io:cx.bind(null,t),Qi:ox.bind(null,t),eo:rx.bind(null,t)},await this.sharedClientState.start()),await this.persistence.yi((async r=>{await ix(this.Ja.syncEngine,r),this.gcScheduler&&(r&&!this.gcScheduler.started?this.gcScheduler.start():r||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(r&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():r||this.indexBackfillerScheduler.stop())}))}Wa(e){const t=Lg();if(!yc.D(t))throw new G(j.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");const r=Rg(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new yc(t,e.asyncQueue,r,e.clientId,e.initialUser)}}class Mi{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>If(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=ex.bind(null,this.syncEngine),await ul(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new j0})()}createDatastore(e){const t=Va(e.databaseInfo.databaseId),r=(function(i){return new I0(i)})(e.databaseInfo);return(function(i,o,c,l){return new b0(i,o,c,l)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,s,i,o,c){return new A0(r,s,i,o,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>If(this.syncEngine,t,0)),(function(){return gf.D()?new gf:new y0})())}createSyncEngine(e,t){return(function(s,i,o,c,l,u,d){const m=new z0(s,i,o,c,l,u);return d&&(m.Qa=!0),m})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(s){const i=X(s);B("RemoteStore","RemoteStore shutting down."),i.L_.add(5),await Qi(i),i.k_.shutdown(),i.q_.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}Mi.provider={build:()=>new Mi};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class yu{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ya(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ya(this.observer.error,e):We("Uncaught Error in snapshot listener:",e.toString()))}Za(){this.muted=!0}Ya(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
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
 */class ux{constructor(e,t,r,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=s,this.user=_t.UNAUTHENTICATED,this.clientId=pp.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,(async o=>{B("FirestoreClient","Received user=",o.uid),await this.authCredentialListener(o),this.user=o})),this.appCheckCredentials.start(r,(o=>(B("FirestoreClient","Received new app check token=",o),this.appCheckCredentialListener(o,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Gt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const r=cu(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}}async function wc(n,e){n.asyncQueue.verifyOperationInProgress(),B("FirestoreClient","Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async s=>{r.isEqual(s)||(await Ng(e.localStore,s),r=s)})),e.persistence.setDatabaseDeletedListener((()=>n.terminate())),n._offlineComponents=e}async function Tf(n,e){n.asyncQueue.verifyOperationInProgress();const t=await hx(n);B("FirestoreClient","Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>_f(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,s)=>_f(e.remoteStore,s))),n._onlineComponents=e}async function hx(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){B("FirestoreClient","Using user provided OfflineComponentProvider");try{await wc(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===j.FAILED_PRECONDITION||s.code===j.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;Ai("Error using user provided cache. Falling back to memory cache: "+t),await wc(n,new Oi)}}else B("FirestoreClient","Using default OfflineComponentProvider"),await wc(n,new Oi);return n._offlineComponents}async function vu(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(B("FirestoreClient","Using user provided OnlineComponentProvider"),await Tf(n,n._uninitializedComponentsProvider._online)):(B("FirestoreClient","Using default OnlineComponentProvider"),await Tf(n,new Mi))),n._onlineComponents}function dx(n){return vu(n).then((e=>e.syncEngine))}function fx(n){return vu(n).then((e=>e.datastore))}async function ma(n){const e=await vu(n),t=e.eventManager;return t.onListen=G0.bind(null,e.syncEngine),t.onUnlisten=W0.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=K0.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=H0.bind(null,e.syncEngine),t}function mx(n,e,t={}){const r=new Gt;return n.asyncQueue.enqueueAndForget((async()=>(function(i,o,c,l,u){const d=new yu({next:g=>{d.Za(),o.enqueueAndForget((()=>uu(i,m)));const _=g.docs.has(c);!_&&g.fromCache?u.reject(new G(j.UNAVAILABLE,"Failed to get document because the client is offline.")):_&&g.fromCache&&l&&l.source==="server"?u.reject(new G(j.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):u.resolve(g)},error:g=>u.reject(g)}),m=new du(zi(c.path),d,{includeMetadataChanges:!0,_a:!0});return lu(i,m)})(await ma(n),n.asyncQueue,e,t,r))),r.promise}function px(n,e,t={}){const r=new Gt;return n.asyncQueue.enqueueAndForget((async()=>(function(i,o,c,l,u){const d=new yu({next:g=>{d.Za(),o.enqueueAndForget((()=>uu(i,m))),g.fromCache&&l.source==="server"?u.reject(new G(j.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):u.resolve(g)},error:g=>u.reject(g)}),m=new du(c,d,{includeMetadataChanges:!0,_a:!0});return lu(i,m)})(await ma(n),n.asyncQueue,e,t,r))),r.promise}function gx(n,e,t){const r=new Gt;return n.asyncQueue.enqueueAndForget((async()=>{try{const s=await fx(n);r.resolve((async function(o,c,l){var u;const d=X(o),{request:m,ut:g,parent:_}=kb(d.serializer,ob(c),l);d.connection.Fo||delete m.parent;const v=(await d.Lo("RunAggregationQuery",d.serializer.databaseId,_,m,1)).filter((T=>!!T.result));te(v.length===1);const x=(u=v[0].result)===null||u===void 0?void 0:u.aggregateFields;return Object.keys(x).reduce(((T,N)=>(T[g[N]]=x[N],T)),{})})(s,e,t))}catch(s){r.reject(s)}})),r.promise}/**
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
 */function Xg(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function Zg(n,e,t){if(!t)throw new G(j.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function _x(n,e,t,r){if(e===!0&&r===!0)throw new G(j.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function xf(n){if(!Q.isDocumentKey(n))throw new G(j.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Af(n){if(Q.isDocumentKey(n))throw new G(j.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function ja(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":Z()}function At(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new G(j.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=ja(n);throw new G(j.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function yx(n,e){if(e<=0)throw new G(j.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sf{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new G(j.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(t=e.ssl)===null||t===void 0||t;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new G(j.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}_x("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Xg((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new G(j.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new G(j.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new G(j.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,s){return r.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class wu{constructor(e,t,r,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Sf({}),this._settingsFrozen=!1,this._terminateTask="notTerminated"}get app(){if(!this._app)throw new G(j.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new G(j.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Sf(e),e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new gT;switch(r.type){case"firstParty":return new vT(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new G(j.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const r=bf.get(t);r&&(B("ComponentProvider","Removing Datastore"),bf.delete(t),r.terminate())})(this),Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bn{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new bn(this.firestore,e,this._query)}}class vt{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Hn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new vt(this.firestore,e,this._key)}}class Hn extends bn{constructor(e,t,r){super(e,t,zi(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new vt(this.firestore,null,new Q(e))}withConverter(e){return new Hn(this.firestore,e,this._path)}}function Ie(n,e,...t){if(n=Se(n),Zg("collection","path",e),n instanceof wu){const r=Ee.fromString(e,...t);return Af(r),new Hn(n,null,r)}{if(!(n instanceof vt||n instanceof Hn))throw new G(j.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(Ee.fromString(e,...t));return Af(r),new Hn(n.firestore,null,r)}}function J(n,e,...t){if(n=Se(n),arguments.length===1&&(e=pp.newId()),Zg("doc","path",e),n instanceof wu){const r=Ee.fromString(e,...t);return xf(r),new vt(n,null,new Q(r))}{if(!(n instanceof vt||n instanceof Hn))throw new G(j.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(Ee.fromString(e,...t));return xf(r),new vt(n.firestore,n instanceof Hn?n.converter:null,new Q(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rf{constructor(e=Promise.resolve()){this.Pu=[],this.Iu=!1,this.Tu=[],this.Eu=null,this.du=!1,this.Au=!1,this.Ru=[],this.t_=new jg(this,"async_queue_retry"),this.Vu=()=>{const r=Bo();r&&B("AsyncQueue","Visibility state changed to "+r.visibilityState),this.t_.jo()},this.mu=e;const t=Bo();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.Vu)}get isShuttingDown(){return this.Iu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.fu(),this.gu(e)}enterRestrictedMode(e){if(!this.Iu){this.Iu=!0,this.Au=e||!1;const t=Bo();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.Vu)}}enqueue(e){if(this.fu(),this.Iu)return new Promise((()=>{}));const t=new Gt;return this.gu((()=>this.Iu&&this.Au?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Pu.push(e),this.pu())))}async pu(){if(this.Pu.length!==0){try{await this.Pu[0](),this.Pu.shift(),this.t_.reset()}catch(e){if(!nr(e))throw e;B("AsyncQueue","Operation failed with retryable error: "+e)}this.Pu.length>0&&this.t_.Go((()=>this.pu()))}}gu(e){const t=this.mu.then((()=>(this.du=!0,e().catch((r=>{this.Eu=r,this.du=!1;const s=(function(o){let c=o.message||"";return o.stack&&(c=o.stack.includes(o.message)?o.stack:o.message+`
`+o.stack),c})(r);throw We("INTERNAL UNHANDLED ERROR: ",s),r})).then((r=>(this.du=!1,r))))));return this.mu=t,t}enqueueAfterDelay(e,t,r){this.fu(),this.Ru.indexOf(e)>-1&&(t=0);const s=au.createAndSchedule(this,e,t,r,(i=>this.yu(i)));return this.Tu.push(s),s}fu(){this.Eu&&Z()}verifyOperationInProgress(){}async wu(){let e;do e=this.mu,await e;while(e!==this.mu)}Su(e){for(const t of this.Tu)if(t.timerId===e)return!0;return!1}bu(e){return this.wu().then((()=>{this.Tu.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(const t of this.Tu)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.wu()}))}Du(e){this.Ru.push(e)}yu(e){const t=this.Tu.indexOf(e);this.Tu.splice(t,1)}}function Pf(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;const s=t;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1})(n,["next","error","complete"])}class Qt extends wu{constructor(e,t,r,s){super(e,t,r,s),this.type="firestore",this._queue=new Rf,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new Rf(e),this._firestoreClient=void 0,await e}}}function vx(n,e,t){t||(t="(default)");const r=Ia(n,"firestore");if(r.isInitialized(t)){const s=r.getImmediate({identifier:t}),i=r.getOptions(t);if(Ii(i,e))return s;throw new G(j.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new G(j.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new G(j.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return r.initialize({options:e,instanceIdentifier:t})}function Vs(n){if(n._terminated)throw new G(j.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||wx(n),n._firestoreClient}function wx(n){var e,t,r;const s=n._freezeSettings(),i=(function(c,l,u,d){return new QT(c,l,u,d.host,d.ssl,d.experimentalForceLongPolling,d.experimentalAutoDetectLongPolling,Xg(d.experimentalLongPollingOptions),d.useFetchStreams)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,s);n._componentsProvider||!((t=s.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=s.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:s.localCache._offlineComponentProvider,_online:s.localCache._onlineComponentProvider}),n._firestoreClient=new ux(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&(function(c){const l=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(l),_online:l}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class Ix{constructor(e="count",t){this._internalFieldPath=t,this.type="AggregateField",this.aggregateType=e}}class Ex{constructor(e,t,r){this._userDataWriter=t,this._data=r,this.type="AggregateQuerySnapshot",this.query=e}data(){return this._userDataWriter.convertObjectMap(this._data)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bs{constructor(e){this._byteString=e}static fromBase64String(e){try{return new bs(Je.fromBase64String(e))}catch(t){throw new G(j.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new bs(Je.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Os{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new G(j.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Le(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}function Tx(){return new Os("__name__")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ji{constructor(e){this._methodName=e}}/**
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
 */class Iu{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new G(j.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new G(j.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return ue(this._lat,e._lat)||ue(this._long,e._long)}}/**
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
 */class Eu{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0})(this._values,e._values)}}/**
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
 */const bx=/^__.*__$/;class xx{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new Tn(e,this.data,this.fieldMask,t,this.fieldTransforms):new Ns(e,this.data,t,this.fieldTransforms)}}class e_{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new Tn(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function t_(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Z()}}class Tu{constructor(e,t,r,s,i,o){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.vu(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Cu(){return this.settings.Cu}Fu(e){return new Tu(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Mu(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Fu({path:r,xu:!1});return s.Ou(e),s}Nu(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Fu({path:r,xu:!1});return s.vu(),s}Lu(e){return this.Fu({path:void 0,xu:!0})}Bu(e){return pa(e,this.settings.methodName,this.settings.ku||!1,this.path,this.settings.qu)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}vu(){if(this.path)for(let e=0;e<this.path.length;e++)this.Ou(this.path.get(e))}Ou(e){if(e.length===0)throw this.Bu("Document fields must not be empty");if(t_(this.Cu)&&bx.test(e))throw this.Bu('Document fields cannot begin and end with "__"')}}class Ax{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Va(e)}Qu(e,t,r,s=!1){return new Tu({Cu:e,methodName:t,qu:r,path:Le.emptyPath(),xu:!1,ku:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Yi(n){const e=n._freezeSettings(),t=Va(n._databaseId);return new Ax(n._databaseId,!!e.ignoreUndefinedProperties,t)}function bu(n,e,t,r,s,i={}){const o=n.Qu(i.merge||i.mergeFields?2:0,e,t,s);Su("Data must be an object, but it was:",o,r);const c=s_(r,o);let l,u;if(i.merge)l=new Ct(o.fieldMask),u=o.fieldTransforms;else if(i.mergeFields){const d=[];for(const m of i.mergeFields){const g=fl(e,m,t);if(!o.contains(g))throw new G(j.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);o_(d,g)||d.push(g)}l=new Ct(d),u=o.fieldTransforms.filter((m=>l.covers(m.field)))}else l=null,u=o.fieldTransforms;return new xx(new yt(c),l,u)}class Fa extends Ji{_toFieldTransform(e){if(e.Cu!==2)throw e.Cu===1?e.Bu(`${this._methodName}() can only appear at the top level of your update data`):e.Bu(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Fa}}class xu extends Ji{_toFieldTransform(e){return new Gl(e.path,new ps)}isEqual(e){return e instanceof xu}}class Au extends Ji{constructor(e,t){super(e),this.$u=t}_toFieldTransform(e){const t=new ys(e.serializer,Qp(e.serializer,this.$u));return new Gl(e.path,t)}isEqual(e){return e instanceof Au&&this.$u===e.$u}}function n_(n,e,t,r){const s=n.Qu(1,e,t);Su("Data must be an object, but it was:",s,r);const i=[],o=yt.empty();$r(r,((l,u)=>{const d=Ru(e,l,t);u=Se(u);const m=s.Nu(d);if(u instanceof Fa)i.push(d);else{const g=Xi(u,m);g!=null&&(i.push(d),o.set(d,g))}}));const c=new Ct(i);return new e_(o,c,s.fieldTransforms)}function r_(n,e,t,r,s,i){const o=n.Qu(1,e,t),c=[fl(e,r,t)],l=[s];if(i.length%2!=0)throw new G(j.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<i.length;g+=2)c.push(fl(e,i[g])),l.push(i[g+1]);const u=[],d=yt.empty();for(let g=c.length-1;g>=0;--g)if(!o_(u,c[g])){const _=c[g];let v=l[g];v=Se(v);const x=o.Nu(_);if(v instanceof Fa)u.push(_);else{const T=Xi(v,x);T!=null&&(u.push(_),d.set(_,T))}}const m=new Ct(u);return new e_(d,m,o.fieldTransforms)}function Sx(n,e,t,r=!1){return Xi(t,n.Qu(r?4:3,e))}function Xi(n,e){if(i_(n=Se(n)))return Su("Unsupported field value:",e,n),s_(n,e);if(n instanceof Ji)return(function(r,s){if(!t_(s.Cu))throw s.Bu(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Bu(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.xu&&e.Cu!==4)throw e.Bu("Nested arrays are not supported");return(function(r,s){const i=[];let o=0;for(const c of r){let l=Xi(c,s.Lu(o));l==null&&(l={nullValue:"NULL_VALUE"}),i.push(l),o++}return{arrayValue:{values:i}}})(n,e)}return(function(r,s){if((r=Se(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return Qp(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=Oe.fromDate(r);return{timestampValue:vs(s.serializer,i)}}if(r instanceof Oe){const i=new Oe(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:vs(s.serializer,i)}}if(r instanceof Iu)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof bs)return{bytesValue:og(s.serializer,r._byteString)};if(r instanceof vt){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Bu(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:Jl(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof Eu)return(function(o,c){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:o.toArray().map((l=>{if(typeof l!="number")throw c.Bu("VectorValues must only contain numeric values.");return zl(c.serializer,l)}))}}}}}})(r,s);throw s.Bu(`Unsupported field value: ${ja(r)}`)})(n,e)}function s_(n,e){const t={};return Sp(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):$r(n,((r,s)=>{const i=Xi(s,e.Mu(r));i!=null&&(t[r]=i)})),{mapValue:{fields:t}}}function i_(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Oe||n instanceof Iu||n instanceof bs||n instanceof vt||n instanceof Ji||n instanceof Eu)}function Su(n,e,t){if(!i_(t)||!(function(s){return typeof s=="object"&&s!==null&&(Object.getPrototypeOf(s)===Object.prototype||Object.getPrototypeOf(s)===null)})(t)){const r=ja(t);throw r==="an object"?e.Bu(n+" a custom object"):e.Bu(n+" "+r)}}function fl(n,e,t){if((e=Se(e))instanceof Os)return e._internalPath;if(typeof e=="string")return Ru(n,e);throw pa("Field path arguments must be of type string or ",n,!1,void 0,t)}const Rx=new RegExp("[~\\*/\\[\\]]");function Ru(n,e,t){if(e.search(Rx)>=0)throw pa(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Os(...e.split("."))._internalPath}catch{throw pa(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function pa(n,e,t,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(i||o)&&(l+=" (found",i&&(l+=` in field ${r}`),o&&(l+=` in document ${s}`),l+=")"),new G(j.INVALID_ARGUMENT,c+n+l)}function o_(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class a_{constructor(e,t,r,s,i){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new vt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new Px(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Ua("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class Px extends a_{data(){return super.data()}}function Ua(n,e){return typeof e=="string"?Ru(n,e):e instanceof Os?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function c_(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new G(j.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class Pu{}class Cu extends Pu{}function at(n,e,...t){let r=[];e instanceof Pu&&r.push(e),r=r.concat(t),(function(i){const o=i.filter((l=>l instanceof Nu)).length,c=i.filter((l=>l instanceof Ba)).length;if(o>1||o>0&&c>0)throw new G(j.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(const s of r)n=s._apply(n);return n}class Ba extends Cu{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new Ba(e,t,r)}_apply(e){const t=this._parse(e);return l_(e._query,t),new bn(e.firestore,e.converter,el(e._query,t))}_parse(e){const t=Yi(e.firestore);return(function(i,o,c,l,u,d,m){let g;if(u.isKeyField()){if(d==="array-contains"||d==="array-contains-any")throw new G(j.INVALID_ARGUMENT,`Invalid Query. You can't perform '${d}' queries on documentId().`);if(d==="in"||d==="not-in"){Nf(m,d);const _=[];for(const v of m)_.push(Cf(l,i,v));g={arrayValue:{values:_}}}else g=Cf(l,i,m)}else d!=="in"&&d!=="not-in"&&d!=="array-contains-any"||Nf(m,d),g=Sx(c,o,m,d==="in"||d==="not-in");return ge.create(u,d,g)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function Nt(n,e,t){const r=e,s=Ua("where",n);return Ba._create(s,r,t)}class Nu extends Pu{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new Nu(e,t)}_parse(e){const t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:Te.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let o=s;const c=i.getFlattenedFilters();for(const l of c)l_(o,l),o=el(o,l)})(e._query,t),new bn(e.firestore,e.converter,el(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class ku extends Cu{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new ku(e,t)}_apply(e){const t=(function(s,i,o){if(s.startAt!==null)throw new G(j.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(s.endAt!==null)throw new G(j.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Vi(i,o)})(e._query,this._field,this._direction);return new bn(e.firestore,e.converter,(function(s,i){const o=s.explicitOrderBy.concat([i]);return new Cs(s.path,s.collectionGroup,o,s.filters.slice(),s.limit,s.limitType,s.startAt,s.endAt)})(e._query,t))}}function Zi(n,e="asc"){const t=e,r=Ua("orderBy",n);return ku._create(r,t)}class Du extends Cu{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new Du(e,t,r)}_apply(e){return new bn(e.firestore,e.converter,sa(e._query,this._limit,this._limitType))}}function ga(n){return yx("limit",n),Du._create("limit",n,"F")}function Cf(n,e,t){if(typeof(t=Se(t))=="string"){if(t==="")throw new G(j.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Up(e)&&t.indexOf("/")!==-1)throw new G(j.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const r=e.path.child(Ee.fromString(t));if(!Q.isDocumentKey(r))throw new G(j.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return ki(n,new Q(r))}if(t instanceof vt)return ki(n,t._key);throw new G(j.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${ja(t)}.`)}function Nf(n,e){if(!Array.isArray(n)||n.length===0)throw new G(j.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function l_(n,e){const t=(function(s,i){for(const o of s)for(const c of o.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new G(j.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new G(j.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class Cx{convertValue(e,t="none"){switch(Vr(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ve(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Jn(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw Z()}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return $r(e,((s,i)=>{r[s]=this.convertValue(i,t)})),r}convertVectorValue(e){var t,r,s;const i=(s=(r=(t=e.fields)===null||t===void 0?void 0:t.value.arrayValue)===null||r===void 0?void 0:r.values)===null||s===void 0?void 0:s.map((o=>Ve(o.doubleValue)));return new Eu(i)}convertGeoPoint(e){return new Iu(Ve(e.latitude),Ve(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const r=Bl(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Ci(e));default:return null}}convertTimestamp(e){const t=wn(e);return new Oe(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=Ee.fromString(e);te(pg(r));const s=new Dr(r.get(1),r.get(3)),i=new Q(r.popFirst(5));return s.isEqual(t)||We(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vu(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}function Nx(){return new Ix("count")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ui{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class u_ extends a_{constructor(e,t,r,s,i,o){super(e,t,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new $o(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const r=this._document.data.field(Ua("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}}class $o extends u_{data(e={}){return super.data(e)}}class h_{constructor(e,t,r,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new ui(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new $o(this._firestore,this._userDataWriter,r.key,r,new ui(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new G(j.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map((c=>{const l=new $o(s._firestore,s._userDataWriter,c.doc.key,c.doc,new ui(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:o++}}))}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter((c=>i||c.type!==3)).map((c=>{const l=new $o(s._firestore,s._userDataWriter,c.doc.key,c.doc,new ui(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);let u=-1,d=-1;return c.type!==0&&(u=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),d=o.indexOf(c.doc.key)),{type:kx(c.type),doc:l,oldIndex:u,newIndex:d}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}}function kx(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Z()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xe(n){n=At(n,vt);const e=At(n.firestore,Qt);return mx(Vs(e),n._key).then((t=>d_(e,n,t)))}class $a extends Cx{constructor(e){super(),this.firestore=e}convertBytes(e){return new bs(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new vt(this.firestore,null,t)}}function Ut(n){n=At(n,bn);const e=At(n.firestore,Qt),t=Vs(e),r=new $a(e);return c_(n._query),px(t,n._query).then((s=>new h_(e,r,n,s)))}function He(n,e,t){n=At(n,vt);const r=At(n.firestore,Qt),s=Vu(n.converter,e,t);return eo(r,[bu(Yi(r),"setDoc",n._key,s,n.converter!==null,t).toMutation(n._key,nt.none())])}function Kt(n,e,t,...r){n=At(n,vt);const s=At(n.firestore,Qt),i=Yi(s);let o;return o=typeof(e=Se(e))=="string"||e instanceof Os?r_(i,"updateDoc",n._key,e,t,r):n_(i,"updateDoc",n._key,e),eo(s,[o.toMutation(n._key,nt.exists(!0))])}function Ou(n){return eo(At(n.firestore,Qt),[new Ki(n._key,nt.none())])}function qa(n,e){const t=At(n.firestore,Qt),r=J(n),s=Vu(n.converter,e);return eo(t,[bu(Yi(n.firestore),"addDoc",r._key,s,n.converter!==null,{}).toMutation(r._key,nt.exists(!1))]).then((()=>r))}function Lt(n,...e){var t,r,s;n=Se(n);let i={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||Pf(e[o])||(i=e[o],o++);const c={includeMetadataChanges:i.includeMetadataChanges,source:i.source};if(Pf(e[o])){const m=e[o];e[o]=(t=m.next)===null||t===void 0?void 0:t.bind(m),e[o+1]=(r=m.error)===null||r===void 0?void 0:r.bind(m),e[o+2]=(s=m.complete)===null||s===void 0?void 0:s.bind(m)}let l,u,d;if(n instanceof vt)u=At(n.firestore,Qt),d=zi(n._key.path),l={next:m=>{e[o]&&e[o](d_(u,n,m))},error:e[o+1],complete:e[o+2]};else{const m=At(n,bn);u=At(m.firestore,Qt),d=m._query;const g=new $a(u);l={next:_=>{e[o]&&e[o](new h_(u,g,m,_))},error:e[o+1],complete:e[o+2]},c_(n._query)}return(function(g,_,v,x){const T=new yu(x),N=new du(_,T,v);return g.asyncQueue.enqueueAndForget((async()=>lu(await ma(g),N))),()=>{T.Za(),g.asyncQueue.enqueueAndForget((async()=>uu(await ma(g),N)))}})(Vs(u),d,c,l)}function eo(n,e){return(function(r,s){const i=new Gt;return r.asyncQueue.enqueueAndForget((async()=>Q0(await dx(r),s,i))),i.promise})(Vs(n),e)}function d_(n,e,t){const r=t.docs.get(e._key),s=new $a(n);return new u_(n,s,e._key,r,new ui(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */function TR(n){return Dx(n,{count:Nx()})}function Dx(n,e){const t=At(n.firestore,Qt),r=Vs(t),s=WT(e,((i,o)=>new yb(o,i.aggregateType,i._internalFieldPath)));return gx(r,n._query,s).then((i=>(function(c,l,u){const d=new $a(c);return new Ex(l,d,u)})(t,n,i)))}class Vx{constructor(e){let t;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=jx(),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}}function Ox(n){return new Vx(n)}class Mx{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Mi.provider,this._offlineComponentProvider={build:t=>new Yg(t,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}}class Lx{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Mi.provider,this._offlineComponentProvider={build:t=>new lx(t,e==null?void 0:e.cacheSizeBytes)}}}function jx(n){return new Mx(void 0)}function Fx(){return new Lx}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ux{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Yi(e)}set(e,t,r){this._verifyNotCommitted();const s=Ic(e,this._firestore),i=Vu(s.converter,t,r),o=bu(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(o.toMutation(s._key,nt.none())),this}update(e,t,r,...s){this._verifyNotCommitted();const i=Ic(e,this._firestore);let o;return o=typeof(t=Se(t))=="string"||t instanceof Os?r_(this._dataReader,"WriteBatch.update",i._key,t,r,s):n_(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(o.toMutation(i._key,nt.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=Ic(e,this._firestore);return this._mutations=this._mutations.concat(new Ki(t._key,nt.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new G(j.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Ic(n,e){if((n=Se(n)).firestore!==e)throw new G(j.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}function ht(){return new xu("serverTimestamp")}function Ar(n){return new Au("increment",n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zr(n){return Vs(n=At(n,Qt)),new Ux(n,(e=>eo(n,e)))}(function(e,t=!0){(function(s){Ps=s})(Ur),Pr(new Qn("firestore",((r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),c=new Qt(new _T(r.getProvider("auth-internal")),new IT(r.getProvider("app-check-internal")),(function(u,d){if(!Object.prototype.hasOwnProperty.apply(u.options,["projectId"]))throw new G(j.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Dr(u.options.projectId,d)})(o,s),o);return i=Object.assign({useFetchStreams:t},i),c._setSettings(i),c}),"PUBLIC").setMultipleInstances(!0)),tn(Ed,"4.7.3",e),tn(Ed,"4.7.3","esm2017")})();var Bx="firebase",$x="10.14.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */tn(Bx,$x,"app");/**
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
 */const f_="firebasestorage.googleapis.com",m_="storageBucket",qx=120*1e3,zx=600*1e3;/**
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
 */class qe extends on{constructor(e,t,r=0){super(Ec(e),`Firebase Storage: ${t} (${Ec(e)})`),this.status_=r,this.customData={serverResponse:null},this._baseMessage=this.message,Object.setPrototypeOf(this,qe.prototype)}get status(){return this.status_}set status(e){this.status_=e}_codeEquals(e){return Ec(e)===this.code}get serverResponse(){return this.customData.serverResponse}set serverResponse(e){this.customData.serverResponse=e,this.customData.serverResponse?this.message=`${this._baseMessage}
${this.customData.serverResponse}`:this.message=this._baseMessage}}var $e;(function(n){n.UNKNOWN="unknown",n.OBJECT_NOT_FOUND="object-not-found",n.BUCKET_NOT_FOUND="bucket-not-found",n.PROJECT_NOT_FOUND="project-not-found",n.QUOTA_EXCEEDED="quota-exceeded",n.UNAUTHENTICATED="unauthenticated",n.UNAUTHORIZED="unauthorized",n.UNAUTHORIZED_APP="unauthorized-app",n.RETRY_LIMIT_EXCEEDED="retry-limit-exceeded",n.INVALID_CHECKSUM="invalid-checksum",n.CANCELED="canceled",n.INVALID_EVENT_NAME="invalid-event-name",n.INVALID_URL="invalid-url",n.INVALID_DEFAULT_BUCKET="invalid-default-bucket",n.NO_DEFAULT_BUCKET="no-default-bucket",n.CANNOT_SLICE_BLOB="cannot-slice-blob",n.SERVER_FILE_WRONG_SIZE="server-file-wrong-size",n.NO_DOWNLOAD_URL="no-download-url",n.INVALID_ARGUMENT="invalid-argument",n.INVALID_ARGUMENT_COUNT="invalid-argument-count",n.APP_DELETED="app-deleted",n.INVALID_ROOT_OPERATION="invalid-root-operation",n.INVALID_FORMAT="invalid-format",n.INTERNAL_ERROR="internal-error",n.UNSUPPORTED_ENVIRONMENT="unsupported-environment"})($e||($e={}));function Ec(n){return"storage/"+n}function Mu(){const n="An unknown error occurred, please check the error payload for server response.";return new qe($e.UNKNOWN,n)}function Gx(n){return new qe($e.OBJECT_NOT_FOUND,"Object '"+n+"' does not exist.")}function Kx(n){return new qe($e.QUOTA_EXCEEDED,"Quota for bucket '"+n+"' exceeded, please view quota on https://firebase.google.com/pricing/.")}function Wx(){const n="User is not authenticated, please authenticate using Firebase Authentication and try again.";return new qe($e.UNAUTHENTICATED,n)}function Hx(){return new qe($e.UNAUTHORIZED_APP,"This app does not have permission to access Firebase Storage on this project.")}function Qx(n){return new qe($e.UNAUTHORIZED,"User does not have permission to access '"+n+"'.")}function Jx(){return new qe($e.RETRY_LIMIT_EXCEEDED,"Max retry time for operation exceeded, please try again.")}function Yx(){return new qe($e.CANCELED,"User canceled the upload/download.")}function Xx(n){return new qe($e.INVALID_URL,"Invalid URL '"+n+"'.")}function Zx(n){return new qe($e.INVALID_DEFAULT_BUCKET,"Invalid default bucket '"+n+"'.")}function eA(){return new qe($e.NO_DEFAULT_BUCKET,"No default bucket found. Did you set the '"+m_+"' property when initializing the app?")}function tA(){return new qe($e.CANNOT_SLICE_BLOB,"Cannot slice blob for upload. Please retry the upload.")}function nA(){return new qe($e.NO_DOWNLOAD_URL,"The given file does not have any download URLs.")}function rA(n){return new qe($e.UNSUPPORTED_ENVIRONMENT,`${n} is missing. Make sure to install the required polyfills. See https://firebase.google.com/docs/web/environments-js-sdk#polyfills for more information.`)}function ml(n){return new qe($e.INVALID_ARGUMENT,n)}function p_(){return new qe($e.APP_DELETED,"The Firebase app was deleted.")}function sA(n){return new qe($e.INVALID_ROOT_OPERATION,"The operation '"+n+"' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').")}function yi(n,e){return new qe($e.INVALID_FORMAT,"String does not match format '"+n+"': "+e)}function ti(n){throw new qe($e.INTERNAL_ERROR,"Internal error: "+n)}/**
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
 */class Tt{constructor(e,t){this.bucket=e,this.path_=t}get path(){return this.path_}get isRoot(){return this.path.length===0}fullServerUrl(){const e=encodeURIComponent;return"/b/"+e(this.bucket)+"/o/"+e(this.path)}bucketOnlyServerUrl(){return"/b/"+encodeURIComponent(this.bucket)+"/o"}static makeFromBucketSpec(e,t){let r;try{r=Tt.makeFromUrl(e,t)}catch{return new Tt(e,"")}if(r.path==="")return r;throw Zx(e)}static makeFromUrl(e,t){let r=null;const s="([A-Za-z0-9.\\-_]+)";function i(O){O.path.charAt(O.path.length-1)==="/"&&(O.path_=O.path_.slice(0,-1))}const o="(/(.*))?$",c=new RegExp("^gs://"+s+o,"i"),l={bucket:1,path:3};function u(O){O.path_=decodeURIComponent(O.path)}const d="v[A-Za-z0-9_]+",m=t.replace(/[.]/g,"\\."),g="(/([^?#]*).*)?$",_=new RegExp(`^https?://${m}/${d}/b/${s}/o${g}`,"i"),v={bucket:1,path:3},x=t===f_?"(?:storage.googleapis.com|storage.cloud.google.com)":t,T="([^?#]*)",N=new RegExp(`^https?://${x}/${s}/${T}`,"i"),F=[{regex:c,indices:l,postModify:i},{regex:_,indices:v,postModify:u},{regex:N,indices:{bucket:1,path:2},postModify:u}];for(let O=0;O<F.length;O++){const V=F[O],K=V.regex.exec(e);if(K){const A=K[V.indices.bucket];let w=K[V.indices.path];w||(w=""),r=new Tt(A,w),V.postModify(r);break}}if(r==null)throw Xx(e);return r}}class iA{constructor(e){this.promise_=Promise.reject(e)}getPromise(){return this.promise_}cancel(e=!1){}}/**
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
 */function oA(n,e,t){let r=1,s=null,i=null,o=!1,c=0;function l(){return c===2}let u=!1;function d(...T){u||(u=!0,e.apply(null,T))}function m(T){s=setTimeout(()=>{s=null,n(_,l())},T)}function g(){i&&clearTimeout(i)}function _(T,...N){if(u){g();return}if(T){g(),d.call(null,T,...N);return}if(l()||o){g(),d.call(null,T,...N);return}r<64&&(r*=2);let F;c===1?(c=2,F=0):F=(r+Math.random())*1e3,m(F)}let v=!1;function x(T){v||(v=!0,g(),!u&&(s!==null?(T||(c=2),clearTimeout(s),m(0)):T||(c=1)))}return m(0),i=setTimeout(()=>{o=!0,x(!0)},t),x}function aA(n){n(!1)}/**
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
 */function cA(n){return n!==void 0}function lA(n){return typeof n=="object"&&!Array.isArray(n)}function Lu(n){return typeof n=="string"||n instanceof String}function kf(n){return ju()&&n instanceof Blob}function ju(){return typeof Blob<"u"}function pl(n,e,t,r){if(r<e)throw ml(`Invalid value for '${n}'. Expected ${e} or greater.`);if(r>t)throw ml(`Invalid value for '${n}'. Expected ${t} or less.`)}/**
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
 */function to(n,e,t){let r=e;return t==null&&(r=`https://${e}`),`${t}://${r}/v0${n}`}function g_(n){const e=encodeURIComponent;let t="?";for(const r in n)if(n.hasOwnProperty(r)){const s=e(r)+"="+e(n[r]);t=t+s+"&"}return t=t.slice(0,-1),t}var Sr;(function(n){n[n.NO_ERROR=0]="NO_ERROR",n[n.NETWORK_ERROR=1]="NETWORK_ERROR",n[n.ABORT=2]="ABORT"})(Sr||(Sr={}));/**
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
 */function uA(n,e){const t=n>=500&&n<600,s=[408,429].indexOf(n)!==-1,i=e.indexOf(n)!==-1;return t||s||i}/**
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
 */class hA{constructor(e,t,r,s,i,o,c,l,u,d,m,g=!0){this.url_=e,this.method_=t,this.headers_=r,this.body_=s,this.successCodes_=i,this.additionalRetryCodes_=o,this.callback_=c,this.errorCallback_=l,this.timeout_=u,this.progressCallback_=d,this.connectionFactory_=m,this.retry=g,this.pendingConnection_=null,this.backoffId_=null,this.canceled_=!1,this.appDelete_=!1,this.promise_=new Promise((_,v)=>{this.resolve_=_,this.reject_=v,this.start_()})}start_(){const e=(r,s)=>{if(s){r(!1,new Ao(!1,null,!0));return}const i=this.connectionFactory_();this.pendingConnection_=i;const o=c=>{const l=c.loaded,u=c.lengthComputable?c.total:-1;this.progressCallback_!==null&&this.progressCallback_(l,u)};this.progressCallback_!==null&&i.addUploadProgressListener(o),i.send(this.url_,this.method_,this.body_,this.headers_).then(()=>{this.progressCallback_!==null&&i.removeUploadProgressListener(o),this.pendingConnection_=null;const c=i.getErrorCode()===Sr.NO_ERROR,l=i.getStatus();if(!c||uA(l,this.additionalRetryCodes_)&&this.retry){const d=i.getErrorCode()===Sr.ABORT;r(!1,new Ao(!1,null,d));return}const u=this.successCodes_.indexOf(l)!==-1;r(!0,new Ao(u,i))})},t=(r,s)=>{const i=this.resolve_,o=this.reject_,c=s.connection;if(s.wasSuccessCode)try{const l=this.callback_(c,c.getResponse());cA(l)?i(l):i()}catch(l){o(l)}else if(c!==null){const l=Mu();l.serverResponse=c.getErrorText(),this.errorCallback_?o(this.errorCallback_(c,l)):o(l)}else if(s.canceled){const l=this.appDelete_?p_():Yx();o(l)}else{const l=Jx();o(l)}};this.canceled_?t(!1,new Ao(!1,null,!0)):this.backoffId_=oA(e,t,this.timeout_)}getPromise(){return this.promise_}cancel(e){this.canceled_=!0,this.appDelete_=e||!1,this.backoffId_!==null&&aA(this.backoffId_),this.pendingConnection_!==null&&this.pendingConnection_.abort()}}class Ao{constructor(e,t,r){this.wasSuccessCode=e,this.connection=t,this.canceled=!!r}}function dA(n,e){e!==null&&e.length>0&&(n.Authorization="Firebase "+e)}function fA(n,e){n["X-Firebase-Storage-Version"]="webjs/"+(e??"AppManager")}function mA(n,e){e&&(n["X-Firebase-GMPID"]=e)}function pA(n,e){e!==null&&(n["X-Firebase-AppCheck"]=e)}function gA(n,e,t,r,s,i,o=!0){const c=g_(n.urlParams),l=n.url+c,u=Object.assign({},n.headers);return mA(u,e),dA(u,t),fA(u,i),pA(u,r),new hA(l,n.method,u,n.body,n.successCodes,n.additionalRetryCodes,n.handler,n.errorHandler,n.timeout,n.progressCallback,s,o)}/**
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
 */function _A(){return typeof BlobBuilder<"u"?BlobBuilder:typeof WebKitBlobBuilder<"u"?WebKitBlobBuilder:void 0}function yA(...n){const e=_A();if(e!==void 0){const t=new e;for(let r=0;r<n.length;r++)t.append(n[r]);return t.getBlob()}else{if(ju())return new Blob(n);throw new qe($e.UNSUPPORTED_ENVIRONMENT,"This browser doesn't seem to support creating Blobs")}}function vA(n,e,t){return n.webkitSlice?n.webkitSlice(e,t):n.mozSlice?n.mozSlice(e,t):n.slice?n.slice(e,t):null}/**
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
 */function wA(n){if(typeof atob>"u")throw rA("base-64");return atob(n)}/**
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
 */const en={RAW:"raw",BASE64:"base64",BASE64URL:"base64url",DATA_URL:"data_url"};class Tc{constructor(e,t){this.data=e,this.contentType=t||null}}function IA(n,e){switch(n){case en.RAW:return new Tc(__(e));case en.BASE64:case en.BASE64URL:return new Tc(y_(n,e));case en.DATA_URL:return new Tc(TA(e),bA(e))}throw Mu()}function __(n){const e=[];for(let t=0;t<n.length;t++){let r=n.charCodeAt(t);if(r<=127)e.push(r);else if(r<=2047)e.push(192|r>>6,128|r&63);else if((r&64512)===55296)if(!(t<n.length-1&&(n.charCodeAt(t+1)&64512)===56320))e.push(239,191,189);else{const i=r,o=n.charCodeAt(++t);r=65536|(i&1023)<<10|o&1023,e.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63)}else(r&64512)===56320?e.push(239,191,189):e.push(224|r>>12,128|r>>6&63,128|r&63)}return new Uint8Array(e)}function EA(n){let e;try{e=decodeURIComponent(n)}catch{throw yi(en.DATA_URL,"Malformed data URL.")}return __(e)}function y_(n,e){switch(n){case en.BASE64:{const s=e.indexOf("-")!==-1,i=e.indexOf("_")!==-1;if(s||i)throw yi(n,"Invalid character '"+(s?"-":"_")+"' found: is it base64url encoded?");break}case en.BASE64URL:{const s=e.indexOf("+")!==-1,i=e.indexOf("/")!==-1;if(s||i)throw yi(n,"Invalid character '"+(s?"+":"/")+"' found: is it base64 encoded?");e=e.replace(/-/g,"+").replace(/_/g,"/");break}}let t;try{t=wA(e)}catch(s){throw s.message.includes("polyfill")?s:yi(n,"Invalid character found")}const r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r}class v_{constructor(e){this.base64=!1,this.contentType=null;const t=e.match(/^data:([^,]+)?,/);if(t===null)throw yi(en.DATA_URL,"Must be formatted 'data:[<mediatype>][;base64],<data>");const r=t[1]||null;r!=null&&(this.base64=xA(r,";base64"),this.contentType=this.base64?r.substring(0,r.length-7):r),this.rest=e.substring(e.indexOf(",")+1)}}function TA(n){const e=new v_(n);return e.base64?y_(en.BASE64,e.rest):EA(e.rest)}function bA(n){return new v_(n).contentType}function xA(n,e){return n.length>=e.length?n.substring(n.length-e.length)===e:!1}/**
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
 */class Bn{constructor(e,t){let r=0,s="";kf(e)?(this.data_=e,r=e.size,s=e.type):e instanceof ArrayBuffer?(t?this.data_=new Uint8Array(e):(this.data_=new Uint8Array(e.byteLength),this.data_.set(new Uint8Array(e))),r=this.data_.length):e instanceof Uint8Array&&(t?this.data_=e:(this.data_=new Uint8Array(e.length),this.data_.set(e)),r=e.length),this.size_=r,this.type_=s}size(){return this.size_}type(){return this.type_}slice(e,t){if(kf(this.data_)){const r=this.data_,s=vA(r,e,t);return s===null?null:new Bn(s)}else{const r=new Uint8Array(this.data_.buffer,e,t-e);return new Bn(r,!0)}}static getBlob(...e){if(ju()){const t=e.map(r=>r instanceof Bn?r.data_:r);return new Bn(yA.apply(null,t))}else{const t=e.map(o=>Lu(o)?IA(en.RAW,o).data:o.data_);let r=0;t.forEach(o=>{r+=o.byteLength});const s=new Uint8Array(r);let i=0;return t.forEach(o=>{for(let c=0;c<o.length;c++)s[i++]=o[c]}),new Bn(s,!0)}}uploadData(){return this.data_}}/**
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
 */function Fu(n){let e;try{e=JSON.parse(n)}catch{return null}return lA(e)?e:null}/**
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
 */function AA(n){if(n.length===0)return null;const e=n.lastIndexOf("/");return e===-1?"":n.slice(0,e)}function SA(n,e){const t=e.split("/").filter(r=>r.length>0).join("/");return n.length===0?t:n+"/"+t}function w_(n){const e=n.lastIndexOf("/",n.length-2);return e===-1?n:n.slice(e+1)}/**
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
 */function RA(n,e){return e}class Et{constructor(e,t,r,s){this.server=e,this.local=t||e,this.writable=!!r,this.xform=s||RA}}let So=null;function PA(n){return!Lu(n)||n.length<2?n:w_(n)}function I_(){if(So)return So;const n=[];n.push(new Et("bucket")),n.push(new Et("generation")),n.push(new Et("metageneration")),n.push(new Et("name","fullPath",!0));function e(i,o){return PA(o)}const t=new Et("name");t.xform=e,n.push(t);function r(i,o){return o!==void 0?Number(o):o}const s=new Et("size");return s.xform=r,n.push(s),n.push(new Et("timeCreated")),n.push(new Et("updated")),n.push(new Et("md5Hash",null,!0)),n.push(new Et("cacheControl",null,!0)),n.push(new Et("contentDisposition",null,!0)),n.push(new Et("contentEncoding",null,!0)),n.push(new Et("contentLanguage",null,!0)),n.push(new Et("contentType",null,!0)),n.push(new Et("metadata","customMetadata",!0)),So=n,So}function CA(n,e){function t(){const r=n.bucket,s=n.fullPath,i=new Tt(r,s);return e._makeStorageReference(i)}Object.defineProperty(n,"ref",{get:t})}function NA(n,e,t){const r={};r.type="file";const s=t.length;for(let i=0;i<s;i++){const o=t[i];r[o.local]=o.xform(r,e[o.server])}return CA(r,n),r}function E_(n,e,t){const r=Fu(e);return r===null?null:NA(n,r,t)}function kA(n,e,t,r){const s=Fu(e);if(s===null||!Lu(s.downloadTokens))return null;const i=s.downloadTokens;if(i.length===0)return null;const o=encodeURIComponent;return i.split(",").map(u=>{const d=n.bucket,m=n.fullPath,g="/b/"+o(d)+"/o/"+o(m),_=to(g,t,r),v=g_({alt:"media",token:u});return _+v})[0]}function DA(n,e){const t={},r=e.length;for(let s=0;s<r;s++){const i=e[s];i.writable&&(t[i.server]=n[i.local])}return JSON.stringify(t)}/**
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
 */const Df="prefixes",Vf="items";function VA(n,e,t){const r={prefixes:[],items:[],nextPageToken:t.nextPageToken};if(t[Df])for(const s of t[Df]){const i=s.replace(/\/$/,""),o=n._makeStorageReference(new Tt(e,i));r.prefixes.push(o)}if(t[Vf])for(const s of t[Vf]){const i=n._makeStorageReference(new Tt(e,s.name));r.items.push(i)}return r}function OA(n,e,t){const r=Fu(t);return r===null?null:VA(n,e,r)}class za{constructor(e,t,r,s){this.url=e,this.method=t,this.handler=r,this.timeout=s,this.urlParams={},this.headers={},this.body=null,this.errorHandler=null,this.progressCallback=null,this.successCodes=[200],this.additionalRetryCodes=[]}}/**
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
 */function Uu(n){if(!n)throw Mu()}function MA(n,e){function t(r,s){const i=E_(n,s,e);return Uu(i!==null),i}return t}function LA(n,e){function t(r,s){const i=OA(n,e,s);return Uu(i!==null),i}return t}function jA(n,e){function t(r,s){const i=E_(n,s,e);return Uu(i!==null),kA(i,s,n.host,n._protocol)}return t}function Bu(n){function e(t,r){let s;return t.getStatus()===401?t.getErrorText().includes("Firebase App Check token is invalid")?s=Hx():s=Wx():t.getStatus()===402?s=Kx(n.bucket):t.getStatus()===403?s=Qx(n.path):s=r,s.status=t.getStatus(),s.serverResponse=r.serverResponse,s}return e}function T_(n){const e=Bu(n);function t(r,s){let i=e(r,s);return r.getStatus()===404&&(i=Gx(n.path)),i.serverResponse=s.serverResponse,i}return t}function FA(n,e,t,r,s){const i={};e.isRoot?i.prefix="":i.prefix=e.path+"/",t.length>0&&(i.delimiter=t),r&&(i.pageToken=r),s&&(i.maxResults=s);const o=e.bucketOnlyServerUrl(),c=to(o,n.host,n._protocol),l="GET",u=n.maxOperationRetryTime,d=new za(c,l,LA(n,e.bucket),u);return d.urlParams=i,d.errorHandler=Bu(e),d}function UA(n,e,t){const r=e.fullServerUrl(),s=to(r,n.host,n._protocol),i="GET",o=n.maxOperationRetryTime,c=new za(s,i,jA(n,t),o);return c.errorHandler=T_(e),c}function BA(n,e){const t=e.fullServerUrl(),r=to(t,n.host,n._protocol),s="DELETE",i=n.maxOperationRetryTime;function o(l,u){}const c=new za(r,s,o,i);return c.successCodes=[200,204],c.errorHandler=T_(e),c}function $A(n,e){return n&&n.contentType||e&&e.type()||"application/octet-stream"}function qA(n,e,t){const r=Object.assign({},t);return r.fullPath=n.path,r.size=e.size(),r.contentType||(r.contentType=$A(null,e)),r}function zA(n,e,t,r,s){const i=e.bucketOnlyServerUrl(),o={"X-Goog-Upload-Protocol":"multipart"};function c(){let F="";for(let O=0;O<2;O++)F=F+Math.random().toString().slice(2);return F}const l=c();o["Content-Type"]="multipart/related; boundary="+l;const u=qA(e,r,s),d=DA(u,t),m="--"+l+`\r
Content-Type: application/json; charset=utf-8\r
\r
`+d+`\r
--`+l+`\r
Content-Type: `+u.contentType+`\r
\r
`,g=`\r
--`+l+"--",_=Bn.getBlob(m,r,g);if(_===null)throw tA();const v={name:u.fullPath},x=to(i,n.host,n._protocol),T="POST",N=n.maxUploadRetryTime,U=new za(x,T,MA(n,t),N);return U.urlParams=v,U.headers=o,U.body=_.uploadData(),U.errorHandler=Bu(e),U}class GA{constructor(){this.sent_=!1,this.xhr_=new XMLHttpRequest,this.initXhr(),this.errorCode_=Sr.NO_ERROR,this.sendPromise_=new Promise(e=>{this.xhr_.addEventListener("abort",()=>{this.errorCode_=Sr.ABORT,e()}),this.xhr_.addEventListener("error",()=>{this.errorCode_=Sr.NETWORK_ERROR,e()}),this.xhr_.addEventListener("load",()=>{e()})})}send(e,t,r,s){if(this.sent_)throw ti("cannot .send() more than once");if(this.sent_=!0,this.xhr_.open(t,e,!0),s!==void 0)for(const i in s)s.hasOwnProperty(i)&&this.xhr_.setRequestHeader(i,s[i].toString());return r!==void 0?this.xhr_.send(r):this.xhr_.send(),this.sendPromise_}getErrorCode(){if(!this.sent_)throw ti("cannot .getErrorCode() before sending");return this.errorCode_}getStatus(){if(!this.sent_)throw ti("cannot .getStatus() before sending");try{return this.xhr_.status}catch{return-1}}getResponse(){if(!this.sent_)throw ti("cannot .getResponse() before sending");return this.xhr_.response}getErrorText(){if(!this.sent_)throw ti("cannot .getErrorText() before sending");return this.xhr_.statusText}abort(){this.xhr_.abort()}getResponseHeader(e){return this.xhr_.getResponseHeader(e)}addUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.addEventListener("progress",e)}removeUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.removeEventListener("progress",e)}}class KA extends GA{initXhr(){this.xhr_.responseType="text"}}function Ga(){return new KA}/**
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
 */class Fr{constructor(e,t){this._service=e,t instanceof Tt?this._location=t:this._location=Tt.makeFromUrl(t,e.host)}toString(){return"gs://"+this._location.bucket+"/"+this._location.path}_newRef(e,t){return new Fr(e,t)}get root(){const e=new Tt(this._location.bucket,"");return this._newRef(this._service,e)}get bucket(){return this._location.bucket}get fullPath(){return this._location.path}get name(){return w_(this._location.path)}get storage(){return this._service}get parent(){const e=AA(this._location.path);if(e===null)return null;const t=new Tt(this._location.bucket,e);return new Fr(this._service,t)}_throwIfRoot(e){if(this._location.path==="")throw sA(e)}}function WA(n,e,t){n._throwIfRoot("uploadBytes");const r=zA(n.storage,n._location,I_(),new Bn(e,!0),t);return n.storage.makeRequestWithTokens(r,Ga).then(s=>({metadata:s,ref:n}))}function HA(n){const e={prefixes:[],items:[]};return b_(n,e).then(()=>e)}async function b_(n,e,t){const s=await QA(n,{pageToken:t});e.prefixes.push(...s.prefixes),e.items.push(...s.items),s.nextPageToken!=null&&await b_(n,e,s.nextPageToken)}function QA(n,e){e!=null&&typeof e.maxResults=="number"&&pl("options.maxResults",1,1e3,e.maxResults);const t=e||{},r=FA(n.storage,n._location,"/",t.pageToken,t.maxResults);return n.storage.makeRequestWithTokens(r,Ga)}function JA(n){n._throwIfRoot("getDownloadURL");const e=UA(n.storage,n._location,I_());return n.storage.makeRequestWithTokens(e,Ga).then(t=>{if(t===null)throw nA();return t})}function YA(n){n._throwIfRoot("deleteObject");const e=BA(n.storage,n._location);return n.storage.makeRequestWithTokens(e,Ga)}function XA(n,e){const t=SA(n._location.path,e),r=new Tt(n._location.bucket,t);return new Fr(n.storage,r)}/**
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
 */function ZA(n){return/^[A-Za-z]+:\/\//.test(n)}function eS(n,e){return new Fr(n,e)}function x_(n,e){if(n instanceof $u){const t=n;if(t._bucket==null)throw eA();const r=new Fr(t,t._bucket);return e!=null?x_(r,e):r}else return e!==void 0?XA(n,e):n}function tS(n,e){if(e&&ZA(e)){if(n instanceof $u)return eS(n,e);throw ml("To use ref(service, url), the first argument must be a Storage instance.")}else return x_(n,e)}function Of(n,e){const t=e==null?void 0:e[m_];return t==null?null:Tt.makeFromBucketSpec(t,n)}function nS(n,e,t,r={}){n.host=`${e}:${t}`,n._protocol="http";const{mockUserToken:s}=r;s&&(n._overrideAuthToken=typeof s=="string"?s:Mv(s,n.app.options.projectId))}class $u{constructor(e,t,r,s,i){this.app=e,this._authProvider=t,this._appCheckProvider=r,this._url=s,this._firebaseVersion=i,this._bucket=null,this._host=f_,this._protocol="https",this._appId=null,this._deleted=!1,this._maxOperationRetryTime=qx,this._maxUploadRetryTime=zx,this._requests=new Set,s!=null?this._bucket=Tt.makeFromBucketSpec(s,this._host):this._bucket=Of(this._host,this.app.options)}get host(){return this._host}set host(e){this._host=e,this._url!=null?this._bucket=Tt.makeFromBucketSpec(this._url,e):this._bucket=Of(e,this.app.options)}get maxUploadRetryTime(){return this._maxUploadRetryTime}set maxUploadRetryTime(e){pl("time",0,Number.POSITIVE_INFINITY,e),this._maxUploadRetryTime=e}get maxOperationRetryTime(){return this._maxOperationRetryTime}set maxOperationRetryTime(e){pl("time",0,Number.POSITIVE_INFINITY,e),this._maxOperationRetryTime=e}async _getAuthToken(){if(this._overrideAuthToken)return this._overrideAuthToken;const e=this._authProvider.getImmediate({optional:!0});if(e){const t=await e.getToken();if(t!==null)return t.accessToken}return null}async _getAppCheckToken(){const e=this._appCheckProvider.getImmediate({optional:!0});return e?(await e.getToken()).token:null}_delete(){return this._deleted||(this._deleted=!0,this._requests.forEach(e=>e.cancel()),this._requests.clear()),Promise.resolve()}_makeStorageReference(e){return new Fr(this,e)}_makeRequest(e,t,r,s,i=!0){if(this._deleted)return new iA(p_());{const o=gA(e,this._appId,r,s,t,this._firebaseVersion,i);return this._requests.add(o),o.getPromise().then(()=>this._requests.delete(o),()=>this._requests.delete(o)),o}}async makeRequestWithTokens(e,t){const[r,s]=await Promise.all([this._getAuthToken(),this._getAppCheckToken()]);return this._makeRequest(e,t,r,s).getPromise()}}const Mf="@firebase/storage",Lf="0.13.2";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const A_="storage";function jf(n,e,t){return n=Se(n),WA(n,e,t)}function rS(n){return n=Se(n),HA(n)}function Ff(n){return n=Se(n),JA(n)}function sS(n){return n=Se(n),YA(n)}function gl(n,e){return n=Se(n),tS(n,e)}function iS(n=xm(),e){n=Se(n);const r=Ia(n,A_).getImmediate({identifier:e}),s=Vv("storage");return s&&oS(r,...s),r}function oS(n,e,t,r={}){nS(n,e,t,r)}function aS(n,{instanceIdentifier:e}){const t=n.getProvider("app").getImmediate(),r=n.getProvider("auth-internal"),s=n.getProvider("app-check-internal");return new $u(t,r,s,e,Ur)}function cS(){Pr(new Qn(A_,aS,"PUBLIC").setMultipleInstances(!0)),tn(Mf,Lf,""),tn(Mf,Lf,"esm2017")}cS();const lS={VITE_FB_API_KEY:"AIzaSyBS3JxGvdFXQoVTFIbS49D6jU5BVsWCbkM",VITE_FB_APP_ID:"1:601100444779:web:21bd1032f50bb3b4513d2e",VITE_FB_AUTH_DOMAIN:"stock-taking-radha-group.firebaseapp.com",VITE_FB_MESSAGING_SENDER_ID:"601100444779",VITE_FB_PROJECT_ID:"stock-taking-radha-group",VITE_FB_STORAGE_BUCKET:"stock-taking-radha-group.firebasestorage.app"},Zr=lS,S_={apiKey:Zr.VITE_FB_API_KEY,authDomain:Zr.VITE_FB_AUTH_DOMAIN,projectId:Zr.VITE_FB_PROJECT_ID,storageBucket:Zr.VITE_FB_STORAGE_BUCKET,messagingSenderId:Zr.VITE_FB_MESSAGING_SENDER_ID,appId:Zr.VITE_FB_APP_ID},qu=Al(S_),_r=cp(qu),z=vx(qu,{localCache:Ox({tabManager:Fx()})}),_l=iS(qu);let yl={uid:"",name:""};const bc=n=>{yl=n};function Re(n,e=""){return qa(Ie(z,"auditLog"),{action:n,details:String(e),uid:yl.uid,name:yl.name,at:ht()}).catch(()=>{})}const R_=E.createContext(null),ir=()=>E.useContext(R_),P_=(n,e)=>`${n}-${e}@staff.local`,Uf=12*3600*1e3,ni="staffLoginAt";function uS({children:n}){const[e,t]=E.useState({loading:!0,user:null,role:null,name:"",denied:!1});E.useEffect(()=>rE(_r,async s=>{if(!s){bc({uid:"",name:""}),t({loading:!1,user:null,role:null,name:"",denied:!1});return}try{const i=await Xe(J(z,"admins",s.uid));if(i.exists()){const c=i.data().name||"Admin";bc({uid:s.uid,name:c}),t({loading:!1,user:s,role:"admin",name:c,denied:!1});return}const o=await Xe(J(z,"staff",s.uid));if(o.exists()&&o.data().active){const c=Number(localStorage.getItem(ni)||0);if(c&&Date.now()-c>Uf){await ii(_r);return}c||localStorage.setItem(ni,String(Date.now()));const l=o.data().name;bc({uid:s.uid,name:l}),t({loading:!1,user:s,role:"staff",name:l,denied:!1});return}}catch{}await ii(_r),t({loading:!1,user:null,role:null,name:"",denied:!0})}),[]),E.useEffect(()=>{if(e.role!=="staff")return;const s=setInterval(()=>{const i=Number(localStorage.getItem(ni)||0);i&&Date.now()-i>Uf&&ii(_r)},6e4);return()=>clearInterval(s)},[e.role]);const r={...e,loginAdmin:(s,i)=>hd(_r,s,i),loginStaff:async(s,i,o)=>{localStorage.setItem(ni,String(Date.now())),await hd(_r,P_(s,i),o)},logout:()=>(localStorage.removeItem(ni),ii(_r))};return f.jsx(R_.Provider,{value:r,children:n})}const C_=n=>String(n||"").toLowerCase().split(/\s+/).filter(Boolean),hS=/^\d+(\.\d+)?$/,N_=(n,e,t=[])=>n.every(r=>e.includes(r)||hS.test(r)&&t.includes(Number(r))),k_=()=>new Promise((n,e)=>{const t=indexedDB.open("stock",1);t.onupgradeneeded=()=>t.result.createObjectStore("kv"),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)});async function D_(n){try{const e=await k_();return await new Promise((t,r)=>{const s=e.transaction("kv").objectStore("kv").get(n);s.onsuccess=()=>t(s.result),s.onerror=()=>r(s.error)})}catch{return}}async function V_(n,e){try{const t=await k_();await new Promise((r,s)=>{const i=t.transaction("kv","readwrite");i.objectStore("kv").put(e,n),i.oncomplete=r,i.onerror=()=>s(i.error)})}catch{}}const O_=40,dS=n=>String(n??"").toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{M}\p{N}]+/gu,""),M_=(n,e,t)=>[n,e,t].map(r=>dS(r)||"-").join("__"),L_=n=>String(n??"").trim().replace(/\s+/g,"");function qt(n){let e=5381;for(let t=0;t<n.length;t++)e=(e<<5)+e+n.charCodeAt(t)>>>0;return e%O_}function fS(n,e){const t=new Map;e.forEach(r=>t.set(r,{}));for(const[r,s]of n){const i=qt(r);e.has(i)&&(t.get(i)[r]=s)}return t}const j_=E.createContext(null),Ms=()=>E.useContext(j_);async function xc(){try{return(await Xe(J(z,"meta","catalogVersion"))).data()||{}}catch{return null}}async function Ac(n,e,t){const r=await D_(e)||{chunks:{}};if(t){const i=[];for(let o=0;o<O_;o++){const c=t[o]||0,l=r.chunks[o];c&&(!l||l.v!==c)&&i.push([o,c]),!c&&l&&delete r.chunks[o]}for(let o=0;o<i.length;o+=8)await Promise.all(i.slice(o,o+8).map(async([c,l])=>{const u=await Xe(J(z,n,String(c)));r.chunks[c]={v:l,m:u.exists()?u.data().m||{}:{}}}));i.length&&await V_(e,r)}const s=new Map;for(const i of Object.values(r.chunks))for(const[o,c]of Object.entries(i.m))s.set(o,c);return s}function mS({children:n}){const{user:e,role:t}=ir(),[r,s]=E.useState({status:"idle",map:new Map,error:null}),[i,o]=E.useState(new Map),c=E.useRef(null),l=E.useRef(null),u=E.useCallback(async()=>{s(_=>({..._,status:"loading"})),c.current=null,l.current=null;try{const _=await xc(),v=await Ac("catalog","catalog",_==null?void 0:_.cv);s({status:"ready",map:v,error:null})}catch(_){s(v=>({...v,status:"error",error:_}))}},[]);E.useEffect(()=>{e?u():s({status:"idle",map:new Map,error:null})},[e,u]),E.useEffect(()=>{if(e)return Lt(Ie(z,"newItems"),_=>{const v=new Map;_.forEach(x=>{const T=x.data();v.set(x.id,[T.name,T.brand,T.size||"",T.style||"",T.gid])}),o(v)},()=>{})},[e]);const d=E.useCallback(async()=>{if(t!=="admin")return new Map;if(c.current)return c.current;const _=await xc();return c.current=await Ac("catalogPrices","prices",_==null?void 0:_.pv),c.current},[t]),m=E.useCallback(async _=>{if(l.current&&!_)return l.current;const v=await xc();return l.current=await Ac("catalogRates","rates",v==null?void 0:v.rv),l.current},[]);E.useEffect(()=>{r.status==="ready"&&(m().catch(()=>{}),d().catch(()=>{}))},[r.status,m,d]);const g=E.useMemo(()=>{const{map:_}=r,v=O=>_.get(O)||i.get(O)||null,x=()=>[..._.entries(),...i.entries()],T=O=>{const V=C_(O),K=[],A=c.current,w=l.current;for(const[S,R]of x()){const C=`${R[0]} ${R[1]} ${R[2]} ${R[3]} ${S}`.toLowerCase(),b=A==null?void 0:A.get(S),Ne=b?b.filter(ct=>typeof ct=="number"):typeof(w==null?void 0:w.get(S))=="number"?[w.get(S)]:[];N_(V,C,Ne)&&K.push([S,R])}const I=S=>i.has(S)?1:0;return K.sort((S,R)=>I(R[0])-I(S[0])||R[0].length-S[0].length||(S[0]<R[0]?1:S[0]>R[0]?-1:0)),K.slice(0,60)},N=new Map;for(const[,O]of x()){let V=N.get(O[4]);V||(V={gid:O[4],name:O[0],brand:O[1],style:O[3],sizes:[]},N.set(O[4],V)),O[2]&&V.sizes.push(O[2])}const U=[...N.values()].sort((O,V)=>O.brand.localeCompare(V.brand)||String(O.name).localeCompare(String(V.name),void 0,{numeric:!0}));return{...r,news:i,lookup:v,search:T,designs:U,sizesOf:O=>{var V;return((V=N.get(O))==null?void 0:V.sizes)||[]},reload:u,loadPrices:d,loadRates:m,newItemGids:new Set([...i.values()].map(O=>O[4]))}},[r,i,u,d,m]);return f.jsx(j_.Provider,{value:g,children:n})}const Qe="rounded-lg px-3 py-2 text-sm font-medium bg-slate-900 text-white active:opacity-80 disabled:opacity-40",fe="rounded-lg px-3 py-2 text-sm font-medium border border-slate-300 bg-white active:bg-slate-100 disabled:opacity-40",vl="rounded-lg px-3 py-2 text-sm font-medium border border-red-300 text-red-700 bg-white active:bg-red-50 disabled:opacity-40",de="w-full rounded-lg border border-slate-300 px-3 py-2 text-base bg-white",Ke=({children:n,className:e=""})=>f.jsx("div",{className:`rounded-xl bg-white border border-slate-200 p-4 ${e}`,children:n}),xn=({e:n})=>n?f.jsx("p",{className:"text-sm text-red-600 mt-2",children:String(n.message||n)}):null,Wt=({children:n,tone:e="slate"})=>{const t={slate:"bg-slate-100 text-slate-700",green:"bg-green-100 text-green-800",amber:"bg-amber-100 text-amber-800",red:"bg-red-100 text-red-800"}[e];return f.jsx("span",{className:`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${t}`,children:n})},wl=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");function pS(){const{loginAdmin:n,loginStaff:e,denied:t}=ir(),[r,s]=E.useState("staff"),[i,o]=E.useState([]),[c,l]=E.useState(""),[u,d]=E.useState(""),[m,g]=E.useState(""),[_,v]=E.useState(""),[x,T]=E.useState(t?new Error("This account has no access."):null),[N,U]=E.useState(!1);E.useEffect(()=>{Xe(J(z,"meta","staffList")).then(V=>{var K;return o((((K=V.data())==null?void 0:K.list)||[]).filter(A=>A.active))}).catch(T)},[]);const F=async V=>{U(!0),T(null);try{await V()}catch(K){T(["auth/invalid-credential","auth/wrong-password","auth/user-not-found","auth/invalid-email"].includes(K.code)?new Error(r==="staff"?"Wrong PIN.":"Wrong email or password."):K.code==="auth/too-many-requests"?new Error("Too many attempts. Wait a few minutes and try again."):K)}U(!1)},O=V=>{V.preventDefault();const K=i.find(A=>A.id===c);if(!K)return T(new Error("Pick your name."));F(()=>e(K.id,K.ver,u))};return f.jsx("div",{className:"min-h-screen flex items-center justify-center p-4",children:f.jsxs(Ke,{className:"w-full max-w-sm",children:[f.jsx("h1",{className:"text-xl font-semibold mb-3",children:"Stock Taking"}),f.jsx("div",{className:"flex gap-1 mb-4",children:[["staff","Staff PIN"],["admin","Admin"]].map(([V,K])=>f.jsx("button",{onClick:()=>{s(V),T(null)},className:`flex-1 py-2 rounded-lg text-sm font-medium ${r===V?"bg-slate-900 text-white":"bg-slate-100"}`,children:K},V))}),r==="staff"?f.jsxs("form",{onSubmit:O,className:"space-y-3",children:[f.jsxs("select",{className:de,value:c,onChange:V=>l(V.target.value),children:[f.jsx("option",{value:"",children:"Select your name"}),i.map(V=>f.jsx("option",{value:V.id,children:V.name},V.id))]}),f.jsx("input",{className:de,type:"password",inputMode:"numeric",pattern:"\\d{6}",maxLength:6,placeholder:"6-digit PIN",value:u,onChange:V=>d(V.target.value.replace(/\D/g,""))}),f.jsx("button",{className:`${Qe} w-full`,disabled:N||u.length!==6,children:"Log in"})]}):f.jsxs("form",{onSubmit:V=>{V.preventDefault(),F(()=>n(m.trim(),_))},className:"space-y-3",children:[f.jsx("input",{className:de,type:"email",placeholder:"Email",value:m,onChange:V=>g(V.target.value)}),f.jsx("input",{className:de,type:"password",placeholder:"Password",value:_,onChange:V=>v(V.target.value)}),f.jsx("button",{className:`${Qe} w-full`,disabled:N||!m||!_,children:"Log in"})]}),f.jsx(xn,{e:x}),f.jsx("div",{className:"mt-4 text-center",children:f.jsx(Zf,{})})]})})}const gS=[["locations","Locations"],["sessions","Sessions"],["designs","Designs"],["fields","Fields"],["staff","Staff"],["audit","Audit"],["backup","Backup"]];function _S(){return f.jsxs("div",{children:[f.jsx("div",{className:"flex gap-1 overflow-x-auto mb-3",children:gS.map(([n,e])=>f.jsx(mm,{to:n,className:({isActive:t})=>`px-3 py-1.5 rounded-full text-sm whitespace-nowrap ${t?"bg-slate-900 text-white":"bg-white border border-slate-300"}`,children:e},n))}),f.jsx(dm,{})]})}function F_(n,e){const[t,r]=E.useState({list:[],loaded:!1});return E.useEffect(()=>Lt(n(),s=>r({list:s.docs.map(i=>({id:i.id,...i.data()})).filter(e),loaded:!0}),()=>r(s=>({...s,loaded:!0}))),[]),t}const yS=()=>F_(()=>at(Ie(z,"sessions"),Nt("status","==","open")),()=>!0),U_=(n=!1)=>F_(()=>at(Ie(z,"locations"),Zi("sortOrder")),e=>n||e.active),vS=()=>new Date().toISOString().slice(0,13);function Sc({sid:n,locId:e,barcode:t,qty:r,source:s,user:i,onErr:o,tag:c}){const l=zr(z),u=J(Ie(z,"sessions",n,"scans"));return l.set(u,{barcode:t,locationId:e,qty:r,source:s,uid:i.uid,name:i.name,at:ht(),...c?{tag:c}:{}}),l.set(J(z,"sessions",n,"counts",`${e}__${t}`),{barcode:t,locationId:e,qty:Ar(r),u:ht()},{merge:!0}),l.set(J(z,"sessions",n,"stats",i.uid),{name:i.name,scans:Ar(r),last:ht(),h:{[vS()]:Ar(r)},...r>0?{lastBarcode:t,lastAt:ht()}:{}},{merge:!0}),l.commit().catch(d=>o==null?void 0:o(d))}function Rc({sid:n,scan:e,user:t,onErr:r}){const s=zr(z);return s.delete(J(z,"sessions",n,"scans",e.id)),s.set(J(z,"sessions",n,"counts",`${e.locationId}__${e.barcode}`),{qty:Ar(-e.qty),u:ht()},{merge:!0}),s.set(J(z,"sessions",n,"stats",t.uid),{scans:Ar(-e.qty)},{merge:!0}),s.commit().catch(i=>r==null?void 0:r(i))}async function wS(n,e){const[t,r]=await Promise.all([Ut(at(Ie(z,"sessions",n,"scans"),Nt("locationId","==",e))),Ut(at(Ie(z,"sessions",n,"counts"),Nt("locationId","==",e)))]),s=[...t.docs.map(i=>o=>o.delete(i.ref)),...r.docs.map(i=>o=>o.set(i.ref,{qty:0,u:ht()},{merge:!0}))];for(let i=0;i<s.length;i+=450){const o=zr(z);s.slice(i,i+450).forEach(c=>c(o)),await o.commit()}return{n:t.size,barcodes:[...new Set(t.docs.map(i=>i.data().barcode))]}}async function IS({sid:n,locId:e,scan:t}){var u,d,m;const r=(d=(u=t.at)==null?void 0:u.toMillis)==null?void 0:d.call(u);if(!r)throw new Error("That scan is still syncing. Try again in a moment.");const i=(await Ut(at(Ie(z,"sessions",n,"scans"),Nt("locationId","==",e)))).docs.filter(g=>{var v,x;const _=(x=(v=g.data().at)==null?void 0:v.toMillis)==null?void 0:x.call(v);return _&&_<r}),o=new Map,c=new Map;for(const g of i){const _=g.data();o.set(_.barcode,(o.get(_.barcode)||0)+_.qty),c.set(_.uid,{name:_.name,n:(((m=c.get(_.uid))==null?void 0:m.n)||0)+_.qty})}const l=[...i.map(g=>_=>_.delete(g.ref)),...[...o].map(([g,_])=>v=>v.set(J(z,"sessions",n,"counts",`${e}__${g}`),{qty:Ar(-_),u:ht()},{merge:!0})),...[...c].map(([g,_])=>v=>v.set(J(z,"sessions",n,"stats",g),{scans:Ar(-_.n)},{merge:!0}))];for(let g=0;g<l.length;g+=400){const _=zr(z);l.slice(g,g+400).forEach(v=>v(_)),await _.commit()}return{n:i.length,pieces:[...o.values()].reduce((g,_)=>g+_,0),barcodes:[...o.keys()]}}async function ES({sid:n,barcodes:e,map:t}){const r=new Set(e.map(s=>{var i;return(i=t.get(s))==null?void 0:i[4]}).filter(Boolean));for(const s of r){const i=J(z,"groups",s),o=await Xe(i);if(!o.exists()||!o.data().needsPhoto||o.data().imageUrl)continue;const c=[...t].filter(([,u])=>u[4]===s).map(([u])=>u);let l=0;for(let u=0;u<c.length;u+=30)(await Ut(at(Ie(z,"sessions",n,"counts"),Nt("barcode","in",c.slice(u,u+30))))).forEach(m=>{l+=Math.max(0,m.data().qty||0)});l<=0&&await Kt(i,{needsPhoto:!1})}}let es;const TS={ok:880,warn:520,bad:200},bS={ok:.08,warn:.18,bad:.35};function Pc(n){var e;try{es=es||new(window.AudioContext||window.webkitAudioContext);const t=es.createOscillator(),r=es.createGain();t.frequency.value=TS[n],r.gain.value=.08,t.connect(r),r.connect(es.destination),t.start(),t.stop(es.currentTime+bS[n])}catch{}try{(e=navigator.vibrate)==null||e.call(navigator,n==="ok"?30:[80,60,80])}catch{}}const xS=n=>/heic|heif/i.test(n.type||"")||/\.(heic|heif)$/i.test(n.name||"");async function Bf(n){try{const e=await createImageBitmap(n,{imageOrientation:"from-image"});return{src:e,w:e.width,h:e.height,cleanup:()=>{var t;return(t=e.close)==null?void 0:t.call(e)}}}catch{const e=URL.createObjectURL(n),t=await new Promise((r,s)=>{const i=new Image;i.onload=()=>r(i),i.onerror=()=>s(new Error("bad image")),i.src=e});return{src:t,w:t.naturalWidth,h:t.naturalHeight,cleanup:()=>URL.revokeObjectURL(e)}}}async function B_(n){try{return await Bf(n)}catch{if(xS(n))try{const{default:t}=await Rr(async()=>{const{default:s}=await import("./heic2any-11772c3b.js").then(i=>i.h);return{default:s}},__vite__mapDeps([0,1,2])),r=await t({blob:n,toType:"image/jpeg",quality:.9});return await Bf(Array.isArray(r)?r[0]:r)}catch{throw new Error("This HEIC photo could not be converted. Save it as JPG or PNG and try again.")}throw new Error("This photo can't be read. Use a JPG or PNG.")}}function zu(n,e){const t=Math.min(1,e/Math.max(n.w,n.h)),r=document.createElement("canvas");return r.width=Math.max(1,Math.round(n.w*t)),r.height=Math.max(1,Math.round(n.h*t)),r.getContext("2d",{willReadFrequently:!0}).drawImage(n.src,0,0,r.width,r.height),r}const AS=(n,e)=>new Promise((t,r)=>n.toBlob(s=>s?t(s):r(new Error("Could not process the photo")),"image/jpeg",e)),$f=(n,e,t)=>AS(zu(n,e),t);function SS(n,e,t){return zu(n,e).toDataURL("image/jpeg",t)}function $_(n,e){const t=zu(n,e);return{data:t.getContext("2d").getImageData(0,0,t.width,t.height).data,w:t.width,h:t.height}}const qo={Red:"#d32f2f",Maroon:"#7b1e2b",Orange:"#f57c00",Peach:"#ffc9a3",Coral:"#ff7f6e",Yellow:"#fdd835",Mustard:"#c9a227",Gold:"#d4af37",Green:"#2e9d4a",Olive:"#7a7d2a",Teal:"#00796b",Turquoise:"#26c6da",Blue:"#1e66d0",Navy:"#1a2a5e",Purple:"#7b3fa8",Pink:"#f06292",Magenta:"#c2188b",Brown:"#7a4a2a",Beige:"#d9c3a0",Cream:"#fff3d1",White:"#ffffff",Grey:"#8a8f98",Silver:"#c4c8cf",Black:"#16181d",Multicolour:"conic","Rani pink":"#e5287a",Wine:"#722f48",Rust:"#b7410e",Lavender:"#c9b6e8",Mauve:"#b784a7",Plum:"#5e2a63","Sky blue":"#87ceeb","Royal blue":"#2a4fd6",Aqua:"#00e5e5",Mint:"#a8e6cf","Bottle green":"#0b4d2e",Mehendi:"#7d8f2a",Lemon:"#fff176",Khaki:"#b7ad6c",Copper:"#b87333",Charcoal:"#36454f",Ivory:"#fffff0",Tan:"#c8a06e"},q_=new Set(["Red","Orange","Yellow","Green","Turquoise","Blue","Purple","Pink","Magenta"]),Gu=[...Object.keys(qo),...[...q_].filter(n=>n!=="Red"&&n!=="Magenta").map(n=>`Pastel ${n.toLowerCase()}`)];function RS(n,e){const t=parseInt(n.slice(1),16);return`#${[t>>16&255,t>>8&255,t&255].map(s=>Math.round(s+(255-s)*e)).map(s=>s.toString(16).padStart(2,"0")).join("")}`}function PS(n){if(!n)return"";const e=/^pastel /i.test(n),t=n.replace(/^pastel /i,""),r=Object.keys(qo).find(s=>s.toLowerCase()===t.toLowerCase());return r?r==="Multicolour"?"conic-gradient(#d32f2f, #fdd835, #2e9d4a, #1e66d0, #7b3fa8, #d32f2f)":e?RS(qo[r],.6):qo[r]:"#cbd5e1"}function CS(n,e,t){n/=255,e/=255,t/=255;const r=Math.max(n,e,t),s=Math.min(n,e,t),i=r-s;let o=0;return i&&(r===n?o=(e-t)/i%6:r===e?o=(t-n)/i+2:o=(n-e)/i+4,o*=60,o<0&&(o+=360)),[o,r?i/r:0,r]}function NS(n,e,t){const[r,s,i]=CS(n,e,t);if(i<.18)return["Black",!1];if(s<.1&&i>.88&&s>=.04&&r>=30&&r<65)return["Ivory",!1];if(s<.4&&i<.4)return["Charcoal",!1];if(s<.1)return[i>.85?"White":i>.62?"Silver":"Grey",!1];if(r>=25&&r<65&&s<.3&&i>.85)return["Cream",!1];if(r>=20&&r<55&&s<.38&&i>=.55&&i<=.85)return["Beige",!1];if(r>=8&&r<40&&s>=.2&&s<.45&&i>.85)return["Peach",!1];if(r>=8&&r<20&&s>=.45&&s<=.78&&i>.85)return["Coral",!1];const o=s<=.42&&i>=.75;return r>=20&&r<45&&s>=.38&&s<.6&&i>=.6&&i<.85?["Tan",!1]:r>=8&&r<22&&s>=.6&&i>=.5&&i<.78?["Rust",!1]:r>=22&&r<32&&s>=.6&&i>=.55&&i<.8?["Copper",!1]:r>=330&&r<345&&s>=.45&&i<.6?["Wine",!1]:r>=325&&r<345&&s>.55&&i>=.7?["Rani pink",!1]:r>=255&&r<290&&o?["Lavender",!1]:r>=270&&r<320&&s>.4&&i<.45?["Plum",!1]:r>=280&&r<330&&s>=.2&&s<.42&&i>=.45&&i<.75?["Mauve",!1]:r>=190&&r<228&&o?["Sky blue",!1]:r>=220&&r<252&&s>=.7&&i>=.4&&i<.85?["Royal blue",!1]:r>=175&&r<195&&!o&&i>=.8&&s>=.4?["Aqua",!1]:r>=130&&r<170&&o?["Mint",!1]:r>=100&&r<170&&i<.45?["Bottle green",!1]:r>=68&&r<100&&s>=.5&&i>=.4&&i<.7?["Mehendi",!1]:r>=48&&r<68&&o?["Lemon",!1]:r>=50&&r<68&&s>=.25&&s<.55&&i>=.5&&i<.8?["Khaki",!1]:r>=340||r<8?o?["Pink",!0]:s<.65&&i>=.75?["Pink",!1]:[i<.5?"Maroon":"Red",!1]:r<20?[i<.55?"Brown":"Red",!1]:r<40?i<.55?["Brown",!1]:o?["Peach",!1]:["Orange",!1]:r<52?o?["Yellow",!0]:i<.5?["Brown",!1]:i<.8&&s>=.6?["Mustard",!1]:s<.65&&i<.95?["Gold",!1]:["Yellow",!1]:r<68?i<.55?["Olive",!1]:["Yellow",o]:r<160?i<.6&&r<100?["Olive",!1]:["Green",o]:r<190?o?["Turquoise",!0]:i<.6?["Teal",!1]:["Turquoise",!1]:r<255?i<.45?["Navy",!1]:["Blue",o]:r<290?["Purple",o]:r<320?o?["Pink",!0]:s>.5?["Magenta",!1]:["Purple",!1]:o?["Pink",!0]:s>.7?["Magenta",!1]:["Pink",!1]}function z_(n,e,t){const r=Math.floor(e*.2),s=Math.ceil(e*.8),i=Math.floor(t*.2),o=Math.ceil(t*.8),c={},l={};let u=0;for(let _=i;_<o;_++)for(let v=r;v<s;v++){const x=(_*e+v)*4;if(n[x+3]<128)continue;const[T,N]=NS(n[x],n[x+1],n[x+2]);c[T]=(c[T]||0)+1,N&&(l[T]=(l[T]||0)+1),u++}if(!u)return"";const d=Object.entries(c).sort((_,v)=>v[1]-_[1]),[m,g]=d[0];return q_.has(m)&&(l[m]||0)/g>.5?`Pastel ${m.toLowerCase()}`:m}function Ku(n){const[e,t]=E.useState({loaded:!1,data:null});return E.useEffect(()=>{if(t({loaded:!1,data:null}),!!n)return Lt(J(z,"groups",n),r=>t({loaded:!0,data:r.exists()?r.data():null}),()=>t({loaded:!0,data:null}))},[n]),e}const zo=new Map;function kS(n){return zo.has(n)||zo.set(n,Xe(J(z,"groups",n)).then(e=>e.exists()?e.data():null).catch(()=>null)),zo.get(n)}const G_=n=>zo.delete(n);function K_(n){const[e,t]=E.useState(void 0);return E.useEffect(()=>{let r=!0;return t(void 0),kS(n).then(s=>r&&t(s)),()=>{r=!1}},[n]),e}const qf=(n,{brand:e,style:t,name:r},s,i)=>He(J(z,"groups",n),{...i?{}:{brand:e,style:t,itemName:r},needsPhoto:!0,lastScanned:ht(),lastLoc:s||""},{merge:!0});async function W_(n,e,t){var d;const r=await B_(e);let s,i,o;try{[s,i]=await Promise.all([$f(r,800,.8),$f(r,200,.7)]),o={tiny:SS(r,80,.65)};try{if((t?t.colourSrc:(d=(await Xe(J(z,"groups",n))).data())==null?void 0:d.colourSrc)!=="manual"){const g=$_(r,96),_=z_(g.data,g.w,g.h);_&&Object.assign(o,{colour:_,colourSrc:"auto"})}}catch{}}finally{r.cleanup()}He(J(z,"groups",n),o,{merge:!0}).catch(()=>{});const c=gl(_l,`groupImages/${n}.jpg`),l=gl(_l,`groupImages/${n}_t.jpg`),u=(async()=>{await Promise.all([jf(c,s,{contentType:"image/jpeg"}),jf(l,i,{contentType:"image/jpeg"})]);const[m,g]=await Promise.all([Ff(c),Ff(l)]);await He(J(z,"groups",n),{imageUrl:m,thumbUrl:g},{merge:!0}),G_(n)})();return u.catch(()=>{}),{done:u}}async function H_(n,e){await(await W_(n,e)).done}function no({label:n,size:e=14}){return n?f.jsxs("span",{className:"inline-flex items-center gap-1 text-xs text-slate-600 align-middle whitespace-nowrap",children:[f.jsx("span",{className:"inline-block rounded-full border border-slate-300",style:{width:e,height:e,background:PS(n)}}),n]}):null}const DS=({gid:n})=>{var e;return f.jsx(no,{label:(e=K_(n))==null?void 0:e.colour})},VS=["code_128"],zf={facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1080}};function OS({onCode:n,onClose:e}){const t=E.useRef(null),r=E.useRef(n);r.current=n;const[s,i]=E.useState("Starting camera…"),[o,c]=E.useState(0),[l,u]=E.useState(null),d=()=>{var _,v,x;return(x=(v=(_=t.current)==null?void 0:_.srcObject)==null?void 0:v.getVideoTracks)==null?void 0:x.call(v)[0]};async function m(){const _=d();try{await _.applyConstraints({advanced:[{focusMode:"single-shot"}]}),await _.applyConstraints({advanced:[{focusMode:"continuous"}]})}catch{}}async function g(){try{await d().applyConstraints({advanced:[{torch:!l}]}),u(!l)}catch{}}return E.useEffect(()=>{let _,v,x;const T={until:0},N=O=>{const V=Date.now();!O||V<T.until||(T.until=V+1500,c(K=>K+1),i("Last: "+O),r.current(O))},U=async()=>{var V;const O=d();try{await O.applyConstraints({advanced:[{focusMode:"continuous"}]})}catch{}try{(V=O.getCapabilities)!=null&&V.call(O).torch&&u(!1)}catch{}i("Hold 15-20 cm away, barcode flat and sharp")};return(async()=>{try{if("BarcodeDetector"in window){const O=new window.BarcodeDetector({formats:VS});x=await navigator.mediaDevices.getUserMedia({video:zf}),t.current.srcObject=x,await t.current.play(),await U(),_=setInterval(async()=>{try{const V=await O.detect(t.current);V[0]&&N(V[0].rawValue)}catch{}},200)}else{const{BrowserMultiFormatReader:O}=await Rr(async()=>{const{BrowserMultiFormatReader:I}=await import("./esm-f6718664.js");return{BrowserMultiFormatReader:I}},__vite__mapDeps([3,4])),{DecodeHintType:V,BarcodeFormat:K}=await Rr(async()=>{const{DecodeHintType:I,BarcodeFormat:S}=await import("./esm-db8eec43.js");return{DecodeHintType:I,BarcodeFormat:S}},[]),A=new Map([[V.POSSIBLE_FORMATS,[K.CODE_128]],[V.TRY_HARDER,!0]]);v=await new O(A,{delayBetweenScanAttempts:80}).decodeFromConstraints({video:zf},t.current,I=>{I&&N(I.getText())}),await U()}}catch(O){i("Camera error: "+(O.message||O))}})(),()=>{clearInterval(_),v==null||v.stop(),x==null||x.getTracks().forEach(O=>O.stop())}},[]),f.jsxs("div",{className:"fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 gap-3",children:[f.jsx("video",{ref:t,playsInline:!0,muted:!0,onClick:m,className:"w-full max-w-md rounded-xl bg-black"}),f.jsxs("p",{className:"text-white text-sm text-center",children:[s," ",o>0&&f.jsxs("span",{className:"opacity-70",children:["· ",o," scanned"]})]}),f.jsx("p",{className:"text-white/60 text-xs",children:"Tap the picture to refocus"}),f.jsxs("div",{className:"flex gap-2",children:[l!==null&&f.jsx("button",{className:fe,onClick:g,children:l?"Light off":"Light on"}),f.jsx("button",{className:Qe,onClick:e,children:"Close camera"})]})]})}function MS(){const[n,e]=E.useState(!1),[t,r]=E.useState(""),s=`${window.location.origin}/photos`;return E.useEffect(()=>{!n||t||Rr(()=>import("./browser-c9181cbf.js").then(i=>i.b),__vite__mapDeps([5,1,2])).then(i=>i.toDataURL(s,{margin:1,width:220})).then(r).catch(()=>{})},[n,t,s]),f.jsxs("span",{className:"relative",children:[f.jsx("button",{className:fe,onClick:()=>e(!n),children:"Phone photos link"}),n&&f.jsxs("div",{className:"absolute right-0 z-20 mt-1 bg-white border border-slate-300 rounded-xl p-3 text-center shadow-lg",children:[t?f.jsx("img",{src:t,alt:"QR",width:220,height:220}):f.jsx("p",{className:"text-sm p-6",children:"Loading…"}),f.jsx("p",{className:"text-xs text-slate-600 mt-1 max-w-[220px] break-all",children:s}),f.jsx("p",{className:"text-xs text-slate-500 mt-1",children:"Scan with the phone, log in with your PIN."})]})]})}const Go=n=>"₹"+Math.round(n||0).toLocaleString("en-IN");function Wu(n){const e=new Map;for(const[t,r]of n){const s=e.get(r[4]);s?s.push(t):e.set(r[4],[t])}return e}function Gf(n,e){let t=1/0,r=-1/0;for(const s of n||[]){const i=e.get(s);typeof i=="number"&&(i<t&&(t=i),i>r&&(r=i))}return t===1/0?null:[t,r]}const LS=n=>n?n[0]===n[1]?Go(n[0]):`${Go(n[0])} – ${Go(n[1])}`:"not set";function jS({edits:n,existing:e,existingPrices:t,chunkOf:r}){const s=Wu(e),i=new Map(e),o=new Map(t),c=new Set,l=new Set;let u=0;for(const{gid:m,rate:g}of n)for(const _ of s.get(m)||[]){const v=[...o.get(_)||[null,null,null,null]];v[2]=g,o.set(_,v),l.add(r(_)),i.set(_,[...e.get(_).slice(0,5),1]),c.add(r(_)),u++}const d=new Map;for(const[m,g]of o)typeof g[2]=="number"&&d.set(m,g[2]);return{cat:i,pr:o,rates:d,tc:c,tp:l,n:u}}const Kf=n=>String(n??"").toLowerCase().replace(/[^a-z0-9]+/g,""),FS={barcode:"barcode",itemname:"name",brand:"brand",size:"size",style:"style",purp:"pur",purchaseprice:"pur",purchaserate:"pur",mrp:"mrp",rate:"rate",wp:"wp"},US=n=>typeof n=="number"?n.toLocaleString("en-US",{useGrouping:!1,maximumFractionDigits:0}):String(n??""),Ro=n=>n==null?"":String(n).trim(),$t=n=>{if(n===""||n==null)return null;const e=typeof n=="number"?n:parseFloat(String(n).replace(/[₹,\s]/g,""));return Number.isFinite(e)?e:null};function bR(n){const e=n.findIndex(u=>u.some(d=>Kf(d)==="barcode"));if(e<0)throw new Error('No "Barcode" header row found in the file.');const t={};n[e].forEach((u,d)=>{const m=FS[Kf(u)];m&&t[m]===void 0&&(t[m]=d)});const r=["barcode","name","brand"].filter(u=>t[u]===void 0);if(r.length)throw new Error(`Missing column(s): ${r.join(", ")}`);const s=[],i=[];for(let u=e+1;u<n.length;u++){const d=n[u];if(!d||d.every(x=>x===""||x==null))continue;const m=x=>t[x]===void 0?"":d[t[x]],g=L_(US(m("barcode"))),_=Ro(m("name")),v=Ro(m("brand"));if(!g){i.push({row:u+1,reason:"empty barcode"});continue}if(!_||!v){i.push({row:u+1,barcode:g,reason:"empty item name or brand"});continue}s.push({row:u+1,barcode:g,name:_,brand:v,size:Ro(m("size")),style:Ro(m("style")),pur:$t(m("pur")),mrp:$t(m("mrp")),rate:$t(m("rate")),wp:$t(m("wp"))})}const o=new Map,c=[];for(const u of s)o.has(u.barcode)&&c.push({row:o.get(u.barcode).row,barcode:u.barcode,reason:"duplicate barcode, later row used"}),o.set(u.barcode,u);const l=["size","style","pur","mrp","rate","wp"].filter(u=>t[u]===void 0);return{rows:[...o.values()],skipped:i,dups:c,notFound:l}}function xR(n){let e=null;for(const t of n){if(!/^\d+$/.test(t))continue;const r=BigInt(t);(e===null||r>e)&&(e=r)}return e===null?null:e.toString()}function AR(n,e){if(e==null)return 0;const t=BigInt(e);let r=0;for(const s of n)/^\d+$/.test(s)&&BigInt(s)>t&&r++;return r}async function Il(n){const e=zr(z);n.forEach(t=>t(e));try{await e.commit()}catch(t){if(n.length>1&&/too big|exceed|size/i.test(String(t.message))){const r=n.length>>1;await Il(n.slice(0,r)),await Il(n.slice(r))}else throw t}}async function jt(n,e,t=400){for(let r=0;r<n.length;r+=t){const s=n.slice(r,r+t);await Il(s),e==null||e(s.length)}}const kt=(n,e,t)=>[...fS(n,e)].map(([r,s])=>i=>i.set(J(z,t,String(r)),{m:s})),Ls=3;async function js(n,e,t=new Set){const r=Date.now(),s={},i={},o={};n.forEach(l=>{s[l]=r}),e.forEach(l=>{i[l]=r}),t.forEach(l=>{o[l]=r});const c={};n.size&&(c.cv=s),e.size&&(c.pv=i),t.size&&(c.rv=o),Object.keys(c).length&&await He(J(z,"meta","catalogVersion"),c,{merge:!0})}const Ka=n=>{const e=new Map;for(const[t,r]of n)typeof r[2]=="number"&&e.set(t,r[2]);return e},BS=n=>n.nextPrice[2]!==n.oldPrice[2];async function SR({plan:n,existing:e,existingPrices:t,fileName:r,parsed:s,onProgress:i}){const o=new Map(e),c=new Map(t),l=new Set,u=new Set,d=new Set;for(const N of n.entries)N.apply&&(N.catChanged&&(o.set(N.barcode,N.next),l.add(qt(N.barcode))),N.priceChanged&&(c.set(N.barcode,N.nextPrice),u.add(qt(N.barcode)),BS(N)&&d.add(qt(N.barcode))));const m=[...kt(o,l,"catalog"),...kt(c,u,"catalogPrices"),...kt(Ka(c),d,"catalogRates")],g=[...n.newGids].map(([N,U])=>F=>F.set(J(z,"groups",N),{...U,imageUrl:"",thumbUrl:"",needsPhoto:!1,lastScanned:null,custom:{}})),_=m.length+g.length||1;let v=0;const x=N=>{v+=N,i==null||i(Math.min(1,v/_))};await jt(m,x,Ls),await jt(g,x,400),await js(l,u,d);const T=n.counts;await qa(Ie(z,"importLogs"),{fileName:r,at:ht(),new:T.new,changed:T.changed,unchanged:T.unchanged,regrouped:T.regrouped,regroupSkipped:T.regroupSkipped,lockedFound:T.locked,overridden:n.entries.filter(N=>N.status==="locked"&&N.apply).length,skipped:s.skipped.length,duplicates:s.dups.length}),Re("import",`${r}: ${T.new} new, ${T.changed} changed, ${T.locked} locked`)}async function $S({existing:n,existingPrices:e=new Map,onProgress:t}){const r=await Ut(Ie(z,"newItems")),s=new Map(n),i=new Map(e),o=new Set,c=new Set,l=new Set,u=new Map;let d=0;r.forEach(m=>{const g=m.data();if(s.has(m.id))return;s.set(m.id,[g.name,g.brand,g.size||"",g.style||"",g.gid]),o.add(qt(m.id)),d++;const _=[$t(g.pur),$t(g.mrp),$t(g.rate),$t(g.wp)];_.some(v=>v!==null)&&(i.set(m.id,_),c.add(qt(m.id)),_[2]!==null&&l.add(qt(m.id))),u.set(g.gid,g)});for(const[m,g]of u){const _=J(z,"groups",m),v=await Xe(_),x=v.exists()?v.data():null,T={};x||Object.assign(T,{brand:g.brand,style:g.style||"",itemName:g.name,needsPhoto:!0,lastScanned:ht()}),g.colour&&!(x!=null&&x.colour)&&(T.colour=g.colour,T.colourSrc="manual");const N={...g.custom||{},...(x==null?void 0:x.custom)||{}};Object.keys(N).length&&(T.custom=N),Object.keys(T).length&&await He(_,T,{merge:!0})}return await jt([...kt(s,o,"catalog"),...kt(i,c,"catalogPrices"),...kt(Ka(i),l,"catalogRates")],null,Ls),await jt(r.docs.map(m=>g=>g.delete(m.ref)),t,400),await js(o,c,l),Re("newItems.apply",`${d} items`),d}async function qS({src:n,tgt:e,existing:t}){if(n===e)throw new Error("Pick two different designs.");const r=new Map(t),s=new Set;let i=0;for(const[l,u]of t)u[4]===n&&(r.set(l,[...u.slice(0,4),e,...u.slice(5)]),s.add(qt(l)),i++);await jt(kt(r,s,"catalog"),null,Ls),await He(J(z,"settings","gidAlias"),{map:{[n]:e}},{merge:!0});const[o,c]=await Promise.all([Xe(J(z,"groups",n)),Xe(J(z,"groups",e))]);if(o.exists()&&o.data().imageUrl&&!(c.exists()&&c.data().imageUrl)){const{imageUrl:l,thumbUrl:u}=o.data();await He(J(z,"groups",e),{imageUrl:l,thumbUrl:u,needsPhoto:!1},{merge:!0})}return o.exists()&&await Ou(J(z,"groups",n)),await js(s,new Set),Re("design.merge",`${n} -> ${e} (${i} barcodes)`),i}async function zS({gid:n,design:e,rows:t,custom:r,colour:s,existing:i,existingPrices:o}){const c=e.name.trim(),l=e.brand.trim(),u=e.style.trim();if(!c||!l)throw new Error("Item name and brand are required.");const d=M_(l,u,c);if(d!==n){for(const V of i.values())if(V[4]===d)throw new Error("Another design already has this name, brand and style. Use Merge instead.")}const m=new Map(i),g=new Map(o),_=new Set,v=new Set,x=new Set;let T=0;for(const V of t){const K=i.get(V.barcode);if(!K)continue;const A=[c,l,String(V.size??"").trim(),u,d],w=[$t(V.pur),$t(V.mrp),$t(V.rate),$t(V.wp)],I=o.get(V.barcode)||[null,null,null,null],S=A.some((C,b)=>C!==K[b]),R=w.some((C,b)=>C!==I[b]);!S&&!R||(m.set(V.barcode,[...A,1]),_.add(qt(V.barcode)),T++,R&&(g.set(V.barcode,w),v.add(qt(V.barcode)),w[2]!==I[2]&&x.add(qt(V.barcode))))}const N=J(z,"groups",n),U=await Xe(N),F=U.exists()?U.data():{imageUrl:"",thumbUrl:"",needsPhoto:!1,lastScanned:null},O=s===void 0||s===(F.colour||"")?{}:{colour:s,colourSrc:s?"manual":""};return d!==n?await He(J(z,"groups",d),{...F,brand:l,style:u,itemName:c,custom:r,...O}):await He(N,{brand:l,style:u,itemName:c,custom:r,...O},{merge:!0}),await jt([...kt(m,_,"catalog"),...kt(g,v,"catalogPrices"),...kt(Ka(g),x,"catalogRates")],null,Ls),await js(_,v,x),d!==n&&(U.exists()&&await Ou(N),await He(J(z,"settings","gidAlias"),{map:{[n]:d}},{merge:!0})),Re("item.edit",`${n}${d!==n?" -> "+d:""} (${T} barcodes)`),d}async function RR({onStep:n}){n==null||n("Removing catalog and prices…");const e=[];for(let i=0;i<40;i++)e.push(o=>o.delete(J(z,"catalog",String(i)))),e.push(o=>o.delete(J(z,"catalogPrices",String(i)))),e.push(o=>o.delete(J(z,"catalogRates",String(i))));await jt(e,null,4),n==null||n("Removing designs…");const t=await Ut(Ie(z,"groups"));await jt(t.docs.map(i=>o=>o.delete(i.ref)),null,400),n==null||n("Removing staff-added items…");const r=await Ut(Ie(z,"newItems"));await jt(r.docs.map(i=>o=>o.delete(i.ref)),null,400);const s=await Ut(Ie(z,"rateEdits"));await jt(s.docs.map(i=>o=>o.delete(i.ref)),null,400),n==null||n("Removing photos…");try{const i=await rS(gl(_l,"groupImages"));for(let o=0;o<i.items.length;o+=10)await Promise.all(i.items.slice(o,o+10).map(c=>sS(c).catch(()=>{})))}catch{}await Ou(J(z,"settings","gidAlias")).catch(()=>{}),await He(J(z,"meta","catalogVersion"),{cv:{},pv:{},rv:{}}),Re("items.reset","all item data erased")}async function GS({edits:n,existing:e,existingPrices:t}){if(!n.length)return 0;const{cat:r,pr:s,rates:i,tc:o,tp:c,n:l}=jS({edits:n,existing:e,existingPrices:t,chunkOf:qt});return await jt([...kt(r,o,"catalog"),...kt(s,c,"catalogPrices"),...kt(i,c,"catalogRates")],null,Ls),await js(o,c,c),await jt(n.map(u=>d=>d.delete(J(z,"rateEdits",u.gid))),null,400).catch(()=>{}),Re("rate.apply",n.map(u=>`${u.gid}=${u.rate}`).join(", ").slice(0,900)),l}async function PR(){const n=await Ut(Ie(z,"catalogPrices")),e=new Map;n.forEach(s=>{for(const[i,o]of Object.entries(s.data().m||{}))e.set(i,o)});const t=Ka(e),r=new Set(Array.from({length:40},(s,i)=>i));return await jt(kt(t,r,"catalogRates"),null,Ls),await js(r,r,r),Re("rates.publish",`${t.size} rates`),t.size}const KS={notStarted:"slate",inProgress:"amber",done:"green"},Wf=n=>n!=null&&n.toDate?n.toDate().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"";function WS(){var m;const{name:n}=ir(),e=Ms(),t=yS(),r=U_(),[s,i]=E.useState(localStorage.getItem("sid")||""),[o,c]=E.useState(localStorage.getItem("loc")||""),l=t.list.find(g=>g.id===s),u=r.list.find(g=>g.id===o);if(E.useEffect(()=>{t.loaded&&!l&&t.list.length===1&&(i(t.list[0].id),localStorage.setItem("sid",t.list[0].id))},[t,l]),e.status==="loading"||e.status==="idle")return f.jsx(Ke,{children:"Loading catalog…"});if(e.status==="error")return f.jsxs(Ke,{children:[f.jsxs("p",{className:"text-red-600 text-sm",children:["Could not load the catalog: ",String(((m=e.error)==null?void 0:m.message)||e.error)]}),f.jsx("button",{className:`${Qe} mt-2`,onClick:e.reload,children:"Retry"})]});if(!e.map.size&&!e.news.size)return f.jsx(Ke,{children:"The catalog is empty. An admin needs to import the Excel file first."});if(!l)return f.jsxs(Ke,{children:[f.jsx("h2",{className:"text-lg font-semibold mb-2",children:"Choose a stock-take session"}),!t.loaded&&f.jsx("p",{className:"text-sm text-slate-500",children:"Loading…"}),t.loaded&&!t.list.length&&f.jsx("p",{className:"text-sm text-slate-600",children:"No open session. Ask an admin to create one (Setup > Sessions)."}),f.jsx("div",{className:"flex flex-wrap gap-2",children:t.list.map(g=>f.jsx("button",{className:Qe,onClick:()=>{i(g.id),localStorage.setItem("sid",g.id)},children:g.name},g.id))})]});async function d(g){if(!(g.status==="inProgress"&&g.claimedBy&&g.claimedBy!==n&&!window.confirm(`${g.claimedBy} is already counting ${g.name}. Join anyway?`))&&!(g.status==="done"&&!window.confirm(`${g.name} is marked done. Count it again?`))){try{await Kt(J(z,"locations",g.id),{status:"inProgress",claimedBy:n})}catch{}localStorage.setItem("loc",g.id),c(g.id)}}return u?f.jsx(HS,{session:l,loc:u,onChangeLoc:()=>{localStorage.removeItem("loc"),c("")}},`${s}:${u.id}`):f.jsxs(Ke,{children:[f.jsxs("div",{className:"flex items-center justify-between mb-2",children:[f.jsx("h2",{className:"text-lg font-semibold",children:"Select location"}),f.jsxs("span",{className:"text-sm text-slate-600",children:[l.name," · ",f.jsx("button",{className:"underline",onClick:()=>{i(""),localStorage.removeItem("sid")},children:"change"})]})]}),f.jsx("p",{className:"text-sm text-slate-600 mb-3",children:"Scanning stays locked until you choose where you are counting."}),f.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-2",children:r.list.map(g=>f.jsxs("button",{onClick:()=>d(g),className:"rounded-xl border border-slate-300 bg-white p-3 text-left active:bg-slate-100",children:[f.jsx("div",{className:"font-medium",children:g.name}),f.jsxs(Wt,{tone:KS[g.status],children:[g.status,g.claimedBy?` · ${g.claimedBy}`:""]})]},g.id))}),r.loaded&&!r.list.length&&f.jsx("p",{className:"text-sm text-slate-600",children:"No locations yet. An admin adds them under Setup > Locations."})]})}function HS({session:n,loc:e,onChangeLoc:t}){var cn,ln,Sn,hr,Fe,Ge,un,Rn;const{user:r,name:s,role:i}=ir(),o=Ms(),c=n.id,l=E.useMemo(()=>({uid:r.uid,name:s}),[r.uid,s]),[u,d]=E.useState(new Map),[m,g]=E.useState([]),[_,v]=E.useState("live"),[x,T]=E.useState(!1),[N,U]=E.useState(null),[F,O]=E.useState(null),[V,K]=E.useState(null),[A,w]=E.useState(""),[I,S]=E.useState(!1),[R,C]=E.useState(0),[b,Ne]=E.useState(""),ct=E.useRef(null),ke=E.useRef({code:"",t:0}),ee=E.useRef(!0),le=E.useRef(new Set),ie=Ku((cn=N==null?void 0:N.entry)==null?void 0:cn[4]);E.useEffect(()=>Lt(at(Ie(z,"sessions",c,"counts"),Nt("locationId","==",e.id)),L=>{const $=new Map;L.forEach(P=>{const q=P.data();q.qty>0&&$.set(q.barcode,q.qty)}),d($),ee.current&&(ee.current=!1,C([...$.values()].reduce((P,q)=>P+q,0)))},L=>w(L.message)),[c,e.id]);const[xe,Jt]=E.useState(100);E.useEffect(()=>Lt(at(Ie(z,"sessions",c,"scans"),Nt("locationId","==",e.id),Zi("at","desc"),ga(xe)),L=>g(L.docs.map($=>({id:$.id,pending:$.metadata.hasPendingWrites,...$.data({serverTimestamps:"estimate"})}))),L=>w(L.message)),[c,e.id,xe]),E.useEffect(()=>{var $;if(!N||!ie.loaded||($=ie.data)!=null&&$.imageUrl)return;const L=N.entry[4];le.current.has(L)||(le.current.add(L),qf(L,{brand:N.entry[1],style:N.entry[3],name:N.entry[0]},e.name,!!ie.data).catch(()=>{}))},[N,ie.loaded,(ln=ie.data)==null?void 0:ln.imageUrl,e.name]),E.useEffect(()=>{const L=setInterval(()=>{var P;const $=document.activeElement;!I&&!V&&(!$||$===document.body)&&((P=ct.current)==null||P.focus())},800);return()=>clearInterval(L)},[I,V]);const Ze=E.useMemo(()=>{const L=[];for(const $ of m)$.source==="scan"&&u.has($.barcode)&&!L.includes($.barcode)&&L.push($.barcode);for(const $ of u.keys())L.includes($)||L.push($);return L.map($=>[$,u.get($)])},[m,u]),H=E.useMemo(()=>[...u.values()].reduce((L,$)=>L+$,0),[u]),Y=m.filter(L=>L.uid===r.uid),ne=L=>w(String(L.message||L)),De=L=>ES({sid:c,barcodes:L,map:o.map}).catch(()=>{}),_e=(L,$,P)=>{const q=Sc({sid:c,locId:e.id,barcode:L,qty:$,source:P,user:l,onErr:ne});return $<0&&q.then(()=>De([L])),q};function et(L){const $=L_(L);if(!$)return;const P=o.lookup($);if(!P){Pc("bad"),K($);return}const q=Date.now(),se=ke.current.code===$&&q-ke.current.t<2e3;ke.current={code:$,t:q},_e($,1,"scan"),Pc(se?"warn":"ok"),w(""),U({code:$,entry:P,dup:se,at:q})}const ze=L=>{if(L.key==="Enter"||L.key==="Tab"){L.preventDefault();const $=L.currentTarget.value;L.currentTarget.value="",$.trim()&&et($)}},dt=()=>{const L=Y[0];L&&Rc({sid:c,scan:L,user:l,onErr:ne}).then(()=>De([L.barcode])),U(null)},Dt=L=>{window.confirm("Delete this scan?")&&(Rc({sid:c,scan:L,user:l,onErr:ne}).then(()=>De([L.barcode])),Re("scan.delete",`${L.barcode} x${L.qty} at ${e.name} (scanned by ${L.name})`))};async function An(L){const $=Wf(L.at);if(window.confirm(`Delete ALL scans at ${e.name} made BEFORE this one (${$})? This scan and everything after it stay. Download a backup first if you are unsure.`))try{const{n:P,pieces:q,barcodes:se}=await IS({sid:c,locId:e.id,scan:L});De(se),Re("scan.deleteBefore",`${e.name}: ${P} scans (${q} pieces) before ${L.barcode} at ${$}`),window.alert(`${P} scans (${q} pieces) removed.`)}catch(P){ne(P)}}const or=E.useMemo(()=>{var q;if(!F)return[];const L=(q=o.lookup(F))==null?void 0:q[4],$=[],P=new Set;for(const se of[o.map,o.news])for(const[oe,ae]of se)ae[4]===L&&!P.has(oe)&&(P.add(oe),$.push([oe,ae[2]||"–",u.get(oe)||0]));return $.sort((se,oe)=>String(se[1]).localeCompare(String(oe[1]),void 0,{numeric:!0}))},[F,o.map,o.news,u]),ar=L=>{var q,se,oe,ae;const $=F;if(!$||!L||L===$)return O(null);const P=Y.find(ve=>ve.barcode===$&&ve.locationId===e.id&&ve.qty>0&&!ve.tag);P?Rc({sid:c,scan:P,user:l,onErr:ne}):Sc({sid:c,locId:e.id,barcode:$,qty:-1,source:"manual",user:l,onErr:ne}),Sc({sid:c,locId:e.id,barcode:L,qty:1,source:P?"scan":"manual",user:l,onErr:ne,tag:$}),Re("scan.size",`${(q=o.lookup($))==null?void 0:q[0]}: ${(se=o.lookup($))==null?void 0:se[2]} -> ${(oe=o.lookup(L))==null?void 0:oe[2]} at ${e.name}`),(N==null?void 0:N.code)===$&&U({code:L,entry:o.lookup(L),dup:!1,at:Date.now(),tagSize:(ae=o.lookup($))==null?void 0:ae[2]}),O(null),setTimeout(()=>De([$]),1500)},tt=(L,$)=>{const P=window.prompt(`Exact quantity of this item at ${e.name}`,String($));if(P===null)return;const q=parseInt(P,10);if(!(q>=0))return w("Enter a whole number, 0 or more.");q!==$&&_e(L,q-$,"manual")};async function Me(L){const $={barcode:V,name:L.name.trim(),brand:L.brand.trim(),size:L.size.trim(),style:L.style.trim()};$.gid=M_($.brand,$.style,$.name);const P={},q=ae=>{const ve=parseFloat(String(ae).replace(/[₹,\s]/g,""));return Number.isFinite(ve)?ve:null};q(L.rate)!==null&&(P.rate=q(L.rate)),i==="admin"&&["pur","mrp","wp"].forEach(ae=>{q(L[ae])!==null&&(P[ae]=q(L[ae]))}),L.colour.trim()&&(P.colour=L.colour.trim());const se=Object.fromEntries(Object.entries(L.custom).filter(([,ae])=>String(ae).trim()!==""));Object.keys(se).length&&(P.custom=se);try{await He(J(z,"newItems",V),{...$,...P,by:s,at:ht()}),i==="admin"&&(await $S({existing:o.map,existingPrices:await o.loadPrices()}),await o.reload())}catch(ae){return ne(new Error("Could not add the item (it may already exist): "+ae.message))}try{const ae=await Xe(J(z,"groups",$.gid));(!ae.exists()||!ae.data().imageUrl)&&await qf($.gid,{brand:$.brand,style:$.style,name:$.name},e.name,ae.exists())}catch(ae){ne(new Error("Item added, but it could not be listed for a photo: "+(ae.message||ae)))}const oe=V;K(null),_e(oe,1,"scan"),Pc("ok"),U({code:oe,entry:[$.name,$.brand,$.size,$.style,$.gid],dup:!1,at:Date.now()})}async function cr(){if(window.confirm(`Mark ${e.name} as done?`)){try{await Kt(J(z,"locations",e.id),{status:"done",claimedBy:""})}catch{}t()}}async function lr(){if(window.confirm(`Delete ALL counts at ${e.name} in this session and start again?`))try{const{n:L,barcodes:$}=await wS(c,e.id);De($),Re("location.clear",`${e.name}: ${L} scans removed`),C(0),U(null)}catch(L){ne(L)}}const an=E.useMemo(()=>b.trim().length>=2?o.search(b):[],[b,o]),Vt=x?Y:m,ur=N&&ie.loaded&&!((Sn=ie.data)!=null&&Sn.imageUrl);return f.jsxs("div",{className:"space-y-3",children:[f.jsxs(Ke,{className:"flex flex-wrap items-center gap-2 !p-3",children:[f.jsxs("div",{className:"min-w-0",children:[f.jsx("div",{className:"text-xs text-slate-500",children:n.name}),f.jsx("div",{className:"font-semibold text-lg leading-tight",children:e.name})]}),f.jsxs("div",{className:"ml-auto flex flex-wrap gap-2 print:hidden",children:[f.jsx(MS,{}),f.jsx("button",{className:fe,onClick:()=>S(!0),children:"Camera"}),f.jsx("button",{className:fe,onClick:t,children:"Change location"}),f.jsx("button",{className:fe,onClick:cr,children:"Mark done"})]})]}),R>0&&f.jsxs("div",{className:"rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm flex flex-wrap items-center gap-2",children:[f.jsxs("span",{children:[e.name," already has ",R," pieces counted in this session."]}),f.jsx("button",{className:fe,onClick:()=>C(0),children:"Continue adding"}),i==="admin"&&f.jsx("button",{className:vl,onClick:lr,children:"Clear and restart"})]}),f.jsxs(Ke,{className:"!p-3",children:[f.jsx("input",{ref:ct,autoFocus:!0,onKeyDown:ze,className:`${de} text-lg`,placeholder:"Scan barcode here…",inputMode:"none","aria-label":"Scan barcode"}),f.jsxs("div",{className:"mt-2 flex gap-4 text-sm text-slate-600",children:[f.jsxs("span",{children:[f.jsx("b",{className:"text-slate-900",children:H})," pieces here"]}),f.jsxs("span",{children:[f.jsx("b",{className:"text-slate-900",children:u.size})," barcodes"]})]}),A&&f.jsx("p",{className:"text-sm text-red-600 mt-1",children:A})]}),N&&f.jsxs(Ke,{className:`!p-3 flex gap-3 ${N.dup?"border-amber-400 bg-amber-50":"border-green-300 bg-green-50"}`,children:[(hr=ie.data)!=null&&hr.thumbUrl||(Fe=ie.data)!=null&&Fe.imageUrl||(Ge=ie.data)!=null&&Ge.tiny?f.jsx("img",{src:ie.data.thumbUrl||ie.data.imageUrl||ie.data.tiny,alt:"",className:"w-24 h-24 rounded-lg object-cover bg-white shrink-0"}):f.jsx("div",{className:"w-24 h-24 rounded-lg bg-white text-slate-400 text-xs flex items-center justify-center shrink-0",children:"no photo"}),f.jsxs("div",{className:"min-w-0 flex-1",children:[f.jsx("div",{className:"text-lg font-semibold leading-tight",children:N.entry[0]}),f.jsxs("div",{className:"text-sm text-slate-700",children:[N.entry[1],N.entry[3]?` · ${N.entry[3]}`:"",N.entry[2]?` · Size ${N.entry[2]}`:""," ",N.tagSize&&f.jsxs("span",{className:"text-amber-700",children:["(tag said ",N.tagSize,")"]})," ",f.jsx(no,{label:(un=ie.data)==null?void 0:un.colour})]}),f.jsxs("div",{className:"text-sm mt-1",children:["At ",e.name,": ",f.jsx("b",{className:"text-xl",children:u.get(N.code)||0})]}),f.jsxs("div",{className:"flex flex-wrap gap-1 mt-1 items-center",children:[N.dup&&f.jsx(Wt,{tone:"amber",children:"Possible double scan"}),ur&&f.jsxs(Wt,{tone:"amber",children:["Photo pending · Design ",N.entry[0]]}),N&&ie.loaded&&((Rn=ie.data)==null?void 0:Rn.imageUrl)&&f.jsxs(Wt,{tone:"green",children:["Photo added ✓ · Design ",N.entry[0]]}),f.jsx("button",{className:`${N.dup?Qe:fe} !py-1`,onClick:dt,children:"Undo"}),f.jsx("button",{className:`${fe} !py-1`,onClick:()=>O(N.code),children:"Change size"})]})]})]}),f.jsxs(Ke,{className:"!p-3",children:[f.jsx("input",{className:de,placeholder:"Barcode damaged? Search item by name, brand or size…",value:b,onChange:L=>Ne(L.target.value)}),an.length>0&&f.jsx("ul",{className:"mt-2 divide-y divide-slate-100 max-h-72 overflow-auto",children:an.map(([L,$])=>f.jsxs("li",{className:"py-1.5 flex items-center gap-2",children:[f.jsxs("div",{className:"min-w-0 flex-1 text-sm",children:[f.jsx("b",{children:$[0]})," · ",$[1]," ",$[3]," ",$[2]&&`· ${$[2]}`,f.jsx("div",{className:"text-xs text-slate-500",children:L})]}),f.jsx("button",{className:Qe,onClick:()=>{et(L),Ne("")},children:"+1"})]},L))})]}),f.jsxs("div",{className:"flex items-center gap-2 print:hidden",children:[[["live","Live scans"],["items","Counted items"]].map(([L,$])=>f.jsx("button",{onClick:()=>v(L),className:`px-3 py-1.5 rounded-full text-sm ${_===L?"bg-slate-900 text-white":"bg-white border border-slate-300"}`,children:$},L)),f.jsx("button",{className:`${vl} ml-auto`,onClick:dt,disabled:!Y.length,children:"Undo last scan"})]}),_==="live"?f.jsxs(Ke,{className:"!p-3",children:[f.jsxs("label",{className:"text-sm flex items-center gap-2 mb-2",children:[f.jsx("input",{type:"checkbox",checked:x,onChange:L=>T(L.target.checked)})," Only my scans"]}),f.jsxs("ul",{className:"divide-y divide-slate-100",children:[Vt.map(L=>{var P;const $=o.lookup(L.barcode);return f.jsxs("li",{className:"py-1.5 flex items-center gap-2 text-sm",children:[f.jsx("span",{className:"text-xs text-slate-500 w-16 shrink-0",children:Wf(L.at)}),f.jsxs("span",{className:"min-w-0 flex-1 truncate",children:[$?`${$[0]} · ${$[1]}${$[2]?" · "+$[2]:""}`:L.barcode,L.tag&&((P=o.lookup(L.tag))!=null&&P[2])?` (tag ${o.lookup(L.tag)[2]})`:""]}),f.jsxs("span",{className:`font-semibold ${L.qty<0?"text-red-600":""}`,children:[L.qty>0?"+":"",L.qty]}),f.jsx("span",{className:"text-xs text-slate-500 hidden sm:inline",children:L.name}),L.pending&&f.jsx("span",{className:"text-xs text-amber-600",children:"syncing"}),(L.uid===r.uid||i==="admin")&&f.jsx("button",{className:"text-red-600 text-xs underline",onClick:()=>Dt(L),children:"delete"}),i==="admin"&&!L.pending&&f.jsx("button",{className:"text-red-600 text-xs underline",onClick:()=>An(L),children:"delete all before"})]},L.id)}),!Vt.length&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No scans yet."})]}),m.length>=xe&&f.jsx("button",{className:"mt-2 text-sm underline text-slate-600",onClick:()=>Jt(L=>L+300),children:"Show more (older scans)"})]}):f.jsx(Ke,{className:"!p-3",children:f.jsxs("ul",{className:"divide-y divide-slate-100",children:[[...Ze].map(([L,$])=>{const P=o.lookup(L);return f.jsxs("li",{className:"py-1.5 flex items-center gap-2 text-sm",children:[f.jsx("span",{className:"min-w-0 flex-1 truncate",children:P?`${P[0]} · ${P[1]}${P[2]?" · "+P[2]:""}`:L}),f.jsx("button",{className:fe,onClick:()=>O(L),children:"Size"}),f.jsx("button",{className:fe,onClick:()=>_e(L,-1,"manual"),children:"−"}),f.jsx("button",{className:"min-w-10 font-semibold underline",onClick:()=>tt(L,$),children:$}),f.jsx("button",{className:fe,onClick:()=>_e(L,1,"manual"),children:"+"})]},L)}),!u.size&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"Nothing counted here yet."})]})}),F&&f.jsx(JS,{entry:o.lookup(F),from:F,options:or,onMove:ar,onClose:()=>O(null)}),V&&f.jsx(QS,{role:i,code:V,onAdd:Me,onClose:()=>K(null)}),I&&f.jsx(OS,{onCode:et,onClose:()=>S(!1)})]})}function QS({role:n,code:e,onAdd:t,onClose:r}){const[s,i]=E.useState({name:"",brand:"",size:"",style:"",colour:"",rate:"",pur:"",mrp:"",wp:"",custom:{}}),[o,c]=E.useState(!1),[l,u]=E.useState([]);E.useEffect(()=>{Xe(J(z,"settings","customFields")).then(_=>{var v;return u(((v=_.data())==null?void 0:v.fields)||[])}).catch(()=>{})},[]);const d=_=>v=>i({...s,[_]:v.target.value}),m=(_,v)=>i({...s,custom:{...s.custom,[_]:v}}),g=s.name.trim()&&s.brand.trim()&&s.size.trim();return f.jsx("div",{className:"fixed inset-0 z-40 bg-black/50 flex items-end sm:items-center justify-center p-3 overflow-auto",children:f.jsxs("div",{className:"bg-white rounded-2xl p-4 w-full max-w-md border-2 border-red-400 max-h-full overflow-auto",children:[f.jsx("h3",{className:"font-semibold text-red-700",children:"Unknown barcode"}),f.jsx("p",{className:"font-mono text-sm mb-3",children:e}),o?f.jsxs("form",{className:"space-y-2",onSubmit:_=>{_.preventDefault(),g&&t(s)},children:[f.jsx("input",{className:de,placeholder:"Item name *",value:s.name,onChange:d("name"),autoFocus:!0}),f.jsx("input",{className:de,placeholder:"Brand *",value:s.brand,onChange:d("brand")}),f.jsxs("div",{className:"flex gap-2",children:[f.jsx("input",{className:de,placeholder:"Size *",value:s.size,onChange:d("size")}),f.jsx("input",{className:de,placeholder:"Style",value:s.style,onChange:d("style")})]}),f.jsx("input",{className:de,list:"uk-colours",placeholder:"Colour",value:s.colour,onChange:d("colour")}),f.jsx("datalist",{id:"uk-colours",children:Gu.map(_=>f.jsx("option",{value:_},_))}),f.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[f.jsx("input",{className:de,inputMode:"decimal",placeholder:"Rate",value:s.rate,onChange:d("rate")}),n==="admin"&&f.jsxs(f.Fragment,{children:[f.jsx("input",{className:de,inputMode:"decimal",placeholder:"Pur.P.",value:s.pur,onChange:d("pur")}),f.jsx("input",{className:de,inputMode:"decimal",placeholder:"MRP",value:s.mrp,onChange:d("mrp")}),f.jsx("input",{className:de,inputMode:"decimal",placeholder:"WP",value:s.wp,onChange:d("wp")})]})]}),l.map(_=>_.type==="dropdown"?f.jsxs("select",{className:de,value:s.custom[_.key]??"",onChange:v=>m(_.key,v.target.value),children:[f.jsx("option",{value:"",children:_.label}),_.options.map(v=>f.jsx("option",{children:v},v))]},_.key):f.jsx("input",{className:de,type:_.type==="number"?"number":"text",placeholder:_.label,value:s.custom[_.key]??"",onChange:v=>m(_.key,v.target.value)},_.key)),f.jsxs("div",{className:"flex gap-2",children:[f.jsx("button",{className:Qe,disabled:!g,children:"Add and count"}),f.jsx("button",{type:"button",className:fe,onClick:r,children:"Cancel"})]}),f.jsxs("p",{className:"text-xs text-slate-500",children:[n==="admin"?"Goes straight into the catalog.":"An admin applies it to the catalog from the Import page. Add the photo in the Photos tab."," Name, brand and size are required."]})]}):f.jsxs("div",{className:"flex flex-col gap-2",children:[f.jsx("button",{className:Qe,onClick:()=>c(!0),children:"Add as new item and count it"}),f.jsx("button",{className:fe,onClick:r,children:"Dismiss"})]})]})})}function JS({entry:n,from:e,options:t,onMove:r,onClose:s}){var l;const[i,o]=E.useState(""),c=t.find(u=>u[0]===e);return f.jsx("div",{className:"fixed inset-0 z-40 bg-black/50 flex items-end sm:items-center justify-center p-3",children:f.jsxs("div",{className:"bg-white rounded-2xl p-4 w-full max-w-md",children:[f.jsx("h3",{className:"font-semibold",children:"Which size is this piece?"}),f.jsxs("p",{className:"text-sm text-slate-600 mb-3",children:[n==null?void 0:n[0]," · ",n==null?void 0:n[1],". Tag scanned: ",f.jsx("b",{children:(c==null?void 0:c[1])||"–"}),". Pick the real size."]}),f.jsx("div",{className:"grid grid-cols-2 gap-2",children:t.map(([u,d,m])=>f.jsxs("button",{disabled:u===e,onClick:()=>o(u),className:`rounded-lg border px-3 py-2 text-left flex justify-between items-center ${u===e?"bg-slate-100 text-slate-400":i===u?"border-2 border-blue-600":"border-slate-300"}`,children:[f.jsx("span",{className:"font-medium",children:d}),f.jsx("span",{className:"text-xs text-slate-500",children:u===e?"scanned":`${m} counted`})]},u))}),f.jsxs("div",{className:"flex gap-2 mt-3",children:[f.jsx("button",{className:fe,onClick:s,children:"Cancel"}),f.jsx("button",{className:Qe,disabled:!i,onClick:()=>r(i),children:i?`Move 1 piece to ${(l=t.find(u=>u[0]===i))==null?void 0:l[1]}`:"Pick a size"})]})]})})}const Hf=["XXS","XS","S","M","L","XL","XXL","2XL","3XL","4XL","5XL","FREE","FREE SIZE"],Q_=(n,e)=>{const t=String(n).toUpperCase(),r=String(e).toUpperCase(),s=Hf.indexOf(t),i=Hf.indexOf(r);if(s>=0&&i>=0)return s-i;const o=parseFloat(t),c=parseFloat(r);return!isNaN(o)&&!isNaN(c)?o-c:s>=0?-1:i>=0?1:t.localeCompare(r)},CR={pieces:"Pieces",cost:"Value at cost",wp:"Value at WP",mrp:"Value at MRP",rate:"Value at Rate"},J_={brand:{label:"Brand",key:n=>n.brand},design:{label:"Design",key:n=>n.gid,text:n=>`${n.brand} · ${n.name}${n.style!=="-"?" · "+n.style:""}`},size:{label:"Size",key:n=>n.size},location:{label:"Location",key:n=>n.locationId,text:n=>n.loc},style:{label:"Style",key:n=>n.style}};function YS(n,{lookup:e,prices:t,locName:r}){return n.map(s=>{const i=e(s.barcode),o=t.get(s.barcode),c=(o==null?void 0:o[0])??null,l=(o==null?void 0:o[1])??null,u=(o==null?void 0:o[2])??null,d=(o==null?void 0:o[3])??null;return{barcode:s.barcode,locationId:s.locationId,loc:r(s.locationId),qty:s.qty,known:!!i,name:(i==null?void 0:i[0])??"(unknown)",brand:(i==null?void 0:i[1])??"(unknown)",size:(i==null?void 0:i[2])||"-",style:(i==null?void 0:i[3])||"-",gid:(i==null?void 0:i[4])??"unknown:"+s.barcode,pur:c,mrp:l,rate:u,wp:d,priced:c!=null,cost:(c??0)*s.qty,vwp:(d??0)*s.qty,vmrp:(l??0)*s.qty,vrate:(u??0)*s.qty}})}function NR(n,e,t=J_){const r=t[e],s=new Map;for(const i of n){const o=r.key(i);let c=s.get(o);c||(c={key:o,label:(r.text||r.key)(i),pieces:0,cost:0,wp:0,mrp:0,rate:0,unpriced:0,barcodes:new Set,sample:i},s.set(o,c)),c.pieces+=i.qty,c.cost+=i.cost,c.wp+=i.vwp,c.mrp+=i.vmrp,c.rate+=i.vrate,i.priced||(c.unpriced+=i.qty),c.barcodes.add(i.barcode)}return[...s.values()]}function kR(n,e){const t=[...n].sort((i,o)=>o[e]-i[e]),r=t.reduce((i,o)=>i+o[e],0)||1;let s=0;return t.map((i,o)=>{const c=s/r;return s+=i[e],{...i,rank:o+1,cumPct:s/r,cls:c<.8?"A":c<.95?"B":"C"}})}const XS=(n,e)=>n.qty;function DR(n,e,t,r,s=J_){const i=s[e],o=s[t],c=new Map,l=new Map,u=new Map,d=new Map;for(const _ of n){const v=i.key(_),x=o.key(_),T=XS(_);l.set(v,(i.text||i.key)(_)),u.set(x,(o.text||o.key)(_)),c.set(v+"||"+x,(c.get(v+"||"+x)||0)+T),d.set(v,(d.get(v)||0)+T)}const m=[...l].map(([_,v])=>({key:_,label:v})).sort((_,v)=>d.get(v.key)-d.get(_.key));let g=[...u].map(([_,v])=>({key:_,label:v}));return g=t==="size"?g.sort((_,v)=>Q_(_.label,v.label)):g.sort((_,v)=>_.label.localeCompare(v.label)),{rows:m,cols:g,cell:c}}function ZS(n){var s,i;const e={pieces:0,cost:0,wp:0,mrp:0,rate:0,unpriced:0,byBrand:{}},t=new Set,r=new Set;for(const o of n){e.pieces+=o.qty,e.cost+=o.cost,e.wp+=o.vwp,e.mrp+=o.vmrp,e.rate+=o.vrate,o.priced||(e.unpriced+=o.qty),t.add(o.barcode),r.add(o.gid);const c=(s=e.byBrand)[i=o.brand]||(s[i]={pieces:0,cost:0});c.pieces+=o.qty,c.cost+=o.cost}return e.barcodes=t.size,e.designs=r.size,e}function Y_({gid:n,counts:e,onClose:t}){var ct,ke;const r=Ms(),s=Ku(n),[i,o]=E.useState(null),[c,l]=E.useState([]),[u,d]=E.useState({name:"",brand:"",style:""}),[m,g]=E.useState([]),[_,v]=E.useState({}),[x,T]=E.useState(""),[N,U]=E.useState({pur:"",mrp:"",rate:"",wp:""}),[F,O]=E.useState({}),[V,K]=E.useState(""),[A,w]=E.useState(null),I=E.useRef(!1);E.useEffect(()=>{Promise.all([r.loadPrices(),Xe(J(z,"settings","customFields"))]).then(([ee,le])=>{var ie;o(ee),l(((ie=le.data())==null?void 0:ie.fields)||[])}).catch(w)},[]),E.useEffect(()=>{var Jt,Ze,H,Y,ne,De;if(I.current||!i||!s.loaded)return;I.current=!0;const ee=[...r.map].filter(([,_e])=>_e[4]===n).sort((_e,et)=>Q_(_e[1][2],et[1][2])),le=(Jt=ee[0])==null?void 0:Jt[1];d({name:(le==null?void 0:le[0])??((Ze=s.data)==null?void 0:Ze.itemName)??"",brand:(le==null?void 0:le[1])??((H=s.data)==null?void 0:H.brand)??"",style:(le==null?void 0:le[3])??((Y=s.data)==null?void 0:Y.style)??""});const ie=ee.map(([_e,et])=>{const ze=i.get(_e)||[];return{barcode:_e,size:et[2],pur:ze[0]??"",mrp:ze[1]??"",rate:ze[2]??"",wp:ze[3]??"",locked:et[5]===1}});g(ie);const xe={};["pur","mrp","rate","wp"].forEach(_e=>{xe[_e]=ie.length&&ie.every(et=>String(et[_e])===String(ie[0][_e]))?ie[0][_e]:""}),U(xe),v(((ne=s.data)==null?void 0:ne.custom)||{}),T(((De=s.data)==null?void 0:De.colour)||"")},[i,s.loaded]);const S=(ee,le)=>g(m.map((ie,xe)=>xe===ee?{...ie,...le}:ie)),R=ee=>le=>d({...u,[ee]:le.target.value});async function C(ee){if(ee){K("photo"),w(null);try{await H_(n,ee)}catch(le){w(le)}K("")}}async function b(){K("save"),w(null);try{const ee=m.map(le=>{const ie={...le};for(const xe of Object.keys(F))F[xe]&&String(N[xe]).trim()!==""&&(ie[xe]=N[xe]);return ie});await zS({gid:n,design:u,rows:ee,custom:_,colour:x.trim(),existing:r.map,existingPrices:i}),await r.reload(),t()}catch(ee){w(ee),K("")}}const Ne=i&&s.loaded&&I.current;return f.jsx("div",{className:"fixed inset-0 z-40 bg-black/50 flex items-start justify-center p-2 sm:p-6 overflow-auto print:hidden",children:f.jsxs("div",{className:"bg-white rounded-2xl w-full max-w-4xl p-4 my-2",children:[f.jsxs("div",{className:"flex items-start justify-between gap-2 mb-3",children:[f.jsx("h2",{className:"text-lg font-semibold",children:"Item details"}),f.jsx("button",{className:fe,onClick:t,disabled:V==="save",children:"Close"})]}),Ne?f.jsxs(f.Fragment,{children:[f.jsxs("div",{className:"flex flex-col sm:flex-row gap-4",children:[f.jsxs("div",{className:"sm:w-56 shrink-0",children:[(ct=s.data)!=null&&ct.imageUrl||(ke=s.data)!=null&&ke.tiny?f.jsx("img",{src:s.data.imageUrl||s.data.tiny,alt:"",className:"w-full rounded-xl bg-slate-100 object-cover"}):f.jsx("div",{className:"w-full aspect-square rounded-xl bg-slate-100 text-slate-400 text-sm flex items-center justify-center",children:"no photo"}),f.jsxs("label",{className:`${fe} mt-2 block text-center cursor-pointer`,children:[V==="photo"?"Uploading…":"Change photo",f.jsx("input",{type:"file",accept:"image/*",capture:"environment",className:"hidden",disabled:!!V,onChange:ee=>{C(ee.target.files[0]),ee.target.value=""}})]})]}),f.jsxs("div",{className:"flex-1 grid gap-2 sm:grid-cols-3 content-start",children:[f.jsxs("label",{className:"text-sm",children:["Item name",f.jsx("input",{className:de,value:u.name,onChange:R("name")})]}),f.jsxs("label",{className:"text-sm",children:["Brand",f.jsx("input",{className:de,value:u.brand,onChange:R("brand")})]}),f.jsxs("label",{className:"text-sm",children:["Style",f.jsx("input",{className:de,value:u.style,onChange:R("style")})]}),f.jsxs("label",{className:"text-sm",children:["Colour ",f.jsx(no,{label:x}),f.jsx("input",{className:de,list:"colour-names",placeholder:"found from the photo",value:x,onChange:ee=>T(ee.target.value)}),f.jsx("datalist",{id:"colour-names",children:Gu.map(ee=>f.jsx("option",{value:ee},ee))})]}),c.map(ee=>f.jsxs("label",{className:"text-sm",children:[ee.label,ee.type==="dropdown"?f.jsxs("select",{className:de,value:_[ee.key]??"",onChange:le=>v({..._,[ee.key]:le.target.value}),children:[f.jsx("option",{value:"",children:"-"}),ee.options.map(le=>f.jsx("option",{children:le},le))]}):f.jsx("input",{className:de,type:ee.type==="number"?"number":"text",value:_[ee.key]??"",onChange:le=>v({..._,[ee.key]:le.target.value})})]},ee.key)),f.jsx("p",{className:"text-xs text-slate-500 sm:col-span-3",children:"Changing name, brand or style renames the design; the photo moves with it. Edited barcodes are locked against the Excel import."})]})]}),f.jsxs("div",{className:"mt-4 rounded-xl bg-slate-50 p-3",children:[f.jsxs("p",{className:"text-sm font-medium mb-1",children:["Prices for all ",m.length," size(s)"]}),f.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:[["pur","Pur.P."],["mrp","MRP"],["rate","Rate"],["wp","WP"]].map(([ee,le])=>f.jsxs("label",{className:"text-sm",children:[le,f.jsx("input",{className:de,inputMode:"decimal",value:N[ee],placeholder:m.length>1&&N[ee]===""?"sizes differ":"",onChange:ie=>{U({...N,[ee]:ie.target.value}),O({...F,[ee]:!0})}})]},ee))}),f.jsx("p",{className:"text-xs text-slate-500 mt-1",children:"A value typed here is applied to every size. Leave a box empty to keep each size as it is."})]}),f.jsxs("details",{className:"mt-3",children:[f.jsx("summary",{className:"text-sm cursor-pointer text-slate-700",children:"Prices per size"}),f.jsx("div",{className:"overflow-x-auto mt-2",children:f.jsxs("table",{className:"w-full text-sm",children:[f.jsx("thead",{children:f.jsxs("tr",{className:"text-left text-slate-500",children:[f.jsx("th",{className:"p-1",children:"Barcode"}),f.jsx("th",{className:"p-1",children:"Size"}),f.jsx("th",{className:"p-1",children:"Pur.P."}),f.jsx("th",{className:"p-1",children:"MRP"}),f.jsx("th",{className:"p-1",children:"Rate"}),f.jsx("th",{className:"p-1",children:"WP"}),e&&f.jsx("th",{className:"p-1",children:"Counted"})]})}),f.jsxs("tbody",{children:[m.map((ee,le)=>f.jsxs("tr",{className:"border-t border-slate-100",children:[f.jsxs("td",{className:"p-1 font-mono text-xs whitespace-nowrap",children:[ee.barcode," ",ee.locked&&f.jsx(Wt,{tone:"amber",children:"locked"})]}),f.jsx("td",{className:"p-1",children:f.jsx("input",{className:`${de} !w-20 !py-1`,value:ee.size,onChange:ie=>S(le,{size:ie.target.value})})}),["pur","mrp","rate","wp"].map(ie=>f.jsx("td",{className:"p-1",children:f.jsx("input",{className:`${de} !w-24 !py-1`,inputMode:"decimal",value:ee[ie],onChange:xe=>S(le,{[ie]:xe.target.value})})},ie)),e&&f.jsx("td",{className:"p-1 text-xs",children:e.get(ee.barcode)||"–"})]},ee.barcode)),!m.length&&f.jsx("tr",{children:f.jsx("td",{colSpan:7,className:"p-2 text-slate-500",children:"No catalog items for this design. If staff added it while scanning, apply it on the Import page first."})})]})]})})]})]}):f.jsx("p",{className:"text-sm text-slate-500",children:"Loading…"}),f.jsx(xn,{e:A}),f.jsxs("div",{className:"flex gap-2 mt-4",children:[f.jsx("button",{className:Qe,onClick:b,disabled:!Ne||!!V,children:V==="save"?"Saving…":"Save changes"}),f.jsx("button",{className:fe,onClick:t,disabled:V==="save",children:"Cancel"})]})]})})}function eR({cat:n}){var c;const e=localStorage.getItem("sid")||"",[t,r]=E.useState(null);E.useEffect(()=>{if(e)return Lt(Ie(z,"sessions",e,"stats"),l=>{let u=null;l.forEach(d=>{var _,v;const m=d.data(),g=(v=(_=m.lastAt)==null?void 0:_.toMillis)==null?void 0:v.call(_);m.lastBarcode&&g&&(!u||g>u.t)&&(u={t:g,barcode:m.lastBarcode})}),r(u)},()=>{})},[e]);const s=t&&n.map.get(t.barcode),i=Ku(s==null?void 0:s[4]);if(!s||!i.loaded)return null;const o=!!((c=i.data)!=null&&c.imageUrl);return f.jsxs("div",{className:`rounded-lg px-3 py-2 text-sm border ${o?"bg-green-50 border-green-300 text-green-800":"bg-amber-50 border-amber-300 text-amber-800"}`,children:["Last scanned: ",f.jsx("b",{children:s[0]}),s[1]?` · ${s[1]}`:""," — ",o?"photo already added ✓":"needs a photo ↓"]})}const tR=/fabric/i;function nR(){var Rn,L,$;const n=Ms(),{role:e,user:t,name:r}=ir(),[s,i]=E.useState("flagged"),[o,c]=E.useState([]),[l,u]=E.useState(null),[d,m]=E.useState(""),[g,_]=E.useState([]),[v,x]=E.useState(new Map),[T,N]=E.useState(new Map),[U,F]=E.useState(""),[O,V]=E.useState({colour:"",custom:{},rate:""}),[K,A]=E.useState(!1),[w,I]=E.useState(""),R=((Rn=U_().list.find(P=>P.id===localStorage.getItem("loc")))==null?void 0:Rn.name)||"",[C,b]=E.useState(!0),[Ne,ct]=E.useState(!1),ke=localStorage.getItem("sid")||"",ee=localStorage.getItem("loc")||"",[le,ie]=E.useState(null);E.useEffect(()=>{if(!C||!ke||!ee){ie(null);return}return Lt(at(Ie(z,"sessions",ke,"counts"),Nt("locationId","==",ee)),P=>{const q=new Set;P.forEach(se=>{var ae;const oe=se.data();if(oe.qty>0){const ve=n.map.get(oe.barcode)||((ae=n.news)==null?void 0:ae.get(oe.barcode));ve!=null&&ve[4]&&q.add(ve[4])}}),ie(q)},()=>ie(null))},[C,ke,ee,n.map,n.news]);const[xe,Jt]=E.useState({}),Ze=E.useRef(new Set),H=E.useRef({}),Y=E.useRef({}),ne=E.useRef({}),De=E.useMemo(()=>Wu(n.map),[n.map]);E.useEffect(()=>{Xe(J(z,"settings","customFields")).then(P=>{var q;return _(((q=P.data())==null?void 0:q.fields)||[])}).catch(()=>{})},[]);const[_e,et]=E.useState("Rates: loading…");E.useEffect(()=>{let P=!0;return(async()=>{const q=new Map(await n.loadRates(!0));if(e==="admin")for(const[se,oe]of await n.loadPrices())typeof oe[2]=="number"&&q.set(se,oe[2]);P&&(x(q),et(`Rates loaded: ${q.size}${q.size?"":" (none published yet)"}`))})().catch(q=>{P&&et(`Rates could not be read: ${q.code||""} ${q.message||q}`)}),()=>{P=!1}},[n.map,e]),E.useEffect(()=>Lt(Ie(z,"rateEdits"),P=>{const q=new Map;P.forEach(se=>q.set(se.id,se.data())),N(q)},()=>{}),[]),E.useEffect(()=>{const P=Ie(z,"groups"),q=s==="flagged"?at(P,Nt("needsPhoto","==",!0),ga(300)):at(P,Nt("imageUrl","==",""),ga(1e3));return Lt(q,se=>c(se.docs.map(oe=>({id:oe.id,...oe.data()})).sort((oe,ae)=>{var ve,it,St,he;return(((it=(ve=ae.lastScanned)==null?void 0:ve.toMillis)==null?void 0:it.call(ve))??9e15)-(((he=(St=oe.lastScanned)==null?void 0:St.toMillis)==null?void 0:he.call(St))??9e15)})),u)},[s]);const[ze,dt]=E.useState(null);E.useEffect(()=>{if(!ke){dt(null);return}return Lt(Ie(z,"sessions",ke,"counts"),P=>{const q=new Set;P.forEach(se=>{var ae;const oe=se.data();if(oe.qty>0){const ve=n.map.get(oe.barcode)||((ae=n.news)==null?void 0:ae.get(oe.barcode));ve!=null&&ve[4]&&q.add(ve[4])}}),dt(q)},()=>dt(null))},[ke,n.map,n.news]);const[Dt,An]=E.useState([]),or=o.map(P=>P.id).join("|"),ar=ze?[...ze].sort().join("|"):"";E.useEffect(()=>{if(s!=="flagged"||!ze){An([]);return}const P=new Set(o.map(oe=>oe.id)),q=[...ze].filter(oe=>!P.has(oe));let se=!0;return(async()=>{const oe=[];for(let ae=0;ae<q.length;ae+=30)(await Ut(at(Ie(z,"groups"),Nt(Tx(),"in",q.slice(ae,ae+30))))).forEach(it=>{it.data().imageUrl||oe.push({id:it.id,...it.data()})});se&&An(oe)})().catch(()=>{}),()=>{se=!1}},[s,or,ar]);const tt=E.useMemo(()=>{let P=s==="flagged"?[...o,...Dt.filter(q=>!o.some(se=>se.id===q.id))]:o;return s==="flagged"&&ze&&!Ne&&(P=P.filter(q=>ze.has(q.id)||Ze.current.has(q.id))),s==="flagged"&&(P=P.filter(q=>!q.imageUrl||Ze.current.has(q.id))),s==="flagged"&&C&&le&&(P=P.filter(q=>le.has(q.id))),s==="all"&&(P=P.filter(q=>q.lastScanned)),P},[o,Dt,s,C,le,xe,ze,Ne]),Me=tt.find(P=>P.id===U)||tt[0],cr=Me==null?void 0:Me.id;E.useEffect(()=>{ne.current={},A(!1),V({colour:(Me==null?void 0:Me.colour)||"",custom:{...(Me==null?void 0:Me.custom)||{}},rate:""})},[cr]);const lr=Me?((L=T.get(Me.id))==null?void 0:L.rate)??(($=Gf(De.get(Me.id),v))==null?void 0:$[0]):void 0;E.useEffect(()=>{lr!==void 0&&!ne.current.rate&&V(P=>({...P,rate:String(lr)}))},[cr,lr]),E.useEffect(()=>{Me&&!ne.current.colour&&V(P=>({...P,colour:Me.colour||""}))},[Me==null?void 0:Me.colour]);const an=P=>`${P.brand} · ${P.itemName}${P.style?" · "+P.style:""}`,Vt=g.find(P=>tR.test(P.label)),ur=(P,q=O)=>[!P.imageUrl&&"photo",!q.colour.trim()&&"colour",Vt&&!String(q.custom[Vt.key]??"").trim()&&Vt.label].filter(Boolean),cn=(P,q)=>Jt(se=>{const oe={...se};return q?oe[P]=q:delete oe[P],oe});async function ln(P,q){if(q){H.current[P.id]=q,Y.current[P.id]=an(P),Ze.current.add(P.id),m("photo"),u(null),cn(P.id,"up");try{const{done:se}=await W_(P.id,q,{colourSrc:P.colourSrc});m(""),se.then(()=>{cn(P.id),delete H.current[P.id]}).catch(()=>cn(P.id,"fail"))}catch(se){u(se),m(""),cn(P.id,"fail")}}}async function Sn(P,q){if(e==="admin"){const se=await n.loadPrices();await GS({edits:[{gid:P.id,rate:q}],existing:n.map,existingPrices:se}),await n.reload()}else await He(J(z,"rateEdits",P.id),{rate:q,uid:t.uid,by:r||"",label:an(P),at:ht()}),Re("rate.propose",`${P.id}=${q}`)}async function hr(){var oe;const P=Me;if(A(!0),u(null),ur(P).length)return;const q=ne.current.rate?O.rate.trim().replace(/,/g,""):"",se=Number(q);if(q!==""&&(!Number.isFinite(se)||se<0)){u(new Error("Enter a valid Rate, or leave it empty."));return}m("save");try{const ae={custom:O.custom,checked:!0,needsPhoto:!1},ve=O.colour.trim();ve!==(P.colour||"")&&(ae.colour=ve,ae.colourSrc="manual");const it=tt.findIndex(he=>he.id===P.id),St=((oe=tt[it+1]||tt[it-1])==null?void 0:oe.id)||"";if(await He(J(z,"groups",P.id),ae,{merge:!0}),F(St),Re("design.check",P.id),m(""),q!==""){m("rate");try{await Sn(P,se)}catch(he){u(new Error(`Rate for "${an(P)}" was not saved: ${he.message||he}`))}}}catch(ae){u(ae)}m("")}const Fe=Object.keys(xe).filter(P=>xe[P]==="fail"&&H.current[P]),Ge=(P,q)=>V(se=>({...se,custom:{...se.custom,[P]:q}})),un=P=>{var q;return[["photo",P.imageUrl||P.tiny],["colour",P.colour],...Vt?[[Vt.label,(q=P.custom)==null?void 0:q[Vt.key]]]:[]]};return f.jsxs("div",{className:"space-y-3",children:[f.jsxs("div",{className:"flex gap-2 items-center flex-wrap",children:[[["flagged","To check"],["all","No photo yet"]].map(([P,q])=>f.jsx("button",{onClick:()=>{i(P),F("")},className:`px-3 py-1.5 rounded-full text-sm ${s===P?"bg-slate-900 text-white":"bg-white border border-slate-300"}`,children:q},P)),f.jsxs("span",{className:"text-sm text-slate-500",children:[tt.length," design",tt.length===1?"":"s",s==="flagged"&&C&&le?` at ${R}`:""]}),s==="flagged"&&ke&&f.jsx("button",{onClick:()=>ct(P=>!P),className:"text-sm underline text-slate-600",children:Ne?"Only this session":"Show all designs"}),s==="flagged"&&R&&ke&&f.jsx("button",{onClick:()=>b(P=>!P),className:"text-sm underline text-slate-600",children:C?"Show all locations":`Only ${R}`})]}),f.jsx("p",{className:"text-sm text-slate-600",children:"New designs appear here when scanned. Check the details, add the photo, then press Save and next. One photo is shared by every size."}),f.jsx("p",{className:`text-xs ${_e.includes("not be read")||_e.includes("none")?"text-red-600":"text-slate-400"}`,children:_e}),f.jsx(eR,{cat:n}),f.jsx(xn,{e:l}),d==="rate"&&f.jsx("p",{className:"text-sm text-amber-700",children:"Saving the Rate… you can keep working."}),Fe.length>0&&f.jsxs(Ke,{className:"!p-3 border-red-300 bg-red-50",children:[f.jsx("p",{className:"text-sm font-medium text-red-700",children:"Photo upload failed:"}),Fe.map(P=>f.jsxs("div",{className:"flex items-center gap-2 mt-1 text-sm",children:[f.jsx("span",{className:"flex-1",children:Y.current[P]||P}),f.jsx("button",{className:Qe,onClick:()=>ln({id:P,brand:"",itemName:Y.current[P]||P,style:""},H.current[P]),children:"Retry upload"})]},P))]}),f.jsxs("ul",{className:"space-y-2",children:[tt.map(P=>{const q=[...new Set(n.sizesOf(P.id))],se=P.id===cr,oe=LS(Gf(De.get(P.id),v)),ae=T.get(P.id);if(!se)return f.jsxs(Ke,{className:"!p-3 flex items-center gap-3",children:[P.tiny?f.jsx("img",{src:P.tiny,alt:"",className:"w-12 h-12 rounded-lg object-cover shrink-0"}):f.jsx("div",{className:"w-12 h-12 rounded-lg bg-slate-100 shrink-0"}),f.jsxs("div",{className:"min-w-0 flex-1",children:[f.jsx("div",{className:"font-medium leading-tight",children:P.itemName}),f.jsxs("div",{className:"text-xs text-slate-600",children:[P.brand,P.style?` · ${P.style}`:"",q.length?` · ${q.join(", ")}`:""]}),f.jsx("div",{className:"flex gap-1 mt-0.5 flex-wrap",children:un(P).map(([he,wt])=>f.jsxs(Wt,{tone:wt?"green":"amber",children:[wt?"✓":"–"," ",he]},he))})]}),f.jsx("button",{className:fe,onClick:()=>F(P.id),children:"Open"})]},P.id);const ve=K?ur(P):[],it=he=>ve.includes(he)?"ring-2 ring-red-400":"",St=P.imageUrl||P.thumbUrl||P.tiny;return f.jsxs(Ke,{className:"!p-3 border-slate-900",children:[f.jsxs("div",{className:"flex gap-3",children:[f.jsxs("div",{className:"w-32 shrink-0",children:[St?f.jsx("img",{src:St,alt:"",className:"w-32 h-32 rounded-xl object-cover bg-slate-100"}):f.jsx("div",{className:`w-32 h-32 rounded-xl bg-slate-100 text-slate-400 text-sm flex items-center justify-center ${it("photo")}`,children:"no photo"}),f.jsxs("label",{className:`${St?fe:Qe} mt-2 block text-center cursor-pointer`,children:[d==="photo"?"Preparing…":St?"Retake":"Take photo",f.jsx("input",{type:"file",accept:"image/*",capture:"environment",className:"hidden",disabled:!!d,onChange:he=>{ln(P,he.target.files[0]),he.target.value=""}})]}),!P.imageUrl&&P.tiny&&(xe[P.id]==="up"?f.jsx("div",{className:"text-xs text-amber-700 mt-1 text-center",children:"Saving photo…"}):f.jsx("div",{className:"text-xs text-red-600 mt-1 text-center",children:"Photo not saved. Tap Retake."}))]}),f.jsxs("div",{className:"min-w-0 flex-1",children:[f.jsx("div",{className:"font-semibold text-lg leading-tight",children:P.itemName}),f.jsxs("div",{className:"text-sm text-slate-600",children:[P.brand,P.style?` · ${P.style}`:""]}),f.jsxs("div",{className:"text-xs text-slate-500",children:[q.length?`Sizes: ${q.join(", ")}`:"",P.lastLoc?` · at ${P.lastLoc}`:""]}),e==="admin"&&f.jsx("button",{className:"text-xs text-blue-700 underline",onClick:()=>I(P.id),children:"Edit name, brand, style or prices…"})]})]}),f.jsxs("div",{className:"grid gap-2 sm:grid-cols-2 mt-3",children:[f.jsxs("label",{className:"text-sm",children:["Rate (all sizes) ",f.jsxs("span",{className:"text-slate-500",children:["was ",oe]}),oe.includes("–")&&f.jsx("span",{className:"text-xs text-amber-700",children:" (sizes differ: saving sets all sizes to the box value)"}),ae&&f.jsxs(f.Fragment,{children:[" ",f.jsxs(Wt,{tone:"amber",children:["pending ",Go(ae.rate),ae.by?` by ${ae.by}`:""]})]}),f.jsx("input",{className:de,inputMode:"decimal",placeholder:"Rate",value:O.rate,onChange:he=>{ne.current.rate=!0,V({...O,rate:he.target.value})}})]}),f.jsxs("label",{className:"text-sm",children:["Colour ",f.jsx(no,{label:O.colour}),f.jsx("input",{className:`${de} ${it("colour")}`,list:"colour-names",placeholder:"from the photo, or type",value:O.colour,onChange:he=>{ne.current.colour=!0,V({...O,colour:he.target.value})}}),f.jsx("datalist",{id:"colour-names",children:Gu.map(he=>f.jsx("option",{value:he},he))})]}),g.map(he=>f.jsxs("label",{className:"text-sm",children:[he.label,he.type==="dropdown"?f.jsxs("select",{className:`${de} ${it(he.label)}`,value:O.custom[he.key]??"",onChange:wt=>Ge(he.key,wt.target.value),children:[f.jsx("option",{value:"",children:"-"}),he.options.map(wt=>f.jsx("option",{children:wt},wt))]}):f.jsx("input",{className:`${de} ${it(he.label)}`,type:he.type==="number"?"number":"text",value:O.custom[he.key]??"",onChange:wt=>Ge(he.key,wt.target.value)})]},he.key))]}),ve.length>0&&f.jsxs("p",{className:"text-sm text-red-600 mt-2",children:["Still needed: ",ve.map(he=>he==="photo"?"photo (saved)":he).join(", "),"."]}),f.jsxs("div",{className:"flex gap-2 mt-3",children:[f.jsx("button",{className:Qe,disabled:d==="save"||d==="photo"||xe[P.id]==="up",onClick:hr,children:d==="save"?"Saving…":xe[P.id]==="up"?"Saving photo…":"Save and next"}),tt.length>1&&f.jsx("button",{className:fe,onClick:()=>F((tt[tt.findIndex(he=>he.id===P.id)+1]||tt[0]).id),children:"Skip"})]})]},P.id)}),!tt.length&&f.jsx("p",{className:"text-sm text-slate-500",children:"Nothing waiting. 🎉 New designs will appear here when they are scanned."})]}),w&&f.jsx(Y_,{gid:w,onClose:()=>I("")})]})}const rR={notStarted:"slate",inProgress:"amber",done:"green"};function sR(){const[n,e]=E.useState([]),[t,r]=E.useState(""),[s,i]=E.useState(null),[o,c]=E.useState(null);E.useEffect(()=>Lt(at(Ie(z,"locations"),Zi("sortOrder")),v=>e(v.docs.map(x=>({id:x.id,...x.data()}))),c),[]);const l=v=>async(...x)=>{try{c(null),await v(...x)}catch(T){c(T)}},u=l(async()=>{t.trim()&&(await qa(Ie(z,"locations"),{name:t.trim(),active:!0,sortOrder:Date.now(),status:"notStarted",claimedBy:""}),Re("location.add",t.trim()),r(""))}),d=l(async()=>{s.name.trim()&&(await Kt(J(z,"locations",s.id),{name:s.name.trim()}),Re("location.rename",s.name.trim()),i(null))}),m=l(v=>Kt(J(z,"locations",v.id),{active:!v.active})),g=l(async v=>{window.confirm(`Reset status of "${v.name}" to not started?`)&&(await Kt(J(z,"locations",v.id),{status:"notStarted",claimedBy:""}),Re("location.reset",v.name))}),_=l(async(v,x)=>{const T=n[v],N=n[x];if(!N)return;const U=zr(z);U.update(J(z,"locations",T.id),{sortOrder:N.sortOrder}),U.update(J(z,"locations",N.id),{sortOrder:T.sortOrder}),await U.commit()});return f.jsxs(Ke,{children:[f.jsx("h2",{className:"text-lg font-semibold mb-3",children:"Locations"}),f.jsxs("form",{className:"flex gap-2 mb-4",onSubmit:v=>{v.preventDefault(),u()},children:[f.jsx("input",{className:de,placeholder:"New location (e.g. Rack A, Godown)",value:t,onChange:v=>r(v.target.value)}),f.jsx("button",{className:Qe,children:"Add"})]}),f.jsxs("ul",{className:"divide-y divide-slate-100",children:[n.map((v,x)=>f.jsx("li",{className:"py-2 flex items-center gap-2 flex-wrap",children:(s==null?void 0:s.id)===v.id?f.jsxs(f.Fragment,{children:[f.jsx("input",{className:`${de} max-w-xs`,value:s.name,onChange:T=>i({...s,name:T.target.value})}),f.jsx("button",{className:Qe,onClick:d,children:"Save"}),f.jsx("button",{className:fe,onClick:()=>i(null),children:"Cancel"})]}):f.jsxs(f.Fragment,{children:[f.jsx("span",{className:`font-medium ${v.active?"":"text-slate-400 line-through"}`,children:v.name}),f.jsxs(Wt,{tone:rR[v.status],children:[v.status,v.claimedBy?` · ${v.claimedBy}`:""]}),f.jsxs("span",{className:"ml-auto flex gap-1",children:[f.jsx("button",{className:fe,onClick:()=>_(x,x-1),disabled:x===0,children:"↑"}),f.jsx("button",{className:fe,onClick:()=>_(x,x+1),disabled:x===n.length-1,children:"↓"}),f.jsx("button",{className:fe,onClick:()=>i({id:v.id,name:v.name}),children:"Rename"}),f.jsx("button",{className:fe,onClick:()=>g(v),children:"Reset"}),f.jsx("button",{className:fe,onClick:()=>m(v),children:v.active?"Disable":"Enable"})]})]})},v.id)),!n.length&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No locations yet."})]}),f.jsx(xn,{e:o})]})}async function iR(n){const e="counts:"+n,t=await D_(e)||{last:0,docs:{}},r=Ie(z,"sessions",n,"counts"),s=await Ut(t.last?at(r,Nt("u",">=",Oe.fromMillis(t.last))):r);let i=t.last;return s.forEach(o=>{var u,d;const c=o.data();t.docs[o.id]=[c.barcode,c.locationId,c.qty||0];const l=((d=(u=c.u)==null?void 0:u.toMillis)==null?void 0:d.call(u))||0;l>i&&(i=l)}),t.last=i,await V_(e,t),Object.values(t.docs).map(([o,c,l])=>({barcode:o,locationId:c,qty:l})).filter(o=>o.qty>0)}const oR=n=>n!=null&&n.toDate?n.toDate().toLocaleString("en-IN"):"";function aR(){const[n,e]=E.useState([]),[t,r]=E.useState(""),[s,i]=E.useState(null),o=Ms();E.useEffect(()=>Lt(at(Ie(z,"sessions"),Zi("createdAt","desc")),m=>e(m.docs.map(g=>({id:g.id,...g.data()}))),i),[]);const c=m=>async(...g)=>{try{i(null),await m(...g)}catch(_){i(_)}},l=c(async()=>{t.trim()&&(await qa(Ie(z,"sessions"),{name:t.trim(),status:"open",createdAt:ht(),closedAt:null,totals:null}),Re("session.create",t.trim()),r(""))}),u=c(async m=>{if(!window.confirm(`Close "${m.name}"? Nobody can scan into it afterwards.`))return;await Kt(J(z,"sessions",m.id),{status:"closed",closedAt:ht()}),Re("session.close",m.name);const[g,_]=await Promise.all([iR(m.id),o.loadPrices()]),v=ZS(YS(g,{lookup:o.lookup,prices:_,locName:()=>""}));await Kt(J(z,"sessions",m.id),{totals:v})}),d=c(async m=>{window.confirm(`Reopen "${m.name}"?`)&&(await Kt(J(z,"sessions",m.id),{status:"open",closedAt:null}),Re("session.reopen",m.name))});return f.jsxs(Ke,{children:[f.jsx("h2",{className:"text-lg font-semibold mb-3",children:"Stock-take sessions"}),f.jsx("p",{className:"text-sm text-slate-600 mb-3",children:"One session can cover many locations. Staff can only scan into open sessions."}),f.jsxs("form",{className:"flex gap-2 mb-4",onSubmit:m=>{m.preventDefault(),l()},children:[f.jsx("input",{className:de,placeholder:"New session (e.g. Dec 2026 full count)",value:t,onChange:m=>r(m.target.value)}),f.jsx("button",{className:Qe,children:"Create"})]}),f.jsxs("ul",{className:"divide-y divide-slate-100",children:[n.map(m=>f.jsxs("li",{className:"py-2 flex items-center gap-2 flex-wrap",children:[f.jsx("span",{className:"font-medium",children:m.name}),f.jsx(Wt,{tone:m.status==="open"?"green":"slate",children:m.status}),f.jsx("span",{className:"text-xs text-slate-500",children:oR(m.createdAt)}),m.totals&&f.jsxs("span",{className:"text-xs text-slate-600",children:[m.totals.pieces," pcs · ₹",Math.round(m.totals.cost).toLocaleString("en-IN")]}),f.jsx("span",{className:"ml-auto",children:m.status==="open"?f.jsx("button",{className:fe,onClick:()=>u(m),children:"Close"}):f.jsx("button",{className:fe,onClick:()=>d(m),children:"Reopen"})})]},m.id)),!n.length&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No sessions yet."})]}),f.jsx(xn,{e:s})]})}const Qf=J(z,"settings","customFields"),Jf=8;function cR(){const[n,e]=E.useState([]),[t,r]=E.useState(null),[s,i]=E.useState(!1);E.useEffect(()=>{Xe(Qf).then(d=>{var m;return e(((m=d.data())==null?void 0:m.fields)||[])}).catch(r)},[]);const o=(d,m)=>{i(!1),e(n.map((g,_)=>_===d?{...g,...m}:g))},c=()=>{i(!1),e([...n,{label:"",type:"text",scope:"group",options:""}])},l=d=>{i(!1),e(n.filter((m,g)=>g!==d))},u=async()=>{try{r(null);const d=n.filter(g=>g.label.trim()).map(g=>({key:wl(g.label).replace(/-/g,"_"),label:g.label.trim(),type:g.type,scope:"group",options:g.type==="dropdown"?String(g.options).split(",").map(_=>_.trim()).filter(Boolean):[]})),m=d.map(g=>g.key);if(new Set(m).size!==m.length)throw new Error("Two fields have the same name.");await He(Qf,{fields:d}),Re("fields.save",d.map(g=>g.label).join(", ")),e(d.map(g=>({...g,options:g.options.join(", ")}))),i(!0)}catch(d){r(d)}};return f.jsxs(Ke,{children:[f.jsx("h2",{className:"text-lg font-semibold",children:"Custom fields"}),f.jsxs("p",{className:"text-sm text-slate-600 mb-3",children:["Up to ",Jf,". Values are shared by all sizes of a design and are filled in under Setup > Designs."]}),f.jsxs("div",{className:"space-y-2",children:[n.map((d,m)=>f.jsxs("div",{className:"flex gap-2 flex-wrap items-center",children:[f.jsx("input",{className:`${de} max-w-[11rem]`,placeholder:"Label",value:d.label,onChange:g=>o(m,{label:g.target.value})}),f.jsxs("select",{className:`${de} max-w-[8rem]`,value:d.type,onChange:g=>o(m,{type:g.target.value}),children:[f.jsx("option",{value:"text",children:"Text"}),f.jsx("option",{value:"number",children:"Number"}),f.jsx("option",{value:"dropdown",children:"Dropdown"})]}),d.type==="dropdown"&&f.jsx("input",{className:`${de} max-w-xs`,placeholder:"Options, comma separated",value:d.options,onChange:g=>o(m,{options:g.target.value})}),f.jsx("button",{className:vl,onClick:()=>l(m),children:"Remove"})]},m)),!n.length&&f.jsx("p",{className:"text-sm text-slate-500",children:"No custom fields yet."})]}),f.jsxs("div",{className:"flex gap-2 mt-4 items-center",children:[f.jsx("button",{className:fe,onClick:c,disabled:n.length>=Jf,children:"Add field"}),f.jsx("button",{className:Qe,onClick:u,children:"Save"}),s&&f.jsx("span",{className:"text-sm text-green-700",children:"Saved"})]}),f.jsx(xn,{e:t})]})}const Ko=J(z,"meta","staffList"),Po=async()=>{var n;return((n=(await Xe(Ko)).data())==null?void 0:n.list)||[]};async function Yf(n,e,t){const r=Qw().find(o=>o.name==="sec")||Al(S_,"sec"),s=cp(r),i=await eE(s,P_(n,e),t);return await ii(s),i.user.uid}const Xf=n=>/^\d{6}$/.test(n||"");function lR(){const[n,e]=E.useState([]),[t,r]=E.useState(""),[s,i]=E.useState(""),[o,c]=E.useState(!1),[l,u]=E.useState(null),d=()=>Po().then(e).catch(u);E.useEffect(()=>{d()},[]);const m=async x=>{c(!0),u(null);try{await x(),await d()}catch(T){u(T.code==="auth/email-already-in-use"?new Error("That staff login already exists."):T)}c(!1)},g=()=>m(async()=>{if(!t.trim()||!Xf(s))throw new Error("Enter a name and a 6-digit PIN.");const x=await Po();let T=wl(t)||"staff",N=1;for(;x.some(F=>F.id===T);)T=`${wl(t)}-${++N}`;const U=await Yf(T,1,s);await He(J(z,"staff",U),{name:t.trim(),id:T,ver:1,active:!0,createdAt:ht()}),await He(Ko,{list:[...x,{id:T,name:t.trim(),ver:1,uid:U,active:!0}]}),Re("staff.add",t.trim()),r(""),i("")}),_=x=>m(async()=>{const T=await Po();await Kt(J(z,"staff",x.uid),{active:!x.active}),await He(Ko,{list:T.map(N=>N.uid===x.uid?{...N,active:!N.active}:N)}),Re(x.active?"staff.disable":"staff.enable",x.name)}),v=x=>m(async()=>{const T=window.prompt(`New 6-digit PIN for ${x.name}`);if(T===null)return;if(!Xf(T))throw new Error("PIN must be exactly 6 digits.");const N=await Po(),U=x.ver+1,F=await Yf(x.id,U,T);await Kt(J(z,"staff",x.uid),{active:!1}),await He(J(z,"staff",F),{name:x.name,id:x.id,ver:U,active:!0,createdAt:ht()}),await He(Ko,{list:N.map(O=>O.id===x.id?{...O,ver:U,uid:F,active:!0}:O)}),Re("staff.resetPin",x.name)});return f.jsxs(Ke,{children:[f.jsx("h2",{className:"text-lg font-semibold mb-3",children:"Staff"}),f.jsxs("form",{className:"flex gap-2 mb-4 flex-wrap",onSubmit:x=>{x.preventDefault(),g()},children:[f.jsx("input",{className:`${de} max-w-xs`,placeholder:"Name",value:t,onChange:x=>r(x.target.value)}),f.jsx("input",{className:`${de} max-w-[10rem]`,inputMode:"numeric",maxLength:6,placeholder:"6-digit PIN",value:s,onChange:x=>i(x.target.value.replace(/\D/g,""))}),f.jsx("button",{className:Qe,disabled:o,children:"Add staff"})]}),f.jsxs("ul",{className:"divide-y divide-slate-100",children:[n.map(x=>f.jsxs("li",{className:"py-2 flex items-center gap-2 flex-wrap",children:[f.jsx("span",{className:`font-medium ${x.active?"":"text-slate-400 line-through"}`,children:x.name}),f.jsx(Wt,{tone:x.active?"green":"slate",children:x.active?"active":"disabled"}),f.jsxs("span",{className:"ml-auto flex gap-1",children:[f.jsx("button",{className:fe,disabled:o,onClick:()=>v(x),children:"Reset PIN"}),f.jsx("button",{className:fe,disabled:o,onClick:()=>_(x),children:x.active?"Disable":"Enable"})]})]},x.id)),!n.length&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No staff yet."})]}),f.jsx(xn,{e:l})]})}function uR(){const[n,e]=E.useState([]),[t,r]=E.useState(null);return E.useEffect(()=>Lt(at(Ie(z,"auditLog"),Zi("at","desc"),ga(100)),s=>e(s.docs.map(i=>({id:i.id,...i.data()}))),r),[]),f.jsxs(Ke,{children:[f.jsxs("h2",{className:"text-lg font-semibold mb-3",children:["Audit log ",f.jsx("span",{className:"text-sm font-normal text-slate-500",children:"(last 100)"})]}),f.jsxs("div",{className:"overflow-x-auto",children:[f.jsxs("table",{className:"w-full text-sm",children:[f.jsx("thead",{children:f.jsxs("tr",{className:"text-left text-slate-500",children:[f.jsx("th",{className:"py-1 pr-3",children:"When"}),f.jsx("th",{className:"pr-3",children:"Who"}),f.jsx("th",{className:"pr-3",children:"Action"}),f.jsx("th",{children:"Details"})]})}),f.jsx("tbody",{children:n.map(s=>{var i;return f.jsxs("tr",{className:"border-t border-slate-100",children:[f.jsx("td",{className:"py-1 pr-3 whitespace-nowrap",children:(i=s.at)!=null&&i.toDate?s.at.toDate().toLocaleString("en-IN"):""}),f.jsx("td",{className:"pr-3",children:s.name}),f.jsx("td",{className:"pr-3 font-mono text-xs",children:s.action}),f.jsx("td",{children:s.details})]},s.id)})})]}),!n.length&&f.jsx("p",{className:"text-sm text-slate-500 py-2",children:"Nothing logged yet."})]}),f.jsx(xn,{e:t})]})}function hR({gid:n,size:e=48}){const t=K_(n),r={width:e,height:e},s=(t==null?void 0:t.thumbUrl)||(t==null?void 0:t.imageUrl)||(t==null?void 0:t.tiny);return s?f.jsx("img",{src:s,alt:"",style:r,className:"rounded-lg object-cover bg-slate-100 shrink-0",loading:"lazy"}):f.jsx("div",{style:r,className:"rounded-lg bg-slate-100 text-slate-400 text-[10px] flex items-center justify-center shrink-0 text-center leading-tight",children:"no photo"})}const Cc=n=>`${n.brand} · ${n.name}${n.style?" · "+n.style:""}`;function dR(){const n=Ms(),[e,t]=E.useState(""),[r,s]=E.useState([]),[i,o]=E.useState(null),[c,l]=E.useState({}),[u,d]=E.useState(null),[m,g]=E.useState(""),[_,v]=E.useState(""),[x,T]=E.useState(null),[N,U]=E.useState(0),[F,O]=E.useState(""),[V,K]=E.useState(null),[A,w]=E.useState("");E.useEffect(()=>{Xe(J(z,"settings","customFields")).then(H=>{var Y;return s(((Y=H.data())==null?void 0:Y.fields)||[])}).catch(()=>{})},[]);const[I,S]=E.useState(new Map);E.useEffect(()=>{n.loadPrices().then(S).catch(()=>{})},[n.status]);const R=E.useMemo(()=>Wu(n.map),[n.map]),C=H=>{const Y=C_(H);return ne=>N_(Y,`${ne.brand} ${ne.name} ${ne.style} ${(V==null?void 0:V.get(ne.gid))||""}`.toLowerCase(),(R.get(ne.gid)||[]).flatMap(De=>(I.get(De)||[]).filter(_e=>typeof _e=="number")))},b=E.useMemo(()=>n.designs.filter(C(e)).filter(H=>!A||(V==null?void 0:V.get(H.gid))===A).slice(0,40),[n.designs,e,A,V,I,R]),Ne=E.useMemo(()=>{const H=new Map;return V==null||V.forEach(Y=>H.set(Y,(H.get(Y)||0)+1)),[...H].sort((Y,ne)=>ne[1]-Y[1])},[V]),ct=E.useMemo(()=>m.trim()?n.designs.filter(C(m)).slice(0,8):[],[n.designs,m,I,R,V]),ke=H=>async(...Y)=>{T(null);try{await H(...Y)}catch(ne){T(ne),v("")}},ee=ke(async()=>{const H=await Ut(at(Ie(z,"groups"),Nt("colour","!=","")));K(new Map(H.docs.map(Y=>[Y.id,Y.data().colour])))}),le=ke(async()=>{if(!window.confirm("Re-detect the colour of every design whose colour was set by the app? Colours typed by hand are not changed."))return;v("redetect");const H=await Ut(at(Ie(z,"groups"),Nt("colourSrc","==","auto"))),Y=[];let ne=0;for(const De of H.docs){const _e=De.data();if(_e.tiny){ne++;try{const et=await(await fetch(_e.tiny)).blob(),ze=await B_(et);let dt="";try{const Dt=$_(ze,80);dt=z_(Dt.data,Dt.w,Dt.h)}finally{ze.cleanup()}dt&&dt!==_e.colour&&Y.push([De.ref,dt])}catch{}}}for(let De=0;De<Y.length;De+=400){const _e=zr(z);Y.slice(De,De+400).forEach(([et,ze])=>_e.set(et,{colour:ze},{merge:!0})),await _e.commit()}Re("colour.redetect",`${Y.length} of ${ne}`),v(""),K(null),window.alert(`${Y.length} of ${ne} design(s) got a new colour name.`)}),ie=ke(async(H,Y)=>{Y&&(v(H),await H_(H,Y),Re("design.photo",H),v(""),U(ne=>ne+1))}),xe=ke(async H=>{var ne;const Y=await Xe(J(z,"groups",H));l(((ne=Y.data())==null?void 0:ne.custom)||{}),o(H)}),Jt=ke(async()=>{await He(J(z,"groups",i),{custom:c},{merge:!0}),G_(i),Re("design.fields",i),o(null)}),Ze=ke(async H=>{if(!window.confirm(`Merge "${u}" into "${H}"? All its barcodes move to the target design.`))return;v("merge");const Y=await qS({src:u,tgt:H,existing:n.map});await n.reload(),d(null),g(""),v(""),U(ne=>ne+1),window.alert(`${Y} barcode(s) moved.`)});return f.jsxs(Ke,{children:[f.jsx("h2",{className:"text-lg font-semibold",children:"Designs"}),f.jsx("p",{className:"text-sm text-slate-600 mb-3",children:'Replace a photo, fill custom fields, or merge duplicate designs (for example "EV" and "E V"). Showing the first 40 matches.'}),f.jsx("input",{className:de,placeholder:"Search brand, item name or style…",value:e,onChange:H=>t(H.target.value)}),f.jsxs("div",{className:"flex flex-wrap gap-1.5 mt-2 items-center",children:[f.jsx("button",{className:fe,disabled:_==="redetect",onClick:le,children:_==="redetect"?"Re-detecting…":"Re-detect colours"}),f.jsx("button",{className:fe,onClick:ee,children:V?"Refresh colours":"Filter by colour"}),V&&!Ne.length&&f.jsx("span",{className:"text-sm text-slate-500",children:"No colours found yet. They are detected when a photo is uploaded."}),Ne.map(([H,Y])=>f.jsxs("button",{onClick:()=>w(A===H?"":H),className:`px-2 py-1 rounded-full text-sm border ${A===H?"bg-slate-900 text-white border-slate-900":"bg-white border-slate-300"}`,children:[f.jsx(no,{label:H})," ",f.jsx("span",{className:A===H?"text-white":"text-slate-500",children:Y})]},H))]}),f.jsx(xn,{e:x}),f.jsxs("ul",{className:"divide-y divide-slate-100 mt-2",children:[b.map(H=>f.jsxs("li",{className:"py-2",children:[f.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[f.jsx(hR,{gid:H.gid,size:56}),f.jsxs("div",{className:"min-w-0 flex-1",children:[f.jsx("div",{className:"font-medium",children:Cc(H)}),f.jsxs("div",{className:"text-xs text-slate-500",children:[[...new Set(H.sizes)].join(", ")||"no sizes"," ",f.jsx(DS,{gid:H.gid})]})]}),f.jsxs("label",{className:`${fe} cursor-pointer`,children:[_===H.gid?"Uploading…":"Photo",f.jsx("input",{type:"file",accept:"image/*",capture:"environment",className:"hidden",onChange:Y=>{ie(H.gid,Y.target.files[0]),Y.target.value=""}})]}),f.jsx("button",{className:fe,onClick:()=>O(H.gid),children:"Details"}),r.length>0&&f.jsx("button",{className:fe,onClick:()=>xe(H.gid),children:"Fields"}),f.jsx("button",{className:fe,onClick:()=>{d(H.gid),g("")},children:"Merge…"})]}),i===H.gid&&f.jsxs("div",{className:"mt-2 p-3 rounded-lg bg-slate-50 grid gap-2 sm:grid-cols-2",children:[r.map(Y=>f.jsxs("label",{className:"text-sm",children:[Y.label,Y.type==="dropdown"?f.jsxs("select",{className:de,value:c[Y.key]??"",onChange:ne=>l({...c,[Y.key]:ne.target.value}),children:[f.jsx("option",{value:"",children:"-"}),Y.options.map(ne=>f.jsx("option",{children:ne},ne))]}):f.jsx("input",{className:de,type:Y.type==="number"?"number":"text",value:c[Y.key]??"",onChange:ne=>l({...c,[Y.key]:ne.target.value})})]},Y.key)),f.jsxs("div",{className:"flex gap-2",children:[f.jsx("button",{className:Qe,onClick:Jt,children:"Save"}),f.jsx("button",{className:fe,onClick:()=>o(null),children:"Cancel"})]})]}),u===H.gid&&f.jsxs("div",{className:"mt-2 p-3 rounded-lg bg-amber-50 border border-amber-200",children:[f.jsxs("p",{className:"text-sm mb-2",children:["Merge ",f.jsx("b",{children:Cc(H)})," into which design? (This one disappears; the target keeps its photo, or inherits this one's if it has none.)"]}),f.jsx("input",{className:de,placeholder:"Search target design…",value:m,onChange:Y=>g(Y.target.value),autoFocus:!0}),f.jsx("ul",{className:"mt-1",children:ct.filter(Y=>Y.gid!==H.gid).map(Y=>f.jsxs("li",{className:"py-1 flex items-center gap-2",children:[f.jsx("span",{className:"text-sm flex-1",children:Cc(Y)}),f.jsx("button",{className:Qe,disabled:_==="merge",onClick:()=>Ze(Y.gid),children:"Merge into this"})]},Y.gid))}),f.jsx("button",{className:`${fe} mt-2`,onClick:()=>d(null),children:"Cancel"})]})]},H.gid+N)),!b.length&&f.jsx("li",{className:"py-2 text-sm text-slate-500",children:"No designs found."})]}),F&&f.jsx(Y_,{gid:F,onClose:()=>{O(""),U(H=>H+1)}})]})}const fR=E.lazy(()=>Rr(()=>import("./reports-8d5eb329.js"),__vite__mapDeps([6,1,2,7]))),mR=E.lazy(()=>Rr(()=>import("./import-8f93902d.js"),__vite__mapDeps([8,1,2,7]))),pR=E.lazy(()=>Rr(()=>import("./backup-177e4eff.js"),__vite__mapDeps([9,1,2,7])));function gR(){const{role:n,name:e,logout:t}=ir(),r=[["/scan","Scan"],["/photos","Photos"],...n==="admin"?[["/reports","Reports"],["/import","Import"],["/setup","Setup"]]:[]];return f.jsxs("div",{className:"min-h-screen pb-20 print:pb-0",children:[f.jsxs("header",{className:"flex items-center justify-between px-3 py-2 bg-slate-900 text-white print:hidden",children:[f.jsx("div",{className:"font-semibold",children:"Stock Taking"}),f.jsxs("div",{className:"flex items-center gap-2 text-sm",children:[f.jsx("span",{children:e}),f.jsx(Wt,{tone:n==="admin"?"amber":"green",children:n}),f.jsx("button",{onClick:t,className:"underline",children:"Logout"})]})]}),f.jsxs("main",{className:"p-3 max-w-5xl mx-auto",children:[f.jsx(E.Suspense,{fallback:f.jsx("div",{className:"p-4 text-slate-500",children:"Loading…"}),children:f.jsx(dm,{})}),f.jsx("div",{className:"text-center mt-6 print:hidden",children:f.jsx(Zf,{})})]}),f.jsx("nav",{className:"fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 flex print:hidden",children:r.map(([s,i])=>f.jsx(mm,{to:s,className:({isActive:o})=>`flex-1 text-center py-3 text-sm font-medium ${o?"text-slate-900 border-t-2 border-slate-900":"text-slate-500"}`,children:i},s))})]})}const Nc=({children:n})=>ir().role==="admin"?n:f.jsx(Vc,{to:"/scan",replace:!0});function _R(){const{loading:n,user:e}=ir();return n?f.jsx("div",{className:"p-6 text-slate-500",children:"Loading…"}):e?f.jsx(dv,{children:f.jsxs(gt,{element:f.jsx(gR,{}),children:[f.jsx(gt,{path:"/scan",element:f.jsx(WS,{})}),f.jsx(gt,{path:"/photos",element:f.jsx(nR,{})}),f.jsx(gt,{path:"/reports",element:f.jsx(Nc,{children:f.jsx(fR,{})})}),f.jsx(gt,{path:"/import",element:f.jsx(Nc,{children:f.jsx(mR,{})})}),f.jsxs(gt,{path:"/setup",element:f.jsx(Nc,{children:f.jsx(_S,{})}),children:[f.jsx(gt,{index:!0,element:f.jsx(Vc,{to:"locations",replace:!0})}),f.jsx(gt,{path:"locations",element:f.jsx(sR,{})}),f.jsx(gt,{path:"sessions",element:f.jsx(aR,{})}),f.jsx(gt,{path:"designs",element:f.jsx(dR,{})}),f.jsx(gt,{path:"fields",element:f.jsx(cR,{})}),f.jsx(gt,{path:"staff",element:f.jsx(lR,{})}),f.jsx(gt,{path:"audit",element:f.jsx(uR,{})}),f.jsx(gt,{path:"backup",element:f.jsx(pR,{})})]}),f.jsx(gt,{path:"*",element:f.jsx(Vc,{to:"/scan",replace:!0})})]})}):f.jsx(pS,{})}function yR(){return f.jsx(wv,{children:f.jsx(uS,{children:f.jsx(mS,{children:f.jsx(_R,{})})})})}const VR=Object.freeze(Object.defineProperty({__proto__:null,default:yR},Symbol.toStringTag,{value:"Module"}));export{bR as A,Wt as B,Ke as C,Xe as D,xn as E,SR as F,$S as G,PR as H,U_ as I,J_ as J,C_ as K,N_ as L,ZS as M,NR as N,kR as O,TR as P,Nt as Q,CR as R,DR as S,hR as T,Y_ as U,VR as V,vl as a,Qe as b,Ie as c,z as d,Re as e,YS as f,Ut as g,Wu as h,de as i,Lt as j,LS as k,iR as l,M_ as m,Gf as n,Zi as o,Go as p,at as q,RR as r,fe as s,GS as t,Ms as u,Ou as v,J as w,xR as x,ga as y,AR as z};
