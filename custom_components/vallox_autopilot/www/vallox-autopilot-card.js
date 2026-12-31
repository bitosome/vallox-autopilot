/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),a=new WeakMap;let s=class{constructor(t,e,a){if(this._$cssResult$=!0,a!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=a.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&a.set(i,t))}return t}toString(){return this.cssText}};const n=t=>new s("string"==typeof t?t:t+"",void 0,i),r=(t,...e)=>{const a=1===t.length?t[0]:e.reduce((e,i,a)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[a+1],t[0]);return new s(a,t,i)},o=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return n(e)})(t):t,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,m=globalThis,f=m.trustedTypes,g=f?f.emptyScript:"",y=m.reactiveElementPolyfillSupport,v=(t,e)=>t,b={toAttribute(t,e){switch(e){case Boolean:t=t?g:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},x=(t,e)=>!l(t,e),w={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:x};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=w){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),a=this.getPropertyDescriptor(t,i,e);void 0!==a&&c(this.prototype,t,a)}}static getPropertyDescriptor(t,e,i){const{get:a,set:s}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:a,set(e){const n=a?.call(this);s?.call(this,e),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??w}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const t=this.properties,e=[...h(t),...p(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(o(t))}else void 0!==t&&e.push(o(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,a)=>{if(e)i.adoptedStyleSheets=a.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of a){const a=document.createElement("style"),s=t.litNonce;void 0!==s&&a.setAttribute("nonce",s),a.textContent=e.cssText,i.appendChild(a)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),a=this.constructor._$Eu(t,i);if(void 0!==a&&!0===i.reflect){const s=(void 0!==i.converter?.toAttribute?i.converter:b).toAttribute(e,i.type);this._$Em=t,null==s?this.removeAttribute(a):this.setAttribute(a,s),this._$Em=null}}_$AK(t,e){const i=this.constructor,a=i._$Eh.get(t);if(void 0!==a&&this._$Em!==a){const t=i.getPropertyOptions(a),s="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:b;this._$Em=a;const n=s.fromAttribute(e,t.type);this[a]=n??this._$Ej?.get(a)??n,this._$Em=null}}requestUpdate(t,e,i,a=!1,s){if(void 0!==t){const n=this.constructor;if(!1===a&&(s=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??x)(s,e)||i.useDefault&&i.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:a,wrapped:s},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==s||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===a&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,a=this[e];!0!==t||this._$AL.has(e)||void 0===a||this.C(e,void 0,i,a)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[v("elementProperties")]=new Map,$[v("finalized")]=new Map,y?.({ReactiveElement:$}),(m.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const _=globalThis,k=t=>t,A=_.trustedTypes,S=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,C="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,z="?"+E,T=`<${z}>`,M=document,R=()=>M.createComment(""),N=t=>null===t||"object"!=typeof t&&"function"!=typeof t,P=Array.isArray,U="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,D=/-->/g,H=/>/g,q=RegExp(`>|${U}(?:([^\\s"'>=/]+)(${U}*=${U}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),I=/'/g,L=/"/g,F=/^(?:script|style|textarea|title)$/i,j=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),B=j(1),G=j(2),W=Symbol.for("lit-noChange"),V=Symbol.for("lit-nothing"),X=new WeakMap,Y=M.createTreeWalker(M,129);function J(t,e){if(!P(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const Z=(t,e)=>{const i=t.length-1,a=[];let s,n=2===e?"<svg>":3===e?"<math>":"",r=O;for(let e=0;e<i;e++){const i=t[e];let o,l,c=-1,d=0;for(;d<i.length&&(r.lastIndex=d,l=r.exec(i),null!==l);)d=r.lastIndex,r===O?"!--"===l[1]?r=D:void 0!==l[1]?r=H:void 0!==l[2]?(F.test(l[2])&&(s=RegExp("</"+l[2],"g")),r=q):void 0!==l[3]&&(r=q):r===q?">"===l[0]?(r=s??O,c=-1):void 0===l[1]?c=-2:(c=r.lastIndex-l[2].length,o=l[1],r=void 0===l[3]?q:'"'===l[3]?L:I):r===L||r===I?r=q:r===D||r===H?r=O:(r=q,s=void 0);const h=r===q&&t[e+1].startsWith("/>")?" ":"";n+=r===O?i+T:c>=0?(a.push(o),i.slice(0,c)+C+i.slice(c)+E+h):i+E+(-2===c?e:h)}return[J(t,n+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),a]};class K{constructor({strings:t,_$litType$:e},i){let a;this.parts=[];let s=0,n=0;const r=t.length-1,o=this.parts,[l,c]=Z(t,e);if(this.el=K.createElement(l,i),Y.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(a=Y.nextNode())&&o.length<r;){if(1===a.nodeType){if(a.hasAttributes())for(const t of a.getAttributeNames())if(t.endsWith(C)){const e=c[n++],i=a.getAttribute(t).split(E),r=/([.?@])?(.*)/.exec(e);o.push({type:1,index:s,name:r[2],strings:i,ctor:"."===r[1]?at:"?"===r[1]?st:"@"===r[1]?nt:it}),a.removeAttribute(t)}else t.startsWith(E)&&(o.push({type:6,index:s}),a.removeAttribute(t));if(F.test(a.tagName)){const t=a.textContent.split(E),e=t.length-1;if(e>0){a.textContent=A?A.emptyScript:"";for(let i=0;i<e;i++)a.append(t[i],R()),Y.nextNode(),o.push({type:2,index:++s});a.append(t[e],R())}}}else if(8===a.nodeType)if(a.data===z)o.push({type:2,index:s});else{let t=-1;for(;-1!==(t=a.data.indexOf(E,t+1));)o.push({type:7,index:s}),t+=E.length-1}s++}}static createElement(t,e){const i=M.createElement("template");return i.innerHTML=t,i}}function Q(t,e,i=t,a){if(e===W)return e;let s=void 0!==a?i._$Co?.[a]:i._$Cl;const n=N(e)?void 0:e._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),void 0===n?s=void 0:(s=new n(t),s._$AT(t,i,a)),void 0!==a?(i._$Co??=[])[a]=s:i._$Cl=s),void 0!==s&&(e=Q(t,s._$AS(t,e.values),s,a)),e}class tt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,a=(t?.creationScope??M).importNode(e,!0);Y.currentNode=a;let s=Y.nextNode(),n=0,r=0,o=i[0];for(;void 0!==o;){if(n===o.index){let e;2===o.type?e=new et(s,s.nextSibling,this,t):1===o.type?e=new o.ctor(s,o.name,o.strings,this,t):6===o.type&&(e=new rt(s,this,t)),this._$AV.push(e),o=i[++r]}n!==o?.index&&(s=Y.nextNode(),n++)}return Y.currentNode=M,a}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class et{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,a){this.type=2,this._$AH=V,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Q(this,t,e),N(t)?t===V||null==t||""===t?(this._$AH!==V&&this._$AR(),this._$AH=V):t!==this._$AH&&t!==W&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>P(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==V&&N(this._$AH)?this._$AA.nextSibling.data=t:this.T(M.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,a="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=K.createElement(J(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===a)this._$AH.p(e);else{const t=new tt(a,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=X.get(t.strings);return void 0===e&&X.set(t.strings,e=new K(t)),e}k(t){P(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,a=0;for(const s of t)a===e.length?e.push(i=new et(this.O(R()),this.O(R()),this,this.options)):i=e[a],i._$AI(s),a++;a<e.length&&(this._$AR(i&&i._$AB.nextSibling,a),e.length=a)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=k(t).nextSibling;k(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class it{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,a,s){this.type=1,this._$AH=V,this._$AN=void 0,this.element=t,this.name=e,this._$AM=a,this.options=s,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=V}_$AI(t,e=this,i,a){const s=this.strings;let n=!1;if(void 0===s)t=Q(this,t,e,0),n=!N(t)||t!==this._$AH&&t!==W,n&&(this._$AH=t);else{const a=t;let r,o;for(t=s[0],r=0;r<s.length-1;r++)o=Q(this,a[i+r],e,r),o===W&&(o=this._$AH[r]),n||=!N(o)||o!==this._$AH[r],o===V?t=V:t!==V&&(t+=(o??"")+s[r+1]),this._$AH[r]=o}n&&!a&&this.j(t)}j(t){t===V?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class at extends it{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===V?void 0:t}}class st extends it{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==V)}}class nt extends it{constructor(t,e,i,a,s){super(t,e,i,a,s),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??V)===W)return;const i=this._$AH,a=t===V&&i!==V||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,s=t!==V&&(i===V||a);a&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class rt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}}const ot=_.litHtmlPolyfillSupport;ot?.(K,et),(_.litHtmlVersions??=[]).push("3.3.3");const lt=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let ct=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const a=i?.renderBefore??e;let s=a._$litPart$;if(void 0===s){const t=i?.renderBefore??null;a._$litPart$=s=new et(e.insertBefore(R(),t),t,void 0,i??{})}return s._$AI(t),s})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}};ct._$litElement$=!0,ct.finalized=!0,lt.litElementHydrateSupport?.({LitElement:ct});const dt=lt.litElementPolyfillSupport;dt?.({LitElement:ct}),(lt.litElementVersions??=[]).push("4.2.2");const ht=r`
  ${n("\n  :host {\n    display: block;\n    /* Chip styling variables */\n    --chip-padding: 2px 2px;\n    --chip-text-font-weight: 700;\n    --chip-text-font-size: var(--chip-font-size, 12px);\n    --chip-background-color: color-mix(in srgb, var(--primary-text-color) 9%, transparent);\n    --chip-border-radius: var(--ha-badge-border-radius, 999px);\n    --chip-gap: 6px;\n    --main-light-on-bg: linear-gradient(135deg,#ffcf57,#ffb200);\n    --main-light-off-bg: rgba(0,0,0,0.06);\n    --main-light-icon-on-color: #ffffff;\n    --main-light-icon-off-color: var(--secondary-text-color);\n    --switch-on-color: var(--switch-on-yellow, #ffc107);\n    --switch-smart-on-color: var(--switch-on-green, #00c853);\n    --switch-lock-unlocked-color: var(--switch-unlocked-red, #e53935);\n    --lock-spinner-color: var(--primary-text-color, #ffffff);\n    --switch-chip-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --switch-icon-size: 28px;\n    --ac-chip-bg-off: rgba(158,158,158,0.95);\n    --ac-chip-bg-cool: #00aaff;\n    --ac-chip-bg-heat: #ff7043;\n    --ac-chip-bg-dry: #ffca28;\n    --ac-chip-bg-fan: #66bb6a;\n    --ac-chip-bg-auto: #26c6da;\n    --ac-chip-bg-default: rgba(0,0,0,0.06);\n    --ac-chip-icon-color: #ffffff;\n    --ac-chip-icon-off-color: #ffffff;\n    --ac-fan-color-off: gray;\n    --ac-fan-color-cool: #00aaff;\n    --ac-fan-color-heat: #ff7043;\n    --ac-fan-color-dry: #ffca28;\n    --ac-fan-color-fan: #66bb6a;\n    --ac-fan-color-auto: #26c6da;\n    --ac-fan-color-default: var(--paper-item-icon-color);\n    --thermostat-heating-color: #ff7043;\n    --thermostat-idle-color: #66bb6a;\n    --thermostat-off-color: gray;\n    --thermostat-pill-heating-bg: var(--state-climate-heat-color, #ff7043);\n    --thermostat-pill-heating-fg: var(--primary-background-color, #fff);\n    --thermostat-pill-idle-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --thermostat-pill-idle-fg: var(--secondary-text-color);\n\n    /* Shared semantic status palette (single source of truth across cards) */\n    --status-on-color: #ffc107;\n    --status-active-color: #42a5f5;\n    --status-success-color: #66bb6a;\n    --status-alert-color: #e53935;\n    --status-warn-color: #ff9800;\n    --status-caution-color: #ffca28;\n    --status-cool-color: #00aaff;\n    --status-heat-color: #ff7043;\n    --status-dry-color: #ffca28;\n    --status-fan-color: #66bb6a;\n    --status-auto-color: #26c6da;\n    --status-smartplug-on-color: #ff9800;\n    --status-presence-color: #42a5f5;\n    --status-icon-on-color: #ffffff;\n\n    /* Positioning variables */\n    --tile-padding: 8px;\n    --tile-padding-large: 12px;\n    --chip-z-index: 3;\n    --tile-z-index: 2;\n    --glow-z-index: 1;\n\n    /* Tile shape control */\n    /* Rounder than a chip and tighter than the card around the tiles. */\n    --tile-border-radius: min(16px, var(--ha-card-border-radius, 16px));\n\n    /* Common gaps and spacing */\n    --small-gap: 2px;\n    --medium-gap: 6px;\n    --large-gap: 12px;\n    /* Between tiles, and between a tile and the row under it. */\n    --tile-gap: 8px;\n\n    /* Shadow variables */\n    /* Tiles are flat: the face separates them, and only a glow surrounds one. */\n    --tile-shadow-default: none;\n    --tile-shadow-hover: none;\n    --tile-shadow-active: 0 18px 40px var(--pulse-strong, rgba(0,0,0,0.18)), 0 6px 18px var(--pulse-weak, rgba(0,0,0,0.10));\n  }\n")}
`,pt={close:"mdi:close",settings:"mdi:cog-outline",details:"mdi:information-outline",history:"mdi:history",back:"mdi:arrow-left",next:"mdi:chevron-right",expand:"mdi:chevron-down",drag:"mdi:drag",add:"mdi:plus",remove:"mdi:minus",check:"mdi:check",edit:"mdi:pencil-outline",undo:"mdi:undo",search:"mdi:magnify"};function ut(t){return B`<ha-icon .icon=${pt[t]} aria-hidden="true"></ha-icon>`}const mt=r`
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
    --family-caution-text: color-mix(in srgb, var(--family-caution) 45%, var(--primary-text-color));
    --family-warning-text: color-mix(in srgb, var(--family-warning) 50%, var(--primary-text-color));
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
`,ft=r`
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
`,gt=r`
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
    color: var(--family-telemetry-on, var(--family-active-text));
  }
  .family-telemetry.icons .family-telemetry-label {
    font-size: 11px;
    line-height: 1.3;
  }
  .family-telemetry.icons .family-telemetry-value {
    line-height: 1.3;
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
  }
`,yt=r`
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
`,vt=new WeakMap;function bt(t,e={}){if(t.open)return;vt.get(t)?.cleanup();const i=e.opener||function(t){let e=t.activeElement;for(;e&&e.shadowRoot&&e.shadowRoot.activeElement;)e=e.shadowRoot.activeElement;return e instanceof HTMLElement?e:void 0}(t.ownerDocument);let a=!1;const s=e=>{const i=t.getBoundingClientRect();return e.target===t&&(e.clientX<i.left||e.clientX>i.right||e.clientY<i.top||e.clientY>i.bottom)},n=t=>{a=s(t)},r=t=>{const i=a&&s(t);a=!1,i&&e.onBackdrop?.()},o=()=>{a=!1},l=()=>{t.removeEventListener("close",c),t.removeEventListener("pointerdown",n),t.removeEventListener("pointerup",r),t.removeEventListener("pointercancel",o),vt.delete(t)},c=()=>{l(),i?.isConnected&&!i.closest("[inert]")&&i.focus({preventScroll:!0})};t.addEventListener("close",c),t.addEventListener("pointerdown",n),t.addEventListener("pointerup",r),t.addEventListener("pointercancel",o),vt.set(t,{opener:i,cleanup:l});try{t.showModal()}catch(t){throw l(),t}e.initialFocus?.focus({preventScroll:!0})}function xt(t){t&&(vt.get(t)?.cleanup(),t.open&&t.close())}
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const wt=2;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class $t{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const _t=(t,e)=>{const i=t._$AN;if(void 0===i)return!1;for(const t of i)t._$AO?.(e,!1),_t(t,e);return!0},kt=t=>{let e,i;do{if(void 0===(e=t._$AM))break;i=e._$AN,i.delete(t),t=e}while(0===i?.size)},At=t=>{for(let e;e=t._$AM;t=e){let i=e._$AN;if(void 0===i)e._$AN=i=new Set;else if(i.has(t))break;i.add(t),Et(e)}};function St(t){void 0!==this._$AN?(kt(this),this._$AM=t,At(this)):this._$AM=t}function Ct(t,e=!1,i=0){const a=this._$AH,s=this._$AN;if(void 0!==s&&0!==s.size)if(e)if(Array.isArray(a))for(let t=i;t<a.length;t++)_t(a[t],!1),kt(a[t]);else null!=a&&(_t(a,!1),kt(a));else _t(this,t)}const Et=t=>{t.type==wt&&(t._$AP??=Ct,t._$AQ??=St)};class zt extends $t{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,i){super._$AT(t,e,i),At(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(_t(this,t),kt(this))}setValue(t){if((t=>void 0===t.strings)(this._$Ct))this._$Ct._$AI(t,this);else{const e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}}const Tt=new WeakMap,Mt=(t=>(...e)=>({_$litDirective$:t,values:e}))(class extends zt{render(t){return V}update(t,[e]){const i=e!==this.G;return i&&this.rt(void 0),(i||this.lt!==this.ct)&&(this.G=e,this.ht=t.options?.host,this.rt(this.ct=t.element)),V}rt(t){if(void 0!==this.G)if(this.isConnected||(t=void 0),"function"==typeof this.G){const e=this.ht??globalThis;let i=Tt.get(e);void 0===i&&(i=new WeakMap,Tt.set(e,i)),void 0!==i.get(this.G)&&this.G.call(this.ht,void 0),i.set(this.G,t),void 0!==t&&this.G.call(this.ht,t)}else this.G.value=t}get lt(){return"function"==typeof this.G?Tt.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});class Rt{constructor(t,e={}){this.host=t,this.options=e,this.routes=[],this.focusAfterUpdate=!1,this.revision=0,this.scrollPositions=new Map,this.confirmationScroll=0,this.returnToDraft=!1,this.confirmation="",this.notice="",this.back=()=>this.canBack?this.attempt("back",()=>{const t=this.current;this.routes.pop(),this.update(t)}):this.close(),this.close=()=>this.attempt("close",()=>this.forceClose()),this.requestBack=()=>this.back(),this.requestClose=()=>this.close(),this.keepEditing=()=>{this.confirmation="",this.deferred=void 0,this.notice="",this.returnToDraft=!0,this.focusAfterUpdate=!0,this.host.requestUpdate()},this.discardAndContinue=()=>{this.deferred?.()},this.onCancel=t=>{t.preventDefault(),this.confirmation?this.keepEditing():this.close()},this.dialogRef=t=>{const e=t;this.dialog&&e!==this.dialog&&xt(this.dialog),this.dialog=e},t.addController?.(this)}get current(){return this.routes[this.routes.length-1]}get stack(){return[...this.routes]}get active(){return this.routes.length>0}get canBack(){return this.routes.length>1}get generation(){return this.revision}isCurrent(t){return this.active&&t===this.revision}configure(t){this.options=t}update(t){t&&this.dialog&&this.scrollPositions.set(t,this.dialog.querySelector(".family-dialog-body")?.scrollTop||0),this.confirmation="",this.notice="",this.deferred=void 0,this.revision++,this.focusAfterUpdate=!0,this.options.onChange?.(this.current,t),this.host.requestUpdate()}open(t,e){return this.attempt("navigate",()=>{const i=this.current;this.active||(this.opener=e),this.scrollPositions.clear(),this.routes=[t],this.update(i)})}push(t){return this.attempt("navigate",()=>{const e=this.current;this.routes.push(t),this.update(e)})}replace(t){return this.attempt("navigate",()=>{const e=this.current;this.routes.splice(Math.max(0,this.routes.length-1),1,t),this.update(e)})}forceClose(t=!0){if(!this.active)return;const e=this.current;var i;t?(i=this.dialog,i?.open&&i.close()):xt(this.dialog),this.routes=[],this.update(e),this.options.onClose?.()}handoff(t){return this.attempt("close",()=>{this.forceClose(!1),t()})}attempt(t,e){const i=this.active?this.options.guard?.(t,this.current):void 0;if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",this.host.requestUpdate(),!1;if(i?.dirty){if(!this.confirmation){const t=this.dialog?.getRootNode();this.confirmationFocus=t?.activeElement instanceof HTMLElement?t.activeElement:void 0,this.confirmationScroll=this.dialog?.querySelector(".family-dialog-body")?.scrollTop||0}return this.confirmation=i.message||"Discard unsaved changes?",this.deferred=()=>{const i=this.options.guard?.(t,this.current);if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",void this.host.requestUpdate();i?.discard?.(),e()},this.focusAfterUpdate=!0,this.host.requestUpdate(),!1}return e(),!0}hostUpdated(){if(this.dialog&&this.active&&(bt(this.dialog,{opener:this.opener,onBackdrop:this.close}),this.focusAfterUpdate)){this.focusAfterUpdate=!1;const t=this.dialog.querySelector(".family-dialog-body");if(this.returnToDraft&&(this.returnToDraft=!1,t&&(t.scrollTop=this.confirmationScroll),this.confirmationFocus?.isConnected&&this.dialog.contains(this.confirmationFocus)))return void this.confirmationFocus.focus({preventScroll:!0});t&&!this.confirmation&&this.current&&(t.scrollTop=this.scrollPositions.get(this.current)||0);const e=this.dialog.querySelector("[data-family-initial-focus]");(this.confirmation?this.dialog.querySelector("[data-family-keep]"):e||this.dialog.querySelector("[data-family-heading]"))?.focus({preventScroll:!0})}}hostDisconnected(){xt(this.dialog),this.dialog=void 0,this.routes=[],this.scrollPositions.clear(),this.confirmationFocus=void 0,this.returnToDraft=!1,this.deferred=void 0,this.confirmation="",this.notice="",this.revision++}}function Nt(t,e){return t.active?B`<dialog
    class="family-dialog ${e.long?"long":""} ${e.className||""}"
    id=${e.id||V}
    style=${e.wide?"--family-dialog-width:720px":""}
    aria-label=${e.title}
    aria-describedby=${e.ariaDescribedBy||V}
    @cancel=${t.onCancel}
    ${Mt(t.dialogRef)}
  >
    <header class="family-dialog-header">
      ${t.canBack&&!t.confirmation?B`<button
            type="button"
            class="family-icon-button"
            title="Back"
            aria-label="Back"
            @click=${t.back}
          >
            ${ut("back")}
          </button>`:V}
      <h2 tabindex="-1" data-family-heading>${e.title}</h2>
      ${i=`Close ${e.title}`,a=t.close,B`<button
    type="button"
    class="family-icon-button"
    title="Close"
    aria-label=${i}
    @click=${a}
  >
    ${ut("close")}
  </button>`}
    </header>
    <div class="family-dialog-body ${e.bodyClass||""}">
      ${t.notice?B`<p class="family-notice" role="status">${t.notice}</p>`:V}
      ${t.confirmation?B`<section aria-label="Unsaved changes">
            <p>${t.confirmation}</p>
            <div class="family-actions">
              <button
                class="family-action"
                type="button"
                data-family-keep
                @click=${t.keepEditing}
              >
                Keep editing
              </button>
              <button
                class="family-action destructive"
                type="button"
                @click=${t.discardAndContinue}
              >
                Discard changes
              </button>
            </div>
          </section>`:V}
      <div ?hidden=${!!t.confirmation}>${e.content}</div>
    </div>
    ${null==e.footer||e.footer===V||!1===e.footer||t.confirmation?V:B`<footer class="family-dialog-footer ${"equal"===e.footerLayout?"equal":""}">${e.footer}</footer>`}
  </dialog>`:V;var i,a}
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Pt=t=>t??V,Ut=t=>null!=t&&Number.isFinite(t)?Math.min(100,Math.max(0,t)):void 0;function Ot(t){const{value:e,target:i,tone:a,valueText:s,range:n}=function(t){const e=Ut(t.value),i=Ut(t.target),a=Ut(t.range?.from),s=Ut(t.range?.to);return{value:e,target:i,range:void 0!==a&&void 0!==s&&s>a?{from:a,width:s-a}:void 0,tone:t.tone||"accent",valueText:t.valueText??(void 0===e?"Unavailable":`${Math.round(e)}%`)}}(t);return B`<div
    class="family-level-meter ${t.className||""}"
    role=${t.role||"meter"}
    aria-label=${t.label}
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow=${Pt(e)}
    aria-valuetext=${s}
  >${void 0===n?V:B`<span class="family-level-range" style=${`left:${n.from}%;width:${n.width}%`}></span>`}<span class="family-level-fill" data-tone=${a} style=${`width:${e??0}%`}></span>${void 0===i?V:B`<span class="family-level-target" style=${`left:clamp(1px, ${i}%, calc(100% - 1px))`}></span>`}</div>`}const Dt=r`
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
`,Ht={accent:"mdi:information-outline",success:"mdi:check-circle-outline",caution:"mdi:alert-outline",warning:"mdi:alert-outline",error:"mdi:alert-circle-outline",unavailable:"mdi:help-circle-outline"},qt=t=>t?B`<ha-icon .icon=${t} aria-hidden="true"></ha-icon>`:V;function It(){return B`<span class="family-pending-indicator" aria-hidden="true"></span>`}function Lt(t){return B`<button
    type="button"
    class="family-action ${function(t){return t.emphasis&&"secondary"!==t.emphasis?t.emphasis:[t.primary?"primary":"",t.destructive?"destructive":""].filter(Boolean).join(" ")}(t)} ${t.className||""}"
    title=${t.title||t.label}
    aria-label=${Pt(t.ariaLabel)}
    aria-haspopup=${Pt(t.hasPopup)}
    ?data-family-initial-focus=${!!t.initialFocus}
    ?disabled=${!!t.disabled&&!t.pending}
    aria-disabled=${t.disabled||t.pending?"true":"false"}
    aria-busy=${t.pending?"true":"false"}
    @click=${t.pending?V:t.onClick}
  >
    ${t.pending?It():qt(t.icon)}${t.pending?t.pendingLabel||"Saving…":t.label}
  </button>`}function Ft(t){const e=t.pending?It():qt(t.icon);return B`<button
    type="button"
    class="family-action family-toggle ${t.className||""}"
    aria-pressed=${t.pressed?"true":"false"}
    title=${t.title||t.label}
    aria-label=${Pt(t.ariaLabel)}
    ?disabled=${!!t.disabled&&!t.pending}
    aria-disabled=${t.disabled||t.pending?"true":"false"}
    aria-busy=${t.pending?"true":"false"}
    @click=${t.pending?V:t.onClick}
  >
    ${e}<span>${t.label}</span><ha-icon
      class="family-toggle-check"
      .icon=${pt.check}
      aria-hidden="true"
    ></ha-icon>
  </button>`}function jt(t){const e=t.tone||"neutral",i=!1===t.icon?void 0:t.icon||Ht[e],a=[...t.action?[t.action]:[],...t.actions||[]];return B`<div
    class="family-notice ${t.className||""}"
    data-tone=${e}
    role=${t.role||("error"===e?"alert":"status")}
  >
    ${i?B`<ha-icon class="family-notice-icon" .icon=${i} aria-hidden="true"></ha-icon>`:V}<div class="family-notice-content">
      ${t.title?B`<strong class="family-notice-title">${t.title}</strong>`:V}<span class="family-notice-message">${t.message}</span>${t.body?B`<div class="family-notice-body">${t.body}</div>`:V}
    </div>${a.length?B`<div class="family-notice-actions">${a.map(t=>Lt(t))}</div>`:V}
  </div>`}function Bt(t){return"loading"===t.state?B`<div class="family-async-state" role="status">
      ${It()}<span>${t.message||"Loading…"}</span>
    </div>`:"empty"===t.state?B`<div class="family-async-state" role="status">
      <span>${t.message||"Nothing to show yet"}</span>
    </div>`:jt({tone:"error",message:t.message||"Could not load data",action:t.onRetry?{label:t.retryLabel||"Try again",icon:"mdi:refresh",onClick:t.onRetry,pending:t.retrying,pendingLabel:"Retrying…"}:void 0})}function Gt(t){return B`<div
    class="family-telemetry icons"
    role="group"
    aria-label=${t.label}
    style=${`--family-telemetry-columns:${t.columns??Math.min(3,t.items.length)}`}
  >
    ${t.items.map(t=>{const e=B`${qt(t.icon)}<span class="family-telemetry-label">${t.label}</span
        ><span class=${("family-telemetry-value "+(t.missing?"family-unavailable":"")).trim()}>${t.value}</span>`,i=("family-telemetry-cell "+(t.on?"on":"")).trim();return t.onClick?B`<button type="button" class=${i} aria-label=${Pt(t.ariaLabel)} @click=${t.onClick}>${e}</button>`:B`<div class=${i}>${e}</div>`})}
  </div>`}const Wt=r`
  ${Dt}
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
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-color) 40%, transparent);
  }
  .family-toggle[aria-pressed="true"] ha-icon {
    color: var(--primary-color);
  }
  /*
   * Unpressed, the check keeps its slot (so selecting never changes the pill's width,
   * whatever padding a card sets) and the label is shifted by half that slot
   * (22px icon + 8px gap) so it reads centred. translate does not affect layout.
   * Low specificity: a left-aligned option list can reset it with "translate: none".
   */
  .family-toggle[aria-pressed="false"] .family-toggle-check {
    visibility: hidden;
  }
  .family-toggle:where([aria-pressed="false"]:has(> .family-toggle-check)) > :where(:not(.family-toggle-check)) {
    translate: 15px 0;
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
  .family-disclosure-toggle {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    width: 100%;
    border: 0;
    background: transparent;
    color: inherit;
    text-align: start;
    font: inherit;
    cursor: pointer;
  }
  .family-disclosure-label {
    flex: 1;
    font-size: 14px;
    font-weight: 600;
  }
  .family-disclosure-toggle > ha-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
  }
  .family-dialog-header h2 {
    flex: 1;
  }
  .family-dialog [hidden] {
    display: none !important;
  }
