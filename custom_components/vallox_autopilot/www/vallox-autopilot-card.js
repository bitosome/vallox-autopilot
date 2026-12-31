/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e=globalThis,t=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),a=new WeakMap;let n=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const i=this.t;if(t&&void 0===e){const t=void 0!==i&&1===i.length;t&&(e=a.get(i)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&a.set(i,e))}return e}toString(){return this.cssText}};const s=e=>new n("string"==typeof e?e:e+"",void 0,i),r=(e,...t)=>{const a=1===e.length?e[0]:t.reduce((t,i,a)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[a+1],e[0]);return new n(a,e,i)},o=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return s(t)})(e):e,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,m=globalThis,f=m.trustedTypes,g=f?f.emptyScript:"",y=m.reactiveElementPolyfillSupport,v=(e,t)=>e,b={toAttribute(e,t){switch(t){case Boolean:e=e?g:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},x=(e,t)=>!l(e,t),w={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:x};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=w){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),a=this.getPropertyDescriptor(e,i,t);void 0!==a&&c(this.prototype,e,a)}}static getPropertyDescriptor(e,t,i){const{get:a,set:n}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:a,set(t){const s=a?.call(this);n?.call(this,t),this.requestUpdate(e,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??w}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const e=u(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const e=this.properties,t=[...h(e),...p(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(o(e))}else void 0!==e&&t.push(o(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,a)=>{if(t)i.adoptedStyleSheets=a.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const t of a){const a=document.createElement("style"),n=e.litNonce;void 0!==n&&a.setAttribute("nonce",n),a.textContent=t.cssText,i.appendChild(a)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),a=this.constructor._$Eu(e,i);if(void 0!==a&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:b).toAttribute(t,i.type);this._$Em=e,null==n?this.removeAttribute(a):this.setAttribute(a,n),this._$Em=null}}_$AK(e,t){const i=this.constructor,a=i._$Eh.get(e);if(void 0!==a&&this._$Em!==a){const e=i.getPropertyOptions(a),n="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:b;this._$Em=a;const s=n.fromAttribute(t,e.type);this[a]=s??this._$Ej?.get(a)??s,this._$Em=null}}requestUpdate(e,t,i,a=!1,n){if(void 0!==e){const s=this.constructor;if(!1===a&&(n=this[e]),i??=s.getPropertyOptions(e),!((i.hasChanged??x)(n,t)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:a,wrapped:n},s){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),!0!==n||void 0!==s)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===a&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,a=this[t];!0!==e||this._$AL.has(t)||void 0===a||this.C(t,void 0,i,a)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[v("elementProperties")]=new Map,$[v("finalized")]=new Map,y?.({ReactiveElement:$}),(m.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const k=globalThis,_=e=>e,A=k.trustedTypes,C=A?A.createPolicy("lit-html",{createHTML:e=>e}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,z="?"+E,T=`<${z}>`,R=document,M=()=>R.createComment(""),N=e=>null===e||"object"!=typeof e&&"function"!=typeof e,P=Array.isArray,U="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,D=/-->/g,q=/>/g,H=RegExp(`>|${U}(?:([^\\s"'>=/]+)(${U}*=${U}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),L=/'/g,I=/"/g,F=/^(?:script|style|textarea|title)$/i,B=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),j=B(1),W=B(2),G=Symbol.for("lit-noChange"),V=Symbol.for("lit-nothing"),X=new WeakMap,Y=R.createTreeWalker(R,129);function K(e,t){if(!P(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==C?C.createHTML(t):t}const J=(e,t)=>{const i=e.length-1,a=[];let n,s=2===t?"<svg>":3===t?"<math>":"",r=O;for(let t=0;t<i;t++){const i=e[t];let o,l,c=-1,d=0;for(;d<i.length&&(r.lastIndex=d,l=r.exec(i),null!==l);)d=r.lastIndex,r===O?"!--"===l[1]?r=D:void 0!==l[1]?r=q:void 0!==l[2]?(F.test(l[2])&&(n=RegExp("</"+l[2],"g")),r=H):void 0!==l[3]&&(r=H):r===H?">"===l[0]?(r=n??O,c=-1):void 0===l[1]?c=-2:(c=r.lastIndex-l[2].length,o=l[1],r=void 0===l[3]?H:'"'===l[3]?I:L):r===I||r===L?r=H:r===D||r===q?r=O:(r=H,n=void 0);const h=r===H&&e[t+1].startsWith("/>")?" ":"";s+=r===O?i+T:c>=0?(a.push(o),i.slice(0,c)+S+i.slice(c)+E+h):i+E+(-2===c?t:h)}return[K(e,s+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),a]};class Z{constructor({strings:e,_$litType$:t},i){let a;this.parts=[];let n=0,s=0;const r=e.length-1,o=this.parts,[l,c]=J(e,t);if(this.el=Z.createElement(l,i),Y.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(a=Y.nextNode())&&o.length<r;){if(1===a.nodeType){if(a.hasAttributes())for(const e of a.getAttributeNames())if(e.endsWith(S)){const t=c[s++],i=a.getAttribute(e).split(E),r=/([.?@])?(.*)/.exec(t);o.push({type:1,index:n,name:r[2],strings:i,ctor:"."===r[1]?ae:"?"===r[1]?ne:"@"===r[1]?se:ie}),a.removeAttribute(e)}else e.startsWith(E)&&(o.push({type:6,index:n}),a.removeAttribute(e));if(F.test(a.tagName)){const e=a.textContent.split(E),t=e.length-1;if(t>0){a.textContent=A?A.emptyScript:"";for(let i=0;i<t;i++)a.append(e[i],M()),Y.nextNode(),o.push({type:2,index:++n});a.append(e[t],M())}}}else if(8===a.nodeType)if(a.data===z)o.push({type:2,index:n});else{let e=-1;for(;-1!==(e=a.data.indexOf(E,e+1));)o.push({type:7,index:n}),e+=E.length-1}n++}}static createElement(e,t){const i=R.createElement("template");return i.innerHTML=e,i}}function Q(e,t,i=e,a){if(t===G)return t;let n=void 0!==a?i._$Co?.[a]:i._$Cl;const s=N(t)?void 0:t._$litDirective$;return n?.constructor!==s&&(n?._$AO?.(!1),void 0===s?n=void 0:(n=new s(e),n._$AT(e,i,a)),void 0!==a?(i._$Co??=[])[a]=n:i._$Cl=n),void 0!==n&&(t=Q(e,n._$AS(e,t.values),n,a)),t}class ee{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,a=(e?.creationScope??R).importNode(t,!0);Y.currentNode=a;let n=Y.nextNode(),s=0,r=0,o=i[0];for(;void 0!==o;){if(s===o.index){let t;2===o.type?t=new te(n,n.nextSibling,this,e):1===o.type?t=new o.ctor(n,o.name,o.strings,this,e):6===o.type&&(t=new re(n,this,e)),this._$AV.push(t),o=i[++r]}s!==o?.index&&(n=Y.nextNode(),s++)}return Y.currentNode=R,a}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class te{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,a){this.type=2,this._$AH=V,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Q(this,e,t),N(e)?e===V||null==e||""===e?(this._$AH!==V&&this._$AR(),this._$AH=V):e!==this._$AH&&e!==G&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>P(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==V&&N(this._$AH)?this._$AA.nextSibling.data=e:this.T(R.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,a="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=Z.createElement(K(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===a)this._$AH.p(t);else{const e=new ee(a,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=X.get(e.strings);return void 0===t&&X.set(e.strings,t=new Z(e)),t}k(e){P(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,a=0;for(const n of e)a===t.length?t.push(i=new te(this.O(M()),this.O(M()),this,this.options)):i=t[a],i._$AI(n),a++;a<t.length&&(this._$AR(i&&i._$AB.nextSibling,a),t.length=a)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=_(e).nextSibling;_(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ie{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,a,n){this.type=1,this._$AH=V,this._$AN=void 0,this.element=e,this.name=t,this._$AM=a,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=V}_$AI(e,t=this,i,a){const n=this.strings;let s=!1;if(void 0===n)e=Q(this,e,t,0),s=!N(e)||e!==this._$AH&&e!==G,s&&(this._$AH=e);else{const a=e;let r,o;for(e=n[0],r=0;r<n.length-1;r++)o=Q(this,a[i+r],t,r),o===G&&(o=this._$AH[r]),s||=!N(o)||o!==this._$AH[r],o===V?e=V:e!==V&&(e+=(o??"")+n[r+1]),this._$AH[r]=o}s&&!a&&this.j(e)}j(e){e===V?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ae extends ie{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===V?void 0:e}}class ne extends ie{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==V)}}class se extends ie{constructor(e,t,i,a,n){super(e,t,i,a,n),this.type=5}_$AI(e,t=this){if((e=Q(this,e,t,0)??V)===G)return;const i=this._$AH,a=e===V&&i!==V||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==V&&(i===V||a);a&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class re{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Q(this,e)}}const oe=k.litHtmlPolyfillSupport;oe?.(Z,te),(k.litHtmlVersions??=[]).push("3.3.3");const le=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let ce=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const a=i?.renderBefore??t;let n=a._$litPart$;if(void 0===n){const e=i?.renderBefore??null;a._$litPart$=n=new te(t.insertBefore(M(),e),e,void 0,i??{})}return n._$AI(e),n})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return G}};ce._$litElement$=!0,ce.finalized=!0,le.litElementHydrateSupport?.({LitElement:ce});const de=le.litElementPolyfillSupport;de?.({LitElement:ce}),(le.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const he=1,pe=2,ue=3,me=4,fe=e=>(...t)=>({_$litDirective$:e,values:t});class ge{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ye=e=>void 0===e.strings,ve={},be=fe(class extends ge{constructor(e){if(super(e),e.type!==ue&&e.type!==he&&e.type!==me)throw Error("The `live` directive is not allowed on child or event bindings");if(!ye(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===G||t===V)return t;const i=e.element,a=e.name;if(e.type===ue){if(t===i[a])return G}else if(e.type===me){if(!!t===i.hasAttribute(a))return G}else if(e.type===he&&i.getAttribute(a)===t+"")return G;return((e,t=ve)=>{e._$AH=t;
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */})(e),t}}),xe=r`
  ${s("\n  :host {\n    display: block;\n    /* Chip styling variables */\n    --chip-padding: 2px 2px;\n    --chip-text-font-weight: 700;\n    --chip-text-font-size: var(--chip-font-size, 12px);\n    --chip-background-color: color-mix(in srgb, var(--primary-text-color) 9%, transparent);\n    --chip-border-radius: var(--ha-badge-border-radius, 999px);\n    --chip-gap: 6px;\n    --main-light-on-bg: linear-gradient(135deg,#ffcf57,#ffb200);\n    --main-light-off-bg: rgba(0,0,0,0.06);\n    --main-light-icon-on-color: #ffffff;\n    --main-light-icon-off-color: var(--secondary-text-color);\n    --switch-on-color: var(--switch-on-yellow, #ffc107);\n    --switch-smart-on-color: var(--switch-on-green, #00c853);\n    --switch-lock-unlocked-color: var(--switch-unlocked-red, #e53935);\n    --lock-spinner-color: var(--primary-text-color, #ffffff);\n    --switch-chip-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --switch-icon-size: 28px;\n    --ac-chip-bg-off: rgba(158,158,158,0.95);\n    --ac-chip-bg-cool: #00aaff;\n    --ac-chip-bg-heat: #ff7043;\n    --ac-chip-bg-dry: #ffca28;\n    --ac-chip-bg-fan: #66bb6a;\n    --ac-chip-bg-auto: #26c6da;\n    --ac-chip-bg-default: rgba(0,0,0,0.06);\n    --ac-chip-icon-color: #ffffff;\n    --ac-chip-icon-off-color: #ffffff;\n    --ac-fan-color-off: gray;\n    --ac-fan-color-cool: #00aaff;\n    --ac-fan-color-heat: #ff7043;\n    --ac-fan-color-dry: #ffca28;\n    --ac-fan-color-fan: #66bb6a;\n    --ac-fan-color-auto: #26c6da;\n    --ac-fan-color-default: var(--paper-item-icon-color);\n    --thermostat-heating-color: #ff7043;\n    --thermostat-idle-color: #66bb6a;\n    --thermostat-off-color: gray;\n    --thermostat-pill-heating-bg: var(--state-climate-heat-color, #ff7043);\n    --thermostat-pill-heating-fg: var(--primary-background-color, #fff);\n    --thermostat-pill-idle-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --thermostat-pill-idle-fg: var(--secondary-text-color);\n\n    /* Shared semantic status palette (single source of truth across cards) */\n    --status-on-color: #ffc107;\n    --status-active-color: #42a5f5;\n    --status-success-color: #66bb6a;\n    --status-alert-color: #e53935;\n    --status-warn-color: #ff9800;\n    --status-caution-color: #ffca28;\n    --status-cool-color: #00aaff;\n    --status-heat-color: #ff7043;\n    --status-dry-color: #ffca28;\n    --status-fan-color: #66bb6a;\n    --status-auto-color: #26c6da;\n    --status-smartplug-on-color: #ff9800;\n    --status-presence-color: #42a5f5;\n    --status-icon-on-color: #ffffff;\n\n    /* Positioning variables */\n    --tile-padding: 8px;\n    --tile-padding-large: 12px;\n    --chip-z-index: 3;\n    --tile-z-index: 2;\n    --glow-z-index: 1;\n\n    /* Tile shape control */\n    /* Rounder than a chip and tighter than the card around the tiles. */\n    --tile-border-radius: min(16px, var(--ha-card-border-radius, 16px));\n\n    /* Common gaps and spacing */\n    --small-gap: 2px;\n    --medium-gap: 6px;\n    --large-gap: 12px;\n    /* Between tiles, and between a tile and the row under it. */\n    --tile-gap: 8px;\n\n    /* Shadow variables */\n    /* Tiles are flat: the face separates them, and only a glow surrounds one. */\n    --tile-shadow-default: none;\n    --tile-shadow-hover: none;\n    --tile-shadow-active: 0 18px 40px var(--pulse-strong, rgba(0,0,0,0.18)), 0 6px 18px var(--pulse-weak, rgba(0,0,0,0.10));\n  }\n")}
`,we={close:"mdi:close",settings:"mdi:cog-outline",details:"mdi:information-outline",history:"mdi:history",back:"mdi:arrow-left",next:"mdi:chevron-right",expand:"mdi:chevron-down",drag:"mdi:drag",add:"mdi:plus",remove:"mdi:minus",check:"mdi:check",edit:"mdi:pencil-outline",undo:"mdi:undo",search:"mdi:magnify"};function $e(e){return j`<ha-icon .icon=${we[e]} aria-hidden="true"></ha-icon>`}const ke=r`
  :host {
    --family-gap: 12px;
    --family-grid-gap: 8px;
    --family-surface: var(
      --ha-card-background,
      var(--card-background-color, #fff)
    );
    /* The Space Hub tile faces. Opaque, so a glow shows around a tile and never through it. */
    --tile-face: color-mix(in srgb, var(--family-surface) 91%, var(--primary-text-color) 9%);
    --tile-face-active: color-mix(in srgb, var(--family-surface) 86%, var(--primary-text-color) 14%);
    --family-tile: var(--tile-face);
    /* Secondary text on the brighter active face, where the plain secondary colour is too faint. */
    --family-muted-active: color-mix(in srgb, var(--secondary-text-color) 50%, var(--primary-text-color));
    /* Icon discs and status chips at rest, and a dark icon on the amber, green and blue
       fills: white is unreadable there in every theme. */
    --disc-rest: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
    --icon-on-fill: rgba(0, 0, 0, 0.82);
    --family-muted: var(--secondary-text-color);
    --family-radius: var(--ha-card-border-radius, 24px);
    --family-font: var(
      --ha-font-family-body,
      var(--paper-font-body1_-_font-family, inherit)
    );
    font-family: var(--family-font);
    /* Semantic aliases: one resolution order for every card. The HA theme's
       --success/--warning/--error-color win, so user themes keep working; the
       family --status-* palette is the fallback. Card CSS uses these aliases. */
    --family-success: var(--success-color, var(--status-success-color, #66bb6a));
    --family-caution: var(--status-caution-color, #ffca28);
    --family-warning: var(--warning-color, var(--status-warn-color, #ff9800));
    --family-error: var(--error-color, var(--status-alert-color, #e53935));
    /* The same tones as words: at least 4.5:1 on a resting tile face in the owner's theme and in
       Home Assistant's own dark and light themes. */
    --family-accent-text: color-mix(in srgb, var(--primary-color) 55%, var(--primary-text-color));
    --family-active-text: color-mix(in srgb, var(--family-active) 55%, var(--primary-text-color));
    --family-heat-text: color-mix(in srgb, var(--status-heat-color, #ff7043) 45%, var(--primary-text-color));
    --family-success-text: color-mix(in srgb, var(--family-success) 60%, var(--primary-text-color));
    --family-caution-text: color-mix(in srgb, var(--family-caution) 40%, var(--primary-text-color));
    --family-warning-text: color-mix(in srgb, var(--family-warning) 45%, var(--primary-text-color));
    --family-error-text: color-mix(in srgb, var(--family-error) 55%, var(--primary-text-color));
    --family-active: var(--status-active-color, #42a5f5);
    /* Readable text colour for missing data; always paired with a text label. */
    --family-unavailable: var(--secondary-text-color);
  }
  .family-icon-button {
    display: inline-grid;
    place-items: center;
    min-width: 44px;
    min-height: 44px;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    cursor: pointer;
    flex: 0 0 44px;
    touch-action: manipulation;
  }
  .family-icon-button ha-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
  }
  .family-icon-button:focus-visible,
  .family-action:focus-visible,
  .family-chip:is(button):focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 3px;
  }
  .family-icon-button:disabled,
  .family-action:disabled {
    opacity: 0.45;
    cursor: default;
  }
  .family-action[aria-busy="true"] {
    opacity: 1;
    cursor: progress;
  }
  .family-visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }
  .family-action {
    min-width: 44px;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    padding: 8px 14px;
    border: 0;
    border-radius: var(--chip-border-radius, 999px);
    background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    color: var(--primary-text-color);
    font: inherit;
    font-family: var(--family-font);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
    cursor: pointer;
    touch-action: manipulation;
  }
  .family-action ha-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
  }
  .family-action.primary {
    background: var(--primary-color);
    color: var(--text-primary-color, var(--primary-background-color));
  }
  .family-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 28px;
    padding: 4px 8px;
    border-radius: var(--chip-border-radius, 999px);
    background: var(--chip-background-color);
    font: inherit;
    font-family: var(--family-font);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }
  button.family-chip {
    min-height: 44px;
    cursor: pointer;
  }
  .family-surface {
    position: relative;
    z-index: 1;
    background: var(--family-tile);
    border-radius: var(--tile-border-radius, 12px);
    box-shadow: var(--tile-shadow-default);
  }
  /* A large tile whose device is at work: the brighter face of a tile that is on, with its glow. */
  .family-surface.on {
    --secondary-text-color: var(--family-muted-active);
    background: var(--tile-face-active);
  }
  /* The fill of an icon disc while on, in a tile and in a row. */
  :is(.family-device-disc, .family-row-disc).on {
    background: var(--switch-on-color, #ffc107);
    color: var(--icon-on-fill);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="power"] {
    background: var(--switch-smart-on-color, #00c853);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="alert"] {
    background: var(--switch-lock-unlocked-color, #e53935);
    color: var(--status-icon-on-color, #ffffff);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="heat"] {
    background: var(--status-heat-color, #ff7043);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="active"] {
    background: var(--family-active);
  }
  @media (hover: hover) {
    .family-icon-button:not(:disabled):hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-action,
    .family-icon-button {
      transition: none !important;
      animation: none !important;
    }
  }
`,_e=r`
  .family-header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 4px 4px 4px;
  }
  /* The disc of a room in Space Hub, in its size and place. */
  .family-brand {
    width: 56px;
    height: 56px;
    flex: 0 0 56px;
    border-radius: 31%;
    display: grid;
    place-items: center;
    background: var(--disc-rest);
    color: var(--secondary-text-color);
    transition: background-color 0.16s ease, color 0.16s ease;
  }
  .family-brand ha-icon {
    width: 36px;
    height: 36px;
    --mdc-icon-size: 36px;
  }
  /* The device is at work: the disc lights up, as a room's does with its light. */
  .family-brand.on {
    background: var(--family-brand-fill, var(--family-active));
    color: var(--icon-on-fill);
  }
  .family-identity {
    min-width: 0;
    flex: 1;
  }
  /* The title with its state chip beside it. */
  .family-title-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 8px;
    min-width: 0;
  }
  .family-title {
    font-size: 18px;
    font-weight: 700;
    line-height: 1.25;
    margin: 0;
    overflow-wrap: anywhere;
  }
  .family-subtitle {
    margin-top: 4px;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }
  @media (prefers-reduced-motion: reduce) {
    .family-brand { transition: none; }
  }
`,Ae=r`
  .family-telemetry {
    display: grid;
    grid-template-columns: repeat(
      var(--family-telemetry-columns, 3),
      minmax(0, 1fr)
    );
    padding: 8px 0;
  }
  .family-telemetry-cell {
    min-width: 0;
    min-height: 48px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 5px;
    padding: 4px 12px;
    border: 0;
    border-inline-end: 1px solid
      color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    background: transparent;
    text-align: start;
    color: inherit;
    font: inherit;
  }
  .family-telemetry-cell:last-child {
    border-inline-end: 0;
  }
  .family-telemetry-label {
    font-size: 12px;
    color: var(--secondary-text-color);
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .family-telemetry-value {
    max-width: 100%;
    font-size: 13px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  /* Small readings inside a tile, as in Space Hub's weather: the icon on the left of both lines,
   * and a fainter face of its own instead of a line between them. */
  .family-telemetry.icons {
    gap: 6px;
    padding: 0;
  }
  .family-telemetry.icons .family-telemetry-cell {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    grid-auto-rows: auto;
    align-content: center;
    align-items: center;
    justify-items: start;
    gap: 1px 7px;
    min-height: 44px;
    padding: 5px 8px;
    border: 0;
    border-radius: calc(var(--tile-border-radius, 12px) - 4px);
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
  }
  .family-telemetry.icons ha-icon {
    grid-row: 1 / span 2;
    display: flex;
    width: 20px;
    height: 20px;
    --mdc-icon-size: 20px;
    color: var(--secondary-text-color);
  }
  .family-telemetry.icons .on ha-icon {
    color: var(--family-active-text);
  }
  .family-telemetry.icons .on.heat ha-icon {
    color: var(--family-heat-text);
  }
  .family-telemetry.icons .family-telemetry-label {
    font-size: 11px;
    line-height: 1.3;
  }
  .family-telemetry.icons .family-telemetry-value {
    line-height: 1.3;
  }
  /* "Unavailable" stays one word in a third of a phone. */
  .family-telemetry.icons .family-telemetry-value.family-unavailable {
    font-size: 11px;
    font-weight: 400;
  }
  button.family-telemetry-cell {
    cursor: pointer;
  }
  button.family-telemetry-cell:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: -3px;
  }
  @container (max-width:340px) {
    .family-telemetry-cell {
      padding-inline: 10px;
    }
    .family-telemetry.icons {
      gap: 4px;
    }
    .family-telemetry.icons .family-telemetry-cell {
      column-gap: 5px;
      padding-inline: 5px;
    }
    .family-telemetry.icons .family-telemetry-value.family-unavailable {
      font-size: 10px;
    }
  }
`,Ce=r`
  .family-dialog {
    --family-safe-top: var(
      --safe-area-inset-top,
      env(safe-area-inset-top, 0px)
    );
    --family-safe-bottom: var(
      --safe-area-inset-bottom,
      env(safe-area-inset-bottom, 0px)
    );
    --family-safe-left: var(
      --safe-area-inset-left,
      env(safe-area-inset-left, 0px)
    );
    --family-safe-right: var(
      --safe-area-inset-right,
      env(safe-area-inset-right, 0px)
    );
    --family-available-height: calc(
      100vh - 24px - var(--family-safe-top) - var(--family-safe-bottom)
    );
    position: fixed;
    inset: calc(12px + var(--family-safe-top))
      calc(12px + var(--family-safe-right))
      calc(12px + var(--family-safe-bottom))
      calc(12px + var(--family-safe-left));
    margin: auto;
    padding: 0;
    box-sizing: border-box;
    width: calc(
      100vw - 24px - var(--family-safe-left) - var(--family-safe-right)
    );
    max-width: var(--family-dialog-width, 480px);
    max-height: var(--family-available-height);
    border: 1px solid var(--divider-color, #8883);
    border-radius: var(--family-radius, 24px);
    color: var(--primary-text-color);
    background: var(--family-surface);
    box-shadow: 0 24px 90px #0005;
    overflow: hidden;
    font-family: var(--family-font);
  }
  .family-dialog[open] {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr) auto;
  }
  .family-dialog.long {
    height: min(760px, var(--family-available-height));
  }
  .family-dialog::backdrop {
    background: #070a1480;
    backdrop-filter: blur(4px);
  }
  .family-dialog-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 16px;
    border-bottom: 1px solid var(--divider-color, #8883);
  }
  .family-dialog-header h2,
  .family-dialog-header h3 {
    min-width: 0;
    margin: 0;
    font-size: 18px;
    font-weight: 650;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .family-dialog-body {
    min-width: 0;
    min-height: 0;
    padding: 16px;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
  .family-dialog-footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
    padding: 12px 16px;
    border-top: 1px solid var(--divider-color, #8883);
  }
  .family-dialog-footer.equal {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: stretch;
  }
  .family-dialog-footer.equal > .family-action {
    min-width: 0;
    width: 100%;
    min-height: 48px;
    white-space: normal;
    overflow-wrap: anywhere;
  }
  .family-dialog button:focus-visible,
  .family-dialog input:focus-visible,
  .family-dialog select:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .family-dialog input,
  .family-dialog select {
    font-size: 16px;
  }
  @supports (height: 100dvh) {
    .family-dialog {
      --family-available-height: calc(
        100dvh - 24px - var(--family-safe-top) - var(--family-safe-bottom)
      );
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-dialog,
    .family-dialog * {
      animation: none !important;
      transition: none !important;
    }
  }
`,Se=new WeakMap;function Ee(e,t={}){if(e.open)return;Se.get(e)?.cleanup();const i=t.opener||function(e){let t=e.activeElement;for(;t&&t.shadowRoot&&t.shadowRoot.activeElement;)t=t.shadowRoot.activeElement;return t instanceof HTMLElement?t:void 0}(e.ownerDocument);let a=!1;const n=t=>{const i=e.getBoundingClientRect();return t.target===e&&(t.clientX<i.left||t.clientX>i.right||t.clientY<i.top||t.clientY>i.bottom)},s=e=>{a=n(e)},r=e=>{const i=a&&n(e);a=!1,i&&t.onBackdrop?.()},o=()=>{a=!1},l=()=>{e.removeEventListener("close",c),e.removeEventListener("pointerdown",s),e.removeEventListener("pointerup",r),e.removeEventListener("pointercancel",o),Se.delete(e)},c=()=>{l(),i?.isConnected&&!i.closest("[inert]")&&i.focus({preventScroll:!0})};e.addEventListener("close",c),e.addEventListener("pointerdown",s),e.addEventListener("pointerup",r),e.addEventListener("pointercancel",o),Se.set(e,{opener:i,cleanup:l});try{e.showModal()}catch(e){throw l(),e}t.initialFocus?.focus({preventScroll:!0})}function ze(e){e&&(Se.get(e)?.cleanup(),e.open&&e.close())}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Te=(e,t)=>{const i=e._$AN;if(void 0===i)return!1;for(const e of i)e._$AO?.(t,!1),Te(e,t);return!0},Re=e=>{let t,i;do{if(void 0===(t=e._$AM))break;i=t._$AN,i.delete(e),e=t}while(0===i?.size)},Me=e=>{for(let t;t=e._$AM;e=t){let i=t._$AN;if(void 0===i)t._$AN=i=new Set;else if(i.has(e))break;i.add(e),Ue(t)}};function Ne(e){void 0!==this._$AN?(Re(this),this._$AM=e,Me(this)):this._$AM=e}function Pe(e,t=!1,i=0){const a=this._$AH,n=this._$AN;if(void 0!==n&&0!==n.size)if(t)if(Array.isArray(a))for(let e=i;e<a.length;e++)Te(a[e],!1),Re(a[e]);else null!=a&&(Te(a,!1),Re(a));else Te(this,e)}const Ue=e=>{e.type==pe&&(e._$AP??=Pe,e._$AQ??=Ne)};class Oe extends ge{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,i){super._$AT(e,t,i),Me(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(Te(this,e),Re(this))}setValue(e){if(ye(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}}const De=new WeakMap,qe=fe(class extends Oe{render(e){return V}update(e,[t]){const i=t!==this.G;return i&&this.rt(void 0),(i||this.lt!==this.ct)&&(this.G=t,this.ht=e.options?.host,this.rt(this.ct=e.element)),V}rt(e){if(void 0!==this.G)if(this.isConnected||(e=void 0),"function"==typeof this.G){const t=this.ht??globalThis;let i=De.get(t);void 0===i&&(i=new WeakMap,De.set(t,i)),void 0!==i.get(this.G)&&this.G.call(this.ht,void 0),i.set(this.G,e),void 0!==e&&this.G.call(this.ht,e)}else this.G.value=e}get lt(){return"function"==typeof this.G?De.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});class He{constructor(e,t={}){this.host=e,this.options=t,this.routes=[],this.focusAfterUpdate=!1,this.revision=0,this.scrollPositions=new Map,this.confirmationScroll=0,this.returnToDraft=!1,this.confirmation="",this.notice="",this.back=()=>this.canBack?this.attempt("back",()=>{const e=this.current;this.routes.pop(),this.update(e)}):this.close(),this.close=()=>this.attempt("close",()=>this.forceClose()),this.requestBack=()=>this.back(),this.requestClose=()=>this.close(),this.keepEditing=()=>{this.confirmation="",this.deferred=void 0,this.notice="",this.returnToDraft=!0,this.focusAfterUpdate=!0,this.host.requestUpdate()},this.discardAndContinue=()=>{this.deferred?.()},this.onCancel=e=>{e.preventDefault(),this.confirmation?this.keepEditing():this.close()},this.dialogRef=e=>{const t=e;this.dialog&&t!==this.dialog&&ze(this.dialog),this.dialog=t},e.addController?.(this)}get current(){return this.routes[this.routes.length-1]}get stack(){return[...this.routes]}get active(){return this.routes.length>0}get canBack(){return this.routes.length>1}get generation(){return this.revision}isCurrent(e){return this.active&&e===this.revision}configure(e){this.options=e}update(e){e&&this.dialog&&this.scrollPositions.set(e,this.dialog.querySelector(".family-dialog-body")?.scrollTop||0),this.confirmation="",this.notice="",this.deferred=void 0,this.revision++,this.focusAfterUpdate=!0,this.options.onChange?.(this.current,e),this.host.requestUpdate()}open(e,t){return this.attempt("navigate",()=>{const i=this.current;this.active||(this.opener=t),this.scrollPositions.clear(),this.routes=[e],this.update(i)})}push(e){return this.attempt("navigate",()=>{const t=this.current;this.routes.push(e),this.update(t)})}replace(e){return this.attempt("navigate",()=>{const t=this.current;this.routes.splice(Math.max(0,this.routes.length-1),1,e),this.update(t)})}forceClose(e=!0){if(!this.active)return;const t=this.current;var i;e?(i=this.dialog,i?.open&&i.close()):ze(this.dialog),this.routes=[],this.update(t),this.options.onClose?.()}handoff(e){return this.attempt("close",()=>{this.forceClose(!1),e()})}attempt(e,t){const i=this.active?this.options.guard?.(e,this.current):void 0;if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",this.host.requestUpdate(),!1;if(i?.dirty){if(!this.confirmation){const e=this.dialog?.getRootNode();this.confirmationFocus=e?.activeElement instanceof HTMLElement?e.activeElement:void 0,this.confirmationScroll=this.dialog?.querySelector(".family-dialog-body")?.scrollTop||0}return this.confirmation=i.message||"Discard unsaved changes?",this.deferred=()=>{const i=this.options.guard?.(e,this.current);if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",void this.host.requestUpdate();i?.discard?.(),t()},this.focusAfterUpdate=!0,this.host.requestUpdate(),!1}return t(),!0}hostUpdated(){if(this.dialog&&this.active&&(Ee(this.dialog,{opener:this.opener,onBackdrop:this.close}),this.focusAfterUpdate)){this.focusAfterUpdate=!1;const e=this.dialog.querySelector(".family-dialog-body");if(this.returnToDraft&&(this.returnToDraft=!1,e&&(e.scrollTop=this.confirmationScroll),this.confirmationFocus?.isConnected&&this.dialog.contains(this.confirmationFocus)))return void this.confirmationFocus.focus({preventScroll:!0});e&&!this.confirmation&&this.current&&(e.scrollTop=this.scrollPositions.get(this.current)||0);const t=this.dialog.querySelector("[data-family-initial-focus]");(this.confirmation?this.dialog.querySelector("[data-family-keep]"):t||this.dialog.querySelector("[data-family-heading]"))?.focus({preventScroll:!0})}}hostDisconnected(){ze(this.dialog),this.dialog=void 0,this.routes=[],this.scrollPositions.clear(),this.confirmationFocus=void 0,this.returnToDraft=!1,this.deferred=void 0,this.confirmation="",this.notice="",this.revision++}}function Le(e,t){return e.active?j`<dialog
    class="family-dialog ${t.long?"long":""} ${t.className||""}"
    id=${t.id||V}
    style=${t.wide?"--family-dialog-width:720px":""}
    aria-label=${t.title}
    aria-describedby=${t.ariaDescribedBy||V}
    @cancel=${e.onCancel}
    ${qe(e.dialogRef)}
  >
    <header class="family-dialog-header">
      ${e.canBack&&!e.confirmation?j`<button
            type="button"
            class="family-icon-button"
            title="Back"
            aria-label="Back"
            @click=${e.back}
          >
            ${$e("back")}
          </button>`:V}
      <h2 tabindex="-1" data-family-heading>${e.confirmation?"Unsaved changes":t.title}</h2>
      ${i=`Close ${t.title}`,a=e.close,j`<button
    type="button"
    class="family-icon-button"
    title="Close"
    aria-label=${i}
    @click=${a}
  >
    ${$e("close")}
  </button>`}
    </header>
    <div class="family-dialog-body ${t.bodyClass||""}">
      ${e.notice?j`<p class="family-notice" role="status">${e.notice}</p>`:V}
      ${e.confirmation?j`<section aria-label="Unsaved changes">
            <p class="family-message">${e.confirmation}</p>
          </section>`:V}
      <div ?hidden=${!!e.confirmation}>${t.content}</div>
    </div>
    ${e.confirmation?j`<footer class="family-dialog-footer equal">
          <button class="family-action" type="button" data-family-keep @click=${e.keepEditing}>
            Keep editing
          </button>
          <button class="family-action destructive" type="button" @click=${e.discardAndContinue}>
            Discard changes
          </button>
        </footer>`:null!=t.footer&&t.footer!==V&&!1!==t.footer?j`<footer class="family-dialog-footer ${"equal"===t.footerLayout?"equal":""}">${t.footer}</footer>`:V}
  </dialog>`:V;var i,a}
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ie=e=>e??V,Fe=e=>null!=e&&Number.isFinite(e)?Math.min(100,Math.max(0,e)):void 0;function Be(e){const{value:t,target:i,tone:a,valueText:n,range:s}=function(e){const t=Fe(e.value),i=Fe(e.target),a=Fe(e.range?.from),n=Fe(e.range?.to);return{value:t,target:i,range:void 0!==a&&void 0!==n&&n>a?{from:a,width:n-a}:void 0,tone:e.tone||"accent",valueText:e.valueText??(void 0===t?"Unavailable":`${Math.round(t)}%`)}}(e);return j`<div
    class="family-level-meter ${e.className||""}"
    role=${e.role||"meter"}
    aria-label=${e.label}
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow=${Ie(t)}
    aria-valuetext=${n}
  >${void 0===s?V:j`<span class="family-level-range" style=${`left:${s.from}%;width:${s.width}%`}></span>`}<span class="family-level-fill" data-tone=${a} style=${`width:${t??0}%`}></span>${void 0===i?V:j`<span class="family-level-target" style=${`left:clamp(1px, ${i}%, calc(100% - 1px))`}></span>`}</div>`}const je=r`
  .family-level-meter {
    position: relative;
    height: 6px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
    overflow: hidden;
  }
  /* Behind the fill: a level already above the range's start covers that part. */
  .family-level-range {
    position: absolute;
    top: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      135deg,
      color-mix(in srgb, var(--primary-text-color) 38%, transparent) 0 1.5px,
      transparent 1.5px 4.5px
    );
  }
  .family-level-fill {
    position: relative;
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--family-level-color, var(--family-tone, var(--primary-color)));
    transition: width 0.3s;
  }
  .family-level-target {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 2px;
    transform: translateX(-1px);
    background: var(--primary-text-color);
    opacity: 0.6;
  }
  @media (prefers-reduced-motion: reduce) {
    .family-level-fill {
      transition: none;
    }
  }
`,We={accent:"mdi:information-outline",success:"mdi:check-circle-outline",caution:"mdi:alert-outline",warning:"mdi:alert-outline",error:"mdi:alert-circle-outline",unavailable:"mdi:help-circle-outline"},Ge=e=>e?j`<ha-icon .icon=${e} aria-hidden="true"></ha-icon>`:V;function Ve(){return j`<span class="family-pending-indicator" aria-hidden="true"></span>`}function Xe(e){return e.icon?j`<span
        class=${e.on?"family-row-disc on":"family-row-disc"}
        data-tone=${e.on?"neutral":e.tone||"neutral"}
        data-device-tone=${Ie(e.on?e.activeTone||"on":void 0)}
        >${Ge(e.icon)}</span
      >`:V}const Ye=(e,t)=>j`<span class="family-control-copy"
  ><strong>${e}</strong>${t?j`<small>${t}</small>`:V}</span
>`;function Ke(e){return j`<button
    type="button"
    class="family-action ${function(e){return e.emphasis&&"secondary"!==e.emphasis?e.emphasis:[e.primary?"primary":"",e.destructive?"destructive":""].filter(Boolean).join(" ")}(e)} ${e.className||""}"
    title=${e.title||e.label}
    aria-label=${Ie(e.ariaLabel)}
    aria-haspopup=${Ie(e.hasPopup)}
    ?data-family-initial-focus=${!!e.initialFocus}
    ?disabled=${!!e.disabled&&!e.pending}
    aria-disabled=${e.disabled||e.pending?"true":"false"}
    aria-busy=${e.pending?"true":"false"}
    @click=${e.pending?V:e.onClick}
  >
    ${e.pending?Ve():Ge(e.icon)}${e.pending?e.pendingLabel||"Saving…":e.label}
  </button>`}function Je(e){const t=e.pending?Ve():Ge(e.icon);return j`<button
    type="button"
    class="family-action family-toggle ${e.className||""}"
    aria-pressed=${e.pressed?"true":"false"}
    title=${e.title||e.label}
    aria-label=${Ie(e.ariaLabel)}
    ?disabled=${!!e.disabled&&!e.pending}
    aria-disabled=${e.disabled||e.pending?"true":"false"}
    aria-busy=${e.pending?"true":"false"}
    @click=${e.pending?V:e.onClick}
  >
    ${t}<span>${e.label}</span>
  </button>`}function Ze(e){const t=e.tone||"neutral",i=!1===e.icon?void 0:e.icon||We[t],a=[...e.action?[e.action]:[],...e.actions||[]];return j`<div
    class="family-notice ${e.className||""}"
    data-tone=${t}
    role=${e.role||("error"===t?"alert":"status")}
  >
    ${i?j`<ha-icon class="family-notice-icon" .icon=${i} aria-hidden="true"></ha-icon>`:V}<div class="family-notice-content">
      ${e.title?j`<strong class="family-notice-title">${e.title}</strong>`:V}<span class="family-notice-message">${e.message}</span>${e.body?j`<div class="family-notice-body">${e.body}</div>`:V}
    </div>${a.length?j`<div class="family-notice-actions">${a.map(e=>Ke(e))}</div>`:V}
  </div>`}function Qe(e){return"loading"===e.state?j`<div class="family-async-state" role="status">
      ${Ve()}<span>${e.message||"Loading…"}</span>
    </div>`:"empty"===e.state?j`<div class="family-async-state" role="status">
      <span>${e.message||"Nothing to show yet"}</span>
    </div>`:Ze({tone:"error",message:e.message||"Could not load data",action:e.onRetry?{label:e.retryLabel||"Try again",icon:"mdi:refresh",onClick:e.onRetry,pending:e.retrying,pendingLabel:"Retrying…"}:void 0})}function et(e){return j`<div
    class="family-telemetry icons"
    role="group"
    aria-label=${e.label}
    style=${`--family-telemetry-columns:${e.columns??Math.min(3,e.items.length)}`}
  >
    ${e.items.map(e=>{const t=j`${Ge(e.icon)}<span class="family-telemetry-label">${e.label}</span
        ><span class=${("family-telemetry-value "+(e.missing?"family-unavailable":"")).trim()}>${e.value}</span>`,i=("family-telemetry-cell "+(e.on?"on "+("heat"===e.activeTone?"heat":""):"")).trim();return e.onClick?j`<button type="button" class=${i} aria-label=${Ie(e.ariaLabel)} @click=${e.onClick}>${t}</button>`:j`<div class=${i}>${t}</div>`})}
  </div>`}const tt=r`
  ${je}
  .family-pending-indicator {
    display: inline-block;
    width: 22px;
    height: 22px;
    flex: 0 0 22px;
    box-sizing: border-box;
    border: 2px solid color-mix(in srgb, currentColor 24%, transparent);
    border-top-color: currentColor;
    border-radius: 50%;
    animation: family-pending-spin 800ms linear infinite;
  }
  @keyframes family-pending-spin {
    to { transform: rotate(360deg); }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-pending-indicator {
      animation: none;
    }
  }

  .family-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  .family-action.destructive {
    color: var(--family-error-text, var(--error-color, var(--status-alert-color, #e53935)));
    background: color-mix(in srgb, var(--family-error, var(--error-color, var(--status-alert-color, #e53935))) 10%, transparent);
  }
  .family-action.quiet {
    background: transparent;
    color: var(--family-accent-text, var(--primary-color));
  }
  @media (hover: hover) {
    .family-action.quiet:not([aria-disabled="true"]):not(:disabled):hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
  .family-toggle[aria-pressed="true"] {
    background: color-mix(in srgb, var(--primary-color) 16%, transparent);
    box-shadow: inset 0 0 0 1px var(--family-accent-text);
    /* Forced colours drop the tint and the ring. */
    outline: 1px solid transparent;
    outline-offset: -1px;
  }
  .family-toggle[aria-pressed="true"]:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 3px;
  }
  .family-toggle[aria-pressed="true"] ha-icon {
    color: var(--family-accent-text);
  }
  .family-chip .family-visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .family-chip-text {
    display: inline-flex;
    flex-direction: column;
    min-width: 0;
  }
  .family-chip-secondary {
    color: color-mix(in srgb, var(--secondary-text-color) 70%, var(--primary-text-color));
    font-size: 12px;
    font-weight: 400;
  }
  .family-unavailable {
    color: var(--family-unavailable, var(--secondary-text-color));
  }
  .family-chip {
    border: 0;
    color: var(--primary-text-color);
  }
  .family-chip ha-icon {
    width: 18px;
    height: 18px;
    --mdc-icon-size: 18px;
    flex: 0 0 18px;
  }
  /* One resolution order for every tone: the family --family-* aliases from familyStyles. */
  [data-tone="accent"] {
    --family-tone: var(--primary-color);
  }
  [data-tone="success"] {
    --family-tone: var(--family-success, var(--success-color, var(--status-success-color, #66bb6a)));
  }
  [data-tone="caution"] {
    --family-tone: var(--family-caution, var(--status-caution-color, #ffca28));
  }
  [data-tone="warning"] {
    --family-tone: var(--family-warning, var(--warning-color, var(--status-warn-color, #ff9800)));
  }
  [data-tone="error"] {
    --family-tone: var(--family-error, var(--error-color, var(--status-alert-color, #e53935)));
  }
  [data-tone="unavailable"] {
    --family-tone: var(--family-unavailable, var(--secondary-text-color));
  }
  .family-chip[data-tone]:not([data-tone="neutral"]):not([data-tone="unavailable"]) {
    color: var(--primary-text-color);
    /* Over whatever is under the chip: the card surface in a header, a lighter face in a tile. */
    background: color-mix(in srgb, var(--family-tone) 14%, transparent);
  }
  .family-chip[data-tone="unavailable"] {
    color: var(--family-unavailable, var(--secondary-text-color));
    background: transparent;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--secondary-text-color) 40%, transparent);
  }
  .family-notice {
    position: relative;
    z-index: 1;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 12px;
    border-radius: var(--tile-border-radius, 12px);
    font-size: 13px;
    line-height: 1.5;
    background: color-mix(
      in srgb,
      var(--family-tone, var(--primary-text-color)) 8%,
      var(--family-surface)
    );
  }
  .family-notice-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
    align-self: flex-start;
    color: var(--family-tone, var(--secondary-text-color));
  }
  .family-notice-content {
    /* An entity id has no spaces to wrap at. */
    overflow-wrap: anywhere;
    display: grid;
    gap: 2px;
    flex: 1 1 180px;
    min-width: 0;
  }
  .family-notice-title {
    font-weight: 600;
  }
  .family-notice-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .family-async-state {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    color: var(--secondary-text-color);
    font-size: 13px;
    line-height: 1.5;
  }
  .family-disclosure.family-surface > .family-disclosure-toggle {
    min-height: 56px;
    padding: 10px 12px;
    border-radius: inherit;
  }
  .family-disclosure.family-surface > .family-disclosure-content {
    padding: 0 12px 10px;
  }

  /* A dialog page is a column of these: settings, facts or a note, each group on one tile face. */
  .family-group {
    display: grid;
    gap: 8px;
    min-width: 0;
    padding: 10px 12px;
  }
  .family-group > :is(h2, h3) {
    margin: 0;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
  }
  .family-facts {
    display: grid;
    min-width: 0;
  }
  /* A group of facts only: their own height is the space above and below. */
  .family-group:has(> .family-facts:only-child) {
    padding-block: 2px;
  }
  .family-fact {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 44px;
    margin: 0;
    padding: 6px 0;
    border: 0;
    color: var(--primary-text-color);
    background: transparent;
    font: inherit;
    font-size: 13px;
    line-height: 1.4;
    text-align: start;
  }
  .family-fact + .family-fact {
    border-top: 1px solid color-mix(in srgb, var(--primary-text-color) 7%, transparent);
  }
  .family-fact-label {
    flex: 1 1 auto;
    min-width: 0;
    color: var(--secondary-text-color);
    overflow-wrap: anywhere;
  }
  /* A number and its unit stay whole, the label wraps instead. Only a word longer than its share breaks. */
  .family-fact-value {
    flex: 0 1 auto;
    min-width: auto;
    max-width: 62%;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    text-align: end;
    overflow-wrap: break-word;
  }
  .family-fact-value.family-unavailable {
    font-weight: 400;
  }
  .family-fact-value small {
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 400;
  }
  .family-fact > .family-row-next {
    --family-row-icon-size: 18px;
    margin-inline-start: -4px;
  }
  /* Where one fact opens something, the values of the others end on the same line. */
  .family-facts:has(> button.family-fact) > :not(button).family-fact {
    padding-inline-end: 26px;
  }
  button.family-fact {
    cursor: pointer;
    touch-action: manipulation;
  }
  button.family-fact:focus-visible {
    border-radius: 8px;
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  /* An explanation under the group it belongs to. Its own layer: the glow of a lit row stays behind it. */
  .family-hint {
    position: relative;
    z-index: 1;
    margin: 0;
    padding-inline: 12px;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  :is(.family-group, .family-disclosure-content, .family-notice-body) > .family-hint {
    padding-inline: 0;
  }
  /* What a dialog asks or explains in a sentence or two. */
  .family-message {
    margin: 0;
    font-size: 14px;
    line-height: 1.5;
  }
  /* The name of a grid of tiles in a dialog, in line with the text of a group. */
  .family-section-title {
    position: relative;
    z-index: 1;
    margin: 0;
    padding: 6px 12px 0;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
  }
  /* A group inside a folded list has that list's face and edges. */
  .family-disclosure-content > .family-group {
    padding: 0;
  }
  .family-dialog-header h2 {
    flex: 1;
  }
  .family-dialog [hidden] {
    display: none !important;
  }
`;function it(e){const{value:t}=e,i=void 0!==e.pending&&!1!==e.pending,a=!0===e.pending?t:e.pending,n=e.options.filter(t=>!e.disabled&&!t.disabled),s=n.find(e=>e.value===t)??n[0],r=a=>{i||a.value===t||e.onChange(a.value)},o=(e,t)=>{for(const i of e)i.tabIndex=i===t?0:-1},l=new Map;for(const{disabled:t,reason:i,label:a}of e.options)t&&i&&l.set(i,[...l.get(i)||[],a]);return j`<div
    class="family-segmented ${e.className||""}"
    role="radiogroup"
    aria-label=${e.label}
    aria-busy=${i?"true":"false"}
    aria-disabled=${e.disabled||i?"true":"false"}
    @keydown=${t=>{if(t.altKey||t.ctrlKey||t.metaKey)return;const a=t.currentTarget,s=["ArrowDown","rtl"===getComputedStyle(a).direction?"ArrowLeft":"ArrowRight"].includes(t.key)?1:["ArrowUp","ArrowLeft","ArrowRight"].includes(t.key)?-1:0;if(!s)return;if(t.preventDefault(),i)return;const l=[...a.querySelectorAll("button:not(:disabled)")],c=(l.indexOf(t.target)+s+l.length)%l.length;l[c].focus(),"manual"===e.activation?o(l,l[c]):r(n[c])}}
    @focusout=${"manual"===e.activation?t=>{const i=t.currentTarget;if(i.contains(t.relatedTarget))return;const a=[...i.querySelectorAll("button")];o(a,a[s?e.options.indexOf(s):0])}:V}
  >
    <div class="family-segmented-track">
      ${e.options.map(n=>{const o=n.disabled?n.reason:n.warning,l=n.ariaLabel||n.label,c=o?`${l}, ${o}`:l;return j`<button
          type="button"
          class="family-segment"
          role="radio"
          aria-checked=${n.value===t?"true":"false"}
          aria-label=${c}
          title=${c}
          tabindex=${n===s?"0":"-1"}
          ?disabled=${!!e.disabled||!!n.disabled}
          @click=${()=>r(n)}
        >
          <span class="family-segment-label">${n.label}</span>${i&&n.value===a?Ve():!n.disabled&&n.warning?j`<span class="family-segment-warning" aria-hidden="true"></span>`:V}
        </button>`})}
    </div>
    ${[...l].map(([e,t])=>j`<small class="family-segmented-reason" aria-hidden="true">${t.join(", ")}: ${e}</small>`)}
  </div>`}function at(e){return j`<button
    type="button"
    class="family-row family-navigation-row ${!1===e.surface?"":"family-surface"} ${e.className||""}"
    data-nav=${Ie(e.id)}
    aria-label=${Ie(e.ariaLabel)}
    aria-haspopup=${Ie(!1===e.hasPopup?void 0:"dialog")}
    ?disabled=${!!e.disabled}
    @click=${e.onClick}
  >
    ${Xe(e)}${Ye(e.label,e.secondary)}${e.trailing?j`<span class="family-row-trailing">${e.trailing}</span>`:V}<ha-icon class="family-row-next" .icon=${we.next} aria-hidden="true"></ha-icon>
  </button>`}const nt=r`
  .family-stepper {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    gap: 3px;
    padding: 3px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  }
  .family-stepper button {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    color: inherit;
    background: var(--family-surface);
    cursor: pointer;
    /* Quick presses do not zoom the page. */
    touch-action: manipulation;
  }
  .family-stepper button:disabled {
    cursor: default;
    opacity: 0.45;
  }
  .family-stepper output,
  .family-stepper-field {
    display: inline-flex;
    align-items: baseline;
    justify-content: center;
    min-width: 49px;
    gap: 2px;
    font-size: 14px;
    font-weight: 650;
    font-variant-numeric: tabular-nums;
  }
  .family-stepper output small,
  .family-stepper-field span {
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 500;
  }
  .family-stepper-field input {
    box-sizing: border-box;
    width: 4ch;
    min-width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    border-radius: 8px;
    color: inherit;
    background: transparent;
    font: inherit;
    /* 16px keeps iOS from zooming the page when the field takes focus. */
    font-size: 16px;
    text-align: end;
    appearance: textfield;
    -moz-appearance: textfield;
  }
  .family-stepper-field input::-webkit-inner-spin-button,
  .family-stepper-field input::-webkit-outer-spin-button {
    margin: 0;
    appearance: none;
    -webkit-appearance: none;
  }
  .family-stepper button:focus-visible,
  .family-stepper-field input:focus-visible,
  .family-range input:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .family-range {
    display: grid;
    min-width: 0;
    font-size: 13px;
  }
  /* The disc stands beside both lines, as in the rows around it. */
  .family-range.with-disc {
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: 12px;
  }
  .family-range.with-disc > .family-row-disc {
    grid-row: 1 / span 2;
    align-self: center;
  }
  .family-range-label {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.35;
  }
  .family-range-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 24px;
  }
  .family-range-value {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-variant-numeric: tabular-nums;
  }
  /* The track and fill of levelMeter with a thumb on it: the browser's own track is nearly black
     in a light theme and brown in a dark one. */
  .family-range input {
    --thumb: 20px;
    --stop: calc(var(--thumb) / 2 + (100% - var(--thumb)) * var(--family-range-fill, 0));
    --rail: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
    --fill: var(--family-range-color, var(--primary-color));
    --to: right;
    -webkit-appearance: none;
    appearance: none;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    height: 44px;
    margin: 0;
    border-radius: 8px;
    background: transparent;
    cursor: pointer;
    /* Vertical page scrolling still starts on the slider. */
    touch-action: pan-y;
  }
  .family-range input:dir(rtl) {
    --to: left;
  }
  .family-range input::-webkit-slider-runnable-track {
    box-sizing: border-box;
    height: 6px;
    border-radius: 999px;
    background: linear-gradient(to var(--to), var(--fill) var(--stop), var(--rail) var(--stop));
    /* Forced colours drop the fill. */
    outline: 1px solid transparent;
  }
  .family-range input::-moz-range-track {
    box-sizing: border-box;
    height: 6px;
    border-radius: 999px;
    background: linear-gradient(to var(--to), var(--fill) var(--stop), var(--rail) var(--stop));
    outline: 1px solid transparent;
  }
  .family-range input::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    box-sizing: border-box;
    width: var(--thumb);
    height: var(--thumb);
    margin-top: calc((6px - var(--thumb)) / 2);
    border: 1px solid transparent;
    border-radius: 50%;
    background: var(--fill);
    background-clip: border-box;
  }
  .family-range input::-moz-range-thumb {
    box-sizing: border-box;
    width: var(--thumb);
    height: var(--thumb);
    border: 1px solid transparent;
    border-radius: 50%;
    background: var(--fill);
    background-clip: border-box;
  }
  .family-range input[aria-disabled="true"] {
    cursor: default;
    opacity: 0.45;
  }
  .family-control-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
    min-height: 44px;
  }
  .family-control-label {
    display: flex;
    flex: 1 1 124px;
    align-items: center;
    gap: 12px;
    min-width: 0;
    min-height: 44px;
    cursor: pointer;
  }
  /* The name keeps a narrow column before its control moves to the next line. */
  .family-control-copy {
    display: grid;
    flex: 1 1 76px;
    gap: 2px;
    min-width: 0;
  }
  .family-control-copy strong {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .family-control-copy small {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  .family-control-end {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin-inline-start: auto;
  }

  .family-segmented {
    display: grid;
    gap: 6px;
    min-width: 0;
  }
  /* Equal columns. One whose longest word does not fit takes what it needs from the others, and
     only a row of words that cannot fit at all scrolls. */
  .family-segmented-track {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(min-content, 1fr);
    overflow-x: auto;
    scrollbar-width: none;
    gap: 4px;
    box-sizing: border-box;
    min-width: 0;
    padding: 3px;
    border-radius: var(--family-segmented-radius, var(--tile-border-radius, 12px));
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  }
  .family-segment {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-width: 44px;
    min-height: 44px;
    margin: 0;
    padding: 4px 8px;
    border: 0;
    border-radius: calc(var(--family-segmented-radius, var(--tile-border-radius, 12px)) - 3px);
    color: var(--secondary-text-color);
    background: transparent;
    font: inherit;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.15;
    text-align: center;
    cursor: pointer;
    touch-action: manipulation;
  }
  .family-segment[aria-checked="true"] {
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    box-shadow: inset 0 0 0 1px var(--family-segmented-ring, var(--family-accent-text));
    /* Forced colours drop the tint and the ring. */
    outline: 1px solid transparent;
    outline-offset: -1px;
  }
  .family-segmented[aria-busy="true"] .family-segment {
    cursor: progress;
  }
  .family-segment:disabled {
    cursor: default;
    opacity: 0.45;
  }
  /* A narrow segment wraps its label onto a second line before it is cut; the title has it all.
     The clip needs the line height: 1.15 cuts the tail of a "g". */
  .family-segment-label {
    line-height: 1.25;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    min-width: 0;
    overflow: hidden;
  }
  /* In the corner, so neither takes width from the label. */
  .family-segment-warning,
  .family-segment .family-pending-indicator {
    position: absolute;
    top: 4px;
    inset-inline-end: 4px;
  }
  .family-segment-warning {
    top: 6px;
    inset-inline-end: 6px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--family-warning);
  }
  .family-segment .family-pending-indicator {
    width: 10px;
    height: 10px;
  }
  .family-segmented-reason {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  /* Two classes: inside a dialog its own ring lies outside the button, where the scrolling track would cut it. */
  .family-segmented .family-segment:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: -3px;
  }

  .family-row {
    display: flex;
    align-items: center;
    gap: 12px;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 44px;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 8px;
    color: var(--primary-text-color);
    background: transparent;
    font: inherit;
    text-align: start;
    cursor: pointer;
    touch-action: manipulation;
  }
  .family-row.family-surface {
    min-height: 48px;
    padding: 10px 12px;
    border-radius: var(--tile-border-radius, 12px);
    background: var(--family-tile);
  }
  .family-row:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .family-row[aria-busy="true"] {
    cursor: progress;
  }
  /* Only the contents fade, also where the card dims its disabled buttons: a see-through tile
     would show a neighbour's glow, and the second line may say why the row is disabled. */
  .family-row:disabled {
    cursor: default;
    opacity: 1;
  }
  .family-row:disabled > :not(.family-control-copy),
  .family-row:disabled strong {
    opacity: 0.45;
  }
  .family-row-disc {
    display: grid;
    flex: none;
    place-items: center;
    width: var(--family-row-disc-size, 36px);
    height: var(--family-row-disc-size, 36px);
    border-radius: 50%;
    color: var(--secondary-text-color);
    background: var(--disc-rest);
  }
  .family-row-disc[data-tone]:not([data-tone="neutral"]) {
    color: var(--family-tone);
    background: color-mix(in srgb, var(--family-tone) 16%, transparent);
  }
  .family-row-disc ha-icon,
  .family-row-next {
    display: flex;
    flex: none;
    width: var(--family-row-icon-size, 20px);
    height: var(--family-row-icon-size, 20px);
    --mdc-icon-size: var(--family-row-icon-size, 20px);
  }
  .family-row-trailing {
    flex: 0 1 auto;
    min-width: 0;
    font-size: 13px;
    font-variant-numeric: tabular-nums;
    text-align: end;
  }
  .family-row-next {
    color: var(--secondary-text-color);
    /* Home Assistant sets -1 for right-to-left languages. */
    transform: scaleX(var(--scale-direction, 1));
  }

  .family-switch {
    --switch-w: var(--family-switch-width, 44px);
    --switch-h: var(--family-switch-height, 26px);
    --thumb: calc(var(--switch-h) - 6px);
    position: relative;
    flex: none;
    width: var(--switch-w);
    height: var(--switch-h);
    border-radius: 999px;
    background: color-mix(in srgb, var(--secondary-text-color) 34%, transparent);
    transition: background-color 0.15s ease;
    forced-color-adjust: none;
  }
  .family-switch::before,
  .family-switch .family-pending-indicator {
    position: absolute;
    top: 3px;
    inset-inline-start: 3px;
    width: var(--thumb);
    height: var(--thumb);
  }
  .family-switch::before {
    content: "";
    border-radius: 50%;
    background: var(--text-primary-color, #fff);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
    transition: inset-inline-start 0.15s ease;
  }
  .family-switch .family-pending-indicator {
    color: var(--primary-color);
  }
  [aria-checked="true"] > .family-switch {
    background: var(--primary-color);
  }
  [aria-checked="true"] > .family-switch::before,
  [aria-checked="true"] > .family-switch .family-pending-indicator {
    inset-inline-start: calc(var(--switch-w) - var(--thumb) - 3px);
  }

  @media (hover: hover) {
    .family-segment:not(:disabled):not([aria-checked="true"]):hover {
      background: color-mix(in srgb, var(--primary-color) 12%, transparent);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-switch,
    .family-switch::before {
      transition: none;
    }
  }
`,st=r`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'/%3E%3C/svg%3E")`,rt=r`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M9.2 20.1 1.6 12.5 4.3 9.8 9.2 14.7 19.8 4.1 22.5 6.8z'/%3E%3C/svg%3E")`,ot=r`
  /* A label above its field, with an optional <small> under it. */
  .family-field {
    display: grid;
    gap: 6px;
    min-width: 0;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
  }
  .family-field small,
  .family-check small {
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 400;
    line-height: 1.5;
  }
  .family-input {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 44px;
    margin: 0;
    padding: 10px 12px;
    border: 1px solid var(--family-field-border, var(--divider-color, #8883));
    border-radius: var(--family-field-radius, 12px);
    color: var(--primary-text-color);
    /* Translucent: reads the same on the card and on a tile. */
    background: var(--family-field-background, color-mix(in srgb, var(--primary-text-color) 6%, transparent));
    font: inherit;
    /* 16px keeps iOS from zooming the page when the field takes focus. */
    font-size: 16px;
    font-weight: 400;
    line-height: 1.25;
  }
  input.family-input {
    -webkit-appearance: none;
    appearance: none;
  }
  /* The browser's own arrow sits against the border. Two strokes in the theme's colour. */
  select.family-input {
    --arrow: color-mix(in srgb, var(--secondary-text-color) 80%, var(--primary-text-color));
    -webkit-appearance: none;
    appearance: none;
    padding-inline-end: 38px;
    background-image:
      linear-gradient(45deg, transparent 41%, var(--arrow) 42% 58%, transparent 59%),
      linear-gradient(135deg, transparent 41%, var(--arrow) 42% 58%, transparent 59%);
    background-position: right 18px top 50%, right 12px top 50%;
    background-repeat: no-repeat;
    background-size: 6px 6px;
    text-overflow: ellipsis;
    cursor: pointer;
  }
  select.family-input:dir(rtl) {
    background-position: left 12px top 50%, left 18px top 50%;
  }
  select.family-input:disabled {
    cursor: default;
  }
  /* The open list takes the field's see-through face otherwise: light text on white. */
  select.family-input option {
    color: var(--primary-text-color);
    background: var(--family-surface);
  }
  .family-input::placeholder {
    color: var(--secondary-text-color);
    opacity: 1;
  }
  .family-input:disabled {
    opacity: 0.45;
  }
  .family-input:focus-visible,
  .family-check input:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  /* An icon inside the start of the field. */
  .family-search {
    position: relative;
    min-width: 0;
  }
  .family-search > ha-icon {
    position: absolute;
    top: 50%;
    inset-inline-start: 12px;
    display: flex;
    width: 18px;
    height: 18px;
    --mdc-icon-size: 18px;
    color: var(--secondary-text-color);
    translate: 0 -50%;
    pointer-events: none;
  }
  .family-search > .family-input {
    padding-inline-start: 38px;
  }
  /* The browser's own clear button is blue and small. */
  .family-search > .family-input::-webkit-search-cancel-button {
    -webkit-appearance: none;
    appearance: none;
    width: 44px;
    height: 44px;
    margin: -12px;
    margin-inline-start: 0;
    background: var(--secondary-text-color);
    -webkit-mask: ${st} center / 20px no-repeat;
    mask: ${st} center / 20px no-repeat;
    cursor: pointer;
  }
  /* A <label> around a checkbox and its text: the whole row is the target. */
  .family-check {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    min-height: 44px;
    font-size: 14px;
    line-height: 1.4;
    cursor: pointer;
  }
  .family-check input {
    -webkit-appearance: none;
    appearance: none;
    display: grid;
    flex: none;
    place-items: center;
    box-sizing: border-box;
    width: 22px;
    height: 22px;
    margin: 0;
    border: 2px solid color-mix(in srgb, var(--secondary-text-color) 70%, transparent);
    border-radius: 7px;
    background: transparent;
    cursor: inherit;
  }
  .family-check input::before {
    content: "";
    width: 14px;
    height: 14px;
    background: var(--text-primary-color, var(--primary-background-color));
    -webkit-mask: ${rt} center / contain no-repeat;
    mask: ${rt} center / contain no-repeat;
    opacity: 0;
  }
  .family-check input:checked {
    border-color: var(--primary-color);
    background: var(--primary-color);
  }
  .family-check input:checked::before {
    opacity: 1;
  }
  .family-check input:disabled {
    opacity: 0.45;
  }
  /* A field with its unit inside, at the end: <span class="family-unit-field"><input class="family-input"><span>€/kWh</span></span>.
     --unit-length: the unit's number of characters, for one longer than four. */
  .family-unit-field {
    position: relative;
    display: inline-flex;
    align-items: center;
    min-width: 0;
  }
  .family-unit-field > .family-input {
    padding-inline-end: calc(var(--unit-length, 4) * 0.58em + 18px);
  }
  .family-unit-field > :not(.family-input) {
    position: absolute;
    inset-inline-end: 12px;
    color: var(--secondary-text-color);
    font-size: 13px;
    pointer-events: none;
  }
  /* The browser's step arrows are a light box over the unit; the keys still work. */
  .family-unit-field > input[type="number"] {
    -moz-appearance: textfield;
    appearance: textfield;
  }
  .family-unit-field > input[type="number"]::-webkit-inner-spin-button,
  .family-unit-field > input[type="number"]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  /* High contrast drops drawn arrows, crosses and ticks: the browser's own come back. */
  @media (forced-colors: active) {
    select.family-input {
      -webkit-appearance: auto;
      appearance: auto;
      padding-inline-end: 12px;
      background-image: none;
    }
    .family-search > .family-input::-webkit-search-cancel-button {
      forced-color-adjust: none;
      background: CanvasText;
    }
    .family-check input {
      -webkit-appearance: auto;
      appearance: auto;
    }
    .family-check input::before {
      content: none;
    }
  }
  .family-check small {
    display: block;
  }
  .family-check:has(input:disabled) {
    cursor: default;
  }
`,lt=(e,t,i)=>({weak:`color-mix(in srgb, ${e} ${t}%, transparent)`,strong:`color-mix(in srgb, ${e} ${i}%, transparent)`}),ct={on:lt("var(--switch-on-color, #ffc107)",16,30),power:lt("var(--switch-smart-on-color, #00c853)",16,30),alert:lt("var(--switch-lock-unlocked-color, #e53935)",16,30),heat:lt("var(--status-heat-color, #ff7043)",12,26),active:lt("var(--family-active, #42a5f5)",12,26)};function dt(e,t="static",i=!1){if(!e||"none"===t||!i)return{style:"",overlay:V};return{style:`${`--pulse-weak: ${e.weak}; --pulse-strong: ${e.strong};`} ${"pulse"===t?"animation: glowPulse 2.4s ease-in-out infinite;":""} ${`box-shadow: 0 18px 40px var(--pulse-strong, ${e.strong}), 0 6px 18px var(--pulse-weak, ${e.weak});`}`,overlay:j`<div class="glow-overlay" aria-hidden="true"></div>`}}const ht=r`
  .family-tile-group {
    isolation: isolate;
  }
  .tile-wrap,
  .family-tile-wrap {
    position: relative;
  }
  .tile-wrap .glow-under,
  .family-tile-wrap .glow-under {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    display: block;
    border-radius: var(--tile-border-radius, 12px);
  }
  .glow-under .glow-overlay {
    position: absolute;
    inset: -10px -14px -18px -14px;
    border-radius: inherit;
    pointer-events: none;
    mix-blend-mode: screen;
    opacity: 0.9;
    -webkit-mask-image: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 0.25) 18px,
      rgba(0, 0, 0, 0.9) 44px,
      rgba(0, 0, 0, 1) 100%
    );
    mask-image: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 0.25) 18px,
      rgba(0, 0, 0, 0.9) 44px,
      rgba(0, 0, 0, 1) 100%
    );
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
  }
  .family-tile-face {
    position: relative;
    z-index: 1;
  }
  @keyframes glowPulse {
    0%,
    100% {
      box-shadow: 0 10px 20px var(--pulse-weak);
    }
    50% {
      box-shadow: 0 28px 56px var(--pulse-strong);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .glow-under,
    .glow-overlay {
      animation: none !important;
      transition: none !important;
    }
  }
`;function pt(e){return j`<div class="glow-under" style=${e.style} aria-hidden="true">
    ${e.overlay}
  </div>`}const ut="Unavailable",mt="Not configured",ft=e=>e?.locale?.language||e?.language||"en";const gt=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;function yt(e){try{return e()}catch{return ut}}const vt=e=>"none"!==e?.locale?.number_format;function bt(e,t,i={}){const a=function(e){if("number"==typeof e)return Number.isFinite(e)?e:void 0;if("string"!=typeof e||!gt.test(e.trim()))return;const t=Number(e.trim());return Number.isFinite(t)?t:void 0}(t);if(void 0===a)return ut;const n=yt(()=>new Intl.NumberFormat(function(e){switch(e?.locale?.number_format){case"comma_decimal":case"none":return"en-US";case"decimal_comma":return"de";case"space_comma":return"fr";case"system":return;default:return ft(e)}}(e),{minimumFractionDigits:i.digits??i.minimumFractionDigits,maximumFractionDigits:i.digits??i.maximumFractionDigits,signDisplay:i.signDisplay,useGrouping:vt(e)}).format(a));return i.unit&&n!==ut?`${n} ${i.unit}`:n}function xt(e,t,i){const a=function(e){if(null==e||""===e)return;const t=e instanceof Date?e:new Date(e);return Number.isFinite(t.getTime())?t:void 0}(t);if(!a)return ut;const n="hour"in i||"minute"in i?function(e){switch(e?.locale?.time_format){case"12":return!0;case"24":return!1;case"system":{const e=new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===e||"h12"===e}default:return}}(e):void 0,s=void 0===n?{}:{hourCycle:n?"h12":"h23"},r=t=>new Intl.DateTimeFormat(ft(e),{...i,...s,timeZone:t}).format(a);return yt(()=>{try{return r(function(e){const t=(new Intl.DateTimeFormat).resolvedOptions().timeZone;if("local"!==e?.locale?.time_zone||!t||"UTC"===t)return e?.config?.time_zone||void 0}(e))}catch{return r(void 0)}})}function wt(e,t,i={}){return xt(e,t,{day:"numeric",month:"short",...!1===i.year?{}:{year:"numeric"},...i.weekday?{weekday:"short"}:{}})}function $t(e){const t=e.unavailable?"mdi:alert-circle-outline":e.icon,i=e.controlUnavailable&&!e.unavailable,a=e.controlUnavailableLabel||"Control unavailable",n=e.unavailable?ut:e.state,s=(e.readings||[]).filter(Boolean).slice(0,2),r=["family-device-disc",e.on&&!e.unavailable?"on":"",e.unavailable?"unavailable":""].filter(Boolean).join(" "),o=void 0!==e.value,l=!e.status||"neutral"===e.status||e.on||e.unavailable?void 0:e.status;return j`<div
    class=${`family-device-tile ${o?"reading":""} ${e.className||""}`.replace(/\s+/g," ").trim()}
    style=${e.style||V}
  >
    <div class="family-device-layout">
      ${!e.disc||e.pending||e.unavailable?t||e.pending?j`<span class=${r} data-device-tone=${e.tone||"on"} data-tone=${Ie(l)}
            >${e.pending?Ve():j`<ha-icon .icon=${t} aria-hidden="true"></ha-icon>`}</span
          >`:V:e.disc}
      <span class="family-device-text">
        ${e.name?e.shortName?j`<span class="family-device-name full">${e.name}</span
                ><span class="family-device-name short" aria-hidden="true">${e.shortName}</span>`:j`<span class="family-device-name">${e.name}</span>`:V}
        ${e.value&&!e.unavailable?j`<span class="family-device-value"
              >${e.value}${e.unit?j`<small>${e.unit}</small>`:V}</span
            >`:V}
        ${e.body??V}
        ${n||i?j`<span class="family-device-state"
              >${i?j`<ha-icon
                    .icon=${"mdi:alert-circle-outline"}
                    title=${a}
                    aria-hidden=${n?V:"true"}
                    role=${n?"img":V}
                    aria-label=${n?a:V}
                  ></ha-icon>`:V}<span>${n||a}</span></span
            >`:V}
      </span>
      ${s.length?j`<span class="family-device-readings"
            >${s.map(e=>j`<span>${e}</span>`)}</span
          >`:V}
    </div>
  </div>`}const kt=e=>j`<button
  type="button"
  class=${e.on?"family-device-face on":"family-device-face"}
  data-nav=${Ie(e.nav)}
  data-action=${Ie(e.action)}
  title=${Ie(e.title)}
  aria-label=${Ie(e.ariaLabel)}
  aria-pressed=${Ie(void 0===e.pressed?void 0:String(e.pressed))}
  aria-haspopup=${Ie(e.hasPopup)}
  aria-busy=${Ie(e.pending?"true":void 0)}
  aria-disabled=${Ie(e.pending?"true":void 0)}
  ?disabled=${!(!e.disabled&&!e.unavailable||e.pending)}
  @click=${t=>{e.pending||e.onClick(t)}}
>${$t({name:e.label,icon:e.icon,state:e.state,on:e.on,tone:e.tone,pending:e.pending,unavailable:e.unavailable})}</button>`;const _t=r`
  /* Every tile of a card stands in this grid, so their edges line up. Three share a row; one or
   * two left over share theirs in halves, and four are two rows of two. Only a single tile takes
   * the whole width. */
  .family-tile-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: var(--tile-gap, 8px);
    min-width: 0;
  }
  .family-tile-grid > * { grid-column: span 2; min-width: 0; }
  .family-tile-grid > :nth-child(3n + 1):nth-last-child(4),
  .family-tile-grid > :nth-child(3n + 2):nth-last-child(3),
  .family-tile-grid > :nth-child(3n + 3):nth-last-child(2),
  .family-tile-grid > :nth-child(3n + 1):nth-last-child(1),
  .family-tile-grid > :nth-child(3n + 1):nth-last-child(2),
  .family-tile-grid > :nth-child(3n + 2):nth-last-child(1) { grid-column: span 3; }
  .family-tile-grid > :first-child:last-child:only-child { grid-column: 1 / -1; }

  /* Face for a card's own <button>; the wrapper around it needs a definite width. */
  .family-device-face {
    position: relative;
    z-index: 1;
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: var(--tile-h, 60px);
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: var(--tile-border-radius);
    background: var(--tile-face);
    color: var(--primary-text-color);
    font: inherit;
    overflow: hidden;
    cursor: pointer;
    touch-action: manipulation;
    transition: background-color 0.16s ease;
  }
  div.family-device-face { cursor: default; }
  /* The transparent outline shows in high contrast, which drops fills and glows. */
  .family-device-face.on { background: var(--tile-face-active); outline: 1px solid transparent; outline-offset: -1px; }
  .family-device-face.on .family-device-state,
  .family-device-face.on .family-device-readings,
  .family-device-face.on .reading .family-device-name,
  .family-device-face.on .family-device-value small { color: var(--family-muted-active); }
  /* The one picked out of a few, when nothing is on or at work: the tint and outline of a pressed toggle, and no glow. */
  .family-device-face.chosen {
    background: color-mix(in srgb, var(--primary-color) 16%, var(--tile-face));
    box-shadow: inset 0 0 0 1px var(--family-accent-text);
    outline: 1px solid transparent;
    outline-offset: -1px;
  }
  .family-device-face.chosen .family-device-state,
  .family-device-face.chosen .family-device-readings,
  .family-device-face.chosen .reading .family-device-name,
  .family-device-face.chosen .family-device-value small { color: var(--family-muted-active); }
  /* Only the contents fade: a see-through face would show a neighbour's glow. */
  .family-device-face:disabled { cursor: default; opacity: 1; }
  .family-device-face:disabled:not([aria-busy="true"]) > .family-device-tile:not(:has(.family-device-disc.unavailable)) { opacity: 0.45; }
  /* A command on its way stays fully readable, also where the card dims its disabled buttons. */
  .family-device-face[aria-busy="true"]:disabled { opacity: 1; cursor: progress; }
  .family-device-face:focus-visible { outline: 3px solid var(--primary-color); outline-offset: -3px; }

  /* The container is inside the tile face, never on the tile wrapper: a container is a stacking
   * context in Safari, and a wrapper with its own would lift its glow above the next tile. */
  .family-device-tile {
    container: family-device-tile / inline-size;
    width: 100%;
    height: 100%;
  }
  .family-device-layout {
    width: 100%;
    height: 100%;
    display: grid;
    grid-template-columns: auto minmax(min-content, 1fr) fit-content(65%);
    align-items: center;
    align-content: center;
    gap: 2px 10px;
    padding: 6px 12px;
    box-sizing: border-box;
    text-align: start;
  }
  /* Without readings the text, or a bar in it, goes to the edge, and a long word breaks there. */
  .family-device-layout:has(> .family-device-text:last-child:not(:first-child)) { grid-template-columns: auto minmax(0, 1fr); }

  .family-device-disc {
    --disc: min(max(36px, calc(var(--family-device-icon-size, 20px) * 1.5)), calc(var(--tile-h, 60px) - 16px));
    width: var(--disc);
    height: var(--disc);
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--disc-rest);
    color: var(--secondary-text-color);
    transition: background-color 0.16s ease, color 0.16s ease;
  }
  .family-device-disc ha-icon {
    --glyph: min(var(--family-device-icon-size, 20px), calc(var(--disc) - 8px));
    display: flex;
    width: var(--glyph);
    height: var(--glyph);
    --mdc-icon-size: var(--glyph);
    color: inherit;
  }
  /* The main tile of a card: one size for its disc everywhere. */
  .family-device-disc.large { --disc: 52px; }
  .family-device-disc.large ha-icon { --glyph: 30px; }
  /* What stands beside it. */
  .family-main-reading { display: grid; gap: 2px; min-width: 0; }
  .family-main-label { font-size: 12px; font-weight: 400; line-height: 1.3; color: var(--secondary-text-color); }
  .family-main-value {
    font-size: 38px;
    font-weight: 600;
    line-height: 1.1;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
  }
  .family-main-value small {
    margin-inline-start: 3px;
    font-size: 18px;
    font-weight: 400;
    letter-spacing: normal;
    color: var(--secondary-text-color);
  }
  /* A missing reading is a word at a calm size, not a number. */
  .family-main-value.family-unavailable { font-size: 18px; font-weight: 400; line-height: 1.4; letter-spacing: normal; color: var(--secondary-text-color); }
  .family-device-disc[data-tone] {
    background: color-mix(in srgb, var(--family-tone) 18%, transparent);
    color: color-mix(in srgb, var(--family-tone) 70%, var(--primary-text-color));
  }
  .family-device-disc.unavailable {
    background: color-mix(in srgb, var(--family-error) 22%, transparent);
    color: var(--family-error);
  }
  .family-device-disc .family-pending-indicator { width: 18px; height: 18px; flex-basis: 18px; }

  .family-device-text { min-width: 0; display: flex; flex-direction: column; gap: 1px; }
  .family-device-name {
    font-size: var(--family-device-name-size, 14px);
    line-height: 1.25;
    font-weight: var(--family-device-name-weight, 600);
    color: var(--primary-text-color);
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    overflow-wrap: break-word;
  }
  .family-device-name.short { display: none; }
  /* A reading: its name is the label, and the value is what one looks for. */
  .reading .family-device-name {
    font-size: 12px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .family-device-value {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 3px;
    font-size: var(--family-device-value-size, 18px);
    line-height: 22px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
    overflow-wrap: anywhere;
  }
  .family-device-value small {
    font-size: 12px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .family-device-state {
    display: flex;
    align-items: center;
    gap: 3px;
    min-width: 0;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .family-device-state ha-icon {
    flex: none;
    display: flex;
    width: 14px;
    height: 14px;
    --mdc-icon-size: 14px;
    color: var(--family-error);
  }

  .family-device-readings {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    text-align: end;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    font-variant-numeric: tabular-nums;
    color: var(--secondary-text-color);
  }
  .family-device-readings span:first-child { font-size: 13px; font-weight: 600; color: var(--primary-text-color); }

  /* Half a phone: readings go under the state. */
  @container family-device-tile (max-width: 210px) {
    .family-device-layout { grid-template-columns: auto minmax(0, 1fr); padding: 6px 10px; }
    .family-device-disc { grid-row: 1 / span 2; }
    .family-device-text:last-child { grid-row: 1 / span 2; }
    /* The disc is taller than both lines: keep them together instead of spreading them. */
    .family-device-text:not(:last-child) { align-self: end; }
    .family-device-readings { grid-column: 2; align-self: start; flex-flow: row wrap; gap: 0 6px; align-items: baseline; text-align: start; }
    .family-device-readings span:first-child { font-size: 12px; }
    /* No icon: the name and the readings share the whole width. */
    .family-device-text:first-child,
    .family-device-text:first-child + .family-device-readings { grid-column: 1 / -1; }
    .family-device-text:first-child:last-child { grid-row: auto; }
  }
  /* A third of a phone: the icon stays on the left, smaller, so the name keeps its room.
   * The text is centred in the space beside it, so the weight is not all on the left. */
  @container family-device-tile (max-width: 135px) {
    /* As far from the edge as in wider tiles, less where a long word needs the room. */
    .family-device-layout { column-gap: 5px; padding: 6px 4px 6px clamp(4px, calc(100cqi - 100px), 10px); }
    .family-device-disc { --disc: 28px; }
    .family-device-name { font-size: var(--family-device-name-size, 12px); }
    .family-device-name.short { display: -webkit-box; }
    .family-device-name.full:not(:last-child) { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); }
    .family-device-value { justify-content: center; }
    .family-device-text { align-items: center; text-align: center; }
    .family-device-readings { justify-content: center; text-align: center; }
  }
  @container family-device-tile (max-width: 104px) {
    .family-device-layout { column-gap: 4px; padding: 6px 3px 6px clamp(3px, calc(100cqi - 94px), 8px); }
    .family-device-disc { --disc: 24px; }
    .family-device-name { -webkit-line-clamp: 3; -webkit-hyphens: auto; hyphens: auto; }
    /* "Unavailable" is just wider than the text column. */
    .family-device-disc.unavailable + .family-device-text .family-device-state { font-size: 11px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-device-disc, .family-device-face { transition: none; }
  }
`,At=new Set(["","unavailable","unknown","offline","none"]),Ct=new Set(["button","input_button","scene","event"]);function St(e){const t=String(e??"").replace(/_/g," ").trim();return t?t.charAt(0).toUpperCase()+t.slice(1):""}const Et=[ke,_e,Ae,Ce,tt,nt,ot,_t,ht,r`
    :host {
      color: var(--primary-text-color, #26352f);
      font-family: var(--family-font);
    }
    * {
      box-sizing: border-box;
    }
    ha-card {
      display: block;
      padding: var(--tile-padding-large);
      background: var(--family-surface);
      border: 1px solid var(--divider-color, #0001);
      border-radius: var(--family-radius);
      /* Bound the halo to this dashboard card; inner tile gaps remain open. */
      overflow: clip;
      container-type: inline-size;
    }
    .root {
      isolation: isolate;
      display: grid;
      gap: var(--tile-gap);
    }
    button,
    input,
    select {
      font: inherit;
      color: inherit;
    }
    button {
      cursor: pointer;
      border: 0;
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
    }
    button:focus-visible {
      outline: 3px solid var(--primary-color);
      outline-offset: 3px;
    }
    ha-icon {
      display: inline-flex;
      width: 22px;
      height: 22px;
      --mdc-icon-size: 22px;
      flex: 0 0 22px;
    }
    .identity {
      position: relative;
      min-height: 44px;
    }
    .mode {
      position: absolute;
      inset: 0;
      background: transparent;
      border-radius: 8px;
      padding: 0;
      min-width: 44px;
      min-height: 44px;
    }
    .modal-content,
    .settings-overview {
      display: grid;
      gap: var(--tile-gap);
      min-width: 0;
    }
    /* The shape of every tile, larger: disc, label, value. */
    .hero {
      /* The fan, its bar and the glow are one colour. */
      --family-level-color: var(--family-active);
      display: grid;
      gap: 12px;
      padding: 12px;
    }
    .hero-reading {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }
    .hero-actions {
      display: grid;
    }
    /* The fan turns only with a valid operating reading and, when mapped, measured RPM; it never
       says who is in control. The glow does that: automation or a boost is on. */
    .airflow {
      flex: none;
    }
    .airflow.flowing ha-icon {
      animation: airflow-spin var(--airflow-duration, 8s) linear infinite;
    }
    @keyframes airflow-spin {
      to {
        transform: rotate(360deg);
      }
    }
    .input-issues {
      display: grid;
      gap: var(--tile-gap);
    }
    /* From 1,000 on, the unit is in the short label of the tile. The number needs this a little
       longer than other tiles need their short label. */
    @container family-device-tile (max-width: 140px) {
      .long-value .family-device-value small,
      .long-value .family-device-name.full {
        position: absolute;
        clip-path: inset(50%);
      }
      .long-value .family-device-name.short {
        display: -webkit-box;
      }
    }
    .setting-field {
      display: grid;
      gap: 8px;
      min-width: 0;
    }
    /* One width, for a value such as 1200 ppm, so the fields of a page line up. */
    .setting-field .family-unit-field {
      width: 96px;
    }
    /* Under a changed value: the field above it stays where it is. */
    .setting-save {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .setting-save > .family-hint {
      padding: 0;
    }
    .setting-save > .family-action {
      flex: none;
      min-width: 96px;
      justify-content: center;
    }
    .event {
      display: flex;
      gap: 12px;
      padding: 8px 0;
      font-size: 12px;
      border-top: 1px solid var(--divider-color, #0001);
      line-height: 1.5;
    }
    .event time {
      color: var(--family-muted);
      flex-shrink: 0;
    }
    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation: none !important;
        transition: none !important;
      }
    }
  `],zt={home:{label:"Home humidity",icon:"mdi:water-percent",unit:"%",lo:20,hi:100,step:1,reading:"home_humidity"},shower:{label:"Shower humidity",icon:"mdi:shower-head",unit:"%",lo:20,hi:100,step:1,reading:"shower_humidity"},excess:{label:"Shower rise",icon:"mdi:trending-up",unit:"points",lo:0,hi:40,step:1,reading:"excess"},co2:{label:"CO₂",icon:"mdi:molecule-co2",unit:"ppm",lo:400,hi:3e3,step:50,reading:"co2"}},Tt=e=>e.map(e=>({...e})),Rt=e=>e===ut?"family-unavailable":"";class Mt extends ce{constructor(){super(...arguments),this.flowEmbedded=!1,this.settings={},this.readings={},this.curves={},this.revisions={},this.busy=!1,this.winter=!1,this.inhibited=!1,this.selected="home",this.profile="home",this.pointIndex=0,this.draft=null,this.error="",this.saving=!1,this.pendingRevision=null,this.editing=!1,this.compare=!1,this.viewport=null,this.draftRevision=0,this.drag=null}canLeave(){return!this.draft&&!this.saving&&null===this.pendingRevision&&!this.drag}navigationGuard(){return{pending:this.saving||null!==this.pendingRevision||!!this.drag,dirty:!!this.draft,message:this.saving||null!==this.pendingRevision||this.drag?"Wait for the curve edit to finish and Home Assistant to confirm it.":"Discard unsaved curve changes?",discard:()=>{this.draft=null,this.error=""}}}returnToOverview(){this.editing=!1,this.viewport=null}reading(e){const t=zt[e];return"excess"===e?"number"==typeof this.readings.shower_humidity&&"number"==typeof this.readings.home_humidity?this.readings.shower_humidity-this.readings.home_humidity:null:this.readings[t.reading]}response(e,t){if(t<=e[0].x)return e[0].y;for(let i=1;i<e.length;i++){const a=e[i-1],n=e[i];if(t<=n.x)return a.y+(n.y-a.y)*(t-a.x)/(n.x-a.x)}return e[e.length-1].y}open(e){this.select(e,this.profile),this.editing=!0,this.viewport=null,this.flowEmbedded&&this.dispatchEvent(new CustomEvent("curve-open",{detail:{title:zt[e].label},bubbles:!0,composed:!0}))}back(){this.canLeave()?(this.editing=!1,this.viewport=null):this.error="Finish this edit or reload the shared curve before leaving."}get key(){return`${this.selected}:${this.profile}`}get points(){return this.draft??this.curves[this.selected]?.[this.profile]??[]}get locked(){return this.busy||this.saving||null!==this.pendingRevision||!this.saveCurve}view(){if(this.drag)return{lo:this.drag.lo,hi:this.drag.hi};if(this.viewport)return this.viewport;const e=zt[this.selected],t=[...this.points,...this.curves[this.selected]?.["home"===this.profile?"away":"home"]??[]],i=Math.min(...t.map(e=>e.x)),a=Math.max(...t.map(e=>e.x)),n=Math.max(2*e.step,.5*(a-i));return this.viewport={lo:Math.max(e.lo,Math.floor((i-n)/e.step)*e.step),hi:Math.min(e.hi,Math.ceil((a+n)/e.step)*e.step)}}get shift(){return!this.winter||"home"!==this.selected&&"shower"!==this.selected?0:this.settings.winter_rh_reduction??0}willUpdate(e){null!==this.pendingRevision&&(this.revisions[this.key]??0)>=this.pendingRevision&&(this.draft=null,this.pendingRevision=null,this.error=""),this.pointIndex=Math.max(0,Math.min(this.pointIndex,this.points.length-1))}begin(){this.draft||(this.draft=Tt(this.points),this.draftRevision=this.revisions[this.key]??0)}limits(e){const t=zt[this.selected],i=this.points;return{xmin:e?i[e-1].x+t.step:t.lo,xmax:e<i.length-1?i[e+1].x-t.step:t.hi,ymin:Math.max(this.settings[`${this.profile}_speed`],e?i[e-1].y:10),ymax:Math.min(this.settings.boost_speed,e<i.length-1?i[e+1].y:100)}}updatePoint(e,t,i){const a=zt[this.selected],n=this.limits(e);this.begin();const s=Tt(this.points);s[e]={x:Math.max(n.xmin,Math.min(n.xmax,Math.round(t/a.step)*a.step)),y:Math.max(n.ymin,Math.min(n.ymax,Math.round(i)))},this.draft=s,this.error=""}async commit(){if(!this.draft||this.locked||this.drag)return;const e={curve:this.selected,profile:this.profile,points:Tt(this.draft),expected_revision:this.draftRevision};if(JSON.stringify(this.draft)!==JSON.stringify(this.curves[this.selected]?.[this.profile])||(this.revisions[this.key]??0)!==this.draftRevision){this.saving=!0,this.error="";try{await this.saveCurve(e),this.pendingRevision=e.expected_revision+1,(this.revisions[this.key]??0)>=this.pendingRevision&&(this.draft=null,this.pendingRevision=null)}catch(e){this.error=e instanceof Error?e.message:String(e)}finally{this.saving=!1}}else this.draft=null}select(e,t){this.locked||this.drag||(this.draft?this.error="Finish this edit or reload the shared curve before switching.":(this.selected=e,this.profile=t,this.pointIndex=0,this.error="",this.viewport=null))}down(e,t){if(this.locked||this.drag||0!==e.button)return;e.preventDefault();const i=e.currentTarget;i.focus({preventScroll:!0});const a=this.renderRoot.querySelector(".graph").getBoundingClientRect();this.pointIndex=t;const n=this.view();this.drag={id:e.pointerId,index:t,clientX:e.clientX,clientY:e.clientY,point:{...this.points[t]},before:this.draft?Tt(this.draft):null,revision:this.draftRevision,width:a.width,height:a.height,lo:n.lo,hi:n.hi},this.begin(),i.setPointerCapture(e.pointerId)}move(e){const t=this.drag;t&&e.pointerId===t.id&&this.updatePoint(t.index,Math.max(t.lo,Math.min(t.hi,t.point.x+(e.clientX-t.clientX)/t.width*348/288*(t.hi-t.lo))),t.point.y-(e.clientY-t.clientY)/t.height*234/160*100)}up(e){if(this.drag?.id!==e.pointerId)return;this.drag=null;const t=e.currentTarget;t.hasPointerCapture(e.pointerId)&&t.releasePointerCapture(e.pointerId),this.commit()}cancel(){this.drag&&(this.draft=this.drag.before,this.draftRevision=this.drag.revision,this.drag=null)}keydown(e,t){if("Escape"===e.key)return e.preventDefault(),void this.cancel();if(this.locked||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;e.preventDefault(),this.pointIndex=t;const i=this.points[t],a=zt[this.selected].step;this.updatePoint(t,i.x+("ArrowRight"===e.key?a:"ArrowLeft"===e.key?-a:0),i.y+("ArrowUp"===e.key?1:"ArrowDown"===e.key?-1:0))}editField(e,t){if(this.locked)return;const i=e.target;if(!i.value||!i.checkValidity())return void(i.value=String(this.points[this.pointIndex][t]));const a=this.points[this.pointIndex];this.updatePoint(this.pointIndex,"x"===t?Number(i.value):a.x,"y"===t?Number(i.value):a.y),this.commit()}add(){if(this.locked||this.points.length>=12)return;const e=zt[this.selected].step;let t=-1,i=0;for(let a=0;a<this.points.length-1;a++){const n=this.points[a+1].x-this.points[a].x;n>=2*e&&n>i&&(t=a,i=n)}if(t<0)return void(this.error="Move points farther apart to make room for another.");this.begin();const a=Tt(this.points),n=a[t],s=a[t+1],r=Math.max(n.x+e,Math.min(s.x-e,Math.round((n.x+s.x)/2/e)*e));a.splice(t+1,0,{x:r,y:n.y+(s.y-n.y)*(r-n.x)/(s.x-n.x)}),this.draft=a,this.pointIndex=t+1,this.commit()}removePoint(){this.locked||this.points.length<=2||(this.begin(),this.draft=this.points.filter((e,t)=>t!==this.pointIndex),this.pointIndex=Math.min(this.pointIndex,this.draft.length-1),this.commit())}addAt(e){if(this.locked||this.drag||this.points.length>=12||e.target.closest("button"))return;const t=e.currentTarget.getBoundingClientRect(),i=this.view(),a=zt[this.selected],n=(e.clientX-t.left)/t.width*348,s=(e.clientY-t.top)/t.height*234;if(n<34||n>322||s<30||s>190)return;const r=Math.round((i.lo+(n-34)/288*(i.hi-i.lo))/a.step)*a.step;if(r<a.lo||r>a.hi||this.points.some(e=>Math.abs(e.x-r)<a.step))return;const o=this.points.findIndex(e=>e.x>r),l=o<0?this.points.length:o,c=l?this.points[l-1].y:this.settings[`${this.profile}_speed`],d=l<this.points.length?this.points[l].y:this.settings.boost_speed;this.begin();const h=Tt(this.points);h.splice(l,0,{x:r,y:Math.max(c,Math.min(d,Math.round((190-s)/1.6)))}),this.draft=h,this.pointIndex=l,this.commit()}readingText(e,t){return"number"==typeof e?`${bt(this.hass,e,{maximumFractionDigits:1})} ${t}`:ut}profiles(){return it({label:"Occupancy curve",options:[{value:"home",label:"Home",ariaLabel:"Edit home curve"},{value:"away",label:"Away",ariaLabel:"Edit away curve"}],value:this.profile,disabled:this.locked,onChange:e=>this.select(this.selected,e)})}bounds(){return`${"home"===this.profile?"Home":"Away"} curves request ${this.settings[`${this.profile}_speed`]}–${this.settings.boost_speed}% fan.`}overview(){return j`<section class="curve-overview">
      <h3 class="family-section-title">Response curves</h3>
      ${this.profiles()}
      <div class="curve-list">
        ${Object.entries(zt).map(([e,t])=>{const i=e,a=this.curves[i]?.[this.profile]??[],n=this.reading(i),s=this.readingText(n,t.unit),r=this.inhibited&&"co2"!==i,o=this.winter&&["home","shower"].includes(i)?this.settings.winter_rh_reduction??0:0,l=a[0]?.x??0,c=a[a.length-1]?.x??1;return at({label:t.label,icon:t.icon,className:"curve-summary",ariaLabel:`Edit ${t.label} curve`,secondary:j`<span class=${Rt(s)}
                >${s}</span
              >
              ·
              ${r?"Paused for sauna":a.length&&"number"==typeof n?`requests ${Math.round(this.response(a,n+o))}%`:"No response"}`,trailing:j`<svg
              class="spark"
              viewBox="0 0 100 42"
              aria-hidden="true"
            >
              <polyline
                points=${a.map(e=>`${4+(e.x-l)/(c-l||1)*92},${39-.35*e.y}`).join(" ")}
              ></polyline>
            </svg>`,onClick:()=>this.open(i)})})}
      </div>
      <p class="family-hint">
        ${this.bounds()} The highest demand sets the target; ramp and cooldown
        still apply. Changes are shared and save automatically.
      </p>
    </section>`}render(){const e=zt[this.selected],t=this.points;if(!this.editing)return this.overview();if(t.length<2)return j`<section class="family-surface family-group curve-panel">
        <p class="family-hint">
          Update the Vallox Autopilot integration to enable the point editor.
        </p>
      </section>`;const i=this.view(),a=e=>34+(e-i.lo)/(i.hi-i.lo)*288,n=e=>190-1.6*e,s=e=>`${a(i.lo)},${n(e[0].y)} ${e.map(e=>`${a(e.x)},${n(e.y)}`).join(" ")} ${a(i.hi)},${n(e[e.length-1].y)}`,r=this.curves[this.selected]?.["home"===this.profile?"away":"home"],o=this.reading(this.selected),l=this.readingText(o,e.unit),c="number"==typeof o?`${Math.round(this.response(t,o+this.shift))}%`:ut,d=t[this.pointIndex],h=this.limits(this.pointIndex);return j`<section class="family-surface family-group curve-panel">
      <div class="curve-title">
        ${this.flowEmbedded?V:j`<button
              class="family-icon-button"
              aria-label="Back to response curves"
              @click=${this.back}
            >
              <ha-icon aria-hidden="true" icon=${we.back}></ha-icon>
            </button>`}
        <h3 class="family-section-title">
          ${this.flowEmbedded?"Response curve":e.label}${this.flowEmbedded?V:j`<small>Response curve</small>`}
        </h3>
        ${Ke({label:"Fit",emphasis:"quiet",onClick:()=>{this.viewport=null,this.requestUpdate()}})}
      </div>
      ${this.profiles()}
      <div class="curve-context">
        <span>Now <b class=${Rt(l)}>${l}</b></span
        ><span
          >${this.inhibited&&"co2"!==this.selected?"Paused for sauna":j`Curve request
                <b class=${Rt(c)}>${c}</b>`}</span
        >
      </div>
      <div
        class="graph"
        role="group"
        aria-label=${`${e.label}, ${this.profile} curve. Drag points or use arrow keys.`}
        @click=${this.addAt}
      >
        <svg viewBox="0 0 348 234" aria-hidden="true" focusable="false">
          <text x="34" y="15">Fan speed (%)</text>
          ${[0,25,50,75,100].map(e=>W`<line class="grid" x1="34" y1=${n(e)} x2="322" y2=${n(e)}></line><text x="26" y=${n(e)+4} text-anchor="end">${e}</text>`)}
          ${this.compare&&r?W`<polyline class="line other" points=${s(r)}></polyline>`:V}
          <polyline class="line" points=${s(t)}></polyline>
          ${"number"==typeof o&&o+this.shift>=i.lo&&o+this.shift<=i.hi?W`<line class="marker" x1=${a(o+this.shift)} x2=${a(o+this.shift)} y1="30" y2="190"></line>`:V}
          ${[0,.25,.5,.75,1].map(e=>{const t=i.lo+(i.hi-i.lo)*e;return W`<line class="grid" x1=${a(t)} x2=${a(t)} y1="30" y2="190"></line><text x=${a(t)} y="213" text-anchor="middle">${Math.round(t)}</text>`})}
          <text x="178" y="232" text-anchor="middle">
            ${e.label} (${e.unit})
          </text>
        </svg>
        ${t.map((t,i)=>j`<button
              class=${"point "+(i===this.pointIndex?"selected":"")}
              style=${`left:${a(t.x)/348*100}%;top:${n(t.y)/234*100}%`}
              aria-label=${`Point ${i+1}: ${Math.round(10*t.x)/10} ${e.unit}, ${Math.round(10*t.y)/10}% fan`}
              aria-pressed=${i===this.pointIndex}
              ?disabled=${this.locked}
              @click=${e=>{e.stopPropagation(),this.pointIndex=i}}
              @pointerdown=${e=>this.down(e,i)}
              @pointermove=${this.move}
              @pointerup=${this.up}
              @pointercancel=${this.cancel}
              @lostpointercapture=${this.cancel}
              @keydown=${e=>this.keydown(e,i)}
              @keyup=${e=>{e.key.startsWith("Arrow")&&this.commit()}}
            ></button>`)}
      </div>
      <div class="graph-footer">
        <span>Drag a point · Tap to add one</span
        ><label class="family-check"
          ><input
            type="checkbox"
            .checked=${this.compare}
            @change=${e=>this.compare=e.target.checked}
          /><span
            >Compare ${"home"===this.profile?"Away":"Home"}</span
          ></label
        >
      </div>
      <div class="point-strip" role="group" aria-label="Select point">
        ${t.map((t,i)=>Je({label:`${t.x}${"%"===e.unit?"%":""} → ${Math.round(t.y)}%`,ariaLabel:`Select point ${i+1}`,pressed:this.pointIndex===i,onClick:()=>this.pointIndex=i}))}
      </div>
      <div
        class="point-fields"
        role="group"
        aria-label=${`Point ${this.pointIndex+1}`}
      >
        <label class="family-field"
          ><span>${e.label}, ${e.unit}</span
          ><input
            class="family-input"
            type="number"
            aria-label="Point input"
            .value=${String(d.x)}
            min=${h.xmin}
            max=${h.xmax}
            step=${e.step}
            ?disabled=${this.locked}
            @focus=${()=>this.begin()}
            @blur=${()=>this.commit()}
            @change=${e=>this.editField(e,"x")} /></label
        ><label class="family-field"
          ><span>Fan speed, %</span
          ><input
            class="family-input"
            type="number"
            aria-label="Point fan speed"
            .value=${String(Math.round(10*d.y)/10)}
            min=${h.ymin}
            max=${h.ymax}
            step="any"
            ?disabled=${this.locked}
            @focus=${()=>this.begin()}
            @blur=${()=>this.commit()}
            @change=${e=>this.editField(e,"y")}
        /></label>
      </div>
      <div class="curve-tools">
        ${Ke({label:"Add point",icon:we.add,disabled:this.locked||t.length>=12,onClick:()=>this.add()})}${Ke({label:"Remove point",icon:we.remove,disabled:this.locked||t.length<=2,onClick:()=>this.removePoint()})}
      </div>
      ${this.error?Ze({message:this.error,tone:"error",action:{label:"Try again",icon:"mdi:refresh",disabled:this.locked,onClick:()=>this.commit()},actions:[{label:"Reload shared curve",disabled:this.locked,onClick:()=>{this.draft=null,this.error=""}}]}):V}
      <p class="family-hint" role="status">
        ${this.saving||null!==this.pendingRevision?"Saving…":this.error?"Not saved":this.draft?"Editing…":"Shared · Saved automatically"}
      </p>
      <p class="family-hint">${this.bounds()}</p>
      ${this.shift?j`<p class="family-hint">
            Editing normal thresholds. Winter currently activates humidity
            points ${this.shift} points earlier.
          </p>`:V}
      ${this.inhibited&&"co2"!==this.selected?j`<p class="family-hint">
            Humidity response is currently paused by sauna monitoring.
          </p>`:V}
    </section>`}}Mt.properties={flowEmbedded:{type:Boolean},hass:{attribute:!1},settings:{attribute:!1},readings:{attribute:!1},curves:{attribute:!1},revisions:{attribute:!1},saveCurve:{attribute:!1},busy:{type:Boolean},winter:{type:Boolean},inhibited:{type:Boolean},selected:{state:!0},profile:{state:!0},pointIndex:{state:!0},draft:{state:!0},error:{state:!0},saving:{state:!0},pendingRevision:{state:!0},editing:{state:!0},compare:{state:!0}},Mt.styles=[Et,r`
      :host {
        display: block;
      }
      .curve-overview {
        display: grid;
        gap: var(--tile-gap);
        min-width: 0;
      }
      .curve-title,
      .curve-context,
      .graph-footer {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        min-width: 0;
      }
      .curve-title,
      .curve-context,
      .graph-footer {
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      /* On the face of the panel, which has the inset. */
      .curve-title > .family-section-title {
        flex: 1;
        padding: 0;
        color: var(--primary-text-color);
      }
      .curve-title small {
        display: block;
        font-size: 12px;
        font-weight: 400;
        color: var(--secondary-text-color);
      }
      .curve-title .family-icon-button {
        margin-left: -8px;
      }
      /* A quiet pill has no face: its word stands on the right edge. */
      .curve-title .family-action {
        margin-right: -12px;
      }
      .curve-context b {
        color: var(--primary-text-color);
      }
      .curve-context b.family-unavailable {
        color: var(--family-unavailable);
      }
      .curve-list {
        display: grid;
        gap: var(--tile-gap);
      }
      .graph {
        container-type: inline-size;
        position: relative;
        user-select: none;
        -webkit-user-select: none;
      }
      .graph svg {
        display: block;
        width: 100%;
        height: auto;
        overflow: visible;
      }
      .graph text {
        font-family: var(--family-font);
        font-size: 12px;
        fill: var(--family-muted);
      }
      /* The drawing grows with the dialog; its words and lines stay as they are. */
      .graph :is(line, polyline) {
        vector-effect: non-scaling-stroke;
      }
      @container (min-width: 480px) {
        .graph text {
          font-size: 7px;
        }
      }
      .grid {
        stroke: var(--divider-color, #8883);
        stroke-width: 1;
        opacity: 0.5;
      }
      .line {
        fill: none;
        stroke-width: 3;
        stroke-linejoin: round;
        stroke: var(--primary-color);
      }
      .other {
        stroke: var(--family-muted);
        stroke-width: 1.5;
        stroke-dasharray: 4 5;
        opacity: 0.5;
      }
      .marker {
        stroke: var(--primary-text-color);
        stroke-width: 1;
        stroke-dasharray: 3 4;
        opacity: 0.55;
      }
      .point {
        position: absolute;
        transform: translate(-50%, -50%);
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: transparent;
        padding: 0;
        display: grid;
        place-items: center;
        touch-action: none;
        cursor: grab;
        z-index: 2;
      }
      .point:active {
        cursor: grabbing;
      }
      .point:disabled {
        cursor: default;
        opacity: 0.45;
      }
      .point::before {
        content: "";
        width: 12px;
        height: 12px;
        border: 2px solid var(--primary-color);
        border-radius: 50%;
        background: var(--family-surface);
      }
      .point.selected::before {
        background: var(--primary-color);
        box-shadow: 0 0 0 5px
          color-mix(in srgb, var(--primary-color) 18%, transparent);
      }
      .point.selected {
        z-index: 3;
      }
      .point:focus-visible {
        outline-offset: -3px;
      }
      .point-strip {
        display: flex;
        gap: 6px;
        /* Room for the focus ring, which a scrolling row would cut. */
        margin: -6px;
        padding: 6px;
        overflow-x: auto;
      }
      .point-strip button {
        flex-shrink: 0;
        font-variant-numeric: tabular-nums;
      }
      .point-fields {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .curve-tools {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .curve-tools > * {
        flex: 1 1 138px;
      }
      .spark {
        display: block;
        width: 64px;
        max-width: 100%;
        height: 27px;
      }
      .spark polyline {
        stroke: var(--primary-color);
        stroke-width: 2;
        fill: none;
        stroke-linejoin: round;
      }
    `],customElements.define("vallox-response-curves",Mt);class Nt extends ce{constructor(){super(...arguments),this.readings={},this.selected="speed",this.hours=24,this.chart=null,this.error="",this.empty="",this.loading=!1,this.generation=0,this.signature=""}series(){const e=this.readings,t=e.entities??{},i=e.bindings??{};return({speed:[[t.fan_setting,"Fan setting"],[t.desired_speed,"Controller target"],[i.actual_speed_entity,"Unit operating level"]],rpm:[[i.supply_fan_speed_entity,"Supply fan"],[i.extract_fan_speed_entity,"Extract fan"]],humidity:[[t.home_humidity,"Home"],[i.shower_humidity_entity,"Shower"]],co2:[[i.co2_entity,"CO₂"]],temperature:[[i.outdoor_entity,"Outside"],[i.supply_entity,"Supply air"],[i.extract_entity,"Extract air"]]}[this.selected]??[]).filter(([e])=>e&&this.hass?.states[e]).map(([e,t])=>({entity:e,name:t}))}updated(){const e=this.series(),t=JSON.stringify([this.selected,this.hours,e]);t!==this.signature&&(this.signature=t,this.load(e)),this.chart&&(this.chart.hass=this.hass)}disconnectedCallback(){super.disconnectedCallback(),this.generation++,this.signature="",this.loading=!1}async load(e){const t=++this.generation;if(this.chart=null,this.error="",this.empty="",!e.length)return this.loading=!1,void(this.empty="No configured sensors are available for this graph.");this.loading=!0;try{const i=window.loadCardHelpers;if(!i)throw Error("Recorded graphs are available in your Home Assistant dashboard.");const a=await i();if(t!==this.generation||!this.isConnected)return;const n=a.createCardElement({type:"history-graph",hours_to_show:this.hours,entities:e});n.hass=this.hass,this.chart=n}catch(e){t===this.generation&&(this.error=e instanceof Error?e.message:String(e))}finally{t===this.generation&&(this.loading=!1)}}render(){return j`<section aria-label="Ventilation history">
      ${it({label:"History period",options:[6,24,72].map(e=>({value:e,label:`${e} hours`})),value:this.hours,onChange:e=>this.hours=e})}
      <div class="family-tile-grid" role="group" aria-label="Graph">
        ${[["speed","Setting %"],["rpm","Fan RPM"],["humidity","Humidity"],["co2","CO₂"],["temperature","Temperature"]].map(([e,t])=>Je({label:t,pressed:e===this.selected,onClick:()=>this.selected=e}))}
      </div>
      <div class="chart">${this.chart}</div>
      ${this.loading?Qe({state:"loading",message:"Loading recorded history…"}):this.empty?Qe({state:"empty",message:this.empty}):this.error?Qe({state:"error",message:this.error,onRetry:()=>this.load(this.series())}):V}
      <p class="family-hint">
        Recorded by Home Assistant. Gaps indicate missing
        readings.${"speed"===this.selected?" Fan setting is the native requested percentage. Controller target is demand; unit operating level is a separate native reading.":""}
      </p>
    </section>`}}Nt.properties={hass:{attribute:!1},readings:{attribute:!1},selected:{state:!0},hours:{state:!0},chart:{state:!0},error:{state:!0},empty:{state:!0},loading:{state:!0}},Nt.styles=[Et,r`
      :host {
        display: block;
        min-width: 0;
      }
      section {
        display: grid;
        gap: var(--tile-gap);
        min-width: 0;
      }
      .chart:empty {
        display: none;
      }
      .chart {
        min-width: 0;
        --ha-card-border-width: 0;
        --ha-card-box-shadow: none;
      }
    `],customElements.define("vallox-ventilation-history",Nt);const Pt=e=>j`<ha-icon icon=${e} aria-hidden="true"></ha-icon>`,Ut=(e,t,i="")=>"number"==typeof t&&Number.isFinite(t)?`${bt(e,t,{maximumFractionDigits:1})}${i}`:ut,Ot=(e,t)=>wt(e,1e3*t)===wt(e,Date.now())?function(e,t,i={}){return xt(e,t,{hour:"numeric",minute:"2-digit",...i.seconds?{second:"2-digit"}:{}})}(e,1e3*t):function(e,t,i={}){return xt(e,t,{day:"numeric",month:"short",...!1===i.year?{}:{year:"numeric"},hour:"numeric",minute:"2-digit",...i.seconds?{second:"2-digit"}:{}})}(e,1e3*t,{year:!1}),Dt=(e,t=0,i=1/0)=>"number"==typeof e&&Number.isFinite(e)&&e>=t&&e<=i?e:null,qt={green:{tone:"success",status:"In range"},amber:{tone:"warning",status:"Watch"},red:{tone:"error",status:"Needs attention"}},Ht={airflow:{label:"Airflow",icon:"mdi:fan",keys:["home_speed","away_speed","boost_speed","boost_minutes"]},sauna:{label:"Sauna",icon:"mdi:heat-wave",keys:["sauna_speed","sauna_co2_release","sauna_current_threshold","sauna_on_seconds","sauna_off_minutes"]},timing:{label:"Winter & timing",icon:"mdi:snowflake-thermometer",keys:["winter_below","winter_rh_reduction","ramp_up","ramp_down","release_minutes","override_minutes","stale_minutes"]}},Lt={home_speed:"mdi:home-outline",away_speed:"mdi:home-export-outline",boost_speed:"mdi:fan-plus",boost_minutes:"mdi:timer-outline",sauna_speed:"mdi:fan",sauna_co2_release:"mdi:molecule-co2",sauna_current_threshold:"mdi:current-ac",sauna_on_seconds:"mdi:timer-play-outline",sauna_off_minutes:"mdi:timer-off-outline",winter_below:"mdi:snowflake-thermometer",winter_rh_reduction:"mdi:water-minus-outline",ramp_up:"mdi:trending-up",ramp_down:"mdi:trending-down",release_minutes:"mdi:timer-sand",override_minutes:"mdi:hand-back-right-outline",stale_minutes:"mdi:clock-alert-outline"};class It extends ce{constructor(){super(...arguments),this.curveTitle="Response curve",this.numberDrafts={},this.settingsGeneration=0,this.flow=new He(this,{guard:()=>this.settingRequest?{pending:!0,message:"Wait for the setting to be confirmed before leaving."}:Object.values(this.numberDrafts).some(e=>this.isDirty(e))?{dirty:!0,message:"Discard unsaved settings? Saved values stay in Home Assistant.",discard:()=>{this.numberDrafts={}}}:this.curveEditor()?.navigationGuard(),onChange:(e,t)=>{"curve"===t&&"curve"!==e&&this.curveEditor()?.returnToOverview(),t?.startsWith("group:")&&e!==t&&(this.numberDrafts={},this.settingError=void 0),"details"!==e&&(this.decisionsOpen=!1)}}),this.error="",this.busy=!1,this.pendingAction="",this.decisionsOpen=!1}get tab(){return"curve"===this.flow.current||this.flow.current?.startsWith("group:")?"settings":this.flow.current??"overview"}curveEditor(){return this.renderRoot.querySelector("vallox-response-curves")}setConfig(e){if(!e.entity?.startsWith("sensor."))throw new Error("Select the Vallox Autopilot status sensor");this.settingsGeneration++,this.clearSettingRequest(),this.numberDrafts={},this.settingError=void 0,this.error="",this.flow.forceClose(!1),this.config=e}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.boostTimer),this.settingsGeneration++,this.clearSettingRequest()}followBoost(){clearTimeout(this.boostTimer);const e=1e3*(this.attrs.boost_until??0)-Date.now();e>0&&this.isConnected&&(this.boostTimer=setTimeout(()=>this.requestUpdate(),e%6e4+50))}updated(){this.acknowledgeSetting(),this.followBoost();let e=!1;for(const[t,i]of Object.entries(this.numberDrafts)){const a=this.numberMeta(t);!this.isDirty(i)&&a&&a.entity===i.entity&&a.state.state!==i.base&&this.settingRequest?.key!==t&&(this.numberDrafts[t]={entity:i.entity,base:a.state.state,value:a.state.state},e=!0)}e&&this.requestUpdate()}clearSettingRequest(){this.settingRequest?.timer&&clearTimeout(this.settingRequest.timer),this.settingRequest&&(this.flow.notice=""),this.settingRequest?.focused&&this.refocus(this.settingRequest.key),this.settingRequest=void 0,this.busy=!1}refocus(e){this.requestUpdate(),this.updateComplete.then(()=>{const t=this.renderRoot;t.activeElement&&"dialog"!==t.activeElement.localName||t.querySelector(`#setting-${e}`)?.focus()})}isDirty(e){return e.value!==e.base&&(""===e.value.trim()||Number(e.value)!==Number(e.base))}numberMeta(e){const t=this.entity(e,"number"),i=t?this.hass?.states[t]:void 0;if(!t||!i)return;const a=i.attributes.min,n=i.attributes.max,s=i.attributes.step,r=""!==i.state.trim()&&Number.isFinite(Number(i.state))&&"number"==typeof a&&Number.isFinite(a)&&"number"==typeof n&&Number.isFinite(n)&&a<=n&&"number"==typeof s&&Number.isFinite(s)&&s>0;return{entity:t,state:i,min:a,max:n,step:s,available:r,label:String(i.attributes.friendly_name??e.replaceAll("_"," ")).replace(/^Vallox Autopilot /,""),unit:String(i.attributes.unit_of_measurement??"")}}openGroup(e){if(!this.busy&&this.flow.push(`group:${e}`)){this.settingError=void 0,this.numberDrafts={};for(const t of Ht[e].keys){const e=this.numberMeta(t);e&&(this.numberDrafts[t]={entity:e.entity,base:e.state.state,value:e.state.state})}}}reloadNumber(e){const t=this.numberMeta(e);t&&!this.busy&&(this.numberDrafts[e]={entity:t.entity,base:t.state.state,value:t.state.state},this.settingError=void 0,this.requestUpdate())}async saveNumber(e){const t=t=>this.settingError={key:e,message:t},i=this.numberDrafts[e],a=this.numberMeta(e);if(this.busy||!i||!this.isDirty(i))return;if(!a?.available||a.entity!==i.entity)return void t("This setting is unavailable or its mapping changed. Reload its current value before saving.");if(Number(a.state.state)!==Number(i.base))return void t(`${a.label} changed elsewhere. Reload its current value before saving.`);const n=Number(i.value),s=(n-a.min)/a.step;if(!i.value.trim()||!Number.isFinite(n)||n<a.min||n>a.max||Math.abs(s-Math.round(s))>1e-6)return void t(`Enter a value from ${a.min} to ${a.max}, in steps of ${a.step}.`);const r=this.settingsGeneration,o=this.renderRoot.activeElement,l={key:e,entity:a.entity,value:n,accepted:!1,focused:o?.id===`setting-${e}`||!!o?.matches(".setting-save :focus-visible")};this.settingRequest=l,this.busy=!0,this.settingError=void 0,l.timer=setTimeout(()=>{this.settingRequest===l&&(this.clearSettingRequest(),t("No confirmation received. Your draft is kept; check the current value before retrying."))},15e3);try{if(await this.hass.callService("number","set_value",{entity_id:l.entity,value:n}),r!==this.settingsGeneration||this.settingRequest!==l)return;l.accepted=!0,this.acknowledgeSetting(),this.requestUpdate()}catch(e){if(r!==this.settingsGeneration||this.settingRequest!==l)return;this.clearSettingRequest(),t(e instanceof Error?e.message:String(e))}}acknowledgeSetting(){const e=this.settingRequest;if(!e?.accepted)return;const t=this.numberMeta(e.key);!t?.available||t.entity!==e.entity||Math.abs(Number(t.state.state)-e.value)>1e-6||(this.numberDrafts[e.key]={entity:e.entity,base:t.state.state,value:t.state.state},this.clearSettingRequest(),this.requestUpdate())}static getStubConfig(e){return{entity:Object.keys(e.states).find(t=>"vallox_autopilot"===e.states[t].attributes.controller)}}static getConfigElement(){return document.createElement("vallox-autopilot-card-editor")}getCardSize(){return 6}get state(){return this.hass?.states[this.config?.entity??""]}get attrs(){return this.state?.attributes??{}}entity(e,t){const i=this.attrs.entities?.[e];return"string"==typeof i&&i.startsWith(t+".")&&this.hass?.states[i]?i:void 0}async act(e,t,i,a={}){const n=this.entity(e,t);if(n&&!this.busy){this.error="",this.busy=!0,this.pendingAction=e;try{await this.hass.callService(t,i,{entity_id:n,...a})}catch(e){this.error=e instanceof Error?e.message:String(e)}finally{this.busy=!1,this.pendingAction=""}}}show(e,t){(this.flow.active?this.flow.push(e):this.flow.open(e,t))&&(this.error="")}more(e){e&&this.flow.handoff(()=>{return t=e,void this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}));var t})}dialog(e,t){const i=this.flow.current,a=i?.startsWith("group:")?i.slice(6):void 0,n=a?this.settingsGroup(a):"settings"===i||"curve"===i?this.settings():"history"===i?j`<vallox-ventilation-history
              .hass=${this.hass}
              .readings=${this.attrs}
            ></vallox-ventilation-history>`:this.details(e,t);return Le(this.flow,{title:a?Ht[a].label:"curve"===i?this.curveTitle:"history"===i?"History":"details"===i?"Details":"Settings",content:j`<div class="modal-content">${n}</div>`,wide:"history"===i||"curve"===i,long:"history"===i||"curve"===i})}metric(e){const{label:t,kind:i,unit:a,entity:n}=e,s=!["unknown","unavailable"].includes(this.state?.state??"unavailable")&&"number"==typeof e.reading&&Number.isFinite(e.reading),r=s?Ut(this.hass,e.reading):ut,o=s?qt[e.rag??""]:void 0,l=s&&Math.abs(e.reading)>=1e3,c=function(e){const t=!1===e.available,i=j`${$t({name:e.label,shortName:e.shortLabel,icon:e.icon,disc:e.disc,value:e.value??"",unit:e.unit,state:e.note,status:e.tone,on:e.on,tone:e.activeTone,unavailable:t})}${!e.status||t||e.ariaLabel?V:j`<span class="family-visually-hidden">${e.status}</span>`}`,a=`family-device-face ${e.on&&!t?"on":""} ${e.className||""}`.replace(/\s+/g," ").trim();return e.onClick?j`<button
        type="button"
        class=${a}
        title=${Ie(t?void 0:e.status)}
        aria-label=${Ie(e.ariaLabel)}
        aria-haspopup=${Ie(e.hasPopup)}
        @click=${e.onClick}
      >${i}</button>`:j`<div class=${a} title=${Ie(t?void 0:e.status)}>${i}</div>`}({label:t,shortLabel:l?`${t} ${a}`:void 0,className:l?"long-value":void 0,value:r,unit:s?a:void 0,icon:e.icon,available:s,...o,onClick:n?()=>this.more(n):void 0,ariaLabel:n?`${i?`${t} ${i}`:t}: ${r}${s?` ${a}`:""}${o?`; ${o.status}`:""}. Open details`:void 0});return i&&!n?j`<div class="family-tile-wrap">
          <span class="family-visually-hidden">${i}</span>${c}
        </div>`:c}fact(e,t,i="",a){const n="number"==typeof t&&Number.isFinite(t),s="string"==typeof t?t:Ut(this.hass,t);return function(e){const t=j`<span class="family-fact-label">${e.label}</span
    ><strong class=${e.missing?"family-fact-value family-unavailable":"family-fact-value"}
      >${e.value}${e.unit&&!e.missing?j`<small>&nbsp;${e.unit}</small>`:V}</strong
    >`,i=`family-fact ${e.className||""}`.trim();return e.onClick?j`<button
        type="button"
        class=${i}
        aria-label=${Ie(e.ariaLabel)}
        aria-haspopup=${Ie(e.hasPopup)}
        @click=${e.onClick}
      >${t}<ha-icon class="family-row-next" .icon=${we.next} aria-hidden="true"></ha-icon></button>`:j`<div class=${i}>${t}</div>`}({label:e,value:s,unit:n?i:void 0,missing:[ut,mt].includes(s),onClick:a?()=>this.more(a):void 0,ariaLabel:a?`${e}: ${s}${n?i:""}. Open details`:void 0})}filterService(){const e=this.attrs.bindings?.filter_entity;if(!e)return mt;if(function(e,t){if(!t||!e)return!1;const i=e.states?.[t];if(!i)return!0;const a=String(i.state??"").toLowerCase();return("unknown"!==a||!Ct.has((e=>e.split(".")[0])(t)))&&At.has(a)}(this.hass,e))return ut;const t=this.hass.states[e].state;return/^\d{4}-\d{2}-\d{2}/.test(t)?wt(this.hass,Date.parse(t)):St(t)}fanTelemetry(e,t,i){const a=this.attrs.bindings??{},n=e=>null===e?ut:`${bt(this.hass,e,{digits:0})} rpm`,s=[{entity:a.supply_fan_speed_entity,label:"Supply fan",value:n(e),icon:"mdi:fan"},{entity:a.extract_fan_speed_entity,label:"Extract fan",value:n(t),icon:"mdi:fan"},{entity:a.post_heater_entity,label:"Post-heater",value:null===i?ut:i?"Active":"Off",icon:"mdi:radiator",on:!0===i,activeTone:"heat"}].filter(e=>e.entity);return s.length?et({label:"Measured fan speeds and heater",items:s.map(({entity:e,...t})=>({...t,missing:t.value===ut,ariaLabel:`${t.label}: ${t.value}`,onClick:()=>this.more(e)}))}):V}settings(){const e=this.attrs;return j`<vallox-response-curves
        .flowEmbedded=${!0}
        .hass=${this.hass}
        @curve-open=${e=>{this.curveTitle=e.detail.title,this.flow.push("curve")}}
        .settings=${e.settings??{}}
        .readings=${e}
        .curves=${e.response_curves??{}}
        .revisions=${e.curve_revisions??{}}
        .winter=${!!e.winter}
        .inhibited=${!!e.sauna_inhibited}
        .busy=${this.busy}
        .saveCurve=${async e=>{await this.hass.callService("vallox_autopilot","set_response_curve",{entity_id:this.config.entity,...e})}}
      ></vallox-response-curves>
      <div class="settings-overview" ?hidden=${"curve"===this.flow.current}>
        ${Object.keys(Ht).filter(e=>Ht[e].keys.some(e=>this.numberMeta(e))).map(e=>at({label:Ht[e].label,icon:Ht[e].icon,disabled:this.busy,onClick:()=>this.openGroup(e)}))}
        ${at({label:"Native controls",icon:"mdi:air-filter",hasPopup:!1,disabled:!e.bindings?.fan_entity,onClick:()=>this.more(e.bindings?.fan_entity)})}
        <p class="family-hint">
          Shared settings save in Home Assistant. Configure sensor and occupancy
          mappings in the integration’s options.
        </p>
      </div>`}settingsGroup(e){return j`<section class="family-surface family-group">
      ${Ht[e].keys.map(e=>{const t=this.numberDrafts[e],i=this.numberMeta(e);if(!t)return V;const a=i?.label??e.replaceAll("_"," "),n=!!i&&(i.entity!==t.entity||Number(i.state.state)!==Number(t.base)),s=this.isDirty(t),r=this.settingRequest?.key===e?this.settingRequest:void 0;return j`<div class="setting-field">
          ${function(e){const t=j`${Xe(e)}${Ye(e.label,e.secondary)}`;return j`<div class="family-control-row ${e.className||""}">
    ${e.for?j`<label class="family-control-label" for=${e.for}>${t}</label>`:t}
    <div class="family-control-end">${e.control}</div>
  </div>`}({label:a,icon:Lt[e],for:`setting-${e}`,control:j`<span
              class="family-unit-field"
              style=${`--unit-length:${i?.unit.length??0}`}
              ><input
                id=${`setting-${e}`}
                class="family-input"
                type="number"
                inputmode="decimal"
                required
                aria-label=${a}
                .value=${be(t.value)}
                min=${i?.min??V}
                max=${i?.max??V}
                step=${i?.step??V}
                ?disabled=${this.busy||!i?.available||i.entity!==t.entity}
                @input=${e=>{t.value=e.target.value,this.settingError=void 0,this.requestUpdate()}}
                @keydown=${t=>{"Enter"===t.key&&(t.preventDefault(),this.saveNumber(e))}}
              /><span>${i?.unit??""}</span></span
            >`})}
          ${s||r?j`<div class="setting-save">
                <p class="family-hint" role="status">
                  ${r?.accepted?"Waiting for Home Assistant to confirm…":"Not saved yet."}
                </p>
                ${Ke({label:"Save",primary:!0,ariaLabel:`Save ${a}`,disabled:this.busy||!i?.available||n,pending:!!r,pendingLabel:"Saving…",onClick:()=>this.saveNumber(e)})}
              </div>`:V}
          ${i?.available?n?Ze({message:`Changed elsewhere: ${i.state.state} ${i.unit}. Your draft is kept.`,tone:"warning",action:{label:"Reload current value",onClick:()=>this.reloadNumber(e)}}):V:Ze({message:"This setting is unavailable.",tone:"warning"})}
          ${this.settingError?.key===e?Ze({message:this.settingError.message,tone:"error"}):V}
        </div>`})}
    </section>`}overview(){const e=this.attrs,t=e.bindings??{};return j`<div class="family-tile-grid">
      ${this.metric({label:"Home",kind:"humidity",reading:e.home_humidity,unit:"%",icon:"mdi:water-percent",rag:e.home_rag,entity:this.entity("home_humidity","sensor")})}${this.metric({label:"Shower",kind:"humidity",reading:e.shower_humidity,unit:"%",icon:"mdi:shower-head",rag:e.shower_rag,entity:t.shower_humidity_entity})}${this.metric({label:"CO₂",reading:e.co2,unit:"ppm",icon:"mdi:molecule-co2",rag:e.co2_rag,entity:t.co2_entity})}${this.metric({label:"Outside",reading:e.outdoor_temperature,unit:"°C",icon:"mdi:thermometer",entity:t.outdoor_entity})}${this.metric({label:"Supply air",reading:e.supply_temperature,unit:"°C",icon:"mdi:home-import-outline",entity:t.supply_entity})}${this.metric({label:"Extract air",reading:e.extract_temperature,unit:"°C",icon:"mdi:home-export-outline",entity:t.extract_entity})}
    </div>`}fallback(){const e=this.attrs,t=e.bindings??{},i=[[t.shower_humidity_entity,e.shower_humidity],[t.co2_entity,e.co2],[t.outdoor_entity,e.outdoor_temperature]],a=[],n=[];for(const t of e.input_issues??[])(i.some(([e,i])=>e===t.entity_id&&"number"!=typeof i)?a:n).push(t);return j`${Ze({title:`Sensor fallback · minimum ${e.settings?.home_speed??30}%`,message:"Some inputs cannot be used. Auto keeps at least the Home airflow; higher valid demands still apply.",tone:"warning",body:a.length?j`<div aria-live="off">
            ${a.map(e=>j`<div>${e.name}: ${e.reason}</div>`)}
          </div>`:void 0})}${n.length?j`<div
          class="input-issues"
          role="group"
          aria-label="Unusable inputs"
        >
          ${n.map(e=>at({label:e.name,secondary:e.reason,icon:"mdi:alert-circle-outline",tone:"warning",hasPopup:!1,onClick:()=>this.more(e.entity_id)}))}
        </div>`:V}`}boostTile(e){const t=["boost","cancel_boost"].includes(this.pendingAction),i=e?"cancel_boost":"boost",a="cancel_boost"===this.pendingAction,n=`${this.attrs.settings?.boost_minutes??15} min`,s=e?(e=>{const t=Math.ceil((1e3*e-Date.now())/6e4);return t>0?`${t} min left`:"Ending…"})(this.attrs.boost_until):"",r=t?a?"Ending boost…":"Starting boost…":e?`End boost · ${s}, until ${Ot(this.hass,this.attrs.boost_until)}`:`Boost · ${n}`;return function(e){const t=(e.on??!!e.pressed)&&!e.unavailable,i=e.tone||"on";return j`<div class="family-tile-wrap">
    ${pt(dt(ct[i],"static",t))}${kt({...e,on:t,tone:i,state:e.pending?e.pendingLabel??e.state:e.state,action:e.id})}
  </div>`}({id:"boost",label:"Boost",icon:"mdi:fan-plus",tone:"active",on:e,state:s||n,pending:t,pendingLabel:a?"Ending…":"Starting…",disabled:this.busy||!this.entity(i,"button"),ariaLabel:r,title:r,onClick:()=>this.act(i,"button","press")})}details(e,t){const i=this.attrs,a=e=>"string"==typeof e?St(e):e;return j`<section class="family-surface family-group">
        <div class="family-facts">
          ${this.fact("Native profile",a(i.profile))}
          ${this.fact("Heat recovery",a(i.cell_state))}
          ${this.fact("Sauna",!0===i.sauna_active?"Active":!1===i.sauna_active?"Inactive":ut,"",i.entities?.sauna_active)}
          ${this.fact("Fan speed setting",e,"%",i.bindings?.fan_entity)}
          ${this.fact("Unit-reported speed",t,"%",i.bindings?.actual_speed_entity)}
          ${i.boost_until?this.fact("Boost ends",Ot(this.hass,i.boost_until)):V}
          ${this.fact("Filter service",this.filterService(),"",i.bindings?.filter_entity)}
        </div>
      </section>
      <p class="family-hint">
        Vallox may increase actual speed using its own sensors. Defrost, fan
        balance and heater protections remain under native control.
      </p>
      ${n={label:"Recent decisions",icon:we.history,expanded:this.decisionsOpen,onToggle:()=>this.decisionsOpen=!this.decisionsOpen,content:i.events?.length?[...i.events].reverse().map(e=>j`<div class="event">
                    <time>${Ot(this.hass,e.time)}</time
                    ><span>${e.message}</span>
                  </div>`):Qe({state:"empty",message:"No decisions yet"})},j`<section
    class=${`family-disclosure ${!1===n.surface?"":"family-surface"} ${n.className||""}`.replace(/\s+/g," ").trim()}
  >
    <button
      class="family-row family-disclosure-toggle"
      type="button"
      aria-expanded=${String(n.expanded)}
      @click=${n.onToggle}
    >
      ${Xe(n)}${Ye(n.label,n.secondary)}${n.summary?j`<span class="family-row-trailing">${n.summary}</span>`:V}<ha-icon
        class="family-row-next"
        .icon=${n.expanded?"mdi:chevron-up":"mdi:chevron-down"}
        aria-hidden="true"
      ></ha-icon></button
    >${n.expanded?j`<div class="family-disclosure-content">${n.content}</div>`:V}
  </section>`}`;var n}render(){const e=this.state,t=this.attrs;if(!e||"vallox_autopilot"!==t.controller)return j`<ha-card
        >${Ze({message:"Select an available Vallox Autopilot status sensor.",tone:"warning"})}</ha-card
      >`;const i=this.entity("automation","switch"),a=i&&"on"===this.hass?.states[i]?.state,n=this.hass?.states[t.bindings?.fan_entity],s=n?.attributes.percentage,r="off"===n?.state?0:"on"===n?.state?Dt(s,0,100):null,o=this.hass?.states[t.bindings?.actual_speed_entity],l=o?""===o.state.trim()||["unknown","unavailable"].includes(o.state)?null:Number(o.state):t.actual_speed,c=!t.actual_speed_stale&&!["unknown","unavailable"].includes(e.state)&&"number"==typeof l&&Number.isFinite(l)&&l>=0&&l<=100?l:null,d=!["unknown","unavailable"].includes(e.state),h=d?Dt(t.supply_fan_rpm):null,p=d?Dt(t.extract_fan_rpm):null,u=d&&"boolean"==typeof t.post_heater_active?t.post_heater_active:null,m=!(!t.bindings?.supply_fan_speed_entity&&!t.bindings?.extract_fan_speed_entity),f=t.bindings?.supply_fan_speed_entity&&null!==h&&h>0||t.bindings?.extract_fan_speed_entity&&null!==p&&p>0,g=d&&null!==c&&c>0&&(m?!!f:"on"===n?.state),y=g?120/Math.max(1,Math.min(100,c)):12,v=!!t.boost_until,b=d&&null!==r&&(!!a||v);return j`<ha-card
        ><div class="root">
          <header class="family-header">
            <span class=${"family-brand "+(g?"on":"")}
              >${Pt("mdi:air-filter")}</span
            >
            <div class="identity family-identity">
              <h1 class="family-title">
                ${this.config?.name??"Ventilation"}
              </h1>
              <div class="subtitle family-subtitle" id="home-mode">
                ${!0===t.home?"At home":!1===t.home?"Away":"Occupancy unknown"}${t.winter?" · Winter":""}
              </div>
              <button
                class="mode"
                aria-label="Home/Away mode"
                aria-describedby="home-mode"
                title="Home/Away mode"
                @click=${()=>this.more(t.bindings?.home_entity||t.entities?.home_mode)}
              ></button>
            </div>
            <button
              class="icon-button family-icon-button"
              aria-label="Settings"
              title="Settings"
              aria-haspopup="dialog"
              @click=${e=>this.show("settings",e.currentTarget)}
            >
              ${Pt(we.settings)}
            </button>
          </header>
          <div class="family-tile-wrap">
            ${pt(dt(ct.active,"static",b))}
            <section class=${"family-surface hero "+(b?"on":"")}>
              <div class="hero-reading">
                <span
                  class=${"airflow family-device-disc large "+(null===r?"unavailable":g?"on flowing":"")}
                  data-device-tone="active"
                  style=${`--airflow-duration:${y.toFixed(1)}s`}
                  aria-hidden="true"
                  >${Pt(null===r?"mdi:alert-circle-outline":"mdi:fan")}</span
                >
                ${x={label:"Fan setting",value:null===r?void 0:Ut(this.hass,r),unit:"%"},j`<span class=${`family-main-reading ${x.className||""}`.trim()}
    >${x.label?j`<span class="family-main-label">${x.label}</span>`:V}${void 0===x.value?j`<strong class="family-main-value family-unavailable">${x.missing||ut}</strong>`:j`<strong class="family-main-value"
          >${x.value}${x.unit?j`<small>${x.unit}</small>`:V}</strong
        >`}</span
  >`}
              </div>
              ${Be({value:r,label:"Fan setting",className:"speed-meter"})}
              ${this.fanTelemetry(h,p,u)}
              ${t.hold_until?j`<div class="hero-actions">
                    ${Ke({label:"Resume auto",icon:"mdi:play",disabled:this.busy,pending:"resume"===this.pendingAction,pendingLabel:"Resuming…",onClick:()=>this.act("resume","button","press")})}
                  </div>`:V}
            </section>
          </div>
          ${t.sauna_inhibited?!0===t.sauna_active?Ze({message:"Controller humidity boost paused for sauna."+(t.sauna_limit_lifted?" Speed limit lifted while CO₂ is high.":null!==Dt(t.sauna_speed_limit)?` Automatic speed limited to ${Ut(this.hass,t.sauna_speed_limit,"%")}.`:""),tone:"accent",icon:"mdi:heat-wave"}):Ze({message:"Sauna status unavailable; controller humidity boost paused.",tone:"warning",icon:"mdi:heat-wave"}):V}
          ${t.degraded?this.fallback():V}
          ${t.notice?Ze({message:t.notice,icon:"mdi:information-outline"}):V}
          ${this.error||t.error?Ze({message:this.error||t.error,tone:"error"}):V}
          ${this.overview()}
          <div
            class="family-tile-grid"
            role="group"
            aria-label="Boost, history and details"
          >
            ${this.boostTile(v)}${[["history",we.history,"History"],["details",we.details,"Details"]].map(([e,t,i])=>{return a={id:e,icon:t,label:i,onClick:t=>this.show(e,t.currentTarget)},kt({...a,state:a.secondary,hasPopup:!1===a.hasPopup?void 0:"dialog",nav:a.id});var a})}
          </div>
        </div></ha-card
      >${this.dialog(r,c)}`;var x}}It.properties={hass:{attribute:!1},config:{state:!0},error:{state:!0},busy:{state:!0},pendingAction:{state:!0},decisionsOpen:{state:!0},settingError:{state:!0}},It.styles=[xe,Et],customElements.define("vallox-autopilot-card",It);class Ft extends ce{constructor(){super(...arguments),this.config={}}setConfig(e){this.config=e}render(){return j`<label
      >Status sensor
      <select
        @change=${e=>{this.config={...this.config,entity:e.target.value},this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:!0,composed:!0}))}}
      >
        ${Object.keys(this.hass?.states??{}).filter(e=>"vallox_autopilot"===this.hass.states[e].attributes.controller).map(e=>j`<option value=${e} ?selected=${e===this.config.entity}>
                ${e}
              </option>`)}
      </select></label
    >`}}Ft.styles=[ke,r`
      :host {
        display: block;
        color: var(--primary-text-color);
      }
      label {
        display: grid;
        gap: 6px;
        font-size: 13px;
      }
      select {
        font: inherit;
        font-size: 16px;
        color: inherit;
        width: 100%;
        min-height: 44px;
        padding: 8px;
        border: 1px solid var(--divider-color);
        border-radius: 12px;
        background: var(--family-surface);
      }
      select:focus-visible {
        outline: 3px solid var(--primary-color);
        outline-offset: 3px;
      }
    `],Ft.properties={hass:{attribute:!1},config:{state:!0}},customElements.define("vallox-autopilot-card-editor",Ft),window.customCards=window.customCards??[],window.customCards.push({type:"vallox-autopilot-card",name:"Vallox Autopilot",description:"Humidity, CO₂ and balanced ventilation control",preview:!0});export{It as ValloxAutopilotCard};
