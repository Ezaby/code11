var o=Object.create,s=Object.defineProperty,l=Object.getOwnPropertyDescriptor,_=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),t=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)s(n,r,{get:e[r],enumerable:!0});return t&1||s(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},c=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let i of _(t))!a.call(e,i)&&i!==n&&(r=l(t,i),s(e,i,{get:r&&r.get&&!r.configurable?r.get:()=>t[i],enumerable:!r||r.enumerable}));return e},n=(e,t,n)=>(n=e==null?{}:o(i(e)),c(t||!e||!e.__esModule||!a.call(e,`default`)?s(n,`default`,{value:e,enumerable:!0}):n,e));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var u=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}function y(){}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)},y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function ee(){}var C={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function T(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function te(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var E=/\/+/g;function ne(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function re(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,re(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ne(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(E,`$&/`)+`/`),re(o,r,i,``,function(e){return e})):o!=null&&(te(o)&&(o=function(e,t){return T(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(E,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ne(a,u),c+=re(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ne(a,u++),c+=re(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return re(function(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ee,ee):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ie(e,t,n){if(e==null)return e;var r=[],i=0;return re(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ae(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var oe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function se(e){var t=C.T,n={};n.types=t===null?null:t.types,C.T=n;try{var r=e(),i=C.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ee,oe)}catch(e){oe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),C.T=t}}function ce(e){var t=C.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else se(ce.bind(null,e))}var le={map:ie,forEach:function(e,t,n){ie(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ie(e,function(){t++}),t},toArray:function(e){return ie(e,function(e){return e})||[]},only:function(e){if(!te(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=le,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return C.H.useMemoCache(e)}},e.addTransitionType=ce,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!w.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return T(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)w.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return T(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=te,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ae}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=se,e.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},e.use=function(e){return C.H.use(e)},e.useActionState=function(e,t,n){return C.H.useActionState(e,t,n)},e.useCallback=function(e,t){return C.H.useCallback(e,t)},e.useContext=function(e){return C.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return C.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return C.H.useEffect(e,t)},e.useEffectEvent=function(e){return C.H.useEffectEvent(e)},e.useId=function(){return C.H.useId()},e.useImperativeHandle=function(e,t,n){return C.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return C.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return C.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return C.H.useMemo(e,t)},e.useOptimistic=function(e,t){return C.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return C.H.useReducer(e,t,n)},e.useRef=function(e){return C.H.useRef(e)},e.useState=function(e){return C.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return C.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return C.H.useTransition()},e.version=`19.3.1`})),d=e(((e,t)=>{t.exports=u()})),f=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,E());else{var t=n(l);t!==null&&ie(x,t.startTime-e)}}}var S=!1,ee=-1,C=5,w=-1;function T(){return g?!0:!(e.unstable_now()-w<C)}function te(){if(g=!1,S){var t=e.unstable_now();w=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ee),ee=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&T());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ie(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?E():S=!1}}}var E;if(typeof y==`function`)E=function(){y(te)};else if(typeof MessageChannel<`u`){var ne=new MessageChannel,re=ne.port2;ne.port1.onmessage=te,E=function(){re.postMessage(null)}}else E=function(){_(te,0)};function ie(t,n){ee=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):C=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ee),ee=-1):h=!0,ie(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,E()))),r},e.unstable_shouldYield=T,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),p=e(((e,t)=>{t.exports=f()})),m=e((e=>{var t=d();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`),c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=i.p;try{if(c.T=null,i.p=2,e)return e()}finally{c.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=l(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.3.1`})),h=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=e((e=>{var t=p(),n=d(),r=h();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function o(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function s(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function c(e){if(a(e)!==e)throw Error(i(188))}function l(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=l(e))!==null)return t;e=e.sibling}return null}function u(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&u(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function f(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function m(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function g(e){var t=[null,null],n=f(e);return n===null||_(t,e,n.child,{foundSelf:!1}),t}function _(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&_(e,t,n.child,r))return!0;n=n.sibling}return!1}function v(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var y=null,b=null;function x(e,t,n){return e===n||e===t&&(y=e,!0)}function S(e,t,n){return e===n?(b=e,!1):e===t&&(b!==null&&(y=e),!0)}function ee(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function C(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var w=Object.assign,T=Symbol.for(`react.element`),te=Symbol.for(`react.transitional.element`),E=Symbol.for(`react.portal`),ne=Symbol.for(`react.fragment`),re=Symbol.for(`react.strict_mode`),ie=Symbol.for(`react.profiler`),ae=Symbol.for(`react.consumer`),oe=Symbol.for(`react.context`),se=Symbol.for(`react.forward_ref`),ce=Symbol.for(`react.suspense`),le=Symbol.for(`react.suspense_list`),ue=Symbol.for(`react.memo`),de=Symbol.for(`react.lazy`),fe=Symbol.for(`react.activity`),D=Symbol.for(`react.legacy_hidden`),pe=Symbol.for(`react.memo_cache_sentinel`),O=Symbol.for(`react.view_transition`),me=Symbol.for(`react.recoverable`),he=Symbol.iterator;function ge(e){return typeof e!=`object`||!e?null:typeof(e=he&&e[he]||e[`@@iterator`])==`function`?e:null}var _e=Symbol.for(`react.client.reference`);function k(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===_e?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ne:return`Fragment`;case ie:return`Profiler`;case re:return`StrictMode`;case ce:return`Suspense`;case le:return`SuspenseList`;case fe:return`Activity`;case O:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case E:return`Portal`;case oe:return e.displayName||`Context`;case ae:return(e._context.displayName||`Context`)+`.Consumer`;case se:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case ue:return(t=e.displayName||null)===null?k(e.type)||`Memo`:t;case de:t=e._payload,e=e._init;try{return k(e(t))}catch{}}return null}var ve=Array.isArray,A=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,j=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ye={pending:!1,data:null,method:null,action:null},be=[],xe=-1;function Se(e){return{current:e}}function Ce(e){0>xe||(e.current=be[xe],be[xe]=null,xe--)}function M(e,t){xe++,be[xe]=e.current,e.current=t}var we=Se(null),Te=Se(null),Ee=Se(null),et=Se(null);function tt(e,t){switch(M(Ee,t),M(Te,e),M(we,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?g6(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=g6(t),e=_6(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Ce(we),M(we,e)}function nt(){Ce(we),Ce(Te),Ce(Ee)}function rt(e){var t=e.memoizedState;t!==null&&(Cx._currentValue=t.memoizedState,M(et,e)),t=we.current;var n=_6(t,e.type);t!==n&&(M(Te,e),M(we,n))}function it(e){Te.current===e&&(Ce(we),Ce(Te)),et.current===e&&(Ce(et),Cx._currentValue=ye)}var at,ot;function st(e){if(at===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);at=t&&t[1]||``,ot=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+at+e+ot}var ct=!1;function lt(e,t){if(!e||ct)return``;ct=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{ct=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?st(n):``}function ut(e,t){switch(e.tag){case 26:case 27:case 5:return st(e.type);case 16:return st(`Lazy`);case 13:return e.child!==t&&t!==null?st(`Suspense Fallback`):st(`Suspense`);case 19:return st(`SuspenseList`);case 0:case 15:return lt(e.type,!1);case 11:return lt(e.type.render,!1);case 1:return lt(e.type,!0);case 31:return st(`Activity`);case 30:return st(`ViewTransition`);default:return``}}function dt(e){try{var t=``,n=null;do t+=ut(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var ft=Object.prototype.hasOwnProperty,pt=t.unstable_scheduleCallback,mt=t.unstable_cancelCallback,ht=t.unstable_shouldYield,gt=t.unstable_requestPaint,_t=t.unstable_now,vt=t.unstable_getCurrentPriorityLevel,yt=t.unstable_ImmediatePriority,bt=t.unstable_UserBlockingPriority,xt=t.unstable_NormalPriority,St=t.unstable_LowPriority,Ct=t.unstable_IdlePriority,wt=t.log,Tt=t.unstable_setDisableYieldValue,Et=null,N=null;function P(e){if(typeof wt==`function`&&Tt(e),N&&typeof N.setStrictMode==`function`)try{N.setStrictMode(Et,e)}catch{}}var en=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(tn(e)/nn|0)|0},tn=Math.log,nn=Math.LN2,rn=256,an=262144,on=4194304;function sn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function cn(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=sn(n)):i=sn(o):i=sn(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=sn(n)):i=sn(o):i=sn(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function ln(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function un(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-en(n),i=1<<r;t|=e[r],n&=~i}return t}function dn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function fn(){var e=on;return!((on<<=1)&62914560)&&(on=4194304),e}function pn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function mn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function hn(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-en(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function gn(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-en(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function _n(e,t){var n=t&-t;return((n=n&42?1:vn(n))&(e.suspendedLanes|t))===0?n:0}function vn(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function yn(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function bn(){var e=j.p;return e===0?(e=window.event)===void 0?32:u5(e.type):e}function xn(e,t){var n=j.p;try{return j.p=e,t()}finally{j.p=n}}var Sn=Math.random().toString(36).slice(2),Cn=`__reactFiber$`+Sn,wn=`__reactProps$`+Sn,F=`__reactContainer$`+Sn,Tn=`__reactEvents$`+Sn,En=`__reactListeners$`+Sn,er=`__reactHandles$`+Sn,tr=`__reactResources$`+Sn,nr=`__reactMarker$`+Sn,rr=`__reactLoad$`+Sn;function ir(e){delete e[Cn],delete e[wn],delete e[En],delete e[er]}function ar(e){var t;if(t=e[Cn])return t;for(var n=e.parentNode;n;){if(t=n[F]||n[Cn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=m8(e);e!==null;){if(n=e[Cn])return n;e=m8(e)}return t}e=n,n=e.parentNode}return null}function or(e){if(e=e[Cn]||e[F]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function sr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function cr(e){var t=e[tr];return t||=e[tr]={hoistableStyles:new Map,hoistableScripts:new Map}}function lr(e){e[nr]=!0}function ur(e){e[rr]=void 0}var dr=new Set,fr={};function pr(e,t){mr(e,t),mr(e+`Capture`,t)}function mr(e,t){for(fr[e]=t,e=0;e<t.length;e++)dr.add(t[e])}var hr=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),gr={},_r={},I=!1;function vr(){var e=I;return I=!1,e}function yr(e,t,n){if(ft.call(_r,t)||!ft.call(gr,t)&&(hr.test(t)?_r[t]=!0:(gr[t]=!0,0))){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function br(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function xr(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Sr(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function Cr(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function wr(e){if(!e._valueTracker){var t=Cr(e)?`checked`:`value`;e._valueTracker=function(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}(e,t,``+e[t])}}function Tr(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Cr(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var Er=/[\n"\\]/g;function ei(e){return e.replace(Er,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function ti(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Sr(t)):e.value!==``+Sr(t)&&(e.value=``+Sr(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):ri(e,Sr(n)):o===`number`&&e.value==t?ri(e,Sr(e.value)):ri(e,Sr(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Sr(s):e.removeAttribute(`name`)}function ni(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){wr(e);return}n=n==null?``:``+Sr(n),t=t==null?n:``+Sr(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),wr(e)}function ri(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function ii(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Sr(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ai(e,t,n){t!=null&&((t=``+Sr(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Sr(n)}function oi(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(ve(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}t=n??=``}n=Sr(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),wr(e)}function si(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ci=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function li(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||ci.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function ui(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,I=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(li(e,a,r),I=!0)}else for(var o in t)t.hasOwnProperty(o)&&li(e,o,t[o])}function di(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var fi=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),pi=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function mi(e){return pi.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function hi(){}var gi=null;function _i(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var vi=null,yi=null;function bi(e){var t=or(e);if(t&&(e=t.stateNode)){var n=e[wn]||null;switch(e=t.stateNode,t.type){case`input`:if(ti(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+ei(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[wn]||null;if(!a)throw Error(i(90));ti(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&Tr(r)}break;case`textarea`:ai(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&ii(e,!!n.multiple,t,!1)}}}var xi=!1;function Si(e,t,n){if(xi)return e(t,n);xi=!0;try{return e(t)}finally{if(xi=!1,(vi!==null||yi!==null)&&(T2(),vi&&(t=vi,e=yi,yi=vi=null,bi(t),e)))for(t=0;t<e.length;t++)bi(e[t])}}function Ci(e,t){var n=e.stateNode;if(n===null)return null;var r=n[wn]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var wi=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Ti=!1;if(wi)try{var Ei={};Object.defineProperty(Ei,"passive",{get:function(){Ti=!0}}),window.addEventListener(`test`,Ei,Ei),window.removeEventListener(`test`,Ei,Ei)}catch{Ti=!1}var ea=null,ta=null,na=null;function ra(){if(na)return na;var e,t=ta,n=t.length,r,i=`value`in ea?ea.value:ea.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return na=i.slice(e,1<r?1-r:void 0)}function ia(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function aa(){return!0}function oa(){return!1}function sa(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?aa:oa,this.isPropagationStopped=oa,this}return w(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=aa)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=aa)},persist:function(){},isPersistent:aa}),t}var ca={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},la=sa(ca),ua=w({},ca,{view:0,detail:0}),da=sa(ua),fa,pa,ma,ha=w({},ua,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ea,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==ma&&(ma&&e.type===`mousemove`?(fa=e.screenX-ma.screenX,pa=e.screenY-ma.screenY):pa=fa=0,ma=e),fa)},movementY:function(e){return`movementY`in e?e.movementY:pa}}),ga=sa(ha),_a=sa(w({},ha,{dataTransfer:0})),va=sa(w({},ua,{relatedTarget:0})),ya=sa(w({},ca,{animationName:0,elapsedTime:0,pseudoElement:0})),ba=sa(w({},ca,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),xa=sa(w({},ca,{data:0})),Sa={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Ca={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},wa={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Ta(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=wa[e])?!!t[e]:!1}function Ea(){return Ta}var eo=sa(w({},ua,{key:function(e){if(e.key){var t=Sa[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=ia(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?Ca[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ea,charCode:function(e){return e.type===`keypress`?ia(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?ia(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),to=sa(w({},ha,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),no=sa(w({},ca,{submitter:0})),ro=sa(w({},ua,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ea})),io=sa(w({},ca,{propertyName:0,elapsedTime:0,pseudoElement:0})),ao=sa(w({},ha,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),oo=sa(w({},ca,{newState:0,oldState:0,source:0})),so=[9,13,27,32],co=wi&&`CompositionEvent`in window,lo=null;wi&&`documentMode`in document&&(lo=document.documentMode);var uo=wi&&`TextEvent`in window&&!lo,fo=wi&&(!co||lo&&8<lo&&11>=lo),po=` `,mo=!1;function ho(e,t){switch(e){case`keyup`:return so.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function go(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var _o=!1,vo={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function yo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!vo[e.type]:t===`textarea`}function bo(e,t,n,r){vi?yi?yi.push(r):yi=[r]:vi=r,t=t6(t,`onChange`),0<t.length&&(n=new la(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var xo=null,So=null;function Co(e){x3(e,0)}function wo(e){if(Tr(sr(e)))return e}function To(e,t){if(e===`change`)return t}var Eo=!1;if(wi){var es;if(wi){var ts=`oninput`in document;if(!ts){var ns=document.createElement(`div`);ns.setAttribute(`oninput`,`return;`),ts=typeof ns.oninput==`function`}es=ts}else es=!1;Eo=es&&(!document.documentMode||9<document.documentMode)}function rs(){xo&&(xo.detachEvent(`onpropertychange`,is),So=xo=null)}function is(e){if(e.propertyName===`value`&&wo(So)){var t=[];bo(t,So,e,_i(e)),Si(Co,t)}}function as(e,t,n){e===`focusin`?(rs(),xo=t,So=n,xo.attachEvent(`onpropertychange`,is)):e===`focusout`&&rs()}function os(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return wo(So)}function ss(e,t){if(e===`click`)return wo(t)}function cs(e,t){if(e===`input`||e===`change`)return wo(t)}var ls=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function us(e,t){if(ls(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!ft.call(t,i)||!ls(e[i],t[i]))return!1}return!0}function ds(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function fs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ps(e,t){var n=fs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=fs(n)}}function ms(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ms(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function hs(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ds(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=ds(e.document)}return t}function gs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var _s=wi&&`documentMode`in document&&11>=document.documentMode,vs=null,ys=null,bs=null,xs=!1;function Ss(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;xs||vs==null||vs!==ds(r)||(r=vs,`selectionStart`in r&&gs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),bs&&us(bs,r)||(bs=r,r=t6(ys,`onSelect`),0<r.length&&(t=new la(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=vs)))}function Cs(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ws={animationend:Cs(`Animation`,`AnimationEnd`),animationiteration:Cs(`Animation`,`AnimationIteration`),animationstart:Cs(`Animation`,`AnimationStart`),transitionrun:Cs(`Transition`,`TransitionRun`),transitionstart:Cs(`Transition`,`TransitionStart`),transitioncancel:Cs(`Transition`,`TransitionCancel`),transitionend:Cs(`Transition`,`TransitionEnd`)},Ts={},Es={};wi&&(Es=document.createElement(`div`).style,`AnimationEvent`in window||(delete ws.animationend.animation,delete ws.animationiteration.animation,delete ws.animationstart.animation),`TransitionEvent`in window||delete ws.transitionend.transition);function ec(e){if(Ts[e])return Ts[e];if(!ws[e])return e;var t=ws[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Es)return Ts[e]=t[n];return e}var tc=ec(`animationend`),nc=ec(`animationiteration`),rc=ec(`animationstart`),ic=ec(`transitionrun`),ac=ec(`transitionstart`),oc=ec(`transitioncancel`),sc=ec(`transitionend`),cc=new Map,lc=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);lc.push(`scrollEnd`);function uc(e,t){cc.set(e,t),pr(t,[e])}var dc=0;function fc(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=o2.identifierPrefix;var n=dc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function pc(e){if(e==null||typeof e==`string`)return e;var t=null,n=m2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function mc(e,t){return e=pc(e),(t=pc(t))==null?e===`auto`?null:e:t===`auto`?null:t}var hc=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},gc=[],_c=0,vc=0;function yc(){for(var e=_c,t=vc=_c=0;t<e;){var n=gc[t];gc[t++]=null;var r=gc[t];gc[t++]=null;var i=gc[t];gc[t++]=null;var a=gc[t];if(gc[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Cc(n,i,a)}}function bc(e,t,n,r){gc[_c++]=e,gc[_c++]=t,gc[_c++]=n,gc[_c++]=r,vc|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function xc(e,t,n,r){return bc(e,t,n,r),wc(e)}function Sc(e,t){return bc(e,null,null,t),wc(e)}function Cc(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-en(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function wc(e){if(50<h2)throw h2=0,g2=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Tc={};function Ec(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function el(e,t,n,r){return new Ec(e,t,n,r)}function tl(e){return!(!(e=e.prototype)||!e.isReactComponent)}function nl(e,t){var n=e.alternate;return n===null?(n=el(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function rl(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function il(e,t,n,r,a,o){var s=0;if(typeof(r=e)==`function`)tl(r)&&(s=1);else if(typeof r==`string`)s=function(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}(e,n,we.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case fe:return e=el(31,n,t,a),e.elementType=fe,e.lanes=o,e;case ne:return al(n.children,a,o,t);case re:s=8,a|=24;break;case ie:return e=el(12,n,t,a|2),e.elementType=ie,e.lanes=o,e;case ce:return e=el(13,n,t,a),e.elementType=ce,e.lanes=o,e;case le:return e=el(19,n,t,a),e.elementType=le,e.lanes=o,e;case D:case O:return e=a|32,e=el(30,n,t,e),e.elementType=O,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case oe:s=10;break e;case ae:s=9;break e;case se:s=11;break e;case ue:s=14;break e;case de:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=el(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function al(e,t,n,r){return e=el(7,e,r,t),e.lanes=n,e}function ol(e,t,n){return e=el(6,e,null,t),e.lanes=n,e}function sl(e){var t=el(18,null,null,0);return t.stateNode=e,t}function cl(e,t,n){return t=el(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var ll=new WeakMap;function ul(e,t){if(typeof e==`object`&&e){var n=ll.get(e);return n===void 0?(t={value:e,source:t,stack:dt(t)},ll.set(e,t),t):n}return{value:e,source:t,stack:dt(t)}}var dl=[],fl=0,pl=null,ml=0,hl=[],gl=0,_l=null,vl=1,yl=``;function bl(e,t){dl[fl++]=ml,dl[fl++]=pl,pl=e,ml=t}function xl(e,t,n){hl[gl++]=vl,hl[gl++]=yl,hl[gl++]=_l,_l=e;var r=vl;e=yl;var i=32-en(r)-1;r&=~(1<<i),n+=1;var a=32-en(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,vl=1<<32-en(t)+i|n<<i|r,yl=a+e}else vl=1<<a|n<<i|r,yl=e}function Sl(e){e.return!==null&&(bl(e,1),xl(e,1,0))}function Cl(e){for(;e===pl;)pl=dl[--fl],dl[fl]=null,ml=dl[--fl],dl[fl]=null;for(;e===_l;)_l=hl[--gl],hl[gl]=null,yl=hl[--gl],hl[gl]=null,vl=hl[--gl],hl[gl]=null}function wl(e,t){hl[gl++]=vl,hl[gl++]=yl,hl[gl++]=_l,vl=t.id,yl=t.overflow,_l=e}var Tl=null,L=null,R=!1,El=null,eu=!1,tu=Error(i(519));function nu(e){throw cu(ul(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),tu}function ru(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Cn]=e,t[wn]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<y3.length;n++)Q(y3[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),ni(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),oi(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||s6(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=hi),t=!0):t=!1,t||nu(e,!0)}function iu(e){for(Tl=e.return;Tl;)switch(Tl.tag){case 5:case 31:case 13:eu=!1;return;case 27:case 3:eu=!0;return;default:Tl=Tl.return}}function au(e){if(e!==Tl)return!1;if(!R)return iu(e),R=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||y6(e.type,e.memoizedProps)),n=!n),n&&L&&nu(e),iu(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));L=p8(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));L=p8(e)}else t===27?(t=L,eb(e.type)?(e=f8,f8=null,L=e):L=t):L=Tl?d8(e.stateNode.nextSibling):null;return!0}function ou(){L=Tl=null,R=!1}function su(){var e=El;return e!==null&&(Ey===null?Ey=e:Ey.push.apply(Ey,e),El=null),e}function cu(e){El===null?El=[e]:El.push(e)}var lu=Se(null),uu=null,du=null;function fu(e,t,n){M(lu,t._currentValue),t._currentValue=n}function pu(e){e._currentValue=lu.current,Ce(lu)}function mu(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function hu(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),mu(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if((s=a.return)===null)throw Error(i(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),mu(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,(s=a.alternate)!==null&&(s.lanes|=n),mu(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if((a=s.sibling)!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function gu(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if((s=s.memoizedProps)!==null){var c=a.type;ls(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===et.current){if((s=a.alternate)===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Cx]:e.push(Cx))}a=a.return}return e!==null&&hu(t,e,n,r),t.flags|=262144,e!==null}function _u(e){for(e=e.firstContext;e!==null;){if(!ls(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function vu(e){uu=e,du=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function yu(e){return xu(uu,e)}function bu(e,t){return uu===null&&vu(e),xu(e,t)}function xu(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},du===null){if(e===null)throw Error(i(308));du=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else du=du.next=t;return n}var Su=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Cu=t.unstable_scheduleCallback,wu=t.unstable_NormalPriority,Tu={$$typeof:oe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Eu(){return{controller:new Su,data:new Map,refCount:0}}function ed(e){e.refCount--,e.refCount===0&&Cu(wu,function(){e.controller.abort()})}function td(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var nd=null,rd=null,id=0,ad=0,od=null;function sd(){if(--id===0&&(nd=null,rd!==null)){od!==null&&(od.status=`fulfilled`);var e=rd;rd=null,ad=0,od=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function cd(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ld=A.S;A.S=function(e,t){if(n2=_t(),typeof t==`object`&&t&&typeof t.then==`function`&&function(e,t){if(rd===null){var n=rd=[];id=0,ad=h3(),od={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return id++,t.then(sd,sd),t}(e,t),nd!==null)for(var n=n3;n!==null;)td(n,nd),n=n.next;if((n=e.types)!==null){for(var r=n3;r!==null;)td(r,n),r=r.next;if(ad!==0){(r=nd)===null&&(r=nd=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}ld!==null&&ld(e,t)};var ud=Se(null);function dd(){var e=ud.current;return e===null?K.pooledCache:e}function fd(e,t){t===null?M(ud,ud.current):M(ud,t.pool)}function pd(){var e=dd();return e===null?null:{parent:Tu._currentValue,pool:e}}var md=Error(i(460)),hd=Error(i(474)),gd=Error(i(542)),_d={then:function(){}};function vd(e){return(e=e.status)===`fulfilled`||e===`rejected`}function yd(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(hi,hi),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Cd(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(hi,hi);else{if((e=K)!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Cd(e),e}throw xd=t,md}}function bd(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(xd=e,md):e}}var xd=null;function Sd(){if(xd===null)throw Error(i(459));var e=xd;return xd=null,e}function Cd(e){if(e===md||e===gd)throw Error(i(483))}var wd=null,Td=0;function Ed(e){var t=Td;return Td+=1,wd===null&&(wd=[]),yd(wd,e,t)}function ef(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function tf(e,t){throw t.$$typeof===T?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function nf(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=nl(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t=t===null||t.tag!==6?ol(n,e.mode,r):a(t,n),t.return=e,t}function l(e,t,n,r){var i=n.type;return i===ne?(e=d(e,t,n.props.children,r,n.key),ef(e,n),e):(t=t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===de&&bd(i)===t.type)?a(t,n.props):il(n.type,n.key,n.props,null,e.mode,r),ef(t,n),t.return=e,t)}function u(e,t,n,r){return t=t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?cl(n,e.mode,r):a(t,n.children||[]),t.return=e,t}function d(e,t,n,r,i){return t=t===null||t.tag!==7?al(n,e.mode,r,i):a(t,n),t.return=e,t}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=ol(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case te:return n=il(t.type,t.key,t.props,null,e.mode,n),ef(n,t),n.return=e,n;case E:return t=cl(t,e.mode,n),t.return=e,t;case de:return t=bd(t),f(e,t,n)}if(ve(t)||ge(t))return t=al(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Ed(t),n);if(t.$$typeof===oe)return f(e,bu(e,t),n);tf(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case te:return n.key===i?l(e,t,n,r):null;case E:return n.key===i?u(e,t,n,r):null;case de:return n=bd(n),p(e,t,n,r)}if(ve(n)||ge(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Ed(n),r);if(n.$$typeof===oe)return p(e,t,bu(e,n),r);tf(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case te:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case E:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case de:return r=bd(r),m(e,t,n,r,i)}if(ve(r)||ge(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Ed(r),i);if(r.$$typeof===oe)return m(e,t,n,bu(t,r),i);tf(t,r)}return null}function h(c,l,u,d){if(typeof u==`object`&&u&&u.type===ne&&u.key===null&&u.props.ref===void 0&&(u=u.props.children),typeof u==`object`&&u){switch(u.$$typeof){case te:e:{for(var g=u.key;l!==null;){if(l.key===g){if((g=u.type)===ne){if(l.tag===7){n(c,l.sibling),d=a(l,u.props.children),ef(d,u),d.return=c,c=d;break e}}else if(l.elementType===g||typeof g==`object`&&g&&g.$$typeof===de&&bd(g)===l.type){n(c,l.sibling),d=a(l,u.props),ef(d,u),d.return=c,c=d;break e}n(c,l);break}t(c,l),l=l.sibling}d=u.type===ne?al(u.props.children,c.mode,d,u.key):il(u.type,u.key,u.props,null,c.mode,d),ef(d,u),d.return=c,c=d}return s(c);case E:e:{for(g=u.key;l!==null;){if(l.key===g){if(l.tag===4&&l.stateNode.containerInfo===u.containerInfo&&l.stateNode.implementation===u.implementation){n(c,l.sibling),d=a(l,u.children||[]),d.return=c,c=d;break e}n(c,l);break}t(c,l),l=l.sibling}d=cl(u,c.mode,d),d.return=c,c=d}return s(c);case de:return u=bd(u),h(c,l,u,d)}if(ve(u))return function(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),R&&bl(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return R&&bl(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),R&&bl(i,h),l}(c,l,u,d);if(ge(u)){if(typeof(g=ge(u))!=`function`)throw Error(i(150));return u=g.call(u),function(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),R&&bl(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(a,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return R&&bl(a,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,a,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),R&&bl(a,g),u}(c,l,u,d)}if(typeof u.then==`function`)return h(c,l,Ed(u),d);if(u.$$typeof===oe)return h(c,l,bu(c,u),d);tf(c,u)}return typeof u==`string`&&u!==``||typeof u==`number`||typeof u==`bigint`?(u=``+u,l!==null&&l.tag===6?(n(c,l.sibling),d=a(l,u)):(n(c,l),d=ol(u,c.mode,d)),d.return=c,c=d,s(c)):n(c,l)}return function(e,t,n,r){try{Td=0;var i=h(e,t,n,r);return wd=null,i}catch(t){if(t===md||t===gd)throw t;var a=el(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var rf=nf(!0),af=nf(!1),of=!1;function sf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function cf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function lf(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function uf(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=wc(e),Cc(e,null,n),t}return bc(e,r,t,n),wc(e)}function df(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,gn(e,n)}}function ff(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var pf=!1;function mf(){if(pf){var e=od;if(e!==null)throw e}}function hf(e,t,n,r){pf=!1;var i=e.updateQueue;of=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===ad&&(pf=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=w({},d,f);break e;case 2:of=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),by|=o,e.lanes=o,e.memoizedState=d}}function gf(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function _f(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)gf(n[e],t)}var vf=Se(null),yf=Se(0);function bf(e,t){e=vy,M(yf,e),M(vf,t),vy=e|t.baseLanes}function xf(){M(yf,vy),M(vf,vf.current)}function Sf(){vy=yf.current,Ce(vf),Ce(yf)}var Cf=Se(null),wf=null;function Tf(e){var t=e.alternate;M(rp,rp.current&1),M(Cf,e),wf===null&&(t===null||vf.current!==null||t.memoizedState!==null)&&(wf=e)}function Ef(e){M(rp,rp.current),M(Cf,e),wf===null&&(wf=e)}function ep(e){e.tag===22?(M(rp,rp.current),M(Cf,e),wf===null&&(wf=e)):tp()}function tp(){M(rp,rp.current),M(Cf,Cf.current)}function np(e){Ce(Cf),wf===e&&(wf=null),Ce(rp)}var rp=Se(0);function ip(e,t){M(Cf,Cf.current),M(rp,t)}function ap(e){Ce(rp),Ce(Cf),wf===e&&(wf=null)}function op(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||c8(n)||l8(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var sp=0,z=null,B=null,cp=null,lp=!1,up=!1,dp=!1,fp=0,pp=0,mp=null,hp=0;function V(){throw Error(i(321))}function gp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ls(e[n],t[n]))return!1;return!0}function _p(e,t,n,r,i,a){return sp=a,z=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,A.H=e===null||e.memoizedState===null?og:sg,dp=!1,a=n(r,i),dp=!1,up&&(a=yp(t,n,r,i)),vp(e),a}function vp(e){A.H=ag;var t=B!==null&&B.next!==null;if(sp=0,cp=B=z=null,lp=!1,pp=0,mp=null,t)throw Error(i(300));e===null||wg||(e=e.dependencies)!==null&&_u(e)&&(wg=!0)}function yp(e,t,n,r){z=e;var a=0;do{if(up&&(mp=null),pp=0,up=!1,25<=a)throw Error(i(301));if(a+=1,cp=B=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}A.H=cg,o=t(n,r)}while(up);return o}function bp(){var e=A.H,t=e.useState()[0];return t=typeof t.then==`function`?em(t):t,e=e.useState()[0],(B===null?null:B.memoizedState)!==e&&(z.flags|=1024),t}function xp(){var e=fp!==0;return fp=0,e}function Sp(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Cp(e){if(lp){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}lp=!1}sp=0,cp=B=z=null,up=!1,pp=fp=0,mp=null}function wp(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cp===null?z.memoizedState=cp=e:cp=cp.next=e,cp}function Tp(){if(B===null){var e=z.alternate;e=e===null?null:e.memoizedState}else e=B.next;var t=cp===null?z.memoizedState:cp.next;if(t!==null)cp=t,B=e;else{if(e===null)throw z.alternate===null?Error(i(467)):Error(i(310));B=e,e={memoizedState:B.memoizedState,baseState:B.baseState,baseQueue:B.baseQueue,queue:B.queue,next:null},cp===null?z.memoizedState=cp=e:cp=cp.next=e}return cp}function Ep(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function em(e){var t=pp;return pp+=1,mp===null&&(mp=[]),e=yd(mp,e,t),t=z,(cp===null?t.memoizedState:cp.next)===null&&(t=t.alternate,A.H=t===null||t.memoizedState===null?og:sg),e}function tm(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return em(e);if(e.$$typeof===me)return;if(e.$$typeof===oe)return yu(e)}throw Error(i(438,String(e)))}function nm(e){var t=null,n=z.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=z.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=Ep(),z.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=pe;return t.index++,n}function rm(e,t){return typeof t==`function`?t(e):t}function im(e){return am(Tp(),B,e)}function am(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(sp&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ad&&(d=!0);else if((sp&p)===p){u=u.next,p===ad&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,z.lanes|=p,by|=p;f=u.action,dp&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,z.lanes|=f,by|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!ls(o,e.memoizedState)&&(wg=!0,d&&(n=od)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function om(e){var t=Tp(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);ls(o,t.memoizedState)||(wg=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function sm(e,t,n){var r=z,a=Tp(),o=R;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!ls((B||a).memoizedState,n);if(s&&(a.memoizedState=n,wg=!0),a=a.queue,ah(um.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||cp!==null&&!!(cp.memoizedState.tag&1),eh(e?9:8,{destroy:void 0},lm.bind(null,r,a,n,t),null),e){if(r.flags|=2048,K===null)throw Error(i(349));o||sp&127||cm(r,t,n)}return n}function cm(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=z.updateQueue)===null?(t=Ep(),z.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function lm(e,t,n,r){t.value=n,t.getSnapshot=r,dm(t)&&fm(e)}function um(e,t,n){return n(function(){dm(t)&&fm(e)})}function dm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ls(e,n)}catch{return!0}}function fm(e){var t=Sc(e,2);t!==null&&b2(t,e,2)}function pm(e){var t=wp();if(typeof e==`function`){var n=e;if(e=n(),dp){P(!0);try{n()}finally{P(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:rm,lastRenderedState:e},t}function mm(e,t,n,r){return e.baseState=n,am(e,B,typeof r==`function`?r:rm)}function hm(e,t,n,r,a){if(ng(e))throw Error(i(485));if((e=t.action)!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};A.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,gm(t,o)):(o.next=n.next,t.pending=n.next=o)}}function gm(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=A.T,o={};o.types=a===null?null:a.types,A.T=o;try{var s=n(i,r),c=A.S;c!==null&&c(o,s),_m(e,t,s)}catch(n){ym(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),A.T=a}}else try{a=n(i,r),_m(e,t,a)}catch(n){ym(e,t,n)}}function _m(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){vm(e,t,n)},function(n){return ym(e,t,n)}):vm(e,t,n)}function vm(e,t,n){t.status=`fulfilled`,t.value=n,bm(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,gm(e,n)))}function ym(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,bm(t),t=t.next;while(t!==r)}e.action=null}function bm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function xm(e,t){return t}function Sm(e,t){if(R){var n=K.formState;if(n!==null){e:{var r=z;if(R){if(L){t:{for(var i=L,a=eu;i.nodeType!==8;)if(!a||(i=d8(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){L=d8(i.nextSibling),r=i.data===`F!`;break e}}nu(r)}r=!1}r&&(t=n[0])}}return n=wp(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xm,lastRenderedState:t},n.queue=r,n=Eh.bind(null,z,r),r.dispatch=n,r=pm(!1),a=tg.bind(null,z,!1,r.queue),r=wp(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=hm.bind(null,z,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Cm(e){return wm(Tp(),B,e)}function wm(e,t,n){if(t=am(e,t,xm)[0],e=im(rm)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=em(t)}catch(e){throw e===md?gd:e}else r=t;t=Tp();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(z.flags|=2048,eh(9,{destroy:void 0},Tm.bind(null,i,n),null)),[r,a,e]}function Tm(e,t){e.action=t}function Em(e){var t=Tp(),n=B;if(n!==null)return wm(t,n,e);Tp(),t=t.memoizedState,n=Tp();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function eh(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=z.updateQueue)===null&&(t=Ep(),z.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function th(){return Tp().memoizedState}function nh(e,t,n,r){var i=wp();z.flags|=e,i.memoizedState=eh(1|t,{destroy:void 0},n,r===void 0?null:r)}function rh(e,t,n,r){var i=Tp();r=r===void 0?null:r;var a=i.memoizedState.inst;B!==null&&r!==null&&gp(r,B.memoizedState.deps)?i.memoizedState=eh(t,a,n,r):(z.flags|=e,i.memoizedState=eh(1|t,a,n,r))}function ih(e,t){nh(8390656,8,e,t)}function ah(e,t){rh(2048,8,e,t)}function oh(e){var t=Tp().memoizedState;return function(e){z.flags|=4;var t=z.updateQueue;if(t===null)t=Ep(),z.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function sh(e,t){return rh(4,2,e,t)}function ch(e,t){return rh(4,4,e,t)}function lh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function uh(e,t,n){n=n==null?null:n.concat([e]),rh(4,4,lh.bind(null,t,e),n)}function dh(){}function fh(e,t){var n=Tp();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&gp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ph(e,t){var n=Tp();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&gp(t,r[1]))return r[0];if(r=e(),dp){P(!0);try{e()}finally{P(!1)}}return n.memoizedState=[r,t],r}function mh(e,t,n){return n===void 0||sp&0x40000000&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=v2(),z.lanes|=e,by|=e,n)}function hh(e,t,n,r){return ls(n,t)?n:vf.current===null?!(sp&106)||sp&0x40000000&&!(J&261930)?(wg=!0,e.memoizedState=n):(e=v2(),z.lanes|=e,by|=e,t):(e=mh(e,n,r),ls(e,t)||(wg=!0),e)}function gh(e,t,n,r,i){var a=j.p;j.p=a!==0&&8>a?a:8;var o=A.T,s={};s.types=o===null?null:o.types,A.T=s,tg(e,!1,t,n);try{var c=i(),l=A.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?eg(e,t,cd(c,r),_2(e)):eg(e,t,r,_2(e))}catch(n){eg(e,t,{then:function(){},status:`rejected`,reason:n},_2())}finally{j.p=a,o!==null&&s.types!==null&&(o.types=s.types),A.T=o}}function _h(){}function vh(e,t,n,r){if(e.tag!==5)throw Error(i(476));gh(e,yh(e).queue,t,ye,n===null?_h:function(){return bh(e),n(r)})}function yh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ye,baseState:ye,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:rm,lastRenderedState:ye},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:rm,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function bh(e){var t=yh(e);t.next===null&&(t=e.alternate.memoizedState),eg(e,t.next.queue,{},_2())}function xh(){return yu(Cx)}function Sh(){return Tp().memoizedState}function Ch(){return Tp().memoizedState}function wh(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=_2();e=lf(n);var r=uf(t,e,n);r!==null&&(b2(r,t,n),df(r,t,n)),t={cache:Eu()},e.payload=t;return}t=t.return}}function Th(e,t,n){var r=_2();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ng(e)?rg(t,n):(n=xc(e,t,n,r))!==null&&(b2(n,e,r),ig(n,t,r))}function Eh(e,t,n){eg(e,t,n,_2())}function eg(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(ng(e))rg(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,ls(s,o))return bc(e,t,i,0),K===null&&yc(),!1}catch{}if((n=xc(e,t,i,r))!==null)return b2(n,e,r),ig(n,t,r),!0}return!1}function tg(e,t,n,r){if(r={lane:2,revertLane:h3(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},ng(e)){if(t)throw Error(i(479))}else(t=xc(e,n,r,2))!==null&&b2(t,e,2)}function ng(e){var t=e.alternate;return e===z||t!==null&&t===z}function rg(e,t){up=lp=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ig(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,gn(e,n)}}var ag={readContext:yu,use:tm,useCallback:V,useContext:V,useEffect:V,useImperativeHandle:V,useLayoutEffect:V,useInsertionEffect:V,useMemo:V,useReducer:V,useRef:V,useState:V,useDebugValue:V,useDeferredValue:V,useTransition:V,useSyncExternalStore:V,useId:V,useHostTransitionStatus:V,useFormState:V,useActionState:V,useOptimistic:V,useMemoCache:V,useCacheRefresh:V,useEffectEvent:V},og={readContext:yu,use:tm,useCallback:function(e,t){return wp().memoizedState=[e,t===void 0?null:t],e},useContext:yu,useEffect:ih,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),nh(4194308,4,lh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return nh(4194308,4,e,t)},useInsertionEffect:function(e,t){nh(4,2,e,t)},useMemo:function(e,t){var n=wp();t=t===void 0?null:t;var r=e();if(dp){P(!0);try{e()}finally{P(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=wp();if(n!==void 0){var i=n(t);if(dp){P(!0);try{n(t)}finally{P(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Th.bind(null,z,e),[r.memoizedState,e]},useRef:function(e){var t=wp();return e={current:e},t.memoizedState=e},useState:function(e){e=pm(e);var t=e.queue,n=Eh.bind(null,z,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:dh,useDeferredValue:function(e,t){return mh(wp(),e,t)},useTransition:function(){var e=pm(!1);return e=gh.bind(null,z,e.queue,!0,!1),wp().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=z,a=wp();if(R){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),K===null)throw Error(i(349));J&127||cm(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,ih(um.bind(null,r,o,e),[e]),r.flags|=2048,eh(9,{destroy:void 0},lm.bind(null,r,o,n,t),null),n},useId:function(){var e=wp(),t=K.identifierPrefix;if(R){var n=yl,r=vl;n=(r&~(1<<32-en(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=fp++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=hp++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:xh,useFormState:Sm,useActionState:Sm,useOptimistic:function(e){var t=wp();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=tg.bind(null,z,!0,n),n.dispatch=t,[e,t]},useMemoCache:nm,useCacheRefresh:function(){return wp().memoizedState=wh.bind(null,z)},useEffectEvent:function(e){var t=wp(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},sg={readContext:yu,use:tm,useCallback:fh,useContext:yu,useEffect:ah,useImperativeHandle:uh,useInsertionEffect:sh,useLayoutEffect:ch,useMemo:ph,useReducer:im,useRef:th,useState:function(){return im(rm)},useDebugValue:dh,useDeferredValue:function(e,t){return hh(Tp(),B.memoizedState,e,t)},useTransition:function(){var e=im(rm)[0],t=Tp().memoizedState;return[typeof e==`boolean`?e:em(e),t]},useSyncExternalStore:sm,useId:Sh,useHostTransitionStatus:xh,useFormState:Cm,useActionState:Cm,useOptimistic:function(e,t){return mm(Tp(),B,e,t)},useMemoCache:nm,useCacheRefresh:Ch,useEffectEvent:oh},cg={readContext:yu,use:tm,useCallback:fh,useContext:yu,useEffect:ah,useImperativeHandle:uh,useInsertionEffect:sh,useLayoutEffect:ch,useMemo:ph,useReducer:om,useRef:th,useState:function(){return om(rm)},useDebugValue:dh,useDeferredValue:function(e,t){var n=Tp();return B===null?mh(n,e,t):hh(n,B.memoizedState,e,t)},useTransition:function(){var e=om(rm)[0],t=Tp().memoizedState;return[typeof e==`boolean`?e:em(e),t]},useSyncExternalStore:sm,useId:Sh,useHostTransitionStatus:xh,useFormState:Em,useActionState:Em,useOptimistic:function(e,t){var n=Tp();return B===null?(n.baseState=e,[e,n.queue.dispatch]):mm(n,B,e,t)},useMemoCache:nm,useCacheRefresh:Ch,useEffectEvent:oh};function lg(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:w({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ug={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=_2(),i=lf(r);i.payload=t,n!=null&&(i.callback=n),(t=uf(e,i,r))!==null&&(b2(t,e,r),df(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=_2(),i=lf(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=uf(e,i,r))!==null&&(b2(t,e,r),df(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=_2(),r=lf(n);r.tag=2,t!=null&&(r.callback=t),(t=uf(e,r,n))!==null&&(b2(t,e,n),df(t,e,n))}};function dg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!us(n,r)||!us(i,a):!0}function fg(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ug.enqueueReplaceState(t,t.state,null)}function pg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=w({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function mg(e){hc(e)}function hg(e){console.error(e)}function gg(e){hc(e)}function _g(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function vg(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function yg(e,t,n){return n=lf(n),n.tag=3,n.payload={element:null},n.callback=function(){_g(e,t)},n}function bg(e){return e=lf(e),e.tag=3,e}function xg(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){vg(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){vg(t,n,r),typeof i!=`function`&&(a2===null?a2=new Set([this]):a2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Sg(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&gu(t,n,a,!0),(n=Cf.current)!==null){switch(n.tag){case 31:case 13:case 19:return wf===null?a4():n.alternate===null&&yy===0&&(yy=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===_d?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),w4(e,r,a)),!1;case 22:return n.flags|=65536,r===_d?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),w4(e,r,a)),!1}throw Error(i(435,n.tag))}return w4(e,r,a),a4(),!1}if(R)return(t=Cf.current)===null?(r!==tu&&(t=Error(i(423),{cause:r}),cu(ul(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=ul(r,n),a=yg(e.stateNode,r,a),ff(e,a),yy!==4&&(yy=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==tu&&(e=Error(i(422),{cause:r}),cu(ul(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=ul(o,n),Ty===null?Ty=[o]:Ty.push(o),yy!==4&&(yy=2),t===null)return!0;r=ul(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=yg(n.stateNode,r,e),ff(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(a2===null||!a2.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=bg(a),xg(a,e,n,r),ff(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Cg=Error(i(461)),wg=!1;function Tg(e,t,n,r){t.child=e===null?af(t,null,n,r):rf(t,e.child,n,r)}function Eg(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return vu(t),r=_p(e,t,n,o,a,i),s=xp(),e!==null&&!wg?(Sp(e,t,i),E_(e,t,i)):(R&&s&&Sl(t),t.flags|=1,Tg(e,t,r,i),t.child)}function e_(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!tl(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,t_(e,t,a,r,i)):(e=il(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!e1(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?us:n,n(o,r)&&e.ref===t.ref)return E_(e,t,i)}return t.flags|=1,e=nl(a,r),e.ref=t.ref,e.return=t,t.child=e}function t_(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(us(a,r)&&e.ref===t.ref){if(wg=!1,t.pendingProps=r=a,e1(e,i))e.flags&131072&&(wg=!0);else return t.lanes=e.lanes,E_(e,t,i)}}return l_(e,t,n,r,i)}function n_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return i_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&fd(t,a===null?null:a.cachePool),a===null?xf():bf(t,a),ep(t);else return r=t.lanes=536870912,i_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&fd(t,null),xf(),tp()):(fd(t,a.cachePool),bf(t,a),tp(),t.memoizedState=null);return Tg(e,t,i,n),t.child}function r_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function i_(e,t,n,r,i){var a=dd();return a=a===null?null:{parent:Tu._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&fd(t,null),xf(),ep(t),e!==null&&gu(e,t,r,!0),t.childLanes=i,null}function a_(e,t){return t=v_({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function o_(e,t,n){return rf(t,e.child,null,n),e=a_(t,t.pendingProps),e.flags|=2,np(t),t.memoizedState=null,e}function s_(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(R){if(r.mode===`hidden`)return e=a_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},r_(null,e);if(Ef(t),(e=L)?(e=s8(e,eu),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:_l===null?null:{id:vl,overflow:yl},retryLane:536870912,hydrationErrors:null},n=sl(e),n.return=t,t.child=n,Tl=t,L=null)):e=null,e===null)throw nu(t);return t.lanes=536870912,null}return a_(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Ef(t),a){if(t.flags&256)t.flags&=-257,t=o_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(wg||gu(e,t,n,!1),a=(n&e.childLanes)!==0,wg||a){if(vf.current===null){if((r=K)!==null&&(s=_n(r,n))!==0&&s!==o.retryLane)throw o.retryLane=s,Sc(e,s),b2(r,e,s),Cg;a4()}t=o_(e,t,n)}else e=o.treeContext,L=d8(s.nextSibling),Tl=t,R=!0,El=null,eu=!1,e!==null&&wl(t,e),t=a_(t,r),t.flags|=0x8001000;return t}return e=nl(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function c_(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function l_(e,t,n,r,i){return vu(t),n=_p(e,t,n,r,void 0,i),r=xp(),e!==null&&!wg?(Sp(e,t,i),E_(e,t,i)):(R&&r&&Sl(t),t.flags|=1,Tg(e,t,n,i),t.child)}function u_(e,t,n,r,i,a){return vu(t),t.updateQueue=null,n=yp(t,r,n,i),vp(e),r=xp(),e!==null&&!wg?(Sp(e,t,a),E_(e,t,a)):(R&&r&&Sl(t),t.flags|=1,Tg(e,t,n,a),t.child)}function d_(e,t,n,r,i){if(vu(t),t.stateNode===null){var a=Tc,o=n.contextType;typeof o==`object`&&o&&(a=yu(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=ug,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},sf(t),o=n.contextType,a.context=typeof o==`object`&&o?yu(o):Tc,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(lg(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&ug.enqueueReplaceState(a,a.state,null),hf(t,r,a,i),mf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=pg(n,s);a.props=c;var l=a.context,u=n.contextType;o=Tc,typeof u==`object`&&u&&(o=yu(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&fg(t,a,r,o),of=!1;var f=t.memoizedState;a.state=f,hf(t,r,a,i),mf(),l=t.memoizedState,s||f!==l||of?(typeof d==`function`&&(lg(t,n,d,r),l=t.memoizedState),(c=of||dg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,cf(e,t),o=t.memoizedProps,u=pg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Tc,typeof l==`object`&&l&&(c=yu(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&fg(t,a,r,c),of=!1,f=t.memoizedState,a.state=f,hf(t,r,a,i),mf();var p=t.memoizedState;o!==d||f!==p||of||e!==null&&e.dependencies!==null&&_u(e.dependencies)?(typeof s==`function`&&(lg(t,n,s,r),p=t.memoizedState),(u=of||dg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&_u(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,c_(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=rf(t,e.child,null,i),t.child=rf(t,null,n,i)):Tg(e,t,n,i),t.memoizedState=a.state,e=t.child):e=E_(e,t,i),e}function f_(e,t,n,r){return ou(),t.flags|=256,Tg(e,t,n,r),t.child}var p_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function m_(e){return{baseLanes:e,cachePool:pd()}}function h_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Cy),e}function g_(e,t,n){var r=t.pendingProps,a=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(rp.current&2)),s&&(a=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(R){if(a?Tf(t):tp(),(e=L)?(e=s8(e,eu),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:_l===null?null:{id:vl,overflow:yl},retryLane:536870912,hydrationErrors:null},n=sl(e),n.return=t,t.child=n,Tl=t,L=null)):e=null,e===null)throw nu(t);return t.lanes=l8(e)?32:536870912,null}return o=r.children,r=r.fallback,a?(tp(),a=t.mode,o=v_({mode:`hidden`,children:o},a),r=al(r,a,n,null),o.return=t,r.return=t,o.sibling=r,t.child=o,r=t.child,r.memoizedState=m_(n),r.childLanes=h_(e,s,n),t.memoizedState=p_,r_(null,r)):(Tf(t),__(t,o))}var c=e.memoizedState;if(c!==null){var l=c.dehydrated;if(l!==null)return function(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Tf(t),t.flags&=-257,y_(e,t,c)):t.memoizedState===null?(tp(),o=a.fallback,s=t.mode,a=v_({mode:`visible`,children:a.children},s),o=al(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,rf(t,e.child,null,c),a=t.child,a.memoizedState=m_(c),a.childLanes=h_(e,r,c),t.memoizedState=p_,r_(null,a)):(tp(),t.child=e.child,t.flags|=128,null);if(Tf(t),l8(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,cu({value:a,source:null,stack:null})),y_(e,t,c)}if(wg||gu(e,t,c,!1),r=(c&e.childLanes)!==0,wg||r){if(vf.current!==null)return y_(e,t,c);if((r=K)!==null&&(a=_n(r,c))!==0&&a!==s.retryLane)throw s.retryLane=a,Sc(e,a),b2(r,e,a),Cg;return c8(o)||a4(),y_(e,t,c)}return c8(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,L=d8(o.nextSibling),Tl=t,R=!0,El=null,eu=!1,e!==null&&wl(t,e),t=__(t,a.children),t.flags|=0x8001000,t)}(e,t,o,s,r,l,c,n)}return a?(tp(),a=r.fallback,o=t.mode,c=e.child,l=c.sibling,r=nl(c,{mode:`hidden`,children:r.children}),r.subtreeFlags=c.subtreeFlags&0x47f00000,l===null?(a=al(a,o,n,null),a.flags|=2):a=nl(l,a),a.return=t,r.return=t,r.sibling=a,t.child=r,r_(null,r),r=t.child,(a=e.child.memoizedState)===null?a=m_(n):((o=a.cachePool)===null?o=pd():(c=Tu._currentValue,o=o.parent===c?o:{parent:c,pool:c}),a={baseLanes:a.baseLanes|n,cachePool:o}),r.memoizedState=a,r.childLanes=h_(e,s,n),t.memoizedState=p_,r_(e.child,r)):(Tf(t),n=e.child,e=n.sibling,n=nl(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((s=t.deletions)===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function __(e,t){return t=v_({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function v_(e,t){return e=el(22,e,null,t),e.lanes=0,e}function y_(e,t,n){return rf(t,e.child,null,n),e=__(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function b_(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),mu(e.return,t,n)}function x_(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&op(n)===null&&(t=e),e=e.sibling}return t}function S_(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function C_(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function w_(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=rp.current;if(t.flags&128)return ip(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,ip(t,o),i===`backwards`&&e!==null?(C_(e),Tg(e,t,r,n),C_(e)):Tg(e,t,r,n),r=R?ml:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&b_(e,n,t);else if(e.tag===19)b_(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=x_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,C_(t)),S_(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&op(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}S_(t,!0,n,null,a,r);break;case`together`:S_(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=x_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),S_(t,!1,i,n,a,r)}return t.child}function T_(e,t,n){var r=t.pendingProps;return fu(t,t.type,r.value),Tg(e,t,r.children,n),t.child}function E_(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),by|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(gu(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=nl(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=nl(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function e1(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&_u(e))}function t1(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)wg=!0;else{if(!e1(e,n)&&!(t.flags&128))return wg=!1,function(e,t,n){switch(t.tag){case 3:tt(t,t.stateNode.containerInfo),fu(t,Tu,e.memoizedState.cache),ou();break;case 27:case 5:rt(t);break;case 4:tt(t,t.stateNode.containerInfo);break;case 10:fu(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Ef(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Tf(t),t.flags|=128,null;r=gu(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?g_(e,t,n):(Tf(t),(e=E_(e,t,n))===null?null:e.sibling)}Tf(t);break;case 19:if(t.flags&128)return w_(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(gu(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return w_(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ip(t,rp.current),r)break;return null;case 22:return t.lanes=0,n_(e,t,n,t.pendingProps);case 24:fu(t,Tu,e.memoizedState.cache)}return E_(e,t,n)}(e,t,n);wg=!!(e.flags&131072)}}else wg=!1,R&&t.flags&1048576&&xl(t,ml,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=bd(t.elementType),t.type=e,typeof e==`function`)tl(e)?(r=pg(e,r),t.tag=1,t=d_(null,t,e,r,n)):(t.tag=0,t=l_(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===se){t.tag=11,t=Eg(null,t,e,r,n);break e}if(a===ue){t.tag=14,t=e_(null,t,e,r,n);break e}if(a===oe){t.tag=10,t.type=e,t=T_(null,t,n);break e}}throw t=k(e)||e,Error(i(306,t,``))}}return t;case 0:return l_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=pg(r,t.pendingProps),d_(e,t,r,a,n);case 3:e:{if(tt(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,cf(e,t),hf(t,r,null,n);var s=t.memoizedState;if(r=s.cache,fu(t,Tu,r),r!==o.cache&&hu(t,[Tu],n,!0),mf(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=f_(e,t,r,n);break e}if(r!==a){a=ul(Error(i(424)),t),cu(a),t=f_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,L=d8(e.firstChild),Tl=t,R=!0,El=null,eu=!0,n=af(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ou(),r===a){t=E_(e,t,n);break e}Tg(e,t,r,n)}t=t.child}return t;case 26:return c_(e,t),e===null?(n=w8(t.type,null,t.pendingProps,null))?t.memoizedState=n:R||(t.stateNode=v6(t.type,t.pendingProps,Ee.current,t)):t.memoizedState=w8(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return rt(t),e===null&&R&&(r=t.stateNode=h8(t.type,t.pendingProps,Ee.current),Tl=t,eu=!0,a=L,eb(t.type)?(f8=a,L=d8(r.firstChild)):L=a),Tg(e,t,t.pendingProps.children,n),c_(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&R&&((a=r=L)&&((r=a8(r,t.type,t.pendingProps,eu))===null?a=!1:(t.stateNode=r,Tl=t,L=d8(r.firstChild),eu=!1,a=!0)),a||nu(t)),rt(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,y6(a,o)?r=null:s!==null&&y6(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=_p(e,t,bp,null,null,n),Cx._currentValue=a),c_(e,t),Tg(e,t,r,n),t.child;case 6:return e===null&&R&&((e=n=L)&&((n=o8(n,t.pendingProps,eu))===null?e=!1:(t.stateNode=n,Tl=t,L=null,e=!0)),e||nu(t)),null;case 13:return g_(e,t,n);case 4:return tt(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=rf(t,null,r,n):Tg(e,t,r,n),t.child;case 11:return Eg(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,c_(e,t),Tg(e,t,r,n),t.child;case 8:case 12:return Tg(e,t,t.pendingProps.children,n),t.child;case 10:return T_(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,vu(t),a=yu(a),r=r(a),t.flags|=1,Tg(e,t,r,n),t.child;case 14:return e_(e,t,t.type,t.pendingProps,n);case 15:return t_(e,t,t.type,t.pendingProps,n);case 19:return w_(e,t,n);case 31:return s_(e,t,n);case 22:return n_(e,t,n,t.pendingProps);case 24:return vu(t),r=yu(Tu),e===null?((a=dd())===null&&(a=K,o=Eu(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},sf(t),fu(t,Tu,a)):((e.lanes&n)!==0&&(cf(e,t),hf(t,null,null,n),mf()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,fu(t,Tu,r),r!==a.cache&&hu(t,[Tu],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),fu(t,Tu,r))),Tg(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:R&&Sl(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:c_(e,t),Tg(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function n1(e){e.flags|=4}function r1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?dx(t,r):dx(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(n4())e.flags|=8192;else throw xd=_d,hd}}else e.flags&=-16777217}function i1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!fx(t)){if(n4())e.flags|=8192;else throw xd=_d,hd}}function a1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:fn(),e.lanes|=t,wy|=t)}function o1(e,t){if(!R)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function H(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function s1(e,t,n){var r=t.pendingProps;switch(Cl(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return H(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),pu(Tu),nt(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(au(t)?n1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,su())),H(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(n1(t),o===null?(H(t),r1(t,a,null,r,n)):(H(t),i1(t,o))):o?o===e.memoizedState?(H(t),t.flags&=-16777217):(n1(t),H(t),i1(t,o)):((e=e.memoizedProps)!==r&&n1(t),H(t),r1(t,a,e,r,n)),null;case 27:if(it(t),n=Ee.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&n1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),t.subtreeFlags&=-33554433,null}e=we.current,au(t)?ru(t,e):(e=h8(a,r,n),t.stateNode=e,n1(t))}return H(t),t.subtreeFlags&=-33554433,null;case 5:if(it(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&n1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),t.subtreeFlags&=-33554433,null}if(o=we.current,au(t))ru(t,o);else{var s=h6(Ee.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Cn]=t,o[wn]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,l6(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&n1(t)}}return H(t),t.subtreeFlags&=-33554433,r1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&n1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Ee.current,au(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(a=Tl)!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Cn]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||s6(e.nodeValue,n)))||nu(t,!0)}else e=h6(e).createTextNode(r),e[Cn]=t,t.stateNode=e}return H(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=au(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(557));e[Cn]=t}else ou(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),e=!1}else n=su(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(np(t),t):(np(t),null);if(t.flags&128)throw Error(i(558))}return H(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=au(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,!(a=a===null?null:a.dehydrated))throw Error(i(317));a[Cn]=t}else ou(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),a=!1}else a=su(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(np(t),t):(np(t),null)}return np(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),a1(t,t.updateQueue),H(t),null);case 4:return nt(),e===null&&w3(t.stateNode.containerInfo),t.flags|=67108864,H(t),null;case 10:return pu(t.type),H(t),null;case 19:if(ap(t),(r=t.memoizedState)===null)return H(t),null;if(a=!!(t.flags&128),(o=r.rendering)===null){if(a)o1(r,!1);else{if(yy!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=op(e))!==null){for(t.flags|=128,o1(r,!1),e=o.updateQueue,t.updateQueue=e,a1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)rl(n,e),n=n.sibling;return ip(t,rp.current&1|2),R&&bl(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&_t()>r2&&(t.flags|=128,a=!0,o1(r,!1),t.lanes=4194304)}}else{if(!a){if((e=op(o))!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,a1(t,e),o1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!R)return H(t),null}else 2*_t()-r.renderingStartTime>r2&&n!==536870912&&(t.flags|=128,a=!0,o1(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):((e=r.last)===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=_t(),e.sibling=null,o=rp.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||R?ip(t,o):(n=o,M(Cf,t),M(rp,n),wf===null&&(wf=t)),R&&bl(t,r.treeForkCount),e}return H(t),null;case 22:case 23:return np(t),Sf(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(H(t),t.subtreeFlags&6&&(t.flags|=8192)):H(t),(n=t.updateQueue)!==null&&a1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Ce(ud),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),pu(Tu),H(t),null;case 25:return null;case 30:return t.flags|=33554432,H(t),null}throw Error(i(156,t.tag))}function c1(e,t){switch(Cl(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return pu(Tu),nt(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return it(t),null;case 31:if(t.memoizedState!==null){if(np(t),t.alternate===null)throw Error(i(340));ou()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(np(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ou()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return ap(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return nt(),null;case 10:return pu(t.type),null;case 22:case 23:return np(t),Sf(),e!==null&&Ce(ud),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return pu(Tu),null;default:return null}}function l1(e,t){switch(Cl(t),t.tag){case 3:pu(Tu),nt();break;case 26:case 27:case 5:it(t);break;case 4:nt();break;case 31:t.memoizedState!==null&&np(t);break;case 13:np(t);break;case 19:ap(t);break;case 10:pu(t.type);break;case 22:case 23:np(t),Sf(),e!==null&&Ce(ud);break;case 24:pu(Tu)}}function u1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function d1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function f1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{_f(t,n)}catch(t){Z(e,e.return,t)}}}function p1(e,t,n){n.props=pg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function m1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=fc(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=db(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new fb(e);u(e.child,!1,e8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function h1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function g1(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)n8(e.stateNode,t[n])}function _1(e){for(var t=e.return;t!==null&&(b1(t)&&n8(e.stateNode,t.stateNode),!y1(t));)t=t.return}function v1(e){for(var t=e.return;t!==null&&(b1(t)&&r8(e.stateNode,t.stateNode),!y1(t));)t=t.return}function y1(e){return e.tag===5||e.tag===3||e.tag===27}function b1(e){return e&&e.tag===7&&e.stateNode!==null}function x1(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function S1(e,t,n){try{var r=e.stateNode;d6(r,e.type,n,t),r[wn]=t}catch(t){Z(e,e.return,t)}}function C1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&eb(e.type)||e.tag===4}function w1(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||C1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&eb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function T1(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=hi)),g1(e,r),I=!0;else if(i!==4&&(i===27&&(g1(e,r),r=null,eb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(T1(e,t,n,r),e=e.sibling;e!==null;)T1(e,t,n,r),e=e.sibling}function E1(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),g1(e,r),I=!0;else if(i!==4&&(i===27&&(g1(e,r),r=null,eb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(E1(e,t,n,r),e=e.sibling;e!==null;)E1(e,t,n,r),e=e.sibling}function e0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);l6(t,r,n),t[Cn]=e,t[wn]=n}catch(t){Z(e,e.return,t)}}var t0=!1,n0=null;function r0(e){(e.tag===30||e.subtreeFlags&33554432)&&(t0=!0)}var i0=null;function a0(){var e=i0;return i0=null,e}var o0=0;function s0(e,t,n,r,i){return o0=0,c0(e.child,t,n,r,i)}function c0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=ob(o);r.push(s),s.view&&(a=!0)}else a||ob(o).view&&(a=!0);t0=!0,rb(o,o0===0?t:t+`_`+o0,n),o0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||c0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function l0(e,t){for(;e!==null;)e.tag===5?ib(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||l0(e.child,t),e=e.sibling}function u0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(u0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;(t=mc(t.default,t.share))!==`none`&&(s0(e,n,t,null,!1)||l0(e.child,!1))}e=e.sibling}}function d0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=fc(r,n),a=mc(r.default,n.paired?r.share:r.enter);a===`none`?u0(e):s0(e,i,a,null,!1)?(u0(e),n.paired||t||y2(e,r.onEnter)):l0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)d0(e,t),e=e.sibling;else u0(e)}function f0(e){if(n0!==null&&n0.size!==0){var t=n0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=mc(n.default,n.share);if(a!==`none`&&(s0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,y2(e,n.onShare)):l0(e.child,!1)),t.delete(r),t.size===0)break}}}f0(e)}e=e.sibling}}}function p0(e){if(e.tag===30){var t=e.memoizedProps,n=fc(t,e.stateNode),r=n0===null?void 0:n0.get(n),i=mc(t.default,r===void 0?t.exit:t.share);i!==`none`&&(s0(e,n,i,null,!1)?r===void 0?y2(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,n0.delete(n),y2(e,t.onShare)):l0(e.child,!1)),n0!==null&&f0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)p0(e),e=e.sibling;else n0!==null&&f0(e)}function m0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=fc(t,e.stateNode);t=mc(t.default,t.update),e.flags&=-5,t!==`none`&&s0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&m0(e);e=e.sibling}}function h0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,l0(e.child,!1))}h0(e)}e=e.sibling}}function g0(e){if(e.tag===30)e.stateNode.paired=null,l0(e.child,!1),h0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)g0(e),e=e.sibling;else h0(e)}function _0(e){for(e=e.child;e!==null;)e.tag===30?l0(e.child,!1):e.subtreeFlags&33554432&&_0(e),e=e.sibling}function v0(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&o0<a.length){var l=a[o0],u=ob(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&rb(c,o0===0?n:n+`_`+o0,i),s&&e.flags&4||(i0===null&&(i0=[]),i0.push(c,o0===0?r:r+`_`+o0,t.memoizedProps)),o0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:v0(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function y0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=fc(n,r),a=mc(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;o0=0,i=v0(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||y2(e,n.onUpdate))}else e.subtreeFlags&33554432&&y0(e,t);e=e.sibling}}var b0=!1,U=!1,x0=!1,S0=!1,C0=typeof WeakSet==`function`?WeakSet:Set,w0=null,T0=!1,E0=!1,ev=!1,tv=!1;function nv(e,t,n){if(e=e.containerInfo,p6=r5,e=hs(e),gs(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(m6={focusedElem:e,selectionRange:r},r5=!1,n=(n&335544064)===n,w0=t,t=n?9270:1024;w0!==null;){if(e=w0,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&p0(r[a]);if(e.alternate===null&&e.flags&2)n&&r0(e),rv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&p0(r),rv(n);continue}if(r!==null&&r.memoizedState!==null){n&&r0(e),rv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,w0=r):(n&&m0(e),rv(n))}}n0=null}function rv(e){for(;w0!==null;){var t=w0,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=pg(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)i8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:i8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=fc(r.memoizedProps,r.stateNode),a=t.memoizedProps,(a=mc(a.default,a.update))!==`none`&&s0(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if((r=t.sibling)!==null){r.return=t.return,w0=r;break}w0=t.return}}function iv(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Sv(e,n),r&4&&u1(5,n);break;case 1:if(Sv(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=pg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&f1(n),r&512&&m1(n,n.return);break;case 3:if(Sv(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{_f(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&e0(n);case 26:case 5:Sv(e,n),t===null&&r&4&&x1(n),r&512&&m1(n,n.return);break;case 12:Sv(e,n);break;case 31:Sv(e,n),r&4&&fv(e,n);break;case 13:Sv(e,n),r&4&&pv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=e3.bind(null,n),u8(e,n));break;case 22:if(!(r=n.memoizedState!==null||b0)){var a=t!==null&&t.memoizedState!==null||U;t=b0,i=U,b0=r,(U=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),wv(e,n,r)):Sv(e,n),b0=t,U=i}break;case 30:Sv(e,n),r&512&&m1(n,n.return);break;case 7:r&512&&m1(n,n.return);default:Sv(e,n)}}function av(e,t){for(e=e.child;e!==null;)ov(e,t),e=e.sibling}function ov(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}sv(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,I=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?nb(s,!0):nb(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&av(e,t);break;default:av(e,t)}}function sv(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:ov(n,r);break e;case 22:n.memoizedState===null&&sv(n,r);break e;default:sv(n,r)}}e=e.sibling}}function cv(e){var t=e.alternate;t!==null&&(e.alternate=null,cv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&ir(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,lv=!1;function uv(e,t,n){for(n=n.child;n!==null;)dv(e,t,n),n=n.sibling}function dv(e,t,n){if(N&&typeof N.onCommitFiberUnmount==`function`)try{N.onCommitFiberUnmount(Et,n)}catch{}switch(n.tag){case 26:U||h1(n,t),uv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!U&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:U||h1(n,t),v1(n);var r=W,i=lv;eb(n.type)&&(W=n.stateNode,lv=!1),uv(e,t,n),g8(n.stateNode,n.type,n.memoizedProps),W=r,lv=i;break;case 5:U||h1(n,t),v1(n);case 6:if(n.tag===6&&v1(n),r=W,i=lv,W=null,uv(e,t,n),W=r,lv=i,W!==null){if(lv)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode),I=!0}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode),I=!0}catch(e){Z(n,t,e)}}break;case 18:W!==null&&(lv?(e=W,tb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),t7(e)):tb(W,n.stateNode));break;case 4:r=W,i=lv,W=n.stateNode.containerInfo,lv=!0,uv(e,t,n),W=r,lv=i;break;case 0:case 11:case 14:case 15:d1(2,n,t),U||d1(4,n,t),uv(e,t,n);break;case 1:U||(h1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&p1(n,t,r)),uv(e,t,n);break;case 21:uv(e,t,n);break;case 22:U=(r=U)||n.memoizedState!==null,uv(e,t,n),U=r;break;case 30:h1(n,t),uv(e,t,n);break;case 7:U||h1(n,t),uv(e,t,n);break;default:uv(e,t,n)}}function fv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{t7(e)}catch(e){Z(t,t.return,e)}}}function pv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{t7(e)}catch(e){Z(t,t.return,e)}}function mv(e,t){var n=function(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new C0),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new C0),t;default:throw Error(i(435,e.tag))}}(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=t3.bind(null,e,t);t.then(r,r)}})}function hv(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(eb(l.type)){W=l.stateNode,lv=!1;break e}break;case 5:W=l.stateNode,lv=!1;break e;case 3:case 4:W=l.stateNode.containerInfo,lv=!0;break e}l=l.return}if(W===null)throw Error(i(160));dv(s,c,o),W=null,lv=!1,(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)_v(t,e,n),t=t.sibling}var gv=null;function _v(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}hv(t,e,n),vv(e),a&4&&(d1(3,e,e.return),u1(3,e),d1(5,e,e.return));break;case 1:hv(t,e,n),vv(e),a&512&&(U||r===null||h1(r,r.return)),a&64&&b0&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(o=gv,hv(t,e,n),vv(e),a&512&&(U||r===null||h1(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(b0)e.stateNode=v6(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:(!(r=a.getElementsByTagName(`title`)[0])||r[nr]||r[Cn]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),l6(r,t,n),r[Cn]=e,lr(r),t=r;break e;case`link`:if(o=lx(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),l6(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=lx(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),l6(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Cn]=e,lr(r),t=r}e.stateNode=t}}else b0||ux(o,e.type,e.stateNode)}else e.stateNode=ix(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&S1(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode)===null||U||t.parentNode.removeChild(t):a.count--,n===null?b0||ux(o,e.type,e.stateNode):ix(o,n,e.memoizedProps))}break;case 27:hv(t,e,n),vv(e),a&512&&(U||r===null||h1(r,r.return)),r!==null&&a&4&&S1(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=x0,x0=!1,hv(t,e,n),x0=o,vv(e),a&512&&(U||r===null||h1(r,r.return)),e.flags&32){t=e.stateNode;try{si(t,``),I=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,S1(e,t,r===null?t:r.memoizedProps)),a&1024&&(S0=!0);break;case 6:if(hv(t,e,n),vv(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,I=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(I=!1,cx=null,o=gv,gv=b8(t.containerInfo),hv(t,e,n),gv=o,vv(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{t7(t.containerInfo)}catch(t){Z(e,e.return,t)}S0&&(S0=!1,yv(e)),I=!1;break;case 4:a=x0,x0=b0,r=vr(),o=gv,gv=b8(e.stateNode.containerInfo),hv(t,e,n),vv(e),gv=o,I&&E0&&(ev=!0),I=r,x0=a;break;case 12:hv(t,e,n),vv(e);break;case 31:hv(t,e,n),vv(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,mv(e,t));break;case 13:hv(t,e,n),vv(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(t2=_t()),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,mv(e,t));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=b0,l=U,u=x0;b0=c||o,x0=u||o,U=l||s,hv(t,e,n),U=l,x0=u,b0=c,vv(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||b0||U||(t=s||U,n=b0,r=U,b0=o||b0,U=t,Cv(e,2),b0=n,U=r),!o&&x0||av(e,o)),a&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,mv(e,n));break;case 19:hv(t,e,n),vv(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,mv(e,t));break;case 30:a&512&&(U||r===null||h1(r,r.return)),a=vr(),o=E0,s=(n&335544064)===n,c=e.memoizedProps,E0=s&&mc(c.default,c.update)!==`none`,hv(t,e,n),vv(e),s&&r!==null&&I&&(e.flags|=4),E0=o,I=a;break;case 21:break;case 7:a&512&&(U||r===null||h1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:hv(t,e,n),vv(e)}}function vv(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(C1(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(b1(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(y1(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;E1(e,w1(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(si(l,``),n.flags&=-33),E1(e,w1(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;T1(e,w1(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function yv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;yv(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,r5=!0,t.reset(),r5=!1),e=e.sibling}}function bv(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)xv(t,e),t=t.sibling;else y0(t,!1)}function xv(e,t){var n=e.alternate;if(n===null)d0(e,!1);else switch(e.tag){case 3:if(tv=T0=!1,a0(),bv(t,e),!T0&&!ev){if((e=i0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];ib(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),tv=!0}i0=null;break;case 5:bv(t,e);break;case 4:r=T0,T0=!1,bv(t,e),T0&&(ev=!0),T0=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?bv(t,e):d0(e,!1));break;case 30:r=T0,i=a0(),T0=!1,bv(t,e),T0&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=fc(a,o),o=fc(n.memoizedProps,o);var s=mc(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,o0=0,t=v0(e,n,t,o,s,a,!0),o0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(y2(e,e.memoizedProps.onUpdate),i0=i):i!==null&&(i.push.apply(i,i0),i0=i),T0=e.flags&32?!0:r;break;default:bv(t,e)}}function Sv(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)iv(e,t.alternate,t),t=t.sibling}function Cv(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:d1(4,n,n.return),Cv(n,r);break;case 1:h1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&p1(n,n.return,i),Cv(n,r);break;case 27:r&2&&g8(n.stateNode,n.type,n.memoizedProps);case 5:h1(n,n.return),n.tag!==5&&n.tag!==27||v1(n),Cv(n,r);break;case 6:v1(n);break;case 26:h1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||U||i.parentNode.removeChild(i),Cv(n,r);break;case 22:n.memoizedState===null&&Cv(n,r);break;case 30:h1(n,n.return),Cv(n,r);break;case 7:h1(n,n.return);default:Cv(n,r)}e=e.sibling}}function wv(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:wv(i,a,n),u1(4,a);break;case 1:if(wv(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)gf(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&f1(a),m1(a,a.return);break;case 27:n&2&&e0(a);case 5:a.tag!==5&&a.tag!==27||_1(a),wv(i,a,n),s&&r===null&&o&4&&x1(a),m1(a,a.return);break;case 6:_1(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||b0||ux(b8(c.ownerDocument),a.type,c),wv(i,a,n),s&&r===null&&o&4&&x1(a),m1(a,a.return);break;case 12:wv(i,a,n);break;case 31:wv(i,a,n),s&&o&4&&fv(i,a);break;case 13:wv(i,a,n),s&&o&4&&pv(i,a);break;case 22:a.memoizedState===null&&wv(i,a,n),m1(a,a.return);break;case 30:wv(i,a,n),m1(a,a.return);break;case 7:m1(a,a.return);default:wv(i,a,n)}t=t.sibling}}function Tv(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ed(n))}function Ev(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&ed(e))}function ey(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)ty(e,t,n,r),t=t.sibling;else i&&_0(t)}function ty(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&g0(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:ey(e,t,n,r),a&2048&&u1(9,t);break;case 1:ey(e,t,n,r);break;case 3:ey(e,t,n,r),i&&tv&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&ed(a)));break;case 12:if(a&2048){ey(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else ey(e,t,n,r);break;case 31:case 13:ey(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&g0(t),o._visibility&2?ey(e,t,n,r):(o._visibility|=2,ny(e,t,n,r,!!(t.subtreeFlags&10256)))):(i&&s!==null&&s.memoizedState===null&&g0(s),o._visibility&2?ey(e,t,n,r):ry(e,t)),a&2048&&Tv(s,t);break;case 24:ey(e,t,n,r),a&2048&&Ev(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(l0(a.child,!0),l0(t.child,!0)),ey(e,t,n,r);break;default:ey(e,t,n,r)}}function ny(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256),t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:ny(a,o,s,c,i),u1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,ny(a,o,s,c,i)):u._visibility&2?ny(a,o,s,c,i):ry(a,o),i&&l&2048&&Tv(o.alternate,o);break;case 24:ny(a,o,s,c,i),i&&l&2048&&Ev(o.alternate,o);break;default:ny(a,o,s,c,i)}t=t.sibling}}function ry(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:ry(n,r),i&2048&&Tv(r.alternate,r);break;case 24:ry(n,r),i&2048&&Ev(r.alternate,r);break;default:ry(n,r)}t=t.sibling}}var iy=8192;function ay(e,t,n){if(e.subtreeFlags&iy)for(e=e.child;e!==null;)oy(e,t,n),e=e.sibling}function oy(e,t,n){switch(e.tag){case 26:ay(e,t,n),e.flags&iy&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&mx(n,e)):hx(n,gv,e.memoizedState,e.memoizedProps));break;case 5:ay(e,t,n),e.flags&iy&&(e=e.stateNode,(t&335544128)===t&&mx(n,e));break;case 3:case 4:var r=gv;gv=b8(e.stateNode.containerInfo),ay(e,t,n),gv=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=iy,iy=16777216,ay(e,t,n),iy=r):ay(e,t,n));break;case 30:if((e.flags&iy)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,n0===null&&(n0=new Map),n0.set(r,i)}ay(e,t,n);break;default:ay(e,t,n)}}function sy(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function cy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];w0=r,dy(r,e)}sy(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ly(e),e=e.sibling}function ly(e){switch(e.tag){case 0:case 11:case 15:cy(e),e.flags&2048&&d1(9,e,e.return);break;case 3:case 12:cy(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,uy(e)):cy(e);break;default:cy(e)}}function uy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];w0=r,dy(r,e)}sy(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:d1(8,t,t.return),uy(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,uy(t));break;default:uy(t)}e=e.sibling}}function dy(e,t){for(;w0!==null;){var n=w0;switch(n.tag){case 0:case 11:case 15:d1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ed(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,w0=r;else for(n=e;w0!==null;){r=w0;var i=r.sibling,a=r.return;if(cv(r),r===n){w0=null;break}if(i!==null){i.return=a,w0=i;break}w0=a}}}var fy={getCacheForType:function(e){var t=yu(Tu),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return yu(Tu).controller.signal}},py=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,my=null,hy=!1,gy=!1,_y=!1,vy=0,yy=0,by=0,xy=0,Sy=0,Cy=0,wy=0,Ty=null,Ey=null,e2=!1,t2=0,n2=0,r2=1/0,i2=null,a2=null,X=0,o2=null,s2=null,c2=0,l2=0,u2=null,d2=null,f2=null,p2=null,m2=null,h2=0,g2=null;function _2(){return G&2&&J!==0?J&-J:A.T===null?bn():h3()}function v2(){if(Cy===0){if(!(J&536870912)||R){var e=an;!((an<<=1)&3932160)&&(an=262144),Cy=e}else Cy=536870912}return(e=Cf.current)!==null&&(e.flags|=32),Cy}function y2(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=db(fc(e.memoizedProps,n))),p2===null&&(p2=[]),p2.push(t.bind(null,r))}}function b2(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(e4(e,0),w2(e,J,Cy,!1)),mn(e,n),G&2&&e===K||(e===K&&(!(G&2)&&(xy|=n),yy===4&&w2(e,J,Cy,!1)),c3(e))}function x2(e,t,n){if(G&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||ln(e,t),a=r?function(e,t){var n=G;G|=2;var r=r4(),a=i4();K!==e||J!==t?(i2=null,r2=_t()+500,e4(e,t)):gy=ln(e,t);e:do try{if(Y!==0&&q!==null){t=q;var o=my;t:switch(Y){case 1:Y=0,my=null,d4(e,t,o,1);break;case 2:case 9:if(vd(o)){Y=0,my=null,u4(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),c3(e)},o.then(t,t);break e;case 3:Y=7;break e;case 4:Y=5;break e;case 7:vd(o)?(Y=0,my=null,u4(t)):(Y=0,my=null,d4(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?fx(s):c.stateNode.complete){Y=0,my=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,f4(u))}break t}}Y=0,my=null,d4(e,t,o,5);break;case 6:Y=0,my=null,d4(e,t,o,6);break;case 8:E2(),yy=6;break e;default:throw Error(i(462))}}c4();break}catch(t){t4(e,t)}while(1);return du=uu=null,A.H=r,A.A=a,G=n,q===null?(K=null,J=0,yc(),yy):0}(e,t):o4(e,t,!0),o=r;do{if(a===0){gy&&!r&&w2(e,t,0,!1);break}if(n=e.current.alternate,o&&!C2(n))a=o4(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=Ty;var l=c.current.memoizedState.isDehydrated;if(l&&(e4(c,s).flags|=256),(s=o4(c,s,!1))!==2&&s!==6){if(_y&&!l){c.errorRecoveryDisabledLanes|=o,xy|=o,a=4;break e}o=Ey,Ey=a,o!==null&&(Ey===null?Ey=o:Ey.push.apply(Ey,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){e4(e,0),w2(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:w2(r,t,Cy,!hy);break e;case 2:Ey=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=t2+300-_t(),10<a)){if(w2(r,t,Cy,!hy),cn(r,0,!0)!==0)break e;c2=t,r.timeoutHandle=x6(S2.bind(null,r,n,Ey,i2,e2,t,Cy,xy,wy,hy,o,`Throttled`,-0,0),a);break e}S2(r,n,Ey,i2,e2,t,Cy,xy,wy,hy,o,null,-0,0)}break}}while(1);c3(e)}function S2(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:hi},n0=null,oy(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=vx.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?t2-_t():(a&4194048)===a?n2-_t():0,(m=function(e,t){return e.stylesheets&&e.count===0&&xx(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&xx(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&gx===0&&(gx=62500*function(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&f6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&f6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&xx(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>gx?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}(d,m))!==null)?(c2=a,e.cancelPendingCommit=m(m4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),w2(e,a,o,!l)):m4(e,t,a,n,r,i,o,s,c,l,u,d)}function C2(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!ls(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function w2(e,t,n,r){t=un(e,t),t&=~Sy,t&=~xy,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-en(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&hn(e,n,t)}function T2(){return G&6?!0:(l3(0,!1),!1)}function E2(){if(q!==null){if(Y===0)var e=q.return;else e=q,du=uu=null,Cp(e),wd=null,Td=0,e=q;for(;e!==null;)l1(e.alternate,e),e=e.return;q=null}}function e4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,S6(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),c2=0,E2(),K=e,q=n=nl(e.current,null),J=t,Y=0,my=null,hy=!1,gy=ln(e,t),_y=!1,wy=Cy=Sy=xy=by=yy=0,Ey=Ty=null,e2=!1,vy=un(e,t),yc(),n}function t4(e,t){z=null,A.H=ag,t===md||t===gd?(t=Sd(),Y=3):t===hd?(t=Sd(),Y=4):Y=t===Cg?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,my=t,q===null&&(yy=1,_g(e,ul(t,e.current)))}function n4(){var e=Cf.current;return e===null?!0:(J&4194048)===J?wf===null:(J&62914560)===J||J&536870912?e===wf:!1}function r4(){var e=A.H;return A.H=ag,e===null?ag:e}function i4(){var e=A.A;return A.A=fy,e}function a4(){yy=4,hy||(J&4194048)!==J&&Cf.current!==null||(gy=!0),!(by&0x7ffffff)&&!(xy&0x7ffffff)||K===null||w2(K,J,Cy,!1)}function o4(e,t,n){var r=G;G|=2;var i=r4(),a=i4();(K!==e||J!==t)&&(i2=null,e4(e,t)),t=!1;var o=yy;e:do try{if(Y!==0&&q!==null){var s=q,c=my;switch(Y){case 8:E2(),o=6;break e;case 3:case 2:case 9:case 6:Cf.current===null&&(t=!0);var l=Y;if(Y=0,my=null,d4(e,s,c,l),n&&gy){o=0;break e}break;default:l=Y,Y=0,my=null,d4(e,s,c,l)}}s4(),o=yy;break}catch(t){t4(e,t)}while(1);return t&&e.shellSuspendCounter++,du=uu=null,G=r,A.H=i,A.A=a,q===null&&(K=null,J=0,yc()),o}function s4(){for(;q!==null;)l4(q)}function c4(){for(;q!==null&&!ht();)l4(q)}function l4(e){var t=t1(e.alternate,e,vy);e.memoizedProps=e.pendingProps,t===null?f4(e):q=t}function u4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=u_(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=u_(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:Cp(t);var r=t;r===Tl&&(R?(iu(r),r.tag===5&&r.stateNode!=null&&(L=r.stateNode)):(iu(r),R=!0));default:l1(n,t),t=q=rl(t,vy),t=t1(n,t,vy)}e.memoizedProps=e.pendingProps,t===null?f4(e):q=t}function d4(e,t,n,r){du=uu=null,Cp(t),wd=null,Td=0;var i=t.return;try{if(Sg(e,i,t,n,J)){yy=1,_g(e,ul(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;yy=1,_g(e,ul(n,e.current)),q=null;return}t.flags&32768?(R||r===1?e=!0:gy||J&536870912?e=!1:(hy=e=!0,(r===2||r===9||r===3||r===6)&&(r=Cf.current)!==null&&r.tag===13&&(r.flags|=16384)),p4(t,e)):f4(t)}function f4(e){var t=e;do{if(t.flags&32768){p4(t,hy);return}e=t.return;var n=s1(t.alternate,t,vy);if(n!==null){q=n;return}if((t=t.sibling)!==null){q=t;return}q=t=e}while(t!==null);yy===0&&(yy=5)}function p4(e,t){do{var n=c1(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){q=e;return}q=e=n}while(e!==null);yy=6,q=null}function m4(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do x4();while(X!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===K&&(q=K=null,J=0),s2=t,o2=e,c2=n,u2=a,d2=r,function(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(l2=s,s|=vc,function(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-en(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&hn(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}(e,n,s,r,i,a),p2=null,(n&335544064)===n?(m2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(m2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return pt(e,t)}(xt,function(){return S4(),null})):(e.callbackNode=null,e.callbackPriority=0),t0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=A.T,A.T=null,i=j.p,j.p=2,a=G,G|=4;try{nv(e,t,n)}finally{G=a,j.p=i,A.T=r}}X=1,t0?f2=function(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=px(f))>gx){s.length=o;break}f=new Promise(lb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}(o,e.containerInfo,m2,_4,v4,g4,y4,S4,h4,null,null):(_4(),v4(),y4())}(e,t,n,s,c,l,f)}}function h4(e){X!==0&&(0,o2.onRecoverableError)(e,{componentStack:null})}function g4(){X===3&&(X=0,xv(s2,o2),X=4)}function _4(){if(X===1){X=0;var e=o2,t=s2,n=c2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=A.T,A.T=null;var i=j.p;j.p=2;var a=G;G|=4;try{E0=ev=!1,_v(t,e,n),n=m6;var o=hs(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ms(s.ownerDocument.documentElement,s)){if(c!==null&&gs(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=ps(s,h),v=ps(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}r5=!!p6,m6=p6=null}finally{G=a,j.p=i,A.T=r}}e.current=t,X=2}}function v4(){if(X===2){X=0;var e=o2,t=s2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=A.T,A.T=null;var r=j.p;j.p=2;var i=G;G|=4;try{iv(e,t.alternate,t)}finally{G=i,j.p=r,A.T=n}}X=3}}function y4(){if(X===4||X===3){X=0;var e=f2;f2=null,gt();var t=o2,n=s2,r=c2,i=d2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,s2=o2=null,b4(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(a2=null),yn(r),n=n.stateNode,N&&typeof N.onCommitFiberRoot==`function`)try{N.onCommitFiberRoot(Et,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=A.T,a=j.p,j.p=2,A.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{A.T=n,j.p=a}}if(i=p2,o=m2,m2=null,i!==null&&(p2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);c2&3&&x4(),c3(t),a=t.pendingLanes,r&261930&&a&42?t===g2?h2++:(h2=0,g2=t):(h2=0,g2=null),l3(0,!1)}}function b4(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,ed(t))}function x4(){return f2!==null&&(f2.skipTransition(),f2=null),_4(),v4(),y4(),S4()}function S4(){if(X!==5)return!1;var e=o2,t=l2;l2=0;var n=yn(c2),r=A.T,a=j.p;try{j.p=32>n?32:n,A.T=null,n=u2,u2=null;var o=o2,s=c2;if(X=0,s2=o2=null,c2=0,G&6)throw Error(i(331));var c=G;if(G|=4,ly(o.current),ty(o,o.current,s,n),G=c,l3(0,!1),N&&typeof N.onPostCommitFiberRoot==`function`)try{N.onPostCommitFiberRoot(Et,o)}catch{}return!0}finally{j.p=a,A.T=r,b4(e,t)}}function C4(e,t,n){t=ul(n,t),t=yg(e.stateNode,t,2),(e=uf(e,t,2))!==null&&(mn(e,2),c3(e))}function Z(e,t,n){if(e.tag===3)C4(e,e,n);else for(;t!==null;){if(t.tag===3){C4(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(a2===null||!a2.has(r))){e=ul(n,e),n=bg(2),(r=uf(t,n,2))!==null&&(xg(n,r,t,e),mn(r,2),c3(r));break}}t=t.return}}function w4(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new py;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(_y=!0,i.add(n),e=T4.bind(null,e,t,n),t.then(e,e))}function T4(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(yy===4||yy===3&&(J&62914560)===J&&300>_t()-t2?G&2?Sy|=n:e4(e,0):Sy|=n,wy===J&&(wy=0)),c3(e)}function E4(e,t){t===0&&(t=fn()),(e=Sc(e,t))!==null&&(mn(e,t),c3(e))}function e3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),E4(e,n)}function t3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),E4(e,n)}var n3=null,r3=null,i3=!1,a3=!1,o3=!1,s3=0;function c3(e){e!==r3&&e.next===null&&(r3===null?n3=r3=e:r3=r3.next=e),a3=!0,i3||(i3=!0,T6(function(){G&6?pt(yt,u3):d3()}))}function l3(e,t){if(!o3&&a3){o3=!0;do for(var n=!1,r=n3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-en(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,m3(r,a))}else a=J,!((a=cn(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||ln(r,a)||(n=!0,m3(r,a))}r=r.next}while(n);o3=!1}}function u3(){d3()}function d3(){a3=i3=!1;var e=0;s3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==b6&&(b6=e,!0):(b6=null,!1)}()&&(e=s3);for(var t=_t(),n=null,r=n3;r!==null;){var i=r.next,a=f3(r,t);a===0?(r.next=null,n===null?n3=i:n.next=i,i===null&&(r3=n)):(n=r,(e!==0||a&3)&&(a3=!0)),r=i}X!==0&&X!==5||l3(e,!1),s3!==0&&(s3=0)}function f3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-en(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=dn(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=cn(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&mt(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||ln(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&mt(r),yn(n)){case 2:case 8:n=bt;break;case 32:n=xt;break;case 268435456:n=Ct;break;default:n=xt}return r=p3.bind(null,e),n=pt(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&mt(r),e.callbackPriority=2,e.callbackNode=null,2}function p3(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(x4()&&e.callbackNode!==n)return null;var r=J;return(r=cn(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(x2(e,r,t),f3(e,_t()),e.callbackNode!=null&&e.callbackNode===n?p3.bind(null,e):null)}function m3(e,t){if(x4())return null;x2(e,t,!0)}function h3(){if(s3===0){var e=ad;e===0&&(e=rn,!((rn<<=1)&261888)&&(rn=256)),s3=e}return s3}function g3(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:mi(e)}for(var _3=0;_3<lc.length;_3++){var v3=lc[_3];uc(v3.toLowerCase(),`on`+(v3[0].toUpperCase()+v3.slice(1)))}uc(tc,`onAnimationEnd`),uc(nc,`onAnimationIteration`),uc(rc,`onAnimationStart`),uc(`dblclick`,`onDoubleClick`),uc(`focusin`,`onFocus`),uc(`focusout`,`onBlur`),uc(ic,`onTransitionRun`),uc(ac,`onTransitionStart`),uc(oc,`onTransitionCancel`),uc(sc,`onTransitionEnd`),mr(`onMouseEnter`,[`mouseout`,`mouseover`]),mr(`onMouseLeave`,[`mouseout`,`mouseover`]),mr(`onPointerEnter`,[`pointerout`,`pointerover`]),mr(`onPointerLeave`,[`pointerout`,`pointerover`]),pr(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),pr(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),pr(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),pr(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),pr(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),pr(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var y3=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),b3=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(y3));function x3(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){hc(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){hc(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Tn];n===void 0&&(n=t[Tn]=new Set);var r=e+`__bubble`;n.has(r)||(T3(t,e,2,!1),n.add(r))}function S3(e,t,n){var r=0;t&&(r|=4),T3(n,e,r,t)}var C3=`_reactListening`+Math.random().toString(36).slice(2);function w3(e){if(!e[C3]){e[C3]=!0,dr.forEach(function(t){t!==`selectionchange`&&(b3.has(t)||S3(t,!1,e),S3(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[C3]||(t[C3]=!0,S3(`selectionchange`,!1,t))}}function T3(e,t,n,r){switch(u5(t)){case 2:var i=i5;break;case 8:i=a5;break;default:i=o5}n=i.bind(null,t,n,e),i=void 0,!Ti||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function E3(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if((s=ar(c))===null)return;if((l=s.tag)===5||l===6||l===26||l===27){r=o=s;continue e}c=c.parentNode}}r=r.return}Si(function(){var r=o,i=_i(n),s=[];e:{var c=cc.get(e);if(c!==void 0){var l=la,u=e;switch(e){case`keypress`:if(ia(n)===0)break e;case`keydown`:case`keyup`:l=eo;break;case`focusin`:u=`focus`,l=va;break;case`focusout`:u=`blur`,l=va;break;case`beforeblur`:case`afterblur`:l=va;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=ga;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=_a;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=ro;break;case tc:case nc:case rc:l=ya;break;case sc:l=io;break;case`scroll`:case`scrollend`:l=da;break;case`wheel`:l=ao;break;case`copy`:case`cut`:case`paste`:l=ba;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=to;break;case`submit`:l=no;break;case`toggle`:case`beforetoggle`:l=oo}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=Ci(m,p))!=null&&d.push(e6(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==gi&&(u=n.relatedTarget||n.fromElement)&&(ar(u)||u[F]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?ar(l):null)!==null&&(f=a(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=ga,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=to,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:sr(c),h=l==null?u:sr(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,ar(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?C(c,l,n6):null,c!==null&&r6(s,u,c,d,!1),l!==null&&f!==null&&r6(s,f,l,d,!0)))}e:{if(c=r?sr(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=To;else if(yo(c)){if(Eo)_=cs;else{_=os;var v=as}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&di(r.elementType)&&(_=To):_=ss;if(_&&=_(e,r)){bo(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?sr(r):window,e){case`focusin`:(yo(v)||v.contentEditable===`true`)&&(vs=v,ys=r,bs=null);break;case`focusout`:bs=ys=vs=null;break;case`mousedown`:xs=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:xs=!1,Ss(s,n,i);break;case`selectionchange`:if(_s)break;case`keydown`:case`keyup`:Ss(s,n,i)}var y;if(co)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else _o?ho(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(fo&&n.locale!==`ko`&&(_o||b!==`onCompositionStart`?b===`onCompositionEnd`&&_o&&(y=ra()):(ea=i,ta=`value`in ea?ea.value:ea.textContent,_o=!0)),v=t6(r,b),0<v.length&&(b=new xa(b,e,null,n,i),s.push({event:b,listeners:v}),(y||(y=go(n))!==null)&&(b.data=y))),(y=uo?function(e,t){switch(e){case`compositionend`:return go(t);case`keypress`:return t.which===32?(mo=!0,po):null;case`textInput`:return(e=t.data)===po&&mo?null:e;default:return null}}(e,n):function(e,t){if(_o)return e===`compositionend`||!co&&ho(e,t)?(e=ra(),na=ta=ea=null,_o=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return fo&&t.locale!==`ko`?null:t.data;default:return null}}(e,n))&&(b=t6(r,`onBeforeInput`),0<b.length&&(v=new xa(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),function(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=g3((i[wn]||null).action),o=r.submitter;o&&(t=(t=o[wn]||null)?g3(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new la(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(s3!==0){var e=new FormData(i,o);vh(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),vh(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}(s,e,r,n,i)}x3(s,t)})}function e6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function t6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=Ci(e,n))!=null&&r.unshift(e6(e,i,a)),(i=Ci(e,t))!=null&&r.push(e6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function n6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function r6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Ci(n,a))!=null&&o.unshift(e6(n,l,c)):i||(l=Ci(n,a))!=null&&o.push(e6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var i6=/\r\n?/g,a6=/\u0000|\uFFFD/g;function o6(e){return(typeof e==`string`?e:``+e).replace(i6,`
`).replace(a6,``)}function s6(e,t){return t=o6(t),o6(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||si(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&si(e,``+r);else return;break;case`className`:br(e,`class`,r);break;case`tabIndex`:br(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:br(e,n,r);break;case`style`:ui(e,r,o);return;case`data`:if(t!==`object`){br(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=mi(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=mi(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=hi);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=mi(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),yr(e,`popover`,r);break;case`xlinkActuate`:xr(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:xr(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:xr(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:xr(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:xr(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:xr(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:xr(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:xr(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:xr(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:yr(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=fi.get(n)||n,yr(e,n,r);else return}I=!0}function c6(e,t,n,r,a,o){switch(n){case`style`:ui(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)si(e,r);else if(typeof r==`number`||typeof r==`bigint`)si(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=hi);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!fr.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[wn]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}I=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):yr(e,n,r)}return}I=!0}function l6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}ni(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a])!=null)switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&ii(e,!!r,n,!0):ii(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}oi(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<y3.length;r++)Q(y3[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(di(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&c6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&$(e,t,c,r,n,null)}var u6={};function d6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(I=!0),o=m;break;case`name`:m!==f&&(I=!0),a=m;break;case`checked`:m!==f&&(I=!0),u=m;break;case`defaultChecked`:m!==f&&(I=!0),d=m;break;case`value`:m!==f&&(I=!0),s=m;break;case`defaultValue`:m!==f&&(I=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}ti(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(I=!0),p=o;break;case`defaultValue`:o!==l&&(I=!0),c=o;break;case`multiple`:o!==l&&(I=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?ii(e,!!n,n?[]:``,!1):ii(e,!!n,t,!0)):ii(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(I=!0),p=a;break;case`defaultValue`:a!==o&&(I=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}ai(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(I=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(di(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&c6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||c6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function f6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}var p6=null,m6=null;function h6(e){return e.nodeType===9?e:e.ownerDocument}function g6(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function _6(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function v6(e,t,n,r){return n=h6(n).createElement(e),n[Cn]=r,n[wn]=t,l6(n,e,t),lr(n),n}function y6(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var b6=null,x6=typeof setTimeout==`function`?setTimeout:void 0,S6=typeof clearTimeout==`function`?clearTimeout:void 0,C6=typeof Promise==`function`?Promise:void 0,w6=typeof requestAnimationFrame==`function`?requestAnimationFrame:x6,T6=typeof queueMicrotask==`function`?queueMicrotask:C6===void 0?x6:function(e){return C6.resolve(null).then(e).catch(E6)};function E6(e){setTimeout(function(){throw e})}function eb(e){return e===`head`}function tb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),t7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_8(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_8(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[nr]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_8(e.ownerDocument.body)}n=i}while(n);t7(t)}function nb(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function rb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function ib(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function ab(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function ob(e){return ab(e.getBoundingClientRect(),getComputedStyle(e),e)}function sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return ab(t,n,e)}function cb(e){return e.documentElement.clientHeight}function lb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function ub(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}function db(e){return{name:e,group:new ub(`group`,e),imagePair:new ub(`image-pair`,e),old:new ub(`old`,e),new:new ub(`new`,e)}}function fb(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}function pb(e,t,n,r){return v(e).addEventListener(t,n,r),!1}function mb(e,t,n,r){return v(e).removeEventListener(t,n,r),!1}function hb(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function gb(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function _b(e,t,n,r){if(e.length===0)return-1;r=gb(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&gb(a.optionsOrUseCapture)===r)return i}return-1}function vb(e,t){return e.tag!==6&&(e=v(e),function(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}(e,t))}function yb(e,t){return t.push(e),!1}function bb(e,t){return e.tag===6?!1:(e=v(e))===t||e.contains(t)?(t.blur(),!0):!1}function xb(e,t){return e.tag===6||(e=v(e),t.observe(e)),!1}ub.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:w({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},ub.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},ub.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)},fb.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(_b(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=hb(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),u(this._fragmentFiber.child,!1,pb,e,s,r)}this._eventListeners=a}},fb.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=_b(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=hb(i.optionsOrUseCapture),u(this._fragmentFiber.child,!1,mb,e,n,i),r.splice(t,1),a!==null&&a()}},fb.prototype.dispatchEvent=function(e){var t=f(this._fragmentFiber);if(t===null)return!0;t=v(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,hb(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,hb(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},fb.prototype.focus=function(e){u(this._fragmentFiber.child,!0,vb,e,void 0,void 0)},fb.prototype.focusLast=function(e){var t=[];u(this._fragmentFiber.child,!0,yb,t,void 0,void 0);for(var n=t.length-1;0<=n&&!vb(t[n],e);n--);},fb.prototype.blur=function(){var e=f(this._fragmentFiber);e!==null&&(e=v(e),(e=h6(e).activeElement)!==null&&u(this._fragmentFiber.child,!1,bb,e,void 0,void 0))},fb.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),u(this._fragmentFiber.child,!1,xb,e,void 0,void 0)},fb.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),u(this._fragmentFiber.child,!1,Sb,e,void 0,void 0);for(var n=t=0;n<Cb.length;n++){var r=Cb[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Cb[t++]=r}Cb.length=t}};function Sb(e,t){return e.tag===6||(e=v(e),t.unobserve(e)),!1}var Cb=[],wb=!1;function Tb(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=v(e),t.push.apply(t,e.getClientRects());return!1}function Eb(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}fb.prototype.getClientRects=function(){var e=[];return u(this._fragmentFiber.child,!1,Tb,e,void 0,void 0),e},fb.prototype.getRootNode=function(e){var t=f(this._fragmentFiber);return t===null?this:v(t).getRootNode(e)},fb.prototype.compareDocumentPosition=function(e){var t=f(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];u(this._fragmentFiber.child,!1,yb,n,void 0,void 0);var r=v(t);if(n.length===0){if(n=r,m(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=g(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=v(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=v(n[0]),i=v(n[n.length-1]);var a=m(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||function(e,t,n,r,i){var a=ar(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=f(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=C(n,a,ee))===null?t=!1:(u(t,!0,x,a,n),a=y,y=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=C(r,a,ee))===null?t=!1:(u(t,!0,S,a,r),a=y,b=y=null,t=a!==null)),t):!1}(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC},fb.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];u(this._fragmentFiber.child,!1,yb,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=g(this._fragmentFiber);if((r=n?r[1]||r[0]||f(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=v(r),Eb(e,n);return}if((r=v(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=v(a),Eb(a,n)):v(a).scrollIntoView(e),r+=n?-1:1}};function e8(e,t){return e=v(e),t8(e,t),!1}function t8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function n8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,hb(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<Cb.length;i++){var a=Cb[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Cb[r++]=a)}Cb.length=r,n.observe(e)}),t8(e,t))}function r8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,hb(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?function(e,t,n){Cb.push({fragmentInstance:e,observer:t,instance:n}),wb||(wb=!0,function(e){w6(function(){w6(function(t){return e(t)})})}(function(){wb=!1;var e=Cb;Cb=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function i8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:i8(n),ir(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function a8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[nr])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=d8(e.nextSibling))===null)break}return null}function o8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=d8(e.nextSibling))===null)return null;return e}function s8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=d8(e.nextSibling))===null)return null;return e}function c8(e){return e.data===`$?`||e.data===`$~`}function l8(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function u8(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function d8(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var f8=null;function p8(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return d8(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function m8(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function h8(e,t,n){switch(t=h6(n),e){case`html`:if(!(e=t.documentElement))throw Error(i(452));return e;case`head`:if(!(e=t.head))throw Error(i(453));return e;case`body`:if(!(e=t.body))throw Error(i(454));return e;default:throw Error(i(451))}}function g8(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,u6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===hi&&(e.onclick=null),ir(e)}function _8(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);ir(e)}var v8=new Map,y8=new Set;function b8(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var x8=j.d;j.d={f:function(){var e=x8.f(),t=T2();return e||t},r:function(e){var t=or(e);t!==null&&t.tag===5&&t.type===`form`?bh(t):x8.r(e)},D:function(e){x8.D(e),C8(`dns-prefetch`,e,null)},C:function(e,t){x8.C(e,t),C8(`preconnect`,e,t)},L:function(e,t,n){x8.L(e,t,n);var r=S8;if(r&&e&&t){var i=`link[rel="preload"][as="`+ei(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+ei(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+ei(n.imageSizes)+`"]`)):i+=`[href="`+ei(e)+`"]`;var a=i;switch(t){case`style`:a=T8(e);break;case`script`:a=nx(e)}if(!(v8.has(a)||(e=w({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),v8.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(E8(a))||t===`script`&&r.querySelector(rx(a))))){var o=r.createElement(`link`);l6(o,`link`,e),t===`style`&&(o[rr]=!0,o.onload=o.onerror=function(){ur(o)}),lr(o),r.head.appendChild(o)}}},m:function(e,t){x8.m(e,t);var n=S8;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+ei(r)+`"][href="`+ei(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=nx(e)}if(!v8.has(a)&&(e=w({rel:`modulepreload`,href:e},t),v8.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(rx(a)))return}r=n.createElement(`link`),l6(r,`link`,e),lr(r),n.head.appendChild(r)}}},X:function(e,t){x8.X(e,t);var n=S8;if(n&&e){var r=cr(n).hoistableScripts,i=nx(e),a=r.get(i);a||((a=n.querySelector(rx(i)))||(e=w({src:e,async:!0},t),(t=v8.get(i))&&sx(e,t),a=n.createElement(`script`),lr(a),l6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){x8.S(e,t,n);var r=S8;if(r&&e){var i=cr(r).hoistableStyles,a=T8(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(E8(a)))s.loading=5;else{e=w({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=v8.get(a))&&ox(e,n);var c=o=r.createElement(`link`);lr(c),l6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,ax(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){x8.M(e,t);var n=S8;if(n&&e){var r=cr(n).hoistableScripts,i=nx(e),a=r.get(i);a||((a=n.querySelector(rx(i)))||(e=w({src:e,async:!0,type:`module`},t),(t=v8.get(i))&&sx(e,t),a=n.createElement(`script`),lr(a),l6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var S8=typeof document>`u`?null:document;function C8(e,t,n){var r=S8;if(r&&typeof t==`string`&&t){var i=ei(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),y8.has(i)||(y8.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),l6(t,`link`,e),lr(t),r.head.appendChild(t)))}}function w8(e,t,n,r){var a=(a=Ee.current)?b8(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=T8(n.href),t=cr(a).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=T8(n.href);var o=cr(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(E8(e)))?o._p||(s.instance=o,s.state.loading=5):((o=v8.get(e))||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},v8.set(e,o)),tx(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=nx(n),t=cr(a).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function T8(e){return`href="`+ei(e)+`"`}function E8(e){return`link[rel="stylesheet"][`+e+`]`}function ex(e){return w({},e,{"data-precedence":e.precedence,precedence:null})}function tx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[rr]){r.loading=1;return}}else t=e.createElement(`link`),t[rr]=!0,t.onload=t.onerror=ur.bind(null,t),l6(t,`link`,n),lr(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function nx(e){return`[src="`+ei(e)+`"]`}function rx(e){return`script[async]`+e}function ix(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+ei(n.href)+`"]`);if(r)return t.instance=r,lr(r),r;var a=w({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),lr(r),l6(r,`style`,a),ax(r,n.precedence,e),t.instance=r;case`stylesheet`:a=T8(n.href);var o=e.querySelector(E8(a));if(o)return t.state.loading|=4,t.instance=o,lr(o),o;r=ex(n),(a=v8.get(a))&&ox(r,a),o=(e.ownerDocument||e).createElement(`link`),lr(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),l6(o,`link`,r),t.state.loading|=4,ax(o,n.precedence,e),t.instance=o;case`script`:return o=nx(n.src),(a=e.querySelector(rx(o)))?(t.instance=a,lr(a),a):(r=n,(a=v8.get(o))&&(r=w({},n),sx(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),lr(a),l6(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,ax(r,n.precedence,e));return t.instance}function ax(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function ox(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function sx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var cx=null;function lx(e,t,n){if(cx===null){var r=new Map,i=cx=new Map;i.set(n,r)}else i=cx,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[nr]||a[Cn]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function ux(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function dx(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function fx(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function px(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function mx(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=px(t),e.suspenseyImages.push(t)),e=yx.bind(e),t.decode().then(e,e))}function hx(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=T8(r.href),a=t.querySelector(E8(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=vx.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,lr(a);return}a=t.ownerDocument||t,r=ex(r),(i=v8.get(i))&&ox(r,i),a=a.createElement(`link`),lr(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),l6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=vx.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var gx=0;function _x(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)xx(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function vx(){this.count--,_x(this)}function yx(){this.imgCount--,_x(this)}var bx=null;function xx(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,bx=new Map,t.forEach(Sx,e),bx=null,vx.call(e))}function Sx(e,t){if(!(t.state.loading&4)){var n=bx.get(e);if(n)var r=n.get(null);else{n=new Map,bx.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=vx.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var Cx={$$typeof:oe,Provider:null,Consumer:null,_currentValue:ye,_currentValue2:ye,_threadCount:0};function wx(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=pn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=pn(0),this.hiddenUpdates=pn(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function Tx(e,t,n,r,i,a){i=function(e){return e?e=Tc:Tc}(i),r.context===null?r.context=i:r.pendingContext=i,r=lf(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=uf(e,r,t))!==null&&(b2(n,e,t),df(n,e,t))}function Ex(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function e5(e,t){Ex(e,t),(e=e.alternate)&&Ex(e,t)}function t5(e){if(e.tag===13||e.tag===31){var t=Sc(e,67108864);t!==null&&b2(t,e,67108864),e5(e,67108864)}}function n5(e){if(e.tag===13||e.tag===31){var t=_2();t=vn(t);var n=Sc(e,t);n!==null&&b2(n,e,t),e5(e,t)}}var r5=!0;function i5(e,t,n,r){var i=A.T;A.T=null;var a=j.p;try{j.p=2,o5(e,t,n,r)}finally{j.p=a,A.T=i}}function a5(e,t,n,r){var i=A.T;A.T=null;var a=j.p;try{j.p=8,o5(e,t,n,r)}finally{j.p=a,A.T=i}}function o5(e,t,n,r){if(r5){var i=s5(r);if(i===null)E3(e,t,r,c5,n),y5(e,r);else if(function(e,t,n,r,i){switch(t){case`focusin`:return f5=b5(f5,e,t,n,r,i),!0;case`dragenter`:return p5=b5(p5,e,t,n,r,i),!0;case`mouseover`:return m5=b5(m5,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return h5.set(a,b5(h5.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,g5.set(a,b5(g5.get(a)||null,e,t,n,r,i)),!0}return!1}(i,e,t,n,r))r.stopPropagation();else if(y5(e,r),t&4&&-1<v5.indexOf(e)){for(;i!==null;){var a=or(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=sn(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-en(o);s.entanglements[1]|=c,o&=~c}c3(a),!(G&6)&&(r2=_t()+500,l3(0,!1))}}break;case 31:case 13:(s=Sc(a,2))!==null&&b2(s,a,2),T2(),e5(a,2)}if((a=s5(r))===null&&E3(e,t,r,c5,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else E3(e,t,r,null,n)}}function s5(e){return e=_i(e),l5(e)}var c5=null;function l5(e){if(c5=null,(e=ar(e))!==null){var t=a(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=o(t))!==null)return e;e=null}else if(n===31){if((e=s(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return c5=e,null}function u5(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(vt()){case yt:return 2;case bt:return 8;case xt:case St:return 32;case Ct:return 268435456;default:return 32}default:return 32}}var d5=!1,f5=null,p5=null,m5=null,h5=new Map,g5=new Map,_5=[],v5=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function y5(e,t){switch(e){case`focusin`:case`focusout`:f5=null;break;case`dragenter`:case`dragleave`:p5=null;break;case`mouseover`:case`mouseout`:m5=null;break;case`pointerover`:case`pointerout`:h5.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:g5.delete(t.pointerId)}}function b5(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=or(t))!==null&&t5(t)):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i)),e}function x5(e){var t=ar(e.target);if(t!==null){var n=a(t);if(n!==null){if((t=n.tag)===13){if((t=o(n))!==null){e.blockedOn=t,xn(e.priority,function(){n5(n)});return}}else if(t===31){if((t=s(n))!==null){e.blockedOn=t,xn(e.priority,function(){n5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function S5(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=s5(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);gi=r,n.target.dispatchEvent(r),gi=null}else return(t=or(n))!==null&&t5(t),e.blockedOn=n,!1;t.shift()}return!0}function C5(e,t,n){S5(e)&&n.delete(t)}function w5(){d5=!1,f5!==null&&S5(f5)&&(f5=null),p5!==null&&S5(p5)&&(p5=null),m5!==null&&S5(m5)&&(m5=null),h5.forEach(C5),g5.forEach(C5)}function T5(e,n){e.blockedOn===n&&(e.blockedOn=null,d5||(d5=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,w5)))}var E5=null;function e7(e){E5!==e&&(E5=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){E5===e&&(E5=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(l5(r||n)===null)continue;break}var a=or(n);a!==null&&(e.splice(t,3),t-=3,vh(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function t7(e){function t(t){return T5(t,e)}f5!==null&&T5(f5,e),p5!==null&&T5(p5,e),m5!==null&&T5(m5,e),h5.forEach(t),g5.forEach(t);for(var n=0;n<_5.length;n++){var r=_5[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<_5.length&&(n=_5[0]).blockedOn===null;)x5(n),n.blockedOn===null&&_5.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[wn]||null;if(typeof a==`function`)o||e7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[wn]||null)s=o.formAction;else if(l5(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),e7(n)}}}function n7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function r7(e){this._internalRoot=e}function i7(e){this._internalRoot=e}i7.prototype.render=r7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));Tx(t.current,_2(),e,t,null,null)},i7.prototype.unmount=r7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Tx(e.current,2,null,e,null,null),T2(),t[F]=null}},i7.prototype.unstable_scheduleHydration=function(e){if(e){var t=bn();e={blockedOn:null,target:e,priority:t};for(var n=0;n<_5.length&&t!==0&&t<_5[n].priority;n++);_5.splice(n,0,e),n===0&&x5(e)}};var a7=n.version;if(a7!==`19.3.1`)throw Error(i(527,a7,`19.3.1`));j.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=function(e){var t=e.alternate;if(!t){if((t=a(e))===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var s=o.alternate;if(s===null){if((r=o.return)!==null){n=r;continue}break}if(o.child===s.child){for(s=o.child;s;){if(s===n)return c(o),e;if(s===r)return c(o),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=o,r=s;else{for(var l=!1,u=o.child;u;){if(u===n){l=!0,n=o,r=s;break}if(u===r){l=!0,r=o,n=s;break}u=u.sibling}if(!l){for(u=s.child;u;){if(u===n){l=!0,n=s,r=o;break}if(u===r){l=!0,r=s,n=o;break}u=u.sibling}if(!l)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}(t),e=e===null?null:l(e),e=e===null?null:e.stateNode};var o7={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:A,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var s7=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!s7.isDisabled&&s7.supportsFiber)try{Et=s7.inject(o7),N=s7}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(i(299));var n=!1,r=``,a=mg,o=hg,s=gg;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=function(e,t,n,r,i,a,o,s,c,l,u,d){return e=new wx(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=el(3,null,null,t),e.current=a,a.stateNode=e,t=Eu(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},sf(a),e}(e,1,!1,null,null,n,r,null,a,o,s,n7),e[F]=t.current,w3(e),new r7(t)}})),r=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()})),v=n(d()),y=n(d(),1),b=r(),x=`ten-ten-save-v2`,S=`dawlati-save-v1`,ee={easy:{label:`سهل`,money:1.5,food:1.5,sat:8},normal:{label:`عادي`,money:1,food:1,sat:0},hard:{label:`صعب`,money:.7,food:.75,sat:-6}},C=e=>[`لم تتقدم بعد`,`دولة مهتمة`,`شريك BRICS`,`عضو كامل`][e]||String(e),w=!1,T=e=>({trust:{},agreements:[],provinces:[],buildings:[],stats:{built:0,missions:0,decisions:0},bricsStage:0,...e});function te(e){if(w)return null;try{let t=JSON.parse(localStorage.getItem(`dawlati-save-v1`)||`null`);if(!t)return null;let n={version:2,schemaVersion:2,savedAt:new Date().toISOString(),state:T(t),history:e};return localStorage.setItem(x,JSON.stringify(n)),n.savedAt}catch{return null}}function E(e){let t=JSON.parse(e),n=T(t.state||t);if(!n||typeof n!=`object`||!(`money`in n))throw Error(`ملف حفظ غير صالح`);localStorage.setItem(S,JSON.stringify(n)),localStorage.setItem(x,JSON.stringify({version:2,schemaVersion:2,savedAt:new Date().toISOString(),state:n,history:t.history||[]}))}function ne(e){if(!e||window.confirm(e)){w=!0,window.__TT_RESETTING=!0;for(let e of[S,x,`ten-ten-diff-applied`,`ten-ten-history`])localStorage.removeItem(e);location.reload()}}window.startNewCountry=ne;var re=`modulepreload`,ie={},ae={},oe=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},se=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return oe(ie,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?ae[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:re,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete ae[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(ae[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ce=(e,t,n)=>se(e,t,n).then(e=>e?.()),le=!1,ue=[`closeSheet`,`bricsSheet`,`taxSheet`,`toast`,`setMode`,`roadmapSheet`,`ndbLoan`,`startTraining`,`schoolDrive`,`healthDrive`,`upgradeBuilding`,`foundProvince`,`appointGov`,`startMission`,`startAgreement`,`giftShipment`,`bricsAdvance`,`bricsVote`],de=()=>window.__D,fe=e((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),D=e(((e,t)=>{t.exports=fe()}))();function pe({data:e,color:t=`#ffd968`,label:n}){if(e.length<2)return D.jsx(`p`,{className:`muted`,children:`تظهر الرسوم بعد مرور أشهر من اللعب.`});let r=Math.min(...e),i=Math.max(...e)-r||1,a=e.map((t,n)=>`${n/(e.length-1)*280},${86-(t-r)/i*76}`).join(` `);return D.jsxs(`figure`,{"aria-label":n,children:[D.jsx(`svg`,{viewBox:`0 0 280 92`,className:`chart`,role:`img`,children:D.jsx(`polyline`,{points:a,fill:`none`,stroke:t,strokeWidth:`2.5`})}),D.jsxs(`figcaption`,{className:`muted`,children:[n,`: `,Math.round(e[e.length-1])]})]})}var O=e=>Math.round(e).toLocaleString(`ar-EG`),me={version:`1.0.0`,updatedAt:`2026-12-29`,source:`مواد تعريفية عامة عن تجمع BRICS (قمم التجمع وبنك التنمية الجديد NDB)`,sourceUrl:`https://brics2025.gov.br`,disclaimer:`نموذج تعليمي مبسط وليس محاكاة رسمية. الأسماء والأرقام والمندوبون خياليون أو تقريبيون لغرض التعلم واللعب، ولا تعبر عن مواقف رسمية لأي دولة.`},he=[{id:`brazil`,name:`البرازيل`,who:`المندوبة الخيالية «لارا» — مفاوضة ملفات الغذاء والبيئة`,joinedYear:2009,strengths:[`إنتاج زراعي وغذائي كبير`,`تنوع مصادر الطاقة المتجددة`,`قاعدة صناعية وسوق داخلي واسع`],challenges:[`تفاوت الدخل بين المناطق`,`ضغط على الغابات والبيئة`,`تذبذب أسعار السلع العالمية`],priorities:[`أمن غذائي بأسعار عادلة`,`طاقة نظيفة دون إضرار بالبيئة`,`فتح أسواق جديدة لمنتجاتها`],successMetric:`صادرات غذائية مستقرة مع حماية الغابات وتحسن دخل المزارعين`,initial:{economy:62,food:85,energy:70,trade:60,tech:55}},{id:`china`,name:`الصين`,who:`المندوب الخيالي «وي» — مفاوض ملفات الصناعة والتقنية`,joinedYear:2009,strengths:[`قاعدة تصنيع ضخمة`,`بنية تحتية ولوجستيات واسعة`,`تقدم سريع في التقنية والطاقة الشمسية`],challenges:[`طلب كبير على الطاقة والمواد الخام`,`شيخوخة السكان`,`توترات تجارية مع شركاء آخرين`],priorities:[`استقرار سلاسل الإمداد`,`توسيع التجارة والاستثمار`,`تطوير التقنية الخضراء`],successMetric:`سلاسل إمداد مستقرة ونمو تقني يقلل الانبعاثات`,initial:{economy:90,food:65,energy:72,trade:92,tech:88}},{id:`egypt`,name:`مصر`,who:`المندوبة الخيالية «نور» — مفاوضة ملفات التجارة والغذاء`,joinedYear:2024,strengths:[`موقع يربط قارات وبحارًا عبر قناة السويس`,`سكان شباب وسوق كبير`,`خبرة زراعية وغذائية متنوعة`],challenges:[`ضغط فاتورة استيراد الغذاء والطاقة`,`ندرة المياه`,`حاجة لاستثمارات وفرص عمل`],priorities:[`تأمين القمح والغذاء بأسعار مستقرة`,`جذب استثمار وبنية تحتية`,`تسهيل التجارة عبر الموانئ والممرات`],successMetric:`غذاء مستقر وفرص عمل جديدة واستثمار يصل للناس`,initial:{economy:48,food:52,energy:55,trade:58,tech:45}},{id:`ethiopia`,name:`إثيوبيا`,who:`المندوب الخيالي «داويت» — مفاوض ملفات التنمية والزراعة`,joinedYear:2024,strengths:[`عدد سكان كبير وقوة عمل شابة`,`إمكانات زراعية وكهرومائية`,`موقع في القرن الأفريقي`],challenges:[`حاجة كبيرة للبنية التحتية`,`جفاف متكرر يهدد الغذاء`,`محدودية التمويل والعملة الأجنبية`],priorities:[`أمن غذائي ومقاومة الجفاف`,`كهرباء وطرق تصل للمناطق الريفية`,`تمويل تنموي بشروط ميسرة`],successMetric:`محاصيل أكثر صمودًا وكهرباء وخدمات تصل لقرى أكثر`,initial:{economy:38,food:45,energy:42,trade:35,tech:30}},{id:`india`,name:`الهند`,who:`المندوبة الخيالية «بريا» — مفاوضة ملفات التقنية والخدمات`,joinedYear:2009,strengths:[`سكان كثر وقوة عمل شابة`,`صناعة تقنية وخدمات رقمية قوية`,`إنتاج غذائي ودوائي متنوع`],challenges:[`حاجة ضخمة للطاقة`,`تفاوت بين المدن والريف`,`ضغط المناخ على الزراعة والمياه`],priorities:[`طاقة بأسعار محتملة`,`وظائف للشباب`,`تقنية ومدفوعات رقمية للجميع`],successMetric:`وظائف وطاقة مستقرة وخدمات رقمية تصل للريف`,initial:{economy:72,food:68,energy:52,trade:66,tech:78}},{id:`indonesia`,name:`إندونيسيا`,who:`المندوب الخيالي «أري» — مفاوض ملفات التجارة البحرية`,joinedYear:2025,strengths:[`أرخبيل يربط طرقًا بحرية مهمة`,`موارد طبيعية وسكان كثر`,`نمو في التصنيع والخدمات الرقمية`],challenges:[`ربط الجزر بالبنية التحتية`,`مخاطر مناخية وفيضانات`,`الاعتماد على صادرات المواد الخام`],priorities:[`موانئ وربط بين الجزر`,`تصنيع محلي بدل بيع الخام فقط`,`طاقة متجددة وحماية السواحل`],successMetric:`جزر مترابطة ومنتجات مصنعة أكثر وسواحل أكثر أمانًا`,initial:{economy:60,food:62,energy:58,trade:64,tech:52}},{id:`iran`,name:`إيران`,who:`المندوبة الخيالية «ليلى» — مفاوضة ملفات الطاقة والتجارة`,joinedYear:2024,strengths:[`موارد طاقة كبيرة`,`موقع يربط الخليج بآسيا الوسطى`,`قاعدة علمية وصناعية محلية`],challenges:[`قيود على التجارة والتمويل الدولي`,`ضغط المياه والبيئة`,`تضخم يضغط على الأسر`],priorities:[`منافذ تجارية أوسع`,`تعاون في الطاقة والنقل`,`تقنية وتبادل علمي`],successMetric:`تجارة أكثر تنوعًا وأسعار أهدأ وفرص علمية للشباب`,initial:{economy:45,food:55,energy:80,trade:40,tech:50}},{id:`russia`,name:`روسيا`,who:`المندوب الخيالي «إيفان» — مفاوض ملفات الطاقة والغذاء`,joinedYear:2009,strengths:[`موارد طاقة ومعادن واسعة`,`إنتاج حبوب كبير`,`قاعدة علمية وهندسية`],challenges:[`اعتماد كبير على صادرات الطاقة`,`قيود تجارية ومالية خارجية`,`مسافات شاسعة ترفع كلفة النقل`],priorities:[`أسواق بديلة للطاقة والحبوب`,`ممرات نقل جديدة`,`تعاون تقني وعلمي`],successMetric:`صادرات متنوعة وممرات نقل تعمل بثبات`,initial:{economy:58,food:78,energy:88,trade:55,tech:65}},{id:`saudi`,name:`السعودية`,who:`المندوب الخيالي «فارس» — مفاوض ملفات الطاقة والاستثمار`,joinedYear:2024,strengths:[`موارد طاقة وقدرة استثمارية كبيرة`,`موقع بين آسيا وأفريقيا وأوروبا`,`مشروعات تنويع اقتصادي واسعة`],challenges:[`الاعتماد التاريخي على النفط`,`ندرة المياه والحرارة`,`حاجة لوظائف للشباب`],priorities:[`تنويع الاقتصاد بعيدًا عن النفط فقط`,`استثمار في التقنية والطاقة النظيفة`,`أمن غذائي عبر شراكات`],successMetric:`دخل متنوع ووظائف جديدة وطاقة أنظف`,initial:{economy:70,food:35,energy:90,trade:68,tech:58}},{id:`southafrica`,name:`جنوب أفريقيا`,who:`المندوبة الخيالية «ثاندي» — مفاوضة ملفات التجارة الأفريقية`,joinedYear:2011,strengths:[`بوابة تجارية لجنوب القارة الأفريقية`,`موارد معدنية متنوعة`,`قطاع مالي وخدمات متقدم نسبيًا`],challenges:[`بطالة مرتفعة خاصة بين الشباب`,`انقطاعات كهرباء وضغط بنية تحتية`,`تفاوت اجتماعي كبير`],priorities:[`كهرباء مستقرة`,`وظائف وتصنيع محلي`,`تجارة أفريقية أوسع`],successMetric:`كهرباء ثابتة ووظائف شبابية وتجارة إقليمية تنمو`,initial:{economy:50,food:58,energy:48,trade:56,tech:52}},{id:`uae`,name:`الإمارات`,who:`المندوبة الخيالية «مريم» — مفاوضة ملفات اللوجستيات والتمويل`,joinedYear:2024,strengths:[`موانئ ومطارات ومراكز لوجستية عالمية`,`قدرة استثمارية وتمويلية`,`تجارة إعادة تصدير نشطة`],challenges:[`اعتماد على استيراد الغذاء`,`حرارة وندرة مياه`,`منافسة إقليمية على مراكز التجارة`],priorities:[`سلاسل إمداد غذائية آمنة`,`تقنية وطاقة نظيفة`,`شراكات تجارية أوسع`],successMetric:`إمدادات غذائية ثابتة ومراكز تجارة تنافسية`,initial:{economy:68,food:32,energy:85,trade:86,tech:66}}],ge=[{id:`belarus`,name:`بيلاروس`,since:2025},{id:`bolivia`,name:`بوليفيا`,since:2025},{id:`kazakhstan`,name:`كازاخستان`,since:2025},{id:`cuba`,name:`كوبا`,since:2025},{id:`malaysia`,name:`ماليزيا`,since:2025},{id:`thailand`,name:`تايلاند`,since:2025},{id:`uganda`,name:`أوغندا`,since:2025},{id:`uzbekistan`,name:`أوزبكستان`,since:2025},{id:`nigeria`,name:`نيجيريا`,since:2025},{id:`vietnam`,name:`فيتنام`,since:2025}],_e=()=>he.length,k=({k:e,v:t})=>D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:e}),D.jsx(`b`,{children:String(t)})]});function ve({S:e,hist:t,setTax:n}){return D.jsxs(`div`,{children:[D.jsx(`h2`,{children:`الاقتصاد`}),D.jsx(k,{k:`الخزانة`,v:O(e.money)}),D.jsx(k,{k:`الدين`,v:O(e.debt||0)}),D.jsx(k,{k:`الغذاء`,v:O(e.food)}),D.jsx(k,{k:`سعر الغذاء`,v:O(e.price)}),D.jsx(k,{k:`الطاقة`,v:O(e.energy)}),D.jsx(k,{k:`السكان (ألف)`,v:O(e.pop)}),D.jsxs(`label`,{children:[`الضريبة `,e.tax,`٪`,D.jsx(`input`,{"aria-label":`الضريبة`,type:`range`,min:`0`,max:`60`,value:e.tax,onChange:e=>n(+e.target.value)})]}),D.jsx(pe,{label:`الخزانة عبر الأشهر`,data:t.map(e=>e.money)}),D.jsx(pe,{label:`الغذاء عبر الأشهر`,color:`#7ee2a0`,data:t.map(e=>e.food)})]})}function A({S:e,hist:t}){return D.jsxs(`div`,{children:[D.jsx(`h2`,{children:`السياسة الداخلية`}),D.jsx(k,{k:`الرضا`,v:O(e.sat)}),D.jsx(k,{k:`الشرعية`,v:O(e.leg)}),D.jsx(k,{k:`التعليم`,v:O(e.edu)}),D.jsx(k,{k:`الصحة`,v:O(e.health)}),D.jsx(k,{k:`المحافظات`,v:e.provinces.length}),D.jsx(k,{k:`قرارات منفذة`,v:e.stats.decisions}),D.jsx(pe,{label:`الرضا عبر الأشهر`,color:`#7ec8e2`,data:t.map(e=>e.sat)})]})}function j({S:e,countries:t}){return D.jsxs(`div`,{children:[D.jsx(`h2`,{children:`الدبلوماسية وبريكس`}),D.jsx(k,{k:`المرحلة`,v:C(e.bricsStage)}),D.jsx(k,{k:`الاتفاقيات`,v:e.agreements.length}),D.jsx(k,{k:`مهمات منجزة`,v:e.stats.missions}),t.map(t=>D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:t.name}),D.jsx(`span`,{className:`bar`,children:D.jsx(`i`,{style:{width:Math.max(0,Math.min(100,e.trust[t.id]||0))+`%`}})}),D.jsx(`b`,{children:O(e.trust[t.id]||0)})]},t.id)),D.jsxs(`p`,{className:`muted`,children:[`العضوية الكاملة تتطلب موافقة الأعضاء الكاملين (`,_e(),`)، والدول الشريكة (`,ge.length,`) فئة منفصلة. أسباب الموافقة والاعتراض في لوحة جاهزية BRICS.`]})]})}function ye({S:e}){return D.jsxs(`div`,{children:[D.jsx(`h2`,{children:`الجيش والدفاع`}),D.jsx(k,{k:`قوة الجيش`,v:O(e.army)}),D.jsx(k,{k:`ميزانية الثكنات`,v:e.budget.barracks}),D.jsx(k,{k:`الطاقة`,v:O(e.energy)}),D.jsx(`p`,{className:`muted`,children:`الجيش يرفع الأمن والردع ويستهلك المال والغذاء؛ التدريب من مهمات العالم داخل اللعبة.`})]})}function be({hist:e}){return D.jsxs(`div`,{children:[D.jsx(`h2`,{children:`سجل الدولة`}),e.length===0?D.jsx(`p`,{className:`muted`,children:`لا تقارير بعد؛ مرّر شهرًا داخل اللعبة.`}):D.jsxs(`table`,{className:`htable`,children:[D.jsx(`thead`,{children:D.jsxs(`tr`,{children:[D.jsx(`th`,{children:`التاريخ`}),D.jsx(`th`,{children:`الخزانة`}),D.jsx(`th`,{children:`الغذاء`}),D.jsx(`th`,{children:`الرضا`}),D.jsx(`th`,{children:`الشرعية`})]})}),D.jsx(`tbody`,{children:e.slice(-24).map((e,t)=>D.jsxs(`tr`,{children:[D.jsxs(`td`,{children:[e.year,`/`,e.month]}),D.jsx(`td`,{children:O(e.money)}),D.jsx(`td`,{children:O(e.food)}),D.jsx(`td`,{children:O(e.sat)}),D.jsx(`td`,{children:O(e.leg)})]},t))})]})]})}var xe=[{id:`intro-meaning`,title:`ماذا يعني BRICS؟`,trigger:`بداية اللعبة`,body:[`BRICS تجمع دول من قارات مختلفة تتعاون في الاقتصاد والتجارة والتنمية، واسمها جاء من أوائل حروف أسماء أعضائها المؤسسين بالإنجليزية.`,`هي ليست دولة واحدة ولا حكومة عالمية؛ كل دولة تحتفظ بقرارها، والتعاون يتم باتفاقات بينها في قمم واجتماعات.`,`في اللعبة ستفاوض وتتاجر وتبني، وهدفك أن تكسب دولتك دون أن تخسر ثقة الشركاء.`],quizId:`q-intro-meaning`},{id:`intro-origin`,title:`نشأة BRIC وانضمام جنوب أفريقيا`,trigger:`بداية اللعبة`,body:[`بدأت الفكرة كمصطلح اقتصادي لوصف اقتصادات ناشئة كبيرة، ثم تحولت إلى لقاءات سياسية بين البرازيل وروسيا والهند والصين.`,`عقدت أول قمة رسمية عام 2009، ثم انضمت جنوب أفريقيا عام 2011 فأصبح الاسم BRICS بحرف S.`,`الدرس هنا: التجمعات تكبر تدريجيًا، وكل عضو جديد يضيف مصالح وأسئلة جديدة.`],quizId:`q-intro-origin`},{id:`intro-why`,title:`لماذا تتعاون الدول أصلًا؟`,trigger:`بداية اللعبة`,body:[`لأن مشكلات مثل الغذاء والطاقة والمناخ أكبر من دولة واحدة، ولأن التجارة بين شركاء متنوعين تقلل الاعتماد على مصدر واحد.`,`لكن التعاون ليس مجانيًا: كل دولة لها أولويات مختلفة، والتفاوض يعني تنازلات محسوبة ومكاسب متبادلة.`,`التعاون الناجح هو الذي يربح فيه الجميع شيئًا حقيقيًا، لا الذي يربح فيه طرف واحد فقط.`],quizId:`q-intro-why`},{id:`intro-member-partner`,title:`العضو الكامل والشريك: ما الفرق؟`,trigger:`بداية اللعبة`,body:[`العضو الكامل يشارك في القمم والقرارات الأساسية للتجمع، بينما الشريك يتعاون في مجالات محددة دون عضوية كاملة.`,`صفة الشريك أُنشئت لتوسيع التعاون تدريجيًا، وقد تتغير أوضاع الدول مع الوقت باتفاق الأعضاء.`,`في اللعبة: الأعضاء الكاملون على طاولة القرار، والشركاء فرص تجارية وتعاون إضافية.`],quizId:`q-intro-member-partner`},{id:`intro-trade-finance`,title:`التجارة والتمويل ببساطة`,trigger:`بداية اللعبة`,body:[`التجارة أن تبيع دولتك ما تجيده وتشتري ما تحتاجه، والتمويل أن تجد مالًا لبناء مشروع اليوم وسداده من عوائده لاحقًا.`,`كل صفقة لها ثمن ومخاطرة: سعر اليوم قد يتغير غدًا، والقرض المفيد هو الذي يبني شيئًا يدر دخلًا أو خدمة.`,`راقب في اللعبة مؤشراتك: مال بلا غذاء أو طاقة لا يكفي، وغذاء بلا نقل يفسد قبل أن يصل.`],quizId:`q-intro-trade-finance`},{id:`intro-consensus`,title:`التصويت والتوافق: كيف يُتخذ القرار؟`,trigger:`بداية اللعبة`,body:[`في تجمعات كهذه غالبًا تُبنى القرارات بالتوافق: لا يمر قرار كبير إذا اعترض عليه عضو أساسي اعتراضًا قاطعًا.`,`لذلك التفاوض قبل التصويت أهم من التصويت نفسه؛ من يقنع ويقايض ويطمئن الشركاء يكسب.`,`في اللعبة، صوتك قوي لكن ثقة الشركاء أقوى: من يخسر الثقة يخسر الصفقات القادمة.`],quizId:`q-intro-consensus`},{id:`linked-port`,title:`الميناء وسلاسل الإمداد`,trigger:`عند بناء أو تطوير ميناء`,body:[`سلسلة الإمداد هي رحلة السلعة من المزرعة أو المصنع إلى بيتك: نقل وتخزين وجمارك وتوزيع.`,`الميناء الجيد يختصر الوقت والكلفة، لكنه يحتاج طرقًا ومخازن وعمالًا مدربين، وإلا تكدست البضائع على الرصيف.`,`أزمة في ممر واحد قد ترفع الأسعار في دول بعيدة؛ تنويع الطرق حماية حقيقية.`],quizId:`q-linked-port`},{id:`linked-food-crisis`,title:`أزمة الغذاء: عندما يرتفع سعر الخبز`,trigger:`عند حدوث أزمة غذاء`,body:[`يرتفع سعر الغذاء عندما يقل المحصول أو يتعطل النقل أو ترتفع كلفة الطاقة والأسمدة.`,`الحلول قصيرة المدى: مخزون احتياطي واستيراد من مصادر متنوعة ودعم موجه للأسر الأشد حاجة.`,`والحلول طويلة المدى: زراعة تصمد أمام الجفاف، ومياه تُدار بحكمة، وهدر أقل من الحقل إلى المائدة.`],quizId:`q-linked-food-crisis`},{id:`linked-green-energy`,title:`الطاقة الخضراء دون وعود سحرية`,trigger:`عند مشروع طاقة متجددة`,body:[`الشمس والرياح والمياه مصادر لا تنفد سريعًا، لكنها تحتاج شبكات وبطاريات وصيانة واستثمارًا أوليًا كبيرًا.`,`الانتقال للطاقة النظيفة تدريجي: كل دولة توازن بين كلفة اليوم وأمن الغد وفرص العمل.`,`أفضل مشروع هو الذي يناسب مكانك: شمس الصحراء غير رياح الساحل غير أنهار الجبال.`],quizId:`q-linked-green-energy`},{id:`linked-human-capital`,title:`المدرسة والمستشفى: رأس المال البشري`,trigger:`عند بناء مدرسة أو مستشفى`,body:[`رأس المال البشري هو صحة الناس وتعليمهم ومهاراتهم؛ هو ما يحول أي مشروع إلى نتيجة حقيقية.`,`مصنع بلا عمال مدربين لا يعمل، ومستشفى بلا أطباء وممرضين مبنى فارغ.`,`الاستثمار في الإنسان بطيء العائد لكنه الأبقى: طفل يتعلم اليوم يقود اقتصاد الغد.`],quizId:`q-linked-human-capital`},{id:`linked-ndb`,title:`بنك التنمية الجديد NDB`,trigger:`عند طلب تمويل بنية تحتية`,body:[`أنشأ أعضاء BRICS عام 2014 بنك التنمية الجديد (NDB) لتمويل مشروعات بنية تحتية وتنمية مستدامة.`,`البنك يقرض لمشروعات مدروسة مثل الطرق والطاقة والمياه، والقرض يُسدد لاحقًا؛ فهو ليس منحة مجانية.`,`قبل أن تقترض اسأل: هل المشروع يدر عائدًا أو يوفر كلفة تكفي للسداد؟`],quizId:`q-linked-ndb`},{id:`linked-negotiation`,title:`التفاوض والمقايضة: اكسب واكسب`,trigger:`عند بدء مفاوضة`,body:[`المفاوض الجيد يعرف ما يحتاجه، وما يستطيع التنازل عنه، وما لا يقبل المساومة عليه.`,`المقايضة الذكية: أعطِ ما كلفته عليك قليلة وقيمته عند الشريك كبيرة، وخذ ما تحتاجه فعلًا.`,`صفقة تذل الشريك اليوم قد تلغي عشر صفقات غدًا؛ السمعة رأس مال.`],quizId:`q-linked-negotiation`},{id:`linked-voting`,title:`يوم التصويت: اقرأ قبل أن تصوت`,trigger:`عند تصويت على قرار مشترك`,body:[`قبل التصويت اقرأ نص القرار: من يدفع؟ من يستفيد؟ ومتى يبدأ التنفيذ؟`,`أحيانًا يكون تعديل صغير في النص أفضل من رفض كامل يخسرك الشركاء.`,`وإذا خسرت تصويتًا، حافظ على العلاقة؛ الجولة القادمة قد تحتاج أصوات من خالفتهم اليوم.`],quizId:`q-linked-voting`},{id:`linked-payments`,title:`تسهيل المدفوعات لا يعني عملة موحدة`,trigger:`عند اتفاق مدفوعات`,body:[`تسهيل المدفوعات يعني أن تدفع الشركات لبعضها بسرعة وكلفة أقل، مثلًا بعملاتها المحلية أو بأنظمة ربط مصرفية.`,`هذا مختلف عن إصدار عملة موحدة واحدة تلغي عملات الدول؛ لا توجد عملة موحدة لـBRICS في الواقع ولا في اللعبة.`,`الفائدة العملية: تجارة أسرع واعتماد أقل على وسيط واحد، مع بقاء كل دولة مسؤولة عن عملتها.`],quizId:`q-linked-payments`}],Se=[{id:`q-intro-meaning`,type:`mcq`,q:`ما الوصف الأدق لتجمع BRICS؟`,options:[`دولة واحدة كبيرة`,`جيش مشترك`,`تجمع دول تتعاون اقتصاديًا وتنمويًا مع بقاء قرار كل دولة بيدها`,`عملة عالمية`],answer:2,explain:`BRICS إطار تعاون بين دول مستقلة، وليس دولة ولا حكومة فوق الدول.`,hint:`فكر: هل تذوب الدول الأعضاء في كيان واحد؟`},{id:`q-intro-origin`,type:`order`,q:`ما الترتيب الصحيح للأحداث؟`,options:[`مصطلح BRIC ثم أول قمة 2009 ثم انضمام جنوب أفريقيا 2011`,`انضمام جنوب أفريقيا ثم أول قمة ثم مصطلح BRIC`,`أول قمة ثم مصطلح BRIC ثم انضمام جنوب أفريقيا`,`انضمام جنوب أفريقيا ثم مصطلح BRIC ثم أول قمة`],answer:0,explain:`بدأ المصطلح اقتصاديًا، ثم قمة 2009، ثم انضمت جنوب أفريقيا فصار الاسم BRICS.`,hint:`حرف S جاء أخيرًا.`},{id:`q-intro-why`,type:`tf`,q:`صح أم خطأ: التعاون بين الدول يعني أن تربح دولة واحدة فقط دائمًا.`,options:[`صح`,`خطأ`],answer:1,explain:`التعاون المستدام يقوم على مكاسب متبادلة، وإلا انسحب الخاسرون وتوقف التعاون.`,hint:`من يستمر في اتفاق يخسر فيه دائمًا؟`},{id:`q-intro-member-partner`,type:`match`,q:`طابق: أي وصف يناسب «الدولة الشريكة»؟`,options:[`تشارك في القرارات الأساسية كعضو كامل`,`تحكم بقية الأعضاء`,`لا علاقة لها بالتجمع إطلاقًا`,`تتعاون في مجالات محددة دون عضوية كاملة`],answer:3,explain:`الشريك صفة تعاون موسع، وهي مختلفة عن العضوية الكاملة.`,hint:`الاسم نفسه يوحي: شريك لا عضو.`},{id:`q-intro-trade-finance`,type:`indicator`,q:`دولتك غنية بالمال لكن غذاءها وطاقتها منخفضان جدًا. ما الخطر الأقرب؟`,options:[`أزمة أسعار وإمداد إذا تعطل الاستيراد`,`لا خطر، المال يحل كل شيء فورًا`,`زيادة فائض الغذاء`,`انخفاض الحاجة للتجارة`],answer:0,explain:`المال وحده لا يطعم الناس إذا تعطلت الإمدادات؛ التوازن بين المؤشرات مهم.`,hint:`ماذا يحدث لو توقفت السفن أسبوعين؟`},{id:`q-intro-consensus`,type:`mcq`,q:`في قرارات التوافق، ما الأهم قبل التصويت؟`,options:[`الصراخ الأعلى`,`إخفاء نص القرار`,`إقناع الشركاء ومعالجة اعتراضاتهم بالتفاوض`,`تجاهل الأعضاء الصغار`],answer:2,explain:`التوافق يعني ألا يعترض عضو أساسي؛ لذلك التفاوض المسبق هو مفتاح القرار.`,hint:`القرار يمر عندما لا يقول أحد «لا» قاطعة.`},{id:`q-linked-port`,type:`indicator`,q:`بنيت ميناءً ضخمًا لكن الطرق والمخازن ضعيفة. ماذا يحدث غالبًا؟`,options:[`تتحرك البضائع أسرع تلقائيًا`,`لا حاجة لعمال`,`تنخفض الأسعار فورًا`,`تتكدس البضائع وترتفع الكلفة رغم الميناء`],answer:3,explain:`سلسلة الإمداد قوية بقدر أضعف حلقاتها: ميناء وطريق ومخزن وعمال معًا.`,hint:`تخيل بابًا واسعًا خلفه ممر ضيق.`},{id:`q-linked-food-crisis`,type:`mcq`,q:`أي إجراء يساعد فورًا في أزمة غذاء؟`,options:[`منع كل الاستيراد`,`استخدام مخزون احتياطي واستيراد من مصادر متنوعة ودعم الأسر الأشد حاجة`,`رفع الأسعار على الجميع`,`إغلاق الموانئ`],answer:1,explain:`تنويع المصادر والمخزون والدعم الموجه أدوات فورية، بينما الزراعة الصامدة حل طويل المدى.`,hint:`ابحث عن حلول تعمل هذا الشهر لا بعد سنوات.`},{id:`q-linked-green-energy`,type:`tf`,q:`صح أم خطأ: مشروع الطاقة المتجددة لا يحتاج أي صيانة أو شبكات بعد بنائه.`,options:[`صح`,`خطأ`],answer:1,explain:`الألواح والتوربينات تحتاج شبكات وبطاريات وصيانة واستثمارًا أوليًا.`,hint:`الكهرباء يجب أن تصل للبيوت أيضًا.`},{id:`q-linked-human-capital`,type:`match`,q:`طابق: «رأس المال البشري» يعني أساسًا…`,options:[`ذهبًا في البنك`,`عدد المباني الحكومية`,`صحة الناس وتعليمهم ومهاراتهم`,`حجم الجيش`],answer:2,explain:`الإنسان المتعلم الصحي هو من يشغل المصنع والمستشفى والميناء.`,hint:`الكلمة المفتاحية: بشري.`},{id:`q-linked-ndb`,type:`mcq`,q:`ما بنك التنمية الجديد NDB؟`,options:[`بنك أنشأه أعضاء BRICS لتمويل مشروعات تنمية وبنية تحتية بقروض تُسدد`,`منحة مجانية بلا سداد`,`شركة شحن`,`عملة موحدة`],answer:0,explain:`NDB يمول مشروعات مدروسة بقروض؛ لذلك يجب أن يدر المشروع عائدًا أو وفورات.`,hint:`بنك يعني قرضًا وسدادًا.`},{id:`q-linked-negotiation`,type:`mcq`,q:`ما المقايضة الذكية في التفاوض؟`,options:[`أخذ كل شيء وترك الشريك خاسرًا`,`إخفاء احتياجاتك تمامًا`,`رفض أي تنازل دائمًا`,`إعطاء ما كلفته عليك قليلة وقيمته عند الشريك كبيرة مقابل ما تحتاجه`],answer:3,explain:`اختلاف الاحتياجات يجعل المقايضة ممكنة: ما يفيض عندك قد ينقص عند شريكك.`,hint:`فائضك كنز عند غيرك.`},{id:`q-linked-voting`,type:`tf`,q:`صح أم خطأ: إذا خسرت تصويتًا، الأفضل قطع العلاقة مع الشركاء.`,options:[`صح`,`خطأ`],answer:1,explain:`الحفاظ على العلاقة يبقي باب الجولات القادمة مفتوحًا.`,hint:`ستحتاج أصواتهم غدًا.`},{id:`q-linked-payments`,type:`mcq`,q:`تسهيل المدفوعات بين دول BRICS يعني…`,options:[`إلغاء عملات الدول وإصدار عملة موحدة`,`منع التجارة بالعملات المحلية`,`دفعًا أسرع وأرخص بين الشركات، أحيانًا بالعملات المحلية، دون عملة موحدة`,`إغلاق البنوك المحلية`],answer:2,explain:`لا توجد عملة موحدة لـBRICS؛ التسهيل يتعلق بسرعة وكلفة الدفع فقط.`,hint:`فرق بين «طريقة الدفع» و«العملة نفسها».`}],Ce=[{term:`BRICS`,def:`تجمع دول من قارات مختلفة تتعاون في الاقتصاد والتجارة والتنمية.`,example:`تعقد دول BRICS قممًا لمناقشة التجارة والطاقة والغذاء.`,notMean:`ليست دولة واحدة ولا حكومة عالمية.`},{term:`العضو الكامل`,def:`دولة مشاركة في القمم والقرارات الأساسية للتجمع.`,example:`مصر عضو كامل منذ 2024 في نموذج اللعبة.`,notMean:`لا يعني أن الدولة فقدت استقلال قرارها.`},{term:`الشريك`,def:`دولة تتعاون مع التجمع في مجالات محددة دون عضوية كاملة.`,example:`دولة شريكة قد تشارك في مشروعات تجارية واجتماعات مختارة.`,notMean:`ليس عضوًا كاملًا ولا صوت له كالأعضاء في القرارات الأساسية.`},{term:`القمة`,def:`اجتماع رفيع المستوى لقادة أو ممثلي الدول لاتخاذ قرارات كبرى.`,example:`في القمة يُتفق على أولويات التعاون للعام التالي.`},{term:`التوافق`,def:`اتخاذ القرار بموافقة عامة دون اعتراض قاطع من عضو أساسي.`,example:`عُدل نص الاتفاق حتى تحقق التوافق بين الجميع.`,notMean:`لا يعني أن الجميع سعداء بالكامل، بل أن لا أحد يرفض رفضًا قاطعًا.`},{term:`التجارة`,def:`بيع وشراء السلع والخدمات بين الدول والشركات.`,example:`تصدر دولة الحبوب وتستورد الآلات.`},{term:`الاستثمار`,def:`وضع مال في مشروع اليوم أملًا في عائد أو خدمة لاحقًا، مع مخاطرة.`,example:`استثمار في ميناء يدر رسومًا ووظائف بعد سنوات.`,notMean:`ليس ربحًا مضمونًا؛ كل استثمار يحمل مخاطرة.`},{term:`التمويل التنموي`,def:`قروض أو دعم مالي لمشروعات تنمية مثل الطرق والطاقة والمياه.`,example:`قرض لبناء محطة مياه يخدم مدنًا كاملة.`},{term:`NDB`,def:`بنك التنمية الجديد الذي أنشأه أعضاء BRICS عام 2014 لتمويل مشروعات بنية تحتية وتنمية.`,example:`قد يمول NDB مشروع طاقة شمسية مدروس الجدوى.`,notMean:`ليس منحة مجانية؛ قروضه تُسدد.`},{term:`الأمن الغذائي`,def:`قدرة الناس على الحصول على غذاء كافٍ وآمن وبسعر محتمل باستمرار.`,example:`مخزون قمح ومصادر استيراد متنوعة يدعمان الأمن الغذائي.`,notMean:`لا يعني زراعة كل شيء محليًا بالضرورة.`},{term:`أمن الطاقة`,def:`توفر كهرباء ووقود بثبات وسعر محتمل دون انقطاعات مهددة.`,example:`تنويع مصادر الطاقة يقلل خطر الانقطاع.`},{term:`سلاسل الإمداد`,def:`رحلة السلعة من المنتج إلى المستهلك عبر نقل وتخزين وتوزيع.`,example:`قمح يُحصد ثم يُشحن ويُخزن ويُطحن ليصل خبزًا.`},{term:`العملة`,def:`نقود دولة ما التي تُسعر بها السلع وتُدفع بها الالتزامات.`,example:`لكل دولة عضو عملتها الخاصة.`},{term:`المدفوعات`,def:`طرق تحويل ثمن السلع والخدمات بين الشركات والبنوك.`,example:`دفع شركة لثمن شحنة عبر بنكها إلى بنك المورد.`,notMean:`تسهيل المدفوعات لا يعني عملة موحدة.`},{term:`البنية التحتية`,def:`المرافق الأساسية: طرق وموانئ وكهرباء ومياه واتصالات.`,example:`طريق جيد يخفض كلفة نقل المحاصيل.`},{term:`الاقتصاد الناشئ`,def:`اقتصاد نامٍ بسرعة نسبية مع دخل متوسط وحاجة لبنية تحتية واستثمار.`,example:`اقتصادات ناشئة كثيرة تسعى لوظائف وصناعة محلية.`},{term:`Global South`,def:`تعبير يشير عمومًا إلى دول نامية في أفريقيا وآسيا وأمريكا اللاتينية تسعى لصوت أكبر في الاقتصاد العالمي.`,example:`تطالب دول الجنوب العالمي بتمثيل أوسع في المؤسسات المالية.`,notMean:`ليس منظمة رسمية واحدة ولا يعني أن كل هذه الدول متفقة دائمًا.`},{term:`التعاون متعدد الأطراف`,def:`عمل عدة دول معًا عبر اتفاقات ومؤسسات مشتركة بدل التفاوض الثنائي فقط.`,example:`اتفاق جماعي على أمن الغذاء بين أعضاء التجمع.`}],M=[{year:`2006`,title:`بداية اللقاءات`,body:`بدأ وزراء خارجية البرازيل وروسيا والهند والصين لقاءات مشتركة على هامش اجتماعات دولية.`},{year:`2009`,title:`أول قمة BRIC`,body:`عُقدت أول قمة رسمية للدول الأربع، وتحول المصطلح الاقتصادي إلى تجمع سياسي واقتصادي.`},{year:`2010/2011`,title:`انضمام جنوب أفريقيا`,body:`دُعيت جنوب أفريقيا عام 2010 وشاركت عضوًا كاملًا عام 2011، فأصبح الاسم BRICS.`},{year:`2014`,title:`إنشاء بنك التنمية الجديد NDB`,body:`اتفق الأعضاء على إنشاء بنك لتمويل مشروعات البنية التحتية والتنمية المستدامة.`},{year:`2023`,title:`قرار التوسع`,body:`اتفق الأعضاء في قمة 2023 على دعوة دول جديدة للانضمام وتوسيع التجمع.`},{year:`2024`,title:`أعضاء جدد وصفة الشريك`,body:`انضم أعضاء جدد منهم مصر وإثيوبيا وإيران والإمارات، وأُنشئت صفة الدولة الشريكة لتوسيع التعاون.`},{year:`2025`,title:`إندونيسيا عضوًا كاملًا`,body:`انضمت إندونيسيا عضوًا كاملًا، وانضمت دول شريكة جديدة إلى إطار التعاون.`}],we=`ten-ten-learning-v1`,Te=`ten-ten-sim-v1`;function Ee(){return{knowledge:0,lessonsDone:[],quizCorrect:0,quizTotal:0,termsOpened:[],rewardsClaimed:[],diploXP:0,blueprints:[],simDone:[]}}function et(e){let t=typeof e==`number`?e:typeof e==`string`&&e.trim()!==``?Number(e):NaN;return Number.isFinite(t)&&t>0?t:0}function tt(e){if(!Array.isArray(e))return[];let t=[];for(let n of e)typeof n==`string`&&n!==``&&!t.includes(n)&&t.push(n);return t}function nt(e){let t=typeof e==`object`&&e&&!Array.isArray(e)?e:{},n=Math.floor(et(t.quizTotal));return{knowledge:et(t.knowledge),lessonsDone:tt(t.lessonsDone),quizCorrect:Math.min(Math.floor(et(t.quizCorrect)),n),quizTotal:n,termsOpened:tt(t.termsOpened),rewardsClaimed:tt(t.rewardsClaimed),diploXP:Math.min(et(t.diploXP),50),blueprints:tt(t.blueprints),simDone:tt(t.simDone)}}function rt(e){return{...e,lessonsDone:[...e.lessonsDone],termsOpened:[...e.termsOpened],rewardsClaimed:[...e.rewardsClaimed],blueprints:[...e.blueprints],simDone:[...e.simDone]}}function it(e){try{return typeof localStorage>`u`?null:localStorage.getItem(e)}catch{return null}}function at(e,t){try{return typeof localStorage>`u`?!1:(localStorage.setItem(e,t),!0)}catch{return!1}}function ot(){let e=it(we);if(!e)return Ee();try{return nt(JSON.parse(e))}catch{return Ee()}}function st(e){return at(we,JSON.stringify(nt(e)))}function ct(){let e=it(Te);if(!e)return null;try{let t=JSON.parse(e);return typeof t==`object`&&t&&!Array.isArray(t)?t:null}catch{return null}}function lt(e){try{return at(Te,JSON.stringify(e??null))}catch{return!1}}function ut(){let[e,t]=v.useState(`lessons`),[n,r]=v.useState(()=>ot()),[i,a]=v.useState(null),[o,s]=v.useState(null),[c,l]=v.useState(!1),[u,d]=v.useState(``),f=e=>{r(e),st(e)},p=xe.find(e=>e.id===i),m=p?Se.find(e=>e.id===p.quizId):null;return D.jsxs(`div`,{children:[D.jsx(`h2`,{children:`أكاديمية BRICS`}),D.jsxs(`p`,{className:`muted`,children:[`نقاط المعرفة: `,D.jsx(`b`,{children:n.knowledge}),` • دروس منجزة: `,n.lessonsDone.length,`/`,xe.length,` • خبرة دبلوماسية: `,n.diploXP]}),D.jsx(`div`,{className:`tabs`,role:`tablist`,"aria-label":`أقسام الأكاديمية`,children:[[`lessons`,`الدروس`],[`glossary`,`القاموس`],[`timeline`,`الخط الزمني`],[`report`,`تقرير التعلم`],[`source`,`المصدر`]].map(([n,r])=>D.jsx(`button`,{role:`tab`,"aria-selected":e===n,onClick:()=>t(n),children:r},n))}),e===`lessons`&&!p&&xe.map(e=>D.jsxs(`div`,{className:`prow`,children:[D.jsxs(`span`,{children:[n.lessonsDone.includes(e.id)?`✅ `:`📘 `,e.title,D.jsx(`br`,{}),D.jsx(`small`,{className:`muted`,children:e.trigger})]}),D.jsx(`button`,{onClick:()=>{a(e.id),s(null),l(!1)},children:`افتح`})]},e.id)),e===`lessons`&&p&&D.jsxs(`div`,{children:[D.jsx(`button`,{onClick:()=>a(null),children:`← كل الدروس`}),D.jsx(`h3`,{children:p.title}),p.body.map((e,t)=>D.jsx(`p`,{children:e},t)),m&&D.jsxs(`div`,{className:`quiz`,children:[D.jsx(`p`,{children:D.jsx(`b`,{children:m.q})}),m.options.map((e,t)=>D.jsx(`button`,{className:`optbtn`,"aria-pressed":o===t,onClick:()=>{s(t),f(function(e,t,n){let r=rt(nt(e));return typeof t!=`string`||t===``||r.lessonsDone.includes(t)||(r.lessonsDone.push(t),r.quizTotal+=1,n&&(r.quizCorrect+=1),r.knowledge+=n?10:4),r}(n,p.id,t===m.answer))},children:e},t)),o===null&&D.jsx(`button`,{onClick:()=>l(!0),children:`تلميح`}),c&&o===null&&D.jsxs(`p`,{className:`muted`,children:[`💡 `,m.hint]}),o!==null&&D.jsxs(`p`,{className:o===m.answer?`good`:`bad`,children:[o===m.answer?`✅ أحسنت. `:`↩️ حاول فهم السبب: `,m.explain]})]})]}),e===`glossary`&&D.jsxs(`div`,{children:[D.jsx(`input`,{type:`search`,"aria-label":`ابحث في القاموس`,placeholder:`ابحث عن مصطلح…`,value:u,onChange:e=>d(e.target.value),style:{width:`100%`,minHeight:44}}),Ce.filter(e=>e.term.includes(u)||e.def.includes(u)).map(e=>D.jsxs(`details`,{className:`term`,onToggle:t=>{t.target.open&&!n.termsOpened.includes(e.term)&&f({...n,termsOpened:[...n.termsOpened,e.term],knowledge:n.knowledge+1})},children:[D.jsx(`summary`,{children:e.term}),D.jsx(`p`,{children:e.def}),D.jsxs(`p`,{className:`muted`,children:[`في اللعبة: `,e.example]}),e.notMean&&D.jsxs(`p`,{className:`muted`,children:[`ما لا يعنيه: `,e.notMean]})]},e.term))]}),e===`timeline`&&M.map(e=>D.jsxs(`details`,{className:`term`,children:[D.jsxs(`summary`,{children:[e.year,` — `,e.title]}),D.jsx(`p`,{children:e.body})]},e.year)),e===`report`&&D.jsxs(`div`,{children:[D.jsx(`h3`,{children:`تقرير التعلم`}),function(e,t){let n=nt(e),r=Math.floor(et(t)),i=n.lessonsDone.length,a=r>0?Math.round(Math.min(i,r)/r*100):0,o=n.quizTotal>0?Math.round(n.quizCorrect/n.quizTotal*100):0,s=e=>Math.round(e).toLocaleString(`ar-EG`);return[r>0?`أتممت ${s(i)} من ${s(r)} درسًا (${s(a)}٪) وجمعت ${s(n.knowledge)} نقطة معرفة.`:`أتممت ${s(i)} درسًا وجمعت ${s(n.knowledge)} نقطة معرفة.`,n.quizTotal>0?`في الاختبارات أجبت صح عن ${s(n.quizCorrect)} من ${s(n.quizTotal)} (${s(o)}٪).`:`لم تبدأ اختبارات الدروس بعد.`,`فتحت ${s(n.termsOpened.length)} مصطلحًا، وخبرتك الدبلوماسية ${s(n.diploXP)} من ${s(50)}، وعندك ${s(n.blueprints.length)} مخططًا و${s(n.simDone.length)} محاكاة مكتملة و${s(n.rewardsClaimed.length)} مكافأة سيناريو.`]}(n,xe.length).map((e,t)=>D.jsx(`p`,{children:e},t)),D.jsxs(`p`,{className:`muted`,children:[`مصطلحات فتحتها: `,n.termsOpened.length,` • مخططات مشاريع: `,n.blueprints.join(`، `)||`لا شيء بعد`]})]}),e===`source`&&D.jsxs(`div`,{children:[D.jsx(`h3`,{children:`مصدر المعلومات وآخر تحديث`}),D.jsxs(`p`,{children:[`إصدار البيانات: `,me.version,` • آخر تحديث: `,me.updatedAt]}),D.jsxs(`p`,{children:[`المصدر: `,me.source,` `,me.sourceUrl&&D.jsx(`a`,{href:me.sourceUrl,target:`_blank`,rel:`noreferrer`,children:`رابط المصدر`})]}),D.jsx(`p`,{className:`muted`,children:me.disclaimer}),D.jsxs(`h4`,{children:[`الأعضاء الكاملون (`,_e(),`)`]}),he.map(e=>D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:e.name}),D.jsx(`b`,{children:e.joinedYear})]},e.id)),D.jsxs(`h4`,{children:[`الدول الشريكة (`,ge.length,`) — فئة منفصلة عن العضوية الكاملة`]}),ge.map(e=>D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:e.name}),D.jsx(`b`,{children:e.since})]},e.id))]})]})}var dt=[[`cairo`,`القاهرة`,`منتجات حرفية`,72],[`giza`,`الجيزة`,`تمور مصنعة`,70],[`alexandria`,`الإسكندرية`,`منتجات بحرية`,76],[`dakahlia`,`الدقهلية`,`أرز مجهز`,74],[`redsea`,`البحر الأحمر`,`منتجات بحرية`,73],[`beheira`,`البحيرة`,`خضروات مجففة`,71],[`fayoum`,`الفيوم`,`زيتون وزيت`,78],[`gharbia`,`الغربية`,`منسوجات`,75],[`ismailia`,`الإسماعيلية`,`مانجو مصنعة`,80],[`menofia`,`المنوفية`,`بطاطس مصنعة`,72],[`minya`,`المنيا`,`عسل أسود`,69],[`qalyubia`,`القليوبية`,`فواكه مجففة`,73],[`newvalley`,`الوادي الجديد`,`تمور فاخرة`,84],[`suez`,`السويس`,`منتجات ميناء`,74],[`aswan`,`أسوان`,`كركديه وتمور`,82],[`assiut`,`أسيوط`,`رمان مصنع`,76],[`benisuef`,`بني سويف`,`نباتات عطرية`,77],[`portsaid`,`بورسعيد`,`ملابس جاهزة`,78],[`damietta`,`دمياط`,`أثاث خشبي`,81],[`sharqia`,`الشرقية`,`منتجات زراعية`,72],[`southsinai`,`جنوب سيناء`,`أعشاب سيناء`,86],[`kafr`,`كفر الشيخ`,`أسماك مصنعة`,74],[`matrouh`,`مطروح`,`زيتون وتين`,79],[`luxor`,`الأقصر`,`حرف تراثية`,83],[`qena`,`قنا`,`سكر وقصب مصنع`,70],[`northsinai`,`شمال سيناء`,`زيت زيتون`,82],[`sohag`,`سوهاج`,`منسوجات قطنية`,76]].map(([e,t,n,r])=>({id:e,governorate:t,product:n,quality:r,unitCost:Math.round((6+r/12)*100)/100,basePrice:Math.round((9+r/7)*100)/100})),ft=[{id:`school`,name:`مدرسة`,minutes:50,delegations:6,output:`إعلان ٣ بنود`,edu:4,sat:2,trust:.6,money:35,gate:`مدرسة مبنية`},{id:`youth`,name:`مركز شباب`,minutes:90,delegations:8,output:`اتفاق ومبادرة مجتمعية`,edu:5,sat:4,trust:.9,money:55,gate:`محافظة أو رضا ٥٥`},{id:`university`,name:`جامعة`,minutes:150,delegations:11,output:`مشروع قرار بآلية تنفيذ`,edu:8,sat:3,trust:1.3,money:85,gate:`تعليم ٤٠ أو مدرسة مستوى ٢`}],pt=[[`egypt`,`مصر`,`قمح النيل`],[`india`,`الهند`,`أرز الرياح الموسمية`],[`brazil`,`البرازيل`,`قهوة الجنوب`],[`southafrica`,`جنوب أفريقيا`,`حمضيات الشتاء`],[`china`,`الصين`,`شاي الربيع`],[`russia`,`روسيا`,`قمح السهوب`]],mt={salma:`assets/asset-1.webp`,priya:`assets/asset-2.webp`,egypt:`assets/asset-5.webp`,india:`assets/asset-6.webp`,china:`assets/asset-7.webp`,russia:`assets/asset-8.webp`,brazil:`assets/asset-9.webp`,southafrica:`assets/asset-10.webp`,uae:`assets/asset-11.webp`,iran:`assets/asset-12.webp`,ethiopia:`assets/asset-13.webp`,indonesia:`assets/asset-14.webp`,saudi:`assets/asset-4.webp`};function ht(e){let t={venue:`youth`,venueSessions:{school:0,youth:0,university:0},lastVenueMonth:-99,productId:`southsinai`,stock:0,exported:0,revenue:0,demandMonth:-1,demandLeft:6,shipments:[],seasons:0,lastSeasonMonth:-99,packed:0,lastPackMonth:-99,route:0,lastRouteMonth:-99,culture:0,lastCultureMonth:-99,research:0,lastResearchMonth:-99,market:0,scaleOffers:0};return e.legacy={...t,...e.legacy||{},venueSessions:{...t.venueSessions,...e.legacy?.venueSessions||{}},shipments:Array.isArray(e.legacy?.shipments)?e.legacy.shipments:[]},e.legacy}var gt=(e,t)=>(e.buildings||[]).some(e=>e.type===t&&e.prog>=1),_t=e=>ht({...e,legacy:e.legacy?{...e.legacy}:void 0}),vt=[{id:`egypt`,system:`غذاء وممرات`,lesson:`تأمين الغذاء لا يعني الشراء فقط؛ الممر والمخزون والميناء سلسلة واحدة.`,blueprint:`صوامع وممر غذائي`,resource:{kind:`food`,amount:120},trust:8,scenarioId:`grain-deal`,voteReason:`أثبتّ أنك تحمي الغذاء والممرات معًا.`,requirement:`مزرعة أو ميناء في مدينتك`,met:e=>gt(e,`farm`)||gt(e,`port`)},{id:`india`,system:`تجارة وميزان`,lesson:`السعر العادل يوازن الفلاح والسوق والشريك، فلا يربح طرف بخسارة الجميع.`,blueprint:`دفتر أسعار عادل`,resource:{kind:`money`,amount:90},trust:8,scenarioId:`payments-facilitation`,voteReason:`ميزانك عادل ومدفوعات تجارتك واضحة.`,requirement:`مهمة عالم أو أول تصدير منتجات`,met:e=>(e.stats?.missions||0)>=1||(_t(e).exported||0)>0},{id:`china`,system:`صناعة وسلاسل إمداد`,lesson:`المصنع وحده لا يكفي؛ الخامة والطاقة والنقل والبيانات سلسلة واحدة.`,blueprint:`خط تجميع وسلسلة إمداد`,resource:{kind:`money`,amount:110},trust:8,scenarioId:`tech-cooperation`,voteReason:`صناعتك مربوطة بسلسلة إمداد لا تنقطع عند أول أزمة.`,requirement:`مصنع في مدينتك`,met:e=>gt(e,`factory`)},{id:`brazil`,system:`زراعة ومواسم`,lesson:`من يقرأ مواسم الشركاء يحصد طوال السنة ولا يزاحم سوقًا واحدًا.`,blueprint:`تقويم مواسم بريكس`,resource:{kind:`food`,amount:110},trust:8,scenarioId:`grain-deal`,voteReason:`زراعتك تعرف المواسم وتحترم أسواق الشركاء.`,requirement:`مزرعة أو إتمام سلسلة مواسم`,met:e=>gt(e,`farm`)||(_t(e).seasons||0)>=1},{id:`russia`,system:`طاقة`,lesson:`الطاقة أمن وتمويل وصيانة، لا مجرد مورد يُباع اليوم ويُنسى غدًا.`,blueprint:`شبكة طاقة وصيانة`,resource:{kind:`energy`,amount:90},trust:8,scenarioId:`renewable-energy`,voteReason:`طاقتك مخططة ومصانة، لا رهينة صدمة واحدة.`,requirement:`محطة طاقة في مدينتك`,met:e=>gt(e,`power`)},{id:`southafrica`,system:`معادن وموانئ`,lesson:`قيمة المعدن تكبر حين يتصل المنجم بالميناء والتصنيع والوظائف.`,blueprint:`رصيف معادن وتصنيع`,resource:{kind:`money`,amount:100},trust:8,scenarioId:`trade-corridor`,voteReason:`موانئك تحوّل الموارد إلى قيمة ووظائف.`,requirement:`ميناء في مدينتك`,met:e=>gt(e,`port`)},{id:`uae`,system:`لوجستيات`,lesson:`اللوجستيات ثقة وسرعة وبيانات؛ الشحنة المتأخرة تخسر قبل أن تصل.`,blueprint:`مركز لوجستي ذكي`,resource:{kind:`money`,amount:100},trust:8,scenarioId:`trade-corridor`,voteReason:`شحناتك تصل بثقة وسرعة يعتمد عليها الشركاء.`,requirement:`ميناء أو أول تصدير منتجات`,met:e=>gt(e,`port`)||(_t(e).exported||0)>0},{id:`iran`,system:`ممرات وطاقة`,lesson:`الممر الضيق يحتاج هدوءًا وبدائل، لا مغامرة تعطل الطاقة والتجارة.`,blueprint:`خطة ممرات وبدائل طاقة`,resource:{kind:`energy`,amount:85},trust:8,scenarioId:`renewable-energy`,voteReason:`تعرف قيمة الممرات وتملك بدائل عند الخطر.`,requirement:`محطة طاقة أو ميناء`,met:e=>gt(e,`power`)||gt(e,`port`)},{id:`ethiopia`,system:`نمو وسكان`,lesson:`النمو الحقيقي مدارس وصحة وغذاء يصل الناس، لا أرقام سكان فقط.`,blueprint:`مدارس نمو وخدمات ريفية`,resource:{kind:`food`,amount:90},trust:8,scenarioId:`education-health-exchange`,voteReason:`نموّك يصل الناس بالتعليم والصحة والغذاء.`,requirement:`محافظة واحدة على الأقل`,met:e=>(e.provinces||[]).length>=1},{id:`indonesia`,system:`جزر وتجارة بحرية`,lesson:`ربط الجزر بالموانئ والبيانات يجعل البحر طريقًا لا حاجزًا.`,blueprint:`شبكة ربط جزر وموانئ`,resource:{kind:`money`,amount:95},trust:8,scenarioId:`trade-corridor`,voteReason:`بحرك يربط ولا يفصل، وتجارتك تعرف الطريق.`,requirement:`ميناء أو إتمام طريق ملاحي`,met:e=>gt(e,`port`)||(_t(e).route||0)>=1},{id:`saudi`,system:`طاقة وتمويل`,lesson:`التمويل القوي ينوّع الاقتصاد ويبني أصلًا يخدم بعد انتهاء القرض.`,blueprint:`صندوق تنويع وتمويل مشروعات`,resource:{kind:`money`,amount:130},trust:8,scenarioId:`ndb-infrastructure`,voteReason:`تمويلك يبني تنويعًا حقيقيًا لا إنفاقًا عابرًا.`,requirement:`خزانة أو محطة طاقة`,met:e=>gt(e,`treasury`)||gt(e,`power`)}],yt=e=>vt.find(t=>t.id===e);function bt(e){let t=e.twelfthChair&&typeof e.twelfthChair==`object`?e.twelfthChair:{};return e.twelfthChair={keys:t.keys&&typeof t.keys==`object`?t.keys:{},tradeOffer:t.tradeOffer||null},e.twelfthChair}var xt=e=>Object.keys(bt({...e,twelfthChair:e.twelfthChair?{...e.twelfthChair,keys:{...e.twelfthChair.keys||{}}}:void 0}).keys).filter(e=>vt.some(t=>t.id===e)).length,St=t({computeReadiness:()=>rn});function Ct(e,...t){for(let e of t){if(typeof e==`number`&&Number.isFinite(e))return e;if(typeof e==`string`&&e.trim()!==``){let t=Number(e);if(Number.isFinite(t))return t}}return e}function wt(e,t=0,n=100){return Number.isFinite(e)?Math.min(n,Math.max(t,e)):t}var Tt=e=>wt(e),Et=(e,t)=>t>0?wt(e/t*100):0,N=e=>Math.round(wt(e)),P=e=>(Number.isFinite(e)?Math.round(e):0).toLocaleString(`ar-EG`);function en(e){return Array.isArray(e)?e:[]}function tn(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}var nn=(e,t)=>e.filter(e=>e.type===t&&e.done).length;function rn(e,t=[]){let n=tn(e)?e:{},r=tn(n.economy)?n.economy:{},i=tn(n.politics)?n.politics:{},a=tn(n.population)?n.population:{},o=tn(n.military)?n.military:{},s=tn(n.budget)?n.budget:{},c=Tt(Ct(0,n.leg,n.legitimacy,i.legitimacy)),l=Tt(Ct(0,n.sat,n.satisfaction,i.satisfaction)),u=Tt(Ct(0,n.edu,n.education,a.education)),d=Tt(Ct(0,n.health,a.health)),f=Tt(Ct(0,n.army,o.army,n.readiness,o.readiness)),p=Ct(0,n.money,r.money),m=Math.max(0,Ct(0,n.food,r.food)),h=Math.max(0,Ct(0,n.energy,r.energy)),g=Math.max(0,Ct(0,n.pop,a.population)),_=Math.max(0,Ct(0,n.debt,r.debt)),v=en(n.provinces).length,y=function(e){return en(e.buildings).filter(tn).map(e=>{let t=Ct(NaN,e.prog,e.progress),n=Number.isNaN(t)?!0:t>1?t>=100:t>=1;return{type:typeof e.type==`string`?e.type:``,done:n}})}(n),b=y.filter(e=>e.done).length,x=nn(y,`port`),S=nn(y,`factory`),ee=nn(y,`farm`),C=nn(y,`power`),w=nn(y,`school`),T=nn(y,`hospital`),te=nn(y,`barracks`),E=nn(y,`palace`)>0,ne=nn(y,`treasury`)>0,re=function(e){let t=new Map,n=e.agreements;if(Array.isArray(n)){for(let e of n)if(typeof e==`string`&&e)t.has(e)||t.set(e,``);else if(tn(e)){let n=[e.countryId,e.id,e.country,e.partnerId].find(e=>typeof e==`string`&&e!==``);if(n&&!t.has(n)){let r=[e.type,e.kind,e.name].find(e=>typeof e==`string`&&e!==``);t.set(n,r??``)}}}else if(tn(n))for(let[e,r]of Object.entries(n))r&&t.set(e,typeof r==`string`?r:``);return t}(n),ie=function(e){let t=en(e).filter(tn).filter(e=>typeof e.id==`string`&&e.id!==``).map(e=>({...e,id:e.id,name:typeof e.name==`string`&&e.name!==``?e.name:e.id}));return t.length>0?t:he.map(e=>({id:e.id,name:e.name}))}(t),ae=Math.max(1,Math.round(Ct(he.length,_e()))),oe=tn(n.twelfthChair)&&tn(n.twelfthChair.keys)?n.twelfthChair.keys:{},se=vt.filter(e=>oe[e.id]).length,ce=ie.map(e=>{let t=function(e,t){let n=tn(e.trust)?e.trust:null,r=en(e.relations).filter(tn).find(e=>e.countryId===t.id||e.id===t.id);return Tt(Ct(0,n?n[t.id]:void 0,r?r.trust:void 0,t.trust))}(n,e),r=yt(e.id),i=!!oe[e.id],a=t>=55&&i,o=re.has(e.id),s=re.get(e.id)??``,c=o?s?`، وتدعمها اتفاقية ${s} قائمة`:`، وتدعمها اتفاقية قائمة`:`، ولا اتفاقية قائمة بعد`,l;return l=!i&&r?`مفتاح الكرسي الثاني عشر لم يصل بعد: اخرج ببعثة ${e.name} لتعلّم ${r.system} وارجع بمخطط «${r.blueprint}».`:i&&r&&t>=55?`🔑 ${r.voteReason} الثقة ${P(t)}٪${c}.`:t>=75?`ثقة عالية (${P(t)}٪)${c} — تصويت مؤكد بنعم.`:a?`الثقة (${P(t)}٪) فوق عتبة ${P(55)}٪${c} — تميل للتصويت بنعم.`:t>=40?`الثقة (${P(t)}٪) قريبة لكنها دون عتبة ${P(55)}٪${c} — تحتاج دفعًا أخيرًا.`:`الثقة منخفضة (${P(t)}٪)${c} — لن تصوّت بنعم الآن.`,{id:e.id,name:e.name,trust:N(t),yes:a,reason:l}}),le=ce.length>0?ce.reduce((e,t)=>e+t.trust,0)/ce.length:0,ue=ce.filter(e=>e.yes).length,de=wt(Et(p,1800)-Et(_,900)*.5),fe=wt(S*25+ee*15+x*20),D=g>0?Et(m/g,12):Et(m,600),pe=Tt(Ct(wt(w*20+T*10+S*15),n.tech,n.technology)),O=[{id:`institutions`,label:`مؤسسات/شرعية`,score:N(c*.5+l*.2+Et(v,4)*.15+((E?60:0)+(ne?40:0))*.15),detail:`الشرعية ${P(c)}٪ والرضا ${P(l)}٪، و${P(v)} محافظة${E?`، والقصر قائم`:`، بلا قصر بعد`}${ne?` والخزانة قائمة`:` وبلا خزانة بعد`}.`},{id:`population-finance`,label:`سكان وإنتاج واستدامة مالية`,score:N(Et(g,150)*.3+fe*.35+de*.35),detail:`السكان ${P(g)} ألف، والخزانة ${P(p)}${_>0?` بدَين ${P(_)}`:` بلا دَين`}، والإنتاج من ${P(S)} مصنع و${P(ee)} مزرعة و${P(x)} ميناء.`},{id:`economy-trade`,label:`اقتصاد وتجارة وميناء`,score:N(Et(x,2)*.35+Et(S,3)*.25+de*.25+Et(re.size,ae)*.15),detail:`${P(x)} ميناء و${P(S)} مصنع، والخزانة ${P(p)}، و${P(re.size)} اتفاقية تفتح أبواب التجارة.`},{id:`food-energy-infra`,label:`غذاء وطاقة وبنية`,score:N(D*.4+Et(h,100)*.3+Et(b,8)*.3),detail:`مخزون الغذاء ${P(m)} والطاقة ${P(h)}، و${P(ee)} مزرعة و${P(C)} محطة طاقة ضمن ${P(b)} منشأة مكتملة.`},{id:`education-health-tech`,label:`تعليم وصحة وتقنية`,score:N(u*.4+d*.35+pe*.25),detail:`التعليم ${P(u)}٪ والصحة ${P(d)}٪، و${P(w)} مدرسة و${P(T)} مستشفى${Ct(0,s.school)>0?` وميزانية تعليم ${P(Ct(0,s.school))}`:``}.`},{id:`defense`,label:`دفاع`,score:N(f*.75+Et(te,2)*.25),detail:`قوة الجيش ${P(f)}٪ و${P(te)} ثكنة تدريب.`},{id:`agreements`,label:`سجل اتفاقيات`,score:N(Et(re.size,ae)),detail:`${P(re.size)} اتفاقية قائمة من أصل ${P(ae)} دولة عضو كاملة.`},{id:`member-trust`,label:`ثقة الأعضاء`,score:N(le*.7+(ce.length>0?ue/ce.length*100:0)*.3),detail:`متوسط الثقة ${P(le)}٪، ومفاتيح الكرسي الثاني عشر ${P(se)}/${P(vt.length)}، و${P(ue)} من ${P(ce.length)} دولة جاهزة للتصويت بنعم.`}],me=O.reduce((e,t)=>e+t.score,0)/O.length,ge=[{label:`الشرعية ${P(48)}٪ على الأقل`,ok:c>=48,detail:`الشرعية الحالية ${P(c)}٪.`},{label:`محافظتان على الأقل`,ok:v>=2,detail:`عدد المحافظات ${P(v)}.`},{label:`متوسط ثقة الأعضاء ${P(38)}٪ على الأقل`,ok:le>=38,detail:`متوسط الثقة الحالي ${P(le)}٪.`},{label:`ميناء أو مصنع مكتمل`,ok:x>0||S>0,detail:`${P(x)} ميناء و${P(S)} مصنع مكتمل.`},{label:`مخزون غذاء فوق ${P(90)}`,ok:m>90,detail:`مخزون الغذاء الحالي ${P(m)}.`},{label:`رضا الشعب ${P(45)}٪ على الأقل`,ok:l>=45,detail:`الرضا الحالي ${P(l)}٪.`},{label:`مفاتيح الكرسي الثاني عشر ${P(vt.length)}/${P(vt.length)} للعضوية الكاملة`,ok:se>=vt.length,detail:`معك ${P(se)} مفتاحًا؛ طلب «دولة مهتمة» يبدأ قبل اكتمالها، والجلوس على الكرسي يلزمها كلها.`}];return{elements:O,overall:me,checklist:ge,canApply:ge.slice(0,6).every(e=>e.ok),vote:ce}}function an({S:e,countries:t,apply:n}){let r=rn(e,t);return D.jsxs(`div`,{children:[D.jsx(`h2`,{children:`مؤشر جاهزية BRICS`}),D.jsxs(`p`,{className:`muted`,children:[`أهلية لعب تعليمية مبسطة، ليست شروطًا رسمية حقيقية للعضوية. المرحلة الحالية: `,D.jsx(`b`,{children:C(e.bricsStage)}),` • الأعضاء الكاملون في بيانات اللعبة: `,_e()]}),D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:`الجاهزية العامة`}),D.jsx(`span`,{className:`bar`,children:D.jsx(`i`,{style:{width:r.overall+`%`}})}),D.jsxs(`b`,{children:[Math.round(r.overall),`٪`]})]}),r.elements.map(e=>D.jsxs(`div`,{className:`prow`,children:[D.jsxs(`span`,{children:[e.label,D.jsx(`br`,{}),D.jsx(`small`,{className:`muted`,children:e.detail})]}),D.jsx(`span`,{className:`bar`,children:D.jsx(`i`,{style:{width:Math.max(0,Math.min(100,e.score))+`%`}})}),D.jsx(`b`,{children:Math.round(e.score)})]},e.id)),D.jsx(`h3`,{children:`قائمة تحقق تقديم طلب الانضمام`}),r.checklist.map((e,t)=>D.jsxs(`div`,{className:`prow`,children:[D.jsxs(`span`,{children:[e.ok?`✅`:`⬜`,` `,e.label]}),D.jsx(`small`,{className:`muted`,children:e.detail})]},t)),e.bricsStage===0&&D.jsxs(D.Fragment,{children:[D.jsx(`button`,{className:`bigbtn`,disabled:!r.canApply,onClick:n,children:r.canApply?`📨 تقديم طلب الانضمام إلى بريكس`:`أكمل قائمة التحقق أولًا`}),D.jsx(`p`,{className:`muted`,children:`وإن وصلت جاهزيتك مستوى كبيرًا (٦٥٪) ولم ترسل الطلب، فبريكس نفسه يرسل إليك دعوة الانضمام.`})]}),e.bricsStage>0&&D.jsxs(`p`,{className:`muted`,children:[e.bricsInvited?`دعوة بريكس وصلتك بنفسها لأن دولتك بلغت مستوى كبيرًا. `:``,`ملفك قيد الحملة الدبلوماسية: مهمات وتحالفات وتفاوض من خريطة العالم، ثم تصويت الإجماع.`]}),D.jsx(`h3`,{children:`مواقف الأعضاء وأسبابها`}),r.vote.map(e=>D.jsxs(`div`,{className:`prow`,children:[D.jsxs(`span`,{children:[e.yes?`✅`:`⛔`,` `,e.name,D.jsx(`br`,{}),D.jsx(`small`,{className:`muted`,children:e.reason})]}),D.jsxs(`b`,{children:[Math.round(e.trust),`٪`]})]},e.id))]})}var on=[{id:`grain-deal`,title:`اتفاقية حبوب مستقرة`,theme:`الأمن الغذائي`,agenda:[`سعر قمح ثابت لعامين`,`جدول شحنات مضمون من موانئ الشركاء`,`مخزون احتياطي مشترك للطوارئ`],memos:[{from:`وزارة التموين (خيالية)`,text:`المخزون يكفي أربعة أشهر؛ أي تأخير شحنة سيرفع الأسعار في الأسواق.`},{from:`اتحاد المزارعين (خيالي)`,text:`ندعم الاتفاق إذا لم يُغرق السوق المحلي ويُضعف مزارعينا.`}],options:[{label:`عقد طويل بسعر ثابت مع حد أدنى للشراء المحلي`,gain:`غذاء مستقر وأسعار هادئة وحماية للمزارع المحلي`,cost:`التزام مالي لعامين حتى لو انخفض السعر العالمي`,risk:`إذا انهار السعر العالمي ستدفع أكثر من السوق`,horizon:`عامان`,effects:{budget:-8,trust:6,food:12,energy:0,knowledge:2}},{label:`شراء قصير الأجل من عدة مصادر`,gain:`مرونة وحرية تغيير المورد حسب السعر`,cost:`لا ضمان للشحنات وقت الأزمات`,risk:`قفزة أسعار مفاجئة تضرب الأسر`,horizon:`ستة أشهر`,effects:{budget:-3,trust:2,food:5,energy:0,knowledge:1}},{label:`استثمار مشترك في صوامع ومخزون احتياطي`,gain:`حماية طويلة من الصدمات وتقليل الهدر`,cost:`كلفة بناء وتشغيل كبيرة في البداية`,risk:`بطء التنفيذ قبل موسم الحصاد`,horizon:`ثلاث سنوات`,effects:{budget:-12,trust:8,food:9,energy:-1,knowledge:4}}],reward:{knowledge:18,diplo:6,resource:{kind:`food`,amount:80},blueprint:`صوامع تخزين حديثة`}},{id:`trade-corridor`,title:`ممر تجاري أسرع`,theme:`التجارة وسلاسل الإمداد`,agenda:[`تخفيض زمن التخليص الجمركي`,`ربط ميناء بطريق بري وسكة حديد`,`تبادل بيانات الشحن إلكترونيًا`],memos:[{from:`هيئة الميناء (خيالية)`,text:`الشاحنات تنتظر يومين عند البوابة؛ المشكلة إجراءات لا أرصفة.`},{from:`غرفة التجارة (خيالية)`,text:`كل يوم تأخير يرفع كلفة السلع على المستهلك.`}],options:[{label:`نافذة جمركية إلكترونية واحدة`,gain:`تخليص أسرع وشفافية أعلى وكلفة أقل`,cost:`تدريب موظفين وتحديث أنظمة`,risk:`مقاومة من المستفيدين من التعقيد القديم`,horizon:`سنة`,effects:{budget:-5,trust:5,food:3,energy:1,knowledge:6}},{label:`توسيع أرصفة الميناء فقط`,gain:`سفن أكبر وشحنات أكثر`,cost:`استثمار ضخم دون حل اختناق الطرق`,risk:`تكدس أكبر على البوابات والطرق`,horizon:`ثلاث سنوات`,effects:{budget:-14,trust:3,food:2,energy:-2,knowledge:2}},{label:`اتفاق ممر متكامل: ميناء وطريق وسكة وبيانات`,gain:`سلسلة إمداد كاملة أسرع وأرخص`,cost:`تنسيق معقد بين جهات ودول`,risk:`تأخر أي حلقة يعطل بقية الحلقات`,horizon:`أربع سنوات`,effects:{budget:-11,trust:9,food:6,energy:2,knowledge:5}}],reward:{knowledge:20,diplo:7,resource:{kind:`money`,amount:90},blueprint:`نافذة جمركية إلكترونية`}},{id:`renewable-energy`,title:`طاقة متجددة تناسب مكاننا`,theme:`أمن الطاقة والمناخ`,agenda:[`محطة شمسية أو رياح حسب طبيعة المنطقة`,`بطاريات وشبكة تتحمل التذبذب`,`تدريب فنيين محليين للصيانة`],memos:[{from:`شركة الكهرباء (خيالية)`,text:`الطلب يزيد صيفًا؛ أي مشروع بلا بطاريات سيخيب وقت الذروة.`},{from:`مجلس المدينة (خيالي)`,text:`الأهالي يريدون وظائف محلية لا معدات مستوردة فقط.`}],options:[{label:`محطة كبيرة واحدة بسرعة`,gain:`قدرة كهربائية كبيرة في وقت قصير`,cost:`اعتماد على خبراء ومعدات من الخارج`,risk:`عطل واحد يوقف قدرة كبيرة`,horizon:`سنتان`,effects:{budget:-12,trust:4,food:0,energy:12,knowledge:3}},{label:`محطات صغيرة موزعة مع تدريب محلي`,gain:`وظائف ومهارات وصمود إذا تعطلت محطة`,cost:`تنفيذ أبطأ وإدارة أكثر تعقيدًا`,risk:`تفاوت جودة التنفيذ بين المواقع`,horizon:`ثلاث سنوات`,effects:{budget:-9,trust:7,food:1,energy:9,knowledge:8}},{label:`ترشيد وشبكة ذكية أولًا ثم توليد`,gain:`هدر أقل وفاتورة أهدأ قبل أي بناء كبير`,cost:`نتائج غير مرئية سياسيًا في البداية`,risk:`لا يضيف قدرة جديدة إذا نما الطلب بسرعة`,horizon:`سنة ونصف`,effects:{budget:-4,trust:5,food:0,energy:6,knowledge:7}}],reward:{knowledge:22,diplo:5,resource:{kind:`energy`,amount:85},blueprint:`محطة طاقة شمسية مع بطاريات`}},{id:`education-health-exchange`,title:`تبادل تعليمي وصحي`,theme:`رأس المال البشري`,agenda:[`منح دراسية متبادلة في تخصصات ناقصة`,`تدريب أطباء وممرضين ومعلمين`,`مكتبة ومناهج رقمية مشتركة`],memos:[{from:`وزارة التعليم (خيالية)`,text:`نحتاج معلمي علوم ورياضيات في المناطق البعيدة قبل أي شيء.`},{from:`نقابة الأطباء (خيالية)`,text:`التدريب مفيد إذا عاد المتدربون لخدمة مستشفياتهم لا للهجرة الدائمة.`}],options:[{label:`منح كثيرة سريعة دون شروط عودة`,gain:`أعداد كبيرة تتعلم في الخارج بسرعة`,cost:`كلفة عالية واحتمال عدم عودة كثيرين`,risk:`هجرة العقول تفرغ المستشفيات والمدارس`,horizon:`سنتان`,effects:{budget:-8,trust:4,food:0,energy:0,knowledge:9}},{label:`برنامج متوازن: منح بشرط خدمة وتدريب محلي مشترك`,gain:`مهارات تعود وتنتشر محليًا`,cost:`إدارة ومتابعة دقيقة للبرنامج`,risk:`بطء ظهور النتائج`,horizon:`أربع سنوات`,effects:{budget:-6,trust:8,food:1,energy:0,knowledge:12}},{label:`منصة رقمية فقط دون سفر`,gain:`وصول واسع بكلفة قليلة`,cost:`لا بديل عن التدريب العملي في الطب والهندسة`,risk:`ضعف الإنترنت في المناطق الأشد حاجة`,horizon:`سنة`,effects:{budget:-2,trust:3,food:0,energy:-1,knowledge:6}}],reward:{knowledge:28,diplo:8,resource:{kind:`money`,amount:40},blueprint:`منصة تعلم رقمية مشتركة`}},{id:`ndb-infrastructure`,title:`بنية تحتية بتمويل NDB`,theme:`التمويل التنموي`,agenda:[`اختيار مشروع واحد ذي عائد واضح`,`دراسة جدوى وشفافية تعاقد`,`خطة سداد من رسوم أو وفورات المشروع`],memos:[{from:`وزارة المالية (خيالية)`,text:`القرض ليس منحة؛ أرونا من أين سيُسدد قبل التوقيع.`},{from:`أهالي المنطقة (خياليون)`,text:`نريد طريقًا آمنًا ومياه نظيفة، لا مشروعًا للصور فقط.`}],options:[{label:`مشروع مياه وصرف يقلل المرض والهدر`,gain:`صحة أفضل ووفورات علاج ومياه`,cost:`عائد مالي مباشر محدود للسداد`,risk:`صيانة مهملة تعيد المشكلة بعد سنوات`,horizon:`خمس سنوات`,effects:{budget:-7,trust:9,food:4,energy:1,knowledge:5}},{label:`طريق برسوم عبور يمول سداده`,gain:`نقل أسرع وعائد واضح للسداد`,cost:`رسوم قد تثقل الفقراء والسائقين`,risk:`حركة مرور أقل من المتوقع`,horizon:`أربع سنوات`,effects:{budget:-5,trust:4,food:5,energy:2,knowledge:3}},{label:`تأجيل القرض وإصلاح المشروعات القائمة أولًا`,gain:`لا دين جديد وصيانة تحمي أصولًا موجودة`,cost:`احتياجات جديدة تبقى بلا حل`,risk:`تدهور البنية القائمة أكثر`,horizon:`سنتان`,effects:{budget:2,trust:2,food:1,energy:1,knowledge:4}}],reward:{knowledge:20,diplo:6,resource:{kind:`money`,amount:110},blueprint:`محطة معالجة مياه`}},{id:`tech-cooperation`,title:`تعاون تقني بلا تبعية`,theme:`التقنية والابتكار`,agenda:[`نقل معرفة وتدريب مهندسين محليين`,`حماية البيانات وخصوصية المواطنين`,`صيانة وقطع غيار متاحة محليًا`],memos:[{from:`هيئة الاتصالات (خيالية)`,text:`أي نظام لا نستطيع صيانته بأنفسنا سيتحول إلى عبء.`},{from:`جمعية حماية المستهلك (خيالية)`,text:`بيانات الناس ليست سلعة في أي اتفاق.`}],options:[{label:`شراء نظام جاهز مغلق بسرعة`,gain:`تشغيل سريع وخدمة فورية`,cost:`اعتماد كامل على المورد الأجنبي`,risk:`توقف الخدمة إذا اختلفنا مع المورد`,horizon:`سنة`,effects:{budget:-9,trust:2,food:0,energy:1,knowledge:3}},{label:`شراكة بتدريب ونقل معرفة وبيانات محلية`,gain:`قدرة محلية دائمة وثقة أعلى`,cost:`تنفيذ أبطأ وتفاوض أصعب`,risk:`نقص كفاءات محلية في البداية`,horizon:`ثلاث سنوات`,effects:{budget:-7,trust:8,food:1,energy:2,knowledge:12}},{label:`تجربة صغيرة في مدينة واحدة أولًا`,gain:`اختبار آمن قبل التعميم وكلفة محدودة`,cost:`فوائد محدودة النطاق مؤقتًا`,risk:`نجاح المدينة التجريبية قد لا يتكرر في الريف`,horizon:`سنة ونصف`,effects:{budget:-3,trust:5,food:0,energy:1,knowledge:7}}],reward:{knowledge:26,diplo:6,resource:{kind:`money`,amount:60},blueprint:`مركز تدريب تقني محلي`}},{id:`payments-facilitation`,title:`تسهيل مدفوعات التجارة`,theme:`المدفوعات لا عملة موحدة`,agenda:[`ربط أنظمة الدفع بين البنوك لتقليل زمن التحويل`,`إمكان الدفع بالعملات المحلية في صفقات محددة`,`شفافية رسوم التحويل للشركات الصغيرة`],memos:[{from:`البنك المركزي (خيالي)`,text:`نسهل الدفع ونخفض الكلفة، لكن عملتنا تبقى عملتنا؛ لا عملة موحدة في هذا الاتفاق.`},{from:`اتحاد الشركات الصغيرة (خيالي)`,text:`رسوم التحويل الحالية تأكل هامش ربحنا في كل شحنة.`}],options:[{label:`ربط مصرفي تدريجي مع رقابة وشفافية رسوم`,gain:`تحويل أسرع وأرخص للشركات الصغيرة`,cost:`تحديث أنظمة وامتثال مصرفي دقيق`,risk:`أعطال أو ثغرات أمنية في البداية`,horizon:`سنتان`,effects:{budget:-4,trust:7,food:2,energy:0,knowledge:6}},{label:`اتفاق دفع بالعملات المحلية لسلع محددة فقط`,gain:`اعتماد أقل على وسيط واحد في صفقات الغذاء والطاقة`,cost:`تقلب أسعار الصرف بين العملات`,risk:`تراكم عملة شريك لا تجد ما تشتريه بها`,horizon:`سنة ونصف`,effects:{budget:-2,trust:6,food:3,energy:2,knowledge:5}},{label:`الإبقاء على النظام الحالي دون تغيير`,gain:`لا كلفة تغيير ولا مخاطر جديدة`,cost:`رسوم وبطء يستمران على الشركات`,risk:`تخلف تنافسي أمام شركاء أسرع`,horizon:`فوري`,effects:{budget:0,trust:-2,food:0,energy:0,knowledge:0}}],reward:{knowledge:18,diplo:7,resource:{kind:`money`,amount:70}}}];function sn({grant:e,S:t,mutate:n}){let[r,i]=v.useState(()=>ct()?.member||null),[a,o]=v.useState(()=>ct()?.venue||`university`),[s,c]=v.useState(null),[l,u]=v.useState(null),[d,f]=v.useState(``),[p,m]=v.useState(()=>ot()),h=he.find(e=>e.id===r),g=h?yt(h.id):void 0,_=bt({...t,twelfthChair:t.twelfthChair?{...t.twelfthChair,keys:{...t.twelfthChair.keys||{}}}:void 0}),y=!!(h&&_.keys[h.id]),b=on.find(e=>e.id===s),x=i=>{if(!b||!h)return;let{state:a,granted:o}=function(e,t,n){let r=rt(nt(e));if(typeof t!=`string`||t===``||(r.simDone.includes(t)||r.simDone.push(t),r.rewardsClaimed.includes(t)))return{state:r,granted:!1};let i=typeof n==`number`?{diploXP:n}:n??{};r.rewardsClaimed.push(t),r.diploXP=Math.min(r.diploXP+et(i.diploXP??i.diplo??i.xp),50),r.knowledge+=et(i.knowledge);let a=[...typeof i.blueprint==`string`?[i.blueprint]:[],...tt(i.blueprints)];for(let e of a)e!==``&&!r.blueprints.includes(e)&&r.blueprints.push(e);return{state:r,granted:!0}}(p,b.id,b.reward),s=a,c=``,l=!!g&&b.id===g.scenarioId;l&&g&&!y?g.met(t)?(n(e=>{let t=bt(e);return t.keys[h.id]={system:g.system,blueprint:g.blueprint,voteReason:g.voteReason,month:e.year*12+e.month},e.trust[h.id]=Math.max(0,Math.min(100,(e.trust[h.id]||0)+g.trust)),g.resource.kind===`money`?e.money+=g.resource.amount:g.resource.kind===`food`?e.food+=g.resource.amount:e.energy+=g.resource.amount,e.stats.missions++,``}),s.blueprints.includes(g.blueprint)||(s={...s,blueprints:[...s.blueprints,g.blueprint]}),c=` رجعت البعثة بمفتاح ${h.name} للكرسي الثاني عشر: نظام ${g.system}، مخطط «${g.blueprint}»، +${g.resource.amount} ${g.resource.kind===`money`?`مال`:g.resource.kind===`food`?`غذاء`:`طاقة`}، ثقة +${g.trust}. سبب تصويتها: ${g.voteReason}`):c=` البعثة نجحت، لكن مفتاح ${h.name} ينتظر شرطه: ${g.requirement}. أكمله ثم أعد بعثة المفتاح.`:l&&g&&y&&(c=` مفتاح ${h.name} معك أصلًا؛ لا مكافأة مفتاح مكررة.`),m(s),st(s),lt({member:r,lastScenario:b.id,at:new Date().toISOString()}),o&&e(b.reward.resource.kind,b.reward.resource.amount),f(`قرارك: ${i.label}. المكسب: ${i.gain} التكلفة: ${i.cost} المخاطرة: ${i.risk} الأفق: ${i.horizon}. `+(o?`انتقلت مكافأة محدودة لدولتك الأساسية: +${b.reward.knowledge} معرفة، +${b.reward.diplo} خبرة دبلوماسية، +${b.reward.resource.amount} ${b.reward.resource.kind===`money`?`مال`:b.reward.resource.kind===`food`?`غذاء`:`طاقة`}${b.reward.blueprint?`، ومخطط `+b.reward.blueprint:``}.`:`أنجزت هذا السيناريو من قبل؛ لا مكافأة سيناريو مكررة حتى لا ينكسر توازن دولتك.`)+c)},S=ft.find(e=>e.id===a)||ft[2];return D.jsxs(`div`,{children:[D.jsx(`h2`,{children:`مسار المحاكاة`}),D.jsx(`img`,{className:`venueHero`,src:`assets/ten-ten-simulation-v8.webp`,alt:`وفود جامعات ومدارس ومراكز شباب في محاكاة بريكس`}),D.jsx(`p`,{className:`muted`,children:`مسار الجامعات والمدارس ومراكز الشباب: اختر مكان المحاكاة، ثم كوّن وفدك وحاكِ دولة عضو وتفاوض بيدك. نموذج تعليمي مبسط، مندوبون خياليون فقط.`}),D.jsx(`div`,{className:`venueGrid`,role:`group`,"aria-label":`مكان المحاكاة`,children:ft.map(e=>D.jsxs(`button`,{"data-testid":`sim-venue-`+e.id,"aria-pressed":a===e.id,onClick:()=>{o(e.id),lt({member:r,venue:e.id})},children:[D.jsx(`b`,{children:e.name}),D.jsxs(`small`,{children:[e.minutes,` دقيقة • `,e.delegations,` وفود`,D.jsx(`br`,{}),e.output]})]},e.id))}),D.jsxs(`p`,{className:`good`,"data-testid":`sim-venue-info`,children:[`محاكاة `,S.name,`: `,S.delegations,` وفود في `,S.minutes,` دقيقة، والمخرج `,S.output,`.`]}),!h&&he.map(e=>D.jsxs(`div`,{className:`prow`,children:[D.jsxs(`span`,{children:[D.jsxs(`b`,{children:[_.keys[e.id]?`🔑`:`🪑`,` `,e.name]}),` — مفتاح `,yt(e.id)?.system,D.jsx(`br`,{}),D.jsxs(`small`,{className:`muted`,children:[`قوة: `,e.strengths[0],` • تحدٍّ: `,e.challenges[0],D.jsx(`br`,{}),`شرط المفتاح: `,yt(e.id)?.requirement]})]}),D.jsx(`button`,{onClick:()=>{i(e.id),lt({member:e.id})},children:`اخرج ببعثتها`})]},e.id)),h&&!b&&D.jsxs(`div`,{children:[D.jsx(`button`,{onClick:()=>i(null),children:`← كل الأعضاء`}),D.jsxs(`h3`,{children:[h.name,` — ملف المحاكاة`]}),D.jsxs(`p`,{children:[`نقاط القوة: `,h.strengths.join(`، `)]}),D.jsxs(`p`,{children:[`التحديات: `,h.challenges.join(`، `)]}),D.jsxs(`p`,{children:[`أولويات التعاون: `,h.priorities.join(`، `)]}),D.jsxs(`p`,{children:[`مؤشر النجاح: `,h.successMetric]}),g&&D.jsxs(`div`,{className:`optcard`,"data-testid":`chair-key-card`,children:[D.jsxs(`h4`,{children:[y?`🔑`:`🪑`,` مفتاح `,h.name,`: `,g.system]}),D.jsx(`p`,{children:g.lesson}),D.jsxs(`p`,{children:[`المخطط: `,D.jsx(`b`,{children:g.blueprint}),` • الموارد: +`,g.resource.amount,` `,g.resource.kind===`money`?`مال`:g.resource.kind===`food`?`غذاء`:`طاقة`,` • الثقة +`,g.trust]}),D.jsxs(`p`,{children:[`سبب تصويتها عند نجاح البعثة: `,g.voteReason]}),D.jsx(`p`,{className:g.met(t)?`good`:`bad`,children:y?`المفتاح معك في حفظ Ten Ten.`:g.met(t)?`شرط المفتاح مكتمل: `+g.requirement:`شرط المفتاح لم يكتمل: `+g.requirement})]}),D.jsxs(`p`,{className:`muted`,children:[`ابتدائي تقريبي: اقتصاد `,h.initial.economy,` • غذاء `,h.initial.food,` • طاقة `,h.initial.energy,` • تجارة `,h.initial.trade,` • تقنية `,h.initial.tech]}),D.jsx(`h4`,{children:`بعثة المفتاح واجتماعات أخرى`}),on.map(e=>D.jsxs(`div`,{className:`prow`,children:[D.jsxs(`span`,{children:[g&&e.id===g.scenarioId?`بعثة المفتاح: `:(p.simDone.includes(e.id),``),e.title,D.jsx(`br`,{}),D.jsx(`small`,{className:`muted`,children:e.theme})]}),D.jsx(`button`,{onClick:()=>{c(e.id),u(null),f(``)},children:`حضّر للاجتماع`})]},e.id))]}),h&&b&&D.jsxs(`div`,{children:[D.jsxs(`button`,{onClick:()=>c(null),children:[`← سيناريوهات `,h.name]}),D.jsx(`h3`,{children:b.title}),D.jsx(`h4`,{children:`١) اختر أجندة الاجتماع`}),b.agenda.map(e=>D.jsx(`button`,{className:`optbtn`,"aria-pressed":l===e,onClick:()=>u(e),children:e},e)),D.jsx(`h4`,{children:`٢) مذكرات الدول الأخرى`}),b.memos.map((e,t)=>D.jsxs(`p`,{children:[D.jsxs(`b`,{children:[e.from,`:`]}),` `,e.text]},t)),D.jsx(`h4`,{children:`٣) تفاوض وقرّر`}),b.options.map((e,t)=>D.jsxs(`div`,{className:`optcard`,children:[D.jsx(`p`,{children:D.jsx(`b`,{children:e.label})}),D.jsxs(`p`,{className:`muted`,children:[`المكسب: `,e.gain,` • التكلفة: `,e.cost,` • المخاطرة: `,e.risk,` • الأفق: `,e.horizon]}),D.jsx(`button`,{disabled:!l,onClick:()=>x(e),children:l?`وقّع هذا الخيار`:`اختر الأجندة أولًا`})]},t)),d&&D.jsx(`p`,{className:`good`,children:d})]})]})}function cn({S:e}){let t=ot(),n=ct();return D.jsxs(`div`,{children:[D.jsx(`h2`,{children:`مركز التعاون`}),D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:`وضع اللعب الحالي`}),D.jsx(`b`,{children:e.started?`بناء دولة جديدة`:`لم تُؤسس بعد`})]}),D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:`دولة المحاكاة الأخيرة`}),D.jsx(`b`,{children:he.find(e=>e.id===n?.member)?.name||`لا شيء بعد`})]}),D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:`اتفاقيات دولتك`}),D.jsx(`b`,{children:(e.agreements||[]).length})]}),D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:`مفاتيح الكرسي الثاني عشر`}),D.jsxs(`b`,{children:[Object.keys(bt({...e,twelfthChair:e.twelfthChair?{...e.twelfthChair,keys:{...e.twelfthChair.keys||{}}}:void 0}).keys).length,` / 11`]})]}),D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:`سيناريوهات منجزة`}),D.jsx(`b`,{children:t.simDone.length})]}),D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:`نقاط معرفة / خبرة دبلوماسية`}),D.jsxs(`b`,{children:[t.knowledge,` / `,t.diploXP]})]}),D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:`مخططات انتقلت لدولتك`}),D.jsx(`b`,{children:t.blueprints.join(`، `)||`لا شيء بعد`})]}),D.jsx(`p`,{className:`muted`,children:`المكافآت محدودة ومسجلة المصدر ولا تتكرر لنفس السيناريو؛ المعرفة هي المكسب الأساسي والموارد مساعدة لا شراء للفوز.`})]})}var ln=(e,t=0,n=100)=>Math.max(t,Math.min(n,e)),un=e=>e.year*12+e.month,dn=(e,t,n=1)=>(e.buildings||[]).some(e=>e.type===t&&e.prog>=1&&e.lvl>=n);function fn({S:e,countries:t,mutate:n,openPanel:r,openWorldMission:i,track:a=`play`}){let o=ht({...e}),[s,c]=v.useState(o.venue||`youth`),[l,u]=v.useState(o.productId||`southsinai`),[d,f]=v.useState(6),[p,m]=v.useState(`india`),[h,g]=v.useState(0),[_,y]=v.useState(0),[b,x]=v.useState(0),[S,ee]=v.useState(0),[C,w]=v.useState(`أنظمة مسار اللعب مرتبة في رحلته: إنتاج وتصدير، ثم تجارة وتفاوض وثقافة وبحث؛ وكلها تغذي دولتك موارد وثقة وتقدمًا نحو طلب بريكس.`),T=v.useMemo(()=>dt.find(e=>e.id===l)||dt[20],[l]),te=t.find(e=>e.id===p)||t[1],E=e=>{let t=``;n(n=>t=e(n,ht(n))),w(t)},ne=t=>un(e)-t<1,re=()=>E((e,n)=>{let r=ft.find(e=>e.id===s);return(r.id===`school`?dn(e,`school`):r.id===`youth`?e.provinces.length>0||e.sat>=55:e.edu>=40||dn(e,`school`,2))?ne(n.lastVenueMonth)?`جلسة هذا الشهر تمت. مرّر شهرًا وارجع بوفود جديدة.`:(n.venue=s,n.venueSessions[s]++,n.lastVenueMonth=un(e),e.edu=ln(e.edu+r.edu),e.sat=ln(e.sat+r.sat),e.leg=ln(e.leg+2),e.money+=r.money,t.slice(0,r.delegations).forEach(t=>{e.trust[t.id]=ln((e.trust[t.id]||0)+r.trust)}),e.stats.missions++,`جلسة ${r.name} (${r.minutes} دقيقة، ${r.delegations} وفود) أخرجت ${r.output}: تعليم +${r.edu}، رضا +${r.sat}، ثقة الوفود +${r.trust}، دعم +${r.money}.`):`جلسة ${r.name} مقفلة: يلزم ${r.gate}. ابنِ دولتك أولًا ثم عد.`}),ie=()=>E((e,t)=>{if(!dn(e,`farm`)&&!dn(e,`factory`))return`إنتاج منتج المحافظة يحتاج مزرعة أو مصنعًا في مدينتك 3D.`;let n=Math.round(T.unitCost*d*4),r=Math.round(d*3),i=Math.round(d*2);return e.money<n||e.food<r||e.energy<i?`التكلفة غير متاحة: ${n} مال و${r} غذاء و${i} طاقة.`:(e.money-=n,e.food-=r,e.energy-=i,t.productId=l,t.stock+=d,`أنتجت ${d} من ${T.product} (${T.governorate}) بجودة ${T.quality}. المخزون الآن ${t.stock}.`)}),ae=()=>E((e,t)=>{if(!dn(e,`port`))return`التصدير يحتاج ميناءً على ساحل مدينتك. ابنِ الميناء ثم صدّر.`;if(t.stock<d)return`المخزون ${t.stock} لا يكفي لتصدير ${d}. أنتج أولًا.`;let n=un(e);t.demandMonth!==n&&(t.demandMonth=n,t.demandLeft=6);let r=Math.min(d,t.demandLeft),i=d-r,a=Math.round((r*T.basePrice+i*T.basePrice*.5)*6),o=Math.round(24+d*3);return e.money<o?`تكلفة الشحن ${o} أكبر من خزانتك.`:(t.stock-=d,t.demandLeft=Math.max(0,t.demandLeft-d),t.exported+=d,t.revenue+=a,e.money+=Math.round(a/2)-o,e.trust[p]=ln((e.trust[p]||0)+2),t.shipments.push({to:p,qty:d,total:a,arriveMonth:n+1,product:T.product}),e.stats.missions++,`صدّرت ${d} ${T.product} إلى ${te.name}: ${r} بسعر كامل و${i} بنصف السعر. نصف القيمة ${Math.round(a/2)} وصل، والباقي مع الشحنة الشهر القادم، وثقة ${te.who} +٢.`)}),oe=()=>{let e=!1;E((t,n)=>{if(n.stock<d)return`عرض الميزان يحتاج مخزون ${d} من ${T.product}. أنتج أولًا.`;let r=Math.round(T.basePrice*d*6);return t.twelfthChair=t.twelfthChair||{keys:{},tradeOffer:null},t.twelfthChair.tradeOffer={product:T.product,governorate:T.governorate,qty:d,dest:p,price:r},e=!0,`عرض ${T.product} من ${T.governorate} جاهز على ميزان ${te.who}: ${d} وحدات بقيمة ${r}. وازِن السعر بيدك، والنجاح يضيف قيمة العرض وثقة.`}),e&&i(p)},se=e=>{e===pt[h][0]?h<5?(g(h+1),w(`زامنت ${pt[h][1]}. التالي: ${pt[h+1][1]}.`)):(g(0),E((e,t)=>dn(e,`farm`)?ne(t.lastSeasonMonth)?`حصاد هذا الشهر تم. المواسم لا تُستعجل.`:(t.seasons++,t.lastSeasonMonth=un(e),e.food+=180,e.money+=70,[`india`,`brazil`,`china`].forEach(t=>{e.trust[t]=ln((e.trust[t]||0)+1.5)}),`سنة كاملة متزامنة بين ست دول: غذاء +١٨٠، مال +٧٠، وثقة الهند والبرازيل والصين +١٫٥.`):`سلسلة المواسم تحتاج مزرعة في مدينتك.`)):(g(0),w(`خرجت من نافذة الموسم. ابدأ السلسلة من قمح النيل وراقب ترتيب الحصاد.`))},ce=[`egypt`,`uae`,`india`,`china`,`brazil`,`southafrica`],le=e=>{e===ce[_]?_<5?(y(_+1),w(`اترص صندوق ${t.find(t=>t.id===e)?.name}. التالي في التفريغ: ${t.find(e=>e.id===ce[_+1])?.name}.`)):(y(0),E((e,t)=>dn(e,`port`)?ne(t.lastPackMonth)?`عنبر هذا الشهر اترص. سفينة جديدة الشهر القادم.`:(t.packed++,t.lastPackMonth=un(e),e.money+=90,[`egypt`,`uae`,`india`].forEach(t=>{e.trust[t]=ln((e.trust[t]||0)+1.5)}),`رصّ بترتيب التفريغ اكتمل بتخليص سريع: مال +٩٠ وثقة مصر والإمارات والهند +١٫٥.`):`رصّ التفريغ يحتاج ميناءً.`)):w(`الصندوق برا منطقة تفريغه وهيتزنق. رصّ بترتيب الموانئ الظاهر.`)},ue=e=>E((t,n)=>{if(!dn(t,`port`))return`الطريق الملاحي يبدأ من ميناء مدينتك. ابنِه أولًا.`;if(ne(n.lastRouteMonth))return`قافلة هذا الشهر أبحرت. انتظر الشهر القادم.`;let r=un(t)%3==0;if(n.route++,n.lastRouteMonth=un(t),e===`bab`&&r)return t.money-=35,t.trust.china=ln((t.trust.china||0)+1),`ضابط العمليات حذّر: عاصفة عند باب المندب ضربت القافلة، خسارة ٣٥، لكن لي وي قدّر شجاعتك: ثقة الصين +١.`;let i=e===`bab`?130:95;return t.money+=i,t.energy+=18,[`china`,`uae`].forEach(e=>{t.trust[e]=ln((t.trust[e]||0)+2)}),e===`bab`?`عبرت باب المندب وسبقت المنافس: مال +${i} وطاقة +١٨ وثقة الصين والإمارات +٢.`:`لففت حول أفريقيا عبر جبل طارق بأمان: مال +${i} وطاقة +١٨ وثقة الصين والإمارات +٢، بلا مخاطرة عاصفة.`}),de=e=>E((t,n)=>{if(n.market++,e===`buyFood`){let e=Math.round(t.price*1.2);return t.money<e?`شراء الغذاء يحتاج ${e}.`:(t.money-=e,t.food+=120,`اشتريت غذاء من السوق بسعر ${Math.round(t.price)}: غذاء +١٢٠.`)}if(e===`sellFood`){if(t.food<120)return`لا غذاء فائض للبيع.`;let e=Math.round(t.price*1.1);return t.food-=120,t.money+=e,`بعت فائض الغذاء: مال +${e}.`}return e===`buyEnergy`?t.money<90?`شراء الطاقة يحتاج ٩٠.`:(t.money-=90,t.energy+=45,`اشتريت طاقة: +٤٥ لمصانعك ومدينتك.`):t.energy<45?`لا طاقة فائضة للبيع.`:(t.energy-=45,t.money+=80,`بعت طاقة فائضة: مال +٨٠.`)}),fe=[`indonesia`,`brazil`,`indonesia`,`brazil`],pe=e=>{e===fe[b]?b<3?(x(b+1),w(`إيقاع ماشي. كمّل التبادل الثقافي.`)):(x(0),E((e,t)=>ne(t.lastCultureMonth)?`مهرجان هذا الشهر تم.`:(t.culture++,t.lastCultureMonth=un(e),e.sat=ln(e.sat+4),e.edu=ln(e.edu+2),[`indonesia`,`brazil`].forEach(t=>{e.trust[t]=ln((e.trust[t]||0)+2.5)}),`باتيك ساري وكابويرا لونا فتحا بابًا لا تفتحه السياسة: رضا +٤ وتعليم +٢ وثقة إندونيسيا والبرازيل +٢٫٥.`))):(x(0),w(`انقطع إيقاع الثقافة. باتيك إندونيسيا ثم كابويرا البرازيل بالتناوب.`))},O=[`school`,`factory`,`power`,`port`],me=e=>{e===O[S]?S<3?(ee(S+1),w(`عقدة اتوصلت. كمّل شبكة البحث.`)):(ee(0),E((e,t)=>dn(e,`school`)?ne(t.lastResearchMonth)?`بحث هذا الشهر اكتمل.`:(t.research++,t.lastResearchMonth=un(e),e.edu=ln(e.edu+6),e.energy+=30,e.leg=ln(e.leg+2),`شبكة البحث اكتملت من المدرسة للميناء: تعليم +٦ وطاقة +٣٠ وشرعية +٢.`):`شبكة البحث تبدأ بمدرسة في مدينتك.`)):(ee(0),w(`عقدة البحث انقطعت. وصّل: مدرسة ← مصنع ← طاقة ← ميناء.`))},he=({who:e,img:t,title:n})=>D.jsxs(`div`,{className:`legacyHead`,children:[D.jsx(`img`,{src:t,alt:`أفاتار `+e}),D.jsxs(`div`,{children:[D.jsx(`h3`,{children:n}),D.jsx(`small`,{children:e})]})]});return D.jsxs(`div`,{className:`legacy`,children:[D.jsx(`h2`,{children:`أنظمة Ten Ten`}),D.jsx(`p`,{className:`muted`,children:`نفس الشغل القديم 2D بالدول والشخصيات والأفاتارات، مرتبًا داخل رحلة Ten Ten ومربوطًا بمدينتك Kenney 3D: كل نظام يغذي مواردك وثقتك وتقدمك، ومدينتك تفتح أنظمته بمبانيها ومحافظاتها.`}),D.jsx(`p`,{className:`good`,"data-testid":`legacy-msg`,children:C}),D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:`مخزون منتج المحافظة / صدّرت / إيراد`}),D.jsxs(`b`,{children:[o.stock,` / `,o.exported,` / `,o.revenue]})]}),D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:`جلسات مدرسة/شباب/جامعة`}),D.jsxs(`b`,{children:[o.venueSessions.school,`/`,o.venueSessions.youth,`/`,o.venueSessions.university]})]}),D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:`مواسم/رصّ/طرق/ثقافة/بحث`}),D.jsxs(`b`,{children:[o.seasons,`/`,o.packed,`/`,o.route,`/`,o.culture,`/`,o.research]})]}),D.jsxs(`section`,{children:[D.jsx(he,{who:`${te.who} — مندوب ${te.name}`,img:mt[p]||mt.salma,title:`٢ • تصدير منتجات المحافظات المحلية`}),D.jsxs(`label`,{children:[`المحافظة والمنتج `,D.jsx(`select`,{"aria-label":`منتج المحافظة`,value:l,onChange:e=>u(e.target.value),children:dt.map(e=>D.jsxs(`option`,{value:e.id,children:[e.governorate,` — `,e.product,` (جودة `,e.quality,`)`]},e.id))})]}),D.jsxs(`label`,{children:[`الكمية `,d,D.jsx(`input`,{"aria-label":`كمية المنتج`,type:`range`,min:`1`,max:`16`,value:d,onChange:e=>f(+e.target.value)})]}),D.jsxs(`label`,{children:[`دولة التصدير `,D.jsx(`select`,{"aria-label":`دولة التصدير`,value:p,onChange:e=>m(e.target.value),children:t.map(e=>D.jsxs(`option`,{value:e.id,children:[e.name,` — `,e.who]},e.id))})]}),D.jsx(`p`,{className:`muted`,children:`أول ٦ وحدات كل شهر بسعر الجودة الكامل والزائد بنصف السعر، كما في النظام القديم. الشحنة تصل الشهر القادم بباقي قيمتها وثقة إضافية.`}),D.jsx(`button`,{"data-testid":`produce-product`,onClick:ie,children:`أنتج المنتج`}),` `,D.jsx(`button`,{className:`bigbtn`,"data-testid":`export-product`,onClick:ae,children:`صدّر من الميناء`}),` `,D.jsx(`button`,{"data-testid":`scale-offer`,onClick:oe,children:`اعرض المنتج على الميزان`}),D.jsx(`p`,{className:`muted`,children:`العرض التجاري ينتقل معك إلى ميزان مندوب الدولة 2D؛ نجاح المهمة يبيع العرض ويضيف قيمته وثقة الدولة.`})]}),D.jsxs(`section`,{children:[D.jsx(he,{who:`بريا — سلسلة مواسم بريكس`,img:mt.priya,title:`٢ • إنتاج: سلسلة مواسم بريكس`}),D.jsxs(`p`,{children:[`زامِن نوافذ الحصاد بالترتيب: `,pt.map((e,t)=>D.jsxs(`span`,{children:[t<h?`✅`:t===h?`☀️`:`○`,` `,e[1],` `]},e[0]))]}),D.jsx(`div`,{className:`legacyGrid`,children:pt.map(e=>D.jsxs(`button`,{"data-testid":`season-`+e[0],onClick:()=>se(e[0]),children:[D.jsx(`img`,{src:mt[e[0]],alt:`أفاتار `+e[1]}),D.jsx(`b`,{children:e[1]}),D.jsx(`small`,{children:e[2]})]},e[0]))})]}),D.jsxs(`section`,{children:[D.jsx(he,{who:`مريم — رصّ بترتيب التفريغ`,img:mt.uae,title:`٣ • تجارة: رصّ الصناديق في العنبر`}),D.jsxs(`p`,{children:[`رصّ كل صندوق في منطقة ميناء تفريغه: `,ce.map((e,n)=>D.jsxs(`span`,{children:[n<_?`✅`:n===_?`📦`:`○`,` `,t.find(t=>t.id===e)?.name,` `]},e))]}),D.jsx(`div`,{className:`legacyGrid`,children:ce.map(e=>{let n=t.find(t=>t.id===e);return D.jsxs(`button`,{"data-testid":`pack-`+e,onClick:()=>le(e),children:[D.jsx(`img`,{src:mt[e],alt:`أفاتار `+n?.who}),D.jsx(`b`,{children:n?.name}),D.jsx(`small`,{children:n?.who})]},e)})})]}),D.jsxs(`section`,{children:[D.jsx(he,{who:`ضابط العمليات ولي وي — الطريق الملاحي`,img:mt.china,title:`٣ • تجارة: الطريق البحري والعواصف`}),D.jsx(`p`,{className:`muted`,children:`باب المندب أسرع وأخطر عند العاصفة، ولفة أفريقيا عبر جبل طارق أبطأ وآمنة. ضابط العمليات يبطئ الوقت عند الخطر كما في النظام القديم.`}),D.jsx(`button`,{"data-testid":`route-bab`,onClick:()=>ue(`bab`),children:`⛴ اعبر باب المندب`}),` `,D.jsx(`button`,{"data-testid":`route-cape`,onClick:()=>ue(`cape`),children:`🧭 لف حول أفريقيا`})]}),D.jsxs(`section`,{children:[D.jsx(he,{who:`سلمى — سوق الغذاء والطاقة`,img:mt.salma,title:`٣ • سوق Ten Ten`}),D.jsxs(`p`,{children:[`سعر الغذاء الآن `,Math.round(e.price),`، والطاقة `,Math.round(e.energy),`.`]}),D.jsx(`button`,{"data-testid":`market-buy-food`,onClick:()=>de(`buyFood`),children:`اشترِ غذاء`}),` `,D.jsx(`button`,{onClick:()=>de(`sellFood`),children:`بع فائض الغذاء`}),` `,D.jsx(`button`,{onClick:()=>de(`buyEnergy`),children:`اشترِ طاقة`}),` `,D.jsx(`button`,{onClick:()=>de(`sellEnergy`),children:`بع طاقة فائضة`})]}),a===`simulation`&&D.jsxs(`section`,{children:[D.jsx(he,{who:`سلمى وبريا — وفود المدارس والشباب والجامعات`,img:mt.salma,title:`٤ • أكاديمية الوفود: مدرسة ومركز شباب وجامعة`}),D.jsx(`div`,{className:`legacyGrid`,children:ft.map(e=>D.jsxs(`button`,{"data-testid":`venue-`+e.id,"aria-pressed":s===e.id,onClick:()=>c(e.id),children:[D.jsx(`b`,{children:e.name}),D.jsxs(`small`,{children:[e.minutes,` دقيقة • `,e.delegations,` وفود`,D.jsx(`br`,{}),e.output,D.jsx(`br`,{}),`يلزم: `,e.gate]})]},e.id))}),D.jsx(`button`,{className:`bigbtn`,"data-testid":`run-venue`,onClick:re,children:`اعقد جلسة أكاديمية الوفود`}),D.jsx(`p`,{className:`muted`,children:`وفود المدرسة ومركز الشباب والجامعة تتدرب على التفاوض، وترفع التعليم والرضا والشرعية وثقة دول المفاتيح.`})]}),D.jsxs(`section`,{children:[D.jsx(he,{who:`ساري ولونا — باتيك وكابويرا`,img:mt.indonesia,title:`٤ • ثقافة تفتح الثقة`}),D.jsxs(`p`,{children:[`بدّل الإيقاع: باتيك إندونيسيا ← كابويرا البرازيل ← باتيك ← كابويرا. الخطوة `,b+1,`/٤`]}),D.jsxs(`button`,{"data-testid":`culture-indonesia`,onClick:()=>pe(`indonesia`),children:[D.jsx(`img`,{className:`miniAvatar`,src:mt.indonesia,alt:`أفاتار ساري`}),` باتيك ساري`]}),` `,D.jsxs(`button`,{"data-testid":`culture-brazil`,onClick:()=>pe(`brazil`),children:[D.jsx(`img`,{className:`miniAvatar`,src:mt.brazil,alt:`أفاتار لونا`}),` كابويرا لونا`]})]}),D.jsxs(`section`,{children:[D.jsx(he,{who:`بريا — شبكة بحث من المدرسة للميناء`,img:mt.priya,title:`٥ • بحث وتقنية نحو الأكاديمية والاتفاقيات`}),D.jsxs(`p`,{children:[`وصّل العقد: مدرسة ← مصنع ← طاقة ← ميناء. الخطوة `,S+1,`/٤`]}),[[`school`,`مدرسة`],[`factory`,`مصنع`],[`power`,`طاقة`],[`port`,`ميناء`]].map(([e,t])=>D.jsx(`button`,{"data-testid":`research-`+e,onClick:()=>me(e),children:t},e))]}),D.jsx(`p`,{className:`muted`,children:`الميزان والتفاوض وتحميل الشحنات وقيادة القافلة والتوقيع والتدريب من خريطة العالم 2D بالشخصيات، وبنك NDB والقمة والأزمات والاتفاقيات داخل Ten Ten كما هي؛ وكلها تصب في نفس الخزانة والثقة والتقدم.`})]})}var pn=e=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e)?e:(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function mn(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:pn(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var hn=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},gn=e=>{let t=hn(e);return t.charAt(0).toUpperCase()+t.slice(1)},_n=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},vn={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function yn(e){return e!=null}function bn(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??vn.width,a=e.size??e.height??vn.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?_n(...c):_n(`lucide`,...s,...c),u=t.strokeWidth??vn[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??vn.width)/Number(t.size??t.width??vn.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(vn).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&yn(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&yn(t.width)&&{[r(`width`)]:t.width},...`height`in t&&yn(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function xn(e,t={}){return bn(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var Sn=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},Cn=y.createContext({}),wn=y.forwardRef(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:m=2,absoluteStrokeWidth:h=!1,nonScalingStroke:g=!1,color:_=`currentColor`,className:v=``}=y.useContext(Cn)??{},b=Sn(d),[x,S,ee=[]]=xn(u,{color:e??_,width:n??t??p,height:r??t??p,strokeWidth:i??m,absoluteStrokeWidth:a??h,nonScalingStroke:o??g,className:_n(v,s),hasA11yProp:b,attributes:d});return y.createElement(x,{ref:f,...S},[...ee.map(([e,t])=>y.createElement(e,t)),...Array.isArray(c)?c:[c]])});function F(e,t=[],n=[]){let r=typeof e==`string`?mn(e,t,n):e,i=y.forwardRef(({className:e,...t},n)=>y.createElement(wn,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=gn(r.name)),i}var Tn={name:`armchair`,size:24,node:[[`path`,{d:`M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3`,key:`irtipd`}],[`path`,{d:`M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z`,key:`1qyhux`}],[`path`,{d:`M5 18v2`,key:`ppbyun`}],[`path`,{d:`M19 18v2`,key:`gy7782`}]]};Tn.node;var En=F(Tn),er={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]};er.node;var tr=F(er),nr={name:`bird`,size:24,node:[[`path`,{d:`M16 7h.01`,key:`1kdx03`}],[`path`,{d:`M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20`,key:`oj1oa8`}],[`path`,{d:`m20 7 2 .5-2 .5`,key:`12nv4d`}],[`path`,{d:`M10 18v3`,key:`1yea0a`}],[`path`,{d:`M14 17.75V21`,key:`1pymcb`}],[`path`,{d:`M7 18a6 6 0 0 0 3.84-10.61`,key:`1npnn0`}]]};nr.node;var rr=F(nr),ir={name:`building-complex`,size:24,node:[[`path`,{d:`M10 12h4`,key:`a56b0p`}],[`path`,{d:`M10 8h4`,key:`1sr2af`}],[`path`,{d:`M14 21v-3a2 2 0 0 0-4 0v3`,key:`1rgiei`}],[`path`,{d:`M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2`,key:`secmi2`}],[`path`,{d:`M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16`,key:`16ra0t`}]],aliases:[`building-2`]};ir.node;var ar=F(ir),or={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};or.node;var sr=F(or),cr={name:`circle`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]]};cr.node;var lr=F(cr),ur={name:`crown`,size:24,node:[[`path`,{d:`M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z`,key:`1vdc57`}],[`path`,{d:`M5 21h14`,key:`11awu3`}]]};ur.node;var dr=F(ur),fr={name:`earth`,size:24,node:[[`path`,{d:`M21.54 15H17a2 2 0 0 0-2 2v4.54`,key:`1djwo0`}],[`path`,{d:`M7 3.34V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17`,key:`15o9aq`}],[`path`,{d:`M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05`,key:`f02343`}],[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]],aliases:[`globe-2`]};fr.node;var pr=F(fr),mr={name:`graduation-cap`,size:24,node:[[`path`,{d:`M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`,key:`j76jl0`}],[`path`,{d:`M22 10v6`,key:`1lu8f3`}],[`path`,{d:`M6 12.5V16a6 3 0 0 0 12 0v-3.5`,key:`1r8lef`}]]};mr.node;var hr=F(mr),gr={name:`handshake`,size:24,node:[[`path`,{d:`m11 17 2 2a1 1 0 1 0 3-3`,key:`efffak`}],[`path`,{d:`m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4`,key:`9pr0kb`}],[`path`,{d:`m21 3 1 11h-2`,key:`1tisrp`}],[`path`,{d:`M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3`,key:`1uvwmv`}],[`path`,{d:`M3 4h8`,key:`1ep09j`}]]};gr.node;var _r=F(gr),I={name:`house`,size:24,node:[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`,key:`5wwlr5`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`,key:`r6nss1`}]],aliases:[`home`]};I.node;var vr=F(I),yr={name:`key-round`,size:24,node:[[`path`,{d:`M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z`,key:`1s6t7t`}],[`circle`,{cx:`16.5`,cy:`7.5`,r:`.5`,fill:`currentColor`,key:`w0ekpg`}]]};yr.node;var br=F(yr),xr={name:`landmark`,size:24,node:[[`path`,{d:`M10 18v-7`,key:`wt116b`}],[`path`,{d:`M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z`,key:`yxxwt6`}],[`path`,{d:`M14 18v-7`,key:`vav6t3`}],[`path`,{d:`M18 18v-7`,key:`aexdmj`}],[`path`,{d:`M3 22h18`,key:`8prr45`}],[`path`,{d:`M6 18v-7`,key:`1ivflk`}]]};xr.node;var Sr=F(xr),Cr={name:`layout-grid`,size:24,node:[[`rect`,{width:`7`,height:`7`,x:`3`,y:`3`,rx:`1`,key:`1g98yp`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`3`,rx:`1`,key:`6d4xhi`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`14`,rx:`1`,key:`nxv5o0`}],[`rect`,{width:`7`,height:`7`,x:`3`,y:`14`,rx:`1`,key:`1bb6yr`}]]};Cr.node;var wr=F(Cr),Tr={name:`map`,size:24,node:[[`path`,{d:`M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z`,key:`169xi5`}],[`path`,{d:`M15 5.764v15`,key:`1pn4in`}],[`path`,{d:`M9 3.236v15`,key:`1uimfh`}]]};Tr.node;var Er=F(Tr),ei={name:`play`,size:24,node:[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`,key:`10ikf1`}]]};ei.node;var ti=F(ei),ni={name:`scale`,size:24,node:[[`path`,{d:`M12 3v18`,key:`108xh3`}],[`path`,{d:`m19 8 3 8a5 5 0 0 1-6 0zV7`,key:`zcdpyk`}],[`path`,{d:`M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1`,key:`1yorad`}],[`path`,{d:`m5 8 3 8a5 5 0 0 1-6 0zV7`,key:`eua70x`}],[`path`,{d:`M7 21h10`,key:`1b0cd5`}]]};ni.node;var ri=F(ni),ii={name:`scroll-text`,size:24,node:[[`path`,{d:`M15 12h-5`,key:`r7krc0`}],[`path`,{d:`M15 8h-5`,key:`1khuty`}],[`path`,{d:`M19 17V5a2 2 0 0 0-2-2H4`,key:`zz82l3`}],[`path`,{d:`M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3`,key:`1ph1d7`}]]};ii.node;var ai=F(ii),oi={name:`settings`,size:24,node:[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,key:`1i5ecw`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]};oi.node;var si=F(oi),ci={name:`shield`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}]]};ci.node;var li=F(ci),ui={name:`sparkles`,size:24,node:[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]],aliases:[`stars`]};ui.node;var di=F(ui),fi={name:`user-round`,size:24,node:[[`circle`,{cx:`12`,cy:`8`,r:`5`,key:`1hypcn`}],[`path`,{d:`M20 21a8 8 0 0 0-16 0`,key:`rfgkzh`}]],aliases:[`user-2`]};fi.node;var pi=F(fi),mi=(e,t)=>(e.buildings||[]).some(e=>e.type===t&&e.prog>=1),hi=(e,t,n)=>t.filter(t=>(e.trust?.[t.id]||0)>=n).length;function gi(e,t=[]){let n=ht({...e,legacy:e.legacy?{...e.legacy}:void 0});ot(),n.venueSessions;let r=xt(e),i=[{id:`build`,number:1,icon:`🏛️`,title:`بناء الدولة`,where:`المدينة 3D`,summary:`اختر أرضًا حرة وابنِ القصر والخزانة والمدرسة والمستشفى بيدك.`,feeds:`الشرعية والتعليم والصحة تفتح المحافظات وتموّل الإنتاج.`,action:`land`,actionLabel:`ابنِ في المدينة 3D`,steps:[{label:`تأسيس الدولة`,done:!!e.started},{label:`القصر الجمهوري`,done:mi(e,`palace`)},{label:`الخزانة`,done:mi(e,`treasury`)},{label:`المدرسة`,done:mi(e,`school`)},{label:`المستشفى`,done:mi(e,`hospital`)}],done:!1},{id:`provinces`,number:2,icon:`🗺️`,title:`المحافظات والمنتجات والتصدير`,where:`المدينة والأنظمة 2D`,summary:`وسّع الدولة بمحافظات ومحافظين، أنتج منتجاتها المحلية وصدّرها من الميناء.`,feeds:`التصدير يضيف مالًا وثقة، ويجهّزك للميزان والتجارة والتفاوض.`,action:`legacy`,actionLabel:`أنتج وصدّر`,steps:[{label:`٣ محافظات بمحافظين`,done:(e.provinces||[]).length>=3},{label:`مزرعة أو مصنع للإنتاج`,done:mi(e,`farm`)||mi(e,`factory`)},{label:`ميناء للتصدير`,done:mi(e,`port`)},{label:`أول شحنة منتجات محافظات`,done:(n.exported||0)>0}],done:!1},{id:`trade`,number:3,icon:`⚖️`,title:`الميزان والتجارة والتفاوض`,where:`العالم 2D بالشخصيات`,summary:`وازِن الأسعار مع المندوبين، حمّل الشحنات، قُد القوافل وتفاوض بالشخصيات والأفاتارات.`,feeds:`المكافآت والثقة تفتح محاكاة الدول وترفع جاهزية الاتفاقيات وبريكس.`,action:`world`,actionLabel:`افتح عالم Ten Ten`,steps:[{label:`٤ مهمات ميزان وتجارة وتفاوض`,done:(e.stats?.missions||0)>=4},{label:`عرض منتج محافظة على الميزان`,done:(n.scaleOffers||0)>=1},{label:`ثقة ٤ دول عند ٥٥ أو أكثر`,done:hi(e,t,55)>=4}],done:!1},{id:`power`,number:4,icon:`🛡️`,title:`التحالفات والقوة العسكرية والسياسة`,where:`العالم والجيش والدبلوماسية`,summary:`وقّع تحالفات، ابنِ قوة عسكرية تحمي دولتك، ووازِن سياستك بين الشرعية ورضا الشعب وثقة الأعضاء.`,feeds:`القوة والتحالفات ترفع جاهزية ملف الانضمام وتفتح باب طلب بريكس.`,action:`world`,actionLabel:`افتح عالم التحالفات`,steps:[{label:`اتفاقيتا تحالف موقعتان`,done:(e.agreements||[]).length>=2},{label:`قوة عسكرية ٤٠ أو أكثر`,done:(e.army||0)>=40},{label:`ثقة ٦ دول عند ٥٥ أو أكثر`,done:hi(e,t,55)>=6},{label:`شرعية ٥٥ أو أكثر`,done:(e.leg||0)>=55}],done:!1},{id:`apply`,number:5,icon:`📨`,title:`طلب الانضمام إلى بريكس`,where:`جاهزية BRICS`,summary:`حين يكتمل ملفك أرسل طلب الانضمام بنفسك. وإن وصلت مستوى كبيرًا ولم ترسل، فبريكس نفسه يرسل إليك الدعوة.`,feeds:`القبول دولةً مهتمة يفتح الشراكة ثم تصويت الإجماع على الكرسي الثاني عشر.`,action:`readiness`,actionLabel:`راجع ملف الانضمام`,steps:[{label:`محافظتان على الأقل`,done:(e.provinces||[]).length>=2},{label:`متوسط ثقة الأعضاء ٣٨ أو أكثر`,done:t.length>0&&t.reduce((t,n)=>t+(e.trust?.[n.id]||0),0)/t.length>=38},{label:`أرسلت الطلب أو وصلتك دعوة بريكس`,done:(e.bricsStage||0)>=1}],done:!1},{id:`brics`,number:6,icon:`🏛️`,title:`بريكس`,where:`الجاهزية والقمة`,summary:`الكرسي الثاني عشر فارغ باسمك من أول يوم؛ اجمع مفاتيح الأعضاء الأحد عشر من مهماتهم وتحالفاتك، ارتقِ إلى شريك، ثم اجمع الإجماع.`,feeds:`العضوية الكاملة هي نهاية الرحلة وبداية دخل وعلاقات أوسع داخل Ten Ten.`,action:`readiness`,actionLabel:`راجع جاهزية بريكس`,steps:[{label:`مفاتيح الكرسي الثاني عشر ١١/١١`,done:r>=11},{label:`دولة مهتمة`,done:(e.bricsStage||0)>=1},{label:`شريك بريكس`,done:(e.bricsStage||0)>=2},{label:`عضو كامل بالإجماع`,done:(e.bricsStage||0)>=3}],done:!1}];return i.forEach(e=>{e.done=e.steps.every(e=>e.done)}),i.map((e,t)=>{let n=Math.round(e.steps.filter(e=>e.done).length/e.steps.length*100),r=t===0||i[t-1].done||n>0;return{...e,progress:n,unlocked:r}})}var _i=e=>e.toLocaleString(`ar-EG`);function vi({S:e,countries:t,go:n,mutate:r}){let i=gi(e,t),a=i.filter(e=>e.done).length,o=i.find(e=>e.unlocked&&!e.done)||i[i.length-1],s=bt({...e,twelfthChair:e.twelfthChair?{...e.twelfthChair,keys:{...e.twelfthChair.keys||{}}}:void 0}),c=vt.filter(e=>s.keys[e.id]).length,l=e.financeLab||{},u=e=>{r&&!l[e]&&r(t=>(t.financeLab=t.financeLab||{},e===`imf`&&(t.money+=700,t.debt=(t.debt||0)+700,t.sat=Math.max(0,t.sat-8),t.leg=Math.min(100,t.leg+3),t.tax=Math.min(45,(t.tax||22)+5)),e===`ndb`&&(t.money+=500,t.debt=(t.debt||0)+500,t.energy=(t.energy||0)+12,t.sat=Math.min(100,t.sat+3),t.trust&&(t.trust.russia=Math.min(100,(t.trust.russia||50)+4))),e===`reject`&&(t.money=Math.max(0,t.money-120),t.sat=Math.max(0,t.sat-3),t.leg=Math.min(100,t.leg+2)),t.financeLab[e]=!0,e))};return D.jsxs(`div`,{className:`journey`,"data-testid":`ten-ten-journey`,children:[D.jsxs(`div`,{className:`journeyBrand`,children:[D.jsx(`span`,{children:`Ten Ten`}),D.jsx(`small`,{children:`رحلة واحدة من الأرض إلى بريكس`})]}),D.jsxs(`div`,{className:`journeyPath`,"aria-label":`من الأرض إلى الدولة إلى الكرسي الثاني عشر`,children:[D.jsx(`span`,{children:`الأرض`}),D.jsx(`i`,{}),D.jsx(`span`,{children:`دولتك`}),D.jsx(`i`,{}),D.jsx(`span`,{children:`الكرسي الثاني عشر`})]}),D.jsx(`h2`,{children:`رحلة Ten Ten`}),D.jsx(`p`,{className:`muted`,children:`كل مرحلة تفتح التي بعدها وتغذيها موارد وثقة وتقدمًا في نفس الدولة والحفظ. المدينة وحدها 3D، والميزان والدول والشخصيات 2D كما تحبها.`}),D.jsxs(`div`,{className:`journeySummary`,"data-testid":`journey-summary`,children:[D.jsx(`b`,{children:e.stateName||`دولة Ten Ten`}),D.jsxs(`span`,{children:[`أكملت `,_i(a),` من `,_i(i.length),` مراحل • الحالية: `,o.title]}),D.jsx(`span`,{className:`bar`,children:D.jsx(`i`,{style:{width:a/i.length*100+`%`}})})]}),D.jsxs(`section`,{className:`twelfthChair`,"data-testid":`twelfth-chair`,children:[D.jsxs(`div`,{className:`chairHead`,children:[D.jsxs(`div`,{children:[D.jsxs(`h3`,{children:[D.jsx(En,{size:26}),` الكرسي الثاني عشر`]}),D.jsxs(`p`,{children:[`كرسي فارغ في قمة بريكس من أول يوم، ينتظر `,e.stateName||`دولة Ten Ten`,`. كل دولة عضو مفتاح يعلّمك نظامًا.`]})]}),D.jsxs(`b`,{children:[`المفاتيح: `,_i(c),` من `,_i(vt.length)]})]}),D.jsxs(`div`,{className:`chairTable`,"aria-label":`طاولة قمة بريكس والكرسي الثاني عشر`,children:[vt.map(e=>{let n=t.find(t=>t.id===e.id),r=!!s.keys[e.id];return D.jsxs(`div`,{"data-testid":`chair-key-`+e.id,className:`chairSeat `+(r?`got`:`waiting`),children:[D.jsx(`span`,{className:`seatIcon`,children:r?D.jsx(br,{size:30}):D.jsx(En,{size:30})}),D.jsx(`b`,{children:n?.name||e.id}),D.jsx(`small`,{children:e.system}),D.jsx(`small`,{children:r?`المفتاح معك`:`بانتظار بعثتها`})]},e.id)}),D.jsxs(`div`,{className:`chairSeat empty `+(e.bricsStage>=3?`got`:``),"data-testid":`chair-empty`,children:[D.jsx(`span`,{className:`seatIcon gold`,children:e.bricsStage>=3?D.jsx(dr,{size:34}):D.jsx(di,{size:34})}),D.jsx(`b`,{children:`الكرسي الثاني عشر`}),D.jsx(`small`,{children:e.stateName||`دولة Ten Ten`}),D.jsx(`small`,{children:e.bricsStage>=3?`جلست عليه`:`فارغ ينتظرك`})]})]})]}),D.jsxs(`section`,{className:`financeLab`,"data-testid":`finance-lab`,children:[D.jsx(`h3`,{children:`جرّب بنفسك: من أين تموّل دولتك؟`}),D.jsx(`p`,{children:`أزمة عملة ومشروع ميناء وطاقة أمامك. اختر، وشاهد الأثر في خزانتك ورضا شعبك وشرعيتك وديونك. الأرقام نموذج تعليمي مبسط، لا أسعار قروض حقيقية.`}),D.jsxs(`div`,{className:`financeGrid`,children:[D.jsxs(`article`,{children:[D.jsx(`img`,{src:`assets/ten-ten-imf-v6.webp`,alt:`مفاوضات قرض صندوق النقد الدولي`}),D.jsx(`h4`,{children:`صندوق النقد الدولي IMF`}),D.jsxs(`p`,{children:[D.jsx(`b`,{children:`الفائدة:`}),` تمويل سريع لميزان المدفوعات وقد يطمئن الأسواق.`]}),D.jsxs(`p`,{children:[D.jsx(`b`,{children:`الاشتراطات:`}),` إصلاحات متفق عليها ومراجعات دورية؛ أهداف مالية ونقدية واحتياطي، وربما ضرائب ودعم وأجور وشركات دولة.`]}),D.jsxs(`p`,{children:[D.jsx(`b`,{children:`الخطر:`}),` تقشف أو غلاء يضغط الناس، وسياسة اقتصادية مقيدة ببرنامج ومراجعات.`]}),D.jsx(`button`,{className:`bigbtn`,"data-testid":`finance-imf`,disabled:!!l.imf,onClick:()=>u(`imf`),children:l.imf?`جرّبت قرض الصندوق`:`اقترض من IMF وراجع الاشتراطات`})]}),D.jsxs(`article`,{children:[D.jsx(`img`,{src:`assets/ten-ten-ndb-v6.webp`,alt:`مشروع يموله بنك التنمية الجديد`}),D.jsx(`h4`,{children:`بنك التنمية الجديد NDB`}),D.jsxs(`p`,{children:[D.jsx(`b`,{children:`الفائدة:`}),` تمويل بنية تحتية وتنمية مستدامة، وأحيانًا عملات محلية، بلا اشتراطات سياسات اقتصادية كلية.`]}),D.jsxs(`p`,{children:[D.jsx(`b`,{children:`الشروط:`}),` مشروع قابل للتنفيذ ودراسة جدوى ومخاطر وبيئة وسداد؛ ليس منحة ولا مالًا بلا حساب.`]}),D.jsxs(`p`,{children:[D.jsx(`b`,{children:`الخطر:`}),` دين وفوائد ومشروع قد يفشل، وتمويل مشروع لا يعالج وحده أزمة عملة فورية.`]}),D.jsx(`button`,{className:`bigbtn`,"data-testid":`finance-ndb`,disabled:!!l.ndb,onClick:()=>u(`ndb`),children:l.ndb?`جرّبت قرض NDB`:`موّل مشروعًا من NDB`})]}),D.jsxs(`article`,{children:[D.jsx(`img`,{src:`assets/ten-ten-state-v6.webp`,alt:`بناء الدولة من الأرض`}),D.jsx(`h4`,{children:`ارفض القرضين وشدّ الحزام`}),D.jsxs(`p`,{children:[D.jsx(`b`,{children:`الفائدة:`}),` سيادة قرار بلا دين جديد ولا مراجعات خارجية.`]}),D.jsxs(`p`,{children:[D.jsx(`b`,{children:`الثمن:`}),` مشروعات أبطأ واحتياطي أضعف وخدمات قد تتأخر حتى يزيد إنتاجك وتصديرك.`]}),D.jsx(`button`,{className:`bigbtn`,"data-testid":`finance-reject`,disabled:!!l.reject,onClick:()=>u(`reject`),children:l.reject?`جرّبت الاعتماد على نفسك`:`اعتمد على إنتاج دولتك`})]})]}),D.jsxs(`p`,{className:`financeResult`,"data-testid":`finance-result`,children:[`الخزانة الآن: `,_i(Math.round(e.money||0)),` • الدين التعليمي: `,_i(Math.round(e.debt||0)),` • الرضا: `,_i(Math.round(e.sat||0)),`٪ • الشرعية: `,_i(Math.round(e.leg||0)),`٪`]}),D.jsx(`p`,{className:`muted`,children:`المقارنة العملية: IMF لعلاج أزمة ميزان مدفوعات ببرنامج إصلاح ومراجعات؛ NDB لتمويل مشروع تنموي بشروط مشروع وسداد؛ الرفض يحفظ السيادة ويؤجل النمو. لا خيار مجاني.`}),D.jsxs(`p`,{className:`sourceLinks`,children:[`المصادر: `,D.jsx(`a`,{href:`https://www.myjoyonline.com/conditionality-helps-countries-solve-balance-of-payments-problems-safeguard-resources-imf/`,target:`_blank`,rel:`noreferrer`,children:`اشتراطات IMF`}),` • `,D.jsx(`a`,{href:`https://www.ndb.int/wp-content/uploads/2025/03/Investor-Presentation-Dec-2025-_V7_clean.pdf`,target:`_blank`,rel:`noreferrer`,children:`NDB الرسمي`}),` • `,D.jsx(`a`,{href:`https://www.curiosityera.com/organizations/how-does-brics-make-decisions`,target:`_blank`,rel:`noreferrer`,children:`إجماع BRICS`})]})]}),D.jsxs(`section`,{className:`mechanismGrid`,"data-testid":`brics-mechanisms`,children:[D.jsxs(`article`,{children:[D.jsx(`img`,{src:`assets/ten-ten-state-v6.webp`,alt:`بناء الدولة`}),D.jsx(`h4`,{children:`بناء الدولة والسياسة`}),D.jsx(`p`,{children:`شرعية ومؤسسات وضرائب وخدمات وأمن ورضا؛ من يبني دولة قوية يتفاوض ولا يتسول.`})]}),D.jsxs(`article`,{children:[D.jsx(`img`,{src:`assets/ten-ten-summit-v6.webp`,alt:`قمة بريكس والكرسي الثاني عشر`}),D.jsx(`h4`,{children:`آليات BRICS`}),D.jsx(`p`,{children:`رئاسة دورية وشيربا ووزراء وقمة؛ القرار بالإجماع لا بالأغلبية، والتنفيذ وطني. لا حكومة عالمية ولا تحالف عسكري ولا عملة موحدة مفترضة.`})]}),D.jsxs(`article`,{children:[D.jsx(`img`,{src:`assets/ten-ten-journey-v6.webp`,alt:`رحلة من الأرض إلى بريكس`}),D.jsx(`h4`,{children:`أهمية BRICS`}),D.jsx(`p`,{children:`أسواق وتجارة وتمويل مشروعات وصوت تفاوضي أوسع، مقابل مصالح مختلفة وبطء إجماع وتنفيذ على كل دولة.`})]})]}),D.jsx(`ol`,{className:`journeyStages`,children:i.map(e=>D.jsxs(`li`,{"data-testid":`journey-stage-`+e.id,className:`journeyStage `+(e.done?`done`:e.unlocked?`open`:`locked`),children:[D.jsxs(`div`,{className:`journeyHead`,children:[D.jsx(`span`,{className:`journeyNumber`,children:e.done?D.jsx(sr,{size:20}):_i(e.number)}),D.jsxs(`div`,{children:[D.jsxs(`h3`,{children:[(()=>{let t={build:ar,provinces:Er,trade:ri,power:li,apply:_r,brics:Sr}[e.id]||di;return D.jsx(t,{size:24})})(),` `,e.title]}),D.jsxs(`small`,{children:[e.where,` • `,_i(e.progress),`٪`]})]}),D.jsx(`b`,{children:e.done?`مكتملة`:e.unlocked?`مفتوحة`:`مقفلة`})]}),D.jsx(`p`,{children:e.summary}),D.jsx(`div`,{className:`bar`,"aria-label":`تقدم `+e.title,children:D.jsx(`i`,{style:{width:e.progress+`%`}})}),D.jsx(`ul`,{className:`journeySteps`,children:e.steps.map(e=>D.jsxs(`li`,{className:e.done?`done`:``,children:[D.jsx(`span`,{children:e.done?D.jsx(sr,{size:16}):D.jsx(lr,{size:14})}),e.label]},e.label))}),D.jsxs(`p`,{className:`journeyFeeds`,children:[D.jsx(tr,{size:16}),` `,e.feeds]}),D.jsx(`button`,{className:`bigbtn`,"data-testid":`journey-go-`+e.id,disabled:!e.unlocked,onClick:()=>n(e.action),children:e.unlocked?e.actionLabel:`أكمل المرحلة السابقة أولًا`})]},e.id))})]})}var yi=[{id:`journey`,label:`رحلة Ten Ten`,icon:En,img:`assets/ten-ten-play-v8.webp`,who:`assets/asset-1.webp`},{id:`legacy`,label:`أنظمة Ten Ten`,icon:ri,img:`assets/asset-4.webp`,who:`assets/asset-2.webp`},{id:`simulation`,label:`مسار المحاكاة`,icon:pr,img:`assets/ten-ten-simulation-v8.webp`,who:`assets/asset-1.webp`},{id:`academy`,label:`أكاديمية BRICS`,icon:hr,img:`assets/ten-ten-simulation-v8.webp`,who:`assets/asset-2.webp`},{id:`readiness`,label:`جاهزية BRICS`,icon:br,img:`assets/ten-ten-play-v8.webp`,who:`assets/asset-1.webp`},{id:`coop`,label:`مركز التعاون`,icon:_r,img:`assets/ten-ten-heroes-v6.webp`,who:`assets/asset-2.webp`},{id:`economy`,label:`الاقتصاد`,icon:Sr,img:`assets/asset-4.webp`,who:`assets/asset-1.webp`},{id:`politics`,label:`السياسة`,icon:ar,img:`assets/ten-ten-heroes-v6.webp`,who:`assets/asset-1.webp`},{id:`diplomacy`,label:`الدبلوماسية`,icon:rr,img:`assets/ten-ten-summit-v6.webp`,who:`assets/asset-2.webp`},{id:`military`,label:`الجيش`,icon:li,img:`assets/asset-3.webp`,who:`assets/asset-1.webp`},{id:`history`,label:`السجل`,icon:ai,img:`assets/asset-3.webp`,who:`assets/asset-2.webp`},{id:`settings`,label:`الإعدادات`,icon:si,img:`assets/asset-4.webp`,who:`assets/asset-1.webp`}];function bi(){let e=e=>D.jsx(`svg`,{className:`liveBird `+e,viewBox:`0 0 40 14`,"aria-hidden":`true`,children:D.jsx(`path`,{d:`M1 10 Q10 2 20 9 Q30 2 39 10 Q30 6 20 12 Q10 6 1 10Z`})});return D.jsxs(`div`,{className:`livingBg`,"data-testid":`living-bg`,"aria-hidden":`true`,children:[D.jsx(`i`,{className:`liveCloud c1`}),D.jsx(`i`,{className:`liveCloud c2`}),D.jsx(`i`,{className:`liveCloud c3`}),e(`b1`),e(`b2`),e(`b3`),D.jsx(`i`,{className:`liveFlags`}),D.jsx(`i`,{className:`liveFlags f2`}),D.jsx(`i`,{className:`liveFaceGlow`}),D.jsx(`i`,{className:`liveBlink k1`}),D.jsx(`i`,{className:`liveBlink k2`}),D.jsx(`i`,{className:`liveBlink k3`}),D.jsx(`i`,{className:`liveBlink k4`}),D.jsx(`i`,{className:`liveBlink k5`}),D.jsx(`i`,{className:`liveSpark s1`}),D.jsx(`i`,{className:`liveSpark s2`}),D.jsx(`i`,{className:`liveSpark s3`})]})}b.createRoot(document.getElementById(`root`)).render(D.jsx(v.StrictMode,{children:D.jsx(function(){let[e,t]=v.useState(null),[n,r]=v.useState(!1),[i,a]=v.useState(null),[o,s]=v.useState(()=>{try{return JSON.parse(localStorage.getItem(`ten-ten-history`)||`[]`)}catch{return[]}}),[c,l]=v.useState(localStorage.getItem(`ten-ten-difficulty`)||`normal`),[u,d]=v.useState(``),[f,p]=v.useState(!1),[m,h]=v.useState(()=>{try{return JSON.parse(localStorage.getItem(`ten-ten-profile-v1`)||`null`)}catch{return null}}),[g,_]=v.useState(()=>{try{return JSON.parse(localStorage.getItem(`ten-ten-profile-v1`)||`null`)?.name||``}catch{return``}}),[y,b]=v.useState(()=>sessionStorage.getItem(`ten-ten-entered`)===`1`),[C,re]=v.useState(!1),[ie,ae]=v.useState(!1),[oe,se]=v.useState(!1),[fe,pe]=v.useState(()=>localStorage.getItem(`ten-ten-track`)===`simulation`?`simulation`:`play`),[O,me]=v.useState(!1),[he,ge]=v.useState(!1),[k,xe]=v.useState(!1),Se=v.useRef(!1),Ce=v.useRef(``);v.useEffect(()=>{(function(){if(le)return;le=!0,function(){try{let e=localStorage.getItem(x);if(e){let t=JSON.parse(e);return t&&t.state&&localStorage.setItem(S,JSON.stringify(T(t.state))),`v2`}let t=localStorage.getItem(S);if(t){let e=T(JSON.parse(t));return localStorage.setItem(x,JSON.stringify({version:2,schemaVersion:2,savedAt:new Date().toISOString(),state:e,history:[]})),`migrated-v1`}}catch{}return`fresh`}(),ce(()=>import(`./kenneyTrial-C1Dp4urF.js`).then(e=>()=>e.initKenneyTrial()),[],import.meta.url).catch(e=>console.warn(`Kenney trial unavailable; code-drawn fallback remains.`,e));let e=`// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف

"use strict";
const ASSETS={"earth": "assets/asset-0.jpeg", "salma": "assets/asset-1.webp", "priya": "assets/asset-2.webp", "found": "assets/asset-3.webp", "portbg": "assets/asset-4.webp", "egypt": "assets/asset-5.webp", "india": "assets/asset-6.webp", "china": "assets/asset-7.webp", "russia": "assets/asset-8.webp", "brazil": "assets/asset-9.webp", "southafrica": "assets/asset-10.webp", "uae": "assets/asset-11.webp", "iran": "assets/asset-12.webp", "ethiopia": "assets/asset-13.webp", "indonesia": "assets/asset-14.webp", "saudi": "assets/asset-4.webp"};
/* ===== Ten Ten — محرك بناء دولة وعضوية بريكس ===== */
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const rnd=(a,b)=>a+Math.random()*(b-a);
const irnd=(a,b)=>Math.floor(rnd(a,b+1));
const fmt=n=>Math.round(n).toLocaleString('ar-EG');
const ARD='٠١٢٣٤٥٦٧٨٩'; const arn=n=>String(n).replace(/\\d/g,d=>ARD[d]);
let seed=7; function srand(s){seed=s>>>0} function srnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}

// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف
const SITES=[
 {id:'delta',biome:'delta',name:'دلتا النهر',lon:31,lat:30,type:'river',desc:'نهر عريض وتربة خصبة وساحل قريب. غذاء وفير، لكن الفيضان ضيف موسمي.',food:1.35,water:1.3,energy:.85,trade:1.1,def:1,pal:{grass:'#5d9c4a',grass2:'#4c8a3e',field:'#c9a94e',hill:'#7a8a5a',sky:'#a8d8f0',water:'#2e7fb8'}},
 {id:'gulf',biome:'desert',name:'ساحل الخليج',lon:51,lat:26,type:'coast',desc:'ميناء طبيعي وطاقة تحت الرمال. تجارة قوية وغذاء يحتاج استيرادًا.',food:.7,water:.6,energy:1.5,trade:1.45,def:.9,pal:{grass:'#c2a15c',grass2:'#ad8c4c',field:'#d9bd7a',hill:'#9a7c4e',sky:'#bfe3f2',water:'#1f8a9e'}},
 {id:'high',biome:'highland',name:'الهضبة العالية',lon:38,lat:9,type:'highland',desc:'جبال ومدرجات ومطر غزير. حصن طبيعي وطاقة مائية، وبناء أغلى.',food:1.05,water:1.25,energy:1.2,trade:.8,def:1.45,pal:{grass:'#4e8f57',grass2:'#3f7d49',field:'#b5a24e',hill:'#5d6e52',sky:'#b7dcf5',water:'#3a8fc2'}},
 {id:'island',biome:'island',name:'الجزيرة الخضراء',lon:107,lat:-6,type:'island',desc:'بحر من كل جهة وموانئ في كل اتجاه. تجارة ممتازة وأرض محدودة.',food:.95,water:1.1,energy:.9,trade:1.5,def:1.25,pal:{grass:'#3f9e5f',grass2:'#32854e',field:'#cdb45c',hill:'#4c7a55',sky:'#a5ddf2',water:'#1b7fae'}},
 {id:'savanna',biome:'savanna',name:'سافانا النهر',lon:25,lat:-24,type:'savanna',desc:'سهول واسعة ومعادن ونهر موسمي. ثروة تحت الأرض وجفاف فوقها.',food:.85,water:.75,energy:1.15,trade:.95,def:1.05,pal:{grass:'#b5a055',grass2:'#a08c46',field:'#cdb96a',hill:'#8a7a4e',sky:'#c4e6f5',water:'#4a90b8'}},
 {id:'plain',biome:'steppe',name:'السهل الشمالي',lon:60,lat:52,type:'plain',desc:'قمح بلا حدود وشتاء قاسٍ. مخزن غلال العالم إن صمدت للبرد.',food:1.45,water:1,energy:1.1,trade:.9,def:1.15,pal:{grass:'#7fae56',grass2:'#6c9a47',field:'#d9b84e',hill:'#7d8a66',sky:'#c2e2f2',water:'#5a9ec4'}},
 {id:'rainforest',biome:'rainforest',name:'غابة الأمازون',lon:-62,lat:-3,type:'river',desc:'غابة مطيرة ونهر عملاق وثراء حيوي لا ينفد. مطر دائم وأرض صعبة البناء.',food:1.1,water:1.5,energy:.8,trade:1.05,def:1.1,pal:{grass:'#2e7d46',grass2:'#256b3a',field:'#7fae4e',hill:'#2c5e3c',sky:'#bfe8d8',water:'#2a7a6e'}},
 {id:'monsoon',biome:'monsoon',name:'سهل الموسمية',lon:78,lat:21,type:'river',desc:'أرز وحقول مغمورة ورياح موسمية تصنع السنة. ماء وفير وفيضان يعلّم الصبر.',food:1.4,water:1.4,energy:.9,trade:1.15,def:.95,pal:{grass:'#69a84f',grass2:'#578f40',field:'#a8c256',hill:'#6a7d4e',sky:'#cfe4f2',water:'#3a86b8'}},
 {id:'taiga',biome:'taiga',name:'غابة الشمال',lon:90,lat:60,type:'plain',desc:'صنوبر وثلج وأنهار متجمدة وطاقة هائلة. شتاء يختبر الدولة كل عام.',food:.8,water:1.1,energy:1.45,trade:.85,def:1.3,pal:{grass:'#8fae9a',grass2:'#7a9a86',field:'#c8cf9e',hill:'#5e7268',sky:'#d6e6f2',water:'#6fa8c8'}},
 {id:'andes',biome:'andes',name:'جبال الأنديز',lon:-70,lat:-20,type:'highland',desc:'قمم بركانية ومدرجات حجرية ومعادن نادرة. حصن سماوي وطرق وعرة.',food:.95,water:1,energy:1.15,trade:.9,def:1.5,pal:{grass:'#7d9a52',grass2:'#6a8744',field:'#c2a65a',hill:'#7a6a52',sky:'#c8e2f4',water:'#4a90b8'}},
];
const BUILDINGS={
 palace:{name:'القصر الجمهوري',icon:'palace',cost:250,up:6,desc:'قلب الدولة. بدونه لا شرعية ولا قرار.'},
 treasury:{name:'الخزانة',icon:'treasury',cost:150,up:4,desc:'تجمع الضرائب وتموّل البناء والقروض.'},
 school:{name:'المدرسة',icon:'school',cost:120,up:5,desc:'تعليم يرفع الإنتاج والرضا وفرص الشباب.'},
 hospital:{name:'المستشفى',icon:'hospital',cost:140,up:6,desc:'صحة السكان وصدّ الأوبئة.'},
 barracks:{name:'الثكنات',icon:'barracks',cost:130,up:7,desc:'جيش يتدرب ويحمي الحدود والموانئ.'},
 port:{name:'الميناء',icon:'port',cost:180,up:6,water:true,desc:'بوابة التجارة. يُبنى على الماء فقط.'},
 factory:{name:'المصنع',icon:'factory',cost:160,up:8,desc:'وظائف وصادرات، ويستهلك طاقة.'},
 farm:{name:'المزرعة',icon:'farm',cost:80,up:3,desc:'غذاء الشعب. الجوع عدوّ الشرعية الأول.'},
 power:{name:'محطة الطاقة',icon:'power',cost:140,up:7,desc:'كهرباء للمصانع والبيوت والمستشفى.'},
};
const COUNTRIES=[
 {id:'egypt',name:'مصر',who:'سلمى',lon:31,lat:27,good:'قمح',mission:'load',trust:34,need:'شحنة قمح تصل قبل موسم الحصاد',reward:150,line:'القمح عندنا حياة يا صديقي. حمّل السفينة بنفسك وأرني جدّيتك.'},
 {id:'india',name:'الهند',who:'بريا',lon:78,lat:21,good:'أرز موسمي',mission:'price',trust:32,need:'سعر أرز عادل لا يظلم الفلاح ولا السوق',reward:160,line:'الأرز موسمي والسعر حساس. وازِن الميزان بعدل، لا بطمع.'},
 {id:'china',name:'الصين',who:'لي وي',lon:105,lat:34,good:'معدات ومصانع',mission:'route',trust:28,need:'طريق بحري آمن لقافلة المعدات',reward:210,line:'الدقة أولًا. ارسم مسار القافلة وتجنّب العاصفة.'},
 {id:'russia',name:'روسيا',who:'إيفان',lon:90,lat:60,good:'تمويل NDB وطاقة',mission:'sign',trust:27,need:'توقيع اتفاقية بنك التنمية الجديد NDB',reward:220,line:'بنك التنمية الجديد لا يوقّع مع المترددين. وقّع بثبات.'},
 {id:'brazil',name:'البرازيل',who:'لونا',lon:-52,lat:-10,good:'قهوة ولحوم',mission:'load',trust:30,need:'تحميل شحنة قهوة قبل إبحار السفينة',reward:150,line:'القهوة لا تنتظر أحدًا! حمّل الصناديق بسرعة وحذر.'},
 {id:'southafrica',name:'جنوب أفريقيا',who:'ناليدي',lon:25,lat:-29,good:'معادن',mission:'route',trust:29,need:'مسار آمن لشحنة المعادن حول الرأس',reward:170,line:'البحر حول الرأس غدّار. قُد السفينة بين العواصف.'},
 {id:'uae',name:'الإمارات',who:'مريم',lon:54,lat:24,good:'موانئ ولوجستيات',mission:'price',trust:33,need:'رسوم ميناء متوازنة لشراكة طويلة',reward:190,line:'الموانئ تُبنى بالثقة. ضع رسمًا عادلًا يدوم.'},
 {id:'iran',name:'إيران',who:'داريوش',lon:53,lat:32,good:'طاقة ومضيق هرمز',mission:'route',trust:26,need:'عبور آمن لناقلة الطاقة عبر هرمز',reward:200,line:'هرمز ضيّق والعيون كثيرة. اعبر بهدوء ودقة.'},
 {id:'ethiopia',name:'إثيوبيا',who:'تيجيست',lon:40,lat:9,good:'قهوة',mission:'load',trust:31,need:'صناديق قهوة الهضبة إلى السفينة',reward:140,line:'قهوة هضبتنا فخرنا. حمّلها كأنها ذهب.'},
 {id:'indonesia',name:'إندونيسيا',who:'ساري',lon:107,lat:-6,good:'جزر وتجارة بحرية',mission:'sign',trust:30,need:'توقيع ميثاق الممرات البحرية',reward:180,line:'جزرنا تصل العالم ببعضه. وقّع الميثاق ونبدأ.'},
 {id:'saudi',name:'السعودية',who:'فهد',lon:45,lat:24,good:'طاقة ولوجستيات',mission:'price',trust:30,need:'سعر طاقة متوازن وشراكة موانئ طويلة',reward:190,line:'الطاقة أمانة والسوق حساس. ضع سعرًا عادلًا يدوم، لا مكسبًا سريعًا ينهار.'},
];
const GOV_TRAITS=[
 {t:'اقتصادي',d:'دخل المحافظة +٢٥٪',mod:{income:1.25}},
 {t:'شعبي',d:'رضا الشعب +',mod:{sat:.35}},
 {t:'منظّم',d:'تكاليف الصيانة −٢٠٪',mod:{upkeep:.8}},
 {t:'زراعي',d:'إنتاج الغذاء +٢٠٪',mod:{food:1.2}},
 {t:'مهندس',d:'البناء أسرع ٣٠٪',mod:{build:1.3}},
 {t:'حازم',d:'شرعية + وثقة دولية +',mod:{leg:.3,trust:.05}},
];
const GOV_NAMES=['ليلى حسن','عمر فاروق','نور الدين','سارة علي','كريم سامي','هبة محمود','طارق عزيز','منى خليل','يوسف ناصر','رنا وليد','حسام الدين','دينا رشاد'];
const LEVELS=[
 {name:'بناء الدولة',goals:['palace','treasury','school','hospital']},
 {name:'محافظات ومدن',goals:['prov3','barracks','factory','farm']},
 {name:'علاقات دولية',goals:['trust4','port','power']},
 {name:'تعاون واتفاقيات',goals:['agree4','army40','edu50']},
 {name:'دخول بريكس',goals:['brics']},
];
// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف
function freshState(){return{
 v:1,started:false,site:null,siteData:null,stateName:'دولة Ten Ten',month:1,year:1,money:1400,food:950,pop:52,
 sat:62,leg:55,edu:18,health:45,army:5,energy:20,price:100,hunger:0,debtWarn:0,
 tax:22,budget:{school:50,hospital:50,barracks:50,factory:50},
 buildings:[],provinces:[],trust:{},missionsDone:{},agreements:[],bricsStage:0,
 event:null,eventChain:{},flags:{},speed:1,paused:false,level:1,won:false,lost:null,stats:{built:0,missions:0,decisions:0},
 twelfthChair:{keys:{},tradeOffer:null},
 legacy:{venue:'youth',venueSessions:{school:0,youth:0,university:0},lastVenueMonth:-99,productId:'southsinai',stock:0,exported:0,revenue:0,demandMonth:-1,demandLeft:6,shipments:[],seasons:0,lastSeasonMonth:-99,packed:0,lastPackMonth:-99,route:0,lastRouteMonth:-99,culture:0,lastCultureMonth:-99,research:0,lastResearchMonth:-99,market:0,scaleOffers:0},
}}
let S=freshState();
COUNTRIES.forEach(c=>S.trust[c.id]=c.trust);
let mode='globe'; // globe | land | world
let globeLon=12,globeLat=18,selSite=null,selCountry=null,dragBuild=null,hoverCell=null,selBuilding=null;
let camShake=0,confetti=[],particles=[],citizens=[],ships=[],timeMs=0;
const cv=$('cv'),ctx=cv.getContext('2d');
let W=390,H=844,DPR=1;
function resize(){const r=$('app').getBoundingClientRect();W=r.width;H=r.height;DPR=Math.min(2,window.devicePixelRatio||1);cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);if(window.__cineResize)__cineResize()}
window.addEventListener('resize',resize);
const imgs={};['earth','salma','priya','found','portbg',...COUNTRIES.map(c=>c.id)].forEach(k=>{const i=new Image();i.src=ASSETS[k];imgs[k]=i});
/* audio: WebAudio bleeps, no files */
// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف
let AC=null;function beep(f,d=.09,type='sine',g=.05){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.value=f;gn.gain.setValueAtTime(g,AC.currentTime);gn.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(gn).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
const sfx={tap:()=>beep(660,.06),build:()=>{beep(180,.15,'triangle',.09);setTimeout(()=>beep(240,.12,'triangle',.07),90)},done:()=>{[523,659,784].forEach((f,i)=>setTimeout(()=>beep(f,.16,'triangle',.07),i*110))},bad:()=>beep(160,.25,'sawtooth',.05),coin:()=>{beep(990,.07,'square',.035);setTimeout(()=>beep(1320,.1,'square',.03),60)},horn:()=>beep(392,.35,'triangle',.08)};
function toast(msg,bad){const t=$('toast');t.innerHTML=msg;t.className='show'+(bad?' bad':'');clearTimeout(t._h);t._h=setTimeout(()=>t.className='',3400)}
function bubble(who,html){const bb=$('bubble');bb.style.display='flex';bb.style.opacity='1';bb.style.pointerEvents='auto';clearTimeout(bb._h);bb._h=setTimeout(()=>{bb.style.opacity='0';bb.style.pointerEvents='none'},9000);$('bubbleImg').src=ASSETS[who==='priya'?'priya':'salma'];$('bubbleTxt').innerHTML='<b>'+(who==='priya'?'بريا':'سلمى')+':</b> '+html}
function save(){if(window.__TT_RESETTING)return;try{localStorage.setItem('dawlati-save-v1',JSON.stringify(S))}catch(e){}}
function load(){try{const s=JSON.parse(localStorage.getItem('dawlati-save-v1'));if(s&&s.v===1){S=Object.assign(freshState(),s);return S.started}}catch(e){}return false}
// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف
function site(){return S.siteData||SITES.find(s=>s.id===S.site)||selSite}

/* ===== أرض حرة: أي مكان خارج بريكس، بيئة مولدة من الموقع ===== */
const BRICS_POLY={
 egypt:[[22,22],[36,22],[36,32],[32,32],[25,32],[22,28]],
 india:[[68,24],[72,20],[73,16],[77,8],[80,13],[84,19],[88,22],[92,24],[97,28],[89,28],[80,32],[74,35],[68,32]],
 china:[[74,40],[80,45],[87,49],[96,50],[108,53],[120,53],[130,48],[135,44],[130,42],[122,38],[121,31],[114,23],[108,20],[100,22],[92,28],[80,31],[74,35]],
 russia:[[30,46],[40,47],[48,51],[55,51],[68,51],[82,50],[95,50],[108,53],[120,53],[132,47],[140,46],[142,52],[156,52],[162,60],[170,66],[178,66],[178,70],[150,72],[120,73],[90,75],[60,69],[45,68],[33,67],[30,60]],
 brazil:[[-50,0],[-44,-3],[-35,-8],[-39,-15],[-40,-22],[-48,-27],[-53,-33],[-58,-30],[-62,-22],[-68,-18],[-70,-10],[-74,-4],[-66,2],[-60,5],[-52,5]],
 southafrica:[[17,-29],[20,-35],[27,-34],[32,-28],[31,-22],[25,-22],[20,-26]],
 uae:[[51,24],[56,26],[57,24],[54,22],[52,23]],
 iran:[[44,38],[48,40],[54,38],[61,36],[64,30],[61,25],[57,27],[51,28],[48,30],[44,33]],
 ethiopia:[[33,5],[36,8],[38,14],[43,12],[43,7],[40,4],[36,3]],
 saudi:[[35,29],[39,32],[48,30],[50,26],[55,24],[59,22],[55,17],[48,14],[43,12],[39,20],[35,28]],
 indonesia:[[95,5],[103,-3],[106,-6],[114,-8],[120,-10],[131,-3],[141,-3],[141,-8],[132,-4],[120,-2],[110,0],[100,2]]
};
function inPoly(lon,lat,poly){let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){
 const xi=poly[i][0],yi=poly[i][1],xj=poly[j][0],yj=poly[j][1];
 if(((yi>lat)!==(yj>lat))&&(lon<(xj-xi)*(lat-yi)/(yj-yi)+xi))inside=!inside}return inside}
function bricsAt(lon,lat){for(const id in BRICS_POLY)if(inPoly(lon,lat,BRICS_POLY[id]))return COUNTRIES.find(c=>c.id===id);return null}
let _earthPx=null;
function earthSample(lon,lat){const img=imgs.earth;if(!img.complete||!img.naturalWidth)return null;
 if(!_earthPx){const c=document.createElement('canvas');c.width=720;c.height=360;
  c.getContext('2d').drawImage(img,0,0,720,360);_earthPx=c.getContext('2d')}
 const x=Math.floor(((lon+180)%360)/360*719),y=Math.floor((90-lat)/180*359);
 const d=_earthPx.getImageData(x,y,1,1).data;return{r:d[0],g:d[1],b:d[2]}}
function isOcean(lon,lat){const d=earthSample(lon,lat);if(!d)return false;
 return d.b>d.r+18&&d.b>d.g+8&&d.b>70}
function hash01(a,b){let h=Math.sin(a*127.1+b*311.7)*43758.5453;return h-Math.floor(h)}
function makeSite(lon,lat){
 lon=((lon+540)%360)-180;lat=clamp(lat,-68,74);
 let waterNear=0,tot=0;
 for(let a=0;a<12;a++){const ang=a/12*Math.PI*2;
  [3,6,10].forEach(r=>{tot++;if(isOcean(lon+Math.cos(ang)*r,lat+Math.sin(ang)*r*.7))waterNear++})}
 const sea=waterNear/tot, ocean=isOcean(lon,lat);
 const river=!ocean&&hash01(Math.round(lon/4),Math.round(lat/4))>.52;
 const mount=hash01(Math.round(lon/5)+40,Math.round(lat/5));
 const moist=clamp(sea*1.15+(river?.3:0)+hash01(lon,lat)*.35-Math.abs(lat)/160,0,1);
 const al=Math.abs(lat);let biome,type;
 if(ocean){biome=al>50?'taiga':'island';type='island'}
 else if(al>54){biome='taiga';type='plain'}
 else if(al<12&&moist>.45){biome='rainforest';type='river'}
 else if(al>=14&&al<=36&&moist<.34){biome='desert';type='coast'}
 else if(mount>.68){biome=al<28?'andes':'highland';type='highland'}
 else if(al<26&&moist>.55){biome='monsoon';type='river'}
 else if(sea>.30){biome='island';type='island'}
 else if(river&&al<38){biome='delta';type='river'}
 else if(al<30){biome='savanna';type='savanna'}
 else{biome='steppe';type='plain'}
 const names={delta:'سهل نهري خصب',desert:'أرض رملية ساحلية',highland:'هضبة جبلية',island:'جزيرة بحرية',savanna:'سافانا واسعة',steppe:'سهل شمالي',rainforest:'غابة مطيرة',monsoon:'سهل موسمي',taiga:'غابة شمالية باردة',andes:'جبال عالية'};
 const hemi=lat>=0?'شمال خط الاستواء':'جنوب خط الاستواء';
 const seaTxt=ocean?'جزيرة يولدها البحر حولها':sea>.4?'ساحل طويل يفتحها على العالم':sea>.15?'قريبة من البحر':'داخلية بعيدة عن البحر';
 const name=names[biome]+' '+arn(Math.abs(Math.round(lat)))+'°'+(lat>=0?'ش':'ج');
 const desc=hemi+'، '+seaTxt+(river&&!ocean?'، ونهر يعبر أرضها':'')+(mount>.68?'، وجبال تحرس حدودها':'')+'. أرض لا تشبه غيرها: تركيبتها من موقعها وحده.';
 const base={delta:[.36,.61,.29],desert:[.76,.63,.36],highland:[.31,.56,.34],island:[.25,.62,.37],savanna:[.71,.63,.33],steppe:[.50,.68,.34],rainforest:[.18,.49,.27],monsoon:[.41,.66,.31],taiga:[.54,.69,.60],andes:[.49,.60,.32]}[biome];
 const v=.88+hash01(lon*3,lat*3)*.24;
 const col=(m)=>'rgb('+base.map(x=>Math.round(clamp(x*m*v,0,1)*255)).join(',')+')';
 return{id:'free'+Math.round((lon+180)*10)+'_'+Math.round((lat+90)*10),biome,name,lon,lat,type,desc,
  food:clamp(.65+moist*.75-(al>50?.35:0),.55,1.5),water:clamp(.5+moist, .5,1.55),
  energy:clamp(.75+mount*.45+(biome==='desert'?.45:0),.65,1.55),
  trade:clamp(.65+sea*1.05,.6,1.6),def:clamp(.8+mount*.65+(ocean?.3:0),.75,1.6),
  pal:{grass:col(1),grass2:col(.85),field:biome==='desert'?'#d9bd7a':'#c9a94e',hill:col(.72),sky:'#a8d8f0',water:'#2e7fb8'}};
}
function inverseGlobe(px,py){let best=null,bd=1e18;
 for(let lon=globeLon-88;lon<=globeLon+88;lon+=2)for(let lat=-70;lat<=76;lat+=2){
  const q=project(lon,lat);if(!q.visible)continue;
  const d=(q.x-px)*(q.x-px)+(q.y-py)*(q.y-py);if(d<bd){bd=d;best={lon,lat}}}
 if(!best)return null;
 for(let step=1;step>=.1;step/=2){let improved=true;
  while(improved){improved=false;
   [[step,0],[-step,0],[0,step],[0,-step]].forEach(([dl,da])=>{
    const q=project(best.lon+dl,best.lat+da);if(!q.visible)return;
    const d=(q.x-px)*(q.x-px)+(q.y-py)*(q.y-py);
    if(d<bd){bd=d;best={lon:best.lon+dl,lat:best.lat+da};improved=true}})}}
 const g=globeGeom();if(Math.hypot(px-g.cx,py-g.cy)>g.R)return null;
 return best;
}

// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف
function countB(type){return S.buildings.filter(b=>b.type===type&&b.prog>=1).length}
function hasB(type){return countB(type)>0}
function avgTrust(){return COUNTRIES.reduce((a,c)=>a+(S.trust[c.id]||0),0)/COUNTRIES.length}
/* ===== الأهداف والمستويات ===== */
function goalDone(g){
 switch(g){
  case 'prov3':return S.provinces.length>=3;
  case 'trust4':return COUNTRIES.filter(c=>(S.trust[c.id]||0)>=55).length>=4;
  case 'agree4':return S.agreements.length>=4;
  case 'army40':return S.army>=40;
  case 'edu50':return S.edu>=50;
  case 'brics':return S.bricsStage>=3;
  default:return hasB(g);
 }}
function goalText(g){
 const m={prov3:'أسّس ٣ محافظات وعيّن محافظيها ('+arn(S.provinces.length)+'/٣)',
  trust4:'ارفع ثقة ٤ دول بريكس فوق ٥٥ بمهمات على الخريطة ('+arn(COUNTRIES.filter(c=>(S.trust[c.id]||0)>=55).length)+'/٤)',
  agree4:'وقّع ٤ اتفاقيات تعاون ('+arn(S.agreements.length)+'/٤)',
  army40:'درّب الجيش حتى قوة ٤٠ ('+arn(Math.floor(S.army))+'/٤٠) — اضغط الثكنات',
  edu50:'ارفع التعليم إلى ٥٠ ('+arn(Math.floor(S.edu))+'/٥٠) — مدارس وميزانية',
  brics:S.bricsStage===0?'قدّم طلب «دولة مهتمة» من خريطة العالم':S.bricsStage===1?'ارتقِ إلى «شريك بريكس»':S.bricsStage===2?'اطلب تصويت العضوية الكاملة — يلزم إجماع الأعضاء':'عضو كامل في بريكس'};
 return m[g]||('ابنِ '+BUILDINGS[g].name+' (اسحبه من الشريط الأسفل)');
}
function curLevel(){for(let i=0;i<5;i++){if(!LEVELS[i].goals.every(goalDone))return i+1}return 5}
function nextGoal(){const lv=curLevel();const g=LEVELS[lv-1].goals.find(x=>!goalDone(x))||'brics';return{lv,g}}
function refreshHUD(){
 if(!S.started)return;
 const lv=curLevel();
 if(lv>S.level){S.level=lv;toast('🎉 <b>مستوى جديد: '+arn(lv)+' — '+LEVELS[lv-1].name+'</b>');sfx.done();burst(W/2,H*.35,60);
  bubble(lv>=3?'priya':'salma',lv===2?'الدولة قامت! دلوقتي وسّعها: محافظات ومدن ومحافظين.':lv===3?'العالم يفتح أبوابه. افتح الخريطة وابدأ مهمات بريكس.':lv===4?'الثقة وحدها لا تكفي؛ حوّلها اتفاقيات موقّعة.':'بريكس على بُعد خطوات. الإجماع هو الباب الأخير.');}
 S.level=Math.max(S.level,lv);
 $('lvlTxt').textContent='المستوى '+arn(S.level);$('lvlName').textContent=LEVELS[S.level-1].name;
 const set=(id,val,warn)=>{const e=$(id);e.querySelector('b').textContent=val;e.className='pill'+(e.classList.contains('secondary')?' secondary':'')+(warn?' warn':'')};
 set('pMoney',fmt(S.money),S.money<120);set('pFood',fmt(S.food),S.food<120);
 set('pPop',fmt(S.pop)+' ألف',false);set('pSat',arn(Math.floor(S.sat))+'٪',S.sat<35);set('pLeg',arn(Math.floor(S.leg))+'٪',S.leg<35);
 const months=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
 $('dateTxt').textContent=months[(S.month-1)%12]+' — السنة '+arn(S.year);
 const ng=nextGoal();$('objTxt').innerHTML='<b>'+S.stateName+'</b> • '+goalText(ng.g);
 $('evBdg').style.display=S.event?'block':'none';
 document.querySelectorAll('.ditem').forEach(el=>{const t=el.dataset.type;el.classList.toggle('poor',S.money<BUILDINGS[t].cost);el.classList.toggle('built',hasB(t));const c=el.querySelector('.cnt');c.textContent=countB(t)?'×'+arn(countB(t)):'';c.style.display=countB(t)?'block':'none'});
}
/* ===== المحاكاة الحية المترابطة ===== */
function govMod(key){let m=1,a=0;const add=(key==='sat'||key==='leg'||key==='trust');S.provinces.forEach(p=>{const t=(GOV_TRAITS[p.trait]||{mod:{}}).mod;if(t[key]){if(add)a+=t[key];else m*=t[key]}});return add?a:m}
function tickMonth(){
 if(!S.started||S.won||S.lost)return;
 S.month++;if(S.month>12){S.month=1;S.year++}
 const st=site();
 // أنظمة Ten Ten القديمة تغذي المحاكاة: شحنات منتجات المحافظات تصل،
 // وجلسات المدارس/الشباب/الجامعات والبحث والثقافة تترك أثرًا شهريًا صغيرًا.
 const legacyShipments=(S.legacy&&Array.isArray(S.legacy.shipments))?S.legacy.shipments:[];
 if(S.legacy){const mk=S.year*12+S.month;
  S.legacy.shipments=legacyShipments.filter(sh=>{if(sh.arriveMonth>mk)return true;
   S.money+=Math.round(sh.total/2);S.trust[sh.to]=clamp((S.trust[sh.to]||0)+2,0,100);
   toast('⛴ وصلت شحنة '+sh.product+' إلى وجهتها: باقي القيمة +'+fmt(Math.round(sh.total/2))+' وثقة +٢.');return false;});
  if(S.legacy.demandMonth!==mk){S.legacy.demandMonth=mk;S.legacy.demandLeft=6;}
  const vs=S.legacy.venueSessions||{};
  S.edu=clamp(S.edu+Math.min(1.2,(vs.school||0)*.15+(vs.youth||0)*.2+(vs.university||0)*.35+(S.legacy.research||0)*.2),0,100);
  S.sat=clamp(S.sat+Math.min(.8,(vs.youth||0)*.15+(S.legacy.culture||0)*.12),0,100);
 }
 const farms=countB('farm'),fact=countB('factory'),ports=countB('port'),schools=countB('school'),hosps=countB('hospital'),pow=countB('power'),barr=countB('barracks');
 const season=[.85,.85,1,1.15,1.2,1.1,.8,.75,.9,1.15,1.1,.9][S.month-1];
 const drought=S.eventChain.drought?0.55:1;
 const foodProd=48*st.food+(farms*112*st.food*season*drought*govMod('food'))+(ports*16);
 const foodUse=S.pop*1.15;
 S.food=clamp(S.food+foodProd-foodUse,0,4000);
 if(S.food<=1){S.hunger++;S.sat-=6;S.leg-=3;if(S.hunger===1)toast('⚠️ <b>المخازن فارغة!</b> الشعب جائع — ابنِ مزارع أو استورد عبر الميناء.',true)}
 else S.hunger=Math.max(0,S.hunger-1);
 // أسعار الغذاء: ندرة -> غلاء -> رضا
 const scarcity=clamp(foodUse/Math.max(30,foodProd+70),.4,2.2);
 S.price=clamp(lerp(S.price,100*scarcity*(S.eventChain.drought?1.3:1),.45),55,240);
 // طاقة
 const eProd=pow*46*st.energy+12, eUse=fact*20+S.pop*.32+hosps*7+schools*4;
 S.energy=clamp(S.energy+(eProd-eUse)*.5,0,999);
 const eShort=eUse>eProd+15;
 // اقتصاد
 const eduF=.7+S.edu/130, healthF=.75+S.health/160;
 let income=S.pop*S.tax*.034*eduF*healthF*govMod('income')
   +fact*34*eduF*(eShort?.45:1)+ports*40*st.trade+S.provinces.length*8
   +(S.agreements.length*7)+(S.bricsStage>=2?24:0)+Math.min(30,(S.legacy?.exported||0)*.6+(S.legacy?.seasons||0)*2+(S.legacy?.route||0)*1.5);
 let upkeep=0;S.buildings.forEach(b=>{if(b.prog>=1)upkeep+=BUILDINGS[b.type].up*b.lvl});
 upkeep*=govMod('upkeep');
 upkeep+=S.pop*.24+barr*(S.budget.barracks/9);
 S.money+=income-upkeep;
 S._income=income;S._upkeep=upkeep;
 // تعليم وصحة وجيش يقتربون من طاقة المباني والميزانية
 const eduT=clamp(schools*22*(0.5+S.budget.school/60)+S.provinces.length*4,0,100);
 S.edu=clamp(S.edu+(eduT-S.edu)*.09,0,100);
 const healT=clamp(hosps*34*(0.5+S.budget.hospital/60)+18-(S.eventChain.epidemic?35:0),0,100);
 S.health=clamp(S.health+(healT-S.health)*.1,0,100);
 const armyT=clamp(barr*24*(0.4+S.budget.barracks/55)*st.def,0,100);
 S.army=clamp(S.army+(armyT-S.army)*.07,0,100);
 // سكان
 const growth=(S.sat>55&&S.food>150&&S.health>45)? .006 : (S.hunger>0||S.sat<25? -.006 : .0025);
 S.pop=clamp(S.pop*(1+growth)+S.provinces.length*.15,18,900);
 // رضا وشرعية
 let satT=56+(S.food>250?8:S.food>90?2:-10)-(S.price>170?9:S.price>130?4:0)
   +(schools?6:-5)+(hosps?6:-5)+(eShort?-7:3)-(S.tax>34?12:S.tax>27?5:0)
   +(S.edu>45?5:0)+(fact?4:-4)+govMod('sat')*4;
 S.sat=clamp(S.sat+(clamp(satT,2,97)-S.sat)*.12,0,100);
 let legT=46+(hasB('palace')?14:-18)+(hasB('treasury')?6:0)+(S.sat-50)*.32
   +S.provinces.length*3.2+(S.army>30?5:S.army<8?-4:0)+(avgTrust()-30)*.12+govMod('leg')*4;
 S.leg=clamp(S.leg+(clamp(legT,2,97)-S.leg)*.1,0,100);
 // ثقة دولية تنمو بالاتفاقيات والاستقرار وتتآكل بالفوضى
 COUNTRIES.forEach(c=>{let d=govMod('trust')+(S.agreements.includes(c.id)?.22:0)+(S.leg>65?.12:S.leg<32?-.3:0);S.trust[c.id]=clamp((S.trust[c.id]||0)+d,0,100)});
 if(S.money<-450){S.debtWarn++;if(S.debtWarn>=2)return lose('إفلاس الدولة','الخزانة غرقت في الديون، وتوقف البناء والرواتب.');toast('⚠️ <b>على حافة الإفلاس!</b> ارفع الدخل أو خفّض الإنفاق فورًا.',true)}
 else S.debtWarn=0;
 maybeEvent();
 if(S.sat<=4)return lose('سقط الرضا الشعبي','خرج الشعب إلى الشوارع، ولم يعد أحد يصدّق وعود الدولة.');
 if(S.leg<=4)return lose('انهارت الشرعية','المؤسسات تفككت، والمحافظات أعلنت نفسها وحدات مستقلة.');
 if(S.hunger>=4)return lose('مجاعة','أشهر بلا غذاء. الجوع أسقط ما بنيته.');
 refreshHUD();save();
}
/* ===== أحداث متسلسلة وقرارات باليد ===== */
// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف
const EVENTS=[
 {id:'drought',title:'🌵 موجة جفاف',who:'salma',text:'المطر تأخر والمحصول يذبل. أسعار الغذاء سترتفع إن لم تتحرك.',a:'أطلق مخزون الطوارئ',b:'اترك السوق يتوازن',cond:()=>countB('farm')>0&&!S.eventChain.drought,
  apply:v=>{S.eventChain.drought=3;const rel=v/100;S.food=Math.max(0,S.food-160*rel);S.price=clamp(S.price-(rel*38)+((1-rel)*30),55,320);S.sat+=rel*7-(1-rel)*4;S.money-=rel*60;return rel>.5?'فتحت المخازن، فهدأت الأسعار والشوارع.':'تركت السوق، فقفزت الأسعار وغضب الناس.'}},
 {id:'flood',title:'🌊 فيضان مفاجئ',who:'salma',text:'المياه تقترب من البيوت والمزارع. الجيش والمحافظات ينتظرون أمرك.',a:'إخلاء وتعويض فوري',b:'سدود رملية فقط',cond:()=>site().type==='river'||site().type==='island'||site().type==='highland',
  apply:v=>{const r=v/100;S.money-=40+130*r;S.sat+=r*8-(1-r)*7;S.leg+=r*4-(1-r)*3;S.food-=60*(1-r);camShake=8;return r>.5?'أُخليت الأسر وعُوّضت، فازدادت ثقة الناس بالدولة.':'غرقت مزارع، وخرج المتضررون يهتفون ضد الحكومة.'}},
 {id:'epidemic',title:'🦠 موجة وباء',who:'priya',text:'الحالات تتزايد في المدن. المستشفى يطلب ميزانية طارئة وحملة تطعيم.',a:'حملة وطنية شاملة',b:'إجراءات محدودة',cond:()=>hasB('hospital'),
  apply:v=>{const r=v/100;S.eventChain.epidemic=2;S.money-=50+150*r;S.health+=r*14-(1-r)*10;S.sat+=r*5-(1-r)*8;return r>.5?'الحملة وصلت كل محافظة، وانحسر الوباء.':'انتشر المرض، وامتلأت أسرّة المستشفى.'}},
 {id:'protest',title:'✊ احتجاجات الأسعار',who:'salma',text:'هتافات في الميادين بسبب الغلاء. الشرعية على المحك.',a:'دعم الخبز والوقود',b:'حزم أمني',cond:()=>S.price>135||S.sat<42,
  apply:v=>{const r=v/100;S.money-=170*r;S.sat+=r*12-(1-r)*6;S.leg+=r*5-(1-r)*7;S.army+=(1-r)*2;return r>.5?'الدعم هدّأ الميادين، وعاد الناس إلى بيوتهم.':'الحزم أسكت الشارع اليوم، وزرع غضب الغد.'}},
 {id:'investor',title:'💼 مستثمر أجنبي',who:'priya',text:'شركة كبرى تعرض مصنعًا ضخمًا مقابل إعفاءات طويلة. العرض مغرٍ والثمن خفي.',a:'اقبل بشروط صارمة',b:'اقبل كما هو',cond:()=>hasB('factory')||hasB('port'),
  apply:v=>{const r=v/100;S.money+=120+180*(1-r);S.sat+=r*4-(1-r)*5;COUNTRIES.forEach(c=>S.trust[c.id]=clamp(S.trust[c.id]+(1-r)*2,0,100));return r>.5?'وقّعت بشروط تحفظ حق الدولة والعمال.':'دخل المال سريعًا، وبدأت الأسئلة عن الثمن.'}},
 {id:'storm',title:'⛈️ عاصفة على الميناء',who:'priya',text:'عاصفة تضرب الساحل والسفن تنتظر. إغلاق الميناء خسارة، وفتحه مخاطرة.',a:'أغلق وعوّض التجار',b:'ابقَ مفتوحًا',cond:()=>hasB('port'),
  apply:v=>{const r=v/100;S.money-=140*r+(1-r)*irnd(0,190);S.sat+=r*3-(1-r)*4;camShake=10;return r>.5?'أُغلق الميناء يومين، وعاد أقوى.':'غامرت بالسفن… ودفعت ثمن المغامرة.'}},
 {id:'refugees',title:'🧳 نازحون على الحدود',who:'salma',text:'أسر هاربة من أزمة مجاورة تطلب الأمان. العالم يراقب ردّك.',a:'استقبال منظم كامل',b:'مخيم حدودي مؤقت',cond:()=>S.leg>45,
  apply:v=>{const r=v/100;S.pop+=2+4*r;S.money-=60+120*r;S.food-=70*r;COUNTRIES.forEach(c=>S.trust[c.id]=clamp(S.trust[c.id]+r*3-(1-r)*1,0,100));S.sat+=r*2-(1-r)*2;return r>.5?'استقبلتهم بكرامة، فارتفعت سمعة دولتك عالميًا.':'أبقيتهم على الحدود، فترددت صورتك في الأخبار.'}},
 {id:'energy',title:'🔌 أزمة طاقة',who:'priya',text:'الطلب فاق التوليد والمصانع تتعثر. الترشيد أم الاستيراد العاجل؟',a:'استيراد عاجل',b:'ترشيد صارم',cond:()=>countB('factory')>0,
  apply:v=>{const r=v/100;S.money-=170*r;S.energy+=60*r;S.sat+=r*3-(1-r)*7;return r>.5?'وصلت الشحنات، وعادت المصانع للدوران.':'أُطفئت الأنوار مبكرًا، وغضبت البيوت.'}},
];
// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف
function maybeEvent(){
 Object.keys(S.eventChain).forEach(k=>{if(S.eventChain[k]>0){S.eventChain[k]--;if(S.eventChain[k]===0)delete S.eventChain[k]}});
 if(S.event||S.month<3)return;
 if(Math.random()<.30){
  const pool=EVENTS.filter(e=>e.cond()&&S.flags['ev_'+e.id]!==S.year*12+S.month);
  if(pool.length){const e=pool[irnd(0,pool.length-1)];S.event=e.id;S.flags['ev_'+e.id]=S.year*12+S.month;
   toast('📜 <b>'+e.title+'</b> — قرار ينتظرك (زر القرار).');sfx.horn();bubble(e.who,e.text);refreshHUD();}
 }
}
/* ===== هندسة الأرض ===== */
// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف
const COLS=9,ROWS=12;
function horizonY(){return Math.max(148,H*0.235)}
function groundBottom(){return H-104}
function cellPos(gx,gy){if(window.__CINE&&__CINE.ok){const q=__CINE.cellScreen(gx,gy);if(q)return q}
 const t=(gy+.5)/ROWS;const y=horizonY()+Math.pow(t,1.22)*(groundBottom()-horizonY());
 const sc=lerp(.52,1.12,t);const cw=(W/9.6)*sc;const x=W/2+(gx-(COLS-1)/2)*cw;return{x,y,s:sc,cw,ch:(groundBottom()-horizonY())/ROWS*lerp(.7,1.25,t)}}
function cellAt(px,py){let best=null,bd=1e9;for(let gy=0;gy<ROWS;gy++)for(let gx=0;gx<COLS;gx++){const p=cellPos(gx,gy);const d=Math.abs(px-p.x)/(p.cw*.62)+Math.abs(py-p.y)/(p.ch*.75);if(d<bd){bd=d;best={gx,gy}}}return bd<1.25?best:null}
function isWater(gx,gy){const t=site().type;
 if(t==='river')return Math.abs(gx-(4+Math.sin(gy*.72)*1.25))<.82;
 if(t==='coast')return gy>=10||(gy===9&&gx>=6);
 if(t==='highland')return Math.abs(gx-(2+Math.sin(gy*.6)*.9))<.62;
 if(t==='island')return gx===0||gx===COLS-1||gy>=10;
 if(t==='savanna')return Math.abs(gx-(6+Math.sin(gy*.55)*.8))<.7;
 return (gx>=7&&gy<=2)||Math.abs(gx-(1+Math.sin(gy*.5)*.7))<.6;}
function occupied(gx,gy){return S.buildings.some(b=>b.gx===gx&&b.gy===gy)||S.provinces.some(p=>p.gx===gx&&p.gy===gy)}
function canBuild(type,gx,gy){if(gx<0||gy<0||gx>=COLS||gy>=ROWS)return false;if(occupied(gx,gy))return false;
 const w=isWater(gx,gy);if(BUILDINGS[type].water)return w;return !w}
let deco=[];
function genDeco(){const st=site();srand(1234+Math.round((st.lon+180)*37+(st.lat+90)*91));deco=[];
 for(let i=0;i<130;i++){const gx=Math.floor(srnd()*COLS),gy=Math.floor(srnd()*ROWS);if(isWater(gx,gy))continue;
  deco.push({gx,gy,ox:(srnd()-.5)*.8,oy:(srnd()-.5)*.5,k:srnd(),sz:.6+srnd()*.9})}
 deco.sort((a,b)=>a.gy-b.gy)}
function burst(x,y,n,col){for(let i=0;i<n;i++)particles.push({x,y,vx:rnd(-2.4,2.4),vy:rnd(-4,-.6),life:rnd(40,90),col:col||['#ffd968','#3f9e63','#e74c3c','#fff'][irnd(0,3)],sz:rnd(2,5),grav:.07})}
function dust(x,y,n){for(let i=0;i<n;i++)particles.push({x:x+rnd(-16,16),y,vx:rnd(-.5,.5),vy:rnd(-1.1,-.3),life:rnd(24,50),col:'rgba(210,190,150,.75)',sz:rnd(3,7),grav:-.01})}
/* ===== رسم الأرض الحية ===== */

/* ===== بيئات فريدة لكل أرض ===== */
const BIOMES={
 delta:{sky:['#8ec9ec','#eaf6e8'],sun:'#ffe9a3',tree:'palm',wall:['#f0e2c8','#e8d3ae','#f6ecd4'],roof:['#a44a32','#8c5a2e','#b85c38'],accent:'#177245',weather:'birds',landmark:'pyramids',ground:'fields'},
 desert:{sky:['#f2c98a','#fdeeda'],sun:'#ffd27a',tree:'palm',wall:['#f2e3c2','#ecd9b4','#f8eed6'],roof:['#c9a86a','#b8945a','#d8ba7e'],accent:'#b8860b',weather:'sand',landmark:'derrick',ground:'dunes'},
 highland:{sky:['#9fd0ee','#eef7ee'],sun:'#fff0b3',tree:'acacia',wall:['#e6d3ae','#dcc49a','#efe0c0'],roof:['#8c5a2e','#74553a','#9a6a3a'],accent:'#8c3b2e',weather:'mist',landmark:'terraces',ground:'terraces'},
 island:{sky:['#7fd0e8','#e2f7f2'],sun:'#ffedb0',tree:'palm',wall:['#fdf3dc','#f6e6c4','#fff8e8'],roof:['#b07a3e','#9a6a34','#c48c4a'],accent:'#0e7a6e',weather:'sea',landmark:'volcano',ground:'sand'},
 savanna:{sky:['#f0d9a0','#fdf3da'],sun:'#ffdf8a',tree:'acacia',wall:['#e8cfa4','#dec096','#f0dcba'],roof:['#9a6a34','#85602e','#a87a3e'],accent:'#b85c1e',weather:'dust',landmark:'baobab',ground:'drygrass'},
 steppe:{sky:['#a8cdea','#f2ecd8'],sun:'#ffe9a3',tree:'birch',wall:['#e8dcc0','#dfc9a8','#f0e2c8'],roof:['#74553a','#8c5a2e','#5d6b3a'],accent:'#5d6b3a',weather:'wind',landmark:'windmill',ground:'wheat'},
 rainforest:{sky:['#8fd8c0','#e6f7e2'],sun:'#eaffb0',tree:'canopy',wall:['#d8c49a','#cbb488','#e4d2ac'],roof:['#5d7a3a','#4e6b32','#6b8a44'],accent:'#1e7a46',weather:'rain',landmark:'canopy',ground:'jungle'},
 monsoon:{sky:['#9fc4e4','#eef4e4'],sun:'#fff0b3',tree:'bamboo',wall:['#f2e0bc','#e8d0a4','#f8ead0'],roof:['#a44a32','#96502e','#b85c38'],accent:'#c0392b',weather:'rain',landmark:'temple',ground:'paddy'},
 taiga:{sky:['#b8d2ea','#f4f8fc'],sun:'#ffeec2',tree:'pine',wall:['#d8c4a4','#cbb28c','#e4d2b2'],roof:['#5d4a3a','#4a3c30','#6b5644'],accent:'#2e5e6e',weather:'snow',landmark:'pines',ground:'snow'},
 andes:{sky:['#8fc0e8','#f0e8da'],sun:'#ffe9a3',tree:'cactus',wall:['#e8d0ac','#dcc09a','#f0dcba'],roof:['#a44a32','#8c3b2e','#b85c38'],accent:'#a44a32',weather:'mist',landmark:'volcano',ground:'terraces'},
};
function biome(){return BIOMES[site().biome]||BIOMES.delta}
function drawLandmark(t,hor){
 const b=biome(),W2=W;
 ctx.save();
 if(b.landmark==='pyramids'){
  [[.16,54],[.3,38]].forEach(([fx,h])=>{const x=W2*fx;ctx.fillStyle='#d9b878';ctx.beginPath();ctx.moveTo(x-h*.95,hor+4);ctx.lineTo(x,hor+4-h);ctx.lineTo(x+h*.95,hor+4);ctx.closePath();ctx.fill();
   ctx.fillStyle='#c2a05e';ctx.beginPath();ctx.moveTo(x,hor+4-h);ctx.lineTo(x+h*.95,hor+4);ctx.lineTo(x,hor+4);ctx.closePath();ctx.fill()});
 }else if(b.landmark==='derrick'){
  const x=W2*.82;ctx.strokeStyle='#5d4a30';ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(x-16,hor+4);ctx.lineTo(x,hor-58);ctx.lineTo(x+16,hor+4);ctx.moveTo(x-10,hor-22);ctx.lineTo(x+10,hor-22);ctx.moveTo(x-6,hor-40);ctx.lineTo(x+6,hor-40);ctx.stroke();
  const bob=Math.sin(t*.004)*6;ctx.fillStyle='#3a3a3a';ctx.fillRect(x-3,hor-34+bob,6,16);
  ctx.fillStyle='rgba(240,200,130,.8)';for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(W2*(.15+i*.3),hor+6,90,13,0,Math.PI,0);ctx.fill()}
 }else if(b.landmark==='volcano'){
  const x=W2*.84;ctx.fillStyle='#6e5a4e';ctx.beginPath();ctx.moveTo(x-64,hor+4);ctx.lineTo(x-14,hor-62);ctx.lineTo(x+14,hor-62);ctx.lineTo(x+64,hor+4);ctx.closePath();ctx.fill();
  ctx.fillStyle='#8a7462';ctx.beginPath();ctx.moveTo(x,hor-62);ctx.lineTo(x+64,hor+4);ctx.lineTo(x,hor+4);ctx.closePath();ctx.fill();
  for(let k=0;k<4;k++){const ph=((t*.00018)+k/4)%1;ctx.fillStyle='rgba(250,250,250,'+(.8-ph*.65)+')';
   ctx.beginPath();ctx.arc(x+ph*26,hor-68-ph*34,6+ph*13,0,7);ctx.fill()}
 }else if(b.landmark==='terraces'){
  for(let i=0;i<5;i++){ctx.fillStyle=i%2?'rgba(140,170,80,.85)':'rgba(190,170,90,.85)';
   ctx.fillRect(0,hor-6-i*9,W2*(.34-i*.035),8);ctx.fillRect(W2*(.66+i*.035),hor-6-i*9,W2*(.34-i*.035),8)}
 }else if(b.landmark==='baobab'){
  const x=W2*.86;ctx.fillStyle='#8a6b4e';ctx.beginPath();ctx.moveTo(x-13,hor+4);ctx.quadraticCurveTo(x-16,hor-44,x-7,hor-56);ctx.lineTo(x+7,hor-56);ctx.quadraticCurveTo(x+16,hor-44,x+13,hor+4);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#8a6b4e';ctx.lineWidth=5;ctx.lineCap='round';
  [[-30,-76],[-12,-84],[10,-86],[30,-74]].forEach(([dx,dy])=>{ctx.beginPath();ctx.moveTo(x,hor-54);ctx.quadraticCurveTo(x+dx*.6,hor-66,x+dx,hor+dy+56-56+ (dy+56));ctx.stroke()});
  ctx.fillStyle='rgba(125,148,64,.9)';[[-30,-80],[-10,-88],[12,-90],[32,-78]].forEach(([dx,dy])=>{ctx.beginPath();ctx.ellipse(x+dx,hor+dy+56,17,8,0,0,7);ctx.fill()});
 }else if(b.landmark==='windmill'){
  const x=W2*.85,y=hor-46;ctx.fillStyle='#e8dcc0';ctx.beginPath();ctx.moveTo(x-11,hor+4);ctx.lineTo(x-6,y);ctx.lineTo(x+6,y);ctx.lineTo(x+11,hor+4);ctx.closePath();ctx.fill();
  ctx.fillStyle='#74553a';ctx.beginPath();ctx.moveTo(x-8,y);ctx.lineTo(x,y-13);ctx.lineTo(x+8,y);ctx.closePath();ctx.fill();
  ctx.save();ctx.translate(x,y-4);ctx.rotate(t*.0009);ctx.strokeStyle='#5d4a30';ctx.lineWidth=3;
  for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-30);ctx.stroke();
   ctx.fillStyle='rgba(250,246,230,.9)';ctx.fillRect(0,-30,8,20)}ctx.restore();
 }else if(b.landmark==='canopy'||b.landmark==='pines'){
  srand(b.landmark==='pines'?515:616);
  for(let i=0;i<16;i++){const x=(i/15)*W2+ (srnd()-.5)*18,h=34+srnd()*40;
   if(b.landmark==='pines'){ctx.fillStyle='#2e5e4a';ctx.beginPath();ctx.moveTo(x-13,hor+4);ctx.lineTo(x,hor+4-h);ctx.lineTo(x+13,hor+4);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.moveTo(x-5,hor+4-h*.72);ctx.lineTo(x,hor+4-h);ctx.lineTo(x+5,hor+4-h*.72);ctx.closePath();ctx.fill()}
   else{ctx.fillStyle='#5d4a30';ctx.fillRect(x-2,hor+4-h*.55,4,h*.55);
    ctx.fillStyle=i%2?'#2e7d46':'#3a9a54';ctx.beginPath();ctx.ellipse(x,hor+4-h*.72,24+srnd()*12,15+srnd()*7,0,0,7);ctx.fill()}}
 }else if(b.landmark==='temple'){
  const x=W2*.85;ctx.fillStyle='#c9b489';
  for(let i=0;i<4;i++){const w=58-i*12,y=hor+4-i*15;ctx.fillRect(x-w/2,y-15,w,15)}
  ctx.fillStyle='#a44a32';ctx.beginPath();ctx.moveTo(x-9,hor-56);ctx.lineTo(x,hor-78);ctx.lineTo(x+9,hor-56);ctx.closePath();ctx.fill();
  ctx.fillStyle='#d4af37';ctx.beginPath();ctx.arc(x,hor-80,3.4,0,7);ctx.fill();
 }
 ctx.restore();
}
function drawWeatherFx(t,hor,bot){
 const w=biome().weather;ctx.save();
 if(w==='rain'){ctx.strokeStyle='rgba(190,220,245,.55)';ctx.lineWidth=1.4;srand(88);
  for(let i=0;i<70;i++){const x=(srnd()*W+t*.24)%W,y=hor+((srnd()*(bot-hor)+t*.5)%(bot-hor));
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-4,y+13);ctx.stroke()}}
 else if(w==='snow'){ctx.fillStyle='rgba(255,255,255,.9)';srand(99);
  for(let i=0;i<80;i++){const x=(srnd()*W+Math.sin(t*.001+i)*16+W)%W,y=hor+((srnd()*(bot-hor)+t*.07)%(bot-hor));
   ctx.beginPath();ctx.arc(x,y,1.6+srnd()*1.8,0,7);ctx.fill()}}
 else if(w==='sand'||w==='dust'){ctx.fillStyle=w==='sand'?'rgba(240,210,150,.5)':'rgba(220,190,130,.4)';srand(77);
  for(let i=0;i<60;i++){const x=(srnd()*W+t*.3)%W,y=hor+srnd()*(bot-hor);
   ctx.beginPath();ctx.ellipse(x,y,7+srnd()*9,1.8,0,0,7);ctx.fill()}}
 else if(w==='mist'){for(let i=0;i<4;i++){const y=hor+26+i*44+Math.sin(t*.0007+i)*5;
   const g=ctx.createLinearGradient(0,y-16,0,y+16);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.30)');g.addColorStop(1,'rgba(255,255,255,0)');
   ctx.fillStyle=g;ctx.fillRect(0,y-16,W,32)}}
 else if(w==='wind'){ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=2;srand(66);
  for(let i=0;i<12;i++){const x=(srnd()*W+t*.4)%W,y=hor+srnd()*(bot-hor)*.7;
   ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+22,y-5,x+44,y);ctx.stroke()}}
 else if(w==='sea'){ctx.fillStyle='rgba(255,255,255,.75)';
  for(let i=0;i<14;i++){const x=(i*67+t*.05)%W,y=hor*.3+((i*29)%40);
   ctx.beginPath();ctx.ellipse(x,y,7,2.4,0,0,7);ctx.fill()}}
 // إضاءة دافئة وفينييت عمق
 const vg=ctx.createRadialGradient(W/2,(hor+bot)/2,H*.32,W/2,(hor+bot)/2,H*.78);
 vg.addColorStop(0,'rgba(255,240,200,.07)');vg.addColorStop(1,'rgba(10,20,30,.26)');
 ctx.fillStyle=vg;ctx.fillRect(0,0,W,bot+6);
 ctx.restore();
}

function drawLand(t){
 if(window.__CINE&&__CINE.render(t)){drawLandOverlay(t);return}
 if(window.__KENNEY)__KENNEY.hide();
 const st=site(),pal=st.pal,hor=horizonY(),bot=groundBottom();
 // سماء
 let g=ctx.createLinearGradient(0,0,0,hor+30);g.addColorStop(0,biome().sky[0]);g.addColorStop(1,biome().sky[1]);
 ctx.fillStyle=g;ctx.fillRect(0,0,W,hor+34);
 // شمس وغيوم
 const sunX=W*.84,sunY=hor*.74;ctx.fillStyle='rgba(255,224,130,.35)';ctx.beginPath();ctx.arc(sunX,sunY,34,0,7);ctx.fill();
 ctx.fillStyle=biome().sun;ctx.beginPath();ctx.arc(sunX,sunY,21,0,7);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.92)';
 for(let i=0;i<4;i++){const cx=((t*.008*(i+1)+i*173)%(W+160))-80,cy=hor*(.24+i*.15);
  ctx.beginPath();ctx.ellipse(cx,cy,34,11,0,0,7);ctx.ellipse(cx+22,cy+3,24,9,0,0,7);ctx.ellipse(cx-24,cy+4,22,8,0,0,7);ctx.fill()}
 // طيور
 ctx.strokeStyle='rgba(40,60,80,.75)';ctx.lineWidth=1.6;
 for(let i=0;i<5;i++){const bx=((t*.02+i*97)%(W+60))-30,by=hor*.34+Math.sin(t*.004+i)*5+((i*13)%22);const f=Math.sin(t*.02+i*2)*3.4;
  ctx.beginPath();ctx.moveTo(bx-6,by+f);ctx.quadraticCurveTo(bx,by-3,bx,by);ctx.quadraticCurveTo(bx,by-3,bx+6,by+f);ctx.stroke()}
 // جبال: سلسلتان بعمق
 const ridge=(base,amp,col,sd)=>{srand(sd);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-6,hor+8);
  let x=-6;while(x<W+10){const wdt=26+srnd()*44,peak=base-amp*(0.45+srnd()*0.75);
   ctx.lineTo(x+wdt*.45,peak);ctx.lineTo(x+wdt,base-4-srnd()*10);x+=wdt}
  ctx.lineTo(W+6,hor+8);ctx.closePath();ctx.fill()};
 ridge(hor+2,st.type==='highland'?86:56,'rgba(112,130,140,.75)',41);
 ridge(hor+6,st.type==='highland'?62:40,pal.hill,99);
 // قمم ثلجية على السلسلة الأمامية
 srand(99);ctx.fillStyle='rgba(255,255,255,.8)';
 {let x=-6;while(x<W+10){const wdt=26+srnd()*44,peak=hor+6-(st.type==='highland'?62:40)*(0.45+srnd()*0.75);
   const px=x+wdt*.45;if(peak<hor-26){ctx.beginPath();ctx.moveTo(px-6,peak+9);ctx.lineTo(px,peak);ctx.lineTo(px+6,peak+9);ctx.lineTo(px+1.6,peak+6.4);ctx.lineTo(px-1.8,peak+7);ctx.closePath();ctx.fill()}
   x+=wdt;srnd()}}
 drawLandmark(t,hor);
 // أرض
 g=ctx.createLinearGradient(0,hor,0,bot);g.addColorStop(0,pal.grass);g.addColorStop(1,pal.grass2);
 ctx.fillStyle=g;ctx.fillRect(0,hor,W,bot-hor+4);
 // حقول ومدرجات
 srand(4242);
 for(let i=0;i<26;i++){const gx=Math.floor(srnd()*COLS),gy=Math.floor(srnd()*ROWS);if(isWater(gx,gy))continue;const p=cellPos(gx,gy);
  ctx.fillStyle=i%3?pal.field:'rgba(255,255,255,.13)';ctx.globalAlpha=.5;
  ctx.beginPath();ctx.ellipse(p.x,p.y,p.cw*.62,p.ch*.44,0,0,7);ctx.fill();ctx.globalAlpha=1;
  if(i%3===0){ctx.strokeStyle='rgba(120,90,30,.35)';ctx.lineWidth=1;for(let l=-2;l<=2;l++){ctx.beginPath();ctx.moveTo(p.x-p.cw*.5,p.y+l*p.ch*.16);ctx.lineTo(p.x+p.cw*.5,p.y+l*p.ch*.16-2);ctx.stroke()}}}
 // ماء: نهر/ساحل
 drawWater(t);
 // شبكة الإفلات عند السحب
 if(dragBuild){for(let gy=0;gy<ROWS;gy++)for(let gx=0;gx<COLS;gx++){const ok=canBuild(dragBuild.type,gx,gy);const p=cellPos(gx,gy);
   ctx.fillStyle=ok?'rgba(255,217,104,.20)':'rgba(192,57,43,.13)';
   ctx.beginPath();ctx.ellipse(p.x,p.y,p.cw*.5,p.ch*.46,0,0,7);ctx.fill()}
  if(hoverCell){const p=cellPos(hoverCell.gx,hoverCell.gy),ok=canBuild(dragBuild.type,hoverCell.gx,hoverCell.gy);
   ctx.strokeStyle=ok?'#ffd968':'#e74c3c';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(p.x,p.y,p.cw*.56,p.ch*.52,0,0,7);ctx.stroke()}}
 // طرق
 const palace=S.buildings.find(b=>b.type==='palace');
 const hub=palace?cellPos(palace.gx,palace.gy):{x:W/2,y:(hor+bot)/2};
 ctx.lineCap='round';
 S.buildings.forEach(b=>{if(b===palace)return;const p=cellPos(b.gx,b.gy);
  ctx.strokeStyle='rgba(196,164,110,.85)';ctx.lineWidth=5*p.s;ctx.beginPath();ctx.moveTo(hub.x,hub.y);
  ctx.quadraticCurveTo((hub.x+p.x)/2+((b.gx*37)%31-15),Math.min(hub.y,p.y)-14,p.x,p.y);ctx.stroke();
  ctx.strokeStyle='rgba(255,246,220,.5)';ctx.lineWidth=1.2;ctx.setLineDash([5,7]);ctx.lineDashOffset=-t*.02;ctx.stroke();ctx.setLineDash([])});
 // عناصر مرسومة بترتيب العمق: زخارف + بيوت + محافظات + مبانٍ + مواطنون
 const items=[];const labels=[];window.__labels=labels;
 deco.forEach(d=>items.push({y:d.gy+.3,fn:()=>drawDeco(d,t)}));
 houseSpots().forEach((h,i)=>items.push({y:h.gy+.42,fn:()=>drawHouse(h,i,t)}));
 S.provinces.forEach(p=>items.push({y:p.gy+.55,fn:()=>drawProvince(p,t)}));
 S.buildings.forEach(b=>items.push({y:b.gy+.6,fn:()=>drawBuildingAt(b,t)}));
 citizens.forEach(c=>items.push({y:c.gy+.65,fn:()=>drawCitizen(c,t)}));
 items.sort((a,b)=>a.y-b.y).forEach(i=>i.fn());labels.forEach(f=>f());
 // سفن على الماء
 ships.forEach(sh=>drawShip(sh,t));
 drawWeatherFx(t,hor,bot);
 drawParticles();
 if(dragBuild)drawGhost(t);
 // تسمية الدولة على علم أعلى الأرض
 ctx.fillStyle='rgba(8,24,38,.72)';const label='🏳️ '+S.stateName;ctx.font='bold 13px Tahoma';
 const lw=ctx.measureText(label).width+22;rr(W/2-lw/2,hor-24,lw,22,11);ctx.fill();
 ctx.fillStyle='#ffd968';ctx.textAlign='center';ctx.fillText(label,W/2,hor-9);
}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function riverCenter(gy){const t=site().type;
 if(t==='river')return 4+Math.sin(gy*.72)*1.25;
 if(t==='highland')return 2+Math.sin(gy*.6)*.9;
 if(t==='savanna')return 6+Math.sin(gy*.55)*.8;
 return 1+Math.sin(gy*.5)*.7}
function drawWater(t){
 const pal=site().pal,hor=horizonY(),bot=groundBottom(),type=site().type;
 ctx.lineCap='round';ctx.lineJoin='round';
 const sparkle=(x,y,s,i)=>{ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=1.5;
  const off=Math.sin(t*.003+i*1.7)*4;ctx.beginPath();ctx.moveTo(x-8*s+off,y);ctx.quadraticCurveTo(x+off,y-3*s,x+8*s+off,y);ctx.stroke()};
 if(type==='coast'||type==='island'){
  // بحر سفلي بموجة شاطئ
  const topY=cellPos(4,type==='coast'?9.4:9.7).y;
  ctx.fillStyle=pal.water;ctx.beginPath();ctx.moveTo(0,bot+4);ctx.lineTo(0,topY+16);
  for(let x=0;x<=W;x+=18)ctx.lineTo(x,topY+Math.sin(x*.045+t*.0016)*5);
  ctx.lineTo(W,bot+4);ctx.closePath();ctx.fill();
  if(type==='island'){ctx.fillRect(0,hor,26,bot-hor);ctx.fillRect(W-26,hor,26,bot-hor);
   ctx.fillStyle='rgba(240,220,170,.9)';ctx.fillRect(24,hor,4,bot-hor);ctx.fillRect(W-28,hor,4,bot-hor)}
  ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=2.6;ctx.beginPath();
  for(let x=0;x<=W;x+=18){const y=topY+Math.sin(x*.045+t*.0016)*5;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();
  ctx.strokeStyle='rgba(240,220,170,.85)';ctx.lineWidth=5;ctx.beginPath();
  for(let x=0;x<=W;x+=18){const y=topY-4+Math.sin(x*.045+t*.0016)*5;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();
  srand(777);for(let i=0;i<22;i++){const x=srnd()*W,y=topY+16+srnd()*(bot-topY-18);sparkle(x,y,1,i)}
 }else{
  // نهر متعرج بضفاف رملية
  const pts=[];for(let gy=-.6;gy<=ROWS+.4;gy+=.5){const p=cellPos(riverCenter(gy),gy);pts.push(p)}
  const widthAt=p=>p.cw*(type==='river'?1.28:type==='highland'?.72:.92);
  const strokePath=(mul,col)=>{ctx.strokeStyle=col;
   for(let i=1;i<pts.length;i++){ctx.lineWidth=widthAt(pts[i])*mul;ctx.beginPath();
    ctx.moveTo(pts[i-1].x,pts[i-1].y);ctx.lineTo(pts[i].x,pts[i].y);ctx.stroke()}};
  strokePath(1.22,'rgba(240,220,170,.9)');
  strokePath(1,pal.water);
  strokePath(.5,'rgba(255,255,255,.07)');
  if(type==='plain'){const p=cellPos(7.6,1);ctx.fillStyle=pal.water;
   ctx.beginPath();ctx.ellipse(p.x,p.y,p.cw*1.25,p.ch*1.5,0,0,7);ctx.fill();
   ctx.strokeStyle='rgba(240,220,170,.85)';ctx.lineWidth=3;ctx.stroke()}
  pts.forEach((p,i)=>{if(i%2===0)sparkle(p.x+Math.sin(i*7.3)*7,p.y,p.s,i)});
 }
}
function drawDeco(d,t){const p=cellPos(d.gx,d.gy);const x=p.x+d.ox*p.cw,y=p.y+d.oy*p.ch,s=p.s*d.sz;
 if(occupied(d.gx,d.gy))return;
 const tree=biome().tree,sway=Math.sin(t*.0016+d.gx*3+d.gy)*1.5*s;
 ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(x+3*s,y+2,11*s,3.6*s,0,0,7);ctx.fill();
 if(d.k>=.86){ctx.fillStyle='#8d949c';ctx.beginPath();ctx.moveTo(x-8*s,y);ctx.lineTo(x-3*s,y-7*s);ctx.lineTo(x+4*s,y-9*s);ctx.lineTo(x+9*s,y);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.moveTo(x-3*s,y-7*s);ctx.lineTo(x+4*s,y-9*s);ctx.lineTo(x+2*s,y-3*s);ctx.closePath();ctx.fill();return}
 if(tree==='palm'){
  ctx.strokeStyle='#8a6b45';ctx.lineWidth=3.4*s;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+4*s,y-14*s,x+9*s+sway,y-26*s);ctx.stroke();
  ctx.strokeStyle='#2f8a4a';ctx.lineWidth=2.6*s;
  for(let i=0;i<7;i++){const a=-.3-i*.42;ctx.beginPath();ctx.moveTo(x+9*s+sway,y-26*s);
   ctx.quadraticCurveTo(x+9*s+Math.cos(a)*15*s,y-26*s+Math.sin(a)*11*s-5*s,x+9*s+Math.cos(a)*22*s,y-26*s+Math.sin(a)*15*s+5*s);ctx.stroke()}
  ctx.fillStyle='#7a5326';ctx.beginPath();ctx.arc(x+7*s+sway,y-24*s,2.6*s,0,7);ctx.arc(x+11*s+sway,y-23*s,2.4*s,0,7);ctx.fill();
 }else if(tree==='acacia'){
  ctx.strokeStyle='#6b4a2a';ctx.lineWidth=3*s;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-2*s,y-13*s);ctx.moveTo(x,y);ctx.lineTo(x+5*s,y-14*s);ctx.moveTo(x,y);ctx.lineTo(x+1*s,y-16*s);ctx.stroke();
  ctx.fillStyle='#7d9440';ctx.beginPath();ctx.ellipse(x+1*s+sway,y-19*s,19*s,6.5*s,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.15)';ctx.beginPath();ctx.ellipse(x-4*s+sway,y-21*s,10*s,3.6*s,0,0,7);ctx.fill();
 }else if(tree==='pine'){
  ctx.fillStyle='#5d4a30';ctx.fillRect(x-1.8*s,y-8*s,3.6*s,8*s);
  [[17,-6],[13,-15],[9,-23]].forEach(([w,dy],i)=>{ctx.fillStyle=['#2e5e4a','#35705a','#3f8266'][i];
   ctx.beginPath();ctx.moveTo(x-w*s,y+dy*s);ctx.lineTo(x+sway*.4,y+(dy-13)*s);ctx.lineTo(x+w*s,y+dy*s);ctx.closePath();ctx.fill()});
  ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.moveTo(x-4*s,y-31*s);ctx.lineTo(x+sway*.4,y-36*s);ctx.lineTo(x+4*s,y-31*s);ctx.closePath();ctx.fill();
 }else if(tree==='bamboo'){
  for(let i=-2;i<=2;i++){const bx=x+i*4.4*s,bh=(24-Math.abs(i)*3)*s;
   ctx.strokeStyle='#4e9a4a';ctx.lineWidth=2.6*s;ctx.beginPath();ctx.moveTo(bx,y);ctx.quadraticCurveTo(bx+sway,y-bh*.6,bx+sway*1.6,y-bh);ctx.stroke();
   ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=1.2*s;
   for(let k=1;k<4;k++){ctx.beginPath();ctx.moveTo(bx-2*s+sway*k/3,y-bh*k/4);ctx.lineTo(bx+2*s+sway*k/3,y-bh*k/4);ctx.stroke()}
   ctx.fillStyle='#5da854';ctx.beginPath();ctx.ellipse(bx+sway*1.6,y-bh,6*s,3*s,.6,0,7);ctx.fill()}
 }else if(tree==='canopy'){
  ctx.fillStyle='#5d4a30';ctx.fillRect(x-2.4*s,y-17*s,4.8*s,17*s);
  ctx.fillStyle='#256b3a';ctx.beginPath();ctx.arc(x+sway,y-26*s,14*s,0,7);ctx.arc(x-10*s+sway,y-19*s,10*s,0,7);ctx.arc(x+10*s+sway,y-19*s,10*s,0,7);ctx.fill();
  ctx.fillStyle='#3a9a54';ctx.beginPath();ctx.arc(x-4*s+sway,y-29*s,8*s,0,7);ctx.arc(x+7*s+sway,y-24*s,7*s,0,7);ctx.fill();
  ctx.strokeStyle='rgba(46,125,70,.8)';ctx.lineWidth=1.6*s;
  [-9,0,9].forEach(dx=>{ctx.beginPath();ctx.moveTo(x+dx*s+sway,y-18*s);ctx.quadraticCurveTo(x+dx*s+sway*2,y-10*s,x+dx*s+sway,y-4*s);ctx.stroke()});
 }else if(tree==='cactus'){
  ctx.fillStyle='#3a7d4a';rr(x-4*s,y-26*s,8*s,26*s,4*s);ctx.fill();
  rr(x-11*s,y-19*s,6*s,12*s,3*s);ctx.fill();rr(x+5*s,y-22*s,6*s,14*s,3*s);ctx.fill();
  ctx.fillRect(x-11*s,y-10*s,8*s,4*s);ctx.fillRect(x+3*s,y-11*s,8*s,4*s);
  ctx.fillStyle='#e86a92';ctx.beginPath();ctx.arc(x,y-27*s,3*s,0,7);ctx.fill();
 }else{ // birch
  ctx.fillStyle='#e8e2d2';ctx.fillRect(x-1.7*s,y-20*s,3.4*s,20*s);
  ctx.fillStyle='#3a3a3a';[-16,-11,-6].forEach(dy=>ctx.fillRect(x-1.7*s,y+dy*s,3.4*s,1.6*s));
  ctx.fillStyle='#6a9a4a';ctx.beginPath();ctx.arc(x+sway,y-26*s,11*s,0,7);ctx.arc(x-8*s+sway,y-20*s,8*s,0,7);ctx.arc(x+8*s+sway,y-20*s,8*s,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.18)';ctx.beginPath();ctx.arc(x-3*s+sway,y-29*s,5.6*s,0,7);ctx.fill();
 }
 if(d.k>.72&&d.k<.86){ctx.fillStyle=['#e86a92','#f4c542','#fff'][d.gx%3];
  for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(x+(i-1.5)*5*s,y-2*s-((i*7)%4)*s,1.9*s,0,7);ctx.fill()}}
}
let _houseCache=null;
function houseSpots(){const n=clamp(Math.floor(S.pop/7)+S.provinces.length*4,3,26);
 if(_houseCache&&_houseCache.n===n&&_houseCache.site===(S.siteData?S.siteData.id:S.site))return _houseCache.list;
 srand(2024);const list=[];let guard=0;
 while(list.length<n&&guard++<600){const gx=Math.floor(srnd()*COLS),gy=1+Math.floor(srnd()*(ROWS-1));
  if(isWater(gx,gy)||occupied(gx,gy))continue;
  if(list.some(h=>h.gx===gx&&h.gy===gy))continue;
  list.push({gx,gy,ox:(srnd()-.5)*.55,c:biome().wall[Math.floor(srnd()*3)],roof:biome().roof[Math.floor(srnd()*3)]})}
 _houseCache={n,site:(S.siteData?S.siteData.id:S.site),list};return list}
function drawHouse(h,i,t){const p=cellPos(h.gx,h.gy);const x=p.x+h.ox*p.cw,y=p.y,s=p.s*.62;
 ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(x+3*s,y+2,17*s,5*s,0,0,7);ctx.fill();
 ctx.fillStyle=h.c;ctx.fillRect(x-14*s,y-17*s,28*s,17*s);
 ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(x+6*s,y-17*s,8*s,17*s);
 const bt=site().biome;
 ctx.fillStyle=h.roof;
 if(bt==='desert'){ctx.beginPath();ctx.arc(x,y-17*s,14*s,Math.PI,0);ctx.fill();
  ctx.fillStyle='#d4af37';ctx.beginPath();ctx.arc(x,y-32*s,2.2*s,0,7);ctx.fill()}
 else if(bt==='taiga'){ctx.beginPath();ctx.moveTo(x-17*s,y-16*s);ctx.lineTo(x,y-34*s);ctx.lineTo(x+17*s,y-16*s);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.92)';ctx.beginPath();ctx.moveTo(x-8*s,y-25*s);ctx.lineTo(x,y-34*s);ctx.lineTo(x+8*s,y-25*s);ctx.lineTo(x+4*s,y-23*s);ctx.lineTo(x,y-28*s);ctx.lineTo(x-4*s,y-23*s);ctx.closePath();ctx.fill()}
 else if(bt==='island'||bt==='rainforest'){ctx.beginPath();ctx.moveTo(x-19*s,y-15*s);ctx.quadraticCurveTo(x,y-34*s,x+19*s,y-15*s);ctx.quadraticCurveTo(x,y-21*s,x-19*s,y-15*s);ctx.fill();
  ctx.strokeStyle='rgba(90,70,40,.5)';ctx.lineWidth=1.2*s;
  for(let k=-2;k<=2;k++){ctx.beginPath();ctx.moveTo(x+k*6*s,y-24*s+Math.abs(k)*2*s);ctx.lineTo(x+k*7.4*s,y-16*s);ctx.stroke()}}
 else if(bt==='delta'||bt==='monsoon'){ctx.fillRect(x-16*s,y-20*s,32*s,4.6*s);
  ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(x-16*s,y-16.6*s,32*s,1.6*s)}
 else{ctx.beginPath();ctx.moveTo(x-17*s,y-16*s);ctx.lineTo(x,y-27*s);ctx.lineTo(x+17*s,y-16*s);ctx.closePath();ctx.fill()}
 ctx.fillStyle='#5d4028';ctx.fillRect(x-3.4*s,y-11*s,6.8*s,11*s);
 ctx.fillStyle='#ffe9a3';ctx.fillRect(x-11*s,y-13*s,5.4*s,5.4*s);ctx.fillRect(x+6*s,y-13*s,5.4*s,5.4*s);
 if(i%4===0){ctx.fillStyle='rgba(255,255,255,.55)';const yy=y-32*s-((t*.02+i*23)%16);ctx.beginPath();ctx.arc(x+8*s+Math.sin(t*.003+i)*2,yy,3.4*s,0,7);ctx.fill()}}
function drawProvince(p,t){const q=cellPos(p.gx,p.gy);const x=q.x,y=q.y,s=q.s;
 // حلقة حدود المحافظة
 ctx.strokeStyle='rgba(255,217,104,.75)';ctx.lineWidth=2;ctx.setLineDash([6,5]);ctx.lineDashOffset=-t*.015;
 ctx.beginPath();ctx.ellipse(x,y,q.cw*1.45,q.ch*1.5,0,0,7);ctx.stroke();ctx.setLineDash([]);
 drawHall(x,y,s,t);
 const label=p.name,px=x,py=y,ps=s;
 window.__labels&&window.__labels.push(()=>{ctx.font='bold '+Math.max(10,11*ps)+'px Tahoma';ctx.textAlign='center';
  const w=ctx.measureText(label).width+14;
  ctx.fillStyle='rgba(8,24,38,.88)';rr(px-w/2,py+6*ps,w,17,8);ctx.fill();
  ctx.fillStyle='#ffd968';ctx.fillText(label,px,py+18*ps)});
}
function drawHall(x,y,s,t){
 ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+4*s,y+3,30*s,8*s,0,0,7);ctx.fill();
 ctx.fillStyle='#e6d7b8';ctx.fillRect(x-24*s,y-30*s,48*s,30*s);
 ctx.fillStyle='#c9b489';ctx.fillRect(x+12*s,y-30*s,12*s,30*s);
 ctx.fillStyle='#8c3b2e';ctx.beginPath();ctx.moveTo(x-28*s,y-29*s);ctx.lineTo(x,y-44*s);ctx.lineTo(x+28*s,y-29*s);ctx.closePath();ctx.fill();
 ctx.fillStyle='#f7efdb';for(let i=-2;i<=2;i++)ctx.fillRect(x+i*9*s-2*s,y-27*s,4*s,24*s);
 ctx.fillStyle='#4a3220';ctx.fillRect(x-5*s,y-16*s,10*s,16*s);
 ctx.fillStyle='#ffe9a3';ctx.fillRect(x-20*s,y-24*s,6*s,7*s);ctx.fillRect(x+14*s,y-24*s,6*s,7*s);
 drawFlag(x,y-44*s,s,t,'#177245');
}
function drawFlag(x,y,s,t,col){ctx.strokeStyle='#5d4a30';ctx.lineWidth=2*s;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-17*s);ctx.stroke();
 const w=Math.sin(t*.008+x)*2.4*s;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x,y-17*s);
 ctx.quadraticCurveTo(x+8*s,y-16*s+w,x+16*s,y-13.5*s+w);ctx.quadraticCurveTo(x+8*s,y-11*s+w,x,y-9.5*s);ctx.closePath();ctx.fill();
 ctx.fillStyle='#ffd968';ctx.beginPath();ctx.arc(x+6*s,y-13.2*s+w*.6,2.1*s,0,7);ctx.fill()}
function drawCitizen(c,t){const p=cellPos(c.gx,c.gy);const bob=Math.abs(Math.sin(t*.012+c.ph))*2.2*p.s;
 const cols=['#c0392b','#2471a3','#229954','#b7950b','#7d3c98','#ca6f1e'];
 ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(p.x,p.y+2,5*p.s,1.8*p.s,0,0,7);ctx.fill();
 ctx.fillStyle=cols[c.c%6];rr(p.x-3.4*p.s,p.y-11*p.s-bob,6.8*p.s,9*p.s,3*p.s);ctx.fill();
 ctx.fillStyle='#e8b98d';ctx.beginPath();ctx.arc(p.x,p.y-14.5*p.s-bob,3.6*p.s,0,7);ctx.fill();
 ctx.fillStyle='#3a2a1c';ctx.beginPath();ctx.arc(p.x,p.y-16*p.s-bob,3.4*p.s,Math.PI,0);ctx.fill()}
function drawShip(sh,t){const p=cellPos(sh.gx,sh.gy);const bob=Math.sin(t*.003+sh.ph)*2;
 ctx.save();ctx.translate(p.x,p.y+bob);ctx.scale(p.s*.8*sh.dir,p.s*.8);
 ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.ellipse(-26,7,20,3.4,0,0,7);ctx.fill();
 ctx.fillStyle='#7a2e22';ctx.beginPath();ctx.moveTo(-30,-4);ctx.lineTo(30,-4);ctx.lineTo(22,8);ctx.lineTo(-22,8);ctx.closePath();ctx.fill();
 ctx.fillStyle='#e8e2d2';ctx.fillRect(-24,-13,15,9);
 const cc=['#c0392b','#2471a3','#229954','#d4ac0d'];for(let i=0;i<4;i++){ctx.fillStyle=cc[i];ctx.fillRect(-6+i*8,-15-(i%2)*6,7.4,6)}
 ctx.strokeStyle='#4a3220';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(24,-4);ctx.lineTo(24,-24);ctx.stroke();
 ctx.fillStyle='#177245';ctx.fillRect(24,-24,11,6);
 ctx.restore()}
function drawParticles(){particles=particles.filter(p=>p.life>0);
 particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=p.grav;p.life--;
  ctx.globalAlpha=clamp(p.life/46,0,1);ctx.fillStyle=p.col;ctx.beginPath();ctx.arc(p.x,p.y,p.sz,0,7);ctx.fill()});
 ctx.globalAlpha=1}
/* ===== المباني: رسم تفصيلي بمراحل بناء ===== */
// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف
function drawBuildingAt(b,t){const p=cellPos(b.gx,b.gy);const s=p.s*(0.92+ (b.lvl-1)*.16);
 if(selBuilding===b){ctx.strokeStyle='#ffd968';ctx.lineWidth=2.6;ctx.setLineDash([7,5]);ctx.lineDashOffset=-t*.02;
  ctx.beginPath();ctx.ellipse(p.x,p.y,p.cw*.62,p.ch*.58,0,0,7);ctx.stroke();ctx.setLineDash([])}
 if(b.prog<1)drawConstruction(b,p.x,p.y,s,t);
 else drawBuildingShape(b.type,p.x,p.y,s,t,b.lvl);
 if(b.prog>=1){const label=BUILDINGS[b.type].name+(b.lvl>1?' '+'★'.repeat(b.lvl-1):'');
  const px=p.x,py=p.y,ps=p.s;
  window.__labels&&window.__labels.push(()=>{ctx.font='bold '+Math.max(8.5,9.5*ps)+'px Tahoma';ctx.textAlign='center';
   const w=ctx.measureText(label).width+10;
   ctx.fillStyle='rgba(8,24,38,.76)';rr(px-w/2,py+5,w,14,7);ctx.fill();
   ctx.fillStyle='#f4ead2';ctx.fillText(label,px,py+15)})}}
function drawConstruction(b,x,y,s,t){
 const pr=b.prog;
 ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+4*s,y+3,34*s,9*s,0,0,7);ctx.fill();
 // حفرة وأساسات
 ctx.fillStyle='#8a6b45';ctx.beginPath();ctx.ellipse(x,y,34*s,10*s,0,0,7);ctx.fill();
 ctx.fillStyle='#a8adb3';ctx.fillRect(x-27*s,y-6*s,54*s,7*s);
 ctx.strokeStyle='#7d838a';ctx.lineWidth=1.4;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(x+i*8*s,y-6*s);ctx.lineTo(x+i*8*s,y+1*s);ctx.stroke()}
 if(pr>.12){ // هيكل يصعد
  ctx.save();ctx.beginPath();ctx.rect(x-44*s,y-78*s*pr-4,88*s,82*s*pr+8);ctx.clip();
  ctx.globalAlpha=.92;drawBuildingShape(b.type,x,y,s,t,1);ctx.globalAlpha=1;ctx.restore();
  // سقالات
  ctx.strokeStyle='rgba(90,70,45,.9)';ctx.lineWidth=1.7*s;
  const top=y-66*s*pr-6;
  [-32,32].forEach(dx=>{ctx.beginPath();ctx.moveTo(x+dx*s,y);ctx.lineTo(x+dx*s,top);ctx.stroke()});
  for(let i=0;i<4;i++){const yy=y-(i+1)*16*s*pr;if(yy<top)break;ctx.beginPath();ctx.moveTo(x-32*s,yy);ctx.lineTo(x+32*s,yy);ctx.stroke();
   ctx.beginPath();ctx.moveTo(x-32*s,yy);ctx.lineTo(x+32*s,yy-16*s*pr);ctx.stroke()}
 }
 // رافعة
 const cx=x+38*s,cy=y,armY=y-84*s,swing=Math.sin(t*.0011+b.gx)*10*s;
 ctx.strokeStyle='#d9a441';ctx.lineWidth=3.4*s;
 ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx,armY);ctx.stroke();
 ctx.lineWidth=2.4*s;ctx.beginPath();ctx.moveTo(cx-40*s,armY);ctx.lineTo(cx+16*s,armY);ctx.stroke();
 ctx.beginPath();ctx.moveTo(cx,armY-11*s);ctx.lineTo(cx-40*s,armY);ctx.moveTo(cx,armY-11*s);ctx.lineTo(cx+16*s,armY);ctx.stroke();
 const hookX=cx-26*s+swing,hookY=armY+30*s+Math.sin(t*.0022+b.gy)*7*s;
 ctx.strokeStyle='#444';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(hookX,armY);ctx.lineTo(hookX,hookY);ctx.stroke();
 ctx.fillStyle='#b07a3e';ctx.fillRect(hookX-8*s,hookY,16*s,9*s);
 ctx.strokeStyle='#7a5326';ctx.strokeRect(hookX-8*s,hookY,16*s,9*s);
 // عمال
 for(let i=0;i<3;i++){const wx=x+(-24+i*22)*s+Math.sin(t*.004+i*2.2)*3*s,wy=y+3*s;
  ctx.fillStyle=['#e67e22','#2471a3','#c0392b'][i];rr(wx-3*s,wy-10*s,6*s,8*s,2.4*s);ctx.fill();
  ctx.fillStyle='#e8b98d';ctx.beginPath();ctx.arc(wx,wy-13*s,3.2*s,0,7);ctx.fill();
  ctx.fillStyle='#f4c542';ctx.beginPath();ctx.arc(wx,wy-14.4*s,3.7*s,Math.PI,0);ctx.fill()}
 // شريط تقدم ومرحلة
 const stage=pr<.3?'الأساسات':pr<.75?'الهيكل':'التشطيب';
 const lx=x,ly=y,ls=s,lpr=pr,ltype=b.type;
 const drawLab=()=>{ctx.fillStyle='rgba(8,24,38,.9)';rr(lx-52*ls,ly+7,104*ls,21,9);ctx.fill();
  ctx.fillStyle='#173a54';rr(lx-46*ls,ly+20,92*ls,5,2.5);ctx.fill();
  ctx.fillStyle='#ffd968';rr(lx-46*ls,ly+20,92*ls*lpr,5,2.5);ctx.fill();
  ctx.font='bold 10.5px Tahoma';ctx.textAlign='center';ctx.fillStyle='#fff';
  ctx.fillText('🏗️ '+BUILDINGS[ltype].name+' — '+stage,lx,ly+18)};
 if(window.__labels)window.__labels.push(drawLab);else drawLab();
 if(Math.random()<.25)dust(x+rnd(-24,24)*s,y-8*s,1);
}
function win(x,y,w,h,s,lit){ctx.fillStyle=lit?'#ffe9a3':'#bfe3f2';ctx.fillRect(x,y,w,h);ctx.strokeStyle='rgba(60,50,30,.5)';ctx.lineWidth=1;ctx.strokeRect(x,y,w,h)}
function drawBuildingShape(type,x,y,s,t,lvl){
 ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+5*s,y+3,36*s,9.5*s,0,0,7);ctx.fill();
 const ex=(lvl-1)*7*s; // ارتفاع إضافي عند الترقية
 if(type==='palace'){
  ctx.fillStyle='#e9dcbc';ctx.fillRect(x-34*s,y-34*s-ex,68*s,34*s+ex);
  ctx.fillStyle='#d3bf96';ctx.fillRect(x+18*s,y-34*s-ex,16*s,34*s+ex);
  ctx.fillStyle='#b89b62';ctx.fillRect(x-37*s,y-38*s-ex,74*s,6*s);
  // قبة
  ctx.fillStyle=biome().accent;ctx.beginPath();ctx.arc(x,y-38*s-ex,17*s,Math.PI,0);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.28)';ctx.beginPath();ctx.arc(x-6*s,y-46*s-ex,7*s,Math.PI,0);ctx.fill();
  ctx.fillStyle='#d4af37';ctx.fillRect(x-2*s,y-60*s-ex,4*s,7*s);
  drawFlag(x,y-58*s-ex,s,t,'#c0392b');
  ctx.fillStyle='#fbf4de';for(let i=-3;i<=3;i++){if(i===0)continue;ctx.fillRect(x+i*9.4*s-2.2*s,y-31*s-ex,4.4*s,29*s+ex);
   ctx.fillStyle='#d4af37';ctx.fillRect(x+i*9.4*s-2.8*s,y-33*s-ex,5.6*s,3*s);ctx.fillStyle='#fbf4de'}
  ctx.fillStyle='#4a2f1c';ctx.beginPath();ctx.moveTo(x-7*s,y);ctx.lineTo(x-7*s,y-15*s);ctx.arc(x,y-15*s,7*s,Math.PI,0);ctx.lineTo(x+7*s,y);ctx.closePath();ctx.fill();
  ctx.fillStyle='#d4af37';ctx.beginPath();ctx.arc(x,y-44*s-ex,4.4*s,0,7);ctx.fill();
  // حرس
  [-26,26].forEach(dx=>{ctx.fillStyle='#7a1f1f';rr(x+dx*s-3*s,y-12*s,6*s,10*s,2*s);ctx.fill();
   ctx.fillStyle='#e8b98d';ctx.beginPath();ctx.arc(x+dx*s,y-15*s,3.2*s,0,7);ctx.fill();
   ctx.fillStyle='#222';ctx.fillRect(x+dx*s-3.4*s,y-20*s,6.8*s,4*s)});
  ctx.fillStyle='#c0392b';ctx.fillRect(x-9*s,y-2.4*s,18*s,2.4*s);
 }else if(type==='treasury'){
  ctx.fillStyle='#dfe3e6';ctx.fillRect(x-30*s,y-32*s-ex,60*s,32*s+ex);
  ctx.fillStyle='#b9c2c9';ctx.fillRect(x+15*s,y-32*s-ex,15*s,32*s+ex);
  ctx.fillStyle='#8c6d1f';ctx.beginPath();ctx.moveTo(x-34*s,y-31*s-ex);ctx.lineTo(x,y-46*s-ex);ctx.lineTo(x+34*s,y-31*s-ex);ctx.closePath();ctx.fill();
  ctx.fillStyle='#f4c542';ctx.beginPath();ctx.arc(x,y-36*s-ex,5.6*s,0,7);ctx.fill();
  ctx.fillStyle='#7a5a14';ctx.font='bold '+(9*s)+'px Tahoma';ctx.textAlign='center';ctx.fillText('◉',x,y-32.8*s-ex);
  ctx.fillStyle='#fbf4de';for(let i=-2;i<=2;i++)ctx.fillRect(x+i*11*s-2.4*s,y-29*s-ex,4.8*s,27*s+ex);
  // باب خزنة دائري
  ctx.fillStyle='#5d6d7e';ctx.beginPath();ctx.arc(x,y-11*s,9.5*s,0,7);ctx.fill();
  ctx.strokeStyle='#d4af37';ctx.lineWidth=2.2*s;ctx.beginPath();ctx.arc(x,y-11*s,7*s,0,7);ctx.stroke();
  ctx.beginPath();ctx.arc(x,y-11*s,2.4*s,0,7);ctx.fillStyle='#d4af37';ctx.fill();
  // أكياس ذهب
  [-24,20].forEach(dx=>{ctx.fillStyle='#c9a227';ctx.beginPath();ctx.ellipse(x+dx*s,y-4*s,6.4*s,5*s,0,0,7);ctx.fill();
   ctx.fillStyle='#8c6d1f';ctx.fillRect(x+dx*s-2.4*s,y-11*s,4.8*s,3*s)});
 }else if(type==='school'){
  ctx.fillStyle='#f2e3c2';ctx.fillRect(x-31*s,y-30*s-ex,62*s,30*s+ex);
  ctx.fillStyle='#e0c896';ctx.fillRect(x+17*s,y-30*s-ex,14*s,30*s+ex);
  ctx.fillStyle='#a44a32';ctx.beginPath();ctx.moveTo(x-35*s,y-29*s-ex);ctx.lineTo(x,y-43*s-ex);ctx.lineTo(x+35*s,y-29*s-ex);ctx.closePath();ctx.fill();
  // برج جرس وساعة
  ctx.fillStyle='#f2e3c2';ctx.fillRect(x-8*s,y-56*s-ex,16*s,17*s);
  ctx.fillStyle='#7a3b2e';ctx.beginPath();ctx.moveTo(x-10*s,y-55*s-ex);ctx.lineTo(x,y-66*s-ex);ctx.lineTo(x+10*s,y-55*s-ex);ctx.closePath();ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y-48*s-ex,5.6*s,0,7);ctx.fill();ctx.strokeStyle='#5d4028';ctx.lineWidth=1.4;ctx.stroke();
  ctx.strokeStyle='#22303c';ctx.beginPath();ctx.moveTo(x,y-48*s-ex);ctx.lineTo(x,y-52*s-ex);ctx.moveTo(x,y-48*s-ex);ctx.lineTo(x+3.4*s,y-46.6*s-ex);ctx.stroke();
  const swing=Math.sin(t*.006)*.35;ctx.save();ctx.translate(x,y-58*s-ex);ctx.rotate(swing);
  ctx.fillStyle='#d4af37';ctx.beginPath();ctx.arc(0,4*s,3.4*s,0,7);ctx.fill();ctx.restore();
  for(let r=0;r<2;r++)for(let i=-2;i<=2;i++){if(r===1&&i===0)continue;win(x+i*11.5*s-3.6*s,y-(24-r*12)*s-ex*(r?0:.4),7.2*s,8*s,s,(i+r)%2===0)}
  ctx.fillStyle='#5d4028';ctx.fillRect(x-5*s,y-13*s,10*s,13*s);
  drawFlag(x+30*s,y-30*s-ex,s*.8,t,'#2471a3');
  // تلاميذ
  for(let i=0;i<3;i++){const sx=x+(-20+i*17)*s,sy=y+2*s,bob=Math.abs(Math.sin(t*.01+i*2))*1.8*s;
   ctx.fillStyle=['#2471a3','#c0392b','#229954'][i];rr(sx-3*s,sy-9*s-bob,6*s,7.6*s,2.4*s);ctx.fill();
   ctx.fillStyle='#e8b98d';ctx.beginPath();ctx.arc(sx,sy-12*s-bob,3*s,0,7);ctx.fill()}
 }else if(type==='hospital'){
  ctx.fillStyle='#f4f6f7';ctx.fillRect(x-30*s,y-38*s-ex,60*s,38*s+ex);
  ctx.fillStyle='#d5dbdb';ctx.fillRect(x+16*s,y-38*s-ex,14*s,38*s+ex);
  ctx.fillStyle='#aab7b8';ctx.fillRect(x-32*s,y-41*s-ex,64*s,5*s);
  // صليب/هلال أحمر
  ctx.fillStyle='#c0392b';ctx.fillRect(x-3.4*s,y-56*s-ex,6.8*s,17*s);ctx.fillRect(x-8.6*s,y-50.8*s-ex,17.2*s,6.8*s);
  ctx.strokeStyle='#fff';ctx.lineWidth=1.6;ctx.strokeRect(x-3.4*s,y-56*s-ex,6.8*s,17*s);
  for(let r=0;r<3;r++)for(let i=-2;i<=2;i++){if(r===2&&Math.abs(i)<1)continue;win(x+i*11*s-3.4*s,y-(33-r*11)*s-ex*(r===0?.5:0),6.8*s,7.4*s,s,r!==1)}
  ctx.fillStyle='#7fb3d5';ctx.fillRect(x-16*s,y-12*s,32*s,12*s);
  ctx.fillStyle='#2471a3';ctx.fillRect(x-5*s,y-12*s,10*s,12*s);
  // سيارة إسعاف
  const ax=x+24*s,ay=y+1*s;ctx.fillStyle='#fff';rr(ax-13*s,ay-11*s,26*s,10*s,2.6*s);ctx.fill();
  ctx.fillStyle='#c0392b';ctx.fillRect(ax-13*s,ay-6*s,26*s,3*s);ctx.fillRect(ax-2*s,ay-10.4*s,2.6*s,7*s);ctx.fillRect(ax-4.4*s,ay-8.4*s,7.4*s,2.6*s);
  ctx.fillStyle='#bfe3f2';ctx.fillRect(ax+7*s,ay-10*s,5*s,4.6*s);
  ctx.fillStyle='#222';[-8,8].forEach(dx=>{ctx.beginPath();ctx.arc(ax+dx*s,ay-1*s,3*s,0,7);ctx.fill()});
  if(Math.sin(t*.02)>0){ctx.fillStyle='rgba(231,76,60,.9)';ctx.beginPath();ctx.arc(ax,ay-13*s,3*s,0,7);ctx.fill()}
 }else if(type==='barracks'){
  // سور وبوابة
  ctx.fillStyle='#9a8a6a';ctx.fillRect(x-34*s,y-12*s,68*s,12*s);
  ctx.fillStyle='#7d6f52';for(let i=-4;i<=4;i++)ctx.fillRect(x+i*8*s-2.4*s,y-15*s,4.8*s,4*s);
  // مبنى قيادة
  ctx.fillStyle='#cbb98f';ctx.fillRect(x-20*s,y-36*s-ex,40*s,26*s+ex);
  ctx.fillStyle='#5d6b3a';ctx.beginPath();ctx.moveTo(x-24*s,y-35*s-ex);ctx.lineTo(x,y-47*s-ex);ctx.lineTo(x+24*s,y-35*s-ex);ctx.closePath();ctx.fill();
  win(x-15*s,y-30*s-ex,8*s,8*s,s,true);win(x+7*s,y-30*s-ex,8*s,8*s,s,false);
  ctx.fillStyle='#3e2f1c';ctx.fillRect(x-5*s,y-18*s,10*s,8*s);
  drawFlag(x,y-47*s-ex,s,t,'#5d6b3a');
  // برج مراقبة
  ctx.strokeStyle='#6b4a2a';ctx.lineWidth=2.6*s;
  ctx.beginPath();ctx.moveTo(x-31*s,y);ctx.lineTo(x-27*s,y-34*s);ctx.moveTo(x-21*s,y);ctx.lineTo(x-25*s,y-34*s);ctx.stroke();
  ctx.fillStyle='#8a6b45';ctx.fillRect(x-32*s,y-42*s,13*s,9*s);
  ctx.fillStyle='#5d4028';ctx.beginPath();ctx.moveTo(x-34*s,y-41*s);ctx.lineTo(x-25.5*s,y-49*s);ctx.lineTo(x-17*s,y-41*s);ctx.closePath();ctx.fill();
  // خيام
  [24,33].forEach((dx,i)=>{ctx.fillStyle=i?'#7d8a52':'#6b7a45';ctx.beginPath();ctx.moveTo(x+(dx-9)*s,y);ctx.lineTo(x+dx*s,y-15*s);ctx.lineTo(x+(dx+9)*s,y);ctx.closePath();ctx.fill();
   ctx.fillStyle='#3e2f1c';ctx.beginPath();ctx.moveTo(x+(dx-3)*s,y);ctx.lineTo(x+dx*s,y-8*s);ctx.lineTo(x+(dx+3)*s,y);ctx.closePath();ctx.fill()});
  // جنود يتدربون: صف يتحرك
  const march=Math.sin(t*.008)*3*s;
  for(let i=0;i<4;i++){const sx=x+(-14+i*9)*s+march,sy=y+4*s,step=Math.abs(Math.sin(t*.016+i))*2*s;
   ctx.fillStyle='#4a5d23';rr(sx-3*s,sy-11*s-step,6*s,9*s,2.4*s);ctx.fill();
   ctx.fillStyle='#e8b98d';ctx.beginPath();ctx.arc(sx,sy-14*s-step,3.1*s,0,7);ctx.fill();
   ctx.fillStyle='#37451a';ctx.fillRect(sx-3.6*s,sy-17.6*s-step,7.2*s,3*s);
   ctx.strokeStyle='#2c2c2c';ctx.lineWidth=1.6*s;ctx.beginPath();ctx.moveTo(sx+4*s,sy-16*s-step);ctx.lineTo(sx+4*s,sy-4*s-step);ctx.stroke()}
 }else if(type==='port'){
  // رصيف
  ctx.fillStyle='#8d949c';ctx.beginPath();ctx.moveTo(x-38*s,y+4*s);ctx.lineTo(x+38*s,y+4*s);ctx.lineTo(x+30*s,y-6*s);ctx.lineTo(x-30*s,y-6*s);ctx.closePath();ctx.fill();
  ctx.fillStyle='#6e767e';ctx.fillRect(x-38*s,y+2*s,76*s,3*s);
  // رافعات ميناء
  [-18,16].forEach((dx,i)=>{const top=y-52*s-ex;
   ctx.strokeStyle='#c0392b';ctx.lineWidth=3.4*s;
   ctx.beginPath();ctx.moveTo(x+(dx-8)*s,y-4*s);ctx.lineTo(x+dx*s,top);ctx.lineTo(x+(dx+8)*s,y-4*s);ctx.stroke();
   ctx.beginPath();ctx.moveTo(x+(dx-20)*s,top+4*s);ctx.lineTo(x+(dx+22)*s,top+4*s);ctx.stroke();
   const hx=x+(dx+12)*s+Math.sin(t*.0016+i*2)*6*s,hy=top+22*s+Math.sin(t*.0026+i)*4*s;
   ctx.strokeStyle='#333';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(hx,top+4*s);ctx.lineTo(hx,hy);ctx.stroke();
   ctx.fillStyle=['#2471a3','#229954'][i];ctx.fillRect(hx-9*s,hy,18*s,8*s);
   ctx.strokeStyle='rgba(0,0,0,.35)';ctx.strokeRect(hx-9*s,hy,18*s,8*s)});
  // حاويات مكدسة
  const cc=['#c0392b','#2471a3','#229954','#d4ac0d','#7d3c98'];
  for(let i=0;i<5;i++){ctx.fillStyle=cc[i];const cx2=x+(-32+i*13)*s,cy2=y-(i%2?15:7)*s;
   ctx.fillRect(cx2,cy2,12*s,7.6*s);ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=1;
   for(let l=1;l<4;l++){ctx.beginPath();ctx.moveTo(cx2+l*3*s,cy2);ctx.lineTo(cx2+l*3*s,cy2+7.6*s);ctx.stroke()}}
  // سفينة راسية
  const bob=Math.sin(t*.003+x)*1.8*s;
  ctx.fillStyle='#7a2e22';ctx.beginPath();ctx.moveTo(x+6*s,y+10*s+bob);ctx.lineTo(x+42*s,y+10*s+bob);ctx.lineTo(x+36*s,y+18*s+bob);ctx.lineTo(x+12*s,y+18*s+bob);ctx.closePath();ctx.fill();
  ctx.fillStyle='#e8e2d2';ctx.fillRect(x+10*s,y+1*s+bob,10*s,9*s+bob*0);
  ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(x+24*s,y+20*s+bob,22*s,3*s,0,0,7);ctx.fill();
 }else if(type==='factory'){
  ctx.fillStyle='#b8a88e';ctx.fillRect(x-32*s,y-26*s-ex,64*s,26*s+ex);
  ctx.fillStyle='#9c8a6e';ctx.fillRect(x+16*s,y-26*s-ex,16*s,26*s+ex);
  // سقف منشاري
  ctx.fillStyle='#6e5a44';ctx.beginPath();ctx.moveTo(x-34*s,y-25*s-ex);
  for(let i=0;i<4;i++){ctx.lineTo(x+(-34+i*17+8)*s,y-35*s-ex);ctx.lineTo(x+(-34+(i+1)*17)*s,y-25*s-ex)}
  ctx.closePath();ctx.fill();
  // مداخن ودخان
  [-20,2].forEach((dx,i)=>{ctx.fillStyle='#8c4a3a';ctx.fillRect(x+dx*s,y-56*s-ex,9*s,32*s+ex);
   ctx.fillStyle='#6e382c';ctx.fillRect(x+dx*s-1.4*s,y-58*s-ex,11.8*s,4*s);
   for(let k=0;k<4;k++){const ph=((t*.00022)+(k/4)+(i*.37))%1;
    ctx.fillStyle='rgba(240,240,240,'+(.75-ph*.6)+')';
    ctx.beginPath();ctx.arc(x+(dx+4.5)*s+ph*17*s,y-60*s-ex-ph*26*s,(3.4+ph*7)*s,0,7);ctx.fill()}});
  for(let i=-2;i<=2;i++)win(x+i*12*s-4*s,y-20*s-ex*.4,8*s,9*s,s,i%2===0);
  ctx.fillStyle='#4a3a28';ctx.fillRect(x-14*s,y-11*s,28*s,11*s);
  // سير ناقل وصناديق
  ctx.strokeStyle='#444';ctx.lineWidth=3*s;ctx.beginPath();ctx.moveTo(x+16*s,y-3*s);ctx.lineTo(x+38*s,y-13*s);ctx.stroke();
  for(let i=0;i<3;i++){const ph=((t*.0004)+i/3)%1;ctx.fillStyle='#b07a3e';
   ctx.fillRect(x+(17+ph*19)*s,y-(7+ph*8)*s,6.4*s,5.4*s)}
  // ترس
  ctx.save();ctx.translate(x-24*s,y-13*s);ctx.rotate(t*.0012);ctx.fillStyle='#5d6d7e';
  for(let i=0;i<8;i++){ctx.rotate(Math.PI/4);ctx.fillRect(-1.8*s,-8.6*s,3.6*s,4.6*s)}
  ctx.beginPath();ctx.arc(0,0,5.6*s,0,7);ctx.fill();ctx.fillStyle='#b8a88e';ctx.beginPath();ctx.arc(0,0,2.4*s,0,7);ctx.fill();ctx.restore();
 }else if(type==='farm'){
  // حقل مخطط
  ctx.fillStyle='#c9a94e';ctx.beginPath();ctx.ellipse(x,y-2*s,40*s,15*s,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(122,90,30,.55)';ctx.lineWidth=2*s;
  for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(x-38*s,y-2*s+i*4.2*s);ctx.quadraticCurveTo(x,y-6*s+i*4.2*s,x+38*s,y-2*s+i*4.2*s);ctx.stroke()}
  // سنابل تتمايل
  ctx.strokeStyle='#d9a441';ctx.lineWidth=1.7*s;srand(31);
  for(let i=0;i<22;i++){const fx=x+(srnd()-.5)*66*s,fy=y-3*s+(srnd()-.5)*16*s,sw=Math.sin(t*.004+i)*2*s;
   ctx.beginPath();ctx.moveTo(fx,fy);ctx.quadraticCurveTo(fx+sw,fy-7*s,fx+sw*1.6,fy-12*s);ctx.stroke();
   ctx.fillStyle='#f4c542';ctx.beginPath();ctx.ellipse(fx+sw*1.6,fy-13*s,2*s,3.4*s,sw*.1,0,7);ctx.fill()}
  // حظيرة وصومعة
  ctx.fillStyle='#a44a32';ctx.fillRect(x-30*s,y-26*s-ex,24*s,20*s+ex);
  ctx.fillStyle='#7a3524';ctx.beginPath();ctx.moveTo(x-33*s,y-25*s-ex);ctx.lineTo(x-18*s,y-36*s-ex);ctx.lineTo(x-3*s,y-25*s-ex);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#f2e3c2';ctx.lineWidth=2*s;ctx.strokeRect(x-24*s,y-18*s,12*s,12*s);
  ctx.beginPath();ctx.moveTo(x-24*s,y-18*s);ctx.lineTo(x-12*s,y-6*s);ctx.moveTo(x-12*s,y-18*s);ctx.lineTo(x-24*s,y-6*s);ctx.stroke();
  ctx.fillStyle='#cfd6da';ctx.fillRect(x+14*s,y-38*s-ex,13*s,32*s+ex);
  ctx.fillStyle='#9aa5ab';ctx.beginPath();ctx.arc(x+20.5*s,y-38*s-ex,6.5*s,Math.PI,0);ctx.fill();
  ctx.strokeStyle='rgba(90,100,110,.6)';ctx.lineWidth=1.2;for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(x+14*s,y-38*s-ex+i*8*s);ctx.lineTo(x+27*s,y-38*s-ex+i*8*s);ctx.stroke()}
  // جرار
  const tx=x+8*s+Math.sin(t*.0016)*7*s,ty=y+3*s;
  ctx.fillStyle='#229954';ctx.fillRect(tx-8*s,ty-9*s,15*s,7*s);ctx.fillRect(tx-2*s,ty-15*s,8*s,7*s);
  ctx.fillStyle='#bfe3f2';ctx.fillRect(tx,ty-14*s,5*s,5*s);
  ctx.fillStyle='#222';ctx.beginPath();ctx.arc(tx-5*s,ty-1*s,4.4*s,0,7);ctx.arc(tx+6*s,ty-1.6*s,3*s,0,7);ctx.fill();
 }else if(type==='power'){
  ctx.fillStyle='#aebac2';ctx.fillRect(x-28*s,y-24*s-ex,56*s,24*s+ex);
  ctx.fillStyle='#8d9aa4';ctx.fillRect(x+14*s,y-24*s-ex,14*s,24*s+ex);
  // برجا تبريد
  [-16,8].forEach(dx=>{ctx.fillStyle='#cfd6da';ctx.beginPath();
   ctx.moveTo(x+(dx-10)*s,y-22*s-ex);ctx.quadraticCurveTo(x+(dx-6)*s,y-44*s-ex,x+(dx-7)*s,y-54*s-ex);
   ctx.lineTo(x+(dx+7)*s,y-54*s-ex);ctx.quadraticCurveTo(x+(dx+6)*s,y-44*s-ex,x+(dx+10)*s,y-22*s-ex);ctx.closePath();ctx.fill();
   ctx.fillStyle='rgba(90,100,110,.35)';ctx.beginPath();ctx.ellipse(x+dx*s,y-54*s-ex,7*s,2.6*s,0,0,7);ctx.fill();
   for(let k=0;k<3;k++){const ph=((t*.0003)+k/3+dx*.01)%1;
    ctx.fillStyle='rgba(255,255,255,'+(.8-ph*.65)+')';
    ctx.beginPath();ctx.arc(x+dx*s+ph*11*s,y-57*s-ex-ph*20*s,(3+ph*6.4)*s,0,7);ctx.fill()}});
  // برق
  ctx.fillStyle='#f4c542';ctx.beginPath();
  ctx.moveTo(x+2*s,y-22*s);ctx.lineTo(x-5*s,y-9*s);ctx.lineTo(x-0.5*s,y-9*s);ctx.lineTo(x-3*s,y-1*s);
  ctx.lineTo(x+6*s,y-12*s);ctx.lineTo(x+1.6*s,y-12*s);ctx.closePath();ctx.fill();
  for(let i=-2;i<=2;i++){if(i===0)continue;win(x+i*11*s-3.4*s,y-19*s,6.8*s,7*s,s,true)}
  // أبراج نقل وأسلاك
  ctx.strokeStyle='#4a5560';ctx.lineWidth=2*s;
  [30].forEach(dx=>{ctx.beginPath();ctx.moveTo(x+(dx-6)*s,y);ctx.lineTo(x+dx*s,y-36*s);ctx.lineTo(x+(dx+6)*s,y);
   ctx.moveTo(x+(dx-8)*s,y-30*s);ctx.lineTo(x+(dx+8)*s,y-30*s);ctx.stroke()});
  ctx.strokeStyle='rgba(40,50,60,.7)';ctx.lineWidth=1.2;
  ctx.beginPath();ctx.moveTo(x+8*s,y-30*s-ex);ctx.quadraticCurveTo(x+20*s,y-24*s,x+30*s,y-30*s);ctx.stroke();
 }
}
function drawGhost(t){const d=dragBuild;ctx.save();ctx.globalAlpha=.88;
 const ok=hoverCell&&canBuild(d.type,hoverCell.gx,hoverCell.gy);
 if(!ok){ctx.shadowColor='#e74c3c';ctx.shadowBlur=18}
 drawBuildingShape(d.type,d.x,d.y-16,1.02,t,1);ctx.restore();
 ctx.font='bold 12px Tahoma';ctx.textAlign='center';
 const label=BUILDINGS[d.type].name+' • '+fmt(BUILDINGS[d.type].cost);
 const w=ctx.measureText(label).width+18;
 ctx.fillStyle=ok?'rgba(20,83,45,.94)':'rgba(96,26,18,.94)';rr(d.x-w/2,d.y-104,w,22,11);ctx.fill();
 ctx.fillStyle='#fff';ctx.fillText(label,d.x,d.y-89)}
/* ===== الكرة الحية والخريطة العالمية ===== */
// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف
function globeGeom(){const top=mode==='globe'?64:104;const bot=mode==='globe'?H-196:H-104;
 return{cx:W/2,cy:(top+bot)/2,R:Math.min(W*.46,(bot-top)/2)}}
function project(lon,lat){const g=globeGeom();
 let dlon=((lon-globeLon+540)%360)-180;
 const x=g.cx+Math.sin(dlon*Math.PI/180)*g.R*Math.cos(lat*Math.PI/180*.38);
 const yOff=Math.sin(globeLat*Math.PI/180)*Math.cos(dlon*Math.PI/180)*g.R*.16;
 const y=g.cy-(lat/88)*g.R*.94+yOff;
 const z=Math.cos(dlon*Math.PI/180);
 return{x,y,z,visible:z>0.06&&Math.abs(y-g.cy)<g.R*.99}}
function drawGlobe(t,world){
 // فضاء
 ctx.fillStyle='#050f1a';ctx.fillRect(0,0,W,H);
 srand(555);for(let i=0;i<130;i++){const x=srnd()*W,y=srnd()*H,tw=.35+.65*Math.abs(Math.sin(t*.001+i));
  ctx.fillStyle='rgba(255,255,255,'+(tw*.85)+')';ctx.beginPath();ctx.arc(x,y,srnd()*1.5+.4,0,7);ctx.fill()}
 const g=globeGeom();
 // سديم فضائي خفيف
 [[W*.18,H*.2,'rgba(64,90,180,.20)'],[W*.85,H*.68,'rgba(20,120,110,.16)'],[W*.7,H*.12,'rgba(150,90,180,.13)']]
 .forEach(([nx,ny,nc])=>{const ng=ctx.createRadialGradient(nx,ny,4,nx,ny,W*.55);
  ng.addColorStop(0,nc);ng.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=ng;
  ctx.fillRect(0,0,W,H)});
 // توهج الغلاف
 let rg=ctx.createRadialGradient(g.cx,g.cy,g.R*.92,g.cx,g.cy,g.R*1.22);
 rg.addColorStop(0,'rgba(90,170,240,.30)');rg.addColorStop(1,'rgba(90,170,240,0)');
 ctx.fillStyle=rg;ctx.beginPath();ctx.arc(g.cx,g.cy,g.R*1.22,0,7);ctx.fill();
 // شرائح الكرة من خامة الأرض
 const img=imgs.earth;
 ctx.save();ctx.beginPath();ctx.arc(g.cx,g.cy,g.R,0,7);ctx.clip();
 if(img.complete&&img.naturalWidth){
  const slices=72,iw=img.naturalWidth,ih=img.naturalHeight;
  for(let i=0;i<slices;i++){
   const u0=i/slices,u1=(i+1)/slices;
   const lon0=(u0*360-180),lon1=(u1*360-180);
   // زاوية الشريحة نسبة لمركز العرض
   let d0=((lon0-globeLon+540)%360)-180, d1=((lon1-globeLon+540)%360)-180;
   if(Math.abs(d0)>92&&Math.abs(d1)>92)continue;
   const x0=g.cx+Math.sin(d0*Math.PI/180)*g.R, x1=g.cx+Math.sin(d1*Math.PI/180)*g.R;
   if(x1<x0-1)continue;
   const wdt=Math.max(1.4,x1-x0+1.2);
   // إزاحة رأسية بسبب ميل المحور: تقريب بإزاحة الشريحة
   const yOff=Math.sin(globeLat*Math.PI/180)*Math.cos(((d0+d1)/2)*Math.PI/180)*g.R*.16;
   ctx.drawImage(img,u0*iw,ih*.06,(u1-u0)*iw,ih*.88,x0,g.cy-g.R*1.02+yOff,wdt,g.R*2.04);
  }
 }else{ctx.fillStyle='#1b5f8a';ctx.fillRect(g.cx-g.R,g.cy-g.R,g.R*2,g.R*2)}
 // سحب دوارة فوق القارات
 srand(2027);ctx.fillStyle='rgba(255,255,255,.045)';
 for(let i=0;i<30;i++){const clon=srnd()*360-180,clat=srnd()*110-55;
  const cp=project(clon+t*0.0016,clat);if(!cp.visible)continue;
  ctx.beginPath();ctx.ellipse(cp.x,cp.y,(10+srnd()*17)*cp.z,3.5+srnd()*3.5,-0.25,0,7);ctx.fill()}
 // ظل الليل من جهة
 rg=ctx.createRadialGradient(g.cx-g.R*.55,g.cy-g.R*.5,g.R*.2,g.cx+g.R*.4,g.cy+g.R*.3,g.R*1.55);
 rg.addColorStop(0,'rgba(255,255,255,.14)');rg.addColorStop(.55,'rgba(0,0,20,0)');rg.addColorStop(1,'rgba(2,8,24,.62)');
 ctx.fillStyle=rg;ctx.fillRect(g.cx-g.R,g.cy-g.R,g.R*2,g.R*2);
 ctx.restore();
 // لمعان شمسي وحافة غلاف مضيئة
 rg=ctx.createRadialGradient(g.cx-g.R*.58,g.cy-g.R*.55,2,g.cx-g.R*.58,g.cy-g.R*.55,g.R*.75);
 rg.addColorStop(0,'rgba(255,250,225,.34)');rg.addColorStop(1,'rgba(255,250,225,0)');
 ctx.fillStyle=rg;ctx.beginPath();ctx.arc(g.cx,g.cy,g.R,0,7);ctx.fill();
 ctx.save();ctx.shadowColor='rgba(110,190,255,.9)';ctx.shadowBlur=18;
 ctx.strokeStyle='rgba(160,220,255,.9)';ctx.lineWidth=2.2;
 ctx.beginPath();ctx.arc(g.cx,g.cy,g.R,0,7);ctx.stroke();ctx.restore();
 ctx.strokeStyle='rgba(255,217,104,.35)';ctx.lineWidth=1;
 ctx.beginPath();ctx.arc(g.cx,g.cy,g.R+7,0,7);ctx.stroke();
 if(!world){
  const tg=ctx.createLinearGradient(0,14,0,44);
  tg.addColorStop(0,'#fff3c4');tg.addColorStop(.55,'#ffd968');tg.addColorStop(1,'#b8860b');
  ctx.fillStyle=tg;ctx.font='bold 27px Tahoma';ctx.textAlign='center';
  ctx.shadowColor='rgba(255,200,80,.45)';ctx.shadowBlur=14;
  ctx.fillText('🌍 Ten Ten',W/2,40);ctx.shadowBlur=0;
  ctx.fillStyle='#cdbd8f';ctx.font='13px Tahoma';
  ctx.fillText('ابنِ دولة من الصفر… وادخل بريكس بإجماع أعضائها',W/2,60);
   COUNTRIES.forEach(c=>{const p=project(c.lon,c.lat);if(!p.visible)return;
    ctx.fillStyle='rgba(120,190,255,.25)';ctx.beginPath();ctx.arc(p.x,p.y,10,0,7);ctx.fill();
    ctx.fillStyle='#9fd0ff';ctx.beginPath();ctx.arc(p.x,p.y,3.4,0,7);ctx.fill();
    ctx.font='bold 10px Tahoma';ctx.textAlign='center';ctx.fillStyle='rgba(220,240,255,.92)';
    const lo={iran:[-16,-16],uae:[8,-2],india:[18,-14],egypt:[-14,-13],ethiopia:[4,20]}[c.id]||[0,-13];if(p.x<W-58)ctx.fillText(c.name,clamp(p.x+lo[0],34,W-34),p.y+lo[1])});
   if(selSite){const p=project(selSite.lon,selSite.lat);
    if(p.visible){const pulse=1+Math.sin(t*.006)*.16;
     ctx.fillStyle='rgba(255,217,104,.4)';ctx.beginPath();ctx.arc(p.x,p.y,20*pulse,0,7);ctx.fill();
     ctx.fillStyle='#ffd968';ctx.beginPath();ctx.moveTo(p.x,p.y+4);ctx.lineTo(p.x-8,p.y-13);
     ctx.arc(p.x,p.y-13,8,Math.PI,0);ctx.lineTo(p.x,p.y+4);ctx.fill();
     ctx.fillStyle='#22303c';ctx.beginPath();ctx.arc(p.x,p.y-13,3.4,0,7);ctx.fill();
     ctx.font='bold 13px Tahoma';const w=ctx.measureText(selSite.name).width+18;
     ctx.fillStyle='rgba(8,24,38,.92)';rr(p.x-w/2,p.y-50,w,22,11);ctx.fill();
     ctx.fillStyle='#ffd968';ctx.textAlign='center';ctx.fillText(selSite.name,p.x,p.y-35)}}
   ctx.fillStyle='rgba(8,24,38,.88)';rr(8,64,W-16,30,12);ctx.fill();
   ctx.fillStyle='#e8dfc8';ctx.font='12px Tahoma';ctx.textAlign='center';
   ctx.fillText('النقط الزرقاء دول بريكس: شركاء وأسواق، لا أرضك. اضغط أي مكان آخر.',W/2,83);
 }else{
  // أقواس التحالف من دولة اللاعب
  const home=project(site().lon,site().lat);
  COUNTRIES.forEach(c=>{const p=project(c.lon,c.lat);if(!p.visible)return;
   const tr=S.trust[c.id]||0;
   if(home.visible){const mx=(home.x+p.x)/2,my=(home.y+p.y)/2-Math.hypot(p.x-home.x,p.y-home.y)*.24-16;
    ctx.strokeStyle=S.agreements.includes(c.id)?'rgba(255,217,104,.95)':tr>=55?'rgba(90,220,140,.75)':'rgba(160,190,220,.4)';
    ctx.lineWidth=S.agreements.includes(c.id)?2.6:1.7;ctx.setLineDash([6,6]);ctx.lineDashOffset=-t*.03;
    ctx.beginPath();ctx.moveTo(home.x,home.y);ctx.quadraticCurveTo(mx,my,p.x,p.y);ctx.stroke();ctx.setLineDash([]);
    // سفينة/طائرة على القوس
    const ph=((t*.00012)+c.lon*.01)%1;
    const qx=(1-ph)*(1-ph)*home.x+2*(1-ph)*ph*mx+ph*ph*p.x;
    const qy=(1-ph)*(1-ph)*home.y+2*(1-ph)*ph*my+ph*ph*p.y;
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(qx,qy,3,0,7);ctx.fill();
    ctx.fillStyle='rgba(255,217,104,.8)';ctx.beginPath();ctx.arc(qx,qy,5.4,0,7);ctx.globalAlpha=.35;ctx.fill();ctx.globalAlpha=1}
   // دبوس الدولة + ثقة
   const sel=selCountry&&selCountry.id===c.id;
   ctx.fillStyle=sel?'rgba(255,217,104,.45)':'rgba(10,30,50,.35)';
   ctx.beginPath();ctx.arc(p.x,p.y,sel?21:16,0,7);ctx.fill();
   ctx.save();ctx.beginPath();ctx.arc(p.x,p.y,13,0,7);ctx.clip();
   const im=imgs[c.id];if(im.complete)ctx.drawImage(im,p.x-13,p.y-16,26,32);
   ctx.restore();
   ctx.strokeStyle=tr>=60?'#3f9e63':tr>=45?'#d9a441':'#c0392b';ctx.lineWidth=2.6;
   ctx.beginPath();ctx.arc(p.x,p.y,14.4,-Math.PI/2,-Math.PI/2+Math.PI*2*clamp(tr/100,0,1));ctx.stroke();
   ctx.font='bold 10.5px Tahoma';ctx.textAlign='center';
   const w=ctx.measureText(c.name).width+12;
   const ldy=c.id==='iran'?-33:15,ldx=c.id==='uae'?10:c.id==='egypt'?-8:0;
   ctx.fillStyle='rgba(8,24,38,.88)';rr(p.x+ldx-w/2,p.y+ldy,w,16,8);ctx.fill();
   ctx.fillStyle='#fff';ctx.fillText(c.name,p.x+ldx,p.y+ldy+12);
  });
  if(home.visible){ctx.fillStyle='#ffd968';ctx.beginPath();ctx.arc(home.x,home.y,7,0,7);ctx.fill();
   ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();
   ctx.font='bold 12px Tahoma';ctx.textAlign='center';
   const w=ctx.measureText(S.stateName).width+16;
   ctx.fillStyle='rgba(20,83,45,.94)';rr(home.x-w/2,home.y-34,w,20,10);ctx.fill();
   ctx.fillStyle='#fff';ctx.fillText('★ '+S.stateName,home.x,home.y-20)}
  ctx.fillStyle='rgba(8,24,38,.88)';rr(8,H-98,W-16,42,12);ctx.fill();
  ctx.fillStyle='#e8dfc8';ctx.font='12.5px Tahoma';ctx.textAlign='center';
  ctx.fillText('اضغط دولة بريكس لبدء مهمة مع مندوبها — الحلقة حول الصورة هي الثقة',W/2,H-80);
  ctx.fillStyle='#ffd968';ctx.font='bold 12.5px Tahoma';
  ctx.fillText('متوسط الثقة '+arn(Math.floor(avgTrust()))+'٪ • اتفاقيات '+arn(S.agreements.length)+' • مرحلة بريكس: '+['لم تتقدم','مهتمة','شريك','عضو كامل'][S.bricsStage],W/2,H-63);
 }
 drawParticles();
}
/* ===== اللوحات ===== */
// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف
function openSheet(html){$('sheet').innerHTML='<button class="x" onclick="closeSheet()">✕</button>'+html;$('sheetWrap').classList.add('open')}
function closeSheet(){$('sheetWrap').classList.remove('open');M=null}
$('sheetWrap').addEventListener('pointerdown',e=>{if(e.target.id==='sheetWrap')closeSheet()});
function meter(label,val,max){max=max||100;const pc=clamp(val/max*100,0,100);
 return '<div class="lab"><span>'+label+'</span><b>'+arn(Math.floor(val))+(max===100?'٪':'')+'</b></div><div class="meter"><i class="'+(pc<32?'low':pc<55?'mid':'')+'" style="width:'+pc+'%"></i></div>'}
function roadmapSheet(){
 let h='<h2>🗺️ طريق '+S.stateName+' إلى بريكس</h2><p>المستويات تُفتح بالبناء والإنجاز، لا بمرور الوقت.</p>';
 LEVELS.forEach((lv,i)=>{const done=lv.goals.every(goalDone),cur=curLevel()===i+1;
  h+='<h3>'+(done?'✅':cur?'🔓':'🔒')+' المستوى '+arn(i+1)+' — '+lv.name+'</h3>';
  lv.goals.forEach(g=>{h+='<div class="chk '+(goalDone(g)?'done':cur?'cur':'')+'"><span class="ic">'+(goalDone(g)?'✓':cur?'•':'🔒')+'</span><span>'+goalText(g)+'</span></div>'})});
 h+='<h3>مؤشرات الدولة</h3>'+meter('التعليم',S.edu)+meter('الصحة',S.health)+meter('قوة الجيش',S.army)+meter('متوسط ثقة بريكس',avgTrust());
 h+='<div class="kv"><span>الدخل الشهري</span><b>'+fmt(S._income||0)+'</b></div><div class="kv"><span>المصروفات الشهرية</span><b>'+fmt(S._upkeep||0)+'</b></div>';
 h+='<div class="kv"><span>سعر الغذاء</span><b>'+arn(Math.floor(S.price))+'</b></div><div class="kv"><span>الطاقة</span><b>'+arn(Math.floor(S.energy))+'</b></div>';
 h+='<button class="bigbtn" onclick="bricsSheet()">🏛️ ملف عضوية بريكس</button>';
 h+='<button class="ghostbtn" onclick="taxSheet()">⚖️ الضرائب والميزانيات</button>';
 h+='<button class="ghostbtn" onclick="startNewCountry(\\'بدء دولة جديدة؟ سيضيع الحفظ الحالي.\\')">↺ دولة جديدة</button>';
 openSheet(h);
}
function taxSheet(){
 openSheet('<h2>⚖️ الضرائب والميزانيات</h2><p>اسحب المؤشرات بيدك. ضرائب عالية تملأ الخزانة وتغضب الشعب؛ ميزانيات سخية ترفع الخدمة وتكلّف.</p>'
 +'<div class="lab"><span>ضريبة الدخل</span><b id="taxV">'+arn(S.tax)+'٪</b></div><input type="range" id="taxR" min="5" max="45" value="'+S.tax+'">'
 +['school','hospital','barracks','factory'].map(k=>'<div class="lab"><span>ميزانية '+BUILDINGS[k].name+'</span><b id="bv_'+k+'">'+arn(S.budget[k])+'</b></div><input type="range" id="br_'+k+'" min="0" max="100" value="'+S.budget[k]+'">').join('')
 +'<button class="bigbtn" onclick="closeSheet();toast(\\'⚖️ طُبّقت السياسة المالية الجديدة.\\')">اعتماد</button>');
 $('taxR').oninput=e=>{S.tax=+e.target.value;$('taxV').textContent=arn(S.tax)+'٪';save()};
 ['school','hospital','barracks','factory'].forEach(k=>{$('br_'+k).oninput=e=>{S.budget[k]=+e.target.value;$('bv_'+k).textContent=arn(S.budget[k]);save()}});
}
function buildingSheet(b){
 selBuilding=b;const def=BUILDINGS[b.type];
 const upCost=Math.round(def.cost*.75*b.lvl);
 let h='<h2>'+def.name+' <span style="font-size:14px;color:#ffd968">'+'★'.repeat(b.lvl)+'</span></h2><p>'+def.desc+'</p>';
 h+='<div class="kv"><span>الصيانة الشهرية</span><b>'+arn(def.up*b.lvl)+'</b></div>';
 if(b.type==='school')h+=meter('التعليم الوطني',S.edu);
 if(b.type==='hospital')h+=meter('الصحة العامة',S.health);
 if(b.type==='barracks')h+=meter('قوة الجيش',S.army);
 if(b.type==='farm')h+='<div class="kv"><span>مخزون الغذاء</span><b>'+fmt(S.food)+'</b></div><div class="kv"><span>سعر الغذاء</span><b>'+arn(Math.floor(S.price))+'</b></div>';
 if(b.type==='treasury')h+='<div class="kv"><span>الخزانة</span><b>'+fmt(S.money)+'</b></div><button class="ghostbtn" onclick="taxSheet()">⚖️ الضرائب والميزانيات</button>'
   +'<button class="ghostbtn" onclick="ndbLoan()">🏦 قرض بنك التنمية NDB (+٦٠٠، ثقة روسيا −٥)</button>';
 if(b.type==='barracks')h+='<button class="bigbtn" onclick="startTraining()">🥁 تدريب الجيش — اضرب الطبل على الإيقاع</button>';
 if(b.type==='school')h+='<button class="bigbtn" onclick="schoolDrive()">🎓 حملة «مدرسة لكل طفل» (٩٠)</button>';
 if(b.type==='hospital')h+='<button class="bigbtn" onclick="healthDrive()">💉 حملة تطعيم وطنية (٩٠)</button>';
 if(b.type==='port')h+='<button class="bigbtn" onclick="closeSheet();setMode(\\'world\\')">🌍 افتح خريطة العالم والمهمات</button>';
 if(b.type==='palace')h+='<button class="bigbtn" onclick="roadmapSheet()">🗺️ خطة الدولة وطريق بريكس</button>';
 if(b.lvl<3)h+='<button class="ghostbtn" '+(S.money<upCost?'disabled':'')+' onclick="upgradeBuilding()">⬆️ ترقية للمستوى '+arn(b.lvl+1)+' ('+fmt(upCost)+') — مبنى أكبر وإنتاج أعلى</button>';
 h+='<button class="ghostbtn" onclick="closeSheet()">إغلاق</button>';
 openSheet(h);
}
function upgradeBuilding(){const b=selBuilding;if(!b)return;const c=Math.round(BUILDINGS[b.type].cost*.75*b.lvl);
 if(S.money<c)return;S.money-=c;b.lvl++;b.prog=.55;b.buildTotal=7;closeSheet();sfx.build();
 toast('⬆️ ترقية '+BUILDINGS[b.type].name+' بدأت — شاهد السقالات!');refreshHUD();save()}
function ndbLoan(){S.money+=600;S.trust.russia=clamp(S.trust.russia-5,0,100);sfx.coin();closeSheet();
 toast('🏦 وصل قرض NDB: <b>+٦٠٠</b> إلى الخزانة. إيفان ينتظر سدادًا يليق بالثقة.');refreshHUD();save()}
function schoolDrive(){if(S.money<90)return toast('الخزانة لا تكفي.',true);S.money-=90;S.edu=clamp(S.edu+7,0,100);S.sat=clamp(S.sat+3,0,100);
 closeSheet();burst(W/2,H*.4,40,['#ffd968','#7ec3e8','#fff'][irnd(0,2)]);sfx.done();toast('🎓 امتلأت الفصول، وارتفع التعليم.');refreshHUD();save()}
function healthDrive(){if(S.money<90)return toast('الخزانة لا تكفي.',true);S.money-=90;S.health=clamp(S.health+8,0,100);S.sat=clamp(S.sat+3,0,100);
 closeSheet();sfx.done();toast('💉 وصلت فرق التطعيم كل المحافظات.');refreshHUD();save()}
/* محافظات */
const PROV_SPOTS=[{gx:1,gy:2,name:'محافظة الشمال'},{gx:7,gy:3,name:'محافظة الشرق'},{gx:1,gy:8,name:'محافظة الغرب'},{gx:7,gy:8,name:'محافظة الجنوب'}];
function provincesSheet(){
 let h='<h2>🗺️ المحافظات والمدن</h2><p>الدولة الكبيرة تُدار من أطرافها. أسّس محافظة في كل جهة وعيّن محافظًا بصفات حقيقية تؤثر في المحاكاة.</p>';
 PROV_SPOTS.forEach((sp,i)=>{const p=S.provinces.find(x=>x.spot===i);
  if(p)h+='<div class="chk done"><span class="ic">✓</span><span><b>'+p.name+'</b> — المحافظ '+p.gov+' ('+GOV_TRAITS[p.trait].t+': '+GOV_TRAITS[p.trait].d+')</span></div>';
  else h+='<div class="chk"><span class="ic">'+arn(i+1)+'</span><span>'+sp.name+'</span><button class="site" style="margin-right:auto" '+(S.money<110?'disabled':'')+' onclick="foundProvince('+i+')">تأسيس (١١٠)</button></div>'});
 h+='<p style="color:#cdbd8f">المؤسسة: '+arn(S.provinces.length)+' / ٤ — الهدف للمستوى الثاني: ٣ محافظات.</p>';
 openSheet(h);
}
function foundProvince(i){
 const sp=PROV_SPOTS[i];let gx=sp.gx,gy=sp.gy;
 if(isWater(gx,gy)||occupied(gx,gy)){outer:for(let r=1;r<5;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){
   const nx=gx+dx,ny=gy+dy;if(nx>=0&&ny>=0&&nx<COLS&&ny<ROWS&&!isWater(nx,ny)&&!occupied(nx,ny)){gx=nx;gy=ny;break outer}}}
 if(S.money<110)return toast('تحتاج ١١٠ في الخزانة.',true);
 const used=S.provinces.map(p=>p.gov);
 const cands=[];let guard=0;
 while(cands.length<3&&guard++<80){const name=GOV_NAMES[irnd(0,GOV_NAMES.length-1)];if(used.includes(name)||cands.some(c=>c.name===name))continue;
  cands.push({name,trait:irnd(0,GOV_TRAITS.length-1)})}
 openSheet('<h2>🏛️ تعيين محافظ '+sp.name+'</h2><p>اختر بيدك من يقود المحافظة. صفته ستعمل كل شهر في محاكاة دولتك.</p><div class="govs">'
  +cands.map((c,j)=>'<button class="gov" onclick="appointGov('+i+','+gx+','+gy+',\\''+c.name+'\\','+c.trait+')"><div class="face">'+c.name[0]+'</div><b>'+c.name+'</b><span>'+GOV_TRAITS[c.trait].t+'</span><small>'+GOV_TRAITS[c.trait].d+'</small></button>').join('')
  +'</div>');
}
function appointGov(i,gx,gy,name,trait){
 S.money-=110;S.provinces.push({spot:i,gx,gy,name:PROV_SPOTS[i].name,gov:name,trait});
 _houseCache=null;closeSheet();sfx.done();const p=cellPos(gx,gy);burst(p.x,p.y-30,46);
 toast('🏛️ قامت <b>'+PROV_SPOTS[i].name+'</b> بقيادة '+name+' ('+GOV_TRAITS[trait].t+').');
 bubble('salma','مدينة جديدة على الخريطة! البيوت والطرق ستتبعها وحدها.');
 refreshHUD();save();
}
/* قرار الحدث: منزلق + ختم بالضغط المطوّل */
function eventSheet(){
 if(!S.event){openSheet('<h2>📜 لا قرار معلّق</h2><p>الدولة هادئة الآن. ابنِ، درّب، ووسّع علاقاتك — الأحداث تأتي لمن يتحرك.</p><button class="bigbtn" onclick="closeSheet()">حسنًا</button>');return}
 const e=EVENTS.find(x=>x.id===S.event);
 openSheet('<h2>'+e.title+'</h2><p>'+e.text+'</p>'
 +'<div class="lab"><span>◀ '+e.b+'</span><span>'+e.a+' ▶</span></div>'
 +'<input type="range" id="evR" min="0" max="100" value="65">'
 +'<p id="evHint" style="text-align:center;color:#ffd968"></p>'
 +'<button class="bigbtn" id="sealBtn"><i></i><span>🔏 اضغط مطوّلًا لختم القرار</span></button>');
 const r=$('evR'),hint=$('evHint');
 const upd=()=>{const v=+r.value;hint.textContent=v>=65?'قرار حاسم: '+e.a:v<=35?'قرار حاسم: '+e.b:'حل وسط بين الطرفين — أثره مخفف من الجهتين'};
 r.oninput=upd;upd();
 holdToConfirm($('sealBtn'),()=>{const v=+r.value;S.event=null;S.stats.decisions++;
  const res=e.apply(v);closeSheet();toast('📜 '+res);sfx.horn();refreshHUD();save()});
}
function holdToConfirm(btn,fn){let start=null,raf=null,timer=null,done=false;const bar=btn.querySelector('i');
 const finish=()=>{if(done)return;done=true;cleanup();fn()};
 const step=ts=>{if(done)return;if(!start)start=ts;const p=clamp((ts-start)/750,0,1);if(bar)bar.style.width=(p*100)+'%';
  if(p>=1)finish();else raf=requestAnimationFrame(step)};
 const cleanup=()=>{cancelAnimationFrame(raf);clearTimeout(timer);timer=null;start=null;if(bar)bar.style.width='0'};
 btn.addEventListener('pointerdown',ev=>{ev.preventDefault();done=false;cleanup();
  timer=setTimeout(finish,760);raf=requestAnimationFrame(step)});
 ['pointerup','pointerleave','pointercancel'].forEach(ev=>btn.addEventListener(ev,()=>{if(!done)cleanup()}));
}
/* دولة بريكس */
function countrySheet(c){
 selCountry=c;const tr=S.trust[c.id]||0,signed=S.agreements.includes(c.id);
 openSheet('<div style="display:flex;gap:12px;align-items:center"><img src="'+ASSETS[c.id]+'" style="width:74px;height:92px;object-fit:cover;object-position:top;border-radius:14px;border:2px solid #d4af37">'
 +'<div><h2 style="margin:0">'+c.name+'</h2><p style="margin:2px 0"><b style="color:#ffd968">'+c.who+'</b> — مندوب '+c.name+'</p><p style="margin:0">'+c.good+'</p></div></div>'
 +'<p>«'+c.line+'»</p><p style="color:#cdbd8f">الحاجة: '+c.need+'</p>'
 +meter('ثقة '+c.name+' بدولتك',tr)
 +(signed?'<p style="color:#9fe8b1">✅ اتفاقية تعاون موقّعة — دخل شهري وثقة تنمو.</p>':'')
 +'<button class="bigbtn" onclick="startMission(\\''+c.id+'\\')">🤝 مهمة '+c.who+' — مكافأة '+fmt(c.reward)+'</button>'
 +(!signed?'<button class="ghostbtn" '+(tr>=50?'':'disabled')+' onclick="startAgreement(\\''+c.id+'\\')">✍️ توقيع اتفاقية تعاون '+(tr>=50?'(ارسم التوقيع بيدك)':'(يلزم ثقة ٥٠)')+'</button>':'')
 +'<button class="ghostbtn" onclick="giftShipment(\\''+c.id+'\\')">🎁 شحنة هدية (٩٠) — ثقة +٧</button>');
}
function giftShipment(id){if(S.money<90)return toast('الخزانة لا تكفي للهدية.',true);
 S.money-=90;S.trust[id]=clamp(S.trust[id]+7,0,100);sfx.coin();closeSheet();
 const c=COUNTRIES.find(x=>x.id===id);toast('🎁 وصلت شحنة الهدية إلى '+c.name+'. '+c.who+' يبتسم: الثقة ترتفع.');
 refreshHUD();save()}
/* قمة بريكس */
function bricsSheet(){
 const avg=avgTrust();
 let h='<h2>🏛️ عضوية بريكس</h2><p>الطريق ثلاث درجات: <b>مهتمة ← شريك ← عضو كامل</b>. العضوية الكاملة بإجماع دول الأعضاء — صوت واحد رافض يغلق الباب.</p>';
 h+=meter('متوسط الثقة',avg)+meter('الشرعية',S.leg)+meter('الرضا الشعبي',S.sat);
 h+='<div class="kv"><span>المرحلة الحالية</span><b>'+['لم تتقدم بعد','دولة مهتمة','شريك بريكس','عضو كامل 🎉'][S.bricsStage]+'</b></div>';
 h+='<div class="kv"><span>مفاتيح الكرسي الثاني عشر</span><b>'+arn(S.twelfthChair&&S.twelfthChair.keys?Object.keys(S.twelfthChair.keys).length:0)+' / ١١</b></div>';
 h+='<div class="kv"><span>اتفاقيات موقّعة</span><b>'+arn(S.agreements.length)+' / ٤</b></div>';
 if(S.bricsStage===0){
  const ok=avg>=38&&S.leg>=48&&S.provinces.length>=2;
  h+='<p>'+(ok?'ملفك جاهز للتقديم كدولة مهتمة.':'يلزم: متوسط ثقة ٣٨، شرعية ٤٨، محافظتان على الأقل.')+'</p>';
  h+='<button class="bigbtn" '+(ok?'':'disabled')+' onclick="bricsAdvance(1)">📨 تقديم طلب «دولة مهتمة»</button>';
 }else if(S.bricsStage===1){
  const ok=avg>=50&&S.agreements.length>=3&&hasB('port')&&hasB('factory');
  h+='<p>'+(ok?'أنت جاهز للشراكة: اقتصاد وميناء واتفاقيات.':'يلزم: متوسط ثقة ٥٠، ٣ اتفاقيات، ميناء ومصنع.')+'</p>';
  h+='<button class="bigbtn" '+(ok?'':'disabled')+' onclick="bricsAdvance(2)">🤝 طلب صفة «شريك بريكس»</button>';
 }else if(S.bricsStage===2){
  h+='<h3>تصويت العضوية الكاملة — يلزم ثقة ٥٥+ من كل دولة</h3>';
  COUNTRIES.forEach(c=>{const tr=S.trust[c.id]||0,yes=tr>=55;
   h+='<div class="vote"><img src="'+ASSETS[c.id]+'"><span><b>'+c.name+'</b><br><small style="color:#cdbd8f">'+c.who+' • ثقة '+arn(Math.floor(tr))+'٪</small></span><span class="st" style="color:'+(yes?'#9fe8b1':'#ff9d7a')+'">'+(yes?'✅ موافق':'⛔ يعترض')+'</span></div>'});
  const allYes=COUNTRIES.every(c=>(S.trust[c.id]||0)>=55);
  h+='<button class="bigbtn" onclick="bricsVote()">🗳️ عقد قمة التصويت الآن</button>';
  if(!allYes)h+='<p style="color:#ff9d7a">تنبيه: هناك معترضون. أكمل مهماتهم أو أرسل هدايا قبل القمة — أو غامر.</p>';
 }else h+='<p style="color:#9fe8b1;font-size:16px">🎉 دولتك عضو كامل في بريكس. الباب الذي لا يُفتح إلا بالإجماع… فُتح لك.</p>';
 openSheet(h);
}
function bricsAdvance(stage){S.bricsStage=stage;sfx.done();burst(W/2,H*.35,70);
 toast(stage===1?'📨 قُبلت <b>'+S.stateName+'</b> دولةً مهتمة ببريكس!':'🤝 <b>'+S.stateName+'</b> الآن شريك بريكس — دخل وعلاقات أوسع.');
 bubble('priya',stage===1?'الخطوة الأولى تمت. الشراكة تحتاج اتفاقيات واقتصادًا حقيقيًا.':'شريك! بقي الإجماع… كل صوت يهم.');
 closeSheet();refreshHUD();save()}
function bricsVote(){
 const keys=S.twelfthChair&&S.twelfthChair.keys?Object.keys(S.twelfthChair.keys).length:0;
 if(keys<11){sfx.bad();openSheet('<h2>🪑 الكرسي الثاني عشر لم يكتمل</h2><p>معك <b>'+arn(keys)+' / ١١</b> مفاتيح. كل دولة عضو مفتاح لكرسيك: اخرج ببعثتها الدبلوماسية وتعلّم نظامها وارجع بمخططها وسبب تصويتها.</p><button class="bigbtn" onclick="closeSheet();setMode(\\'world\\')">🌍 إلى بعثات الدول</button>');return}
 const no=COUNTRIES.filter(c=>(S.trust[c.id]||0)<55);
 if(no.length){sfx.bad();openSheet('<h2>🗳️ نتيجة القمة</h2><p>اعترضت: <b style="color:#ff9d7a">'+no.map(c=>c.name+' ('+c.who+')').join('، ')+'</b>.</p><p>الإجماع شرط لا يُكسر. أكمل مهمات المعترضين ووقّع معهم، ثم عد إلى القمة.</p><button class="bigbtn" onclick="closeSheet();setMode(\\'world\\')">🌍 إلى خريطة العالم</button>');return}
 S.bricsStage=3;S.won=true;closeSheet();winSheet();refreshHUD();save();
}
function winSheet(){
 sfx.done();setTimeout(()=>sfx.horn(),350);
 for(let i=0;i<5;i++)setTimeout(()=>burst(rnd(W*.15,W*.85),rnd(H*.18,H*.45),55),i*260);
 openSheet('<div style="text-align:center"><div style="font-size:56px">🏆</div><h2 style="font-size:24px">عضوية بريكس الكاملة!</h2>'
 +'<p>بإجماع دول الأعضاء، دخلت <b style="color:#ffd968">'+S.stateName+'</b> مجموعة بريكس عضوًا كاملًا.</p>'
 +'<p>من أرض خالية إلى قمة العالم في '+arn(S.year)+' سنوات و'+arn(S.month)+' أشهر — '
 +arn(S.stats.built)+' مبنى، '+arn(S.provinces.length)+' محافظات، '+arn(S.stats.missions)+' مهمة دولية، '+arn(S.agreements.length)+' اتفاقيات.</p>'
 +meter('رضا الشعب',S.sat)+meter('الشرعية',S.leg)+meter('متوسط الثقة',avgTrust())
 +'<button class="bigbtn" onclick="closeSheet()">🌍 واصل حكم دولتك</button>'
 +'<button class="ghostbtn" onclick="startNewCountry(\\'دولة جديدة من الصفر؟\\')">↺ دولة جديدة</button></div>');
 bubble('salma','من علامة ذهبية على كرة… إلى مقعد في بريكس. دي دولتك يا بطل.');
}
function lose(title,why){
 if(S.lost)return;S.lost=title;sfx.bad();save();
 openSheet('<div style="text-align:center"><div style="font-size:52px">🏚️</div><h2 style="color:#ff9d7a">'+title+'</h2><p>'+why+'</p>'
 +'<p>صمدت '+S.stateName+' '+arn(S.year)+' سنوات و'+arn(S.month)+' أشهر، وبنت '+arn(S.stats.built)+' مبنى.</p>'
 +'<button class="bigbtn" onclick="startNewCountry()">↺ ابنِ من جديد — بدرس أقوى</button></div>');
}
/* ===== مهمات بريكس باليد ===== */
// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف
let M=null;
function missionSheet(title,sub,extra){
 const ctry=M&&M.country,avatar=ctry?ASSETS[ctry.id]:ASSETS.salma;
 const who=ctry?ctry.who:'سلمى',where=ctry?'مندوب '+ctry.name:'قائدة التدريب';
 openSheet('<div class="missionHead"><img class="missionAvatar" src="'+avatar+'" alt="أفاتار '+who+'"><div><h2>'+title+'</h2><p class="missionWho"><b>'+who+'</b> — '+where+'</p><p>'+sub+'</p></div></div><div class="missionWrap"><canvas id="missionCv"></canvas></div><div id="mMeter"></div>'+(extra||'')
 +'<p id="mHint" style="text-align:center;color:#ffd968;min-height:22px"></p>'
 +'<button class="ghostbtn" onclick="closeSheet()">انسحاب من المهمة</button>');
 const c=$('missionCv');const r=c.getBoundingClientRect();
 c.width=r.width*DPR;c.height=300*DPR;
 M.w=r.width;M.h=300;M.cv=c;M.cx=c.getContext('2d');M.cx.setTransform(DPR,0,0,DPR,0,0);
 c.addEventListener('pointerdown',missionDown);c.addEventListener('pointermove',missionMove);
 c.addEventListener('pointerup',missionUp);c.addEventListener('pointercancel',missionUp);
}
function startMission(id){const c=COUNTRIES.find(x=>x.id===id);selCountry=c;
 M={kind:c.mission,country:c,t0:performance.now(),quality:1};
 const titles={load:'📦 تحميل شحنة '+c.good,route:'🧭 قيادة القافلة إلى '+c.name,price:'⚖️ ميزان السعر مع '+c.who,sign:'✍️ توقيع مع '+c.who};
 const subs={load:c.who+': «اسحب الصناديق الستة إلى عنبر السفينة بيدك.»',
  route:c.who+': «اسحب السفينة عبر النجوم وتجنّب العواصف الحمراء.»',
  price:c.who+': «اسحب مؤشر السعر حتى يتوازن الميزان، ثم اختم.»',
  sign:c.who+': «مرّر إصبعك على خط التوقيع المنقّط كاملًا.»'};
 const offer=S.twelfthChair&&S.twelfthChair.tradeOffer;
 const offerText=offer&&offer.dest===c.id?' عرضك التجاري على الميزان: '+offer.qty+' من '+offer.product+' ('+offer.governate+') بقيمة '+fmt(offer.price)+'.':'';
 missionSheet(titles[c.mission],subs[c.mission]+offerText,
  c.mission==='price'?'<button class="bigbtn" id="priceOk">🔏 ختم السعر</button>':'');
 setupMission();
 if(c.mission==='price')$('priceOk').onclick=()=>finishMission(clamp(1-Math.abs(M.val-M.target)/38,0,1));
}
function startAgreement(id){const c=COUNTRIES.find(x=>x.id===id);
 M={kind:'sign',country:c,agree:true,t0:performance.now(),quality:1};
 missionSheet('✍️ اتفاقية تعاون مع '+c.name,c.who+': «وقّع بيدك على الخط المنقّط، وتصبح الشراكة رسمية.»');
 setupMission();
}
function startTraining(){if(S.money<40||S.food<25)return toast('التدريب يحتاج ٤٠ مالًا و٢٥ غذاء.',true);
 S.money-=40;S.food-=25;M={kind:'drum',t0:performance.now(),quality:1};
 missionSheet('🥁 تدريب الجيش','اضغط الشاشة لحظة وصول الحلقة الذهبية إلى الدائرة. ٨ ضربات تصنع جنودًا.');
 setupMission();refreshHUD()}
function setupMission(){
 const w=M.w,h=M.h;
 if(M.kind==='load'){M.crates=[];for(let i=0;i<6;i++)M.crates.push({x:36+i*((w-72)/5),y:h-42,home:36+i*((w-72)/5),done:false,drag:false});
  M.hold={x:w/2-86,y:64,w:172,h:78}}
 if(M.kind==='route'){M.ship={x:38,y:h-40};M.wp=[{x:w*.3,y:h*.62},{x:w*.52,y:h*.4},{x:w*.74,y:h*.58}];M.wpi=0;
  M.target={x:w-42,y:52};M.storms=[{x:w*.42,y:h*.72,r:30,ph:0},{x:w*.64,y:h*.3,r:34,ph:2},{x:w*.85,y:h*.78,r:27,ph:4}];M.hits=0;M.dragging=false}
 if(M.kind==='price'){M.val=50;M.target=irnd(38,66);M.dragging=false}
 if(M.kind==='sign'){M.pts=[];for(let i=0;i<=40;i++){const u=i/40;
   M.pts.push({x:34+u*(w-68),y:h*.52+Math.sin(u*Math.PI*3.2)*44*(1-u*.35)-u*26,hit:false})}
  M.drawing=false}
 if(M.kind==='drum'){M.beat=0;M.score=0;M.beatT=performance.now();M.beatDur=1150;M.flash=0}
}
function mPos(e){const r=M.cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
function missionDown(e){if(!M)return;e.preventDefault();const p=mPos(e);
 if(M&&M.kind==='load'){const cr=M.crates.find(c=>!c.done&&Math.hypot(c.x-p.x,c.y-p.y)<34);if(cr){cr.drag=true;M.dragCr=cr;sfx.tap()}}
 if(M&&M.kind==='route'){if(Math.hypot(M.ship.x-p.x,M.ship.y-p.y)<52)M.dragging=true}
 if(M&&M.kind==='price'){M.dragging=true;M.val=clamp((p.x-30)/(M.w-60)*100,0,100)}
 if(M&&M.kind==='sign'){M.drawing=true;signTouch(p)}
 if(M&&M.kind==='drum'){drumTap()}
}
function missionMove(e){if(!M)return;const p=mPos(e);
 if(M&&M.kind==='load'&&M.dragCr){M.dragCr.x=p.x;M.dragCr.y=p.y}
 if(M&&M.kind==='route'&&M.dragging){M.ship.x=clamp(p.x,20,M.w-20);M.ship.y=clamp(p.y,24,M.h-20);routeCheck()}
 if(M&&M.kind==='price'&&M.dragging)M.val=clamp((p.x-30)/(M.w-60)*100,0,100);
 if(M&&M.kind==='sign'&&M.drawing)signTouch(p);
}
function missionUp(e){if(!M)return;const p=mPos(e);
 if(M&&M.kind==='load'&&M.dragCr){const cr=M.dragCr;cr.drag=false;M.dragCr=null;
  if(p.x>M.hold.x&&p.x<M.hold.x+M.hold.w&&p.y>M.hold.y-16&&p.y<M.hold.y+M.hold.h+16){
   cr.done=true;const n=M.crates.filter(c=>c.done).length;
   cr.x=M.hold.x+26+(n-1)%3*56;cr.y=M.hold.y+24+Math.floor((n-1)/3)*34;sfx.coin();
   $('mHint').textContent='صندوق في العنبر! '+arn(n)+' / ٦';
   if(n>=6){const secs=(performance.now()-M.t0)/1000;finishMission(clamp(1.15-secs/55,.35,1))}}
  else{cr.x=cr.home;cr.y=M.h-42;sfx.bad();$('mHint').textContent='الصندوق يجب أن ينزل داخل عنبر السفينة.'}}
 if(!M)return;
 if(M&&M.kind==='route')M.dragging=false;
 if(M&&M.kind==='price')M.dragging=false;
 if(M&&M.kind==='sign')M.drawing=false;
}
function signTouch(p){let newly=0;M.pts.forEach(pt=>{if(!pt.hit&&Math.hypot(pt.x-p.x,pt.y-p.y)<30){pt.hit=true;newly++}});
 const cov=M.pts.filter(pt=>pt.hit).length/M.pts.length;
 if($('mHint'))$('mHint').textContent='اكتمل من التوقيع '+arn(Math.floor(cov*100))+'٪';
 if(cov>=.92)finishMission(clamp(cov,0,1))}
function routeCheck(){
 const wp=M.wp[M.wpi];
 if(wp&&Math.hypot(M.ship.x-wp.x,M.ship.y-wp.y)<34){M.wpi++;sfx.coin();
  $('mHint').textContent=M.wpi<M.wp.length?'نجمة ملاحية! تابع إلى التالية.':'كل النجوم! اتجه إلى ميناء الوصول ⚓'}
 M.storms.forEach(st=>{const sx=st.x+Math.sin(performance.now()*.0011+st.ph)*16,sy=st.y+Math.cos(performance.now()*.0014+st.ph)*10;
  if(Math.hypot(M.ship.x-sx,M.ship.y-sy)<st.r*.82&&!M.stormCd){M.hits++;M.stormCd=performance.now()+900;sfx.bad();camShake=7;
   $('mHint').textContent='⛈️ ضربتك العاصفة! عد إلى آخر نجمة.';
   const back=M.wpi>0?M.wp[M.wpi-1]:{x:38,y:M.h-40};M.ship.x=back.x;M.ship.y=back.y;M.dragging=false}});
 if(M.wpi>=M.wp.length&&Math.hypot(M.ship.x-M.target.x,M.ship.y-M.target.y)<40)
  finishMission(clamp(1-M.hits*.22,.3,1));
}
function drumTap(){const now=performance.now();const ph=(now-M.beatT)/M.beatDur;
 const acc=clamp(1-Math.abs(ph-1)/.42,0,1);M.score+=acc;M.beat++;M.beatT=now;M.flash=acc;
 beep(acc>.72?880:acc>.4?620:300,.14,'triangle',.08);
 if($('mHint'))$('mHint').textContent=(acc>.72?'ضربة ممتازة! 🥁':acc>.4?'جيدة.':'خارج الإيقاع…')+' '+arn(M.beat)+' / ٨';
 if(M.beat>=8){const q=M.score/8;const gain=Math.round(5+q*9);S.army=clamp(S.army+gain,0,100);
  closeSheet();sfx.done();toast('🪖 تدريب مكتمل! قوة الجيش +'+arn(gain)+' (الآن '+arn(Math.floor(S.army))+').');
  bubble('salma','الصفوف تنتظم والطبول تدق. جيشك يليق بدولة تحترم نفسها.');refreshHUD();save()}}
function finishMission(q){
 if(!M||M.finished)return;M.finished=true;const c=M.country;
 if(M.agree){S.agreements.push(c.id);S.trust[c.id]=clamp(S.trust[c.id]+10,0,100);
  S.twelfthChair=S.twelfthChair||{keys:{},tradeOffer:null};S.twelfthChair.keys=S.twelfthChair.keys||{};
  if(!S.twelfthChair.keys[c.id])S.twelfthChair.keys[c.id]={system:'تحالف '+c.name,blueprint:'اتفاقية '+c.name,voteReason:'وقّعت تحالفك مع '+c.name+' والتزمت به.',month:S.year*12+S.month};
  closeSheet();sfx.done();burst(W/2,H*.35,55);
  toast('✍️ وُقّعت اتفاقية التعاون مع <b>'+c.name+'</b>! دخل شهري وثقة +١٠.');
  bubble(c.id==='india'?'priya':'salma','اتفاقية جديدة على الطاولة. هكذا تُبنى الشراكات.');refreshHUD();save();return}
 const first=!S.missionsDone[c.id];S.missionsDone[c.id]=(S.missionsDone[c.id]||0)+1;S.stats.missions++;
 S.twelfthChair=S.twelfthChair||{keys:{},tradeOffer:null};S.twelfthChair.keys=S.twelfthChair.keys||{};
 const newKey=!S.twelfthChair.keys[c.id];
 if(newKey)S.twelfthChair.keys[c.id]={system:'مهمة '+c.name,blueprint:'شراكة '+c.name,voteReason:'أثبتّ شراكتك في مهمات '+c.name+' وتحالفاتها.',month:S.year*12+S.month};
 const gain=Math.round((first?17:10)+q*14);S.trust[c.id]=clamp(S.trust[c.id]+gain,0,100);
 let reward=Math.round(c.reward*(.7+q*.5));
 const offer=S.twelfthChair&&S.twelfthChair.tradeOffer;
 if(offer&&offer.dest===c.id){reward+=offer.price;S.trust[c.id]=clamp(S.trust[c.id]+4,0,100);
  if(S.legacy){S.legacy.stock=Math.max(0,(S.legacy.stock||0)-offer.qty);S.legacy.exported=(S.legacy.exported||0)+offer.qty;
   S.legacy.revenue=(S.legacy.revenue||0)+offer.price;S.legacy.scaleOffers=(S.legacy.scaleOffers||0)+1;}
  S.twelfthChair.tradeOffer=null;}
 S.money+=reward;
 if(c.id==='egypt')S.food+=120;if(c.id==='india')S.food+=100;if(c.id==='ethiopia'||c.id==='brazil')S.sat=clamp(S.sat+2,0,100);
 closeSheet();sfx.done();burst(W/2,H*.35,50);
 toast('🤝 نجحت مهمة '+c.who+'! ثقة '+c.name+' +'+arn(gain)+' (الآن '+arn(Math.floor(S.trust[c.id]))+'٪) ومكافأة '+fmt(reward)+'.'+(newKey?' 🔑 مفتاح '+c.name+' للكرسي الثاني عشر صار معك.':''));
 bubble(c.id==='india'?'priya':'salma',c.who+' من '+c.name+' صار يثق بدولتك أكثر. خطوة نحو الإجماع.');
 refreshHUD();save();
}
// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف
function drawMission(t){
 if(!M||!M.cx)return;const c=M.cx,w=M.w,h=M.h;
 // الميزان والمحاكاة والتجارة والتفاوض ومهام الدول 2D بالملفات القديمة
 // والشخصيات والأفاتارات؛ مدينة Ten Ten وحدها Kenney 3D.
 if(M.kind==='price'){const diff=M.val-M.target,sat=clamp(100-Math.abs(diff)*2.2,0,100);
  const mm=$('mMeter');if(mm)mm.innerHTML=meter('رضا '+M.country.who+' عن السعر',sat);
  const hh=$('mHint');if(hh)hh.textContent=Math.abs(diff)<7?'⚖️ الميزان متوازن! اختم الآن':diff>0?M.country.who+': «السعر مرتفع… أنزله قليلًا»':M.country.who+': «السعر منخفض… ارفعه قليلًا»';}
 c.clearRect(0,0,w,h);
 const mg=c.createLinearGradient(0,0,0,h);
 mg.addColorStop(0,'#123a54');mg.addColorStop(.55,'#0a2e46');mg.addColorStop(1,'#061c2e');
 c.fillStyle=mg;c.fillRect(0,0,w,h);
 const mglow=c.createRadialGradient(w*.82,26,4,w*.82,26,w*.6);
 mglow.addColorStop(0,'rgba(255,224,140,.30)');mglow.addColorStop(1,'rgba(255,224,140,0)');
 c.fillStyle=mglow;c.fillRect(0,0,w,h);
 if(M.kind==='load'||M.kind==='route'){
  if(imgs.portbg.complete){c.globalAlpha=.5;c.drawImage(imgs.portbg,0,0,w,h);c.globalAlpha=1}
  c.fillStyle='rgba(10,46,70,.55)';c.fillRect(0,0,w,h);
 }
 if(M.kind==='load'){
  // سفينة
  const bob=Math.sin(t*.003)*3;
  c.fillStyle='#7a2e22';c.beginPath();c.moveTo(28,150+bob);c.lineTo(w-28,150+bob);c.lineTo(w-58,196+bob);c.lineTo(58,196+bob);c.closePath();c.fill();
  c.fillStyle='#5d2119';c.fillRect(40,176+bob,w-80,7);
  c.fillStyle='#d4af37';c.fillRect(28,150+bob,w-56,4);
  c.fillStyle='rgba(255,255,255,.85)';c.font='bold 12px Tahoma';c.textAlign='center';c.fillText('⚓ '+S.stateName,w/2,170+bob);
  c.strokeStyle='#4a3220';c.lineWidth=3;c.beginPath();c.moveTo(w-52,150+bob);c.lineTo(w-52,104+bob);c.stroke();
  c.fillStyle='#177245';c.beginPath();c.moveTo(w-52,104+bob);c.lineTo(w-34,109+bob);c.lineTo(w-52,115+bob);c.closePath();c.fill();
  c.fillStyle='#e8e2d2';c.fillRect(36,104+bob,44,46);
  c.fillStyle='#2471a3';c.fillRect(44,114+bob,12,12);c.fillRect(62,114+bob,12,12);
  c.strokeStyle='#ffd968';c.lineWidth=2.4;c.setLineDash([7,6]);c.lineDashOffset=-t*.02;
  c.strokeRect(M.hold.x,M.hold.y+bob*.4,M.hold.w,M.hold.h);c.setLineDash([]);
  c.fillStyle='#ffd968';c.font='bold 13px Tahoma';c.textAlign='center';c.fillText('عنبر السفينة',w/2,M.hold.y-8);
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;
  for(let i=0;i<6;i++){const yy=204+Math.sin(t*.004+i)*2;c.beginPath();c.moveTo(14+i*((w-28)/5),yy);c.quadraticCurveTo(30+i*((w-28)/5),yy-6,46+i*((w-28)/5),yy);c.stroke()}
  M.crates.forEach(cr=>{c.save();c.translate(cr.x,cr.y);if(cr.drag)c.scale(1.14,1.14);
   c.fillStyle='#b07a3e';c.fillRect(-19,-19,38,38);c.strokeStyle='#7a5326';c.lineWidth=2.4;c.strokeRect(-19,-19,38,38);
   c.beginPath();c.moveTo(-19,-19);c.lineTo(19,19);c.moveTo(19,-19);c.lineTo(-19,19);c.stroke();
   c.fillStyle='#5d4028';c.font='bold 15px Tahoma';c.textAlign='center';c.fillText('📦',0,6);c.restore()});
 }else if(M.kind==='route'){
  c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=2;c.setLineDash([5,8]);
  c.beginPath();c.moveTo(38,h-40);M.wp.forEach(p=>c.lineTo(p.x,p.y));c.lineTo(M.target.x,M.target.y);c.stroke();c.setLineDash([]);
  M.wp.forEach((p,i)=>{c.font='22px Tahoma';c.textAlign='center';c.globalAlpha=i<M.wpi?.35:1;
   c.fillText(i<M.wpi?'✅':'⭐',p.x,p.y+8);c.globalAlpha=1});
  c.font='30px Tahoma';c.fillText('⚓',M.target.x,M.target.y+10);
  M.storms.forEach(st=>{const sx=st.x+Math.sin(t*.0011+st.ph)*16,sy=st.y+Math.cos(t*.0014+st.ph)*10;
   c.fillStyle='rgba(60,60,80,.88)';c.beginPath();c.arc(sx,sy-8,st.r*.72,0,7);c.arc(sx-st.r*.5,sy,st.r*.5,0,7);c.arc(sx+st.r*.5,sy,st.r*.5,0,7);c.fill();
   c.strokeStyle='rgba(120,190,255,.85)';c.lineWidth=2;
   for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(sx+i*13-4,sy+12);c.lineTo(sx+i*13-8,sy+24);c.stroke()}
   c.fillStyle='#f4c542';c.font='17px Tahoma';c.fillText('⚡',sx,sy+4)});
  const sh=M.ship,bob=Math.sin(t*.005)*2;
  c.save();c.translate(sh.x,sh.y+bob);
  c.fillStyle='rgba(255,217,104,.35)';c.beginPath();c.arc(0,0,30+Math.sin(t*.006)*4,0,7);c.fill();
  c.fillStyle='#7a2e22';c.beginPath();c.moveTo(-26,-6);c.lineTo(26,-6);c.lineTo(18,10);c.lineTo(-18,10);c.closePath();c.fill();
  c.fillStyle='#fff';c.beginPath();c.moveTo(0,-34);c.lineTo(0,-8);c.lineTo(19,-8);c.closePath();c.fill();
  c.fillStyle='#e8e2d2';c.beginPath();c.moveTo(-2,-30);c.lineTo(-2,-8);c.lineTo(-16,-8);c.closePath();c.fill();
  c.restore();
  c.fillStyle='#fff';c.font='bold 12.5px Tahoma';c.textAlign='center';c.fillText('اسحب السفينة بإصبعك',w/2,h-10);
 }else if(M.kind==='price'){
  c.fillStyle='#0b2236';c.fillRect(0,0,w,h);
  const diff=M.val-M.target,tilt=clamp(diff*.006,-.34,.34);
  const cxp=w/2,cyp=86,beam=118;
  c.strokeStyle='#d4af37';c.lineWidth=5;c.beginPath();c.moveTo(cxp,cyp);c.lineTo(cxp,196);c.stroke();
  c.fillStyle='#8c6d1f';c.beginPath();c.moveTo(cxp-42,210);c.lineTo(cxp+42,210);c.lineTo(cxp+26,194);c.lineTo(cxp-26,194);c.closePath();c.fill();
  const lx=cxp-Math.cos(tilt)*beam,ly=cyp-Math.sin(tilt)*beam,rx=cxp+Math.cos(tilt)*beam,ry=cyp+Math.sin(tilt)*beam;
  c.lineWidth=4.4;c.beginPath();c.moveTo(lx,ly);c.lineTo(rx,ry);c.stroke();
  c.fillStyle='#ffd968';c.beginPath();c.arc(cxp,cyp,9,0,7);c.fill();
  [[lx,ly,'🌾'],[rx,ry,'💰']].forEach(([px,py,ic])=>{
   c.strokeStyle='#cdbd8f';c.lineWidth=2;c.beginPath();c.moveTo(px,py);c.lineTo(px-26,py+42);c.moveTo(px,py);c.lineTo(px+26,py+42);c.stroke();
   c.fillStyle='#b07a3e';c.beginPath();c.arc(px,py+42,28,0,Math.PI);c.fill();
   c.font='26px Tahoma';c.textAlign='center';c.fillText(ic,px,py+40)});
  const balanced=Math.abs(diff)<7;
  c.fillStyle=balanced?'#9fe8b1':'#ffd968';c.font='bold 16px Tahoma';c.textAlign='center';
  c.fillText(balanced?'⚖️ الميزان متوازن! اختم الآن':diff>0?'السعر مرتفع… أنزله قليلًا':'السعر منخفض… ارفعه قليلًا',w/2,40);
  // منزلق
  c.strokeStyle='#2c5878';c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(30,h-44);c.lineTo(w-30,h-44);c.stroke();
  const hx=30+(M.val/100)*(w-60);
  c.fillStyle='#ffd968';c.beginPath();c.arc(hx,h-44,17,0,7);c.fill();
  c.fillStyle='#22303c';c.font='bold 14px Tahoma';c.fillText(arn(Math.round(M.val)),hx,h-39);
  c.fillStyle='#cdbd8f';c.font='12px Tahoma';c.fillText('رخيص',42,h-66);c.fillText('غالي',w-42,h-66);
 }else if(M.kind==='sign'){
  c.fillStyle='#f7efdb';c.fillRect(0,0,w,h);
  c.strokeStyle='rgba(120,90,50,.25)';c.lineWidth=1;
  for(let y=36;y<h;y+=34){c.beginPath();c.moveTo(14,y);c.lineTo(w-14,y);c.stroke()}
  c.fillStyle='#5d4028';c.font='bold 15px Tahoma';c.textAlign='center';
  c.fillText(M.agree?'اتفاقية تعاون — '+M.country.name+' × '+S.stateName:'مذكرة تفاهم — '+M.country.name,w/2,32);
  c.strokeStyle='#8c6d1f';c.lineWidth=2.6;c.setLineDash([2,9]);c.lineCap='round';
  c.beginPath();M.pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.stroke();c.setLineDash([]);
  c.strokeStyle='#14532d';c.lineWidth=4.4;c.beginPath();let started=false;
  M.pts.forEach(p=>{if(p.hit){started?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y);started=true}});c.stroke();
  const cov=M.pts.filter(p=>p.hit).length/M.pts.length;
  c.fillStyle='#c0392b';c.beginPath();c.arc(w-52,h-46,25,0,7);c.globalAlpha=.28+cov*.72;c.fill();c.globalAlpha=1;
  c.fillStyle='#fff';c.font='bold 12px Tahoma';c.fillText('ختم',w-52,h-42);
  c.fillStyle='#5d4028';c.font='12.5px Tahoma';c.fillText('مرّر إصبعك على النقاط حتى يكتمل التوقيع',w/2,h-16);
 }else if(M.kind==='drum'){
  c.fillStyle='#12283c';c.fillRect(0,0,w,h);
  const cxp=w/2,cyp=h/2-8,ph=(t-M.beatT)/M.beatDur;
  if(ph>1.55){M.score+=0;M.beat++;M.beatT=t;if($('mHint'))$('mHint').textContent='فاتتك الضربة! '+arn(M.beat)+' / ٨';
   if(M.beat>=8){const q=M.score/8,gain=Math.round(5+q*9);S.army=clamp(S.army+gain,0,100);closeSheet();
    toast('🪖 انتهى التدريب. قوة الجيش +'+arn(gain)+'.');refreshHUD();save();return}}
  // جنود في الخلفية
  for(let i=0;i<6;i++){const sx=36+i*((w-72)/5),step=Math.abs(Math.sin(t*.014+i))*4;
   c.fillStyle='#4a5d23';c.fillRect(sx-9,h-64-step,18,26);c.fillStyle='#e8b98d';c.beginPath();c.arc(sx,h-72-step,8,0,7);c.fill();
   c.fillStyle='#37451a';c.fillRect(sx-9,h-82-step,18,7)}
  c.strokeStyle='#ffd968';c.lineWidth=4;c.beginPath();c.arc(cxp,cyp,44,0,7);c.stroke();
  const rr2=44+Math.max(0,(1-ph))*118;
  c.strokeStyle=ph>.82&&ph<1.18?'#9fe8b1':'rgba(255,217,104,.75)';c.lineWidth=5;
  c.beginPath();c.arc(cxp,cyp,rr2,0,7);c.stroke();
  c.font='52px Tahoma';c.textAlign='center';c.fillText('🥁',cxp,cyp+18);
  c.fillStyle='#fff';c.font='bold 15px Tahoma';
  c.fillText('الضربة '+arn(Math.min(8,M.beat+1))+' / ٨ — اضغط عند تطابق الحلقتين',cxp,34);
 }
 const vg2=c.createRadialGradient(w/2,h/2,h*.34,w/2,h/2,h*.86);
 vg2.addColorStop(0,'rgba(0,0,0,0)');vg2.addColorStop(1,'rgba(2,10,18,.38)');
 c.fillStyle=vg2;c.fillRect(0,0,w,h);
 c.strokeStyle='rgba(255,217,104,.55)';c.lineWidth=2;c.strokeRect(1.5,1.5,w-3,h-3);
}
/* ===== واجهة البناء والإدخال ===== */
// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف
const ICONS={
 palace:'<svg viewBox="0 0 48 40"><path d="M6 36V20h36v16z" fill="#e9dcbc"/><path d="M24 4a9 9 0 0 1 9 9H15a9 9 0 0 1 9-9z" fill="#177245"/><rect x="23" y="0" width="2" height="6" fill="#d4af37"/><path d="M25 0l8 2.4L25 5z" fill="#c0392b"/><g fill="#fbf4de"><rect x="10" y="22" width="3.4" height="13"/><rect x="17" y="22" width="3.4" height="13"/><rect x="28" y="22" width="3.4" height="13"/><rect x="35" y="22" width="3.4" height="13"/></g><rect x="21.4" y="27" width="5.2" height="9" fill="#4a2f1c"/></svg>',
 treasury:'<svg viewBox="0 0 48 40"><path d="M4 16L24 5l20 11z" fill="#8c6d1f"/><rect x="8" y="17" width="32" height="19" fill="#dfe3e6"/><circle cx="24" cy="27" r="7" fill="#5d6d7e" stroke="#d4af37" stroke-width="2.4"/><circle cx="24" cy="27" r="2" fill="#d4af37"/></svg>',
 school:'<svg viewBox="0 0 48 40"><path d="M4 18L24 8l20 10z" fill="#a44a32"/><rect x="8" y="18" width="32" height="18" fill="#f2e3c2"/><rect x="19" y="0" width="10" height="10" fill="#f2e3c2"/><circle cx="24" cy="5" r="3.4" fill="#fff" stroke="#5d4028"/><g fill="#7ec3e8"><rect x="12" y="22" width="6" height="6"/><rect x="30" y="22" width="6" height="6"/></g><rect x="21" y="27" width="6" height="9" fill="#5d4028"/></svg>',
 hospital:'<svg viewBox="0 0 48 40"><rect x="8" y="12" width="32" height="24" fill="#f4f6f7"/><path d="M21 2h6v5h5v6h-5v5h-6v-5h-5V7h5z" fill="#c0392b"/><g fill="#bfe3f2"><rect x="12" y="17" width="6" height="6"/><rect x="30" y="17" width="6" height="6"/><rect x="12" y="26" width="6" height="6"/><rect x="30" y="26" width="6" height="6"/></g><rect x="21" y="27" width="6" height="9" fill="#2471a3"/></svg>',
 barracks:'<svg viewBox="0 0 48 40"><rect x="12" y="16" width="24" height="16" fill="#cbb98f"/><path d="M9 17L24 7l15 10z" fill="#5d6b3a"/><rect x="23" y="0" width="2" height="8" fill="#5d4a30"/><path d="M25 0l8 2.4L25 5z" fill="#5d6b3a"/><path d="M2 36L11 24l9 12zM28 36l9-12 9 12z" fill="#6b7a45"/><rect x="4" y="32" width="40" height="4" fill="#9a8a6a"/></svg>',
 port:'<svg viewBox="0 0 48 40"><path d="M8 34L14 14M24 34L18 14M6 16h30" stroke="#c0392b" stroke-width="3.4" fill="none"/><path d="M30 16v9" stroke="#333" stroke-width="1.6"/><rect x="22" y="25" width="16" height="7" fill="#2471a3"/><path d="M2 38q6-4 12 0t12 0 12 0 10 0" stroke="#5a9ec4" stroke-width="3" fill="none"/></svg>',
 factory:'<svg viewBox="0 0 48 40"><rect x="6" y="22" width="36" height="14" fill="#b8a88e"/><path d="M6 22l9-7 9 7 9-7 9 7z" fill="#6e5a44"/><rect x="11" y="4" width="6" height="14" fill="#8c4a3a"/><rect x="27" y="8" width="6" height="10" fill="#8c4a3a"/><circle cx="14" cy="2" r="3" fill="#eee" opacity=".8"/><g fill="#ffe9a3"><rect x="11" y="26" width="6" height="6"/><rect x="21" y="26" width="6" height="6"/><rect x="31" y="26" width="6" height="6"/></g></svg>',
 farm:'<svg viewBox="0 0 48 40"><ellipse cx="24" cy="33" rx="22" ry="6" fill="#c9a94e"/><rect x="6" y="16" width="18" height="15" fill="#a44a32"/><path d="M4 17L15 8l11 9z" fill="#7a3524"/><rect x="32" y="10" width="9" height="21" fill="#cfd6da"/><path d="M32 10a4.5 4.5 0 0 1 9 0z" fill="#9aa5ab"/><path d="M11 21l8 8M19 21l-8 8" stroke="#f2e3c2" stroke-width="2"/></svg>',
 power:'<svg viewBox="0 0 48 40"><path d="M10 36c2-10 1-16 0-24h12c-1 8-2 14 0 24z" fill="#cfd6da"/><path d="M28 36c2-8 1-13 0-19h10c-1 6-2 11 0 19z" fill="#aebac2"/><path d="M24 14l-6 11h4l-2 8 8-12h-4.4z" fill="#f4c542"/></svg>',
};
function buildDock(){
 const wrap=$('dockItems');wrap.innerHTML='';
 Object.keys(BUILDINGS).forEach(type=>{const d=BUILDINGS[type];
  const el=document.createElement('div');el.className='ditem';el.dataset.type=type;
  el.innerHTML='<span class="cnt" style="display:none"></span>'+ICONS[type]+'<div class="nm">'+d.name+'</div><div class="ct">🪙 '+fmt(d.cost)+'</div>';
  el.addEventListener('pointerdown',e=>dockDown(e,type,el));
  wrap.appendChild(el)});
}
let dockDrag=null;
function dockDown(e,type,el){
 e.preventDefault();sfx.tap();
 dockDrag={type,x0:e.clientX,y0:e.clientY,scroll0:$('dockItems').scrollLeft,active:false,id:e.pointerId};
}
document.addEventListener('pointermove',e=>{
 if(dockDrag&&e.pointerId===dockDrag.id){
  const dx=e.clientX-dockDrag.x0,dy=e.clientY-dockDrag.y0;
  if(!dockDrag.active){
   if(dy<-26){dockDrag.active=true;dragBuild={type:dockDrag.type,x:e.clientX,y:e.clientY};
    if(S.money<BUILDINGS[dockDrag.type].cost){toast('🪙 الخزانة لا تكفي لبناء '+BUILDINGS[dockDrag.type].name+' ('+fmt(BUILDINGS[dockDrag.type].cost)+').',true)}
    bubble('salma',BUILDINGS[dockDrag.type].water?'الميناء على الماء الأزرق فقط. أفلته حيث يلمع الذهب.':'اختر بقعة خضراء مضيئة وأفلت إصبعك.');}
   else if(Math.abs(dx)>8){$('dockItems').scrollLeft=dockDrag.scroll0-dx}
  }
  if(dockDrag.active&&dragBuild){const r=$('app').getBoundingClientRect();
   dragBuild.x=e.clientX-r.left;dragBuild.y=e.clientY-r.top;hoverCell=cellAt(dragBuild.x,dragBuild.y)}
 }
 if(canvasDrag&&e.pointerId===canvasDrag.id){
  const dx=e.clientX-canvasDrag.x,dy=e.clientY-canvasDrag.y;
  canvasDrag.moved+=Math.abs(dx)+Math.abs(dy);
  if(mode==='globe'||mode==='world'){globeLon-=dx*.32;globeLat=clamp(globeLat+dy*.16,-26,30)}
  canvasDrag.x=e.clientX;canvasDrag.y=e.clientY;
 }
});
document.addEventListener('pointerup',e=>{
 if(dockDrag&&e.pointerId===dockDrag.id){
  if(dockDrag.active&&dragBuild)dropBuilding();
  else if(Math.abs(e.clientX-dockDrag.x0)<8&&Math.abs(e.clientY-dockDrag.y0)<8){
   const d=BUILDINGS[dockDrag.type];
   toast('<b>'+d.name+'</b> — '+d.desc+' اسحبه لأعلى ثم إلى الأرض لبنائه ('+fmt(d.cost)+').');
   bubble('salma','اضغط مطوّلًا واسحب '+d.name+' إلى الأرض. البناء باليد، لا بالأزرار.');
  }
  dockDrag=null;dragBuild=null;hoverCell=null;
 }
 if(canvasDrag&&e.pointerId===canvasDrag.id){
  const r=$('app').getBoundingClientRect();const px=e.clientX-r.left,py=e.clientY-r.top;
  if(canvasDrag.moved<9)canvasTap(px,py);
  canvasDrag=null;
 }
});
function dropBuilding(){
 const type=dragBuild.type,def=BUILDINGS[type];
 if(!hoverCell)return;
 if(S.money<def.cost){sfx.bad();toast('🪙 لا مال كافيًا لبناء '+def.name+'. اجمع ضرائب أو أكمل مهمة بريكس.',true);return}
 if(!canBuild(type,hoverCell.gx,hoverCell.gy)){sfx.bad();
  toast(def.water?'⚓ الميناء يُبنى على الماء فقط — جرّب الخلية الزرقاء.':'🚫 لا يمكن البناء هنا (ماء أو مبنى قائم).',true);return}
 S.money-=def.cost;
 const b={type,gx:hoverCell.gx,gy:hoverCell.gy,prog:.02,lvl:1,buildTotal:def.cost>170?9:6.5};
 S.buildings.push(b);S.stats.built++;_houseCache=null;
 const p=cellPos(b.gx,b.gy);dust(p.x,p.y,16);sfx.build();
 toast('🏗️ بدأ بناء <b>'+def.name+'</b> — أساسات ثم هيكل ثم اكتمال.');
 refreshHUD();save();
}
// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف
let canvasDrag=null;
cv.addEventListener('pointerdown',e=>{canvasDrag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:0}});
function canvasTap(px,py){
 sfx.tap();
 if(mode==='globe'){
   const geo=inverseGlobe(px,py);if(!geo)return;
   const inside=bricsAt(geo.lon,geo.lat);
   if(inside){sfx.bad();toast('🚫 هذه أرض <b>'+inside.name+'</b>، شريك بريكس لا أرضك. اختر مكانًا خارج دول بريكس الأعضاء.',true);return}
   selectSite(makeSite(geo.lon,geo.lat));return;
 }
 if(mode==='world'){
  let best=null,bd=46;COUNTRIES.forEach(c=>{const p=project(c.lon,c.lat);if(!p.visible)return;
   const d=Math.hypot(p.x-px,p.y-py);if(d<bd){bd=d;best=c}});
  if(best){countrySheet(best);return}
  const home=project(site().lon,site().lat);
  if(home.visible&&Math.hypot(home.x-px,home.y-py)<44)setMode('land');
  return;
 }
 // land: مبنى أو محافظة
 const cell=cellAt(px,py);if(!cell)return;
 const b=S.buildings.find(x=>Math.abs(x.gx-cell.gx)<=0&&Math.abs(x.gy-cell.gy)<=0)
   ||S.buildings.find(x=>{const p=cellPos(x.gx,x.gy);return Math.hypot(p.x-px,p.y+18-py)<44*p.s});
 if(b){if(b.prog<1)toast('🏗️ '+BUILDINGS[b.type].name+' قيد البناء… '+arn(Math.floor(b.prog*100))+'٪');else buildingSheet(b);return}
 const prov=S.provinces.find(x=>x.gx===cell.gx&&x.gy===cell.gy);
 if(prov){provincesSheet();return}
 selBuilding=null;
}
function selectSite(s){selSite=s;
 $('siteInfo').innerHTML='<b>'+s.name+'</b> — '+s.desc+'<br>غذاء '+arn(Math.round(s.food*100))+' • ماء '+arn(Math.round(s.water*100))+' • طاقة '+arn(Math.round(s.energy*100))+' • تجارة '+arn(Math.round(s.trade*100))+' • دفاع '+arn(Math.round(s.def*100));
 sfx.tap();
}
function setMode(m){mode=m;
 $('foundBar').style.display=m==='globe'?'block':'none';
 $('hud').style.display=S.started?'block':'none';
 $('dock').style.display=m==='land'?'block':'none';
 $('side').style.display=S.started?'flex':'none';
 $('btnWorld').innerHTML=m==='world'?'🏠<small>Ten Ten</small>':'🌍<small>العالم</small>';
 $('btnWorld').classList.toggle('on',m==='world');
 if(m==='world'){globeLon=site().lon+18;globeLat=22;
  bubble('priya','هذه خريطة بريكس. اضغط أي دولة وابدأ مهمة مندوبها بيدك.')}
 $('bubble').style.bottom='196px';
 if(m==='land')refreshHUD();
}
function foundState(){
 S.site=selSite.id;S.siteData=selSite;S.stateName=($('stateName').value||'دولة Ten Ten').trim()||'دولة Ten Ten';
 S.started=true;genDeco();initCitizens();setMode('land');if(window.__CINE)__CINE.intro();sfx.horn();burst(W/2,H*.4,70);
 toast('🏛️ قامت دولة <b>'+S.stateName+'</b> على أرض '+selSite.name+'!');
 bubble('salma','أهلًا بك في دولتك. اسحب القصر الجمهوري من الشريط الأسفل وحطّه على الأرض أولًا.');
 refreshHUD();save();
}
function landPoint(){for(let k=0;k<40;k++){const gx=rnd(.4,7.6),gy=rnd(1,10.6);if(!isWater(Math.round(gx),Math.round(gy)))return{gx,gy}}return{gx:1,gy:5}}
function initCitizens(){citizens=[];for(let i=0;i<16;i++){const a=landPoint(),b=landPoint();citizens.push({gx:a.gx,gy:a.gy,tx:b.gx,ty:b.gy,ph:rnd(0,9),c:irnd(0,5),sp:rnd(.25,.5)})}
 ships=[];for(let gy=0;gy<ROWS;gy++)for(let gx=0;gx<COLS;gx++)if(isWater(gx,gy)&&Math.random()<.16&&ships.length<3)
  ships.push({gx:gx+rnd(-.3,.3),gy,dir:Math.random()<.5?1:-1,ph:rnd(0,9),sp:rnd(.06,.13)})}
function updateConstruction(dt){
 // البناء يتقدم فقط؛ لا مواطنون ولا سفن تتحرك في المدينة.
 S.buildings.forEach(b=>{if(b.prog<1){b.prog+=dt/(b.buildTotal||9)*govMod('build')*(S.paused?0:S.speed);
  if(b.prog>=1){b.prog=1;const p=cellPos(b.gx,b.gy);burst(p.x,p.y-34*p.s,34);sfx.done();
   toast('✅ اكتمل <b>'+BUILDINGS[b.type].name+'</b>'+(b.lvl>1?' بمستواه الجديد':'')+'!');
   if(b.type==='palace')bubble('salma','القصر قام والعلم يرفرف. الآن الخزانة والمدرسة والمستشفى.');
   refreshHUD();save()}}});
}
/* ===== الحلقة الرئيسية والتهيئة ===== */
// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف
let lastT=performance.now(),monthAcc=0;
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-lastT)/1000);lastT=t;timeMs=t;
 ctx.save();
 camShake=0; // كاميرا ثابتة: لا اهتزاز
 if(mode==='globe'){drawGlobe(0,false)} // كرة ثابتة حتى يحرّكها اللاعب بإصبعه
 else if(mode==='world'){drawGlobe(0,true)}
 else{drawLand(0);updateConstruction(dt)} // مدينة ثابتة، والبناء وحده يتقدم
 ctx.restore();
 if(M)drawMission(t);
 if(S.started&&!S.paused&&!S.lost){monthAcc+=dt*1000*S.speed;
  if(monthAcc>8000){monthAcc=0;tickMonth()}}
}
function init(){
 resize();buildDock();
 selectSite(makeSite(-8,33));globeLon=-8;globeLat=16;
 $('foundBtn').onclick=foundState;
 $('btnWorld').onclick=()=>setMode(mode==='world'?'land':'world');
 $('btnProv').onclick=provincesSheet;
 $('btnEvent').onclick=eventSheet;
 $('lvlBtn').onclick=roadmapSheet;
 $('obj').onclick=roadmapSheet;
 const bricsBtn=document.createElement('button');bricsBtn.className='sbtn';bricsBtn.id='btnBrics';
 bricsBtn.innerHTML='🏛️<small>بريكس</small>';bricsBtn.onclick=bricsSheet;$('side').appendChild(bricsBtn);
 const speeds=[1,2,4,0];let si=0;
 $('btnSpeed').onclick=()=>{si=(si+1)%4;S.speed=speeds[si]||1;S.paused=speeds[si]===0;
  $('btnSpeed').innerHTML=(S.paused?'⏸️':'▶️')+'<small>'+(S.paused?'واقف':'سرعة ×'+arn(S.speed))+'</small>';sfx.tap();save()};
 $('bubble').style.transition='opacity .6s';$('bubble').onclick=()=>{const ng=nextGoal();bubble(ng.lv>=3?'priya':'salma',goalText(ng.g))};
 if(load()){if(S.stateName==='دولتي')S.stateName='دولة Ten Ten';if(!S.siteData&&S.site)S.siteData=SITES.find(x=>x.id===S.site)||null;genDeco();initCitizens();setMode('land');
  bubble('salma','أهلًا بعودتك إلى '+S.stateName+'. الهدف الحالي فوق الشاشة — كمّل البناء.');
  refreshHUD();
 }else setMode('globe');
 requestAnimationFrame(loop);
}
window.addEventListener('resize',()=>{resize()});
init();
/*CINE-START*/
/* ===== محرك سينمائي WebGL خفيف مدمج — بلا مكتبات، يعمل دون اتصال =====
   مشهد أرض ثلاثي: تضاريس بارتفاعات، مياه بشيدر، مبانٍ مجسمة مفصلة،
   طقس وجسيمات، إضاءة شمس/سماء وضباب وتدرج لوني، جودة تلقائية،
   وعند غياب WebGL يعود الرسم القديم Canvas2D كاملًا. */
// @ts-nocheck — وحدة محرك خام تُجمع مع المشهد (نفس أسلوب وحدات .engine.ts)
// مدير جودة الرسومات: Auto/Low/Medium/High — وحدة مستقلة تُجمع قبل مشهد WebGL
const GFX_Q={
 mode:'auto',level:2,reduced:false,forcedGrade:null,
 profiles:[
  {name:'low',dpr:1.0,post:0,bloom:0,refl:0,rain:0.35,fogVol:0,lod:0.55,terrain:48,detail:0},
  {name:'medium',dpr:1.3,post:1,bloom:0.45,refl:0.35,rain:0.65,fogVol:0.5,lod:0.8,terrain:64,detail:1},
  {name:'high',dpr:1.6,post:1,bloom:0.85,refl:0.5,rain:1,fogVol:1,lod:1,terrain:84,detail:2}],
 prof(){return this.profiles[this.level]},
 set(q){
  if(q==='auto'){this.mode='auto';return this.level}
  const map={low:0,med:1,medium:1,high:2};
  let lv=(typeof q==='string'&&q in map)?map[q]:Math.round(Number(q));
  if(!isFinite(lv))lv=2;
  this.mode='manual';this.level=Math.max(0,Math.min(2,lv));return this.level;
 }
};
// @ts-nocheck — وحدة محرك خام تُجمع مع المشهد (نفس أسلوب وحدات .engine.ts)
// ضباب عمق + تقريب حجمي: كثافة تتغير مع الارتفاع واتجاه الشمس وضجيج متحرك
const GFX_FOG_GLSL=\`
uniform float uFogVol;uniform float uTimeF;
float gfxHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float gfxNoise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.0-2.0*f);
 return mix(mix(gfxHash(i),gfxHash(i+vec2(1,0)),u.x),
            mix(gfxHash(i+vec2(0,1)),gfxHash(i+vec2(1,1)),u.x),u.y);}
vec3 gfxFog(vec3 lit,vec3 wp,float depth,vec3 cam,vec3 sun,vec3 fogCol,float fogD){
 float base=1.0-exp(-fogD*fogD*depth*depth);
 vec3 dir=normalize(wp-cam);
 float sunAmt=pow(max(dot(dir,sun),0.0),6.0);
 float heightF=exp(-max(wp.y,0.0)*0.55);
 float n=gfxNoise(wp.xz*0.35+vec2(uTimeF*0.03,uTimeF*0.017));
 float vol=uFogVol*heightF*(0.3+0.6*n)*clamp(depth/30.0,0.0,1.0)*0.34;
 float f=clamp(base+vol*(1.0-base),0.0,1.0);
 vec3 fc=fogCol+vec3(1.0,0.82,0.55)*sunAmt*uFogVol*0.35;
 return mix(lit,fc,f);
}\`;
// @ts-nocheck — وحدة محرك خام تُجمع مع المشهد (نفس أسلوب وحدات .engine.ts)
// تدرج لوني موحد للمشهد فقط (لا HUD): نهار/غروب/عاصفة/ليل
const GFX_GRADES={
 day:{lift:[0,0,0],gain:[1.03,1.0,0.94],sat:1.14,temp:0.03,exp:0.94,vig:0.34},
 sunset:{lift:[0.03,0.005,-0.02],gain:[1.22,0.94,0.78],sat:1.18,temp:0.14,exp:1.02,vig:0.42},
 storm:{lift:[-0.01,0,0.03],gain:[0.88,0.96,1.1],sat:0.82,temp:-0.12,exp:0.92,vig:0.5},
 night:{lift:[-0.02,-0.01,0.04],gain:[0.62,0.72,1.05],sat:0.9,temp:-0.16,exp:0.8,vig:0.55}};
const GFX_GRADE_GLSL=\`
uniform vec3 uLift;uniform vec3 uGain;uniform float uSat;uniform float uTemp;uniform float uGradeAmt;
vec3 gfxGrade(vec3 c){
 vec3 g=c*uGain+uLift;
 float lum=dot(g,vec3(0.299,0.587,0.114));
 g=mix(vec3(lum),g,uSat);
 g.r+=uTemp*0.06;g.b-=uTemp*0.06;
 return mix(c,g,uGradeAmt);
}\`;
function gfxPickGrade(weather,eventId,introAge){
 if(GFX_Q.forcedGrade)return GFX_Q.forcedGrade;
 if(eventId==='storm'||eventId==='flood')return 'storm';
 if(weather==='rain')return 'storm';
 if(introAge<2800)return 'sunset';
 return 'day';
}
// @ts-nocheck — وحدة محرك خام تُجمع مع المشهد (نفس أسلوب وحدات .engine.ts)
// مواد PBR: خرائط إجرائية Albedo/Normal/Roughness-Metallic-AO + إضاءة GGX
const GFX_PBR_GLSL=\`
uniform sampler2D uAlb;uniform sampler2D uNor;uniform sampler2D uRma;
vec3 gfxTriAlb(vec3 wp,vec3 N,float scale){
 vec3 w=pow(abs(N),vec3(4.0));w/=max(w.x+w.y+w.z,0.001);
 vec3 cx=texture2D(uAlb,wp.zy*scale).rgb;
 vec3 cy=texture2D(uAlb,wp.xz*scale).rgb;
 vec3 cz=texture2D(uAlb,wp.xy*scale).rgb;
 return cx*w.x+cy*w.y+cz*w.z;
}
vec3 gfxTriRma(vec3 wp,vec3 N,float scale){
 vec3 w=pow(abs(N),vec3(4.0));w/=max(w.x+w.y+w.z,0.001);
 vec3 cx=texture2D(uRma,wp.zy*scale).rgb;
 vec3 cy=texture2D(uRma,wp.xz*scale).rgb;
 vec3 cz=texture2D(uRma,wp.xy*scale).rgb;
 return cx*w.x+cy*w.y+cz*w.z;
}
vec3 gfxPerturb(vec3 N,vec3 wp,float strength){
 vec2 uv=wp.xz*0.55;
 float e=0.035;
 float hC=texture2D(uNor,uv).r;
 float hX=texture2D(uNor,uv+vec2(e,0.0)).r;
 float hZ=texture2D(uNor,uv+vec2(0.0,e)).r;
 vec3 grad=vec3(hC-hX,0.0,hC-hZ)*strength;
 return normalize(N+grad*(1.0-abs(N.y)*0.55));
}
float gfxGGX(vec3 N,vec3 H,float rough){
 float a=rough*rough;float a2=a*a;
 float ndh=max(dot(N,H),0.0);
 float d=ndh*ndh*(a2-1.0)+1.0;
 return a2/max(3.14159*d*d,0.0001);
}
float gfxGeom(vec3 N,vec3 V,vec3 L,float rough){
 float k=(rough+1.0)*(rough+1.0)/8.0;
 float nv=max(dot(N,V),0.0),nl=max(dot(N,L),0.0);
 return (nv/max(nv*(1.0-k)+k,0.001))*(nl/max(nl*(1.0-k)+k,0.001));
}\`;
function gfxMakePBRTextures(gl){
 const S=256;
 const hgt=new Float32Array(S*S);
 const hash=(x,y)=>{let h=Math.sin(x*127.1+y*311.7)*43758.5453;return h-Math.floor(h)};
 const noise=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;
  const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  const L=(a,b,t)=>a+(b-a)*t;
  return L(L(hash(xi,yi),hash(xi+1,yi),u),L(hash(xi,yi+1),hash(xi+1,yi+1),u),v)};
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){
  const u=x/S*8,v=y/S*8;
  hgt[y*S+x]=noise(u,v)*0.55+noise(u*2.3+9,v*2.3+3)*0.3+noise(u*5.1+21,v*5.1+7)*0.15;
 }
 const alb=new Uint8Array(S*S*4),nor=new Uint8Array(S*S*4),rma=new Uint8Array(S*S*4);
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){
  const i=y*S+x,h=hgt[i];
  const detail=0.8+h*0.42;
  alb[i*4]=alb[i*4+1]=alb[i*4+2]=Math.min(255,detail*255);alb[i*4+3]=255;
  nor[i*4]=h*255;nor[i*4+1]=h*255;nor[i*4+2]=255;nor[i*4+3]=255;
  rma[i*4]=Math.min(255,(0.55+h*0.45)*255);      // roughness variation
  rma[i*4+1]=0;                                   // metallic (per-vertex)
  rma[i*4+2]=Math.min(255,(0.55+h*0.5)*255);      // AO cavities
  rma[i*4+3]=255;
 }
 const mk=data=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,S,S,0,gl.RGBA,gl.UNSIGNED_BYTE,data);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.generateMipmap(gl.TEXTURE_2D);return t};
 const tex={alb:mk(alb),nor:mk(nor),rma:mk(rma),bytes:S*S*4*3*1.33};
 tex.dispose=()=>{gl.deleteTexture(tex.alb);gl.deleteTexture(tex.nor);gl.deleteTexture(tex.rma)};
 return tex;
}
// @ts-nocheck — وحدة محرك خام تُجمع مع المشهد (نفس أسلوب وحدات .engine.ts)
// Bloom حقيقي: bright-pass + blur ثنائي الاتجاه ping-pong + composite بالتدرج اللوني
const GFX_POST_VS=\`precision mediump float;attribute vec2 aP;varying vec2 vUv;
void main(){vUv=aP*0.5+0.5;gl_Position=vec4(aP,0.0,1.0);}\`;
const GFX_BRIGHT_FS=\`precision mediump float;varying vec2 vUv;
uniform sampler2D uTex;uniform float uThreshold;
void main(){vec3 c=texture2D(uTex,vUv).rgb;
 float lum=dot(c,vec3(0.299,0.587,0.114));
 float k=smoothstep(uThreshold,uThreshold+0.35,lum);
 gl_FragColor=vec4(c*k,1.0);}\`;
const GFX_BLUR_FS=\`precision mediump float;varying vec2 vUv;
uniform sampler2D uTex;uniform vec2 uDir;
void main(){vec3 s=texture2D(uTex,vUv).rgb*0.227;
 s+=texture2D(uTex,vUv+uDir*1.384).rgb*0.316;
 s+=texture2D(uTex,vUv-uDir*1.384).rgb*0.316;
 s+=texture2D(uTex,vUv+uDir*3.23).rgb*0.070;
 s+=texture2D(uTex,vUv-uDir*3.23).rgb*0.070;
 gl_FragColor=vec4(s,1.0);}\`;
const GFX_COMPOSITE_FS=\`precision mediump float;varying vec2 vUv;
uniform sampler2D uScene;uniform sampler2D uBloom;uniform float uBloomI;uniform float uVig;
\`+GFX_GRADE_GLSL+\`
void main(){vec3 c=texture2D(uScene,vUv).rgb;
 c+=texture2D(uBloom,vUv).rgb*uBloomI;
 c=gfxGrade(c);
 vec2 d=vUv-0.5;c*=1.0-dot(d,d)*uVig;
 gl_FragColor=vec4(max(c,vec3(0.0)),1.0);}\`;
function gfxMakeFBO(gl,w,h,depth){
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 const fbo=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
 let rb=null;
 if(depth){rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);
  gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,h);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb);}
 const okF=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 return{fbo,tex,rb,w,h,ok:okF,bytes:w*h*(depth?6:4),
  dispose(){gl.deleteFramebuffer(fbo);gl.deleteTexture(tex);if(rb)gl.deleteRenderbuffer(rb)}};
}
function gfxEnsurePost(gl,cur,w,h,bloomScale){
 const bw=Math.max(8,Math.round(w*bloomScale)),bh=Math.max(8,Math.round(h*bloomScale));
 if(cur&&cur.scene.w===w&&cur.scene.h===h&&cur.bloomA.w===bw&&cur.bloomA.h===bh)return cur;
 if(cur)cur.dispose();
 const scene=gfxMakeFBO(gl,w,h,true),bloomA=gfxMakeFBO(gl,bw,bh,false),bloomB=gfxMakeFBO(gl,bw,bh,false);
 if(!scene.ok||!bloomA.ok||!bloomB.ok){scene.dispose();bloomA.dispose();bloomB.dispose();return null}
 return{scene,bloomA,bloomB,bytes:scene.bytes+bloomA.bytes+bloomB.bytes,
  dispose(){scene.dispose();bloomA.dispose();bloomB.dispose()}};
}
// @ts-nocheck — وحدة محرك خام تُجمع مع المشهد (نفس أسلوب وحدات .engine.ts)
// انعكاس مستوٍ للماء: Render Target + كاميرا معكوسة حول مستوى الماء
function gfxMirroredVP(m4,camPos,look,fov,asp,waterY){
 const mc=[camPos[0],2*waterY-camPos[1],camPos[2]];
 const ml=[look[0],2*waterY-look[1],look[2]];
 return m4.mul(m4.persp(fov,asp,0.1,90),m4.look(mc,ml,[0,-1,0]));
}
function gfxEnsureReflection(gl,cur,w,h,scale){
 const rw=Math.max(8,Math.round(w*scale)),rh=Math.max(8,Math.round(h*scale));
 if(cur&&cur.w===rw&&cur.h===rh)return cur;
 if(cur)cur.dispose();
 const rt=gfxMakeFBO(gl,rw,rh,true);
 return rt.ok?rt:(rt.dispose(),null);
}
// @ts-nocheck — وحدة محرك خام تُجمع مع المشهد (نفس أسلوب وحدات .engine.ts)
// مطر حقيقي: خطوط قطرات مائلة + رذاذ اصطدام، العدد حسب الجودة والشدة
const GFX_RAIN_VS=\`precision mediump float;
attribute vec4 aSeed;attribute float aTip;
uniform mat4 uVP;uniform float uTime;uniform float uIntensity;
varying float vA;
void main(){
 float speed=0.55+aSeed.z*0.5;
 float ph=fract(aSeed.w+uTime*speed);
 vec3 base=vec3(mix(-7.0,7.0,aSeed.x)+ph*1.6,mix(7.5,0.0,ph),mix(-7.5,7.0,aSeed.y));
 vec3 p=base+vec3(-0.045,0.34,0.0)*aTip;
 vA=(0.25+0.55*uIntensity)*(1.0-aTip*0.55);
 gl_Position=uVP*vec4(p,1.0);
}\`;
const GFX_RAIN_FS=\`precision mediump float;varying float vA;
void main(){gl_FragColor=vec4(0.78,0.88,1.0,vA);}\`;
const GFX_SPLASH_VS=\`precision mediump float;
attribute vec4 aSeed;
uniform mat4 uVP;uniform float uTime;uniform float uPx;
varying float vA;
void main(){
 float ph=fract(aSeed.w+uTime*(0.9+aSeed.z));
 vec3 p=vec3(mix(-6.5,6.5,aSeed.x),0.06,mix(-7.0,6.5,aSeed.y));
 vA=(1.0-ph)*0.5;
 vec4 clip=uVP*vec4(p,1.0);gl_Position=clip;
 gl_PointSize=clamp((2.0+ph*9.0)*uPx/max(clip.w,1.0)*3.0,1.0,26.0);
}\`;
const GFX_SPLASH_FS=\`precision mediump float;varying float vA;
void main(){vec2 d=gl_PointCoord-0.5;float r=length(d)*2.0;
 float ring=smoothstep(0.25,0.0,abs(r-0.78));
 if(ring*vA<0.01)discard;
 gl_FragColor=vec4(0.85,0.93,1.0,ring*vA);}\`;
function gfxMakeRain(gl,hash2){
 const N=1100,arr=new Float32Array(N*2*5);
 for(let i=0;i<N;i++){
  const s=[hash2(i,11),hash2(i,12),hash2(i,13),hash2(i,14)];
  arr.set([...s,0],i*10);arr.set([...s,1],i*10+5);
 }
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);
 const M=260,sarr=new Float32Array(M*4);
 for(let i=0;i<M;i++)sarr.set([hash2(i,21),hash2(i,22),hash2(i,23),hash2(i,24)],i*4);
 const sbuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,sbuf);
 gl.bufferData(gl.ARRAY_BUFFER,sarr,gl.STATIC_DRAW);
 return{buf,sbuf,max:N,splashMax:M,bytes:arr.byteLength+sarr.byteLength,
  dispose(){gl.deleteBuffer(buf);gl.deleteBuffer(sbuf)}};
}
// مستخرج من محرك اللعبة الحالي — وحدة منظمة، لا حذف وظائف
const CINE=(()=>{
"use strict";
let gl=null,glCv=null,ok=false,tried=false,lost=false;
let prog=null,progWater=null,progSky=null,progPts=null;
let progBright=null,progBlur=null,progComposite=null,progRain=null,progSplash=null;
let pbrTex=null,postRT=null,reflRT=null,rainGeo=null,postOn=false,reflAmt=0,gradeName='day',frameNo=0,terrQ=-1;
let cam={y:12.0,z:13.6,ly:-1.95,lz:-1.0,fov:50,xs:0.82,zs:1.18}; // كاميرا قريبة ثابتة لتجربة Kenney
let quality=2,qDPR=1.6,frameEMA=16,qCooldown=0,introT0=-1e9,lastRenderT=0;
let stats={tris:0,draws:0,fps:0,quality:2,dpr:1,gl:false};
let fpsCount=0,fpsT0=performance.now();
const SUN=(()=>{const v=[-0.48,0.82,0.34],l=Math.hypot(...v);return v.map(x=>x/l)})();
/* ---------- رياضيات ---------- */
const m4={
 ident:()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],
 mul:(a,b)=>{const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o},
 persp:(fov,asp,n,f)=>{const t=1/Math.tan(fov*Math.PI/360),o=new Array(16).fill(0);
  o[0]=t/asp;o[5]=t;o[10]=(f+n)/(n-f);o[11]=-1;o[14]=2*f*n/(n-f);return o},
 look:(e,c,up)=>{let z=[e[0]-c[0],e[1]-c[1],e[2]-c[2]];const zl=Math.hypot(...z);z=z.map(v=>v/zl);
  let x=[up[1]*z[2]-up[2]*z[1],up[2]*z[0]-up[0]*z[2],up[0]*z[1]-up[1]*z[0]];const xl=Math.hypot(...x)||1;x=x.map(v=>v/xl);
  const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];
  return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,
   -(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]),-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]),-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]),1]},
};
let VP=m4.ident(),camPos=[0,12,13];
function project3(x,y,z){const m=VP;
 const cx=m[0]*x+m[4]*y+m[8]*z+m[12],cy=m[1]*x+m[5]*y+m[9]*z+m[13],
       cz=m[2]*x+m[6]*y+m[10]*z+m[14],cw=m[3]*x+m[7]*y+m[11]*z+m[15];
 if(cw<=0.01)return null;
 return{x:(cx/cw*.5+.5)*W,y:(.5-cy/cw*.5)*H,z:cz/cw};}
const cellW=(gx,gy)=>[(gx-4)*cam.xs,(gy-5.5)*cam.zs]; // [x,z]
/* ---------- ألوان ---------- */
const _cc={};
function col(hex){if(_cc[hex])return _cc[hex];
 let r,g,b;
 if(hex[0]==='#'){const n=parseInt(hex.slice(1),16);r=(n>>16&255)/255;g=(n>>8&255)/255;b=(n&255)/255}
 else{const m=hex.match(/[\\d.]+/g);r=m[0]/255;g=m[1]/255;b=m[2]/255}
 return _cc[hex]=[Math.pow(r,2.2),Math.pow(g,2.2),Math.pow(b,2.2)];} // خطي تقريبي
const shade=(c,f)=>[c[0]*f,c[1]*f,c[2]*f];
const mixc=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
/* ---------- شيدرز ---------- */
const VS=\`precision mediump float;
attribute vec3 aPos;attribute vec3 aNor;attribute vec4 aCol;attribute vec3 aMisc;attribute vec4 aMat;
uniform mat4 uVP;uniform float uTime;uniform float uWind;
varying vec3 vNor;varying vec4 vCol;varying vec3 vMisc;varying vec3 vWp;varying float vDepth;varying vec4 vMat;
void main(){vec3 p=aPos;
 float sw=aMisc.y;if(sw>0.001){float bend=sin(uTime*1.6+p.x*1.7+p.z*2.3)*0.035*sw*uWind;
  p.x+=bend*max(0.0,p.y)*1.4;p.z+=bend*0.6*max(0.0,p.y);}
 vWp=p;vNor=aNor;vCol=aCol;vMisc=aMisc;vMat=aMat;
 vec4 clip=uVP*vec4(p,1.0);vDepth=clip.w;gl_Position=clip;}\`;
const FS=\`precision mediump float;
varying vec3 vNor;varying vec4 vCol;varying vec3 vMisc;varying vec3 vWp;varying float vDepth;varying vec4 vMat;
uniform vec3 uSun;uniform vec3 uCam;uniform vec3 uFog;uniform float uFogD;uniform float uAlpha;
uniform vec3 uSkyAmb;uniform vec3 uGndAmb;uniform vec2 uRes;uniform float uPost;uniform float uExposure;
\`+GFX_FOG_GLSL+GFX_PBR_GLSL+GFX_GRADE_GLSL+\`
void main(){
 vec3 N0=normalize(vNor);
 float detail=vMat.w;
 vec3 alb=gfxTriAlb(vWp,N0,0.55*detail);
 vec3 rma=gfxTriRma(vWp,N0,0.55*detail);
 vec3 N=gfxPerturb(N0,vWp,0.35*clamp(detail,0.0,1.5));
 vec3 V=normalize(uCam-vWp);vec3 L=uSun;vec3 Hv=normalize(L+V);
 float rough=clamp(vMat.x*(0.75+rma.r*0.5),0.05,1.0);
 float metal=clamp(vMat.y,0.0,1.0);
 float ao=clamp(vMat.z*(0.45+rma.b*0.75),0.0,1.0);
 vec3 base=vCol.rgb*mix(vec3(1.0),alb*1.35,0.38);
 vec3 F0=mix(vec3(0.04),base,metal);
 float ndv=max(dot(N,V),0.0);
 vec3 F=F0+(1.0-F0)*pow(1.0-ndv,5.0);
 float D=gfxGGX(N,Hv,rough);
 float G=gfxGeom(N,V,L,rough);
 float ndl=max(dot(N,L),0.0);
 vec3 spec=(D*G*F)/max(4.0*ndv*ndl,0.001);
 float wrap=max((dot(N,L)+0.55)/1.55,0.0);
 vec3 amb=mix(uGndAmb,uSkyAmb,N.y*0.5+0.5);
 vec3 diffuse=base*(1.0-metal)*0.96;
 vec3 lit=diffuse*(amb*ao+vec3(1.18,1.05,0.86)*wrap*wrap*0.95);
 lit+=spec*ndl*vec3(1.0,0.93,0.78)*1.4;
 lit+=F*amb*ao*0.7;                       // إضاءة بيئية تقريبية
 lit+=base*vMisc.z*2.3;                   // emissive للبلوم
 float rim=pow(1.0-ndv,3.0);
 lit+=vec3(0.45,0.62,0.8)*rim*0.08*(1.0-metal);
 lit=gfxFog(lit,vWp,vDepth,uCam,uSun,uFog,uFogD);
 lit*=uExposure;
 lit=lit*(2.51*lit+0.03)/(lit*(2.43*lit+0.59)+0.14); // ACES
 lit=pow(max(lit,vec3(0.0)),vec3(0.4545));
 if(uPost<0.5){lit=gfxGrade(lit);
  vec2 uv=gl_FragCoord.xy/uRes-0.5;lit*=1.0-dot(uv,uv)*0.34;}
 gl_FragColor=vec4(lit,vCol.a*uAlpha);}\`;
const VS_W=\`precision mediump float;
attribute vec3 aPos;attribute float aFoam;
uniform mat4 uVP;uniform float uTime;
varying vec3 vWp;varying float vFoam;varying float vDepth;varying vec4 vClip;
void main(){vec3 p=aPos;
 p.y+=sin(uTime*1.6+p.x*2.1+p.z*1.7)*0.022+sin(uTime*2.3+p.z*3.1)*0.014;
 vWp=p;vFoam=aFoam;vec4 clip=uVP*vec4(p,1.0);vDepth=clip.w;vClip=clip;gl_Position=clip;}\`;
const FS_W=\`precision mediump float;
varying vec3 vWp;varying float vFoam;varying float vDepth;varying vec4 vClip;
uniform float uTime;uniform vec3 uSun;uniform vec3 uCam;uniform vec3 uDeep;uniform vec3 uShal;
uniform vec3 uFog;uniform float uFogD;uniform vec2 uRes;uniform float uPost;
uniform sampler2D uReflTex;uniform float uReflAmt;
\`+GFX_FOG_GLSL+GFX_GRADE_GLSL+\`
float wav(vec2 p){return sin(p.x*3.1+uTime*1.8)*0.5+sin(p.y*4.3-uTime*1.4)*0.35
 +sin((p.x+p.y)*6.7+uTime*2.6)*0.22+sin(length(p)*5.0-uTime*2.0)*0.18;}
void main(){vec2 p=vWp.xz;
 float e=0.14;float h=wav(p);
 float hx=wav(p+vec2(e,0.0))-h;float hz=wav(p+vec2(0.0,e))-h;
 vec3 N=normalize(vec3(-hx*0.8,1.0,-hz*0.8));
 vec3 V=normalize(uCam-vWp);
 float fres=pow(1.0-max(dot(N,V),0.0),2.2);
 vec3 base=mix(uDeep,uShal,clamp(0.35+h*0.32+vFoam*0.5,0.0,1.0));
 vec3 skyRef=mix(vec3(0.22,0.42,0.62),vec3(0.62,0.74,0.84),fres);
 vec3 lit=mix(base,skyRef,0.16+fres*0.5);
 if(uReflAmt>0.001){
  vec2 ruv=vClip.xy/max(vClip.w,0.001)*0.5+0.5;
  ruv+=N.xz*0.045;
  vec3 refl=texture2D(uReflTex,clamp(ruv,0.002,0.998)).rgb;
  lit=mix(lit,refl,uReflAmt*(0.25+fres*0.65));
 }
 vec3 Hv=normalize(uSun+V);
 float glint=pow(max(dot(N,Hv),0.0),110.0);
 float sparkle=smoothstep(0.92,1.0,sin(p.x*23.0+uTime*4.0)*sin(p.y*19.0-uTime*3.4));
 lit+=vec3(1.0,0.9,0.66)*(glint*0.55+sparkle*0.02);
 float foamBand=smoothstep(0.68,0.98,vFoam+sin(uTime*2.2+vWp.x*2.4+vWp.z*3.0)*0.14);
 lit=mix(lit,vec3(0.95,0.98,1.0),foamBand*0.75);
 lit=gfxFog(lit,vWp,vDepth,uCam,uSun,uFog,uFogD);
 lit=lit*(2.51*lit+0.03)/(lit*(2.43*lit+0.59)+0.14);
 lit=pow(max(lit,vec3(0.0)),vec3(0.4545));
 if(uPost<0.5){lit=gfxGrade(lit);
  vec2 uv=gl_FragCoord.xy/uRes-0.5;lit*=1.0-dot(uv,uv)*0.3;}
 gl_FragColor=vec4(lit,0.93);}\`;
const VS_SKY=\`precision mediump float;
attribute vec2 aP;varying vec2 vUv;void main(){vUv=aP*0.5+0.5;gl_Position=vec4(aP,0.999,1.0);}\`;
const FS_SKY=\`precision mediump float;varying vec2 vUv;
uniform vec3 uTop;uniform vec3 uBot;uniform vec3 uSunCol;uniform vec2 uSunPos;uniform float uTime;uniform float uPost;
\`+GFX_GRADE_GLSL+\`
void main(){float h=clamp(vUv.y,0.0,1.0);
 vec3 c=mix(uBot,uTop,pow(h,0.72));
 float d=distance(vUv*vec2(0.62,1.0),uSunPos*vec2(0.62,1.0));
 c+=uSunCol*(exp(-d*9.0)*0.85+exp(-d*3.2)*0.30);
 c+=vec3(1.0,0.95,0.85)*smoothstep(0.035,0.028,d)*1.5;
 float haze=smoothstep(0.42,0.16,h);
 c=mix(c,uBot*1.06,haze*0.55);
 c=c*(2.51*c+0.03)/(c*(2.43*c+0.59)+0.14);
 c=pow(max(c,vec3(0.0)),vec3(0.4545));if(uPost<0.5)c=gfxGrade(c);
 gl_FragColor=vec4(c,1.0);}\`;
const VS_P=\`precision mediump float;
attribute vec4 aSeed;attribute vec3 aCol;
uniform mat4 uVP;uniform float uTime;uniform float uMode;uniform float uPx;uniform vec3 uOrigin;uniform vec3 uCol;
varying vec3 vCol;varying float vA;
void main(){float t=uTime;vec3 p;float a=1.0;float sz=1.0;
 float ph=fract(aSeed.w+t*aSeed.z);
 if(uMode<0.5){ // دخان/بخار صاعد من منبع
  p=uOrigin+vec3(aSeed.x*0.14+ph*ph*1.1+sin(t*1.3+aSeed.w*40.0)*0.08*ph,
   ph*1.9,aSeed.y*0.14+ph*0.35);
  a=(1.0-ph)*0.34;sz=mix(0.5,2.6,ph);
 }else if(uMode<1.5){ // مطر
  p=vec3(mix(-6.5,6.5,aSeed.x),mix(7.5,0.0,ph),mix(-7.0,6.5,aSeed.y));
  p.x+=ph*1.4;a=0.5;sz=0.55;
 }else if(uMode<2.5){ // ثلج
  p=vec3(mix(-6.5,6.5,aSeed.x)+sin(t*0.9+aSeed.w*50.0)*0.35,mix(7.0,0.0,ph),mix(-7.0,6.5,aSeed.y));
  a=0.92;sz=0.8+aSeed.z*0.7;
 }else{ // رمل/غبار منجرف
  p=vec3(mix(-7.5,7.5,ph),0.25+aSeed.y*2.6+sin(t*2.0+aSeed.w*40.0)*0.14,mix(-6.5,6.0,aSeed.x));
  a=0.2;sz=1.1+aSeed.z;
 }
 vCol=aCol*uCol;vA=a;
 vec4 clip=uVP*vec4(p,1.0);gl_Position=clip;
 gl_PointSize=clamp(sz*uPx*7.0/max(clip.w,1.0),1.0,64.0);}\`;
const FS_P=\`precision mediump float;varying vec3 vCol;varying float vA;
void main(){vec2 d=gl_PointCoord-0.5;float r=length(d)*2.0;
 float a=smoothstep(1.0,0.15,r)*vA;if(a<0.004)discard;
 gl_FragColor=vec4(vCol,a);}\`;
function compile(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
 if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.warn('CINE shader',gl.getShaderInfoLog(s));return null}return s}
function program(vs,fs){const p=gl.createProgram();
 const a=compile(gl.VERTEX_SHADER,vs),b=compile(gl.FRAGMENT_SHADER,fs);
 if(!a||!b)return null;gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS)){console.warn('CINE link',gl.getProgramInfoLog(p));return null}
 const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);
 for(let i=0;i<n;i++){const inf=gl.getActiveUniform(p,i);u[inf.name]=gl.getUniformLocation(p,inf.name)}
 const at={},na=gl.getProgramParameter(p,gl.ACTIVE_ATTRIBUTES);
 for(let i=0;i<na;i++){const inf=gl.getActiveAttrib(p,i);at[inf.name]=gl.getAttribLocation(p,inf.name)}
 return{p,u,at}}
function initGL(){
 if(tried)return ok;tried=true;
 glCv=document.getElementById('gl');if(!glCv)return false;
 try{gl=glCv.getContext('webgl',{antialias:true,alpha:false,depth:true,stencil:false,
   powerPreference:'low-power',preserveDrawingBuffer:false})||glCv.getContext('experimental-webgl')}
 catch(e){gl=null}
 if(!gl)return false;
 if(!glCv.dataset.cineBound){glCv.dataset.cineBound='1';
  glCv.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;ok=false;
   postRT=null;reflRT=null;pbrTex=null;rainGeo=null;seedBuf=null;skyBuf=null;
   terrMesh=null;waterMesh=null;staticMesh=null;staticTrans=null;dynBuf=null;dynTransBuf=null;staticSig='';siteKey='';terrQ=-1;
   glCv.style.display='none';console.warn('CINE: WebGL context lost, Canvas2D fallback')});
  glCv.addEventListener('webglcontextrestored',()=>{lost=false;tried=false;ok=false;
   console.info('CINE: WebGL context restored');});
 }
 prog=program(VS,FS);progWater=program(VS_W,FS_W);progSky=program(VS_SKY,FS_SKY);progPts=program(VS_P,FS_P);
 progBright=program(GFX_POST_VS,GFX_BRIGHT_FS);progBlur=program(GFX_POST_VS,GFX_BLUR_FS);
 progComposite=program(GFX_POST_VS,GFX_COMPOSITE_FS);
 progRain=program(GFX_RAIN_VS,GFX_RAIN_FS);progSplash=program(GFX_SPLASH_VS,GFX_SPLASH_FS);
 if(!prog||!progWater||!progSky||!progPts){gl=null;return false}
 pbrTex=gfxMakePBRTextures(gl);
 ok=true;stats.gl=true;return true;
}
function resizeGL(){
 if(!glCv)glCv=document.getElementById('gl');
 if(!glCv)return;
 const dpr=Math.min(window.devicePixelRatio||1,qDPR);
 glCv.width=Math.max(2,Math.round(W*dpr));glCv.height=Math.max(2,Math.round(H*dpr));
 stats.dpr=dpr;
}
window.__cineResize=()=>{if(glCv)resizeGL()};
/* ---------- باني هندسة ---------- */
class Bld{
 constructor(){this.v=[];this.clipY=1e9;this.alpha=1;this.tr=null}
 setTr(x,y,z,s,ry,sy){this.tr={x,y,z,s:s||1,ry:ry||0,sy:sy||s||1}}
 clearTr(){this.tr=null}
 matOf(spec,emis,mat,n){
  if(mat)return mat;
  const sp=spec||0;
  const rough=Math.max(0.08,Math.min(1,0.94-sp*0.72));
  const metal=sp>0.6?Math.min(0.9,(sp-0.6)*2.2):0;
  const ao=0.72+0.28*Math.max(n?n[1]:0,0);
  return[rough,metal,ao,1];
 }
 tri(a,b,c,n,col,spec,sway,emis,mat){
  const m=[spec||0,sway||0,emis||0];const tr=this.tr;const mt=this.matOf(spec,emis,mat,n);
  let nn=n;
  if(tr&&tr.ry){const cs=Math.cos(tr.ry),sn=Math.sin(tr.ry);
   nn=[n[0]*cs+n[2]*sn,n[1],-n[0]*sn+n[2]*cs];}
  for(const p of[a,b,c]){let px=p[0],py=p[1],pz=p[2];
   if(tr){const cs=Math.cos(tr.ry),sn=Math.sin(tr.ry);
    const lx=px*tr.s,lz=pz*tr.s;px=tr.x+lx*cs+lz*sn;pz=tr.z-lx*sn+lz*cs;py=tr.y+py*tr.sy;}
   this.v.push(px,py,pz,nn[0],nn[1],nn[2],col[0],col[1],col[2],this.alpha,m[0],m[1],m[2],mt[0],mt[1],mt[2],mt[3]);}
 }
 triV(a,b,c,na,nb,nc,ca,cb,cc,spec){
  const m=[spec||0,0,0];
  const vs=[[a,na,ca],[b,nb,cb],[c,nc,cc]];
  for(const[pt,n,cl]of vs){const mt=this.matOf(spec,0,[0.96,0,0.8+0.2*Math.max(n[1],0),0.8],n);
   this.v.push(pt[0],pt[1],pt[2],n[0],n[1],n[2],
    cl[0],cl[1],cl[2],this.alpha,m[0],m[1],m[2],mt[0],mt[1],mt[2],mt[3]);}
 }
 quad(a,b,c,d,n,col,spec,sway,emis,mat){this.tri(a,b,c,n,col,spec,sway,emis,mat);this.tri(a,c,d,n,col,spec,sway,emis,mat)}
 /* صندوق: مركز x,z وقاعدة y */
 box(x,y,z,w,h,d,col,o){o=o||{};
  if(y>=this.clipY)return;if(y+h>this.clipY)h=this.clipY-y;if(h<=0.001)return;
  const ry=o.ry||0,cs=Math.cos(ry),sn=Math.sin(ry);
  const P=(dx,dy,dz)=>[x+dx*cs+dz*sn,y+dy,z-dx*sn+dz*cs];
  const N=(dx,dz)=>[dx*cs+dz*sn,0,-dx*sn+dz*cs];
  const x0=-w/2,x1=w/2,z0=-d/2,z1=d/2;
  const top=o.topCol||shade(col,1.14),front=col,side=shade(col,0.8),back=shade(col,0.66);
  this.quad(P(x0,h,z0),P(x1,h,z0),P(x1,h,z1),P(x0,h,z1),[0,1,0],top,o.spec,o.sway,o.emis,o.mat);
  this.quad(P(x0,0,z1),P(x1,0,z1),P(x1,h,z1),P(x0,h,z1),N(0,1),front,o.spec,o.sway,o.emis,o.mat);
  this.quad(P(x1,0,z0),P(x0,0,z0),P(x0,h,z0),P(x1,h,z0),N(0,-1),back,o.spec,o.sway,o.emis,o.mat);
  this.quad(P(x1,0,z1),P(x1,0,z0),P(x1,h,z0),P(x1,h,z1),N(1,0),side,o.spec,o.sway,o.emis,o.mat);
  this.quad(P(x0,0,z0),P(x0,0,z1),P(x0,h,z1),P(x0,h,z0),N(-1,0),shade(col,0.9),o.spec,o.sway,o.emis,o.mat);
 }
 /* أسطوانة/مخروط: r0 قاعدة r1 قمة */
 cyl(x,y,z,r0,r1,h,col,o){o=o||{};const seg=Math.max(5,Math.round((o.seg||10)*GFX_Q.prof().lod));
  if(y>=this.clipY)return;let hh=h;if(y+h>this.clipY){const f=(this.clipY-y)/h;r1=r0+(r1-r0)*f;hh=h*f}
  if(hh<=0.001)return;
  for(let i=0;i<seg;i++){const a0=i/seg*Math.PI*2,a1=(i+1)/seg*Math.PI*2;
   const c0=Math.cos(a0),s0=Math.sin(a0),c1=Math.cos(a1),s1=Math.sin(a1);
   const n=[(c0+c1)/2,0,(s0+s1)/2],nl=Math.hypot(n[0],n[2])||1;n[0]/=nl;n[2]/=nl;
   const cc=shade(col,0.82+0.18*Math.max(0,n[2]));
   this.quad([x+c0*r0,y,z+s0*r0],[x+c1*r0,y,z+s1*r0],[x+c1*r1,y+hh,z+s1*r1],[x+c0*r1,y+hh,z+s0*r1],
     n,cc,o.spec,o.sway,o.emis,o.mat);
   if(r1>0.01&&!o.open)this.tri([x,y+hh,z],[x+c1*r1,y+hh,z+s1*r1],[x+c0*r1,y+hh,z+s0*r1],
     [0,1,0],shade(col,1.12),o.spec,o.sway,o.emis,o.mat);
  }
 }
 sphere(x,y,z,r,col,o){o=o||{};if(y-r>=this.clipY)return;
  const seg=Math.max(5,Math.round((o.seg||10)*GFX_Q.prof().lod)),rings=Math.max(4,Math.round((o.rings||7)*GFX_Q.prof().lod)),sy=o.sy||1;
  for(let j=0;j<rings;j++){const p0=j/rings*Math.PI,p1=(j+1)/rings*Math.PI;
   if(o.hemi&&p0>Math.PI/2)break;
   for(let i=0;i<seg;i++){const a0=i/seg*Math.PI*2,a1=(i+1)/seg*Math.PI*2;
    const P=(a,p)=>[x+Math.sin(p)*Math.cos(a)*r,y+Math.cos(p)*r*sy,z+Math.sin(p)*Math.sin(a)*r];
    const N=(a,p)=>{const n=[Math.sin(p)*Math.cos(a),Math.cos(p)/sy,Math.sin(p)*Math.sin(a)];
     const l=Math.hypot(...n)||1;return n.map(v=>v/l)};
    const a=P(a0,p0),b=P(a1,p0),c=P(a1,p1),d=P(a0,p1);
    const nm=N((a0+a1)/2,(p0+p1)/2);
    const cc=shade(col,0.8+0.25*Math.max(0,nm[2]));
    this.quad(a,b,c,d,nm,cc,o.spec,o.sway,o.emis,o.mat);}}
 }
 /* سقف جملوني: القمة على محور x */
 gable(x,y,z,w,h,d,col,o){o=o||{};if(y>=this.clipY)return;
  const x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2;
  const nF=[0,d/2,h],nl=Math.hypot(nF[1],nF[2]);nF[1]/=nl;nF[2]/=nl;
  const nB=[0,nF[1],-nF[2]];
  this.quad([x0,y,z1],[x1,y,z1],[x1,y+h,z],[x0,y+h,z],nF,col,o.spec,o.sway,o.emis,o.mat);
  this.quad([x1,y,z0],[x0,y,z0],[x0,y+h,z],[x1,y+h,z],nB,shade(col,0.72),o.spec,o.sway,o.emis,o.mat);
  this.tri([x0,y,z0],[x0,y,z1],[x0,y+h,z],[-1,0,0],o.gableCol||shade(col,0.88),o.spec,o.sway,o.emis,o.mat);
  this.tri([x1,y,z1],[x1,y,z0],[x1,y+h,z],[1,0,0],o.gableCol||shade(col,0.8),o.spec,o.sway,o.emis,o.mat);
 }
 pyramid(x,y,z,w,h,d,col,o){o=o||{};if(y>=this.clipY)return;
  const x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2,ap=[x,y+h,z];
  const faces=[[[x0,y,z1],[x1,y,z1],col],[[x1,y,z0],[x0,y,z0],shade(col,0.68)],
   [[x1,y,z1],[x1,y,z0],shade(col,0.8)],[[x0,y,z0],[x0,y,z1],shade(col,0.9)]];
  for(const[a,b,c]of faces){
   const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[ap[0]-a[0],ap[1]-a[1],ap[2]-a[2]];
   let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
   const l=Math.hypot(...n)||1;n=n.map(q=>q/l);
   this.tri(a,b,ap,n,c,o.spec,o.sway,o.emis,o.mat);}
 }
 disc(x,y,z,r,col,o){o=o||{};const seg=Math.max(8,Math.round((o.seg||18)*GFX_Q.prof().lod));
  for(let i=0;i<seg;i++){const a0=i/seg*Math.PI*2,a1=(i+1)/seg*Math.PI*2;
   this.tri([x,y,z],[x+Math.cos(a1)*r,y,z+Math.sin(a1)*r*(o.squash||1)],
     [x+Math.cos(a0)*r,y,z+Math.sin(a0)*r*(o.squash||1)],[0,1,0],col,o.spec,o.sway,o.emis,o.mat);}}
 discZ(x,y,z,r,col,o){o=o||{};const seg=Math.max(8,Math.round((o.seg||18)*GFX_Q.prof().lod));
  for(let i=0;i<seg;i++){const a0=i/seg*Math.PI*2,a1=(i+1)/seg*Math.PI*2;
   this.tri([x,y,z],[x+Math.cos(a0)*r,y+Math.sin(a0)*r,z],
     [x+Math.cos(a1)*r,y+Math.sin(a1)*r,z],[0,0,1],col,o.spec,o.sway,o.emis,o.mat);}}
 ring(x,y,z,r0,r1,col,o){o=o||{};const seg=Math.max(10,Math.round((o.seg||28)*GFX_Q.prof().lod));
  for(let i=0;i<seg;i++){if(o.dash&&i%2)continue;
   const a0=i/seg*Math.PI*2,a1=(i+1)/seg*Math.PI*2;
   this.quad([x+Math.cos(a0)*r0,y,z+Math.sin(a0)*r0],[x+Math.cos(a1)*r0,y,z+Math.sin(a1)*r0],
     [x+Math.cos(a1)*r1,y,z+Math.sin(a1)*r1],[x+Math.cos(a0)*r1,y,z+Math.sin(a0)*r1],
     [0,1,0],col,o.spec,o.sway,o.emis,o.mat);}}
}
function upload(bld){
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 const arr=new Float32Array(bld.v);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);
 return{buf,count:arr.length/17};
}
function setGfxUniforms(P){
 const g=GFX_GRADES[gradeName]||GFX_GRADES.day;
 if(P.u.uPost!==undefined)gl.uniform1f(P.u.uPost,postOn?1:0);
 if(P.u.uExposure!==undefined)gl.uniform1f(P.u.uExposure,g.exp);
 if(P.u.uFogVol!==undefined)gl.uniform1f(P.u.uFogVol,0); // تجربة Kenney: بلا ضباب
 if(P.u.uTimeF!==undefined)gl.uniform1f(P.u.uTimeF,(lastRenderT/1000)%3600);
 if(P.u.uLift){gl.uniform3fv(P.u.uLift,g.lift);gl.uniform3fv(P.u.uGain,g.gain);
  gl.uniform1f(P.u.uSat,g.sat);gl.uniform1f(P.u.uTemp,g.temp);gl.uniform1f(P.u.uGradeAmt,1);}
 if(P.u.uAlb&&pbrTex){
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,pbrTex.alb);gl.uniform1i(P.u.uAlb,0);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,pbrTex.nor);gl.uniform1i(P.u.uNor,1);
  gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,pbrTex.rma);gl.uniform1i(P.u.uRma,2);
  gl.activeTexture(gl.TEXTURE0);
 }
}
function drawMesh(mesh,alpha){
 if(!mesh||!mesh.count)return;
 const P=prog;gl.useProgram(P.p);
 gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buf);
 const S=17*4;
 const bind=(name,size,off)=>{const l=P.at[name];if(l===undefined||l<0)return;
  gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,size,gl.FLOAT,false,S,off)};
 bind('aPos',3,0);bind('aNor',3,12);bind('aCol',4,24);bind('aMisc',3,40);bind('aMat',4,52);
 gl.uniformMatrix4fv(P.u.uVP,false,VP);
 gl.uniform1f(P.u.uTime,(lastRenderT/1000)%3600);gl.uniform1f(P.u.uWind,windAmp);
 gl.uniform3fv(P.u.uSun,SUN);gl.uniform3fv(P.u.uCam,camPos);
 gl.uniform3fv(P.u.uFog,fogCol);gl.uniform1f(P.u.uFogD,0); // بلا ضباب في التجربة
 gl.uniform1f(P.u.uAlpha,alpha===undefined?1:alpha);
 gl.uniform3fv(P.u.uSkyAmb,skyAmb);gl.uniform3fv(P.u.uGndAmb,gndAmb);
 gl.uniform2f(P.u.uRes,glCv.width,glCv.height);
 setGfxUniforms(P);
 gl.drawArrays(gl.TRIANGLES,0,mesh.count);
 stats.tris+=mesh.count/3;stats.draws++;
}
let windAmp=1,fogCol=[0.55,0.68,0.8],skyAmb=[0.34,0.42,0.52],gndAmb=[0.3,0.28,0.2];
/* ---------- تضاريس ---------- */
function hash2(x,y){let h=Math.sin(x*127.1+y*311.7)*43758.5453;return h-Math.floor(h)}
function vnoise(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;
 const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
 return lerp(lerp(hash2(xi,yi),hash2(xi+1,yi),u),lerp(hash2(xi,yi+1),hash2(xi+1,yi+1),u),v)}
function fbm(x,y){return vnoise(x,y)*0.55+vnoise(x*2.1+9,y*2.1+3)*0.3+vnoise(x*4.3+21,y*4.3+7)*0.15}
const sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
let siteKey='',terrSeed=0;
const AMP={delta:.16,desert:.34,highland:.6,island:.3,savanna:.22,steppe:.2,rainforest:.34,monsoon:.16,taiga:.4,andes:.62};
function terrH(x,z){
 const st=site(),bm=st.biome,sd=terrSeed;
 let h=(fbm(x*0.42+sd,z*0.42+sd*0.7)-0.5)*2*(AMP[bm]||0.25);
 if(bm==='desert')h+=Math.sin(x*1.15+z*0.62+sd)*0.09;
 if(bm==='highland'||bm==='andes')h=Math.round(h*4)/4*0.85+h*0.15; // مدرجات
 const dEdge=Math.max(Math.abs(x)-4.5,Math.abs(z)-7.1);
 const flat=0.14+0.86*sstep(0,2.6,dEdge);
 h*=flat;h+=(fbm(x*0.9+sd+40,z*0.9)-0.5)*0.07*flat;
 // جبال خلفية وجانبية
 const back=sstep(-7.4,-12.5,z);
 const mAmp=(bm==='highland'||bm==='andes')?2.9:bm==='taiga'?2.2:bm==='rainforest'?1.7:bm==='desert'?1.15:1.55;
 h+=back*back*mAmp*(0.55+fbm(x*0.55+sd+80,sd)*0.9);
 const side=sstep(5.6,9,Math.abs(x));
 if(st.type!=='island')h+=side*side*1.1*(0.5+fbm(z*0.5+sd,sd+9));
 // قناة النهر
 const ty=st.type;
 if(ty==='river'||ty==='highland'||ty==='savanna'||ty==='plain'){
  const gy=z/cam.zs+5.5,cx=(riverCenter(gy)-4)*cam.xs;
  const hw=ty==='river'?0.78:ty==='highland'?0.5:ty==='savanna'?0.62:0.44;
  h=lerp(-0.34,h,sstep(hw,hw+0.55,Math.abs(x-cx)));
 }
 if(ty==='plain'){const lx=(7.6-4)*cam.xs,lz=(1-5.5)*cam.zs;
  const d=Math.hypot(x-lx,(z-lz)*0.8);h=lerp(-0.36,h,sstep(1.05,1.7,d));}
 if(ty==='coast')h=lerp(h,-0.62,sstep(4.55,6.6,z));
 if(ty==='island'){
  const dOut=Math.max(Math.abs(x)-4.15,z-5.35,-6.9-z);
  h+=0.1*(1-sstep(-0.4,0.6,dOut));
  h=lerp(h,-0.66,sstep(-0.2,1.15,dOut));
 }
 return h;
}
const WATER_Y=-0.15;
const kenneyReadyType=t=>!!(window.__KENNEY&&window.__KENNEY.isReady&&window.__KENNEY.isReady(t));
function terrColor(x,z,h,slope){
 const st=site(),pal=st.pal,bm=st.biome,sd=terrSeed;
 let c=mixc(col(pal.grass),col(pal.grass2),fbm(x*0.8+sd+5,z*0.8));
 const patch=fbm(x*0.33+sd+60,z*0.33+11);
 if(bm==='monsoon'&&patch>0.58)c=mixc(c,col('#7fb8a8'),0.55);       // حقول مغمورة
 else if(bm!=='desert'&&bm!=='taiga'&&patch>0.6)c=mixc(c,col(pal.field),0.5);
 if(bm==='rainforest')c=mixc(c,col('#1e5c34'),fbm(x*1.4,z*1.4)*0.55);
 if(bm==='desert')c=mixc(col('#dcb877'),col('#c49a54'),fbm(x*0.7+sd,z*0.7));
 if(bm==='taiga')c=mixc(c,col('#e8f0f2'),sstep(0.05,0.75,h)*0.85);
 const rock=mixc(col('#7d7468'),col('#5d564c'),fbm(x*1.2,z*1.2));
 c=mixc(c,rock,sstep(0.32,0.75,slope));
 if((bm==='andes'||bm==='highland'||bm==='taiga')&&h>1.55)c=mixc(c,col('#f4f8fa'),sstep(1.55,2.5,h));
 if(h<0.01&&(st.type==='coast'||st.type==='island'||st.type==='river'))
  c=mixc(col('#e6d29e'),c,sstep(-0.06,0.07,h));
 if(h<WATER_Y)c=mixc(col('#3d7a72'),col('#cbb98a'),sstep(-0.65,-0.12,h));
 return c;
}
function buildTerrain(){
 const b=new Bld(),nx=GFX_Q.prof().terrain,nz=Math.round(GFX_Q.prof().terrain*1.05),x0=-9.5,x1=9.5,z0=-13.5,z1=10.5;
 const P=[],N=[],C=[];
 for(let j=0;j<=nz;j++){P.push([]);N.push([]);C.push([]);
  for(let i=0;i<=nx;i++){
   const x=lerp(x0,x1,i/nx),z=lerp(z0,z1,j/nz),h=terrH(x,z);
   const e=0.22;
   const hx=terrH(x+e,z)-terrH(x-e,z),hz=terrH(x,z+e)-terrH(x,z-e);
   let n=[-hx/(2*e),1,-hz/(2*e)];const l=Math.hypot(...n);n=n.map(v=>v/l);
   const slope=clamp(Math.hypot(hx,hz)/(2*e),0,1.4);
   P[j].push([x,h,z]);N[j].push(n);C[j].push(terrColor(x,z,h,slope));
  }}
 const monsoon=site().biome==='monsoon';
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
  const spec=monsoon?0.3:0.02;
  b.triV(P[j][i],P[j][i+1],P[j+1][i+1],N[j][i],N[j][i+1],N[j+1][i+1],
    C[j][i],C[j][i+1],C[j+1][i+1],spec);
  b.triV(P[j][i],P[j+1][i+1],P[j+1][i],N[j][i],N[j+1][i+1],N[j+1][i],
    C[j][i],C[j+1][i+1],C[j+1][i],spec);
 }
 return upload(b);
}
function buildWater(){
 const st=site(),verts=[];
 const push=(x,z,foam)=>verts.push(x,WATER_Y,z,foam);
 const strip=(pts)=>{for(let i=0;i<pts.length-1;i++)for(let k=0;k<3;k++){
  const a=pts[i][k],b2=pts[i][k+1],c=pts[i+1][k+1],d=pts[i+1][k];
  push(...a);push(...b2);push(...c);push(...a);push(...c);push(...d);}};
 const ribbon=(centerFn,hw,zA,zB)=>{
  const pts=[];for(let z=zA;z<=zB+0.01;z+=0.55){const cx=centerFn(z);
   pts.push([[cx-hw,z,1],[cx-hw*0.45,z,0.12],[cx+hw*0.45,z,0.12],[cx+hw,z,1]]);}
  strip(pts);};
 const ty=st.type;
 if(ty==='river'||ty==='highland'||ty==='savanna'||ty==='plain'){
  const hw=ty==='river'?0.82:ty==='highland'?0.54:ty==='savanna'?0.66:0.48;
  ribbon(z=>(riverCenter(z/cam.zs+5.5)-4)*cam.xs,hw,-10,9.5);
 }
 if(ty==='plain'){const lx=(7.6-4)*cam.xs,lz=(1-5.5)*cam.zs;
  for(let i=0;i<22;i++){const a0=i/22*Math.PI*2,a1=(i+1)/22*Math.PI*2;
   push(lx,lz,0.05);push(lx+Math.cos(a1)*1.28,lz+Math.sin(a1)*1.55,1);
   push(lx+Math.cos(a0)*1.28,lz+Math.sin(a0)*1.55,1);}}
 if(ty==='coast'){
  const pts=[];for(let x=-9.5;x<=9.5;x+=0.8){
   const shore=4.95+Math.sin(x*0.65+terrSeed)*0.22;
   pts.push([[x,shore,1],[x,shore+1.1,0.35],[x,shore+2.6,0.05],[x,10.5,0]]);}
  // strip expects rows along path; transpose usage: build manually
  for(let i=0;i<pts.length-1;i++)for(let k=0;k<3;k++){
   const a=pts[i][k],b2=pts[i+1][k],c=pts[i+1][k+1],d=pts[i][k+1];
   push(...a);push(...b2);push(...c);push(...a);push(...c);push(...d);}
 }
 if(ty==='island'){
  const nx=34,nz=38;
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
   const xa=lerp(-9.5,9.5,i/nx),xb=lerp(-9.5,9.5,(i+1)/nx);
   const za=lerp(-13,10.5,j/nz),zb=lerp(-13,10.5,(j+1)/nz);
   const foam=(x,z)=>{const d=Math.max(Math.abs(x)-4.15,z-5.35,-6.9-z);
    return clamp(1-Math.abs(d+0.25)/0.95,0,1)};
   push(xa,za,foam(xa,za));push(xb,za,foam(xb,za));push(xb,zb,foam(xb,zb));
   push(xa,za,foam(xa,za));push(xb,zb,foam(xb,zb));push(xa,zb,foam(xa,zb));
  }
 }
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 const arr=new Float32Array(verts);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);
 return{buf,count:arr.length/4};
}
function drawWater(mesh,t){
 if(!mesh||!mesh.count)return;const P=progWater;gl.useProgram(P.p);
 gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buf);
 const bind=(name,size,off)=>{const l=P.at[name];if(l===undefined||l<0)return;
  gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,size,gl.FLOAT,false,16,off)};
 bind('aPos',3,0);bind('aFoam',1,12);
 gl.uniformMatrix4fv(P.u.uVP,false,VP);gl.uniform1f(P.u.uTime,(t/1000)%3600);
 gl.uniform3fv(P.u.uSun,SUN);gl.uniform3fv(P.u.uCam,camPos);
 gl.uniform3fv(P.u.uDeep,shade(col(site().pal.water),0.55));
 gl.uniform3fv(P.u.uShal,mixc(col(site().pal.water),col('#7fc4de'),0.42));
 gl.uniform3fv(P.u.uFog,fogCol);gl.uniform1f(P.u.uFogD,0); // بلا ضباب في التجربة
 gl.uniform2f(P.u.uRes,glCv.width,glCv.height);
 setGfxUniforms(P);
 gl.uniform1f(P.u.uReflAmt,reflRT?reflAmt:0);
 if(reflRT){gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,reflRT.tex);
  gl.uniform1i(P.u.uReflTex,3);gl.activeTexture(gl.TEXTURE0);}
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 gl.depthMask(false);gl.drawArrays(gl.TRIANGLES,0,mesh.count);
 gl.depthMask(true);gl.disable(gl.BLEND);
 stats.tris+=mesh.count/3;stats.draws++;
}
/* ---------- مساعدات بناء ---------- */
const GOLD=()=>col('#d4af37'),CREAM=()=>col('#f2e6c8'),WHITE=()=>col('#f7f9fa');
function windows(b,x,y,z,n,sp,w,h,seed){
 for(let i=0;i<n;i++){const wx=x+(i-(n-1)/2)*sp;
  const lit=hash2(seed+i*3.7,seed*1.3)>0.42;
  b.box(wx,y,z,w,h,0.025,lit?col('#ffd98a'):col('#9fd0e8'),
    {spec:lit?0.15:0.85,emis:lit?0.5:0.06,mat:[0.12,0,1,2]});}
}
function door(b,x,y,z,w,h,c){b.box(x,y,z,w,h,0.045,c||col('#4a3220'),{});
 b.box(x,y+h,z,w+0.07,0.055,0.06,col('#b89b62'),{spec:0.3});
 b.sphere(x+w*0.3,y+h*0.48,z+0.035,0.022,GOLD(),{seg:7,rings:5,spec:0.8});}
function columns(b,x,y,z,n,sp,h,r,c){
 for(let i=0;i<n;i++){const cx=x+(i-(n-1)/2)*sp;
  b.cyl(cx,y,z,r,r*0.88,h,c||CREAM(),{seg:8});
  b.box(cx,y+h,z,r*2.7,0.045,r*2.7,GOLD(),{spec:0.5});
  b.box(cx,y,z,r*2.7,0.04,r*2.7,shade(c||CREAM(),0.85),{});}
}
function steps(b,x,y,z,w,n,c){for(let i=0;i<n;i++)
 b.box(x,y+i*0.045,z+0.16*(n-i),w-i*0.09,0.045,0.34,c||col('#d8c9a4'),{});}
let flagSpots=[],turbineSpots=[],craneSpots=[],smokeSpots=[],animSpots=[];
function flagPole(b,x,y,z,h,c){b.cyl(x,y,z,0.018,0.014,h,col('#6b5232'),{seg:6});
 b.sphere(x,y+h+0.03,z,0.035,GOLD(),{seg:8,rings:5,spec:0.7});
 flagSpots.push({x:(b.tr?b.tr.x+x*b.tr.s:x),y:(b.tr?b.tr.y+(y+h)*b.tr.sy:y+h),
  z:(b.tr?b.tr.z+z*b.tr.s:z),col:c,s:b.tr?b.tr.s:1});}
function person(b,x,y,z,c,ph,hat){
 b.box(x-0.035,y,z,0.05,0.16,0.05,col('#3a3f4a'),{});
 b.box(x+0.035,y,z,0.05,0.16,0.05,col('#3a3f4a'),{});
 b.cyl(x,y+0.15,z,0.075,0.06,0.2,c,{seg:8});
 b.sphere(x,y+0.44,z,0.075,col('#e8b98d'),{seg:8,rings:6});
 if(hat)b.cyl(x,y+0.5,z,0.085,0.085,0.045,hat,{seg:8});
 else b.sphere(x,y+0.475,z,0.078,col('#33241a'),{seg:8,rings:4,hemi:false,sy:0.62});
}
function shadowBlob(tb,x,y,z,r){tb.alpha=0.3;
 tb.disc(x+0.13,y+0.025,z+0.09,r,col('#10181f'),{seg:14,squash:0.72});tb.alpha=1;}
/* ---------- أشجار حسب البيئة ---------- */
function tree(b,tb,x,z,s,kind,seed){
 const y=Math.max(terrH(x,z),-0.05);shadowBlob(tb,x,y,z,0.3*s);
 b.setTr(x,y,z,s);
 const sway=0.7+hash2(seed,3)*0.6;
 const trunk=col('#6e4f30'),leaf=col('#2f7d3e'),leaf2=col('#3f9a4e');
 if(kind==='palm'){
  let px=0,py=0;for(let i=0;i<4;i++){b.cyl(px,py,0,0.055-i*0.008,0.048-i*0.008,0.3,trunk,{seg:7});
   px+=0.07;py+=0.28;}
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2+seed;
   const dx=Math.cos(a),dz=Math.sin(a),qx=-dz,qz=dx;
   const mx=px+dx*0.3,mz=dz*0.3,tx2=px+dx*0.58,tz2=dz*0.58;
   b.quad([px,py+0.06,0],[mx+qx*0.09,py+0.17,mz+qz*0.09],
     [tx2,py-0.1,tz2],[mx-qx*0.09,py+0.17,mz-qz*0.09],
     [0,1,0],i%2?leaf:leaf2,0.05,sway);
   b.quad([px,py+0.05,0],[mx-qx*0.07,py+0.1,mz-qz*0.07],
     [tx2,py-0.13,tz2],[mx+qx*0.07,py+0.1,mz+qz*0.07],
     [0,1,0],shade(leaf,0.78),0.05,sway);}
  b.sphere(px,py+0.02,0,0.09,col('#7a5326'),{seg:7,rings:5});
 }else if(kind==='acacia'){
  b.cyl(0,0,0,0.06,0.04,0.5,trunk,{seg:7});
  b.cyl(-0.14,0.42,0,0.035,0.02,0.34,trunk,{seg:6});
  b.cyl(0.15,0.42,0.05,0.035,0.02,0.34,trunk,{seg:6});
  b.sphere(0,0.86,0,0.52,col('#7d9440'),{seg:10,rings:6,sy:0.34,sway});
  b.sphere(-0.3,0.78,0.12,0.34,col('#8aa64a'),{seg:9,rings:5,sy:0.36,sway});
  b.sphere(0.32,0.8,-0.1,0.36,col('#6f8a38'),{seg:9,rings:5,sy:0.36,sway});
 }else if(kind==='pine'){
  b.cyl(0,0,0,0.055,0.04,0.3,trunk,{seg:7});
  const snow=site().biome==='taiga';
  [[0.42,0.18],[0.33,0.52],[0.23,0.84]].forEach(([r,yy],i)=>{
   b.cyl(0,yy,0,r,0.02,0.52,col(['#26543e','#2e6448','#377552'][i]),{seg:9,sway:sway*0.4});
   if(snow)b.cyl(0,yy+0.3,0,r*0.55,0.02,0.24,col('#eef4f6'),{seg:9,sway:sway*0.4});});
 }else if(kind==='bamboo'){
  for(let i=-2;i<=2;i++){const bx=i*0.11,bh=1.05-Math.abs(i)*0.13;
   b.cyl(bx,0,(i%2)*0.07,0.028,0.02,bh,col('#4e9a4a'),{seg:6,sway});
   b.sphere(bx,bh+0.06,(i%2)*0.07,0.15,leaf2,{seg:7,rings:5,sy:0.7,sway});}
 }else if(kind==='canopy'){
  b.cyl(0,0,0,0.09,0.06,0.62,trunk,{seg:8});
  b.sphere(0,1.0,0,0.55,col('#256b3a'),{seg:10,rings:7,sy:0.82,sway});
  b.sphere(-0.38,0.8,0.14,0.38,leaf,{seg:9,rings:6,sy:0.8,sway});
  b.sphere(0.4,0.84,-0.1,0.4,leaf2,{seg:9,rings:6,sy:0.8,sway});
  b.sphere(0.05,1.28,0.05,0.36,col('#3a9a54'),{seg:9,rings:6,sy:0.75,sway});
 }else if(kind==='cactus'){
  const g=col('#3a7d4a');
  b.cyl(0,0,0,0.13,0.12,0.95,g,{seg:9});
  b.sphere(0,0.97,0,0.12,g,{seg:9,rings:5,sy:0.6});
  b.box(-0.24,0.42,0,0.24,0.11,0.11,g,{});b.cyl(-0.32,0.42,0,0.085,0.08,0.42,g,{seg:8});
  b.box(0.24,0.55,0,0.24,0.11,0.11,g,{});b.cyl(0.32,0.55,0,0.085,0.08,0.5,g,{seg:8});
  b.sphere(0,1.08,0,0.06,col('#e86a92'),{seg:7,rings:5,emis:0.25});
 }else{ // birch
  b.cyl(0,0,0,0.045,0.035,0.78,col('#e8e2d2'),{seg:7});
  [0.2,0.42,0.62].forEach(yy=>b.cyl(0,yy,0,0.048,0.048,0.045,col('#3a3a3a'),{seg:7}));
  b.sphere(0,1.05,0,0.44,col('#6a9a4a'),{seg:10,rings:7,sy:0.9,sway});
  b.sphere(-0.3,0.88,0.1,0.3,col('#7cab54'),{seg:9,rings:6,sy:0.85,sway});
  b.sphere(0.3,0.9,-0.08,0.32,col('#5d8c40'),{seg:9,rings:6,sy:0.85,sway});
 }
 b.clearTr();
}
function rock(b,x,z,s,seed){const y=Math.max(terrH(x,z),-0.05);
 b.setTr(x,y,z,s,seed*3);
 b.sphere(0,0.08,0,0.3,col('#8d949c'),{seg:7,rings:5,sy:0.62});
 b.sphere(0.16,0.05,0.1,0.19,col('#7a828a'),{seg:6,rings:4,sy:0.6});
 b.clearTr();}
function house(b,tb,h,i){
 const[x,z]=cellW(h.gx+h.ox,h.gy);const y=Math.max(terrH(x,z),-0.04);
 shadowBlob(tb,x,y,z,0.34);
 b.setTr(x,y,z,0.62);
 const wall=col(h.c),roof=col(h.roof),bt=site().biome;
 b.box(0,0,0,0.72,0.46,0.6,wall,{});
 b.box(0.37,0,0,0.03,0.46,0.6,shade(wall,0.82),{});
 if(bt==='desert'){b.sphere(0,0.46,0,0.34,roof,{seg:11,rings:6,hemi:true,sy:0.62});
  b.sphere(0,0.68,0,0.045,GOLD(),{seg:7,rings:5,spec:0.7});}
 else if(bt==='taiga'){b.gable(0,0.46,0,0.86,0.42,0.74,roof,{gableCol:wall});
  b.gable(0,0.62,0,0.5,0.26,0.76,col('#eef4f6'),{gableCol:col('#eef4f6')});}
 else if(bt==='island'||bt==='rainforest'){b.gable(0,0.44,0,0.94,0.36,0.8,roof,{gableCol:wall});}
 else if(bt==='delta'||bt==='monsoon'){b.box(0,0.46,0,0.8,0.09,0.68,roof,{});
  b.box(-0.24,0.55,-0.12,0.24,0.16,0.24,shade(wall,0.9),{});}
 else b.gable(0,0.46,0,0.84,0.34,0.72,roof,{gableCol:wall});
 door(b,0,0,0.31,0.17,0.3);
 windows(b,-0.22,0.2,0.31,1,0,0.13,0.15,i+3);
 windows(b,0.22,0.2,0.31,1,0,0.13,0.15,i+9);
 if(i%4===0){b.box(0.24,0.55,-0.14,0.11,0.3,0.11,col('#9a6a52'),{});
  smokeSpots.push({x:x+0.15,y:y+0.56,z:z-0.09,steam:false,small:true});}
 b.clearTr();
}
/* ---------- مبانٍ مجسمة مفصلة ---------- */
function building3D(b,tb,type,lvl,seed){
 const bm=biome(),accent=col(bm.accent);
 const wall=col(bm.wall[seed%3]),roofC=col(bm.roof[seed%3]);
 const ex=(lvl-1)*0.22;
 if(type==='palace'){
  b.box(0,0,0.05,1.15,0.1,0.95,col('#d8c9a4'),{});            // منصة
  steps(b,0,0.02,0.42,0.62,3);
  b.box(0,0.1,-0.05,0.98,0.62+ex,0.72,col('#eadfc2'),{});    // جسم
  b.box(-0.58,0.1,-0.02,0.3,0.46+ex*0.6,0.62,col('#e2d2ae'),{});
  b.box(0.58,0.1,-0.02,0.3,0.46+ex*0.6,0.62,col('#e2d2ae'),{});
  b.box(0,0.72+ex,-0.05,1.06,0.09,0.8,col('#b89b62'),{spec:0.35}); // إفريز
  b.box(-0.58,0.56+ex*0.6,-0.02,0.36,0.07,0.68,col('#b89b62'),{});
  b.box(0.58,0.56+ex*0.6,-0.02,0.36,0.07,0.68,col('#b89b62'),{});
  b.cyl(0,0.8+ex,-0.05,0.34,0.38,0.14,col('#d8c9a4'),{seg:14});   // قاعدة قبة
  b.sphere(0,0.92+ex,-0.05,0.36,accent,{seg:16,rings:9,hemi:true,sy:1.05,spec:0.45});
  b.cyl(0,1.3+ex,-0.05,0.035,0.02,0.16,GOLD(),{seg:8,spec:0.8});
  b.sphere(0,1.42+ex,-0.05,0.055,GOLD(),{seg:9,rings:6,spec:0.9,emis:0.3});
  flagPole(b,0,1.34+ex,-0.05,0.42,col('#c0392b'));
  columns(b,0,0.1,0.36,6,0.17,0.6+ex,0.038);
  door(b,0,0.1,0.32,0.24,0.42,col('#4a2f1c'));
  b.box(0,0.1,0.5,0.3,0.025,0.42,col('#a4262c'),{});          // سجادة
  windows(b,-0.58,0.34,0.3,1,0,0.14,0.2,seed+1);
  windows(b,0.58,0.34,0.3,1,0,0.14,0.2,seed+2);
  windows(b,0,0.58+ex*0.7,0.32,3,0.3,0.13,0.16,seed+3);
  if(lvl>=2){[-0.58,0.58].forEach(dx=>{
   b.sphere(dx,0.62+ex*0.6,-0.02,0.19,accent,{seg:12,rings:7,hemi:true,spec:0.4});
   b.sphere(dx,0.83+ex*0.6,-0.02,0.04,GOLD(),{seg:8,rings:5,spec:0.8});});}
  if(lvl>=3){b.ring(0,0.12,0.05,0.72,0.8,GOLD(),{seg:26,spec:0.6,emis:0.15});}
  person(b,-0.42,0.1,0.48,col('#7a1f1f'),0,col('#222222'));
  person(b,0.42,0.1,0.48,col('#7a1f1f'),0,col('#222222'));
 }else if(type==='treasury'){
  b.box(0,0,0,1.05,0.09,0.9,col('#c9ccd0'),{});
  steps(b,0,0.01,0.38,0.7,3,col('#c9ccd0'));
  b.box(0,0.09,-0.04,0.92,0.56+ex,0.68,col('#e3e7ea'),{});
  b.box(0,0.65+ex,-0.04,1.0,0.08,0.76,col('#aeb6bc'),{});
  b.gable(0,0.72+ex,-0.04,1.04,0.3,0.8,col('#8c6d1f'),{gableCol:col('#e3e7ea'),spec:0.3});
  b.discZ(0,0.9+ex,0.37,0.14,GOLD(),{seg:18,spec:0.85,emis:0.22});
  b.discZ(0,0.9+ex,0.385,0.09,col('#b8860b'),{seg:14,spec:0.8});
  columns(b,0,0.09,0.34,5,0.2,0.54+ex,0.04,col('#f4f1e4'));
  // باب خزنة دائري
  b.discZ(0,0.34,0.315,0.2,col('#5d6d7e'),{seg:20,spec:0.6});
  b.discZ(0,0.34,0.335,0.145,col('#7d8d9e'),{seg:18,spec:0.7});
  b.discZ(0,0.34,0.35,0.1,GOLD(),{seg:16,spec:0.85,emis:0.12});
  b.sphere(0,0.34,0.4,0.055,GOLD(),{seg:9,rings:6,spec:0.9,emis:0.2});
  [-0.38,0.38].forEach(dx=>{b.sphere(dx,0.1,0.42,0.13,col('#c9a227'),{seg:10,rings:7,sy:0.82,spec:0.55});
   b.cyl(dx,0.2,0.42,0.05,0.065,0.09,col('#8c6d1f'),{seg:8});});
  windows(b,0,0.52+ex*0.6,0.31,3,0.3,0.12,0.14,seed+5);
  if(lvl>=2)b.box(0,1.02+ex,-0.04,0.34,0.1,0.3,GOLD(),{spec:0.7,emis:0.12});
 }else if(type==='school'){
  b.box(0,0,-0.02,0.96,0.54+ex,0.7,wall,{});
  b.box(0,0.54+ex,-0.02,1.02,0.07,0.76,col('#c9a86a'),{});
  b.gable(0,0.6+ex,-0.02,1.06,0.32,0.82,roofC,{gableCol:wall});
  b.box(0,0.78+ex,-0.02,0.3,0.42,0.3,wall,{});               // برج جرس
  b.pyramid(0,1.2+ex,-0.02,0.42,0.3,0.42,col('#7a3b2e'),{});
  b.discZ(0,1.02+ex,0.16,0.115,WHITE(),{seg:18,spec:0.4}); // ساعة
  b.discZ(0,1.02+ex,0.165,0.13,col('#5d4028'),{seg:18});
  b.discZ(0,1.02+ex,0.175,0.105,WHITE(),{seg:18,spec:0.4});
  b.box(0,1.02+ex,0.185,0.018,0.085,0.015,col('#22303c'),{});
  b.box(0.032,1.005+ex,0.185,0.065,0.018,0.015,col('#22303c'),{});
  b.sphere(0,0.84+ex,0.14,0.055,GOLD(),{seg:9,rings:6,spec:0.8,emis:0.15});
  door(b,0,0,0.34,0.2,0.36);
  windows(b,-0.3,0.34+ex*0.5,0.34,2,0.24,0.15,0.18,seed+7);
  windows(b,0.3,0.34+ex*0.5,0.34,2,0.24,0.15,0.18,seed+11);
  windows(b,-0.3,0.1,0.34,1,0,0.15,0.18,seed+13);
  windows(b,0.3,0.1,0.34,1,0,0.15,0.18,seed+17);
  flagPole(b,0.52,0,0.36,1.05,col('#2471a3'));
  b.box(0,0.02,0.52,0.9,0.035,0.3,col('#b8a888'),{});        // فناء
  animSpots.push({kind:'kids',x:b.tr.x,y:b.tr.y,z:b.tr.z,s:b.tr.s,seed});
  if(lvl>=3)b.box(-0.62,0,0.1,0.34,0.4,0.5,shade(wall,0.94),{});
 }else if(type==='hospital'){
  b.box(0,0,-0.04,0.94,0.72+ex,0.68,WHITE(),{});
  b.box(0,0.72+ex,-0.04,1.0,0.08,0.74,col('#aab7b8'),{});
  b.box(-0.34,0.8+ex,-0.2,0.3,0.18,0.3,col('#d5dbdb'),{});
  // صليب أحمر مضيء
  const rc=col('#c0392b');
  b.box(0,0.86+ex,0.1,0.13,0.42,0.1,rc,{emis:0.45});
  b.box(0,1.0+ex,0.1,0.38,0.13,0.1,rc,{emis:0.45});
  for(let r=0;r<3;r++)windows(b,0,0.52+ex*0.6-r*0.24,0.31,4,0.22,0.14,0.16,seed+r*7);
  b.box(0,0,0.36,0.52,0.3,0.16,col('#7fb3d5'),{spec:0.85});  // مدخل زجاجي
  b.box(0,0.3,0.44,0.62,0.05,0.3,col('#2471a3'),{});
  door(b,0,0,0.45,0.2,0.28,col('#2471a3'));
  if(lvl>=2){b.disc(0.28,0.81+ex,-0.18,0.2,col('#4a5560'),{seg:16});
   b.ring(0.28,0.82+ex,-0.18,0.15,0.18,WHITE(),{seg:16,emis:0.1});}
  animSpots.push({kind:'ambulance',x:b.tr.x+0.52*b.tr.s,y:b.tr.y,z:b.tr.z+0.42*b.tr.s,s:b.tr.s,seed});
 }else if(type==='barracks'){
  b.box(0,0,-0.14,0.72,0.5+ex,0.56,col('#cbb98f'),{});
  b.gable(0,0.5+ex,-0.14,0.82,0.3,0.66,col('#5d6b3a'),{gableCol:col('#cbb98f')});
  windows(b,-0.2,0.28+ex*0.5,0.15,1,0,0.15,0.17,seed+19);
  windows(b,0.2,0.28+ex*0.5,0.15,1,0,0.15,0.17,seed+23);
  door(b,0,0,0.15,0.19,0.34,col('#3e2f1c'));
  flagPole(b,0,0.78+ex,-0.14,0.5,col('#5d6b3a'));
  // سور وبوابة
  const wc=col('#9a8a6a');
  b.box(-0.42,0,0.46,0.5,0.24,0.08,wc,{});b.box(0.42,0,0.46,0.5,0.24,0.08,wc,{});
  b.box(-0.68,0,0.05,0.08,0.24,0.9,wc,{});b.box(0.68,0,0.05,0.08,0.24,0.9,wc,{});
  for(let i=-3;i<=3;i++){if(Math.abs(i)<1)continue;
   b.box(i*0.19,0.24,0.46,0.09,0.09,0.09,shade(wc,0.85),{});}
  b.box(-0.17,0,0.46,0.09,0.42,0.11,col('#7d6f52'),{});
  b.box(0.17,0,0.46,0.09,0.42,0.11,col('#7d6f52'),{});
  // برج مراقبة
  const tx=-0.52,tz=0.28;
  [[-0.09,-0.09],[0.09,-0.09],[-0.09,0.09],[0.09,0.09]].forEach(([dx,dz])=>
   b.cyl(tx+dx,0,tz+dz,0.028,0.024,0.72,col('#6b4a2a'),{seg:6}));
  b.box(tx,0.7,tz,0.34,0.26,0.34,col('#8a6b45'),{});
  windows(b,tx,0.82,tz+0.18,1,0,0.16,0.13,seed+29);
  b.pyramid(tx,0.96,tz,0.46,0.26,0.46,col('#5d4028'),{});
  // خيام
  [0.42,0.62].forEach((dx,i)=>{
   b.gable(dx,0,0.18-i*0.3,0.34,0.3,0.4,col(i?'#7d8a52':'#6b7a45'),{gableCol:col('#55663a')});
   b.box(dx,0,0.39-i*0.3,0.13,0.2,0.03,col('#3e2f1c'),{});});
  animSpots.push({kind:'soldiers',x:b.tr.x,y:b.tr.y,z:b.tr.z+0.3*b.tr.s,s:b.tr.s,seed});
 }else if(type==='port'){
  b.box(0,-0.06,0.1,1.35,0.16,0.85,col('#8d949c'),{});       // رصيف
  b.box(0,0.1,0.5,1.35,0.05,0.08,col('#6e767e'),{});
  b.box(-0.42,0.1,-0.28,0.5,0.34,0.4,col('#d8cdb2'),{});      // مستودع
  b.gable(-0.42,0.44,-0.28,0.58,0.2,0.48,col('#7a6a4e'),{gableCol:col('#d8cdb2')});
  const cc=['#c0392b','#2471a3','#229954','#d4ac0d','#7d3c98','#ca6f1e'];
  for(let i=0;i<6;i++){const cx=-0.55+(i%3)*0.34,cy=0.1+Math.floor(i/3)*0.19;
   b.box(cx,cy,0.28,0.31,0.18,0.2,col(cc[(i+seed)%6]),{spec:0.25});
   for(let l=1;l<4;l++)b.box(cx-0.12+l*0.08,cy,0.385,0.018,0.18,0.012,col('#222222'),{});}
  const cranes=lvl>=2?2:2;
  for(let i=0;i<cranes;i++){const cx=i?0.44:-0.34;
   const rc2=col('#c0392b');
   b.box(cx-0.26,0.1,0.05,0.09,1.05,0.09,rc2,{});
   b.box(cx+0.26,0.1,0.05,0.09,1.05,0.09,rc2,{});
   b.box(cx,1.12,0.18,0.72,0.09,0.12,rc2,{});
   b.box(cx,1.2,0.05,0.12,0.2,0.12,col('#922b21'),{});
   craneSpots.push({x:b.tr.x+cx*b.tr.s,y:b.tr.y+1.08*b.tr.sy,z:b.tr.z+0.18*b.tr.s,
     s:b.tr.s,seed:seed+i*3,col:cc[(i+2)%6]});}
  flagPole(b,-0.62,0.1,0.44,0.8,col('#0e7a6e'));
  animSpots.push({kind:'moored',x:b.tr.x+0.3*b.tr.s,y:WATER_Y,z:b.tr.z+0.78*b.tr.s,s:b.tr.s,seed});
 }else if(type==='factory'){
  b.box(0,0,-0.05,1.0,0.5+ex*0.7,0.72,col('#b8a88e'),{});
  for(let i=0;i<3;i++)b.gable(-0.34+i*0.34,0.5+ex*0.7,-0.05,0.36,0.2,0.78,
    col('#6e5a44'),{gableCol:col('#a89478')});
  const chim=lvl>=3?3:2;
  for(let i=0;i<chim;i++){const cx=-0.36+i*0.36;
   b.cyl(cx,0.42,-0.3,0.11,0.09,0.85+ex*0.5,col('#8c4a3a'),{seg:11});
   b.cyl(cx,1.24+ex*0.5,-0.3,0.115,0.115,0.09,col('#6e382c'),{seg:11});
   smokeSpots.push({x:b.tr.x+cx*b.tr.s,y:b.tr.y+(1.32+ex*0.5)*b.tr.sy,
     z:b.tr.z-0.3*b.tr.s,steam:false});}
  windows(b,0,0.3+ex*0.4,0.32,4,0.23,0.15,0.18,seed+31);
  b.box(-0.2,0,0.33,0.42,0.3,0.04,col('#4a3a28'),{});
  b.box(0.34,0.05,0.42,0.5,0.07,0.16,col('#444444'),{ry:-0.5}); // سير
  animSpots.push({kind:'conveyor',x:b.tr.x,y:b.tr.y,z:b.tr.z,s:b.tr.s,seed});
  animSpots.push({kind:'gear',x:b.tr.x-0.42*b.tr.s,y:b.tr.y+0.28*b.tr.sy,
    z:b.tr.z+0.36*b.tr.s,s:b.tr.s,seed});
 }else if(type==='farm'){
  b.disc(0,0.02,0.08,0.68,col('#c9a94e'),{seg:20,squash:0.78});
  for(let i=-3;i<=3;i++)b.box(0,0.03,0.08+i*0.13,1.15-Math.abs(i)*0.1,0.035,0.07,
    col(i%2?'#a8842f':'#dcbc62'),{});
  for(let i=0;i<26;i++){const fx=(hash2(seed+i,7)-0.5)*1.05,fz=0.08+(hash2(i,seed+2)-0.5)*0.72;
   b.cyl(fx,0.04,fz,0.045,0.008,0.2,col('#d9a441'),{seg:5,sway:1.1});
   b.sphere(fx,0.27,fz,0.04,col('#f4c542'),{seg:6,rings:4,sy:1.5,sway:1.1,emis:0.08});}
  b.box(-0.42,0,-0.34,0.52,0.44+ex*0.5,0.46,col('#a44a32'),{}); // حظيرة
  b.gable(-0.42,0.44+ex*0.5,-0.34,0.62,0.3,0.56,col('#7a3524'),{gableCol:col('#a44a32')});
  b.box(-0.42,0.04,-0.1,0.26,0.32,0.03,col('#f2e3c2'),{});
  b.box(-0.42,0.04,-0.085,0.2,0.26,0.02,col('#8c3b2e'),{});
  b.cyl(0.42,0,-0.36,0.17,0.17,0.85+ex,col('#cfd6da'),{seg:13,spec:0.45}); // صومعة
  b.sphere(0.42,0.85+ex,-0.36,0.17,col('#9aa5ab'),{seg:13,rings:6,hemi:true,spec:0.5});
  [0.18,0.5,0.82].forEach(f=>b.cyl(0.42,f*(0.85+ex),-0.36,0.175,0.175,0.03,
    col('#8d9aa4'),{seg:13}));
  [[-0.62,0.34],[0.6,0.4]].forEach(([dx,dz])=>
   b.cyl(dx,0,dz,0.13,0.13,0.2,col('#dcbc62'),{seg:10}));
  if(lvl>=2){b.box(0.55,0,0.05,0.4,0.3,0.44,col('#bfe3d8'),{spec:0.9});
   b.gable(0.55,0.3,0.05,0.46,0.18,0.5,col('#9fd8c8'),{gableCol:col('#bfe3d8'),spec:0.9});}
  animSpots.push({kind:'tractor',x:b.tr.x,y:b.tr.y,z:b.tr.z+0.3*b.tr.s,s:b.tr.s,seed});
 }else if(type==='power'){
  b.box(-0.18,0,-0.16,0.78,0.44+ex*0.6,0.56,col('#aebac2'),{});
  b.box(-0.18,0.44+ex*0.6,-0.16,0.84,0.07,0.62,col('#8d9aa4'),{});
  [-0.42,0.06].forEach((cx,i)=>{
   b.cyl(cx,0.3,-0.34,0.21,0.15,0.72+ex*0.7,col('#cfd6da'),{seg:14,open:true});
   b.cyl(cx,0.98+ex*0.7,-0.34,0.16,0.17,0.08,col('#aebac2'),{seg:14,open:true});
   b.disc(cx,1.03+ex*0.7,-0.34,0.14,col('#5d6d7e'),{seg:14});
   smokeSpots.push({x:b.tr.x+cx*b.tr.s,y:b.tr.y+(1.08+ex*0.7)*b.tr.sy,
     z:b.tr.z-0.34*b.tr.s,steam:true});});
  windows(b,-0.18,0.24,0.13,3,0.24,0.15,0.17,seed+37);
  // برق ذهبي
  b.box(-0.14,0.06,0.14,0.09,0.3,0.03,col('#f4c542'),{ry:0.35,emis:0.55,spec:0.4});
  b.box(-0.22,0.3,0.14,0.09,0.24,0.03,col('#f4c542'),{ry:-0.3,emis:0.55,spec:0.4});
  // ألواح شمسية
  for(let i=0;i<3;i++){const px=0.34+i*0.02,pz=0.34-i*0.24;
   b.box(px,0.16,pz,0.42,0.035,0.3,col('#1d4e79'),{spec:0.95,emis:0.05});
   b.box(px,0.185,pz,0.38,0.012,0.05,col('#5a9ec4'),{spec:0.95});
   b.cyl(px,0,pz,0.03,0.03,0.16,col('#6e767e'),{seg:6});}
  // توربينة رياح
  const tx2=0.56,tz2=-0.42;
  b.cyl(tx2,0,tz2,0.045,0.03,1.15,WHITE(),{seg:8});
  turbineSpots.push({x:b.tr.x+tx2*b.tr.s,y:b.tr.y+1.18*b.tr.sy,z:b.tr.z+tz2*b.tr.s,s:b.tr.s,seed});
  if(lvl>=2){b.cyl(-0.66,0,0.3,0.04,0.028,1.0,WHITE(),{seg:8});
   turbineSpots.push({x:b.tr.x-0.66*b.tr.s,y:b.tr.y+1.02*b.tr.sy,z:b.tr.z+0.3*b.tr.s,s:b.tr.s,seed:seed+4});}
  // برج نقل
  const px2=-0.62,pz2=-0.4;
  b.cyl(px2-0.12,0,pz2,0.025,0.02,0.8,col('#4a5560'),{seg:5});
  b.cyl(px2+0.12,0,pz2,0.025,0.02,0.8,col('#4a5560'),{seg:5});
  b.box(px2,0.72,pz2,0.44,0.045,0.045,col('#4a5560'),{});
  b.box(px2,0.52,pz2,0.34,0.04,0.04,col('#4a5560'),{});
 }
}
function province3D(b,tb,p){
 const[x,z]=cellW(p.gx,p.gy);const y=Math.max(terrH(x,z),-0.04);
 shadowBlob(tb,x,y,z,0.55);
 tb.alpha=0.85;tb.ring(x,y+0.04,z,0.78,0.86,GOLD(),{seg:30,dash:true,emis:0.2});tb.alpha=1;
 b.setTr(x,y,z,0.92);
 b.box(0,0,0,0.86,0.08,0.72,col('#d8c9a4'),{});
 b.box(0,0.08,-0.04,0.76,0.5,0.58,col('#e6d7b8'),{});
 b.gable(0,0.58,-0.04,0.9,0.3,0.7,col('#8c3b2e'),{gableCol:col('#e6d7b8')});
 columns(b,0,0.08,0.28,5,0.16,0.48,0.034);
 door(b,0,0.08,0.26,0.19,0.34);
 windows(b,-0.28,0.34,0.26,1,0,0.13,0.16,p.gx+3);
 windows(b,0.28,0.34,0.26,1,0,0.13,0.16,p.gy+5);
 flagPole(b,0,0.86,-0.04,0.44,col('#177245'));
 b.clearTr();
}
function landmark(b,tb,t){
 const lm=biome().landmark;
 const put=(x,z,s,ry,fn)=>{const y=terrH(x,z);b.setTr(x,y-0.1,z,s,ry||0);fn();b.clearTr();};
 if(lm==='pyramids'){
  put(-5.6,-7.6,1.9,0.3,()=>b.pyramid(0,0,0,2.4,1.7,2.4,col('#d9b878'),{}));
  put(-3.4,-8.4,1.4,-0.2,()=>b.pyramid(0,0,0,2.2,1.5,2.2,col('#cfa964'),{}));
  put(5.8,-7.8,1.1,0.5,()=>b.pyramid(0,0,0,2.0,1.3,2.0,col('#e2c184'),{}));
 }else if(lm==='derrick'){
  put(4.65,-7.9,0.8,0,()=>{
   const c=col('#5d4a30');
   [[-0.5,-0.5],[0.5,-0.5],[-0.5,0.5],[0.5,0.5]].forEach(([dx,dz])=>
    b.cyl(dx*0.8,0,dz*0.8,0.05,0.035,2.2,c,{seg:6}));
   [0.6,1.2,1.8].forEach(yy=>b.box(0,yy,0,0.85-yy*0.18,0.07,0.85-yy*0.18,c,{}));
   b.box(0,2.2,0,0.3,0.24,0.3,col('#3a3a3a'),{});});
  animSpots.push({kind:'pump',x:4.05,y:terrH(4.05,-7.3),z:-7.3,s:0.68,seed:5});
 }else if(lm==='volcano'){
  put(4.7,-8.6,1.12,0,()=>{
   b.cyl(0,0,0,1.7,0.55,2.0,col('#6e5a4e'),{seg:13,open:true});
   b.disc(0,2.0,0,0.5,col('#3a2e28'),{seg:13});
   b.disc(0,2.02,0,0.3,col('#e86a2c'),{seg:11,emis:0.7});
   b.cyl(0,1.55,0,0.78,0.56,0.5,col('#8a7462'),{seg:13,open:true});});
  smokeSpots.push({x:4.7,y:terrH(4.7,-8.6)+2.25,z:-8.6,steam:true,big:true});
 }else if(lm==='terraces'){
  for(let i=0;i<5;i++){
   put(-6.2+i*0.4,-6.6-i*0.55,1,0,()=>b.box(0,i*0.32,0,3.4-i*0.4,0.3,0.85,
     col(i%2?'#8cae50':'#beaa5a'),{}));
   put(6.2-i*0.4,-6.6-i*0.55,1,0,()=>b.box(0,i*0.32,0,3.4-i*0.4,0.3,0.85,
     col(i%2?'#beaa5a':'#8cae50'),{}));}
 }else if(lm==='baobab'){
  put(5.05,-7.5,1.3,0,()=>{
   b.cyl(0,0,0,0.42,0.3,1.5,col('#8a6b4e'),{seg:11});
   [[-0.7,0.3],[0.7,0.2],[-0.35,-0.4],[0.4,-0.45],[0,0.55]].forEach(([dx,dz])=>{
    b.cyl(dx*0.6,1.35,dz*0.6,0.09,0.05,0.8,col('#8a6b4e'),{seg:6});
    b.sphere(dx,2.15,dz,0.5,col('#7d9440'),{seg:9,rings:6,sy:0.42,sway:0.5});});});
 }else if(lm==='windmill'){
  put(5.0,-7.4,1.15,0,()=>{
   b.cyl(0,0,0,0.55,0.38,1.7,col('#e8dcc0'),{seg:11});
   b.pyramid(0,1.7,0,0.95,0.55,0.95,col('#74553a'),{});
   door(b,0,0,0.5,0.3,0.55);});
  animSpots.push({kind:'windmill',x:5.0,y:terrH(5.0,-7.4)+2.28,z:-6.9,s:1.15,seed:2});
 }else if(lm==='temple'){
  put(5.05,-7.8,1.2,0,()=>{
   for(let i=0;i<4;i++)b.box(0,i*0.42,0,1.9-i*0.38,0.42,1.9-i*0.38,col('#c9b489'),{});
   b.pyramid(0,1.68,0,0.55,0.75,0.55,col('#a44a32'),{});
   b.sphere(0,2.5,0,0.11,GOLD(),{seg:9,rings:6,spec:0.85,emis:0.25});});
 }else{ // canopy / pines ridge
  const kind=lm==='pines'?'pine':'canopy';
  for(let i=0;i<15;i++){const x=-7.5+i*1.05+(hash2(i,8)-0.5)*0.5,z=-7.4-(i%3)*0.8;
   tree(b,tb,x,z,1.15+hash2(i,4)*0.7,kind,i*3+1);}
 }
}
/* ---------- المشهد الثابت ---------- */
let terrMesh=null,waterMesh=null,staticMesh=null,staticTrans=null,staticSig='';
function roadRibbon(b,x0,z0,x1,z1){
 const mx=(x0+x1)/2+(hash2(x0*3,z1*3)-0.5)*0.9,mz=(z0+z1)/2-0.25;
 const pts=[];for(let i=0;i<=14;i++){const u=i/14;
  const x=(1-u)*(1-u)*x0+2*(1-u)*u*mx+u*u*x1;
  const z=(1-u)*(1-u)*z0+2*(1-u)*u*mz+u*u*z1;
  pts.push([x,Math.max(terrH(x,z),WATER_Y+0.02)+0.035,z]);}
 const strip=(w,c,dy)=>{for(let i=0;i<pts.length-1;i++){
  const[a,bb]=[pts[i],pts[i+1]];
  let dx=bb[0]-a[0],dz=bb[2]-a[2];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;
  const px=-dz*w,pz=dx*w;
  b.quad([a[0]-px,a[1]+dy,a[2]-pz],[a[0]+px,a[1]+dy,a[2]+pz],
         [bb[0]+px,bb[1]+dy,bb[2]+pz],[bb[0]-px,bb[1]+dy,bb[2]-pz],[0,1,0],c);}};
 strip(0.17,col('#a8905e'),0);strip(0.125,col('#d3ba8a'),0.012);
}
function scaffold(b,x,y,z,prog){
 const top=y+0.25+prog*1.25,c=col('#8a6b45');
 [[-0.55,-0.45],[0.55,-0.45],[-0.55,0.45],[0.55,0.45]].forEach(([dx,dz])=>
  b.cyl(x+dx,y,z+dz,0.03,0.03,top-y,c,{seg:6}));
 for(let i=1;i<=3;i++){const yy=y+(top-y)*i/3.4;
  b.box(x,yy,z+0.45,1.16,0.04,0.05,c,{});b.box(x,yy,z-0.45,1.16,0.04,0.05,c,{});
  b.box(x-0.55,yy,z,0.05,0.04,0.95,c,{});b.box(x+0.55,yy,z,0.05,0.04,0.95,c,{});}
 b.box(x,top-0.06,z+0.45,1.2,0.05,0.24,col('#b07a3e'),{});
}
function buildStatic(){
 const b=new Bld(),tb=new Bld();
 flagSpots=[];turbineSpots=[];craneSpots=[];smokeSpots=[];animSpots=[];
 const st=site(),bm=biome();
 // طرق وميادين
 const palace=S.buildings.find(x=>x.type==='palace');
 const hub=palace?cellW(palace.gx,palace.gy):[0,0];
 S.buildings.forEach(x=>{if(x===palace)return;const[bx,bz]=cellW(x.gx,x.gy);
  if(x.type!=='port')roadRibbon(b,hub[0],hub[1],bx,bz);});
 S.provinces.forEach(p=>{const[bx,bz]=cellW(p.gx,p.gy);roadRibbon(b,hub[0],hub[1],bx,bz);});
 if(palace){const[px,pz]=hub;b.disc(px,Math.max(terrH(px,pz),0)+0.03,pz,0.95,
   col('#cbb98f'),{seg:22,squash:0.85});
  b.ring(px,Math.max(terrH(px,pz),0)+0.045,pz,0.8,0.88,GOLD(),{seg:26,spec:0.5});}
 landmark(b,tb,0);
 // زخارف: أشجار وصخور وزهور وعشب
 const treeKind=bm.tree;
 const decoN=quality===2?deco.length:quality===1?Math.floor(deco.length*0.75):Math.floor(deco.length*0.5);
 const kenneyCells=S.buildings; // كل المباني: لا أشجار ولا بيوت تزاحمها
 for(let di=0;di<decoN;di++){const i=Math.floor(di*deco.length/Math.max(decoN,1));const d=deco[i];
  if(occupied(d.gx,d.gy))continue;
  if(kenneyCells.some(x=>Math.abs(x.gx-d.gx)<=1&&Math.abs(x.gy-d.gy)<=1))continue;
  const[x,z]=cellW(d.gx+d.ox,d.gy+d.oy);
  if(terrH(x,z)<WATER_Y+0.03)continue;
  if(d.k>=0.86)rock(b,x,z,d.sz*0.8,i);
  else tree(b,tb,x,z,d.sz*0.78*({cactus:0.6,pine:0.88,bamboo:0.82,canopy:0.92}[treeKind]||1),treeKind,i*1.7+2);
  if(d.k>0.72&&d.k<0.86&&quality>0)for(let f=0;f<4;f++){
   const fx=x+(hash2(i,f)-0.5)*0.5,fz=z+(hash2(f,i)-0.5)*0.4;
   b.sphere(fx,Math.max(terrH(fx,fz),0)+0.07,fz,0.035,
     col(['#e86a92','#f4c542','#ffffff'][f%3]),{seg:6,rings:4,emis:0.3,sway:1});}
 }
 if(quality>0){ // خصل عشب
  const gn=st.biome==='desert'?(quality===2?70:36):quality===2?230:120;
  for(let i=0;i<gn;i++){const gx=hash2(i,31)*COLS,gy=hash2(47,i)*ROWS;
   if(isWater(Math.round(gx),Math.round(gy)))continue;
   if(S.buildings.some(x=>Math.abs(x.gx-gx)<=0.85&&Math.abs(x.gy-gy)<=0.85))continue;
   const[x,z]=cellW(gx,gy);const y=terrH(x,z);if(y<WATER_Y+0.04)continue;
   b.cyl(x,y,z,0.045,0.005,0.13,col(st.biome==='desert'?'#bfa055':'#4e8f3e'),
     {seg:5,sway:1.3});}
 }
 // تفاصيل عملية: مصابيح شوارع مضيئة، صناديق وبراميل، أعمدة كهرباء، علامات طريق
 if(GFX_Q.prof().detail>0){
  const lampN=GFX_Q.prof().detail===2?14:8;
  for(let i=0;i<lampN;i++){
   const gx=hash2(i,71)*COLS,gy=hash2(73,i)*ROWS;
   if(isWater(Math.round(gx),Math.round(gy)))continue;
   if(S.buildings.some(x=>Math.abs(x.gx-gx)<=1&&Math.abs(x.gy-gy)<=1))continue;
   const[x,z]=cellW(gx,gy);const y=Math.max(terrH(x,z),-0.04);
   b.cyl(x,y,z,0.03,0.025,0.85,col('#3a4450'),{seg:6,mat:[0.45,0.8,0.9,1]});
   b.box(x+0.12,y+0.82,z,0.28,0.045,0.06,col('#3a4450'),{mat:[0.45,0.8,0.9,1]});
   b.sphere(x+0.24,y+0.8,z,0.07,col('#ffe9a3'),{seg:8,rings:6,emis:1.1,mat:[0.2,0,1,1]});
  }
  S.buildings.forEach((bd,i)=>{if(true)return; // أزيلت الصناديق والبراميل الملاصقة للمباني لتخفيف الزحام
   const[x,z]=cellW(bd.gx,bd.gy);const y=Math.max(terrH(x,z),-0.04);
   b.box(x+0.62,y,z+0.42,0.24,0.24,0.24,col('#b07a3e'),{ry:i*0.4});
   b.box(x+0.62,y+0.24,z+0.42,0.19,0.19,0.19,col('#c98f4a'),{ry:i*0.4+0.3});
   b.cyl(x-0.62,y,z+0.44,0.11,0.11,0.3,col('#2471a3'),{seg:9,mat:[0.5,0.55,0.9,1]});
   b.cyl(x-0.62,y+0.13,z+0.44,0.115,0.115,0.035,col('#1a5276'),{seg:9,mat:[0.5,0.55,0.9,1]});
  });
  // خطوط كهرباء بين الأعمدة على الحافة
  let prev=null;
  for(let i=0;i<5;i++){const x=-4.4+i*2.2,z=6.4;const y=Math.max(terrH(x,z),-0.04);
   b.cyl(x,y,z,0.035,0.03,1.05,col('#5d4a30'),{seg:6});
   b.box(x,y+0.98,z,0.55,0.05,0.05,col('#5d4a30'),{});
   if(prev){const mx=(prev[0]+x)/2,my=(prev[1]+y)/2+0.86;
    b.box(mx,my,z,Math.abs(x-prev[0]),0.018,0.018,col('#222222'),{});}
   prev=[x,y];
  }
 }
 houseSpots().forEach((h,i)=>{if(!kenneyCells.some(x=>Math.abs(x.gx-h.gx)<=1&&Math.abs(x.gy-h.gy)<=1))house(b,tb,h,i);});
 S.provinces.forEach(p=>province3D(b,tb,p));
 const kenneyReady=!!window.__KENNEY;
 S.buildings.forEach((bd,i)=>{
  const[x,z]=cellW(bd.gx,bd.gy);
  const isPort=bd.type==='port';
  const useKenney=kenneyReadyType(bd.type);
  const y=isPort?WATER_Y+0.02:Math.max(terrH(x,z),-0.04);
  if(!isPort&&!useKenney)shadowBlob(tb,x,y,z,0.72);
  const s=0.94+(bd.lvl-1)*0.07;
  b.setTr(x,y,z,s);
  if(bd.prog<1){b.box(0,-0.02,0,1.2,0.1,1.05,col('#a8adb3'),{});
   b.clipY=0.12+bd.prog*1.45;}
  if(useKenney){
   if(bd.type==='factory'&&bd.prog>0.55)smokeSpots.push({x:x-0.05,y:y+1.34+(bd.lvl-1)*0.08,z:z-0.16,steam:false});
  }else{
   building3D(b,tb,bd.type,bd.lvl,i*5+bd.gx*3+bd.gy);
  }
  b.clipY=1e9;b.clearTr();
  if(bd.prog<1)scaffold(b,x,y,z,bd.prog);
 });
 if(staticMesh)gl.deleteBuffer(staticMesh.buf);
 if(staticTrans)gl.deleteBuffer(staticTrans.buf);
 staticMesh=upload(b);staticTrans=upload(tb);
}
function signature(){
 return [siteKey,quality,window.__KENNEY&&window.__KENNEY.readyTypes?window.__KENNEY.readyTypes().join(','):'code',S.buildings.map(x=>x.type+x.gx+','+x.gy+'L'+x.lvl+'P'+Math.round(x.prog*10)).join(';'),
  S.provinces.map(p=>p.gx+','+p.gy).join(';'),houseSpots().length].join('|');
}
/* ---------- المشهد المتحرك ---------- */
let dynBuf=null,dynTransBuf=null;
function uploadDyn(bld,buf){
 if(!buf)buf=gl.createBuffer();
 gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(bld.v),gl.DYNAMIC_DRAW);
 return{buf,count:bld.v.length/17};
}
function carAt(b,tb,x,z,ry,c){
 const y=Math.max(terrH(x,z),WATER_Y+0.03);
 tb.alpha=0.3;tb.disc(x+0.08,y+0.03,z+0.05,0.3,col('#10181f'),{seg:12,squash:0.7});tb.alpha=1;
 b.setTr(x,y+0.09,z,1,ry);
 b.box(0,0,0,0.46,0.13,0.24,c,{spec:0.6});
 b.box(-0.03,0.13,0,0.26,0.12,0.22,col('#bfe3f2'),{spec:0.9});
 b.box(0.24,0.05,0.07,0.03,0.05,0.06,col('#ffe9a3'),{emis:0.8});
 b.box(0.24,0.05,-0.07,0.03,0.05,0.06,col('#ffe9a3'),{emis:0.8});
 [[-0.15,0.12],[0.15,0.12],[-0.15,-0.12],[0.15,-0.12]].forEach(([dx,dz])=>
  b.cyl(dx,-0.07,dz,0.065,0.065,0.05,col('#222222'),{seg:9}));
 b.clearTr();
}
function shipAt(b,tb,x,z,dir,t,s){
 const bob=Math.sin(t*0.0022+x)*0.035;
 b.setTr(x,WATER_Y+0.05+bob,z,(s||1)*0.9,dir>0?0:Math.PI);
 b.box(0,0,0,1.05,0.27,0.36,col('#7a2e22'),{spec:0.3});
 b.box(0.62,0,0,0.3,0.27,0.3,col('#6e2a20'),{ry:0.78,spec:0.3});
 b.box(0,0.27,0,1.0,0.05,0.4,GOLD(),{spec:0.5});
 b.box(-0.36,0.32,0,0.28,0.34,0.3,col('#e8e2d2'),{});
 windows(b,-0.36,0.5,0.16,2,0.13,0.09,0.1,3);
 const cc=['#c0392b','#2471a3','#229954','#d4ac0d'];
 for(let i=0;i<4;i++)b.box(-0.08+i*0.2,0.32,(i%2?0.07:-0.07),0.18,0.17,0.18,
   col(cc[i]),{spec:0.3});
 b.cyl(0.48,0.32,0,0.025,0.02,0.6,col('#4a3220'),{seg:6});
 b.clearTr();
 tb.alpha=0.4;tb.disc(x-dir*0.75,WATER_Y+0.03,z,0.55,col('#ffffff'),{seg:14,squash:0.4});
 tb.alpha=1;
}
function buildDynamic(t){
 const b=new Bld(),tb=new Bld();
 // أعلام ترفرف
 for(const f of flagSpots){
  const seg=5,w=0.34*f.s,h=0.19*f.s;
  for(let i=0;i<seg;i++){
   const u0=i/seg,u1=(i+1)/seg;
   const w0=Math.sin(t*0.009-u0*4.5)*0.05*f.s*u0;
   const w1=Math.sin(t*0.009-u1*4.5)*0.05*f.s*u1;
   b.quad([f.x+u0*w,f.y-u0*0.03,f.z+w0],[f.x+u1*w,f.y-u1*0.03,f.z+w1],
     [f.x+u1*w,f.y-h-u1*0.03,f.z+w1],[f.x+u0*w,f.y-h-u0*0.03,f.z+w0],
     [0,0,1],f.col,0.1,0,0.08);
  }
  b.discZ(f.x+w*0.34,f.y-h*0.52,f.z+0.012,0.045*f.s,GOLD(),{seg:10,emis:0.3,spec:0.6});
 }
 // توربينات
 for(const tb2 of turbineSpots){
  b.sphere(tb2.x,tb2.y,tb2.z,0.07*tb2.s,WHITE(),{seg:8,rings:6,spec:0.5});
  const rot=t*0.004+tb2.seed;
  for(let i=0;i<3;i++){const a=rot+i*Math.PI*2/3;
   const dx=Math.cos(a),dy=Math.sin(a),px=-dy,py=dx,L=0.46*tb2.s;
   const z=tb2.z+0.06;
   b.quad([tb2.x+px*0.045*tb2.s,tb2.y+py*0.045*tb2.s,z],
     [tb2.x+dx*L+px*0.016*tb2.s,tb2.y+dy*L+py*0.016*tb2.s,z],
     [tb2.x+dx*L-px*0.016*tb2.s,tb2.y+dy*L-py*0.016*tb2.s,z],
     [tb2.x-px*0.045*tb2.s,tb2.y-py*0.045*tb2.s,z],[0,0,1],WHITE(),0.45);
  }
 }
 // رافعات ميناء بحاويات متحركة
 for(const cr of craneSpots){
  const u=0.5+0.5*Math.sin(t*0.00045+cr.seed*2);
  const hx=cr.x+(u-0.5)*0.55*cr.s,hy=cr.y-0.34*cr.s-Math.sin(u*Math.PI)*0.12*cr.s;
  b.cyl(hx,hy+0.16*cr.s,cr.z,0.012,0.012,cr.y-hy-0.16*cr.s,col('#333333'),{seg:5});
  b.box(hx,hy,cr.z,0.3*cr.s,0.17*cr.s,0.2*cr.s,col(cr.col),{spec:0.3});
 }
 // مواضع متحركة خاصة
 for(const a of animSpots){
  if(a.kind==='ambulance'){
   b.setTr(a.x,a.y,a.z,a.s,0.25);
   b.box(0,0.09,0,0.62,0.3,0.32,WHITE(),{spec:0.5});
   b.box(0.2,0.16,0,0.24,0.2,0.3,col('#eef2f3'),{spec:0.5});
   b.box(0.3,0.24,0.1,0.1,0.13,0.12,col('#bfe3f2'),{spec:0.9});
   b.box(-0.08,0.24,0.17,0.5,0.07,0.02,col('#c0392b'),{emis:0.25});
   b.box(-0.08,0.3,0.17,0.07,0.2,0.02,col('#c0392b'),{emis:0.25});
   [[-0.2,0.16],[0.2,0.16],[-0.2,-0.16],[0.2,-0.16]].forEach(([dx,dz])=>
    b.cyl(dx,0,dz,0.09,0.09,0.06,col('#222222'),{seg:10}));
   const blink=Math.sin(t*0.02)>0;
   b.sphere(-0.05,0.44,0,0.055,col('#e74c3c'),{seg:8,rings:6,emis:blink?1.4:0.1});
   b.clearTr();
  }else if(a.kind==='tractor'){
   const tx=a.x+Math.sin(t*0.0006+a.seed)*0.34*a.s;
   const ry=Math.cos(t*0.0006+a.seed)>0?0:Math.PI;
   b.setTr(tx,a.y+0.1,a.z,a.s,ry);
   b.box(0,0.05,0,0.44,0.2,0.26,col('#229954'),{spec:0.4});
   b.box(-0.08,0.25,0,0.24,0.26,0.24,col('#1e8449'),{});
   b.box(-0.08,0.32,0.13,0.18,0.16,0.02,col('#bfe3f2'),{spec:0.9});
   [[-0.16,0.15,0.15],[0.17,0.15,0.1],[-0.16,-0.15,0.15],[0.17,-0.15,0.1]]
    .forEach(([dx,dz,r])=>b.cyl(dx,-0.1,dz,r,r,0.07,col('#222222'),{seg:11}));
   b.cyl(0.16,0.25,-0.08,0.03,0.025,0.26,col('#444444'),{seg:6});
   b.clearTr();
  }else if(a.kind==='soldiers'){
   const march=Math.sin(t*0.0016+a.seed)*0.22*a.s;
   for(let i=0;i<4;i++){const sx=a.x+(-0.27+i*0.18)*a.s+march;
    const step=Math.abs(Math.sin(t*0.012+i*1.4))*0.05*a.s;
    b.setTr(sx,a.y+step,a.z,a.s*0.92);
    person(b,0,0,0,col('#4a5d23'),i,col('#37451a'));
    b.box(0.11,0.12,0,0.035,0.42,0.035,col('#2c2c2c'),{});
    b.clearTr();}
  }else if(a.kind==='kids'){
   for(let i=0;i<3;i++){const sx=a.x+(-0.34+i*0.32)*a.s;
    const bob=Math.abs(Math.sin(t*0.008+i*2.1))*0.06*a.s;
    b.setTr(sx,a.y+bob,a.z+0.56*a.s,a.s*0.72);
    person(b,0,0,0,col(['#2471a3','#c0392b','#229954'][i]),i,null);
    b.clearTr();}
  }else if(a.kind==='conveyor'){
   for(let i=0;i<3;i++){const u=((t*0.00035)+i/3)%1;
    b.setTr(a.x+(0.16+u*0.36)*a.s,a.y+(0.1+u*0.1)*a.s,a.z+0.44*a.s,a.s,-0.5);
    b.box(0,0,0,0.14,0.12,0.14,col('#b07a3e'),{});
    b.clearTr();}
  }else if(a.kind==='gear'){
   const rot=t*0.0016;
   b.discZ(a.x,a.y,a.z,0.15*a.s,col('#5d6d7e'),{seg:16,spec:0.6});
   for(let i=0;i<8;i++){const ang=rot+i*Math.PI/4;
    b.box(a.x+Math.cos(ang)*0.17*a.s,a.y+Math.sin(ang)*0.17*a.s-0.035*a.s,a.z,
      0.08*a.s,0.07*a.s,0.05,col('#5d6d7e'),{spec:0.6});}
   b.discZ(a.x,a.y,a.z+0.02,0.06*a.s,col('#b8a88e'),{seg:12});
  }else if(a.kind==='moored'){
   shipAt(b,tb,a.x,a.z,1,t,a.s*0.95);
  }else if(a.kind==='pump'){
   const bob=Math.sin(t*0.0024)*0.16;
   b.setTr(a.x,a.y,a.z,1,0.5);
   b.box(-0.3,0.55+bob,0,1.15,0.1,0.12,col('#8c4a3a'),{});
   b.cyl(0.32,0,0,0.07,0.07,0.62,col('#5d4a30'),{seg:7});
   b.box(-0.82,0.1+bob,0,0.16,0.5,0.2,col('#3a3a3a'),{});
   b.clearTr();
  }else if(a.kind==='windmill'){
   const rot=t*0.0011+a.seed;
   for(let i=0;i<4;i++){const ang=rot+i*Math.PI/2;
    const dx=Math.cos(ang),dy=Math.sin(ang),px=-dy,py=dx;
    b.quad([a.x+px*0.05,a.y+py*0.05,a.z],[a.x+dx*0.72+px*0.05,a.y+dy*0.72+py*0.05,a.z],
      [a.x+dx*0.72-px*0.05,a.y+dy*0.72-py*0.05,a.z],[a.x-px*0.05,a.y-py*0.05,a.z],
      [0,0,1],col('#5d4a30'),0.1);
    b.quad([a.x+dx*0.34,a.y+dy*0.34,a.z+0.02],
      [a.x+dx*0.72+px*0.2,a.y+dy*0.72+py*0.2,a.z+0.02],
      [a.x+dx*0.72,a.y+dy*0.72,a.z+0.02],[a.x+dx*0.34+px*0.2,a.y+dy*0.34+py*0.2,a.z+0.02],
      [0,0,1],col('#faf6e6'),0.2);}
   b.sphere(a.x,a.y,a.z,0.11,col('#5d4a30'),{seg:8,rings:6});
  }
 }
 // رافعات بناء وعمال
 S.buildings.forEach((bd,i)=>{if(bd.prog>=1)return;
  const[x,z]=cellW(bd.gx,bd.gy);const y=bd.type==='port'?WATER_Y+0.02:Math.max(terrH(x,z),-0.04);
  const cx=x+0.72,armY=y+1.65,swing=Math.sin(t*0.0011+i*2)*0.22;
  b.cyl(cx,y,z,0.045,0.04,1.65,col('#d9a441'),{seg:7});
  b.box(cx-0.32,armY,z,1.35,0.07,0.07,col('#d9a441'),{});
  b.box(cx+0.42,armY-0.14,z,0.24,0.24,0.24,col('#8c6d1f'),{});
  const hx=cx-0.62+swing,hy=armY-0.62+Math.sin(t*0.002+i)*0.1;
  b.cyl(hx,hy+0.14,z,0.012,0.012,armY-hy-0.14,col('#333333'),{seg:5});
  b.box(hx,hy,z,0.3,0.16,0.24,col('#b07a3e'),{});
  for(let k=0;k<3;k++){const wx=x+(-0.42+k*0.4)+Math.sin(t*0.004+k*2.2)*0.05;
   b.setTr(wx,y+0.02,z+0.58,0.9);
   person(b,0,0,0,col(['#e67e22','#2471a3','#c0392b'][k]),k,col('#f4c542'));
   b.clearTr();}
 });
 // مواطنون يمشون
 const cCols=['#c0392b','#2471a3','#229954','#b7950b','#7d3c98','#ca6f1e'];
 citizens.forEach((c,i)=>{
  const[x,z]=cellW(c.gx,c.gy);const y=Math.max(terrH(x,z),-0.03);
  const bob=Math.abs(Math.sin(t*0.011+c.ph*7))*0.045;
  tb.alpha=0.3;tb.disc(x+0.05,y+0.03,z+0.04,0.13,col('#10181f'),{seg:10,squash:0.7});tb.alpha=1;
  const heading=Math.atan2(c.tx-c.gx,c.ty-c.gy);
  b.setTr(x,y+bob,z,0.94,heading);
  const sw=Math.sin(t*0.014+c.ph*9)*0.07;
  b.box(-0.04+sw,0,0,0.055,0.17,0.055,col('#3a3f4a'),{});
  b.box(0.04-sw,0,0,0.055,0.17,0.055,col('#3a3f4a'),{});
  b.cyl(0,0.16,0,0.082,0.065,0.22,col(cCols[c.c%6]),{seg:8});
  b.box(-0.11,0.2,sw*0.7,0.045,0.2,0.045,col(cCols[c.c%6]),{});
  b.box(0.11,0.2,-sw*0.7,0.045,0.2,0.045,col(cCols[c.c%6]),{});
  b.sphere(0,0.48,0,0.082,col('#e8b98d'),{seg:9,rings:6});
  b.sphere(0,0.515,0,0.084,col('#33241a'),{seg:9,rings:4,sy:0.62});
  b.clearTr();
 });
 // مركبات على الطرق
 const done=S.buildings.filter(x=>x.prog>=1&&x.type!=='port');
 if(done.length>=2){
  const palace=S.buildings.find(x=>x.type==='palace');
  const hub=palace?cellW(palace.gx,palace.gy):[0,0];
  const carCols=['#c0392b','#2471a3','#e8e2d2','#d4ac0d'];
  const nCars=quality===0?2:4;
  for(let i=0;i<nCars;i++){
   const dest=done[(i*2+1)%done.length];const[dx,dz]=cellW(dest.gx,dest.gy);
   const u=0.5+0.5*Math.sin(t*0.00016*(1+i*0.23)+i*2.4);
   const x=lerp(hub[0],dx,u),z=lerp(hub[1],dz,u)-Math.sin(u*Math.PI)*0.2;
   const dir=Math.cos(t*0.00016*(1+i*0.23)+i*2.4)>0?1:-1;
   const ry=Math.atan2((dx-hub[0])*dir,(dz-hub[1])*dir)-Math.PI/2;
   if(terrH(x,z)>WATER_Y)carAt(b,tb,x,z,ry,col(carCols[i%4]));
  }
 }
 // سفن
 ships.forEach(sh=>{const[x,z]=cellW(sh.gx,sh.gy);shipAt(b,tb,x,z,sh.dir,t,0.95);});
 // طيور
 for(let i=0;i<5;i++){
  const a=t*0.00012*(1+i*0.13)+i*1.7;
  const x=Math.sin(a)*6.5,z=-4.5+Math.cos(a)*2.6,y=5.6+Math.sin(t*0.001+i)*0.3+i*0.22;
  const flap=Math.sin(t*0.016+i*2)*0.16;
  const c=col('#2c3e50');
  b.tri([x,y,z],[x-0.34,y+flap,z+0.1],[x-0.05,y,z-0.12], [0,1,0],c);
  b.tri([x,y,z],[x+0.05,y,z-0.12],[x+0.34,y+flap,z+0.1], [0,1,0],c);
 }
 // غيوم
 tb.alpha=0.66;
 const nCloud=quality===0?3:6;
 for(let i=0;i<nCloud;i++){
  const x=((t*0.0001*(i+1)+i*4.3)%20)-10;
  const y=5.9+(i%3)*0.7,z=-8.8+i*1.3;
  tb.sphere(x,y,z,0.88,col('#ffffff'),{seg:10,rings:6,sy:0.36,sway:0,emis:0.75});
  tb.sphere(x+0.72,y-0.07,z+0.18,0.62,col('#f2f7fa'),{seg:9,rings:6,sy:0.36,emis:0.7});
  tb.sphere(x-0.72,y-0.09,z-0.13,0.56,col('#e8f0f5'),{seg:9,rings:6,sy:0.36,emis:0.7});
 }
 tb.alpha=1;
 // شبكة الإفلات وشبح البناء
 if(dragBuild){
  for(let gy=0;gy<ROWS;gy++)for(let gx=0;gx<COLS;gx++){
   const[x,z]=cellW(gx,gy);const y=Math.max(terrH(x,z),WATER_Y)+0.05;
   const ok=canBuild(dragBuild.type,gx,gy);
   tb.alpha=hoverCell&&hoverCell.gx===gx&&hoverCell.gy===gy?0.55:0.2;
   tb.disc(x,y,z,0.4,col(ok?'#ffd968':'#e74c3c'),{seg:16,squash:0.85});
  }
  tb.alpha=1;
  let gx2,gz2,gy2;
  if(hoverCell){[gx2,gz2]=cellW(hoverCell.gx,hoverCell.gy);
   gy2=dragBuild.type==='port'?WATER_Y+0.02:Math.max(terrH(gx2,gz2),-0.04);}
  else{const p=unprojectGround(dragBuild.x,dragBuild.y);gx2=p[0];gz2=p[1];
   gy2=Math.max(terrH(gx2,gz2),WATER_Y);}
  const okH=hoverCell&&canBuild(dragBuild.type,hoverCell.gx,hoverCell.gy);
  tb.alpha=0.5;tb.ring(gx2,gy2+0.06,gz2,0.52,0.62,col(okH?'#ffd968':'#e74c3c'),
    {seg:22,emis:0.4});tb.alpha=1;
  const useKenneyGhost=kenneyReadyType(dragBuild.type);
  if(!useKenneyGhost){
   const gb=new Bld();gb.alpha=0.82;
   const saveFlags=flagSpots.length,saveSmoke=smokeSpots.length,
         saveAnim=animSpots.length,saveTurb=turbineSpots.length,saveCrane=craneSpots.length;
   gb.setTr(gx2,gy2+0.06+Math.sin(t*0.006)*0.03,gz2,0.94);
   building3D(gb,tb,dragBuild.type,1,7);gb.clearTr();
   flagSpots.length=saveFlags;smokeSpots.length=saveSmoke;animSpots.length=saveAnim;
   turbineSpots.length=saveTurb;craneSpots.length=saveCrane;
   // دمج الشبح في الشفاف
   for(const v of gb.v)tb.v.push(v);
  }
 }
 if(selBuilding){
  const[x,z]=cellW(selBuilding.gx,selBuilding.gy);
  const y=Math.max(terrH(x,z),WATER_Y)+0.06;
  tb.alpha=0.9;tb.ring(x,y,z,0.58+Math.sin(t*0.006)*0.04,0.68+Math.sin(t*0.006)*0.04,
    GOLD(),{seg:26,emis:0.35});tb.alpha=1;
 }
 const dyn=uploadDyn(b,dynBuf);dynBuf=dyn.buf;
 const dynT=uploadDyn(tb,dynTransBuf);dynTransBuf=dynT.buf;
 return{dyn,dynT};
}
function unprojectGround(px,py){
 const ndcx=(px/W)*2-1,ndcy=1-(py/H)*2;
 const t=Math.tan(cam.fov*Math.PI/360),asp=W/H;
 const f=camF,r=camR,u=camU;
 const dir=[f[0]+r[0]*ndcx*t*asp+u[0]*ndcy*t,
            f[1]+r[1]*ndcx*t*asp+u[1]*ndcy*t,
            f[2]+r[2]*ndcx*t*asp+u[2]*ndcy*t];
 if(dir[1]>=-0.02)return[0,4];
 const k=-camPos[1]/dir[1];
 return[clamp(camPos[0]+dir[0]*k,-5,5),clamp(camPos[2]+dir[2]*k,-7,7.5)];
}
let camF=[0,-0.7,-0.7],camR=[1,0,0],camU=[0,0.7,-0.7];
/* ---------- جسيمات وسماء ---------- */
let seedBuf=null,skyBuf=null;
function makeSeeds(){
 const n=560,arr=new Float32Array(n*7);
 for(let i=0;i<n;i++){
  arr[i*7]=hash2(i,1);arr[i*7+1]=hash2(i,2);
  arr[i*7+2]=0.05+hash2(i,3)*0.12;arr[i*7+3]=hash2(i,4);
  arr[i*7+4]=1;arr[i*7+5]=1;arr[i*7+6]=1;
 }
 seedBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,seedBuf);
 gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);
 skyBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,skyBuf);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
}
function drawPoints(mode,count,origin,colorRGB,t,pxScale){
 if(count<=0)return;const P=progPts;gl.useProgram(P.p);
 gl.bindBuffer(gl.ARRAY_BUFFER,seedBuf);
 const bind=(name,size,off)=>{const l=P.at[name];if(l===undefined||l<0)return;
  gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,size,gl.FLOAT,false,28,off)};
 bind('aSeed',4,0);bind('aCol',3,16);
 gl.uniformMatrix4fv(P.u.uVP,false,VP);gl.uniform1f(P.u.uTime,(t/1000)%3600);
 gl.uniform1f(P.u.uMode,mode);gl.uniform1f(P.u.uPx,(pxScale||1)*stats.dpr*2.2);
 gl.uniform3fv(P.u.uOrigin,origin||[0,0,0]);
 gl.uniform3fv(P.u.uCol,colorRGB||[1,1,1]);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 gl.depthMask(false);
 // لون الجسيمات عبر aCol ثابت أبيض؛ التلوين بضرب في الشيدر غير متاح، نستخدم لونًا مخزنًا
 gl.drawArrays(gl.POINTS,0,Math.min(count,560));
 gl.depthMask(true);gl.disable(gl.BLEND);stats.draws++;
}
function drawSky(t){
 const P=progSky;gl.useProgram(P.p);
 gl.bindBuffer(gl.ARRAY_BUFFER,skyBuf);
 const l=P.at.aP;gl.enableVertexAttribArray(l);
 gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 const bm=biome();
 gl.uniform3fv(P.u.uTop,col(bm.sky[0]));gl.uniform3fv(P.u.uBot,col(bm.sky[1]));
 gl.uniform3fv(P.u.uSunCol,col(bm.sun));
 const sp=project3(camPos[0]+SUN[0]*70,camPos[1]+SUN[1]*70,camPos[2]+SUN[2]*70);
 gl.uniform2f(P.u.uSunPos,sp?clamp(sp.x/W,0,1):0.82,sp?clamp(1-sp.y/H,0,1):0.78);
 gl.uniform1f(P.u.uTime,t);setGfxUniforms(P);
 gl.depthMask(false);gl.depthFunc(gl.LEQUAL);
 gl.drawArrays(gl.TRIANGLES,0,3);
 gl.depthFunc(gl.LESS);gl.depthMask(true);stats.draws++;
}
/* ---------- التسميات ---------- */
let labelsData=[];
function computeLabels(){
 labelsData=[];
 S.buildings.forEach(bd=>{
  const[x,z]=cellW(bd.gx,bd.gy);
  const y=(bd.type==='port'?WATER_Y:Math.max(terrH(x,z),-0.04));
  const p=project3(x,y+0.03,z+0.62);if(!p)return;
  if(bd.prog<1)labelsData.push({x:p.x,y:p.y+2,gy:bd.gy,kind:'build',
    text:'🏗️ '+BUILDINGS[bd.type].name+' — '+(bd.prog<0.3?'الأساسات':bd.prog<0.75?'الهيكل':'التشطيب'),
    prog:bd.prog});
  else labelsData.push({x:p.x,y:p.y+2,gy:bd.gy,kind:'b',
    text:BUILDINGS[bd.type].name+(bd.lvl>1?' '+'★'.repeat(bd.lvl-1):'')});
 });
 S.provinces.forEach(pv=>{
  const[x,z]=cellW(pv.gx,pv.gy);
  const p=project3(x,Math.max(terrH(x,z),0)+0.05,z);if(!p)return;
  labelsData.push({x:p.x,y:p.y+2,gy:pv.gy,kind:'prov',text:pv.name});
 });
 labelsData.sort((a,b)=>b.gy-a.gy);
}
/* ---------- العرض الرئيسي ---------- */
let lastW=0,lastH=0,lastFrameT=0,slowFrames=0,fastFrames=0;
function applyQualityLevel(){
 quality=GFX_Q.level;qDPR=GFX_Q.prof().dpr;stats.quality=quality;
 resizeGL();staticSig='';
}
function adaptQuality(dt,t){
 frameEMA=frameEMA*0.92+dt*0.08;
 stats.frameMs=Math.round(frameEMA*10)/10;
 if(GFX_Q.mode!=='auto'||t<qCooldown)return;
 if(frameEMA>27&&quality>0){slowFrames+=dt;
  if(slowFrames>1100){GFX_Q.level--;slowFrames=0;qCooldown=t+5000;applyQualityLevel();
   console.info('CINE quality ->',quality,'dpr',qDPR);}}
 else slowFrames=Math.max(0,slowFrames-dt*2);
 if(frameEMA<11.5&&quality<2&&t>15000){fastFrames+=dt;
  if(fastFrames>4000){GFX_Q.level++;fastFrames=0;qCooldown=t+9000;applyQualityLevel();}}
 else fastFrames=0;
}
function rainIntensity(bm){
 let inten=bm.weather==='rain'?1:bm.weather==='mist'?0.22:0;
 const ev=S.event&&S.event.id;
 if(ev==='storm'||ev==='flood')inten=Math.max(inten,1.25);
 if(S.eventChain&&S.eventChain.drought)inten=0;
 return GFX_Q.reduced?0:inten;
}
function drawRain(t,inten){
 if(inten<=0||!progRain)return;
 if(!rainGeo)rainGeo=gfxMakeRain(gl,hash2);
 const count=Math.floor(rainGeo.max*GFX_Q.prof().rain*Math.min(inten,1));
 if(count<=0)return;
 const P=progRain;gl.useProgram(P.p);
 gl.bindBuffer(gl.ARRAY_BUFFER,rainGeo.buf);
 const bind=(name,size,off)=>{const l=P.at[name];if(l===undefined||l<0)return;
  gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,size,gl.FLOAT,false,20,off)};
 bind('aSeed',4,0);bind('aTip',1,16);
 gl.uniformMatrix4fv(P.u.uVP,false,VP);
 gl.uniform1f(P.u.uTime,(t/1000)%3600);gl.uniform1f(P.u.uIntensity,inten);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 gl.depthMask(false);gl.lineWidth(1);
 gl.drawArrays(gl.LINES,0,count*2);stats.draws++;
 // رذاذ اصطدام
 const SP=progSplash;gl.useProgram(SP.p);
 gl.bindBuffer(gl.ARRAY_BUFFER,rainGeo.sbuf);
 const l=SP.at.aSeed;if(l!==undefined&&l>=0){gl.enableVertexAttribArray(l);
  gl.vertexAttribPointer(l,4,gl.FLOAT,false,16,0);}
 gl.uniformMatrix4fv(SP.u.uVP,false,VP);
 gl.uniform1f(SP.u.uTime,(t/1000)%3600);
 gl.uniform1f(SP.u.uPx,stats.dpr*2.2);
 gl.drawArrays(gl.POINTS,0,Math.floor(rainGeo.splashMax*GFX_Q.prof().rain*Math.min(inten,1)));
 stats.draws++;
 gl.depthMask(true);gl.disable(gl.BLEND);
}
function drawPostPass(P,srcTex,target,extra){
 gl.bindFramebuffer(gl.FRAMEBUFFER,target?target.fbo:null);
 gl.viewport(0,0,target?target.w:glCv.width,target?target.h:glCv.height);
 gl.disable(gl.DEPTH_TEST);gl.depthMask(false);
 gl.useProgram(P.p);
 gl.bindBuffer(gl.ARRAY_BUFFER,skyBuf);
 const l=P.at.aP;gl.enableVertexAttribArray(l);
 gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,srcTex);
 gl.uniform1i(P.u.uTex!==undefined?P.u.uTex:P.u.uScene,0);
 if(extra)extra(P);
 gl.drawArrays(gl.TRIANGLES,0,3);stats.draws++;
 gl.enable(gl.DEPTH_TEST);gl.depthMask(true);
}
function runBloomComposite(){
 const prof=GFX_Q.prof();
 const bloomI=GFX_Q.reduced?0:prof.bloom*0.34;
 if(bloomI>0&&progBright&&progBlur){
  drawPostPass(progBright,postRT.scene.tex,postRT.bloomA,
   P=>gl.uniform1f(P.u.uThreshold,0.86));
  for(let i=0;i<2;i++){
   drawPostPass(progBlur,postRT.bloomA.tex,postRT.bloomB,
    P=>gl.uniform2f(P.u.uDir,1/postRT.bloomA.w,0));
   drawPostPass(progBlur,postRT.bloomB.tex,postRT.bloomA,
    P=>gl.uniform2f(P.u.uDir,0,1/postRT.bloomA.h));
  }
 }
 drawPostPass(progComposite,postRT.scene.tex,null,P=>{
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,postRT.bloomA.tex);
  gl.uniform1i(P.u.uBloom,1);gl.activeTexture(gl.TEXTURE0);
  gl.uniform1f(P.u.uBloomI,bloomI);
  gl.uniform1f(P.u.uVig,(GFX_GRADES[gradeName]||GFX_GRADES.day).vig);
  setGfxUniforms(P);
 });
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 gl.viewport(0,0,glCv.width,glCv.height);
}
function render(t){
 if(lost||mode!=='land')return false;
 if(!initGL())return false;
 lastRenderT=t;
 const dt=lastFrameT?t-lastFrameT:16;lastFrameT=t;
 adaptQuality(Math.min(dt,80),t);
 fpsCount++;if(t-fpsT0>1000){stats.fps=Math.round(fpsCount*1000/(t-fpsT0));
  fpsCount=0;fpsT0=t;}
 if(glCv.style.display!=='block')glCv.style.display='block';
 if(W!==lastW||H!==lastH){lastW=W;lastH=H;resizeGL();}
 const st=site();if(!st)return false;
 const key=(st.id||'')+'|'+st.biome+'|'+st.type+'|'+Math.round(st.lon*10)+'|'+Math.round(st.lat*10);
 if(key!==siteKey){siteKey=key;terrSeed=hash2(st.lon*3.1,st.lat*2.7)*40;
  if(terrMesh)gl.deleteBuffer(terrMesh.buf);
  if(waterMesh)gl.deleteBuffer(waterMesh.buf);
  terrMesh=buildTerrain();waterMesh=buildWater();staticSig='';}
 if(terrQ!==quality){terrQ=quality;
  if(terrMesh){gl.deleteBuffer(terrMesh.buf);terrMesh=buildTerrain();}}
 const sig=signature();
 if(sig!==staticSig){staticSig=sig;buildStatic();}
 if(!seedBuf)makeSeeds();
 // كاميرا قريبة بزاوية ثابتة لتجربة Kenney: لا انسياب ولا اهتزاز ولا تتبع سحب
 const introAge=t-introT0;
 camPos=[0,cam.y,cam.z];
 const look=[0,cam.ly,cam.lz];
 const fov=cam.fov;
 VP=m4.mul(m4.persp(fov,W/H,0.1,90),m4.look(camPos,look,[0,1,0]));
 {const f=[look[0]-camPos[0],look[1]-camPos[1],look[2]-camPos[2]];
  const fl=Math.hypot(...f);camF=f.map(v=>v/fl);
  const r=[camF[2]*0-1*0,0,0]; // يُحسب بالأسفل
  let rx=-camF[2],rz=camF[0];const rl=Math.hypot(rx,rz)||1;
  camR=[rx/rl,0,rz/rl];
  camU=[camR[1]*camF[2]-camR[2]*camF[1],camR[2]*camF[0]-camR[0]*camF[2],
        camR[0]*camF[1]-camR[1]*camF[0]];}
 const bm=biome();
 fogCol=mixc(col(bm.sky[1]),col(st.pal.grass),0.24);
 skyAmb=mixc(col(bm.sky[0]),col('#ffffff'),0.14).map(v=>v*0.5);
 gndAmb=mixc(col(st.pal.grass),col('#8a6b45'),0.4).map(v=>v*0.42);
 windAmp=bm.weather==='wind'||bm.weather==='sand'?1.7:bm.weather==='rain'?1.25:1;
 gradeName='day'; // إضاءة واضحة ثابتة في تجربة Kenney
 frameNo++;
 const prof=GFX_Q.prof();
 postOn=false; // تجربة Kenney: بلا bloom ولا معالجة لاحقة
 if(postOn){postRT=gfxEnsurePost(gl,postRT,glCv.width,glCv.height,quality===2?0.5:0.35);
  if(!postRT)postOn=false;}
 const wantRefl=prof.refl>0&&(quality===2||frameNo%2===0);
 reflAmt=wantRefl?0.85:0;
 if(prof.refl>0)reflRT=gfxEnsureReflection(gl,reflRT,glCv.width,glCv.height,prof.refl);
 stats.tris=0;stats.draws=0;
 const{dyn,dynT}=buildDynamic(t);
 const drawWorld=(withWater)=>{
  drawSky(t);
  drawMesh(terrMesh,1);
  drawMesh(staticMesh,1);
  if(withWater)drawWater(waterMesh,t);
  drawMesh(dyn,1);
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  gl.depthMask(false);
  drawMesh(staticTrans,1);
  drawMesh(dynT,1);
  gl.depthMask(true);gl.disable(gl.BLEND);
 };
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LESS);
 // انعكاس مستوٍ: مشهد معكوس حول مستوى الماء في Render Target
 if(wantRefl&&reflRT){
  const mainVP=VP;
  VP=gfxMirroredVP(m4,camPos,look,fov,W/H,WATER_Y);
  gl.bindFramebuffer(gl.FRAMEBUFFER,reflRT.fbo);
  gl.viewport(0,0,reflRT.w,reflRT.h);
  gl.clearColor(fogCol[0],fogCol[1],fogCol[2],1);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  drawWorld(false);
  VP=mainVP;
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 }
 if(postOn){gl.bindFramebuffer(gl.FRAMEBUFFER,postRT.scene.fbo);}
 gl.viewport(0,0,glCv.width,glCv.height);
 gl.clearColor(fogCol[0],fogCol[1],fogCol[2],1);
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 drawWorld(true);
 // دخان وبخار
 const smokeN=quality===2?46:quality===1?30:16;
 for(const s of smokeSpots.slice(0,9)){
  drawPoints(0,s.small?Math.floor(smokeN*0.4):s.big?smokeN*2:smokeN,
    [s.x,s.y,s.z],s.steam?[0.96,0.98,1]:[0.72,0.72,0.74],t,s.big?2.4:s.steam?1.5:1.15);
 }
 // طقس: مطر بخطوط ورذاذ، وبقية الطقس جسيمات
 const w=bm.weather;
 const wN=quality===2?430:quality===1?260:130;
 const rInten=rainIntensity(bm);
 if(rInten>0)drawRain(t,rInten);
 if(w==='snow')drawPoints(2,Math.floor(wN*0.85),[0,0,0],null,t,0.9);
 else if(w==='sand'||w==='dust'||w==='wind'||w==='mist')
  drawPoints(3,Math.floor(wN*0.6),[0,0,0],
    w==='mist'?[0.95,0.97,1]:[0.92,0.8,0.58],t,w==='mist'?3.2:1.5);
 if(window.__KENNEY){
  const kenneyBuildings=S.buildings
   .filter(bd=>kenneyReadyType(bd.type))
   .map(bd=>{const[x,z]=cellW(bd.gx,bd.gy);return{type:bd.type,gx:bd.gx,gy:bd.gy,lvl:bd.lvl,prog:bd.prog,
     x,y:bd.type==='port'?WATER_Y+0.02:Math.max(terrH(x,z),-0.04),z};});
  let kenneyGhost=null;
  if(dragBuild&&kenneyReadyType(dragBuild.type)){
   let gx2,gz2,gy2;
   if(hoverCell){[gx2,gz2]=cellW(hoverCell.gx,hoverCell.gy);
    gy2=dragBuild.type==='port'?WATER_Y+0.02:Math.max(terrH(gx2,gz2),-0.04);}
   else{const p=unprojectGround(dragBuild.x,dragBuild.y);gx2=p[0];gz2=p[1];
    gy2=Math.max(terrH(gx2,gz2),WATER_Y);}
   kenneyGhost={type:dragBuild.type,gx:hoverCell?hoverCell.gx:-1,gy:hoverCell?hoverCell.gy:-1,
    lvl:1,prog:1,x:gx2,y:gy2+0.06,z:gz2,ghost:true,
    valid:!!(hoverCell&&canBuild(dragBuild.type,hoverCell.gx,hoverCell.gy))};
  }
  window.__KENNEY.render({width:W,height:H,camPos,look,fov,quality,
   reduced:GFX_Q.reduced,time:t,buildings:kenneyBuildings,ghost:kenneyGhost});
 }
 if(postOn)runBloomComposite();
 stats.post=postOn;stats.bloom=false;stats.fog=false;stats.fixedCamera=true;
 stats.refl=!!(wantRefl&&reflRT);stats.grade=gradeName;
 stats.rain=rInten;stats.gfxBytes=Math.round(((pbrTex?pbrTex.bytes:0)+
  (postOn&&postRT?postRT.bytes:0)+(reflRT?reflRT.bytes:0)+(rainGeo?rainGeo.bytes:0))/1024);
 computeLabels();window.__cineLabels=labelsData;
 return true;
}
function cellScreen(gx,gy){
 if(!ok||lost||mode!=='land')return null;
 const[x,z]=cellW(gx,gy);
 const p=project3(x,Math.max(terrH(x,z),WATER_Y),z);if(!p)return null;
 const[x2,z2]=cellW(gx+1,gy);const p2=project3(x2,0,z2);
 const[x3,z3]=cellW(gx,gy+1);const p3=project3(x3,0,z3);
 const cw=p2?Math.abs(p2.x-p.x):42,ch=p3?Math.abs(p3.y-p.y):30;
 return{x:p.x,y:p.y,s:clamp(cw/44,0.45,1.25),cw,ch:Math.max(ch,16)};
}
return{render,cellScreen,
 intro:()=>{introT0=performance.now()},
 setQuality:q=>{GFX_Q.set(q);applyQualityLevel();
  qCooldown=performance.now()+9000;},
 setReduced:v=>{GFX_Q.reduced=!!v;},
 setGrade:g=>{GFX_Q.forcedGrade=g||null;},
 stats:()=>Object.assign({},stats,{quality,mode:GFX_Q.mode,profile:GFX_Q.prof().name,
  reduced:GFX_Q.reduced,gl:ok&&!lost}),
 get ok(){return ok&&!lost}};
})();
window.__CINE=CINE;
/* طبقة التسميات والجسيمات فوق المشهد الثلاثي */
function drawLandOverlay(t){
 ctx.clearRect(0,0,W,H);
 const placed=[];
 ctx.textAlign='center';
 for(const L of (window.__cineLabels||[])){
  ctx.font='bold 9.5px Tahoma';
  const w=ctx.measureText(L.text).width+12;
  let x=clamp(L.x,w/2+3,W-w/2-3);const y=L.y;
  if(x-w/2<56&&y>105&&y<500)x=Math.min(56+w/2,W-w/2-3);
  if(x+w/2>W-54&&y>300&&y<640)x=Math.max(W-54-w/2,w/2+3);
  let yy=y;
  for(const off of [0,17,-17,34,-34,51]){
   yy=y+off;
   if(!placed.some(r=>Math.abs(r.x-x)<(r.w+w)/2+3&&Math.abs(r.y-yy)<16))break;
  }
  placed.push({x,y:yy,w});
  ctx.fillStyle=L.kind==='prov'?'rgba(20,83,45,.88)':'rgba(8,24,38,.78)';
  rr(x-w/2,yy,w,15,7.5);ctx.fill();
  ctx.strokeStyle='rgba(212,175,55,.55)';ctx.lineWidth=1;ctx.stroke();
  ctx.fillStyle=L.kind==='prov'?'#ffd968':'#f4ead2';
  ctx.fillText(L.text,x,yy+11);
  if(L.kind==='build'){
   ctx.fillStyle='rgba(23,58,84,.95)';rr(x-w/2+5,yy+17,w-10,4,2);ctx.fill();
   ctx.fillStyle='#ffd968';rr(x-w/2+5,yy+17,(w-10)*L.prog,4,2);ctx.fill();
  }
 }
 drawParticles();
 if(dragBuild){
  const okH=hoverCell&&canBuild(dragBuild.type,hoverCell.gx,hoverCell.gy);
  ctx.font='bold 12.5px Tahoma';ctx.textAlign='center';
  const label=BUILDINGS[dragBuild.type].name+' • '+fmt(BUILDINGS[dragBuild.type].cost)
    +(hoverCell?(okH?' — أفلت للبناء':' — لا يصلح هنا'):'');
  const w=ctx.measureText(label).width+20;
  const lx=clamp(dragBuild.x,w/2+4,W-w/2-4),ly=Math.max(120,dragBuild.y-112);
  ctx.fillStyle=okH?'rgba(20,83,45,.95)':'rgba(96,26,18,.95)';
  rr(lx-w/2,ly,w,24,12);ctx.fill();
  ctx.strokeStyle='#ffd968';ctx.lineWidth=1.2;ctx.stroke();
  ctx.fillStyle='#fff';ctx.fillText(label,lx,ly+16);
 }
 // اسم الدولة
 ctx.font='bold 13.5px Tahoma';ctx.textAlign='center';
 const label='🏳️ '+S.stateName;
 const lw=ctx.measureText(label).width+26;
 ctx.fillStyle='rgba(8,24,38,.78)';rr(W/2-lw/2,126,lw,24,12);ctx.fill();
 ctx.strokeStyle='rgba(212,175,55,.7)';ctx.lineWidth=1.2;ctx.stroke();
 ctx.fillStyle='#ffd968';ctx.fillText(label,W/2,142);
}
/*CINE-END*/
/* واجهة اختبار آلي (إحداثيات حقيقية للمس) */
window.__D={get S(){return S},get mode(){return mode},cellPos,project,SITES,COUNTRIES,canBuild,isWater,
 setSpeed:v=>{S.speed=v;S.paused=false},rotate:(lon,lat)=>{globeLon=lon;globeLat=lat},tick:tickMonth,goalText,nextGoal,avgTrust,
 dockCenter:type=>{const el=document.querySelector('.ditem[data-type="'+type+'"]');el.scrollIntoView({inline:'center',block:'nearest'});
  const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}},
 makeSite,bricsAt,selectFree:(lon,lat)=>{const inside=bricsAt(lon,lat);if(inside)return{ok:false,inside:inside.id};selectSite(makeSite(lon,lat));globeLon=lon;return{ok:true,site:selSite}},
  sitePin:id=>{const s=SITES.find(x=>x.id===id);const r=$('app').getBoundingClientRect();const p=project(s.lon,s.lat);return{x:p.x+r.left,y:p.y+r.top,visible:p.visible}},
 countryPin:id=>{const c=COUNTRIES.find(x=>x.id===id);const r=$('app').getBoundingClientRect();const p=project(c.lon,c.lat);return{x:p.x+r.left,y:p.y+r.top,visible:p.visible}},
 cellCenter:(gx,gy)=>{const r=$('app').getBoundingClientRect();const p=cellPos(gx,gy);return{x:p.x+r.left,y:p.y+r.top}},
 mission:()=>M,winSheet,cine:()=>window.__CINE?__CINE.stats():null,cineSetQuality:q=>window.__CINE&&__CINE.setQuality(q),cineSetGrade:g=>window.__CINE&&__CINE.setGrade(g),cineSetReduced:v=>window.__CINE&&__CINE.setReduced(v),reset:()=>window.startNewCountry&&window.startNewCountry()};


;Object.assign(window,{`+ue.join(`,`)+`});`;Function(e)()})();let e=setInterval(()=>{if(w)return;let e=de();if(!e)return;let t=e.S;if(a(JSON.parse(JSON.stringify(t))),t.started&&!Se.current&&(Se.current=!0,!localStorage.getItem(`ten-ten-diff-applied`))){let e=ee[c];t.money=Math.round(t.money*e.money),t.food=Math.round(t.food*e.food),t.sat=Math.max(0,Math.min(100,t.sat+e.sat)),localStorage.setItem(`ten-ten-diff-applied`,`1`)}let n=t.year+`-`+t.month;t.started&&n!==Ce.current&&(Ce.current=n,s(e=>{let n=[...e,{year:t.year,month:t.month,money:t.money,food:t.food,pop:t.pop,sat:t.sat,leg:t.leg}].slice(-240);return localStorage.setItem(`ten-ten-history`,JSON.stringify(n)),n}));let r=te(o);r&&d(r),t.started&&t.bricsStage===0&&!t.bricsInvited&&(localStorage.getItem(`ten-ten-track`)||`play`)===`play`&&ce(()=>Promise.resolve().then(()=>St).then(n=>()=>{let r=n.computeReadiness(t,e.COUNTRIES||[]);r.overall>=65&&r.canApply&&e.S.bricsStage===0&&(e.S.bricsStage=1,e.S.bricsInvited=!0,localStorage.setItem(`dawlati-save-v1`,JSON.stringify(e.S)),me(!0))}),void 0,import.meta.url).catch(()=>{})},700);return()=>clearInterval(e)},[]);let M=()=>de(),we=e=>{let t=M();t&&(t.S.tax=e)},Te=(e,t)=>{let n=M();if(!n)return;let r=n.S;e===`money`?r.money+=t:e===`food`?r.food+=t:r.energy+=t,localStorage.setItem(`dawlati-save-v1`,JSON.stringify(r))},Ee=()=>{let e=M();e&&e.S.bricsStage===0&&(e.S.bricsStage=1,localStorage.setItem(`dawlati-save-v1`,JSON.stringify(e.S)),t(null))},et=e=>{e===`land`?(t(null),i?.started&&window.setMode?.(`land`)):e===`world`?(t(null),window.setMode?.(`world`)):t(e)},tt=(e,t)=>{let n={name:e.trim()||`ضيف`,guest:t,at:new Date().toISOString()};localStorage.setItem(`ten-ten-profile-v1`,JSON.stringify(n)),h(n),_(n.name),se(!1),ae(!0)},nt=e=>{let n=e===`simulation`?`simulation`:`play`;localStorage.setItem(`ten-ten-track`,n),pe(n),sessionStorage.setItem(`ten-ten-entered`,`1`),b(!0),re(!1),r(!1),e===`simulation`?t(`simulation`):e===`continue`||i?.started?(t(`journey`),window.setMode?.(`land`)):t(null)},rt=e=>{let t=M();t&&(e(t.S),localStorage.setItem(`dawlati-save-v1`,JSON.stringify(t.S)),a(JSON.parse(JSON.stringify(t.S))))};return D.jsxs(`div`,{className:(he?`bigfont `:``)+(k?`reduced`:``),children:[D.jsxs(`div`,{id:`app`,children:[D.jsx(`canvas`,{id:`gl`}),D.jsx(`canvas`,{id:`kenney`}),D.jsx(`canvas`,{id:`cv`}),D.jsx(`div`,{id:`cineVin`}),D.jsxs(`div`,{className:`hud`,id:`hud`,style:{display:`none`},children:[D.jsxs(`div`,{className:`hudrow`,children:[D.jsxs(`button`,{className:`pill`,id:`lvlBtn`,children:[D.jsx(`b`,{id:`lvlTxt`,children:`المستوى ١`}),D.jsx(`span`,{id:`lvlName`,children:`بناء الدولة`})]}),D.jsxs(`div`,{className:`pill`,id:`pMoney`,children:[D.jsx(`b`,{children:`—`}),D.jsx(`span`,{children:`الخزانة`})]}),D.jsxs(`div`,{className:`pill`,id:`pFood`,children:[D.jsx(`b`,{children:`—`}),D.jsx(`span`,{children:`الغذاء`})]}),D.jsxs(`div`,{className:`pill secondary`,id:`pPop`,children:[D.jsx(`b`,{children:`—`}),D.jsx(`span`,{children:`السكان`})]}),D.jsxs(`div`,{className:`pill`,id:`pSat`,children:[D.jsx(`b`,{children:`—`}),D.jsx(`span`,{children:`الرضا`})]}),D.jsxs(`div`,{className:`pill secondary`,id:`pLeg`,children:[D.jsx(`b`,{children:`—`}),D.jsx(`span`,{children:`الشرعية`})]})]}),D.jsxs(`div`,{id:`obj`,children:[D.jsx(`span`,{className:`dot`}),D.jsx(`span`,{id:`objTxt`})]})]}),D.jsxs(`div`,{id:`side`,style:{display:`none`},children:[D.jsxs(`button`,{className:`sbtn`,id:`btnWorld`,"aria-label":`العالم`,children:[D.jsx(pr,{size:24}),D.jsx(`small`,{children:`العالم`})]}),D.jsxs(`button`,{className:`sbtn`,id:`btnProv`,"aria-label":`المحافظات`,children:[D.jsx(Er,{size:24}),D.jsx(`small`,{children:`محافظات`})]}),D.jsxs(`button`,{className:`sbtn`,id:`btnEvent`,"aria-label":`قرار`,children:[D.jsx(ai,{size:24}),D.jsx(`small`,{children:`قرار`}),D.jsx(`span`,{className:`bdg`,id:`evBdg`,style:{display:`none`},children:`!`})]}),D.jsxs(`button`,{className:`sbtn`,id:`btnSpeed`,"aria-label":`السرعة`,children:[D.jsx(ti,{size:24}),D.jsx(`small`,{children:`سرعة`})]})]}),D.jsxs(`div`,{id:`bubble`,style:{display:`none`},children:[D.jsx(`div`,{id:`bubbleTxt`}),D.jsx(`img`,{id:`bubbleImg`,alt:``})]}),D.jsx(`div`,{id:`toast`}),D.jsxs(`div`,{id:`dock`,style:{display:`none`},children:[D.jsxs(`div`,{id:`dockTitle`,children:[D.jsx(`span`,{children:`اسحب المبنى بإصبعك وحطّه على الأرض`}),D.jsx(`b`,{id:`dateTxt`})]}),D.jsx(`div`,{id:`dockItems`})]}),D.jsxs(`div`,{id:`foundBar`,children:[D.jsx(`div`,{style:{fontSize:18,fontWeight:`bold`,color:`#ffd968`},children:`Ten Ten`}),D.jsxs(`div`,{style:{fontSize:14,fontWeight:`bold`,color:`#ffd968`},children:[`أرضك حرة: اسحب الكرة واضغط أي مكان خارج دول بريكس الأعضاء (`,_e(),`)`]}),D.jsx(`div`,{id:`siteInfo`}),D.jsxs(`div`,{className:`row`,style:{marginTop:7,alignItems:`center`},children:[D.jsx(`input`,{type:`text`,id:`stateName`,defaultValue:`دولة Ten Ten`,maxLength:18,style:{flex:1.2},"aria-label":`اسم الدولة`}),D.jsxs(`button`,{className:`bigbtn`,id:`foundBtn`,style:{flex:2,marginTop:0},children:[D.jsx(Sr,{size:22}),` تأسيس الدولة هنا`]})]})]}),D.jsx(`div`,{className:`sheetWrap`,id:`sheetWrap`,children:D.jsx(`div`,{className:`sheet`,id:`sheet`})})]}),y&&D.jsx(`img`,{className:`miniLogo`,"data-testid":`mini-logo`,src:`assets/ten-ten-logo-v9.webp`,alt:`Ten Ten`}),y&&fe===`play`&&i&&!i.started&&D.jsx(`div`,{className:`diffbar`,role:`group`,"aria-label":`مستوى الصعوبة`,children:Object.keys(ee).map(e=>D.jsx(`button`,{"aria-pressed":c===e,onClick:()=>{l(e),localStorage.setItem(`ten-ten-difficulty`,e),localStorage.removeItem(`ten-ten-diff-applied`)},children:ee[e].label},e))}),y&&fe===`play`&&D.jsxs(`nav`,{className:`shellnav`,"aria-label":`تنقل Ten Ten`,children:[D.jsxs(`button`,{"aria-label":`المدينة`,"aria-pressed":!e&&!n,onClick:()=>{t(null),r(!1),window.setMode?.(`land`)},children:[D.jsx(vr,{size:25}),D.jsx(`small`,{children:`المدينة`})]}),D.jsxs(`button`,{"aria-label":`رحلة Ten Ten`,"aria-pressed":e===`journey`,onClick:()=>{r(!1),t(e===`journey`?null:`journey`)},children:[D.jsx(En,{size:25}),D.jsx(`small`,{children:`الرحلة`})]}),D.jsxs(`button`,{"aria-label":`أنظمة Ten Ten`,"aria-pressed":e===`legacy`,onClick:()=>{r(!1),t(e===`legacy`?null:`legacy`)},children:[D.jsx(ri,{size:25}),D.jsx(`small`,{children:`الأنظمة`})]}),D.jsxs(`button`,{"aria-label":`العالم`,onClick:()=>{t(null),r(!1),document.getElementById(`btnWorld`)?.click()},children:[D.jsx(pr,{size:25}),D.jsx(`small`,{children:`العالم`})]}),D.jsxs(`button`,{"aria-label":`المزيد`,"aria-pressed":n,onClick:()=>r(!n),children:[D.jsx(wr,{size:25}),D.jsx(`small`,{children:`المزيد`})]})]}),y&&fe===`simulation`&&D.jsxs(`nav`,{className:`shellnav`,"aria-label":`تنقل مسار المحاكاة`,children:[D.jsxs(`button`,{"aria-label":`محاكاة`,"aria-pressed":e===`simulation`,onClick:()=>{r(!1),t(`simulation`)},children:[D.jsx(_r,{size:25}),D.jsx(`small`,{children:`المحاكاة`})]}),D.jsxs(`button`,{"aria-label":`أكاديمية BRICS`,"aria-pressed":e===`academy`,onClick:()=>{r(!1),t(`academy`)},children:[D.jsx(hr,{size:25}),D.jsx(`small`,{children:`الأكاديمية`})]}),D.jsxs(`button`,{"aria-label":`مركز التعاون`,"aria-pressed":e===`coop`,onClick:()=>{r(!1),t(`coop`)},children:[D.jsx(pr,{size:25}),D.jsx(`small`,{children:`التعاون`})]}),D.jsxs(`button`,{"aria-label":`الإعدادات`,"aria-pressed":e===`settings`,onClick:()=>{r(!1),t(`settings`)},children:[D.jsx(si,{size:25}),D.jsx(`small`,{children:`الإعدادات`})]}),D.jsxs(`button`,{"aria-label":`تبديل المسار`,onClick:()=>{sessionStorage.removeItem(`ten-ten-entered`),b(!1),re(!0),t(null)},children:[D.jsx(wr,{size:25}),D.jsx(`small`,{children:`المساران`})]})]}),O&&D.jsxs(`div`,{className:`inviteBanner`,role:`alert`,"data-testid":`brics-invite`,children:[D.jsx(`b`,{children:`بريكس يدعوك بنفسه`}),D.jsx(`span`,{children:`وصلت دولتك مستوى كبيرًا ولم تنتظر طلبك: قُبلت دولةً مهتمة، والكرسي الثاني عشر اقترب.`}),D.jsx(`button`,{onClick:()=>{me(!1),t(`readiness`)},children:`افتح ملف بريكس`}),D.jsx(`button`,{"aria-label":`إغلاق الدعوة`,onClick:()=>me(!1),children:`✕`})]}),y&&n&&D.jsx(`div`,{className:`moreSheet`,role:`dialog`,"aria-label":`المزيد`,children:D.jsxs(`div`,{className:`moreGrid`,children:[yi.filter(e=>![`journey`,`legacy`,`simulation`,`academy`,`coop`].includes(e.id)).map(e=>{let n=e.icon;return D.jsxs(`button`,{"aria-label":e.label,onClick:()=>{r(!1),t(e.id)},children:[D.jsx(n,{size:26}),D.jsx(`small`,{children:e.label})]},e.id)}),D.jsxs(`button`,{"aria-label":`المحافظات`,onClick:()=>{r(!1),document.getElementById(`btnProv`)?.click()},children:[D.jsx(Er,{size:26}),D.jsx(`small`,{children:`المحافظات`})]}),D.jsxs(`button`,{"aria-label":`قرار`,onClick:()=>{r(!1),document.getElementById(`btnEvent`)?.click()},children:[D.jsx(ai,{size:26}),D.jsx(`small`,{children:`قرار`})]}),D.jsxs(`button`,{"aria-label":`السرعة`,onClick:()=>document.getElementById(`btnSpeed`)?.click(),children:[D.jsx(ti,{size:26}),D.jsx(`small`,{children:`السرعة`})]})]})}),y&&e&&i&&D.jsxs(`section`,{className:`panel scenePanel`,role:`dialog`,"aria-label":yi.find(t=>t.id===e)?.label,children:[D.jsx(`img`,{className:`sceneBg`,src:yi.find(t=>t.id===e)?.img,alt:``}),D.jsx(`div`,{className:`sceneShade`}),D.jsx(`img`,{className:`sceneHero`,src:yi.find(t=>t.id===e)?.who,alt:``}),(()=>{let t=yi.find(t=>t.id===e)?.icon;return D.jsxs(`div`,{className:`sceneTitle`,children:[t&&D.jsx(t,{size:30}),D.jsx(`b`,{children:yi.find(t=>t.id===e)?.label})]})})(),D.jsx(`button`,{className:`sceneClose`,onClick:()=>t(null),"aria-label":`إغلاق`,children:`✕`}),D.jsxs(`div`,{className:`sceneBody`,children:[e===`journey`&&D.jsx(vi,{S:i,countries:M()?.COUNTRIES||[],go:et,mutate:rt}),e===`economy`&&D.jsx(ve,{S:i,hist:o,setTax:we}),e===`politics`&&D.jsx(A,{S:i,hist:o}),e===`diplomacy`&&D.jsx(j,{S:i,countries:M()?.COUNTRIES||[]}),e===`military`&&D.jsx(ye,{S:i}),e===`history`&&D.jsx(be,{hist:o}),e===`academy`&&D.jsx(ut,{}),e===`readiness`&&D.jsx(an,{S:i,countries:M()?.COUNTRIES||[],apply:Ee}),e===`simulation`&&D.jsx(sn,{grant:Te,S:i,mutate:rt}),e===`coop`&&D.jsx(cn,{S:i}),e===`legacy`&&D.jsx(fn,{track:fe,S:i,countries:M()?.COUNTRIES||[],mutate:rt,openPanel:e=>t(e),openWorldMission:e=>{t(null),window.setMode?.(`world`),window.startMission?.(e)}}),e===`settings`&&D.jsxs(`div`,{children:[D.jsx(`h2`,{children:`الإعدادات والحفظ`}),D.jsxs(`p`,{children:[`الحساب المحلي: `,D.jsx(`b`,{children:m?.name||`ضيف`}),m?.guest?` (ضيف)`:``,` `,D.jsx(`button`,{onClick:()=>{sessionStorage.removeItem(`ten-ten-entered`),b(!1),re(!1),t(null)},children:`تسجيل الدخول من جديد`})]}),D.jsxs(`p`,{className:`muted`,children:[`آخر حفظ: `,u?new Date(u).toLocaleString(`ar-EG`):`—`,` (حفظ Ten Ten، مع ترحيل تلقائي من الحفظ القديم)`]}),D.jsxs(`label`,{children:[`جودة الرسومات `,D.jsxs(`select`,{"aria-label":`جودة الرسومات`,onChange:e=>M()?.cineSetQuality(e.target.value),children:[D.jsx(`option`,{value:`auto`,children:`تلقائي`}),D.jsx(`option`,{value:`low`,children:`منخفضة`}),D.jsx(`option`,{value:`med`,children:`متوسطة`}),D.jsx(`option`,{value:`high`,children:`عالية`})]})]}),D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:`خط أكبر`}),D.jsx(`input`,{type:`checkbox`,checked:he,onChange:e=>ge(e.target.checked),"aria-label":`خط أكبر`})]}),D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:`تقليل الحركة`}),D.jsx(`input`,{type:`checkbox`,checked:k,onChange:e=>{xe(e.target.checked),M()?.cineSetReduced(e.target.checked)},"aria-label":`تقليل الحركة`})]}),D.jsxs(`div`,{className:`prow`,children:[D.jsx(`span`,{children:`كتم الصوت`}),D.jsx(`input`,{type:`checkbox`,"aria-label":`كتم الصوت`,onChange:e=>{let t=M();t&&(t.S.muted=e.target.checked)}})]}),D.jsx(`button`,{onClick:()=>{let e=te(o);e&&d(e)},children:`حفظ يدوي الآن`}),` `,D.jsx(`button`,{onClick:()=>{let e=document.createElement(`a`);e.href=URL.createObjectURL(new Blob([localStorage.getItem(`ten-ten-save-v2`)||``],{type:`application/json`})),e.download=`ten-ten-save.json`,e.click()},children:`تصدير الحفظ`}),` `,D.jsxs(`label`,{children:[`استيراد `,D.jsx(`input`,{type:`file`,accept:`.json`,"aria-label":`استيراد الحفظ`,onChange:async e=>{let t=e.target.files?.[0];if(t)try{E(await t.text()),location.reload()}catch{alert(`ملف حفظ غير صالح`)}}})]}),f?D.jsxs(`span`,{children:[`متأكد؟ سيضيع التقدم. `,D.jsx(`button`,{onClick:()=>ne(),children:`نعم، ابدأ من جديد`}),D.jsx(`button`,{onClick:()=>p(!1),children:`إلغاء`})]}):D.jsx(`button`,{onClick:()=>p(!0),children:`إعادة تشغيل من الصفر`})]})]})]}),!y&&ie&&D.jsxs(`main`,{className:`logoPage`,"data-testid":`logo-page`,"aria-label":`Ten Ten`,children:[D.jsx(bi,{}),D.jsx(`img`,{className:`logoPageImg`,src:`assets/ten-ten-logo-v9.webp`,alt:`شعار Ten Ten`}),D.jsx(`h1`,{children:`ابنِ دولتك`}),D.jsx(`p`,{children:`واجلس على الكرسي الثاني عشر`}),D.jsx(`button`,{className:`bigbtn logoPageBtn`,"data-testid":`logo-continue`,onClick:()=>{ae(!1),oe?(se(!1),nt(`continue`)):re(!0)},children:oe?`متابعة دولتك`:`ابدأ الرحلة`})]}),!y&&!ie&&D.jsxs(`main`,{className:`welcome`,"data-testid":`welcome-screen`,"aria-label":`شاشة ترحيب Ten Ten`,children:[D.jsx(bi,{}),D.jsxs(`section`,{className:`welcomeCard`,children:[D.jsx(`img`,{className:`welcomeLogo`,src:`assets/ten-ten-logo-v9.webp`,alt:`شعار Ten Ten: بوابة ذهبية وكرسي فارغ أمام الكرة الأرضية`}),D.jsx(`h1`,{className:`srOnly`,children:`Ten Ten`}),C?D.jsxs(D.Fragment,{children:[D.jsxs(`h2`,{children:[`اختر مسارك، `,m?.name||g||`ضيف`]}),D.jsxs(`div`,{className:`pathGrid`,children:[D.jsxs(`button`,{"data-testid":`path-play`,onClick:()=>nt(`play`),children:[D.jsx(`img`,{src:`assets/ten-ten-play-v8.webp`,alt:``}),D.jsxs(`b`,{children:[D.jsx(Sr,{size:24}),` مسار اللعب`]}),D.jsxs(`span`,{children:[i?.started?`متابعة بناء دولتك`:`ابنِ بلدك من أرض حرة`,` وتقدّم بالتجارب والتحالفات والقوة العسكرية والسياسة حتى تطلب الانضمام إلى بريكس — أو يدعوك بريكس بنفسه.`]})]}),D.jsxs(`button`,{"data-testid":`path-simulation`,onClick:()=>nt(`simulation`),children:[D.jsx(`img`,{src:`assets/ten-ten-simulation-v8.webp`,alt:``}),D.jsxs(`b`,{children:[D.jsx(hr,{size:24}),` مسار المحاكاة`]}),D.jsx(`span`,{children:`للجامعات والمدارس ومراكز الشباب: وفود تحاكي دول بريكس وتتفاوض وتتعلم بالتجربة.`})]})]}),D.jsx(`div`,{className:`welcomeDiff`,role:`group`,"aria-label":`مستوى الصعوبة`,children:Object.keys(ee).map(e=>D.jsx(`button`,{"aria-pressed":c===e,onClick:()=>{l(e),localStorage.setItem(`ten-ten-difficulty`,e),localStorage.removeItem(`ten-ten-diff-applied`)},children:ee[e].label},e))}),i?.started&&D.jsxs(`button`,{className:`welcomeContinue`,"data-testid":`continue-save-path`,onClick:()=>nt(`continue`),children:[`متابعة الحفظ: `,i.stateName]})]}):D.jsxs(D.Fragment,{children:[D.jsx(`h2`,{children:m&&!m.guest?`أهلًا بعودتك، `+m.name:`تسجيل الدخول`}),D.jsxs(`label`,{className:`welcomeLabel`,children:[D.jsxs(`span`,{className:`welcomeLabelRow`,children:[D.jsx(pi,{size:18}),` اسم اللاعب`]}),D.jsx(`input`,{"data-testid":`player-name`,value:g,maxLength:24,autoComplete:`name`,onChange:e=>_(e.target.value),placeholder:`اكتب اسمك يا بطل`})]}),D.jsx(`button`,{className:`bigbtn welcomeMain`,"data-testid":`local-login`,onClick:()=>tt(g,!1),children:m&&!m.guest?`دخول بحسابي المحلي`:`إنشاء حساب محلي والدخول`}),D.jsx(`button`,{className:`welcomeGhost`,"data-testid":`guest-login`,onClick:()=>tt(`ضيف`,!0),children:`الدخول كضيف`}),D.jsx(`p`,{className:`muted`,children:`الحساب محلي على هذا الجهاز لحفظ اسمك وتقدمك؛ لا كلمة سر ولا حساب خارجي.`}),i?.started&&D.jsxs(`button`,{className:`welcomeContinue`,"data-testid":`continue-save`,onClick:()=>{if(!m){let e={name:(g||`ضيف`).trim()||`ضيف`,guest:!g,at:new Date().toISOString()};localStorage.setItem(`ten-ten-profile-v1`,JSON.stringify(e)),h(e)}se(!0),ae(!0)},children:[`متابعة الحفظ: `,i.stateName]})]})]})]})]})},{})}));