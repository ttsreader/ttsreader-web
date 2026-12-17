import{r as l,j as e,L as j,n as c,O as v,k as b,e as w}from"./react-B5AREU8U.js";import{D as h,n as a,p as o}from"./index-DyI6TBn7.js";import{S as g,W as N}from"./WordsDialog-C7d4TWbh.js";import{c as r}from"./createLucideIcon-BLQqzTnE.js";import"./Sheet-RAaVZ-bM.js";import"./credits-cld62d0j.js";import"./layers-DCdT4uDi.js";import"./x-DDw9ji1O.js";import"./offer-BIudx1mT.js";import"./studio2-D7vRn4je.js";import"./catalog-rhR0GtnF.js";import"./voices-BIuUbXyD.js";import"./firebase-CmyXDtKy.js";import"./firebase-D5EWTv6n.js";import"./paths-DHj5Swgd.js";import"./storageLimits-Cp9wa-Fi.js";import"./UploadsList-DDXz31Ux.js";import"./square-DPufcefz.js";import"./ids-DqIlNaOQ.js";import"./view-DSdV6kuL.js";import"./coming-CdjGL_v1.js";/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M=[["path",{d:"M2 10v3",key:"1fnikh"}],["path",{d:"M6 6v11",key:"11sgs0"}],["path",{d:"M10 3v18",key:"yhl04a"}],["path",{d:"M14 8v7",key:"3a1oy3"}],["path",{d:"M18 5v13",key:"123xd1"}],["path",{d:"M22 10v3",key:"154ddg"}]],S=r("audio-lines",M);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],_=r("bot",A);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]],z=r("folder-open",$);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P=[["path",{d:"M9 18V5l12-2v13",key:"1jmyc2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]],T=r("music",P);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V=[["path",{d:"m6 16 6-12 6 12",key:"1b4byz"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"m16 20 2 2 4-4",key:"13tcca"}]],L=r("spell-check",V);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]],C=r("user-round",E),H=[["/w/agents",o("API & agents"),_],["/w/account",o("Account"),C]],f="flex h-10 items-center gap-2.5 whitespace-nowrap rounded-xl px-3 text-sm font-medium",d=({isActive:i})=>`${f} ${i?"bg-field text-ink":"text-muted hover:bg-field hover:text-ink"}`,I={"/w/home":o("Projects"),"/w/voices":o("Voices"),"/w/uploads":o("Uploads"),"/w/account":o("Account"),"/w/agents":o("API & agents")};function R(){const{pathname:i}=w();l.useEffect(()=>{const n=I[i.replace(/\/+$/,"")];n&&(document.title=`${a(n)} · TTSReader VoiceArt Studio`)},[i])}function ne(){R();const[i,n]=l.useState(!1),[m,p]=l.useState(""),x=h(t=>{var s;return(s=t.data.me.data)==null?void 0:s.wordsV2}),u=h(t=>!!t.data.me.data),y=t=>{p(t),setTimeout(()=>p(s=>s===t?"":s),4e3)};return e.jsxs("div",{className:"flex h-full max-[719px]:flex-col",children:[e.jsxs("nav",{"aria-label":"Studio",className:"flex w-[232px] flex-none flex-col gap-1 border-e border-line bg-surface px-3 py-4 max-[719px]:w-full max-[719px]:flex-row max-[719px]:overflow-x-auto max-[719px]:border-b max-[719px]:border-e-0 max-[719px]:py-2",children:[e.jsxs(j,{to:"/w/home",className:"mb-3 rounded-lg px-3 text-[15px] text-ink no-underline focus-visible:outline focus-visible:outline-2 max-[719px]:hidden",title:a("Your projects"),children:[e.jsx("span",{className:"font-bold",children:"TTSReader"})," ",e.jsx("span",{className:"font-medium",children:"VoiceArt Studio"})]}),e.jsxs(c,{to:"/w/home",className:d,children:[e.jsx(z,{size:18,"aria-hidden":"true"}),a("Projects")]}),e.jsxs(c,{to:"/w/voices",className:d,children:[e.jsx(S,{size:18,"aria-hidden":"true"}),a("Voices")]}),e.jsxs("button",{type:"button",className:`${f} text-muted hover:bg-field hover:text-ink`,onClick:()=>n(!0),children:[e.jsx(L,{size:18,"aria-hidden":"true"}),a("Pronunciation")]}),e.jsxs(c,{to:"/w/uploads",className:d,children:[e.jsx(T,{size:18,"aria-hidden":"true"}),a("Uploads")]}),e.jsx("span",{className:"my-2 h-px bg-line max-[719px]:mx-1 max-[719px]:my-0 max-[719px]:h-auto max-[719px]:w-px","aria-hidden":"true"}),H.map(([t,s,k])=>e.jsxs(c,{to:t,className:d,children:[e.jsx(k,{size:18,"aria-hidden":"true"}),a(s)]},t))]}),e.jsx("main",{id:"studio-main",className:"min-w-0 flex-1 overflow-y-auto",children:e.jsx(l.Suspense,{fallback:e.jsx("div",{className:"p-8","aria-busy":"true",children:e.jsx("div",{className:"h-8 w-56 animate-pulse rounded-lg bg-field"})}),children:e.jsx(v,{})})}),e.jsx(g,{})," ",i&&b.createPortal(e.jsx("div",{className:"vs co-host",children:e.jsx(N,{loaded:u,words:Array.isArray(x)?x:[],onClose:()=>n(!1),notify:y},u?"l":"n")}),document.body),m&&e.jsx("div",{role:"status",className:"fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-surface shadow-lg",children:m})]})}export{ne as AccountFrame};
