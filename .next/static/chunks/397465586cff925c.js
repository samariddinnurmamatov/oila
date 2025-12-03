(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,64462,(e,a,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0}),Object.defineProperty(i,"warnOnce",{enumerable:!0,get:function(){return t}});let t=e=>{}},90177,(e,a,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0});var t={assign:function(){return l},searchParamsToUrlQuery:function(){return n},urlQueryToSearchParams:function(){return s}};for(var r in t)Object.defineProperty(i,r,{enumerable:!0,get:t[r]});function n(e){let a={};for(let[i,t]of e.entries()){let e=a[i];void 0===e?a[i]=t:Array.isArray(e)?e.push(t):a[i]=[e,t]}return a}function o(e){return"string"==typeof e?e:("number"!=typeof e||isNaN(e))&&"boolean"!=typeof e?"":String(e)}function s(e){let a=new URLSearchParams;for(let[i,t]of Object.entries(e))if(Array.isArray(t))for(let e of t)a.append(i,o(e));else a.set(i,o(t));return a}function l(e,...a){for(let i of a){for(let a of i.keys())e.delete(a);for(let[a,t]of i.entries())e.append(a,t)}return e}},3614,(e,a,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0});var t={formatUrl:function(){return s},formatWithValidation:function(){return u},urlObjectKeys:function(){return l}};for(var r in t)Object.defineProperty(i,r,{enumerable:!0,get:t[r]});let n=e.r(44066)._(e.r(90177)),o=/https?|ftp|gopher|file/;function s(e){let{auth:a,hostname:i}=e,t=e.protocol||"",r=e.pathname||"",s=e.hash||"",l=e.query||"",u=!1;a=a?encodeURIComponent(a).replace(/%3A/i,":")+"@":"",e.host?u=a+e.host:i&&(u=a+(~i.indexOf(":")?`[${i}]`:i),e.port&&(u+=":"+e.port)),l&&"object"==typeof l&&(l=String(n.urlQueryToSearchParams(l)));let d=e.search||l&&`?${l}`||"";return t&&!t.endsWith(":")&&(t+=":"),e.slashes||(!t||o.test(t))&&!1!==u?(u="//"+(u||""),r&&"/"!==r[0]&&(r="/"+r)):u||(u=""),s&&"#"!==s[0]&&(s="#"+s),d&&"?"!==d[0]&&(d="?"+d),r=r.replace(/[?#]/g,encodeURIComponent),d=d.replace("#","%23"),`${t}${u}${r}${d}${s}`}let l=["auth","hash","host","hostname","href","path","pathname","port","protocol","query","search","slashes"];function u(e){return s(e)}},93359,(e,a,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0}),Object.defineProperty(i,"useMergedRef",{enumerable:!0,get:function(){return r}});let t=e.r(75305);function r(e,a){let i=(0,t.useRef)(null),r=(0,t.useRef)(null);return(0,t.useCallback)(t=>{if(null===t){let e=i.current;e&&(i.current=null,e());let a=r.current;a&&(r.current=null,a())}else e&&(i.current=n(e,t)),a&&(r.current=n(a,t))},[e,a])}function n(e,a){if("function"!=typeof e)return e.current=a,()=>{e.current=null};{let i=e(a);return"function"==typeof i?i:()=>e(null)}}("function"==typeof i.default||"object"==typeof i.default&&null!==i.default)&&void 0===i.default.__esModule&&(Object.defineProperty(i.default,"__esModule",{value:!0}),Object.assign(i.default,i),a.exports=i.default)},94216,(e,a,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0});var t={DecodeError:function(){return p},MiddlewareNotFoundError:function(){return k},MissingStaticPage:function(){return v},NormalizeError:function(){return b},PageNotFoundError:function(){return x},SP:function(){return g},ST:function(){return y},WEB_VITALS:function(){return n},execOnce:function(){return o},getDisplayName:function(){return c},getLocationOrigin:function(){return u},getURL:function(){return d},isAbsoluteUrl:function(){return l},isResSent:function(){return h},loadGetInitialProps:function(){return f},normalizeRepeatedSlashes:function(){return m},stringifyError:function(){return j}};for(var r in t)Object.defineProperty(i,r,{enumerable:!0,get:t[r]});let n=["CLS","FCP","FID","INP","LCP","TTFB"];function o(e){let a,i=!1;return(...t)=>(i||(i=!0,a=e(...t)),a)}let s=/^[a-zA-Z][a-zA-Z\d+\-.]*?:/,l=e=>s.test(e);function u(){let{protocol:e,hostname:a,port:i}=window.location;return`${e}//${a}${i?":"+i:""}`}function d(){let{href:e}=window.location,a=u();return e.substring(a.length)}function c(e){return"string"==typeof e?e:e.displayName||e.name||"Unknown"}function h(e){return e.finished||e.headersSent}function m(e){let a=e.split("?");return a[0].replace(/\\/g,"/").replace(/\/\/+/g,"/")+(a[1]?`?${a.slice(1).join("?")}`:"")}async function f(e,a){let i=a.res||a.ctx&&a.ctx.res;if(!e.getInitialProps)return a.ctx&&a.Component?{pageProps:await f(a.Component,a.ctx)}:{};let t=await e.getInitialProps(a);if(i&&h(i))return t;if(!t)throw Object.defineProperty(Error(`"${c(e)}.getInitialProps()" should resolve to an object. But found "${t}" instead.`),"__NEXT_ERROR_CODE",{value:"E394",enumerable:!1,configurable:!0});return t}let g="undefined"!=typeof performance,y=g&&["mark","measure","getEntriesByName"].every(e=>"function"==typeof performance[e]);class p extends Error{}class b extends Error{}class x extends Error{constructor(e){super(),this.code="ENOENT",this.name="PageNotFoundError",this.message=`Cannot find module for page: ${e}`}}class v extends Error{constructor(e,a){super(),this.message=`Failed to load static file for page: ${e} ${a}`}}class k extends Error{constructor(){super(),this.code="ENOENT",this.message="Cannot find the middleware module"}}function j(e){return JSON.stringify({message:e.message,stack:e.stack})}},26856,(e,a,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0}),Object.defineProperty(i,"isLocalURL",{enumerable:!0,get:function(){return n}});let t=e.r(94216),r=e.r(17054);function n(e){if(!(0,t.isAbsoluteUrl)(e))return!0;try{let a=(0,t.getLocationOrigin)(),i=new URL(e,a);return i.origin===a&&(0,r.hasBasePath)(i.pathname)}catch(e){return!1}}},52335,(e,a,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0}),Object.defineProperty(i,"errorOnce",{enumerable:!0,get:function(){return t}});let t=e=>{}},2854,(e,a,i)=>{"use strict";Object.defineProperty(i,"__esModule",{value:!0});var t={default:function(){return p},useLinkStatus:function(){return x}};for(var r in t)Object.defineProperty(i,r,{enumerable:!0,get:t[r]});let n=e.r(44066),o=e.r(1972),s=n._(e.r(75305)),l=e.r(3614),u=e.r(311),d=e.r(93359),c=e.r(94216),h=e.r(38636);e.r(64462);let m=e.r(77514),f=e.r(26856),g=e.r(64914);function y(e){return"string"==typeof e?e:(0,l.formatUrl)(e)}function p(a){var i;let t,r,n,[l,p]=(0,s.useOptimistic)(m.IDLE_LINK_STATUS),x=(0,s.useRef)(null),{href:v,as:k,children:j,prefetch:z=null,passHref:N,replace:w,shallow:q,scroll:E,onClick:P,onMouseEnter:O,onTouchStart:T,legacyBehavior:R=!1,onNavigate:S,ref:M,unstable_dynamicOnHover:A,...C}=a;t=j,R&&("string"==typeof t||"number"==typeof t)&&(t=(0,o.jsx)("a",{children:t}));let U=s.default.useContext(u.AppRouterContext),I=!1!==z,L=!1!==z?null===(i=z)||"auto"===i?g.FetchStrategy.PPR:g.FetchStrategy.Full:g.FetchStrategy.PPR,{href:_,as:F}=s.default.useMemo(()=>{let e=y(v);return{href:e,as:k?y(k):e}},[v,k]);if(R){if(t?.$$typeof===Symbol.for("react.lazy"))throw Object.defineProperty(Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."),"__NEXT_ERROR_CODE",{value:"E863",enumerable:!1,configurable:!0});r=s.default.Children.only(t)}let B=R?r&&"object"==typeof r&&r.ref:M,D=s.default.useCallback(e=>(null!==U&&(x.current=(0,m.mountLinkInstance)(e,_,U,L,I,p)),()=>{x.current&&((0,m.unmountLinkForCurrentNavigation)(x.current),x.current=null),(0,m.unmountPrefetchableInstance)(e)}),[I,_,U,L,p]),$={ref:(0,d.useMergedRef)(D,B),onClick(a){R||"function"!=typeof P||P(a),R&&r.props&&"function"==typeof r.props.onClick&&r.props.onClick(a),!U||a.defaultPrevented||function(a,i,t,r,n,o,l){if("undefined"!=typeof window){let u,{nodeName:d}=a.currentTarget;if("A"===d.toUpperCase()&&((u=a.currentTarget.getAttribute("target"))&&"_self"!==u||a.metaKey||a.ctrlKey||a.shiftKey||a.altKey||a.nativeEvent&&2===a.nativeEvent.which)||a.currentTarget.hasAttribute("download"))return;if(!(0,f.isLocalURL)(i)){n&&(a.preventDefault(),location.replace(i));return}if(a.preventDefault(),l){let e=!1;if(l({preventDefault:()=>{e=!0}}),e)return}let{dispatchNavigateAction:c}=e.r(75441);s.default.startTransition(()=>{c(t||i,n?"replace":"push",o??!0,r.current)})}}(a,_,F,x,w,E,S)},onMouseEnter(e){R||"function"!=typeof O||O(e),R&&r.props&&"function"==typeof r.props.onMouseEnter&&r.props.onMouseEnter(e),U&&I&&(0,m.onNavigationIntent)(e.currentTarget,!0===A)},onTouchStart:function(e){R||"function"!=typeof T||T(e),R&&r.props&&"function"==typeof r.props.onTouchStart&&r.props.onTouchStart(e),U&&I&&(0,m.onNavigationIntent)(e.currentTarget,!0===A)}};return(0,c.isAbsoluteUrl)(F)?$.href=F:R&&!N&&("a"!==r.type||"href"in r.props)||($.href=(0,h.addBasePath)(F)),n=R?s.default.cloneElement(r,$):(0,o.jsx)("a",{...C,...$,children:t}),(0,o.jsx)(b.Provider,{value:l,children:n})}e.r(52335);let b=(0,s.createContext)(m.IDLE_LINK_STATUS),x=()=>(0,s.useContext)(b);("function"==typeof i.default||"object"==typeof i.default&&null!==i.default)&&void 0===i.default.__esModule&&(Object.defineProperty(i.default,"__esModule",{value:!0}),Object.assign(i.default,i),a.exports=i.default)},13293,10965,19367,76841,e=>{"use strict";var a=e.i(1972),i=e.i(75305),t=e.i(2854);let r=(...e)=>e.filter((e,a,i)=>!!e&&""!==e.trim()&&i.indexOf(e)===a).join(" ").trim();var n={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let o=(0,i.forwardRef)(({color:e="currentColor",size:a=24,strokeWidth:t=2,absoluteStrokeWidth:o,className:s="",children:l,iconNode:u,...d},c)=>(0,i.createElement)("svg",{ref:c,...n,width:a,height:a,stroke:e,strokeWidth:o?24*Number(t)/Number(a):t,className:r("lucide",s),...d},[...u.map(([e,a])=>(0,i.createElement)(e,a)),...Array.isArray(l)?l:[l]])),s=(e,a)=>{let t=(0,i.forwardRef)(({className:t,...n},s)=>(0,i.createElement)(o,{ref:s,iconNode:a,className:r(`lucide-${e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,t),...n}));return t.displayName=`${e}`,t};e.s(["default",()=>s],10965);let l=s("Heart",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]]);e.s(["Heart",()=>l],19367);let u=s("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]),d=s("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]),c=s("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]),h=s("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),m=s("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]),f=s("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);function g({language:e,setLanguage:t}){let[r,n]=(0,i.useState)(!1),o=(0,i.useRef)(null);(0,i.useEffect)(()=>{let e=e=>{o.current&&!o.current.contains(e.target)&&n(!1)};return r&&document.addEventListener("mousedown",e),()=>{document.removeEventListener("mousedown",e)}},[r]);let s={uz:"O'zbek",ru:"Русский",en:"English"};return(0,a.jsxs)("div",{className:"relative",ref:o,children:[(0,a.jsxs)("button",{onClick:()=>n(!r),className:"p-2 hover:bg-muted rounded-lg transition-smooth flex items-center gap-1","aria-label":"Change language","aria-expanded":r,children:[(0,a.jsx)(m,{className:"w-5 h-5"}),(0,a.jsx)("span",{className:"text-sm font-medium hidden sm:inline",children:s[e]}),(0,a.jsx)("span",{className:"text-sm font-medium sm:hidden",children:e.toUpperCase()}),(0,a.jsx)(f,{className:`w-4 h-4 transition-transform ${r?"rotate-180":""}`})]}),r&&(0,a.jsx)("div",{className:"absolute right-0 mt-2 w-40 bg-card border border-border rounded-lg shadow-lg z-50",children:["uz","ru","en"].map(i=>(0,a.jsx)("button",{onClick:()=>(t(i),void(localStorage.setItem("language",i),document.documentElement.lang=i,n(!1))),className:`block w-full text-left px-4 py-2 text-sm transition-smooth first:rounded-t-lg last:rounded-b-lg ${e===i?"bg-primary text-primary-foreground":"hover:bg-muted text-foreground"}`,children:s[i]},i))})]})}let y={uz:{home:"Bosh sahifa",books:"Kitoblar",audio:"Audio",articles:"Maqolalar",quiz:"Test",about:"Biz haqida"},ru:{home:"Главная",books:"Книги",audio:"Аудио",articles:"Статьи",quiz:"Тест",about:"О нас"},en:{home:"Home",books:"Books",audio:"Audio",articles:"Articles",quiz:"Quiz",about:"About"}};function p({language:e,setLanguage:r,isDark:n,setIsDark:o}){let[s,m]=(0,i.useState)(!1),f=y[e];return(0,a.jsx)("header",{className:"sticky top-0 z-50 bg-card border-b border-border shadow-sm",children:(0,a.jsxs)("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[(0,a.jsxs)("div",{className:"flex justify-between items-center h-16",children:[(0,a.jsxs)(t.default,{href:"/",className:"flex items-center gap-2 hover:opacity-80 transition-smooth",children:[(0,a.jsx)("div",{className:"w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center",children:(0,a.jsx)(l,{className:"w-6 h-6 text-primary-foreground"})}),(0,a.jsx)("span",{className:"hidden sm:inline font-serif text-xl font-bold text-primary",children:"Baxtiyor Oila"})]}),(0,a.jsx)("nav",{className:"hidden md:flex items-center gap-8",children:["home","books","audio","articles","quiz","about"].map(e=>(0,a.jsx)(t.default,{href:"home"===e?"/":`/${e}`,className:"text-foreground hover:text-primary transition-smooth font-medium text-sm",children:f[e]},e))}),(0,a.jsxs)("div",{className:"flex items-center gap-3",children:[(0,a.jsx)(g,{language:e,setLanguage:r}),(0,a.jsx)("button",{onClick:()=>o(!n),className:"p-2 hover:bg-muted rounded-lg transition-smooth","aria-label":"Toggle dark mode",children:n?(0,a.jsx)(d,{className:"w-5 h-5"}):(0,a.jsx)(u,{className:"w-5 h-5"})}),(0,a.jsx)("button",{onClick:()=>m(!s),className:"md:hidden p-2 hover:bg-muted rounded-lg transition-smooth",children:s?(0,a.jsx)(h,{className:"w-5 h-5"}):(0,a.jsx)(c,{className:"w-5 h-5"})})]})]}),s&&(0,a.jsx)("nav",{className:"md:hidden pb-4 border-t border-border",children:["home","books","audio","articles","quiz","about"].map(e=>(0,a.jsx)(t.default,{href:"home"===e?"/":`/${e}`,className:"block px-4 py-2 text-foreground hover:bg-muted transition-smooth",onClick:()=>m(!1),children:f[e]},e))})]})})}e.s(["default",()=>p],13293);let b={uz:{about:"Biz haqida",contact:"Aloqa",privacy:"Maxfiylik siyosati",terms:"Shartlar",copyright:"Barcha huquqlar himoyalangan",follow:"Bizni kuzatib boring"},ru:{about:"О нас",contact:"Контакты",privacy:"Политика конфиденциальности",terms:"Условия использования",copyright:"Все права защищены",follow:"Следите за нами"},en:{about:"About",contact:"Contact",privacy:"Privacy Policy",terms:"Terms",copyright:"All rights reserved",follow:"Follow us"}};function x({language:e}){let i=b[e],r=new Date().getFullYear();return(0,a.jsx)("footer",{className:"bg-card border-t border-border mt-20",children:(0,a.jsxs)("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12",children:[(0,a.jsxs)("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-8 mb-8",children:[(0,a.jsxs)("div",{children:[(0,a.jsxs)("div",{className:"flex items-center gap-2 mb-4",children:[(0,a.jsx)(l,{className:"w-6 h-6 text-primary"}),(0,a.jsx)("span",{className:"font-serif text-lg font-bold text-primary",children:"Baxtiyor Oila"})]}),(0,a.jsx)("p",{className:"text-muted-foreground text-sm",children:"Baxtli oila va halol juftlik uchun kontent platformasi"})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("h4",{className:"font-semibold text-foreground mb-4",children:i.about}),(0,a.jsxs)("ul",{className:"space-y-2 text-sm",children:[(0,a.jsx)("li",{children:(0,a.jsx)(t.default,{href:"#",className:"text-muted-foreground hover:text-primary transition-smooth",children:i.about})}),(0,a.jsx)("li",{children:(0,a.jsx)(t.default,{href:"#",className:"text-muted-foreground hover:text-primary transition-smooth",children:i.contact})})]})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("h4",{className:"font-semibold text-foreground mb-4",children:"Legal"}),(0,a.jsxs)("ul",{className:"space-y-2 text-sm",children:[(0,a.jsx)("li",{children:(0,a.jsx)(t.default,{href:"#",className:"text-muted-foreground hover:text-primary transition-smooth",children:i.privacy})}),(0,a.jsx)("li",{children:(0,a.jsx)(t.default,{href:"#",className:"text-muted-foreground hover:text-primary transition-smooth",children:i.terms})})]})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("h4",{className:"font-semibold text-foreground mb-4",children:i.follow}),(0,a.jsx)("div",{className:"flex gap-3",children:["Instagram","Telegram","YouTube"].map(e=>(0,a.jsx)("button",{className:"w-10 h-10 bg-muted rounded-lg hover:bg-primary hover:text-primary-foreground transition-smooth flex items-center justify-center font-semibold text-sm",children:e.charAt(0)},e))})]})]}),(0,a.jsx)("div",{className:"border-t border-border pt-8",children:(0,a.jsxs)("p",{className:"text-center text-muted-foreground text-sm",children:["© ",r," Baxtiyor Oila. ",i.copyright,"."]})})]})})}e.s(["default",()=>x],76841)},86591,68793,e=>{"use strict";var a=e.i(10965);let i=(0,a.default)("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);e.s(["Clock",()=>i],86591);let t=(0,a.default)("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);e.s(["Eye",()=>t],68793)},56965,e=>{"use strict";let a=[{id:"halol-nikoh-7-qoidasi",titleUz:"Halol Nikohning 7 Qoidasi",titleRu:"Семь правил справедливого брака",titleEn:"Seven Rules of Ethical Marriage",descriptionUz:"Halol va baraka bilan nikoh qurish uchun asosiy qoidalar",descriptionRu:"Основные принципы справедливого и благословенного брака",descriptionEn:"Fundamental principles of ethical and blessed marriage",contentUz:`Halol nikoh qurish uchun birinchi va eng muhim qoidani bilmiz:

1. **Ishonch va Safdiylik**: Nikohning asosi ishonchdir. Har bir jumada, har bir harakatta safdiylik bo'lishi kerak.

2. **O'zaro Hurmat**: Er-xotin bir-birining qadrini bilishi va hurmat qilishi zarur. Kichik narsalarni ham e'tibor berish muhim.

3. **Moliyaviy Mas'uliyat**: Er yoki xotinning pul masalalarida adolat va shaffoflik bo'lishi kerak.

4. **Jismoniy va Ruhiy Sog'lik**: Bir-biriga qayg'u qilish va sog'ligini o'z-o'zidan xavf qilish.

5. **Farzandlar uchun Yaxshi Muhit**: Agar farzand bo'lsa, ularni yaxshi tarbiya qilish farz.

6. **Ajdodlarni Hurmat Qilish**: Ota-onalar va oila a'zolariga hurmat va xurmat qilish halol nikohning boshqotirasi.

7. **Ibadat va Dua**: Nikohni Allohga ishonch va dua bilan bekitish, har kuni bir-biringiz uchun duо berish.

Agar siz bu qoidalarni amal qilsangiz, nikohingiz doimiy boʻlib qoladi va barakasi orting.`,contentRu:`Для построения справедливого брака, давайте узнаем первое и самое важное правило:

1. **Доверие и верность**: Основой брака является доверие. Должна быть честность во всех словах и делах.

2. **Взаимное уважение**: Муж и жена должны ценить друг друга и относиться с уважением. Важно обращать внимание даже на мелочи.

3. **Финансовая ответственность**: Справедливость и прозрачность в денежных вопросах.

4. **Физическое и психическое здоровье**: Заботиться друг о друге и беспокоиться о здоровье.

5. **Хорошая среда для детей**: Если есть дети, их хорошее воспитание — это долг.

6. **Уважение к родителям**: Уважение к родителям и членам семьи — это основа справедливого брака.

7. **Молитва и дуа**: Укреплять брак верой в Бога, молиться друг за друга каждый день.

Если вы будете следовать этим правилам, ваш брак будет крепким и благословенным.`,contentEn:`To build an ethical marriage, let us learn the first and most important rule:

1. **Trust and Loyalty**: The foundation of marriage is trust. There must be honesty in all words and actions.

2. **Mutual Respect**: Husband and wife must value each other and treat each other with respect. It's important to pay attention to even small things.

3. **Financial Responsibility**: Justice and transparency in financial matters.

4. **Physical and Mental Health**: Care for each other and be concerned about each other's health.

5. **Good Environment for Children**: If there are children, their good upbringing is a duty.

6. **Respect for Parents**: Respect for parents and family members is the foundation of ethical marriage.

7. **Prayer and Dua**: Strengthen marriage with faith in God, pray for each other every day.

If you follow these rules, your marriage will be strong and blessed.`,category:"marriage",author:"Dr. Fatima Al-Ansari",date:"2025-02-15",readTime:8,views:2341,likes:456,image:"/placeholder.svg?key=marriage1",featured:!0},{id:"er-tanlashda-asosiy-mezonlar",titleUz:"Er Tanlashda Asosiy Mezonlar",titleRu:"Основные критерии выбора мужа",titleEn:"Key Criteria for Choosing a Husband",descriptionUz:"Yaxshi er tanlash uchun qanday xususiyatlarga e'tibor berish kerak",descriptionRu:"На какие качества обратить внимание при выборе хорошего мужа",descriptionEn:"What qualities to look for when choosing a good husband",contentUz:`Er tanlash hayotidagi eng muhim qarorlardan biri. Keling, aql bilan tanlash qanday bo'lishini bilib olaylik:

**Dini Pavloqanlik**: Birinchi navbatda, er dini qadrini biluvchi va amal qiluvchi bo'lishi zarur. Bu poydevoyi ishonch va vafani ta'minlaydi.

**Ijtimoiy Ehtiyoj**: Oila qurishda har bir kishi o'zining mas'uliyatini bajarilishi kerak. Erkek mehribon va mas'uliyatpaz bo'lishi zarur.

**Moliyaviy Barqarorliq**: Oila uchun zarur bo'lgan zaroyai ta'minlashi mumkin bo'lishi muhim.

**Kharaktor va Axloqi**: Halim, sabur va ulug'vor axloq rabi qo'ng'ir talibdir.

**Sog'lonish va Kuyovi**: Yaxshi sog'lom bo'lish va uy-xo'jaliğini boshqara olishi kerak.

**Ota va Oilasini Hurmat Qilish**: Ota-onalarni hurmat qiluvchi erkaklar odatda xotinlarini ham hurmat qiladi.`,contentRu:`Выбор мужа — это одно из самых важных решений в жизни. Давайте узнаем, как сделать разумный выбор:

**Религиозность**: Прежде всего, мужчина должен ценить и исповедовать религию. Это обеспечивает основу доверия и верности.

**Социальная ответственность**: При построении семьи каждый человек должен исполнять свои обязанности. Мужчина должен быть добрым и ответственным.

**Финансовая стабильность**: Важно, чтобы он мог обеспечить необходимые средства для семьи.

**Характер и мораль**: Спокойствие, терпение и благородные нравы — ценные качества.

**Здоровье и способность**: Он должен быть здоров и уметь управлять домашним хозяйством.

**Уважение к родителям**: Мужчины, которые уважают своих родителей, обычно уважают и своих жен.`,contentEn:`Choosing a husband is one of life's most important decisions. Let's learn how to make a wise choice:

**Religiosity**: First and foremost, a man should value and practice religion. This provides the foundation for trust and loyalty.

**Social Responsibility**: When building a family, each person must fulfill their duties. A man should be kind and responsible.

**Financial Stability**: It's important that he can provide the necessary means for the family.

**Character and Morality**: Calmness, patience, and noble virtues are valued qualities.

**Health and Capability**: He should be healthy and able to manage household affairs.

**Respect for Parents**: Men who respect their parents usually respect their wives too.`,category:"marriage",author:"Aisha Mohammed",date:"2025-02-10",readTime:7,views:1892,likes:342,image:"/placeholder.svg?key=marriage2",featured:!0},{id:"oila-psixologiyasi-asoslari",titleUz:"Oila Psixologiyasining Asoslari",titleRu:"Основы семейной психологии",titleEn:"Fundamentals of Family Psychology",descriptionUz:"Oila a'zolari orasidagi munosabatlarni tushunish",descriptionRu:"Понимание отношений между членами семьи",descriptionEn:"Understanding relationships between family members",contentUz:`Oila psixologiyasi oila a'zolarining o'zaro munosabatlarini o'rganadigan fan. Keling, asosiy tushunchalarga to'xtalaylik:

**Kommunikatsiya**: Oila a'zolari orasida ochiq va safo kommunikatsiya eng muhim. Gaplarni tinglash va tushunish oilaning poydevori.

**Tushunish va Samimiyat**: Har bir odam boshqasining tuygularini va o'ylarini tushunishi kerak.

**Muammolarni Hal Qilish**: Oilada paydo bo'ladigan muammolarni birga hal qilish va yechimni topish zarur.

**Vafodorlik va Ishonch**: Oila a'zolari bir-biriga vafodor bo'lishi kerak.

**Mana va Mehr**: Oila qurlashining eng asosiy - sevgi va mehr. Bu sevgisiz oila bo'lmaydi.

Agar bu asoslari amal qilsangiz, oilangiz baraka va baxtga dolilur.`,contentRu:`Семейная психология — это наука, изучающая взаимные отношения между членами семьи. Давайте рассмотрим основные понятия:

**Коммуникация**: Открытое и честное общение между членами семьи — самое важное. Слушать и понимать друг друга — это основа семьи.

**Понимание и близость**: Каждый должен понимать чувства и мысли другого.

**Решение проблем**: Необходимо совместно решать проблемы, возникающие в семье.

**Верность и доверие**: Члены семьи должны быть верны друг другу.

**Любовь и сострадание**: Основа построения семьи — любовь и сострадание. Без этой любви нет семьи.

Если вы будете следовать этим основам, ваша семья будет благословенной и счастливой.`,contentEn:`Family psychology is the science of studying mutual relationships between family members. Let's consider the basic concepts:

**Communication**: Open and honest communication between family members is most important. Listening and understanding each other is the foundation of family.

**Understanding and Intimacy**: Everyone should understand the feelings and thoughts of others.

**Problem Solving**: It's necessary to jointly solve problems that arise in the family.

**Loyalty and Trust**: Family members should be loyal to each other.

**Love and Compassion**: The foundation of building a family is love and compassion. Without this love, there is no family.

If you follow these fundamentals, your family will be blessed and happy.`,category:"psychology",author:"Prof. Dr. Ibrahim Hassan",date:"2025-02-05",readTime:9,views:3124,likes:512,image:"/placeholder.svg?key=psychology1",featured:!0},{id:"farzand-tarbiyasi-ishlari",titleUz:"Farzand Tarbiyas: Nima Bilish Kerak",titleRu:"Воспитание детей: что нужно знать",titleEn:"Child Rearing: What You Need to Know",descriptionUz:"Farzandlarni to'g'ri tarbiya qilishning usullari",descriptionRu:"Методы правильного воспитания детей",descriptionEn:"Methods of proper child upbringing",contentUz:`Farzandlarni to'g'ri tarbiya qilish har bir ota-onaning mas'uliyati. Keling, muhim masalalarni o'rganaylik:

**Sevgi va Qayg'u**: Farzandga to'liq sevgi va qayg'u berish, uning ehtiyojlarini tushunish.

**Dini Tarbiya**: Islomiy qadriyatlarni o'rgantirib, dini bilim berish.

**Yangi va To'g'ri Amallar**: Farzandga yaxshi amallarni o'rgatish va namuna bo'lish.

**Sohib-Komillik**: Farzandning kuch va samaradorligini rivojlantirish.

**Muhabbat va Talim**: Jazovchi emas, mehr va suhbat orqali tarbiya qilish.

**Shaxsiy Faqat**: Farzandning o'ziga xos qabiliyatlarini rivojlantirish.

Duni bu usullarni qo'llasangiz, farzandlar sog'lom va o'zgargan boʻlib oʻsib chiqadi.`,contentRu:`Правильное воспитание детей — это ответственность каждого родителя. Давайте изучим важные вопросы:

**Любовь и забота**: Давать ребенку полную любовь и заботу, понимать его потребности.

**Религиозное образование**: Учить исламским ценностям и давать религиозное образование.

**Хорошие и правильные действия**: Учить ребенка хорошим поступкам и быть образцом.

**Совершенство**: Развивать силу и способность ребенка.

**Любовь и обучение**: Воспитывать через любовь и общение, а не через наказание.

**Личные способности**: Развивать уникальные способности ребенка.

Если вы применяете эти методы, дети растут здоровыми и благополучными.`,contentEn:`Proper child rearing is the responsibility of every parent. Let's learn about important matters:

**Love and Care**: Giving the child full love and care, understanding their needs.

**Religious Education**: Teaching Islamic values and providing religious education.

**Good and Right Actions**: Teaching the child good deeds and being a role model.

**Excellence**: Developing the strength and ability of the child.

**Love and Teaching**: Educating through love and communication, not through punishment.

**Personal Abilities**: Developing the unique talents of the child.

If you apply these methods, children grow up healthy and well-adjusted.`,category:"parenting",author:"Zainab Al-Rashid",date:"2025-02-01",readTime:10,views:2876,likes:478,image:"/placeholder.svg?key=parenting1",featured:!1},{id:"munosabatlarda-muammolar-yechimi",titleUz:"Munosabatlardagi Muammolar va Yechimi",titleRu:"Проблемы в отношениях и их решение",titleEn:"Relationship Problems and Solutions",descriptionUz:"Er-xotin munosabatlarida paydo bo'ladigan muammolar qanday hal qilish kerak",descriptionRu:"Как решить проблемы, возникающие в отношениях между мужем и женой",descriptionEn:"How to solve problems that arise in marital relationships",contentUz:`Er-xotin munosabatlarida ba'zan muammolar paydo bo'ladi. Bunday muammolarni qanday hal qilish kerakligini bilib olaylik:

**Salomlashib Oching**: Birinchi qadam - muammoni to'g'ri tushunish. Qo'ng'irni tinglab, ikkinchi tomong tushunish zarur.

**Shaxsiy Hissiyotlarni Boshqarish**: Gadab qo'lini ko'tarish emas, balki soddalik bilan suhbat qilish.

**Mumkin Bo'lgan Yechimlarni Topish**: Muammoning sabab va natijasin bilan fikirlab, yechim topish.

**Tavakkal va Sabirlash**: Doimiy muammoni hal qilish uchun sabr va tavakkali kerak.

**Mutaxassis Yordam**: Agar muammo chuqur bo'lsa, psixolog yoki piri yordamni izlash.

**Dua va Iloji**: Allohga dua qilish va iloji berish.

Agar siz bu usullari amal qilsangiz, muammolar osonlikcha hal bo'ladi.`,contentRu:`Иногда в отношениях между мужем и женой возникают проблемы. Давайте узнаем, как решить такие проблемы:

**Открыто обсудить**: Первый шаг — правильно понять проблему. Необходимо слушать друг друга и понимать другую сторону.

**Контролировать личные чувства**: Не поднимать руку в гневе, а разговаривать спокойно.

**Найти возможные решения**: Думая о причине и следствии проблемы, найти решение.

**Терпение и упование на Бога**: Для решения хронических проблем нужны терпение и вера.

**Профессиональная помощь**: Если проблема серьезная, обратиться за помощью к психологу или советнику.

**Молитва и помощь**: Молиться Богу и просить помощи.

Если вы применяете эти методы, проблемы решаются легко.`,contentEn:`Sometimes problems arise in relationships between husband and wife. Let's learn how to solve such problems:

**Discuss Openly**: The first step is to understand the problem correctly. You need to listen to each other and understand the other side.

**Manage Personal Feelings**: Don't raise your hand in anger, but talk calmly.

**Find Possible Solutions**: Thinking about the cause and effect of the problem, find a solution.

**Patience and Trust in God**: Solving chronic problems requires patience and faith.

**Professional Help**: If the problem is serious, seek help from a psychologist or counselor.

**Prayer and Assistance**: Pray to God and ask for help.

If you apply these methods, problems are solved easily.`,category:"relationships",author:"Dr. Omar Al-Balushi",date:"2025-01-28",readTime:8,views:1654,likes:289,image:"/placeholder.svg?key=relationships1",featured:!1},{id:"oila-moliyaviy-boshqaruvi",titleUz:"Oila Moliyaviy Boshqaruvining Muhimligi",titleRu:"Важность финансового управления семьей",titleEn:"Importance of Family Financial Management",descriptionUz:"Oila puli va xazinani to'g'ri boshqarish uchun maslahatlar",descriptionRu:"Советы по правильному управлению семейным бюджетом",descriptionEn:"Tips for proper family budget management",contentUz:`Oila moliyaviy boshqaruvish juda muhim masala. Keling, bu haqida bilib olaylik:

**Byudjet Yaratish**: Oylik daromadi va xarclarini yozib, byudjet qiling.

**Zaruriy va Zarur Emas**: Zaruriy xarajatlar va foydasiz xarchalikni ajratib turish.

**Tejashlik**: Har oylik biror miqdor tejash odat qilish.

**Qarz va Krediti**: Qarz olmas holda yashash va lozim bo'lsa kam foizli bo'lsin.

**Sug'urtasi**: Oila uchun sug'urta qildirishsa, kelajakni himoya qilish.

**Baland Talim**: Bolalarga yaxshi ta'lim berish uchun tejash.

**Adolatli Tarqatish**: Puli adolatli tarqatsak, oilada baxt va baraka bo'ladi.

Bu usullarni qo'llasangiz, oilangiz moliyaviy barqarorlikka etadi.`,contentRu:`Финансовое управление семьей — это очень важный вопрос. Давайте узнаем об этом:

**Создание бюджета**: Составление бюджета, записывая ежемесячный доход и расходы.

**Необходимое и ненужное**: Отделение необходимых расходов от ненужных трат.

**Сбережение**: Привычка ежемесячно откладывать какую-то сумму.

**Долги и кредиты**: Жить без долгов и если нужно, то с низкой процентной ставкой.

**Страхование**: Защита будущего семьи страховкой.

**Высшее образование**: Сбережения для обучения детей.

**Справедливое распределение**: Справедливое распределение денег приносит счастье и благословение в семью.

Если вы применяете эти методы, ваша семья достигает финансовой стабильности.`,contentEn:`Family financial management is a very important matter. Let's learn about it:

**Budget Creation**: Creating a budget by recording monthly income and expenses.

**Necessary and Unnecessary**: Separating necessary expenses from unnecessary spending.

**Saving**: Habit of saving a certain amount each month.

**Debts and Credits**: Living without debt and if needed, with low interest rates.

**Insurance**: Protecting family's future with insurance.

**Higher Education**: Saving for children's education.

**Fair Distribution**: Fair distribution of money brings happiness and blessing to the family.

If you apply these methods, your family achieves financial stability.`,category:"family",author:"Khaled Al-Mansouri",date:"2025-01-25",readTime:7,views:1432,likes:268,image:"/placeholder.svg?key=family1",featured:!1}];e.s(["blogArticles",0,a])},13848,e=>{"use strict";var a=e.i(1972),i=e.i(75305),t=e.i(30499),r=e.i(13293),n=e.i(76841),o=e.i(56965),s=e.i(19367);let l=(0,e.i(10965).default)("Share2",[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]]);var u=e.i(86591),d=e.i(68793);function c(){let e=(0,t.useParams)().id,[c,h]=(0,i.useState)("uz"),[m,f]=(0,i.useState)(!1),[g,y]=(0,i.useState)(!1),p=o.blogArticles.find(a=>a.id===e);if(!p)return(0,a.jsx)("div",{className:m?"dark":"",children:(0,a.jsxs)("div",{className:"bg-background text-foreground min-h-screen flex flex-col",children:[(0,a.jsx)(r.default,{language:c,setLanguage:h,isDark:m,setIsDark:f}),(0,a.jsx)("main",{className:"flex-1 flex items-center justify-center",children:(0,a.jsxs)("p",{className:"text-muted-foreground text-lg",children:["uz"===c&&"Maqola topilmadi","ru"===c&&"Статья не найдена","en"===c&&"Article not found"]})}),(0,a.jsx)(n.default,{language:c})]})});let b=()=>"uz"===c?p.titleUz:"ru"===c?p.titleRu:p.titleEn;return(0,a.jsx)("div",{className:m?"dark":"",children:(0,a.jsxs)("div",{className:"bg-background text-foreground min-h-screen flex flex-col",children:[(0,a.jsx)(r.default,{language:c,setLanguage:h,isDark:m,setIsDark:f}),(0,a.jsxs)("main",{className:"flex-1",children:[(0,a.jsx)("div",{className:"h-96 bg-gradient-to-br from-primary/30 to-secondary/30 relative overflow-hidden",children:(0,a.jsx)("img",{src:p.image||"/placeholder.svg",alt:b(),className:"w-full h-full object-cover"})}),(0,a.jsxs)("article",{className:"max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12",children:[(0,a.jsxs)("div",{className:"mb-8 fade-in",children:[(0,a.jsx)("h1",{className:"text-4xl md:text-5xl font-serif font-bold text-foreground mb-4",children:b()}),(0,a.jsxs)("div",{className:"flex flex-wrap gap-6 text-muted-foreground mb-8 pb-8 border-b border-border",children:[(0,a.jsxs)("div",{className:"flex items-center gap-2",children:[(0,a.jsx)("div",{className:"w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center",children:(0,a.jsx)("span",{className:"font-semibold text-primary",children:p.author.charAt(0)})}),(0,a.jsxs)("div",{children:[(0,a.jsx)("p",{className:"font-semibold text-foreground",children:p.author}),(0,a.jsx)("p",{className:"text-xs",children:p.date})]})]}),(0,a.jsxs)("div",{className:"flex items-center gap-2",children:[(0,a.jsx)(u.Clock,{className:"w-5 h-5"}),(0,a.jsxs)("span",{children:[p.readTime," ","uz"===c?"daqiqa":"ru"===c?"минут":"minutes"]})]}),(0,a.jsxs)("div",{className:"flex items-center gap-2",children:[(0,a.jsx)(d.Eye,{className:"w-5 h-5"}),(0,a.jsxs)("span",{children:[p.views," ","uz"===c?"ko'rildi":"ru"===c?"просмотров":"views"]})]})]}),(0,a.jsxs)("div",{className:"flex gap-4 mb-12",children:[(0,a.jsxs)("button",{onClick:()=>y(!g),className:`flex items-center gap-2 px-6 py-3 rounded-lg transition-smooth ${g?"bg-secondary/20 text-secondary":"bg-muted text-muted-foreground hover:bg-primary/20 hover:text-primary"}`,children:[(0,a.jsx)(s.Heart,{className:`w-5 h-5 ${g?"fill-current":""}`}),(0,a.jsx)("span",{children:g?p.likes+1:p.likes})]}),(0,a.jsxs)("button",{className:"flex items-center gap-2 px-6 py-3 rounded-lg bg-muted text-muted-foreground hover:bg-primary/20 hover:text-primary transition-smooth",children:[(0,a.jsx)(l,{className:"w-5 h-5"}),(0,a.jsx)("span",{children:"uz"===c?"Ulashish":"ru"===c?"Поделиться":"Share"})]})]})]}),(0,a.jsx)("div",{className:"prose prose-invert max-w-none fade-in",children:("uz"===c?p.contentUz:"ru"===c?p.contentRu:p.contentEn).split("\n\n").map((e,i)=>(0,a.jsx)("p",{className:"mb-6 leading-relaxed whitespace-pre-wrap",children:e},i))})]})]}),(0,a.jsx)(n.default,{language:c})]})})}e.s(["default",()=>c],13848)}]);