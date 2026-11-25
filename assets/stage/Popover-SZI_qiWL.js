import{c as f}from"./createLucideIcon-OnBTwPki.js";import{r as c,j as d}from"./mount.js";import"./chart-xiozCUFx.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=f("EllipsisVertical",[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"12",cy:"5",r:"1",key:"gxeob9"}],["circle",{cx:"12",cy:"19",r:"1",key:"lyex9k"}]]);function E({show:e,origin:s="top left",className:i,style:o,children:l,...u}){const r=c.useRef(null),[n,a]=c.useState(!1);c.useEffect(()=>{if(e)return a(!1);const p=setTimeout(()=>a(!0),320);return()=>clearTimeout(p)},[e]),e&&(r.current={style:o,children:l,origin:s});const t=e||n||!r.current?{style:o,children:l,origin:s}:r.current;return d.jsx("div",{...u,className:`ss-popover${i?` ${i}`:""}`,"data-show":e||void 0,"data-instant":!e&&n||void 0,style:{"--ss-popover-origin":t.origin,...t.style},children:t.children})}export{v as E,E as P};