`;function Vt(t){return B`<button
    type="button"
    class="family-row family-navigation-row ${!1===t.surface?"":"family-surface"} ${t.className||""}"
    aria-label=${Pt(t.ariaLabel)}
    aria-haspopup=${Pt(!1===t.hasPopup?void 0:"dialog")}
    ?disabled=${!!t.disabled}
    @click=${t.onClick}
  >
    ${((t,e="neutral")=>t?B`<span class="family-row-disc" data-tone=${e}><ha-icon .icon=${t} aria-hidden="true"></ha-icon></span>`:V)(t.icon,t.tone)}${e=t.label,i=t.secondary,B`<span class="family-control-copy"
  ><strong>${e}</strong>${i?B`<small>${i}</small>`:V}</span
>`}${t.trailing?B`<span class="family-row-trailing">${t.trailing}</span>`:V}<ha-icon class="family-row-next" .icon=${pt.next} aria-hidden="true"></ha-icon>
  </button>`;var e,i}const Xt=r`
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
  .family-range input {
    width: 100%;
    height: 44px;
    margin: 0;
    accent-color: var(--primary-color);
    cursor: pointer;
    /* Vertical page scrolling still starts on the slider. */
    touch-action: pan-y;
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
  .family-control-copy {
    display: grid;
    flex: 1 1 120px;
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
  .family-segment:focus-visible {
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
  .family-row-disc:not([data-tone="neutral"]) {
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
`,Yt={active:(Jt="var(--family-active, #42a5f5)",Zt=12,Kt=26,{weak:`color-mix(in srgb, ${Jt} ${Zt}%, transparent)`,strong:`color-mix(in srgb, ${Jt} ${Kt}%, transparent)`})};var Jt,Zt,Kt;function Qt(t,e="static",i=!1){if(!t||"none"===e||!i)return{style:"",overlay:V};return{style:`${`--pulse-weak: ${t.weak}; --pulse-strong: ${t.strong};`} ${"pulse"===e?"animation: glowPulse 2.4s ease-in-out infinite;":""} ${`box-shadow: 0 18px 40px var(--pulse-strong, ${t.strong}), 0 6px 18px var(--pulse-weak, ${t.weak});`}`,overlay:B`<div class="glow-overlay" aria-hidden="true"></div>`}}const te=r`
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
`;function ee(t){return B`<div class="glow-under" style=${t.style} aria-hidden="true">
    ${t.overlay}
  </div>`}const ie="Unavailable",ae=t=>t?.locale?.language||t?.language||"en";const se=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;function ne(t){try{return t()}catch{return ie}}const re=t=>"none"!==t?.locale?.number_format;function oe(t,e,i={}){const a=function(t){if("number"==typeof t)return Number.isFinite(t)?t:void 0;if("string"!=typeof t||!se.test(t.trim()))return;const e=Number(t.trim());return Number.isFinite(e)?e:void 0}(e);if(void 0===a)return ie;const s=ne(()=>new Intl.NumberFormat(function(t){switch(t?.locale?.number_format){case"comma_decimal":case"none":return"en-US";case"decimal_comma":return"de";case"space_comma":return"fr";case"system":return;default:return ae(t)}}(t),{minimumFractionDigits:i.digits??i.minimumFractionDigits,maximumFractionDigits:i.digits??i.maximumFractionDigits,signDisplay:i.signDisplay,useGrouping:re(t)}).format(a));return i.unit&&s!==ie?`${s} ${i.unit}`:s}function le(t,e,i){const a=function(t){if(null==t||""===t)return;const e=t instanceof Date?t:new Date(t);return Number.isFinite(e.getTime())?e:void 0}(e);if(!a)return ie;const s="hour"in i||"minute"in i?function(t){switch(t?.locale?.time_format){case"12":return!0;case"24":return!1;case"system":{const t=new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===t||"h12"===t}default:return}}(t):void 0,n=void 0===s?{}:{hourCycle:s?"h12":"h23"},r=e=>new Intl.DateTimeFormat(ae(t),{...i,...n,timeZone:e}).format(a);return ne(()=>{try{return r(function(t){const e=(new Intl.DateTimeFormat).resolvedOptions().timeZone;if("local"!==t?.locale?.time_zone||!e||"UTC"===e)return t?.config?.time_zone||void 0}(t))}catch{return r(void 0)}})}function ce(t,e,i={}){return le(t,e,{day:"numeric",month:"short",...!1===i.year?{}:{year:"numeric"},...i.weekday?{weekday:"short"}:{}})}function de(t){const e=t.unavailable?"mdi:alert-circle-outline":t.icon,i=t.controlUnavailable&&!t.unavailable,a=t.controlUnavailableLabel||"Control unavailable",s=t.unavailable?ie:t.state,n=(t.readings||[]).filter(Boolean).slice(0,2),r=["family-device-disc",t.on&&!t.unavailable?"on":"",t.unavailable?"unavailable":""].filter(Boolean).join(" "),o=void 0!==t.value,l=!t.status||"neutral"===t.status||t.on||t.unavailable?void 0:t.status;return B`<div
    class=${`family-device-tile ${o?"reading":""} ${t.className||""}`.replace(/\s+/g," ").trim()}
    style=${t.style||V}
  >
    <div class="family-device-layout">
      ${e||t.pending?B`<span class=${r} data-device-tone=${t.tone||"on"} data-tone=${Pt(l)}
            >${t.pending?It():B`<ha-icon .icon=${e} aria-hidden="true"></ha-icon>`}</span
          >`:V}
      <span class="family-device-text">
        ${t.name?t.shortName?B`<span class="family-device-name full">${t.name}</span
                ><span class="family-device-name short" aria-hidden="true">${t.shortName}</span>`:B`<span class="family-device-name">${t.name}</span>`:V}
        ${o&&!t.unavailable?B`<span class="family-device-value"
              >${t.value}${t.unit?B`<small>${t.unit}</small>`:V}</span
            >`:V}
        ${t.body??V}
        ${s||i?B`<span class="family-device-state"
              >${i?B`<ha-icon
                    .icon=${"mdi:alert-circle-outline"}
                    title=${a}
                    aria-hidden=${s?V:"true"}
                    role=${s?"img":V}
                    aria-label=${s?a:V}
                  ></ha-icon>`:V}<span>${s||a}</span></span
            >`:V}
      </span>
      ${n.length?B`<span class="family-device-readings"
            >${n.map(t=>B`<span>${t}</span>`)}</span
          >`:V}
    </div>
  </div>`}const he=[mt,ft,gt,yt,Wt,Xt,r`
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
  .family-device-face.on { background: var(--tile-face-active); }
  .family-device-face.on .family-device-state,
  .family-device-face.on .family-device-readings,
  .family-device-face.on .reading .family-device-name,
  .family-device-face.on .family-device-value small { color: var(--family-muted-active); }
  .family-device-face:disabled { cursor: default; }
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
  .family-device-disc.on { background: var(--switch-on-color, #ffc107); color: var(--icon-on-fill); }
  .family-device-disc.on[data-device-tone="power"] { background: var(--switch-smart-on-color, #00c853); }
  .family-device-disc.on[data-device-tone="alert"] {
    background: var(--switch-lock-unlocked-color, #e53935);
    color: var(--status-icon-on-color, #ffffff);
  }
  .family-device-disc.on[data-device-tone="heat"] { background: var(--status-heat-color, #ff7043); }
  .family-device-disc.on[data-device-tone="active"] { background: var(--family-active); }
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
  }
  @media (prefers-reduced-motion: reduce) {
    .family-device-disc, .family-device-face { transition: none; }
  }
`,te,r`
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
    button:disabled {
      opacity: 0.45;
      cursor: default;
    }
    button:focus-visible,
    summary:focus-visible,
    input:focus-visible {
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
    .family-dialog-body {
      container-type: inline-size;
    }
    /* A tile that cannot act fades inside its face: a see-through face would show a glow. */
    .family-device-face:disabled {
      opacity: 1;
    }
    .family-device-face:disabled > .family-device-tile {
      opacity: 0.45;
    }
    /* The shape of every tile, larger: disc, label, value. */
    .hero {
      /* The fan, its bar and the glow are one colour. */
      --family-level-color: var(--family-active);
      --family-telemetry-on: var(--family-heat-text);
      display: grid;
      gap: 12px;
      padding: 12px;
    }
    .hero.on {
      --secondary-text-color: var(--family-muted-active);
      background: var(--tile-face-active);
    }
    .hero-reading {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }
    .speed-values {
      display: grid;
      gap: 2px;
      min-width: 0;
    }
    .speed-reading {
      display: flex;
      align-items: baseline;
      gap: 3px;
    }
    .speed-reading strong {
      font-size: 40px;
      font-weight: 600;
      line-height: 1;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
    }
    .speed-reading strong.missing {
      font-size: 24px;
      line-height: 1.25;
    }
    .speed-reading > span {
      font-size: 19px;
      color: var(--secondary-text-color);
    }
    .speed-caption {
      font-size: 12px;
      line-height: 1.3;
      color: var(--secondary-text-color);
    }
    .hero-actions {
      display: grid;
    }
    /* The word must stay whole in a third of a phone. */
    .hero .family-telemetry-value.family-unavailable {
      font-size: 11px;
      font-weight: 400;
    }
    @container (max-width: 340px) {
      .hero .family-telemetry-value.family-unavailable {
        font-size: 10px;
      }
    }
    /* Decorative flow uses the native MDI fan; it never indicates automation ownership. It is
       filled and turns only with a valid operating reading and, when mapped, measured RPM. The
       glow is separate: it shows that automation or a boost is on. */
    .airflow {
      display: grid;
      place-items: center;
      width: 56px;
      height: 56px;
      flex: none;
      border-radius: 50%;
      background: var(--disc-rest);
      color: var(--secondary-text-color);
      pointer-events: none;
      transition:
        background-color 0.16s ease,
        color 0.16s ease;
    }
    .airflow.flowing {
      background: var(--family-active);
      color: var(--icon-on-fill);
    }
    .airflow ha-icon {
      width: 36px;
      height: 36px;
      --mdc-icon-size: 36px;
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
    .data-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      min-height: 44px;
      gap: 12px;
      font-size: 12px;
      background: transparent;
      text-align: left;
      padding: 7px 0;
      border-bottom: 1px solid
        color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    }
    .data-row:last-child {
      border-bottom: 0;
    }
    .data-row span {
      color: var(--family-muted);
    }
    .data-row b {
      text-align: right;
      font-weight: 550;
      overflow-wrap: anywhere;
      max-width: 62%;
    }
    .hint {
      font-size: 12px;
      color: var(--family-muted);
      line-height: 1.6;
      margin: 0;
    }
    .group {
      padding: 8px 12px;
    }
    /* A native button has a padding of its own; the disc lines up with the rows above. */
    .family-disclosure-toggle {
      padding: 0;
    }
    .settings-fields {
      display: grid;
      gap: var(--tile-gap);
      min-width: 0;
    }
    .setting-field {
      display: grid;
      gap: 12px;
      padding: 10px 12px;
      min-width: 0;
    }
    .setting-input-unit {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .setting-input-unit input {
      width: 76px;
      min-height: 44px;
      font-size: 16px;
      border: 1px solid var(--divider-color, #0002);
      border-radius: 10px;
      padding: 8px 10px;
      background: var(--family-surface);
    }
    .setting-input-unit small {
      /* As wide as "%/min", so the fields of a page line up. */
      min-width: 38px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .event {
      display: flex;
      gap: 12px;
      padding: 12px 0;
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
  `],pe={home:{label:"Home humidity",icon:"mdi:water-percent",unit:"%",lo:20,hi:100,step:1,reading:"home_humidity"},shower:{label:"Shower humidity",icon:"mdi:shower-head",unit:"%",lo:20,hi:100,step:1,reading:"shower_humidity"},excess:{label:"Shower rise",icon:"mdi:trending-up",unit:"points",lo:0,hi:40,step:1,reading:"excess"},co2:{label:"CO₂",icon:"mdi:molecule-co2",unit:"ppm",lo:400,hi:3e3,step:50,reading:"co2"}},ue=t=>t.map(t=>({...t})),me=t=>t===ie?"family-unavailable":"";class fe extends ct{constructor(){super(...arguments),this.flowEmbedded=!1,this.settings={},this.readings={},this.curves={},this.revisions={},this.busy=!1,this.winter=!1,this.inhibited=!1,this.selected="home",this.profile="home",this.pointIndex=0,this.draft=null,this.error="",this.saving=!1,this.pendingRevision=null,this.editing=!1,this.compare=!1,this.viewport=null,this.draftRevision=0,this.drag=null}canLeave(){return!this.draft&&!this.saving&&null===this.pendingRevision&&!this.drag}navigationGuard(){return{pending:this.saving||null!==this.pendingRevision||!!this.drag,dirty:!!this.draft,message:this.saving||null!==this.pendingRevision||this.drag?"Wait for the curve edit to finish and Home Assistant to confirm it.":"Discard unsaved curve changes?",discard:()=>{this.draft=null,this.error=""}}}returnToOverview(){this.editing=!1,this.viewport=null}reading(t){const e=pe[t];return"excess"===t?"number"==typeof this.readings.shower_humidity&&"number"==typeof this.readings.home_humidity?this.readings.shower_humidity-this.readings.home_humidity:null:this.readings[e.reading]}response(t,e){if(e<=t[0].x)return t[0].y;for(let i=1;i<t.length;i++){const a=t[i-1],s=t[i];if(e<=s.x)return a.y+(s.y-a.y)*(e-a.x)/(s.x-a.x)}return t[t.length-1].y}open(t){this.select(t,this.profile),this.editing=!0,this.viewport=null,this.flowEmbedded&&this.dispatchEvent(new CustomEvent("curve-open",{detail:{title:pe[t].label},bubbles:!0,composed:!0}))}back(){this.canLeave()?(this.editing=!1,this.viewport=null):this.error="Finish this edit or reload the shared curve before leaving."}get key(){return`${this.selected}:${this.profile}`}get points(){return this.draft??this.curves[this.selected]?.[this.profile]??[]}get locked(){return this.busy||this.saving||null!==this.pendingRevision||!this.saveCurve}view(){if(this.drag)return{lo:this.drag.lo,hi:this.drag.hi};if(this.viewport)return this.viewport;const t=pe[this.selected],e=[...this.points,...this.curves[this.selected]?.["home"===this.profile?"away":"home"]??[]],i=Math.min(...e.map(t=>t.x)),a=Math.max(...e.map(t=>t.x)),s=Math.max(2*t.step,.5*(a-i));return this.viewport={lo:Math.max(t.lo,Math.floor((i-s)/t.step)*t.step),hi:Math.min(t.hi,Math.ceil((a+s)/t.step)*t.step)}}get shift(){return!this.winter||"home"!==this.selected&&"shower"!==this.selected?0:this.settings.winter_rh_reduction??0}willUpdate(t){null!==this.pendingRevision&&(this.revisions[this.key]??0)>=this.pendingRevision&&(this.draft=null,this.pendingRevision=null,this.error=""),this.pointIndex=Math.max(0,Math.min(this.pointIndex,this.points.length-1))}begin(){this.draft||(this.draft=ue(this.points),this.draftRevision=this.revisions[this.key]??0)}limits(t){const e=pe[this.selected],i=this.points;return{xmin:t?i[t-1].x+e.step:e.lo,xmax:t<i.length-1?i[t+1].x-e.step:e.hi,ymin:Math.max(this.settings[`${this.profile}_speed`],t?i[t-1].y:10),ymax:Math.min(this.settings.boost_speed,t<i.length-1?i[t+1].y:100)}}updatePoint(t,e,i){const a=pe[this.selected],s=this.limits(t);this.begin();const n=ue(this.points);n[t]={x:Math.max(s.xmin,Math.min(s.xmax,Math.round(e/a.step)*a.step)),y:Math.max(s.ymin,Math.min(s.ymax,Math.round(i)))},this.draft=n,this.error=""}async commit(){if(!this.draft||this.locked||this.drag)return;const t={curve:this.selected,profile:this.profile,points:ue(this.draft),expected_revision:this.draftRevision};if(JSON.stringify(this.draft)!==JSON.stringify(this.curves[this.selected]?.[this.profile])||(this.revisions[this.key]??0)!==this.draftRevision){this.saving=!0,this.error="";try{await this.saveCurve(t),this.pendingRevision=t.expected_revision+1,(this.revisions[this.key]??0)>=this.pendingRevision&&(this.draft=null,this.pendingRevision=null)}catch(t){this.error=t instanceof Error?t.message:String(t)}finally{this.saving=!1}}else this.draft=null}select(t,e){this.locked||this.drag||(this.draft?this.error="Finish this edit or reload the shared curve before switching.":(this.selected=t,this.profile=e,this.pointIndex=0,this.error="",this.viewport=null))}down(t,e){if(this.locked||this.drag||0!==t.button)return;t.preventDefault();const i=t.currentTarget;i.focus({preventScroll:!0});const a=this.renderRoot.querySelector(".graph").getBoundingClientRect();this.pointIndex=e;const s=this.view();this.drag={id:t.pointerId,index:e,clientX:t.clientX,clientY:t.clientY,point:{...this.points[e]},before:this.draft?ue(this.draft):null,revision:this.draftRevision,width:a.width,height:a.height,lo:s.lo,hi:s.hi},this.begin(),i.setPointerCapture(t.pointerId)}move(t){const e=this.drag;e&&t.pointerId===e.id&&this.updatePoint(e.index,Math.max(e.lo,Math.min(e.hi,e.point.x+(t.clientX-e.clientX)/e.width*348/288*(e.hi-e.lo))),e.point.y-(t.clientY-e.clientY)/e.height*234/160*100)}up(t){if(this.drag?.id!==t.pointerId)return;this.drag=null;const e=t.currentTarget;e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId),this.commit()}cancel(){this.drag&&(this.draft=this.drag.before,this.draftRevision=this.drag.revision,this.drag=null)}keydown(t,e){if("Escape"===t.key)return t.preventDefault(),void this.cancel();if(this.locked||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key))return;t.preventDefault(),this.pointIndex=e;const i=this.points[e],a=pe[this.selected].step;this.updatePoint(e,i.x+("ArrowRight"===t.key?a:"ArrowLeft"===t.key?-a:0),i.y+("ArrowUp"===t.key?1:"ArrowDown"===t.key?-1:0))}editField(t,e){if(this.locked)return;const i=t.target;if(!i.value||!i.checkValidity())return void(i.value=String(this.points[this.pointIndex][e]));const a=this.points[this.pointIndex];this.updatePoint(this.pointIndex,"x"===e?Number(i.value):a.x,"y"===e?Number(i.value):a.y),this.commit()}add(){if(this.locked||this.points.length>=12)return;const t=pe[this.selected].step;let e=-1,i=0;for(let a=0;a<this.points.length-1;a++){const s=this.points[a+1].x-this.points[a].x;s>=2*t&&s>i&&(e=a,i=s)}if(e<0)return void(this.error="Move points farther apart to make room for another.");this.begin();const a=ue(this.points),s=a[e],n=a[e+1],r=Math.max(s.x+t,Math.min(n.x-t,Math.round((s.x+n.x)/2/t)*t));a.splice(e+1,0,{x:r,y:s.y+(n.y-s.y)*(r-s.x)/(n.x-s.x)}),this.draft=a,this.pointIndex=e+1,this.commit()}removePoint(){this.locked||this.points.length<=2||(this.begin(),this.draft=this.points.filter((t,e)=>e!==this.pointIndex),this.pointIndex=Math.min(this.pointIndex,this.draft.length-1),this.commit())}addAt(t){if(this.locked||this.drag||this.points.length>=12||t.target.closest("button"))return;const e=t.currentTarget.getBoundingClientRect(),i=this.view(),a=pe[this.selected],s=(t.clientX-e.left)/e.width*348,n=(t.clientY-e.top)/e.height*234;if(s<34||s>322||n<30||n>190)return;const r=Math.round((i.lo+(s-34)/288*(i.hi-i.lo))/a.step)*a.step;if(r<a.lo||r>a.hi||this.points.some(t=>Math.abs(t.x-r)<a.step))return;const o=this.points.findIndex(t=>t.x>r),l=o<0?this.points.length:o,c=l?this.points[l-1].y:this.settings[`${this.profile}_speed`],d=l<this.points.length?this.points[l].y:this.settings.boost_speed;this.begin();const h=ue(this.points);h.splice(l,0,{x:r,y:Math.max(c,Math.min(d,Math.round((190-n)/1.6)))}),this.draft=h,this.pointIndex=l,this.commit()}readingText(t,e){return"number"==typeof t?`${oe(this.hass,t,{maximumFractionDigits:1})} ${e}`:ie}profiles(){return B`<div class="curve-profiles" aria-label="Occupancy curve">
      ${["home","away"].map(t=>Ft({label:"home"===t?"Home":"Away",icon:"home"===t?"mdi:home-outline":"mdi:home-export-outline",ariaLabel:`Edit ${t} curve`,pressed:this.profile===t,disabled:this.locked,onClick:()=>this.select(this.selected,t)}))}<span class="bounds"
        >${this.settings[`${this.profile}_speed`]}–${this.settings.boost_speed}%
        fan</span
      >
    </div>`}overview(){return B`<section class="curve-overview">
      <div class="curve-title">
        <span>Response curves</span
        ><span class="save-state">Shared · Auto-save</span>
      </div>
      ${this.profiles()}
      <div class="curve-list">
        ${Object.entries(pe).map(([t,e])=>{const i=t,a=this.curves[i]?.[this.profile]??[],s=this.reading(i),n=this.readingText(s,e.unit),r=this.inhibited&&"co2"!==i,o=this.winter&&["home","shower"].includes(i)?this.settings.winter_rh_reduction??0:0,l=a[0]?.x??0,c=a[a.length-1]?.x??1;return Vt({label:e.label,icon:e.icon,className:"curve-summary",ariaLabel:`Edit ${e.label} curve`,secondary:B`<span class=${me(n)}
                >${n}</span
              >
              ·
              ${r?"Paused for sauna":a.length&&"number"==typeof s?`${Math.round(this.response(a,s+o))}% curve request`:"No response"}`,trailing:B`<svg
              class="spark"
              viewBox="0 0 100 42"
              aria-hidden="true"
            >
              <polyline
                points=${a.map(t=>`${4+(t.x-l)/(c-l||1)*92},${39-.35*t.y}`).join(" ")}
              ></polyline>
            </svg>`,onClick:()=>this.open(i)})})}
      </div>
      <p class="hint">
        Choose a curve to edit. The highest demand sets the target; ramp and
        cooldown still apply.
      </p>
    </section>`}render(){const t=pe[this.selected],e=this.points;if(!this.editing)return this.overview();if(e.length<2)return B`<section class="surface family-surface curve-panel">
        <p class="hint">
          Update the Vallox Autopilot integration to enable the point editor.
        </p>
      </section>`;const i=this.view(),a=t=>34+(t-i.lo)/(i.hi-i.lo)*288,s=t=>190-1.6*t,n=t=>`${a(i.lo)},${s(t[0].y)} ${t.map(t=>`${a(t.x)},${s(t.y)}`).join(" ")} ${a(i.hi)},${s(t[t.length-1].y)}`,r=this.curves[this.selected]?.["home"===this.profile?"away":"home"],o=this.reading(this.selected),l=this.readingText(o,t.unit),c="number"==typeof o?`${Math.round(this.response(e,o+this.shift))}%`:ie,d=e[this.pointIndex],h=this.limits(this.pointIndex);return B`<section class="surface family-surface curve-panel">
      <div class="curve-title">
        ${this.flowEmbedded?V:B`<button
              class="icon-button family-icon-button"
              aria-label="Back to response curves"
              @click=${this.back}
            >
              <ha-icon aria-hidden="true" icon=${pt.back}></ha-icon>
            </button>`}<span
          >${this.flowEmbedded?"Response curve":t.label}${this.flowEmbedded?V:B`<small>Response curve</small>`}</span
        ><button
          class="family-action quiet fit"
          @click=${()=>{this.viewport=null,this.requestUpdate()}}
        >
          Fit
        </button>
      </div>
      ${this.profiles()}
      <div class="curve-context">
        <span>Now <b class=${me(l)}>${l}</b></span
        ><span
          >${this.inhibited&&"co2"!==this.selected?"Paused for sauna":B`Curve request
                <b class=${me(c)}>${c}</b>`}</span
        >
      </div>
      <div
        class="graph"
        role="group"
        aria-label=${`${t.label}, ${this.profile} curve. Drag points or use arrow keys.`}
        @click=${this.addAt}
      >
        <svg viewBox="0 0 348 234" aria-hidden="true" focusable="false">
          <text x="34" y="15">Fan speed (%)</text>
          ${[0,25,50,75,100].map(t=>G`<line class="grid" x1="34" y1=${s(t)} x2="322" y2=${s(t)}></line><text x="26" y=${s(t)+4} text-anchor="end">${t}</text>`)}
          ${this.compare&&r?G`<polyline class="line other" points=${n(r)}></polyline>`:V}
          <polyline class="line" points=${n(e)}></polyline>
          ${"number"==typeof o&&o+this.shift>=i.lo&&o+this.shift<=i.hi?G`<line class="marker" x1=${a(o+this.shift)} x2=${a(o+this.shift)} y1="30" y2="190"></line>`:V}
          ${[0,.25,.5,.75,1].map(t=>{const e=i.lo+(i.hi-i.lo)*t;return G`<line class="grid" x1=${a(e)} x2=${a(e)} y1="30" y2="190"></line><text x=${a(e)} y="213" text-anchor="middle">${Math.round(e)}</text>`})}
          <text x="178" y="232" text-anchor="middle">
            ${t.label} (${t.unit})
          </text>
        </svg>
        ${e.map((e,i)=>B`<button
              class=${"point "+(i===this.pointIndex?"selected":"")}
              style=${`left:${a(e.x)/348*100}%;top:${s(e.y)/234*100}%`}
              aria-label=${`Point ${i+1}: ${Math.round(10*e.x)/10} ${t.unit}, ${Math.round(10*e.y)/10}% fan`}
              aria-pressed=${i===this.pointIndex}
              ?disabled=${this.locked}
              @click=${t=>{t.stopPropagation(),this.pointIndex=i}}
              @pointerdown=${t=>this.down(t,i)}
              @pointermove=${this.move}
              @pointerup=${this.up}
              @pointercancel=${this.cancel}
              @lostpointercapture=${this.cancel}
              @keydown=${t=>this.keydown(t,i)}
              @keyup=${t=>{t.key.startsWith("Arrow")&&this.commit()}}
            ></button>`)}
      </div>
      <div class="graph-footer">
        <span>Drag a point · Tap the graph to add</span
        ><label
          ><input
            type="checkbox"
            .checked=${this.compare}
            @change=${t=>this.compare=t.target.checked}
          />Compare ${"home"===this.profile?"Away":"Home"}</label
        >
      </div>
      <div class="point-strip" aria-label="Select point">
        ${e.map((e,i)=>B`<button
              class="family-action family-toggle"
              aria-label=${`Select point ${i+1}`}
              aria-pressed=${this.pointIndex===i}
              @click=${()=>this.pointIndex=i}
            >
              ${e.x}${"%"===t.unit?"%":""}<span
                >→ ${Math.round(e.y)}%</span
              >
            </button>`)}
      </div>
      <div class="live">Selected point ${this.pointIndex+1}</div>
      <div class="point-fields">
        <label
          >${t.label} · ${t.unit}<input
            type="number"
            aria-label="Point input"
            .value=${String(d.x)}
            min=${h.xmin}
            max=${h.xmax}
            step=${t.step}
            ?disabled=${this.locked}
            @focus=${()=>this.begin()}
            @blur=${()=>this.commit()}
            @change=${t=>this.editField(t,"x")} /></label
        ><label
          >Fan speed · %<input
            type="number"
            aria-label="Point fan speed"
            .value=${String(Math.round(10*d.y)/10)}
            min=${h.ymin}
            max=${h.ymax}
            step="any"
            ?disabled=${this.locked}
            @focus=${()=>this.begin()}
            @blur=${()=>this.commit()}
            @change=${t=>this.editField(t,"y")}
        /></label>
      </div>
      <div class="curve-tools">
        <button
          class="pill family-action"
          ?disabled=${this.locked||e.length>=12}
          @click=${this.add}
        >
          <ha-icon aria-hidden="true" icon=${pt.add}></ha-icon>Add point</button
        ><button
          class="pill family-action"
          ?disabled=${this.locked||e.length<=2}
          @click=${this.removePoint}
        >
          <ha-icon aria-hidden="true" icon=${pt.remove}></ha-icon>Remove
          point
        </button>
      </div>
      ${this.error?jt({message:this.error,tone:"error",action:{label:"Try again",icon:"mdi:refresh",disabled:this.locked,onClick:()=>this.commit()},actions:[{label:"Reload shared curve",disabled:this.locked,onClick:()=>{this.draft=null,this.error=""}}]}):V}
      <p class="save-state" role="status">
        ${this.saving||null!==this.pendingRevision?"Saving…":this.error?"Not saved":this.draft?"Editing…":"Shared · Saved automatically"}
      </p>

      ${this.shift?B`<p class="hint">
            Editing normal thresholds. Winter currently activates humidity
            points ${this.shift} points earlier.
          </p>`:V}
      ${this.inhibited&&"co2"!==this.selected?B`<p class="hint">
            Humidity response is currently paused by sauna monitoring.
          </p>`:V}
    </section>`}}fe.properties={flowEmbedded:{type:Boolean},hass:{attribute:!1},settings:{attribute:!1},readings:{attribute:!1},curves:{attribute:!1},revisions:{attribute:!1},saveCurve:{attribute:!1},busy:{type:Boolean},winter:{type:Boolean},inhibited:{type:Boolean},selected:{state:!0},profile:{state:!0},pointIndex:{state:!0},draft:{state:!0},error:{state:!0},saving:{state:!0},pendingRevision:{state:!0},editing:{state:!0},compare:{state:!0}},fe.styles=[he,r`
      :host {
        display: block;
      }
      .curve-panel {
        padding: 16px;
      }
      .curve-title,
      .curve-tools,
      .curve-profiles {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .curve-title {
        font-size: 14px;
        font-weight: 650;
        margin-bottom: 12px;
      }
      .curve-tabs {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
        margin-bottom: 12px;
      }
      .curve-tabs button {
        flex: 1 1 auto;
        padding: 6px 10px;
        min-height: 44px;
        font-size: 12px;
      }
      .curve-profiles {
        justify-content: flex-start;
        flex-wrap: wrap;
      }
      .curve-profiles button {
        min-width: 72px;
      }
      .bounds {
        font-size: 11px;
        color: var(--family-muted);
        margin-left: auto;
      }
      .graph {
        position: relative;
        margin: 12px 0 8px;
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
        font-size: 11px;
        fill: var(--family-muted);
      }
      .grid {
        stroke: var(--divider-color, #8883);
        stroke-width: 1;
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
      .point-fields {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
        margin: 12px 0;
      }
      .point-fields label {
        display: grid;
        gap: 6px;
        font-size: 12px;
        color: var(--family-muted);
      }
      .point-fields input {
        width: 100%;
        min-width: 0;
        min-height: 44px;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid var(--divider-color, #8883);
        background: var(--family-surface);
      }
      .curve-tools {
        flex-wrap: wrap;
        margin-top: 8px;
      }
      .curve-tools .family-action {
        font-size: 12px;
        padding: 8px 10px;
      }
      .save-state {
        font-size: 11px;
        color: var(--family-muted);
        margin: 10px 0 0;
      }
      .hint {
        margin-top: 8px;
        font-size: 11px;
      }
      .live {
        font-size: 12px;
        color: var(--family-muted);
      }
      .curve-panel .family-notice {
        margin-top: 12px;
      }
      .curve-overview {
        min-width: 0;
      }
      .curve-title > span {
        flex: 1;
      }
      .curve-title small {
        display: block;
        font-size: 11px;
        font-weight: 400;
        color: var(--family-muted);
        margin-top: 4px;
      }
      .curve-title .save-state {
        flex: none;
        margin: 0;
      }
      .curve-list {
        display: grid;
        gap: var(--tile-gap);
        margin-top: 12px;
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
      .curve-panel {
        padding: 12px;
      }
      .curve-title {
        margin-bottom: 8px;
      }
      .curve-title .icon-button {
        margin-left: -8px;
      }
      .fit {
        font-size: 11px;
        min-height: 44px;
      }
      .curve-context {
        display: flex;
        justify-content: space-between;
        gap: 8px;
        margin-top: 14px;
        font-size: 11px;
        color: var(--family-muted);
      }
      .curve-context b {
        color: var(--primary-text-color);
      }
      .curve-context b.family-unavailable {
        color: var(--family-unavailable);
      }
      .graph {
        margin: 4px 0 8px;
      }
      .graph-footer {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        justify-content: space-between;
        font-size: 12px;
        color: var(--family-muted);
      }
      .graph-footer label {
        display: flex;
        align-items: center;
        min-height: 44px;
        gap: 4px;
      }
      .graph-footer > span {
        align-self: center;
      }
      .point-strip {
        display: flex;
        gap: 6px;
        overflow-x: auto;
        padding: 6px 0 12px;
        margin-top: 4px;
      }
      .point-strip button {
        flex-shrink: 0;
        display: grid;
        gap: 2px;
        font-size: 12px;
        min-width: 66px;
        padding: 6px 10px;
        border-radius: 12px;
      }
      .point-strip span {
        font-size: 11px;
        color: var(--family-muted-active);
      }
      .point-fields {
        gap: 8px;
        margin: 8px 0;
      }
      .point-fields input {
        font-size: 16px;
      }
      .curve-tools {
        padding-top: 4px;
      }
      .live {
        font-size: 11px;
      }
      .curve-profiles .family-action {
        font-size: 12px;
        gap: 6px;
        padding: 8px 12px;
      }
      .curve-profiles ha-icon {
        width: 16px;
        height: 16px;
        --mdc-icon-size: 16px;
      }
      .graph .grid {
        opacity: 0.5;
      }
    `],customElements.define("vallox-response-curves",fe);class ge extends ct{constructor(){super(...arguments),this.readings={},this.selected="speed",this.hours=24,this.chart=null,this.error="",this.empty="",this.loading=!1,this.generation=0,this.signature=""}series(){const t=this.readings,e=t.entities??{},i=t.bindings??{};return({speed:[[e.fan_setting,"Fan setting"],[e.desired_speed,"Controller target"],[i.actual_speed_entity,"Unit operating level"]],rpm:[[i.supply_fan_speed_entity,"Supply fan"],[i.extract_fan_speed_entity,"Extract fan"]],humidity:[[e.home_humidity,"Home"],[i.shower_humidity_entity,"Shower"]],co2:[[i.co2_entity,"CO₂"]],temperature:[[i.outdoor_entity,"Outside"],[i.supply_entity,"Supply air"],[i.extract_entity,"Extract air"]]}[this.selected]??[]).filter(([t])=>t&&this.hass?.states[t]).map(([t,e])=>({entity:t,name:e}))}updated(){const t=this.series(),e=JSON.stringify([this.selected,this.hours,t]);e!==this.signature&&(this.signature=e,this.load(t)),this.chart&&(this.chart.hass=this.hass)}disconnectedCallback(){super.disconnectedCallback(),this.generation++,this.signature="",this.loading=!1}async load(t){const e=++this.generation;if(this.chart=null,this.error="",this.empty="",!t.length)return this.loading=!1,void(this.empty="No configured sensors are available for this graph.");this.loading=!0;try{const i=window.loadCardHelpers;if(!i)throw Error("Recorded graphs are available in your Home Assistant dashboard.");const a=await i();if(e!==this.generation||!this.isConnected)return;const s=a.createCardElement({type:"history-graph",hours_to_show:this.hours,entities:t});s.hass=this.hass,this.chart=s}catch(t){e===this.generation&&(this.error=t instanceof Error?t.message:String(t))}finally{e===this.generation&&(this.loading=!1)}}render(){return B`<section aria-label="Ventilation history">
      <div class="history-heading">
        <select
          aria-label="History period"
          .value=${String(this.hours)}
          @change=${t=>this.hours=Number(t.target.value)}
        >
          ${[6,24,72].map(t=>B`<option value=${t} ?selected=${this.hours===t}>
                ${t} hours
              </option>`)}
        </select>
      </div>
      <div class="history-tools">
        ${[["speed","Setting %"],["rpm","Fan RPM"],["humidity","Humidity"],["co2","CO₂"],["temperature","Temperature"]].map(([t,e])=>Ft({label:e,pressed:t===this.selected,onClick:()=>this.selected=t}))}
      </div>
      <div class="chart">${this.chart}</div>
      ${this.loading?Bt({state:"loading",message:"Loading recorded history…"}):this.empty?Bt({state:"empty",message:this.empty}):this.error?Bt({state:"error",message:this.error,onRetry:()=>this.load(this.series())}):V}
      <p class="hint">
        Recorded by Home Assistant. Gaps indicate missing
        readings.${"speed"===this.selected?" Fan setting is the native requested percentage. Controller target is demand; unit operating level is a separate native reading.":""}
      </p>
    </section>`}}ge.properties={hass:{attribute:!1},readings:{attribute:!1},selected:{state:!0},hours:{state:!0},chart:{state:!0},error:{state:!0},empty:{state:!0},loading:{state:!0}},ge.styles=[he,r`
      :host {
        display: block;
        min-width: 0;
      }
      .history-tools {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 12px;
      }
      .history-tools button {
        flex: 1 1 auto;
        white-space: nowrap;
        font-size: 12px;
        padding: 8px;
      }
      .history-heading {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        margin-bottom: 12px;
      }
      .history-heading select {
        font-size: 16px;
        min-height: 44px;
        border: 0;
        border-radius: 12px;
        padding: 8px;
        background: var(--family-surface);
      }
      .chart {
        min-width: 0;
        --ha-card-border-width: 0;
        --ha-card-box-shadow: none;
      }
      .hint,
      .family-notice,
      .family-async-state {
        margin-top: 12px;
      }
    `],customElements.define("vallox-ventilation-history",ge);const ye=t=>B`<ha-icon icon=${t} aria-hidden="true"></ha-icon>`,ve=(t,e,i="")=>"number"==typeof e&&Number.isFinite(e)?`${oe(t,e,{maximumFractionDigits:1})}${i}`:ie,be=(t,e)=>ce(t,1e3*e)===ce(t,Date.now())?function(t,e,i={}){return le(t,e,{hour:"numeric",minute:"2-digit",...i.seconds?{second:"2-digit"}:{}})}(t,1e3*e):function(t,e,i={}){return le(t,e,{day:"numeric",month:"short",...!1===i.year?{}:{year:"numeric"},hour:"numeric",minute:"2-digit",...i.seconds?{second:"2-digit"}:{}})}(t,1e3*e,{year:!1}),xe=(t,e=0,i=1/0)=>"number"==typeof t&&Number.isFinite(t)&&t>=e&&t<=i?t:null,we={green:{tone:"success",status:"In range"},amber:{tone:"warning",status:"Watch"},red:{tone:"error",status:"Needs attention"}},$e={airflow:{label:"Airflow",icon:"mdi:fan",keys:["home_speed","away_speed","boost_speed","boost_minutes"]},sauna:{label:"Sauna",icon:"mdi:heat-wave",keys:["sauna_speed","sauna_co2_release","sauna_current_threshold","sauna_on_seconds","sauna_off_minutes"]},timing:{label:"Winter & timing",icon:"mdi:snowflake-thermometer",keys:["winter_below","winter_rh_reduction","ramp_up","ramp_down","release_minutes","override_minutes","stale_minutes"]}},_e={home_speed:"mdi:home-outline",away_speed:"mdi:home-export-outline",boost_speed:"mdi:fan-plus",boost_minutes:"mdi:timer-outline",sauna_speed:"mdi:fan",sauna_co2_release:"mdi:molecule-co2",sauna_current_threshold:"mdi:current-ac",sauna_on_seconds:"mdi:timer-play-outline",sauna_off_minutes:"mdi:timer-off-outline",winter_below:"mdi:snowflake-thermometer",winter_rh_reduction:"mdi:water-minus-outline",ramp_up:"mdi:trending-up",ramp_down:"mdi:trending-down",release_minutes:"mdi:timer-sand",override_minutes:"mdi:hand-back-right-outline",stale_minutes:"mdi:clock-alert-outline"};class ke extends ct{constructor(){super(...arguments),this.curveTitle="Response curve",this.numberDrafts={},this.settingsGeneration=0,this.flow=new Rt(this,{guard:()=>this.settingRequest?{pending:!0,message:"Wait for the setting to be confirmed before leaving."}:Object.values(this.numberDrafts).some(t=>this.isDirty(t))?{dirty:!0,message:"Discard unsaved settings? Saved values stay in Home Assistant.",discard:()=>{this.numberDrafts={}}}:this.curveEditor()?.navigationGuard(),onChange:(t,e)=>{"curve"===e&&"curve"!==t&&this.curveEditor()?.returnToOverview(),e?.startsWith("group:")&&t!==e&&(this.numberDrafts={}),"details"!==t&&(this.decisionsOpen=!1)}}),this.error="",this.busy=!1,this.pendingAction="",this.decisionsOpen=!1}get tab(){return"curve"===this.flow.current||this.flow.current?.startsWith("group:")?"settings":this.flow.current??"overview"}curveEditor(){return this.renderRoot.querySelector("vallox-response-curves")}setConfig(t){if(!t.entity?.startsWith("sensor."))throw new Error("Select the Vallox Autopilot status sensor");this.settingsGeneration++,this.clearSettingRequest(),this.numberDrafts={},this.error="",this.flow.forceClose(!1),this.config=t}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.boostTimer),this.settingsGeneration++,this.clearSettingRequest()}followBoost(){clearTimeout(this.boostTimer);const t=1e3*(this.attrs.boost_until??0)-Date.now();t>0&&this.isConnected&&(this.boostTimer=setTimeout(()=>this.requestUpdate(),t%6e4+50))}updated(){this.acknowledgeSetting(),this.followBoost();let t=!1;for(const[e,i]of Object.entries(this.numberDrafts)){const a=this.numberMeta(e);!this.isDirty(i)&&a&&a.entity===i.entity&&a.state.state!==i.base&&this.settingRequest?.key!==e&&(this.numberDrafts[e]={entity:i.entity,base:a.state.state,value:a.state.state},t=!0)}t&&this.requestUpdate()}clearSettingRequest(){this.settingRequest?.timer&&clearTimeout(this.settingRequest.timer),this.settingRequest&&(this.flow.notice=""),this.settingRequest=void 0,this.busy=!1}isDirty(t){return t.value!==t.base&&(""===t.value.trim()||Number(t.value)!==Number(t.base))}numberMeta(t){const e=this.entity(t,"number"),i=e?this.hass?.states[e]:void 0;if(!e||!i)return;const a=i.attributes.min,s=i.attributes.max,n=i.attributes.step,r=""!==i.state.trim()&&Number.isFinite(Number(i.state))&&"number"==typeof a&&Number.isFinite(a)&&"number"==typeof s&&Number.isFinite(s)&&a<=s&&"number"==typeof n&&Number.isFinite(n)&&n>0;return{entity:e,state:i,min:a,max:s,step:n,available:r,label:String(i.attributes.friendly_name??t.replaceAll("_"," ")).replace(/^Vallox Autopilot /,""),unit:String(i.attributes.unit_of_measurement??"")}}openGroup(t){if(!this.busy&&this.flow.push(`group:${t}`)){this.error="",this.numberDrafts={};for(const e of $e[t].keys){const t=this.numberMeta(e);t&&(this.numberDrafts[e]={entity:t.entity,base:t.state.state,value:t.state.state})}}}reloadNumber(t){const e=this.numberMeta(t);e&&!this.busy&&(this.numberDrafts[t]={entity:e.entity,base:e.state.state,value:e.state.state},this.error="",this.requestUpdate())}async saveNumber(t){const e=this.numberDrafts[t],i=this.numberMeta(t);if(this.busy||!e||!this.isDirty(e))return;if(!i?.available||i.entity!==e.entity)return void(this.error="This setting is unavailable or its mapping changed. Reload its current value before saving.");if(Number(i.state.state)!==Number(e.base))return void(this.error=`${i.label} changed elsewhere. Reload its current value before saving.`);const a=Number(e.value),s=(a-i.min)/i.step;if(!e.value.trim()||!Number.isFinite(a)||a<i.min||a>i.max||Math.abs(s-Math.round(s))>1e-6)return void(this.error=`Enter a value from ${i.min} to ${i.max}, in steps of ${i.step}.`);const n=this.settingsGeneration,r={key:t,entity:i.entity,value:a,accepted:!1};this.settingRequest=r,this.busy=!0,this.error="",r.timer=setTimeout(()=>{this.settingRequest===r&&(this.clearSettingRequest(),this.error="No confirmation received. Your draft is kept; check the current value before retrying.")},15e3);try{if(await this.hass.callService("number","set_value",{entity_id:r.entity,value:a}),n!==this.settingsGeneration||this.settingRequest!==r)return;r.accepted=!0,this.acknowledgeSetting(),this.requestUpdate()}catch(t){if(n!==this.settingsGeneration||this.settingRequest!==r)return;this.clearSettingRequest(),this.error=t instanceof Error?t.message:String(t)}}acknowledgeSetting(){const t=this.settingRequest;if(!t?.accepted)return;const e=this.numberMeta(t.key);!e?.available||e.entity!==t.entity||Math.abs(Number(e.state.state)-t.value)>1e-6||(this.numberDrafts[t.key]={entity:t.entity,base:e.state.state,value:e.state.state},this.clearSettingRequest(),this.requestUpdate())}static getStubConfig(t){return{entity:Object.keys(t.states).find(e=>"vallox_autopilot"===t.states[e].attributes.controller)}}static getConfigElement(){return document.createElement("vallox-autopilot-card-editor")}getCardSize(){return 6}get state(){return this.hass?.states[this.config?.entity??""]}get attrs(){return this.state?.attributes??{}}entity(t,e){const i=this.attrs.entities?.[t];return"string"==typeof i&&i.startsWith(e+".")&&this.hass?.states[i]?i:void 0}async act(t,e,i,a={}){const s=this.entity(t,e);if(s&&!this.busy){this.error="",this.busy=!0,this.pendingAction=t;try{await this.hass.callService(e,i,{entity_id:s,...a})}catch(t){this.error=t instanceof Error?t.message:String(t)}finally{this.busy=!1,this.pendingAction=""}}}show(t,e){(this.flow.active?this.flow.push(t):this.flow.open(t,e))&&(this.error="")}more(t){t&&this.flow.handoff(()=>{return e=t,void this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}));var e})}dialog(t,e){const i=this.flow.current,a=i?.startsWith("group:")?i.slice(6):void 0,s=a?this.settingsGroup(a):"settings"===i||"curve"===i?this.settings():"history"===i?B`<vallox-ventilation-history
              .hass=${this.hass}
              .readings=${this.attrs}
            ></vallox-ventilation-history>`:this.details(t,e);return Nt(this.flow,{title:a?$e[a].label:"curve"===i?this.curveTitle:"history"===i?"History":"details"===i?"Details":"Settings",content:B`<div class="modal-content">${s}</div>`,footer:this.error?jt({message:this.error,tone:"error"}):this.settingRequest?jt({message:this.settingRequest.accepted?"Request sent. Waiting for Home Assistant to confirm the value…":"Saving setting…"}):void 0,wide:"history"===i||"curve"===i,long:"history"===i||"curve"===i})}metric(t){const{label:e,unit:i,entity:a}=t,s=!["unknown","unavailable"].includes(this.state?.state??"unavailable")&&"number"==typeof t.reading&&Number.isFinite(t.reading),n=s?ve(this.hass,t.reading):ie,r=s?we[t.rag??""]:void 0;return function(t){const e=!1===t.available,i=B`${de({name:t.label,shortName:t.shortLabel,icon:t.icon,value:t.value,unit:t.unit,state:t.note,status:t.tone,on:t.on,tone:t.activeTone,unavailable:e})}${!t.status||e||t.ariaLabel?V:B`<span class="family-visually-hidden">${t.status}</span>`}`,a=`family-device-face ${t.on&&!e?"on":""} ${t.className||""}`.replace(/\s+/g," ").trim();return t.onClick?B`<button
        type="button"
        class=${a}
        title=${Pt(t.status)}
        aria-label=${Pt(t.ariaLabel)}
        aria-haspopup=${Pt(t.hasPopup)}
        @click=${t.onClick}
      >${i}</button>`:B`<div class=${a} title=${Pt(t.status)}>${i}</div>`}({label:e,shortLabel:t.shortLabel,value:n,unit:s?i:void 0,icon:t.icon,available:s,...r,onClick:a?()=>this.more(a):void 0,ariaLabel:a?`${e}: ${n}${s?` ${i}`:""}${r?`; ${r.status}`:""}. Open details`:void 0})}row(t,e,i="",a){const s="string"==typeof e?e:ve(this.hass,e,i),n=B`<span>${t}</span
      ><b class=${s===ie?"family-unavailable":""}
        >${s}</b
      >`;return a?B`<button
          class="data-row"
          @click=${()=>this.more(a)}
          aria-label=${`${t}: ${s}. Open details`}
        >
          ${n}
        </button>`:B`<div class="data-row">${n}</div>`}fanTelemetry(t,e,i){const a=this.attrs.bindings??{},s=t=>null===t?ie:`${oe(this.hass,t,{digits:0})} rpm`,n=[{entity:a.supply_fan_speed_entity,label:"Supply fan",value:s(t),icon:"mdi:fan"},{entity:a.extract_fan_speed_entity,label:"Extract fan",value:s(e),icon:"mdi:fan"},{entity:a.post_heater_entity,label:"Post-heater",value:null===i?ie:i?"Active":"Off",icon:"mdi:radiator",on:!0===i}].filter(t=>t.entity);return n.length?Gt({label:"Measured fan speeds and heater",items:n.map(({entity:t,...e})=>({...e,missing:e.value===ie,ariaLabel:`${e.label}: ${e.value}`,onClick:()=>this.more(t)}))}):V}settings(){const t=this.attrs;return B`<vallox-response-curves
        .flowEmbedded=${!0}
        .hass=${this.hass}
        @curve-open=${t=>{this.curveTitle=t.detail.title,this.flow.push("curve")}}
        .settings=${t.settings??{}}
        .readings=${t}
        .curves=${t.response_curves??{}}
        .revisions=${t.curve_revisions??{}}
        .winter=${!!t.winter}
        .inhibited=${!!t.sauna_inhibited}
        .busy=${this.busy}
        .saveCurve=${async t=>{await this.hass.callService("vallox_autopilot","set_response_curve",{entity_id:this.config.entity,...t})}}
      ></vallox-response-curves>
      <div class="settings-overview" ?hidden=${"curve"===this.flow.current}>
        ${Object.keys($e).filter(t=>$e[t].keys.some(t=>this.numberMeta(t))).map(t=>Vt({label:$e[t].label,icon:$e[t].icon,disabled:this.busy,onClick:()=>this.openGroup(t)}))}
        ${Vt({label:"Native controls",icon:"mdi:air-filter",hasPopup:!1,disabled:!t.bindings?.fan_entity,onClick:()=>this.more(t.bindings?.fan_entity)})}
        <p class="hint">
          Shared settings save in Home Assistant. Configure sensor and occupancy
          mappings in the integration’s options.
        </p>
      </div>`}settingsGroup(t){return B`<div class="settings-fields">
      ${$e[t].keys.map(t=>{const e=this.numberDrafts[t],i=this.numberMeta(t);if(!e)return V;const a=i?.label??t.replaceAll("_"," "),s=!!i&&(i.entity!==e.entity||Number(i.state.state)!==Number(e.base)),n=this.isDirty(e);return B`<section class="setting-field surface family-surface">
          <div class="family-control-row">
            <span class="family-row-disc" data-tone="neutral"
              >${ye(_e[t])}</span
            ><label class="family-control-copy" for=${`setting-${t}`}
              ><strong>${a}</strong></label
            >
            <div class="family-control-end">
              <span class="setting-input-unit"
                ><input
                  id=${`setting-${t}`}
                  type="number"
                  inputmode="decimal"
                  required
                  aria-label=${a}
                  .value=${e.value}
                  min=${i?.min??V}
                  max=${i?.max??V}
                  step=${i?.step??V}
                  ?disabled=${this.busy||!i?.available||i.entity!==e.entity}
                  @input=${t=>{e.value=t.target.value,this.error="",this.requestUpdate()}}
                  @keydown=${e=>{"Enter"===e.key&&(e.preventDefault(),this.saveNumber(t))}}
                /><small>${i?.unit??""}</small></span
              >
              ${Lt({label:"Save",icon:"mdi:content-save-outline",ariaLabel:`Save ${a}`,disabled:this.busy||!n||!i?.available||s,pending:this.settingRequest?.key===t,pendingLabel:"Saving…",onClick:()=>this.saveNumber(t)})}
            </div>
          </div>
          ${i?.available?s?jt({message:`Changed elsewhere: ${i.state.state} ${i.unit}. Your draft is kept.`,tone:"warning",action:{label:"Reload current value",onClick:()=>this.reloadNumber(t)}}):V:jt({message:"This setting is unavailable.",tone:"warning"})}
        </section>`})}
    </div>`}overview(){const t=this.attrs,e=t.bindings??{};return B`<div class="family-tile-grid">
      ${this.metric({label:"Home humidity",shortLabel:"Home",reading:t.home_humidity,unit:"%",icon:"mdi:water-percent",rag:t.home_rag,entity:this.entity("home_humidity","sensor")})}${this.metric({label:"Shower humidity",shortLabel:"Shower",reading:t.shower_humidity,unit:"%",icon:"mdi:shower-head",rag:t.shower_rag,entity:e.shower_humidity_entity})}${this.metric({label:"CO₂",reading:t.co2,unit:"ppm",icon:"mdi:molecule-co2",rag:t.co2_rag,entity:e.co2_entity})}${this.metric({label:"Outside",reading:t.outdoor_temperature,unit:"°C",icon:"mdi:thermometer",entity:e.outdoor_entity})}${this.metric({label:"Supply air",reading:t.supply_temperature,unit:"°C",icon:"mdi:home-import-outline",entity:e.supply_entity})}${this.metric({label:"Extract air",reading:t.extract_temperature,unit:"°C",icon:"mdi:home-export-outline",entity:e.extract_entity})}
    </div>`}boostTile(t){const e=["boost","cancel_boost"].includes(this.pendingAction),i=t?"cancel_boost":"boost",a=this.busy||!this.entity(i,"button"),s=e?"cancel_boost"===this.pendingAction:t,n=`${this.attrs.settings?.boost_minutes??15} min`,r=t?(t=>{const e=Math.ceil((1e3*t-Date.now())/6e4);return e>0?`${e} min left`:"Ending…"})(this.attrs.boost_until):"",o=e?s?"Ending boost…":"Starting boost…":t?`End boost · ${r}, until ${be(this.hass,this.attrs.boost_until)}`:`Boost · ${n}`;return B`<div class="family-tile-wrap">
      ${ee(Qt(Yt.active,"static",t))}
      <button
        type="button"
        class=${"family-device-face boost "+(t?"on":"")}
        title=${o}
        aria-label=${o}
        aria-busy=${String(e)}
        aria-disabled=${String(a)}
        ?disabled=${a&&!e}
        @click=${()=>this.act(i,"button","press")}
      >
        ${de({name:"Boost",icon:"mdi:fan-plus",on:t,tone:"active",state:e?s?"Ending…":"Starting…":r||n,pending:e})}
      </button>
    </div>`}details(t,e){const i=this.attrs;return B`<section class="surface family-surface group">
        ${this.row("Native profile",i.profile)}${this.row("Heat recovery",i.cell_state)}${this.row("Sauna",!0===i.sauna_active?"Active":!1===i.sauna_active?"Inactive":ie,"",i.entities?.sauna_active)}${this.row("Fan speed setting",t,"%",i.bindings?.fan_entity)}${this.row("Unit-reported speed",e,"%",i.bindings?.actual_speed_entity)}${i.boost_until?this.row("Boost ends",be(this.hass,i.boost_until)):V}${this.row("Filter service",i.bindings?.filter_entity?this.hass?.states[i.bindings.filter_entity]?.state??ie:"Not configured","",i.bindings?.filter_entity)}
      </section>
      <section class="surface family-surface group">
        ${a={label:"Recent decisions",icon:pt.history,expanded:this.decisionsOpen,onToggle:()=>this.decisionsOpen=!this.decisionsOpen,content:i.events?.length?[...i.events].reverse().map(t=>B`<div class="event">
                      <time>${be(this.hass,t.time)}</time
                      ><span>${t.message}</span>
                    </div>`):Bt({state:"empty",message:"No decisions yet"})},B`<section class="family-disclosure">
    <button
      class="family-disclosure-toggle"
      type="button"
      aria-expanded=${String(a.expanded)}
      @click=${a.onToggle}
    >
      ${a.icon?B`<span class="family-row-disc" data-tone="neutral">${qt(a.icon)}</span>`:V}<span class="family-disclosure-label">${a.label}</span>${a.summary??V}${qt(a.expanded?"mdi:chevron-up":"mdi:chevron-down")}</button
    >${a.expanded?B`<div>${a.content}</div>`:V}
  </section>`}
      </section>
      <p class="hint">
        Vallox may increase actual speed using its own sensors. Defrost, fan
        balance and heater protections remain under native control.
      </p>`;var a}render(){const t=this.state,e=this.attrs;if(!t||"vallox_autopilot"!==e.controller)return B`<ha-card
        >${jt({message:"Select an available Vallox Autopilot status sensor.",tone:"warning"})}</ha-card
      >`;const i=this.entity("automation","switch"),a=i&&"on"===this.hass?.states[i]?.state,s=this.hass?.states[e.bindings?.fan_entity],n=s?.attributes.percentage,r="off"===s?.state?0:"on"===s?.state?xe(n,0,100):null,o=this.hass?.states[e.bindings?.actual_speed_entity],l=o?""===o.state.trim()||["unknown","unavailable"].includes(o.state)?null:Number(o.state):e.actual_speed,c=!e.actual_speed_stale&&!["unknown","unavailable"].includes(t.state)&&"number"==typeof l&&Number.isFinite(l)&&l>=0&&l<=100?l:null,d=!["unknown","unavailable"].includes(t.state),h=d?xe(e.supply_fan_rpm):null,p=d?xe(e.extract_fan_rpm):null,u=d&&"boolean"==typeof e.post_heater_active?e.post_heater_active:null,m=!(!e.bindings?.supply_fan_speed_entity&&!e.bindings?.extract_fan_speed_entity),f=e.bindings?.supply_fan_speed_entity&&null!==h&&h>0||e.bindings?.extract_fan_speed_entity&&null!==p&&p>0,g=d&&null!==c&&c>0&&(m?!!f:"on"===s?.state),y=g?120/Math.max(1,Math.min(100,c)):12,v=!!e.boost_until,b=!!a||v;return B`<ha-card
        ><div class="root">
          <header class="family-header">
            <span class=${"family-brand "+(g?"on":"")}
              >${ye("mdi:air-filter")}</span
            >
            <div class="identity family-identity">
              <h1 class="family-title">
                ${this.config?.name??"Ventilation"}
              </h1>
              <div class="subtitle family-subtitle" id="home-mode">
                ${!0===e.home?"At home":!1===e.home?"Away":"Occupancy unknown"}${e.winter?" · Winter":""}
              </div>
              <button
                class="mode"
                aria-label="Home/Away mode"
                aria-describedby="home-mode"
                title="Home/Away mode"
                @click=${()=>this.more(e.bindings?.home_entity||e.entities?.home_mode)}
              ></button>
            </div>
            <button
              class="icon-button family-icon-button"
              aria-label="Settings"
              title="Settings"
              aria-haspopup="dialog"
              @click=${t=>this.show("settings",t.currentTarget)}
            >
              ${ye(pt.settings)}
            </button>
          </header>
          <div class="family-tile-wrap">
            ${ee(Qt(Yt.active,"static",b))}
            <section
              class=${"surface family-surface family-tile-face hero "+(b?"on":"")}
            >
              <div class="hero-reading">
                <div
                  class=${"airflow "+(g?"flowing":"")}
                  style=${`--airflow-duration:${y.toFixed(1)}s`}
                  aria-hidden="true"
                >
                  ${ye("mdi:fan")}
                </div>
                <div class="speed-values">
                  <span class="speed-caption" aria-live="polite"
                    >Fan setting</span
                  ><span class="speed-reading"
                    ><strong
                      class=${null===r?"missing family-unavailable":""}
                      >${null===r?ie:ve(this.hass,r)}</strong
                    >${null===r?V:B`<span>%</span>`}</span
                  >
                </div>
              </div>
              ${Ot({value:r,label:"Fan setting",className:"speed-meter"})}
              ${this.fanTelemetry(h,p,u)}
              ${e.hold_until?B`<div class="hero-actions">
                    ${Lt({label:"Resume auto",icon:"mdi:play",disabled:this.busy,pending:"resume"===this.pendingAction,pendingLabel:"Resuming…",onClick:()=>this.act("resume","button","press")})}
                  </div>`:V}
            </section>
          </div>
          ${e.sauna_inhibited?!0===e.sauna_active?jt({message:"Controller humidity boost paused for sauna."+(e.sauna_limit_lifted?" Speed limit lifted while CO₂ is high.":null!==xe(e.sauna_speed_limit)?` Automatic speed limited to ${ve(this.hass,e.sauna_speed_limit,"%")}.`:""),tone:"accent",icon:"mdi:heat-wave"}):jt({message:"Sauna status unavailable; controller humidity boost paused.",tone:"warning",icon:"mdi:heat-wave"}):V}
          ${e.degraded?B`${jt({title:`Sensor fallback · minimum ${e.settings?.home_speed??30}%`,message:"Some inputs cannot be used. Auto keeps at least the Home airflow; higher valid demands still apply.",tone:"warning"})}${(e.input_issues??[]).length?B`<!-- Outside the status notice: stale-input minutes change every refresh. -->
                    <div
                      class="input-issues"
                      role="group"
                      aria-label="Unusable inputs"
                    >
                      ${(e.input_issues??[]).map(t=>Vt({label:t.name,secondary:t.reason,icon:"mdi:alert-circle-outline",tone:"warning",hasPopup:!1,onClick:()=>this.more(t.entity_id)}))}
                    </div>`:V}`:V}
          ${e.notice?jt({message:e.notice,icon:"mdi:information-outline"}):V}
          ${this.error||e.error?jt({message:this.error||e.error,tone:"error"}):V}
          ${this.overview()}
          <nav
            class="family-navigation family-tile-grid"
            aria-label="Ventilation information"
          >
            ${this.boostTile(v)}${[["history",pt.history,"History"],["details",pt.details,"Details"]].map(([t,e,i])=>B`<button
                  type="button"
                  class="family-device-face"
                  data-nav=${t}
                  aria-haspopup="dialog"
                  @click=${e=>this.show(t,e.currentTarget)}
                >
                  ${de({name:i,icon:e})}
                </button>`)}
          </nav>
        </div></ha-card
      >${this.dialog(r,c)}`}}ke.properties={hass:{attribute:!1},config:{state:!0},error:{state:!0},busy:{state:!0},pendingAction:{state:!0},decisionsOpen:{state:!0}},ke.styles=[ht,he],customElements.define("vallox-autopilot-card",ke);class Ae extends ct{constructor(){super(...arguments),this.config={}}setConfig(t){this.config=t}render(){return B`<label
      >Status sensor
      <select
        @change=${t=>{this.config={...this.config,entity:t.target.value},this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:!0,composed:!0}))}}
      >
        ${Object.keys(this.hass?.states??{}).filter(t=>"vallox_autopilot"===this.hass.states[t].attributes.controller).map(t=>B`<option value=${t} ?selected=${t===this.config.entity}>
                ${t}
              </option>`)}
      </select></label
    >`}}Ae.styles=[mt,r`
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
    `],Ae.properties={hass:{attribute:!1},config:{state:!0}},customElements.define("vallox-autopilot-card-editor",Ae),window.customCards=window.customCards??[],window.customCards.push({type:"vallox-autopilot-card",name:"Vallox Autopilot",description:"Humidity, CO₂ and balanced ventilation control",preview:!0});export{ke as ValloxAutopilotCard};
