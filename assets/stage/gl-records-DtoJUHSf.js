import{j as t}from"./mount.js";import{S as o}from"./chart-xiozCUFx.js";import{R as h}from"./Roll-Cdf69lj5.js";import{A as c}from"./shared-BKzsJ0HS.js";/* empty css              */import{B as d}from"./box-BXz0xysK.js";import{c as i}from"./createLucideIcon-OnBTwPki.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n=i("FileCheck2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m3 15 2 2 4-4",key:"1lhrkk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=i("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=i("Store",[["path",{d:"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7",key:"ztvudi"}],["path",{d:"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8",key:"1b2hhj"}],["path",{d:"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4",key:"2ebpfo"}],["path",{d:"M2 7h20",key:"1fcdvo"}],["path",{d:"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7",key:"6c3vgh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=i("Warehouse",[["path",{d:"M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z",key:"gksnxg"}],["path",{d:"M6 18h12",key:"9pbo8z"}],["path",{d:"M6 14h12",key:"4cwo0f"}],["rect",{width:"12",height:"12",x:"6",y:"10",key:"apd30q"}]]),m=[{n:"Product",s:"Chew · Peach",I:d},{n:"Variant",s:"10-pack",I:w},{n:"Listing",s:"Sample store · $28.00",I:y},{n:"Inventory",s:"",I:p},{n:"Lab Result",s:"COA-DEMO-88421",I:n}];async function k(a){await a.wait(1400),await a.set({hl:!0}),await a.wait(300),await a.set({qty:10,why:"cycle count"}),await a.wait(1900),await a.set({hl:!1}),await a.wait(1e3),await a.set({hl:!0}),await a.wait(300),await a.set({qty:8,why:"2 sold"}),await a.wait(1600),await a.set({hl:!1}),await a.wait(600)}function A(){return t.jsx(o,{width:340,height:300,compact:{below:300,width:342,height:300},initial:{qty:8,hl:!1,why:""},poster:{qty:10,hl:!0,why:"cycle count"},script:k,accent:c,className:"gl gt gr",children:a=>t.jsx("div",{className:"gr-list",children:m.map(({n:s,s:r,I:l})=>{const e=s==="Inventory";return t.jsxs("div",{className:"gr-row","data-inv":e||void 0,"data-hl":e&&a.hl||void 0,"data-dim":!e&&a.hl||void 0,children:[t.jsx("span",{className:"gt-tile",children:t.jsx(l,{size:18,strokeWidth:1.9})}),t.jsxs("div",{className:"gr-name",children:[t.jsx("b",{children:s}),t.jsx("em",{children:e?t.jsx(h,{variant:"fade",children:a.why?`Back room · ${a.why}`:"Back room"}):r})]}),e&&t.jsx("b",{className:"gr-qty",children:t.jsx(h,{children:String(a.qty)})})]},s)})})})}export{A as default};
