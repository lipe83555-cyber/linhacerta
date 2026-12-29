/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).leaflet={})}(this,function(t){"use strict";function l(t){for(var e,i,n=1,o=arguments.length;n<o;n++)for(e in i=arguments[n])t[e]=i[e];return t}var R=Object.create||function(t){return N.prototype=t,new N};function N(){}function a(t,e){var i,n=Array.prototype.slice;return t.bind?t.bind.apply(t,n.call(arguments,1)):(i=n.call(arguments,2),function(){return t.apply(e,i.length?i.concat(n.call(arguments)):arguments)})}var D=0;function h(t){return"_leaflet_id"in t||(t._leaflet_id=++D),t._leaflet_id}function j(t,e,i){var n,o,s=function(){n=!1,o&&(r.apply(i,o),o=!1)},r=function(){n?o=arguments:(t.apply(i,arguments),setTimeout(s,e),n=!0)};return r}function H(t,e,i){var n=e[1],e=e[0],o=n-e;return t===n&&i?t:((t-e)%o+o)%o+e}function u(){return!1}function i(t,e){return!1===e?t:(e=Math.pow(10,void 0===e?6:e),Math.round(t*e)/e)}function W(t){return t.trim?t.trim():t.replace(/^\s+|\s+$/g,"")}function F(t){return W(t).split(/\s+/)}function c(t,e){for(var i in Object.prototype.hasOwnProperty.call(t,"options")||(t.options=t.options?R(t.options):{}),e)t.options[i]=e[i];return t.options}function U(t,e,i){var n,o=[];for(n in t)o.push(encodeURIComponent(i?n.toUpperCase():n)+"="+encodeURIComponent(t[n]));return(e&&-1!==e.indexOf("?")?"&":"?")+o.join("&")}var V=/\{ *([\w_ -]+) *\}/g;function q(t,i){return t.replace(V,function(t,e){e=i[e];if(void 0===e)throw new Error("No value provided for variable "+t);return e="function"==typeof e?e(i):e})}var d=Array.isArray||function(t){return"[object Array]"===Object.prototype.toString.call(t)};function G(t,e){for(var i=0;i<t.length;i++)if(t[i]===e)return i;return-1}var K="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function Y(t){return window["webkit"+t]||window["moz"+t]||window["ms"+t]}var X=0;function J(t){var e=+new Date,i=Math.max(0,16-(e-X));return X=e+i,window.setTimeout(t,i)}var $=window.requestAnimationFrame||Y("RequestAnimationFrame")||J,Q=window.cancelAnimationFrame||Y("CancelAnimationFrame")||Y("CancelRequestAnimationFrame")||function(t){window.clearTimeout(t)};function x(t,e,i){if(!i||$!==J)return $.call(window,a(t,e));t.call(e)}function r(t){t&&Q.call(window,t)}var tt={__proto__:null,extend:l,create:R,bind:a,get lastId(){return D},stamp:h,throttle:j,wrapNum:H,falseFn:u,formatNum:i,trim:W,splitWords:F,setOptions:c,getParamString:U,template:q,isArray:d,indexOf:G,emptyImageUrl:K,requestFn:$,cancelFn:Q,requestAnimFrame:x,cancelAnimFrame:r};function et(){}et.extend=function(t){function e(){c(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()}var i,n=e.__super__=this.prototype,o=R(n);for(i in(o.constructor=e).prototype=o,this)Object.prototype.hasOwnProperty.call(this,i)&&"prototype"!==i&&"__super__"!==i&&(e[i]=this[i]);if(t.statics&&l(e,t.statics),t.includes){var s=t.includes;if("undefined"!=typeof L&&L&&L.Mixin){s=d(s)?s:[s];for(var r=0;r<s.length;r++)s[r]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",(new Error).stack)}l.apply(null,[o].concat(t.includes))}return l(o,t),delete o.statics,delete o.includes,o.options&&(o.options=n.options?R(n.options):{},l(o.options,t.options)),o._initHooks=[],o.callInitHooks=function(){if(!this._initHooksCalled){n.callInitHooks&&n.callInitHooks.call(this),this._initHooksCalled=!0;for(var t=0,e=o._initHooks.length;t<e;t++)o._initHooks[t].call(this)}},e},et.include=function(t){var e=this.prototype.options;return l(this.prototype,t),t.options&&(this.prototype.options=e,this.mergeOptions(t.options)),this},et.mergeOptions=function(t){return l(this.prototype.options,t),this},et.addInitHook=function(t){var e=Array.prototype.slice.call(arguments,1),i="function"==typeof t?t:function(){this[t].apply(this,e)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(i),this};var e={on:function(t,e,i){if("object"==typeof t)for(var n in t)this._on(n,t[n],e);else for(var o=0,s=(t=F(t)).length;o<s;o++)this._on(t[o],e,i);return this},off:function(t,e,i){if(arguments.length)if("object"==typeof t)for(var n in t)this._off(n,t[n],e);else{t=F(t);for(var o=1===arguments.length,s=0,r=t.length;s<r;s++)o?this._off(t[s]):this._off(t[s],e,i)}else delete this._events;return this},_on:function(t,e,i,n){"function"!=typeof e?console.warn("wrong listener type: "+typeof e):!1===this._listens(t,e,i)&&(e={fn:e,ctx:i=i===this?void 0:i},n&&(e.once=!0),this._events=this._events||{},this._events[t]=this._events[t]||[],this._events[t].push(e))},_off:function(t,e,i){var n,o,s;if(this._events&&(n=this._events[t]))if(1===arguments.length){if(this._firingCount)for(o=0,s=n.length;o<s;o++)n[o].fn=u;delete this._events[t]}else"function"!=typeof e?console.warn("wrong listener type: "+typeof e):!1!==(e=this._listens(t,e,i))&&(i=n[e],this._firingCount&&(i.fn=u,this._events[t]=n=n.slice()),n.splice(e,1))},fire:function(t,e,i){if(this.listens(t,i)){var n=l({},e,{type:t,target:this,sourceTarget:e&&e.sourceTarget||this});if(this._events){var o=this._events[t];if(o){this._firingCount=this._firingCount+1||1;for(var s=0,r=o.length;s<r;s++){var a=o[s],h=a.fn;a.once&&this.off(t,h,a.ctx),h.call(a.ctx||this,n)}this._firingCount--}}i&&this._propagateEvent(n)}return this},listens:function(t,e,i,n){"string"!=typeof t&&console.warn('"string" type argument expected');var o=e,s=("function"!=typeof e&&(n=!!e,i=o=void 0),this._events&&this._events[t]);if(s&&s.length&&!1!==this._listens(t,o,i))return!0;if(n)for(var r in this._eventParents)if(this._eventParents[r].listens(t,e,i,n))return!0;return!1},_listens:function(t,e,i){if(this._events){var n=this._events[t]||[];if(!e)return!!n.length;i===this&&(i=void 0);for(var o=0,s=n.length;o<s;o++)if(n[o].fn===e&&n[o].ctx===i)return o}return!1},once:function(t,e,i){if("object"==typeof t)for(var n in t)this._on(n,t[n],e,!0);else for(var o=0,s=(t=F(t)).length;o<s;o++)this._on(t[o],e,i,!0);return this},addEventParent:function(t){return this._eventParents=this._eventParents||{},this._eventParents[h(t)]=t,this},removeEventParent:function(t){return this._eventParents&&delete this._eventParents[h(t)],this},_propagateEvent:function(t){for(var e in this._eventParents)this._eventParents[e].fire(t.type,l({layer:t.target,propagatedFrom:t.target},t),!0)}},it=(e.addEventListener=e.on,e.removeEventListener=e.clearAllEventListeners=e.off,e.addOneTimeEventListener=e.once,e.fireEvent=e.fire,e.hasEventListeners=e.listens,et.extend(e));function p(t,e,i){this.x=i?Math.round(t):t,this.y=i?Math.round(e):e}var nt=Math.trunc||function(t){return 0<t?Math.floor(t):Math.ceil(t)};function m(t,e,i){return t instanceof p?t:d(t)?new p(t[0],t[1]):null==t?t:"object"==typeof t&&"x"in t&&"y"in t?new p(t.x,t.y):new p(t,e,i)}function f(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}function _(t,e){return!t||t instanceof f?t:new f(t,e)}function s(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}function g(t,e){return t instanceof s?t:new s(t,e)}function v(t,e,i){if(isNaN(t)||isNaN(e))throw new Error("Invalid LatLng object: ("+t+", "+e+")");this.lat=+t,this.lng=+e,void 0!==i&&(this.alt=+i)}function w(t,e,i){return t instanceof v?t:d(t)&&"object"!=typeof t[0]?3===t.length?new v(t[0],t[1],t[2]):2===t.length?new v(t[0],t[1]):null:null==t?t:"object"==typeof t&&"lat"in t?new v(t.lat,"lng"in t?t.lng:t.lon,t.alt):void 0===e?null:new v(t,e,i)}p.prototype={clone:function(){return new p(this.x,this.y)},add:function(t){return this.clone()._add(m(t))},_add:function(t){return this.x+=t.x,this.y+=t.y,this},subtract:function(t){return this.clone()._subtract(m(t))},_subtract:function(t){return this.x-=t.x,this.y-=t.y,this},divideBy:function(t){return this.clone()._divideBy(t)},_divideBy:function(t){return this.x/=t,this.y/=t,this},multiplyBy:function(t){return this.clone()._multiplyBy(t)},_multiplyBy:function(t){return this.x*=t,this.y*=t,this},scaleBy:function(t){return new p(this.x*t.x,this.y*t.y)},unscaleBy:function(t){return new p(this.x/t.x,this.y/t.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=nt(this.x),this.y=nt(this.y),this},distanceTo:function(t){var e=(t=m(t)).x-this.x,t=t.y-this.y;return Math.sqrt(e*e+t*t)},equals:function(t){return(t=m(t)).x===this.x&&t.y===this.y},contains:function(t){return t=m(t),Math.abs(t.x)<=Math.abs(this.x)&&Math.abs(t.y)<=Math.abs(this.y)},toString:function(){return"Point("+i(this.x)+", "+i(this.y)+")"}},f.prototype={extend:function(t){var e,i;if(t){if(t instanceof p||"number"==typeof t[0]||"x"in t)e=i=m(t);else if(e=(t=_(t)).min,i=t.max,!e||!i)return this;this.min||this.max?(this.min.x=Math.min(e.x,this.min.x),this.max.x=Math.max(i.x,this.max.x),this.min.y=Math.min(e.y,this.min.y),this.max.y=Math.max(i.y,this.max.y)):(this.min=e.clone(),this.max=i.clone())}return this},getCenter:function(t){return m((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,t)},getBottomLeft:function(){return m(this.min.x,this.max.y)},getTopRight:function(){return m(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(t){var e,i;return(t=("number"==typeof t[0]||t instanceof p?m:_)(t))instanceof f?(e=t.min,i=t.max):e=i=t,e.x>=this.min.x&&i.x<=this.max.x&&e.y>=this.min.y&&i.y<=this.max.y},intersects:function(t){t=_(t);var e=this.min,i=this.max,n=t.min,t=t.max,o=t.x>=e.x&&n.x<=i.x,t=t.y>=e.y&&n.y<=i.y;return o&&t},overlaps:function(t){t=_(t);var e=this.min,i=this.max,n=t.min,t=t.max,o=t.x>e.x&&n.x<i.x,t=t.y>e.y&&n.y<i.y;return o&&t},isValid:function(){return!(!this.min||!this.max)},pad:function(t){var e=this.min,i=this.max,n=Math.abs(e.x-i.x)*t,t=Math.abs(e.y-i.y)*t;return _(m(e.x-n,e.y-t),m(i.x+n,i.y+t))},equals:function(t){return!!t&&(t=_(t),this.min.equals(t.getTopLeft())&&this.max.equals(t.getBottomRight()))}},s.prototype={extend:function(t){var e,i,n=this._southWest,o=this._northEast;if(t instanceof v)i=e=t;else{if(!(t instanceof s))return t?this.extend(w(t)||g(t)):this;if(e=t._southWest,i=t._northEast,!e||!i)return this}return n||o?(n.lat=Math.min(e.lat,n.lat),n.lng=Math.min(e.lng,n.lng),o.lat=Math.max(i.lat,o.lat),o.lng=Math.max(i.lng,o.lng)):(this._southWest=new v(e.lat,e.lng),this._northEast=new v(i.lat,i.lng)),this},pad:function(t){var e=this._southWest,i=this._northEast,n=Math.abs(e.lat-i.lat)*t,t=Math.abs(e.lng-i.lng)*t;return new s(new v(e.lat-n,e.lng-t),new v(i.lat+n,i.lng+t))},getCenter:function(){return new v((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new v(this.getNorth(),this.getWest())},getSouthEast:function(){return new v(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(t){t=("number"==typeof t[0]||t instanceof v||"lat"in t?w:g)(t);var e,i,n=this._southWest,o=this._northEast;return t instanceof s?(e=t.getSouthWest(),i=t.getNorthEast()):e=i=t,e.lat>=n.lat&&i.lat<=o.lat&&e.lng>=n.lng&&i.lng<=o.lng},intersects:function(t){t=g(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),t=t.getNorthEast(),o=t.lat>=e.lat&&n.lat<=i.lat,t=t.lng>=e.lng&&n.lng<=i.lng;return o&&t},overlaps:function(t){t=g(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),t=t.getNorthEast(),o=t.lat>e.lat&&n.lat<i.lat,t=t.lng>e.lng&&n.lng<i.lng;return o&&t},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(t,e){return!!t&&(t=g(t),this._southWest.equals(t.getSouthWest(),e)&&this._northEast.equals(t.getNorthEast(),e))},isValid:function(){return!(!this._southWest||!this._northEast)}};var ot={latLngToPoint:function(t,e){t=this.projection.project(t),e=this.scale(e);return this.transformation._transform(t,e)},pointToLatLng:function(t,e){e=this.scale(e),t=this.transformation.untransform(t,e);return this.projection.unproject(t)},project:function(t){return this.projection.project(t)},unproject:function(t){return this.projection.unproject(t)},scale:function(t){return 256*Math.pow(2,t)},zoom:function(t){return Math.log(t/256)/Math.LN2},getProjectedBounds:function(t){var e;return this.infinite?null:(e=this.projection.bounds,t=this.scale(t),new f(this.transformation.transform(e.min,t),this.transformation.transform(e.max,t)))},infinite:!(v.prototype={equals:function(t,e){return!!t&&(t=w(t),Math.max(Math.abs(this.lat-t.lat),Math.abs(this.lng-t.lng))<=(void 0===e?1e-9:e))},toString:function(t){return"LatLng("+i(this.lat,t)+", "+i(this.lng,t)+")"},distanceTo:function(t){return st.distance(this,w(t))},wrap:function(){return st.wrapLatLng(this)},toBounds:function(t){var t=180*t/40075017,e=t/Math.cos(Math.PI/180*this.lat);return g([this.lat-t,this.lng-e],[this.lat+t,this.lng+e])},clone:function(){return new v(this.lat,this.lng,this.alt)}}),wrapLatLng:function(t){var e=this.wrapLng?H(t.lng,this.wrapLng,!0):t.lng;return new v(this.wrapLat?H(t.lat,this.wrapLat,!0):t.lat,e,t.alt)},wrapLatLngBounds:function(t){var e=t.getCenter(),i=this.wrapLatLng(e),n=e.lat-i.lat,e=e.lng-i.lng;return 0==n&&0==e?t:(i=t.getSouthWest(),t=t.getNorthEast(),new s(new v(i.lat-n,i.lng-e),new v(t.lat-n,t.lng-e)))}},st=l({},ot,{wrapLng:[-180,180],R:6371e3,distance:function(t,e){var i=Math.PI/180,n=t.lat*i,o=e.lat*i,s=Math.sin((e.lat-t.lat)*i/2),e=Math.sin((e.lng-t.lng)*i/2),t=s*s+Math.cos(n)*Math.cos(o)*e*e,i=2*Math.atan2(Math.sqrt(t),Math.sqrt(1-t));return this.R*i}}),rt=6378137,rt={R:rt,MAX_LATITUDE:85.0511287798,project:function(t){var e=Math.PI/180,i=this.MAX_LATITUDE,i=Math.max(Math.min(i,t.lat),-i),i=Math.sin(i*e);return new p(this.R*t.lng*e,this.R*Math.log((1+i)/(1-i))/2)},unproject:function(t){var e=180/Math.PI;return new v((2*Math.atan(Math.exp(t.y/this.R))-Math.PI/2)*e,t.x*e/this.R)},bounds:new f([-(rt=rt*Math.PI),-rt],[rt,rt])};function at(t,e,i,n){d(t)?(this._a=t[0],this._b=t[1],this._c=t[2],this._d=t[3]):(this._a=t,this._b=e,this._c=i,this._d=n)}function ht(t,e,i,n){return new at(t,e,i,n)}at.prototype={transform:function(t,e){return this._transform(t.clone(),e)},_transform:function(t,e){return t.x=(e=e||1)*(this._a*t.x+this._b),t.y=e*(this._c*t.y+this._d),t},untransform:function(t,e){return new p((t.x/(e=e||1)-this._b)/this._a,(t.y/e-this._d)/this._c)}};var lt=l({},st,{code:"EPSG:3857",projection:rt,transformation:ht(lt=.5/(Math.PI*rt.R),.5,-lt,.5)}),ut=l({},lt,{code:"EPSG:900913"});function ct(t){return document.createElementNS("http://www.w3.org/2000/svg",t)}function dt(t,e){for(var i,n,o,s,r="",a=0,h=t.length;a<h;a++){for(i=0,n=(o=t[a]).length;i<n;i++)r+=(i?"L":"M")+(s=o[i]).x+" "+s.y;r+=e?b.svg?"z":"x":""}return r||"M0 0"}var _t=document.documentElement.style,pt="ActiveXObject"in window,mt=pt&&!document.addEventListener,n="msLaunchUri"in navigator&&!("documentMode"in document),ft=y("webkit"),gt=y("android"),vt=y("android 2")||y("android 3"),yt=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),yt=gt&&y("Google")&&yt<537&&!("AudioNode"in window),xt=!!window.opera,wt=!n&&y("chrome"),bt=y("gecko")&&!ft&&!xt&&!pt,Pt=!wt&&y("safari"),Lt=y("phantom"),o="OTransition"in _t,Tt=0===navigator.platform.indexOf("Win"),Mt=pt&&"transition"in _t,zt="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!vt,_t="MozPerspective"in _t,Ct=!window.L_DISABLE_3D&&(Mt||zt||_t)&&!o&&!Lt,Zt="undefined"!=typeof orientation||y("mobile"),St=Zt&&ft,Et=Zt&&zt,kt=!window.PointerEvent&&window.MSPointerEvent,Ot=!(!window.PointerEvent&&!kt),At="ontouchstart"in window||!!window.TouchEvent,Bt=!window.L_NO_TOUCH&&(At||Ot),It=Zt&&xt,Rt=Zt&&bt,Nt=1<(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI),Dt=function(){var t=!1;try{var e=Object.defineProperty({},"passive",{get:function(){t=!0}});window.addEventListener("testPassiveEventSupport",u,e),window.removeEventListener("testPassiveEventSupport",u,e)}catch(t){}return t}(),jt=!!document.createElement("canvas").getContext,Ht=!(!document.createElementNS||!ct("svg").createSVGRect),Wt=!!Ht&&((Wt=document.createElement("div")).innerHTML="<svg/>","http://www.w3.org/2000/svg"===(Wt.firstChild&&Wt.firstChild.namespaceURI));function y(t){return 0<=navigator.userAgent.toLowerCase().indexOf(t)}var b={ie:pt,ielt9:mt,edge:n,webkit:ft,android:gt,android23:vt,androidStock:yt,opera:xt,chrome:wt,gecko:bt,safari:Pt,phantom:Lt,opera12:o,win:Tt,ie3d:Mt,webkit3d:zt,gecko3d:_t,any3d:Ct,mobile:Zt,mobileWebkit:St,mobileWebkit3d:Et,msPointer:kt,pointer:Ot,touch:Bt,touchNative:At,mobileOpera:It,mobileGecko:Rt,retina:Nt,passiveEvents:Dt,canvas:jt,svg:Ht,vml:!Ht&&function(){try{var t=document.createElement("div"),e=(t.innerHTML='<v:shape adj="1"/>',t.firstChild);return e.style.behavior="url(#default#VML)",e&&"object"==typeof e.adj}catch(t){return!1}}(),inlineSvg:Wt,mac:0===navigator.platform.indexOf("Mac"),linux:0===navigator.platform.indexOf("Linux")},Ft=b.msPointer?"MSPointerDown":"pointerdown",Ut=b.msPointer?"MSPointerMove":"pointermove",Vt=b.msPointer?"MSPointerUp":"pointerup",qt=b.msPointer?"MSPointerCancel":"pointercancel",Gt={touchstart:Ft,touchmove:Ut,touchend:Vt,touchcancel:qt},Kt={touchstart:function(t,e){e.MSPOINTER_TYPE_TOUCH&&e.pointerType===e.MSPOINTER_TYPE_TOUCH&&O(e);ee(t,e)},touchmove:ee,touchend:ee,touchcancel:ee},Yt={},Xt=!1;function Jt(t,e,i){return"touchstart"!==e||Xt||(document.addEventListener(Ft,$t,!0),document.addEventListener(Ut,Qt,!0),document.addEventListener(Vt,te,!0),document.addEventListener(qt,te,!0),Xt=!0),Kt[e]?(i=Kt[e].bind(this,i),t.addEventListener(Gt[e],i,!1),i):(console.warn("wrong event specified:",e),u)}function $t(t){Yt[t.pointerId]=t}function Qt(t){Yt[t.pointerId]&&(Yt[t.pointerId]=t)}function te(t){delete Yt[t.pointerId]}function ee(t,e){if(e.pointerType!==(e.MSPOINTER_TYPE_MOUSE||"mouse")){for(var i in e.touches=[],Yt)e.touches.push(Yt[i]);e.changedTouches=[e],t(e)}}var ie=200;function ne(t,i){t.addEventListener("dblclick",i);var n,o=0;function e(t){var e;1!==t.detail?n=t.detail:"mouse"===t.pointerType||t.sourceCapabilities&&!t.sourceCapabilities.firesTouchEvents||((e=Ne(t)).some(function(t){return t instanceof HTMLLabelElement&&t.attributes.for})&&!e.some(function(t){return t instanceof HTMLInputElement||t instanceof HTMLSelectElement})||((e=Date.now())-o<=ie?2===++n&&i(function(t){var e,i,n={};for(i in t)e=t[i],n[i]=e&&e.bind?e.bind(t):e;return(t=n).type="dblclick",n.detail=2,n.isTrusted=!1,n._simulated=!0,n}(t)):n=1,o=e))}return t.addEventListener("click",e),{dblclick:i,simDblclick:e}}var oe,se,re,ae,he,le,ue=we(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),ce=we(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),de="webkitTransition"===ce||"OTransition"===ce?ce+"End":"transitionend";function _e(t){return"string"==typeof t?document.getElementById(t):t}function pe(t,e){var i=t.style[e]||t.currentStyle&&t.currentStyle[e];return"auto"===(i=i&&"auto"!==i||!document.defaultView?i:(t=document.defaultView.getComputedStyle(t,null))?t[e]:null)?null:i}function P(t,e,i){t=document.createElement(t);return t.className=e||"",i&&i.appendChild(t),t}function T(t){var e=t.parentNode;e&&e.removeChild(t)}function me(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function fe(t){var e=t.parentNode;e&&e.lastChild!==t&&e.appendChild(t)}function ge(t){var e=t.parentNode;e&&e.firstChild!==t&&e.insertBefore(t,e.firstChild)}function ve(t,e){return void 0!==t.classList?t.classList.contains(e):0<(t=xe(t)).length&&new RegExp("(^|\\s)"+e+"(\\s|$)").test(t)}function M(t,e){var i;if(void 0!==t.classList)for(var n=F(e),o=0,s=n.length;o<s;o++)t.classList.add(n[o]);else ve(t,e)||ye(t,((i=xe(t))?i+" ":"")+e)}function z(t,e){void 0!==t.classList?t.classList.remove(e):ye(t,W((" "+xe(t)+" ").replace(" "+e+" "," ")))}function ye(t,e){void 0===t.className.baseVal?t.className=e:t.className.baseVal=e}function xe(t){return void 0===(t=t.correspondingElement?t.correspondingElement:t).className.baseVal?t.className:t.className.baseVal}function C(t,e){if("opacity"in t.style)t.style.opacity=e;else if("filter"in t.style){var i=!1,n="DXImageTransform.Microsoft.Alpha";try{i=t.filters.item(n)}catch(t){if(1===e)return}e=Math.round(100*e),i?(i.Enabled=100!==e,i.Opacity=e):t.style.filter+=" progid:"+n+"(opacity="+e+")"}}function we(t){for(var e=document.documentElement.style,i=0;i<t.length;i++)if(t[i]in e)return t[i];return!1}function be(t,e,i){e=e||new p(0,0);t.style[ue]=(b.ie3d?"translate("+e.x+"px,"+e.y+"px)":"translate3d("+e.x+"px,"+e.y+"px,0)")+(i?" scale("+i+")":"")}function Z(t,e){t._leaflet_pos=e,b.any3d?be(t,e):(t.style.left=e.x+"px",t.style.top=e.y+"px")}function Pe(t){return t._leaflet_pos||new p(0,0)}function Le(){S(window,"dragstart",O)}function Te(){k(window,"dragstart",O)}function Me(t){for(;-1===t.tabIndex;)t=t.parentNode;t.style&&(ze(),le=(he=t).style.outlineStyle,t.style.outlineStyle="none",S(window,"keydown",ze))}function ze(){he&&(he.style.outlineStyle=le,le=he=void 0,k(window,"keydown",ze))}function Ce(t){for(;!((t=t.parentNode).offsetWidth&&t.offsetHeight||t===document.body););return t}function Ze(t){var e=t.getBoundingClientRect();return{x:e.width/t.offsetWidth||1,y:e.height/t.offsetHeight||1,boundingClientRect:e}}ae="onselectstart"in document?(re=function(){S(window,"selectstart",O)},function(){k(window,"selectstart",O)}):(se=we(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]),re=function(){var t;se&&(t=document.documentElement.style,oe=t[se],t[se]="none")},function(){se&&(document.documentElement.style[se]=oe,oe=void 0)});pt={__proto__:null,TRANSFORM:ue,TRANSITION:ce,TRANSITION_END:de,get:_e,getStyle:pe,create:P,remove:T,empty:me,toFront:fe,toBack:ge,hasClass:ve,addClass:M,removeClass:z,setClass:ye,getClass:xe,setOpacity:C,testProp:we,setTransform:be,setPosition:Z,getPosition:Pe,get disableTextSelection(){return re},get enableTextSelection(){return ae},disableImageDrag:Le,enableImageDrag:Te,preventOutline:Me,restoreOutline:ze,getSizedParentNode:Ce,getScale:Ze};function S(t,e,i,n){if(e&&"object"==typeof e)for(var o in e)ke(t,o,e[o],i);else for(var s=0,r=(e=F(e)).length;s<r;s++)ke(t,e[s],i,n);return this}var E="_leaflet_events";function k(t,e,i,n){if(1===arguments.length)Se(t),delete t[E];else if(e&&"object"==typeof e)for(var o in e)Oe(t,o,e[o],i);else if(e=F(e),2===arguments.length)Se(t,function(t){return-1!==G(e,t)});else for(var s=0,r=e.length;s<r;s++)Oe(t,e[s],i,n);return this}function Se(t,e){for(var i in t[E]){var n=i.split(/\d/)[0];e&&!e(n)||Oe(t,n,null,null,i)}}var Ee={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function ke(e,t,i,n){var o,s,r=t+h(i)+(n?"_"+h(n):"");e[E]&&e[E][r]||(s=o=function(t){return i.call(n||e,t||window.event)},!b.touchNative&&b.pointer&&0===t.indexOf("touch")?o=Jt(e,t,o):b.touch&&"dblclick"===t?o=ne(e,o):"addEventListener"in e?"touchstart"===t||"touchmove"===t||"wheel"===t||"mousewheel"===t?e.addEventListener(Ee[t]||t,o,!!b.passiveEvents&&{passive:!1}):"mouseenter"===t||"mouseleave"===t?e.addEventListener(Ee[t],o=function(t){t=t||window.event,We(e,t)&&s(t)},!1):e.addEventListener(t,s,!1):e.attachEvent("on"+t,o),e[E]=e[E]||{},e[E][r]=o)}function Oe(t,e,i,n,o){o=o||e+h(i)+(n?"_"+h(n):"");var s,r,i=t[E]&&t[E][o];i&&(!b.touchNative&&b.pointer&&0===e.indexOf("touch")?(n=t,r=i,Gt[s=e]?n.removeEventListener(Gt[s],r,!1):console.warn("wrong event specified:",s)):b.touch&&"dblclick"===e?(n=i,(r=t).removeEventListener("dblclick",n.dblclick),r.removeEventListener("click",n.simDblclick)):"removeEventListener"in t?t.removeEventListener(Ee[e]||e,i,!1):t.detachEvent("on"+e,i),t[E][o]=null)}function Ae(t){return t.stopPropagation?t.stopPropagation():t.originalEvent?t.originalEvent._stopped=!0:t.cancelBubble=!0,this}function Be(t){return ke(t,"wheel",Ae),this}function Ie(t){return S(t,"mousedown touchstart dblclick contextmenu",Ae),t._leaflet_disable_click=!0,this}function O(t){return t.preventDefault?t.preventDefault():t.returnValue=!1,this}function Re(t){return O(t),Ae(t),this}function Ne(t){if(t.composedPath)return t.composedPath();for(var e=[],i=t.target;i;)e.push(i),i=i.parentNode;return e}function De(t,e){var i,n;return e?(n=(i=Ze(e)).boundingClientRect,new p((t.clientX-n.left)/i.x-e.clientLeft,(t.clientY-n.top)/i.y-e.clientTop)):new p(t.clientX,t.clientY)}var je=b.linux&&b.chrome?window.devicePixelRatio:b.mac?3*window.devicePixelRatio:0<window.devicePixelRatio?2*window.devicePixelRatio:1;function He(t){return b.edge?t.wheelDeltaY/2:t.deltaY&&0===t.deltaMode?-t.deltaY/je:t.deltaY&&1===t.deltaMode?20*-t.deltaY:t.deltaY&&2===t.deltaMode?60*-t.deltaY:t.deltaX||t.deltaZ?0:t.wheelDelta?(t.wheelDeltaY||t.wheelDelta)/2:t.detail&&Math.abs(t.detail)<32765?20*-t.detail:t.detail?t.detail/-32765*60:0}function We(t,e){var i=e.relatedTarget;if(!i)return!0;try{for(;i&&i!==t;)i=i.parentNode}catch(t){return!1}return i!==t}var mt={__proto__:null,on:S,off:k,stopPropagation:Ae,disableScrollPropagation:Be,disableClickPropagation:Ie,preventDefault:O,stop:Re,getPropagationPath:Ne,getMousePosition:De,getWheelDelta:He,isExternalTarget:We,addListener:S,removeListener:k},Fe=it.extend({run:function(t,e,i,n){this.stop(),this._el=t,this._inProgress=!0,this._duration=i||.25,this._easeOutPower=1/Math.max(n||.5,.2),this._startPos=Pe(t),this._offset=e.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=x(this._animate,this),this._step()},_step:function(t){var e=+new Date-this._startTime,i=1e3*this._duration;e<i?this._runFrame(this._easeOut(e/i),t):(this._runFrame(1),this._complete())},_runFrame:function(t,e){t=this._startPos.add(this._offset.multiplyBy(t));e&&t._round(),Z(this._el,t),this.fire("step")},_complete:function(){r(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(t){return 1-Math.pow(1-t,this._easeOutPower)}}),A=it.extend({options:{crs:lt,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(t,e){e=c(this,e),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(t),this._initLayout(),this._onResize=a(this._onResize,this),this._initEvents(),e.maxBounds&&this.setMaxBounds(e.maxBounds),void 0!==e.zoom&&(this._zoom=this._limitZoom(e.zoom)),e.center&&void 0!==e.zoom&&this.setView(w(e.center),e.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=ce&&b.any3d&&!b.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),S(this._proxy,de,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(t,e,i){if((e=void 0===e?this._zoom:this._limitZoom(e),t=this._limitCenter(w(t),e,this.options.maxBounds),i=i||{},this._stop(),this._loaded&&!i.reset&&!0!==i)&&(void 0!==i.animate&&(i.zoom=l({animate:i.animate},i.zoom),i.pan=l({animate:i.animate,duration:i.duration},i.pan)),this._zoom!==e?this._tryAnimatedZoom&&this._tryAnimatedZoom(t,e,i.zoom):this._tryAnimatedPan(t,i.pan)))return clearTimeout(this._sizeTimer),this;return this._resetView(t,e,i.pan&&i.pan.noMoveStart),this},setZoom:function(t,e){return this._loaded?this.setView(this.getCenter(),t,{zoom:e}):(this._zoom=t,this)},zoomIn:function(t,e){return t=t||(b.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+t,e)},zoomOut:function(t,e){return t=t||(b.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-t,e)},setZoomAround:function(t,e,i){var n=this.getZoomScale(e),o=this.getSize().divideBy(2),t=(t instanceof p?t:this.latLngToContainerPoint(t)).subtract(o).multiplyBy(1-1/n),n=this.containerPointToLatLng(o.add(t));return this.setView(n,e,{zoom:i})},_getBoundsCenterZoom:function(t,e){e=e||{},t=t.getBounds?t.getBounds():g(t);var i=m(e.paddingTopLeft||e.padding||[0,0]),n=m(e.paddingBottomRight||e.padding||[0,0]),o=this.getBoundsZoom(t,!1,i.add(n));return(o="number"==typeof e.maxZoom?Math.min(e.maxZoom,o):o)===1/0?{center:t.getCenter(),zoom:o}:(e=n.subtract(i).divideBy(2),n=this.project(t.getSouthWest(),o),i=this.project(t.getNorthEast(),o),{center:this.unproject(n.add(i).divideBy(2).add(e),o),zoom:o})},fitBounds:function(t,e){if((t=g(t)).isValid())return t=this._getBoundsCenterZoom(t,e),this.setView(t.center,t.zoom,e);throw new Error("Bounds are not valid.")},fitWorld:function(t){return this.fitBounds([[-90,-180],[90,180]],t)},panTo:function(t,e){return this.setView(t,this._zoom,{pan:e})},panBy:function(t,e){var i;return e=e||{},(t=m(t).round()).x||t.y?(!0===e.animate||this.getSize().contains(t)?(this._panAnim||(this._panAnim=new Fe,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),e.noMoveStart||this.fire("movestart"),!1!==e.animate?(M(this._mapPane,"leaflet-pan-anim"),i=this._getMapPanePos().subtract(t).round(),this._panAnim.run(this._mapPane,i,e.duration||.25,e.easeLinearity)):(this._rawPanBy(t),this.fire("move").fire("moveend"))):this._resetView(this.unproject(this.project(this.getCenter()).add(t)),this.getZoom()),this):this.fire("moveend")},flyTo:function(n,o,t){if(!1===(t=t||{}).animate||!b.any3d)return this.setView(n,o,t);this._stop();var s=this.project(this.getCenter()),r=this.project(n),e=this.getSize(),a=this._zoom,h=(n=w(n),o=void 0===o?a:o,Math.max(e.x,e.y)),i=h*this.getZoomScale(a,o),l=r.distanceTo(s)||1,u=1.42,c=u*u;function d(t){t=(i*i-h*h+(t?-1:1)*c*c*l*l)/(2*(t?i:h)*c*l),t=Math.sqrt(t*t+1)-t;return t<1e-9?-18:Math.log(t)}function _(t){return(Math.exp(t)-Math.exp(-t))/2}function p(t){return(Math.exp(t)+Math.exp(-t))/2}var m=d(0);function f(t){return h*(p(m)*(_(t=m+u*t)/p(t))-_(m))/c}var g=Date.now(),v=(d(1)-m)/u,y=t.duration?1e3*t.duration:1e3*v*.8;return this._moveStart(!0,t.noMoveStart),function t(){var e=(Date.now()-g)/y,i=(1-Math.pow(1-e,1.5))*v;e<=1?(this._flyToFrame=x(t,this),this._move(this.unproject(s.add(r.subtract(s).multiplyBy(f(i)/l)),a),this.getScaleZoom(h/(e=i,h*(p(m)/p(m+u*e))),a),{flyTo:!0})):this._move(n,o)._moveEnd(!0)}.call(this),this},flyToBounds:function(t,e){t=this._getBoundsCenterZoom(t,e);return this.flyTo(t.center,t.zoom,e)},setMaxBounds:function(t){return t=g(t),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),t.isValid()?(this.options.maxBounds=t,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(t){var e=this.options.minZoom;return this.options.minZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(t):this},setMaxZoom:function(t){var e=this.options.maxZoom;return this.options.maxZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(t):this},panInsideBounds:function(t,e){this._enforcingBounds=!0;var i=this.getCenter(),t=this._limitCenter(i,this._zoom,g(t));return i.equals(t)||this.panTo(t,e),this._enforcingBounds=!1,this},panInside:function(t,e){var i=m((e=e||{}).paddingTopLeft||e.padding||[0,0]),n=m(e.paddingBottomRight||e.padding||[0,0]),o=this.project(this.getCenter()),t=this.project(t),s=this.getPixelBounds(),i=_([s.min.add(i),s.max.subtract(n)]),s=i.getSize();return i.contains(t)||(this._enforcingBounds=!0,n=t.subtract(i.getCenter()),i=i.extend(t).getSize().subtract(s),o.x+=n.x<0?-i.x:i.x,o.y+=n.y<0?-i.y:i.y,this.panTo(this.unproject(o),e),this._enforcingBounds=!1),this},invalidateSize:function(t){if(!this._loaded)return this;t=l({animate:!1,pan:!0},!0===t?{animate:!0}:t);var e=this.getSize(),i=(this._sizeChanged=!0,this._lastCenter=null,this.getSize()),n=e.divideBy(2).round(),o=i.divideBy(2).round(),n=n.subtract(o);return n.x||n.y?(t.animate&&t.pan?this.panBy(n):(t.pan&&this._rawPanBy(n),this.fire("move"),t.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(a(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:e,newSize:i})):this},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(t){var e,i;return t=this._locateOptions=l({timeout:1e4,watch:!1},t),"geolocation"in navigator?(e=a(this._handleGeolocationResponse,this),i=a(this._handleGeolocationError,this),t.watch?this._locationWatchId=navigator.geolocation.watchPosition(e,i,t):navigator.geolocation.getCurrentPosition(e,i,t)):this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(t){var e;this._container._leaflet_id&&(e=t.code,t=t.message||(1===e?"permission denied":2===e?"position unavailable":"timeout"),this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:e,message:"Geolocation error: "+t+"."}))},_handleGeolocationResponse:function(t){if(this._container._leaflet_id){var e,i,n=new v(t.coords.latitude,t.coords.longitude),o=n.toBounds(2*t.coords.accuracy),s=this._locateOptions,r=(s.setView&&(e=this.getBoundsZoom(o),this.setView(n,s.maxZoom?Math.min(e,s.maxZoom):e)),{latlng:n,bounds:o,timestamp:t.timestamp});for(i in t.coords)"number"==typeof t.coords[i]&&(r[i]=t.coords[i]);this.fire("locationfound",r)}},addHandler:function(t,e){return e&&(e=this[t]=new e(this),this._handlers.push(e),this.options[t]&&e.enable()),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch(t){this._container._leaflet_id=void 0,this._containerId=void 0}for(var t in void 0!==this._locationWatchId&&this.stopLocate(),this._stop(),T(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(r(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload"),this._layers)this._layers[t].remove();for(t in this._panes)T(this._panes[t]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(t,e){e=P("div","leaflet-pane"+(t?" leaflet-"+t.replace("Pane","")+"-pane":""),e||this._mapPane);return t&&(this._panes[t]=e),e},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var t=this.getPixelBounds();return new s(this.unproject(t.getBottomLeft()),this.unproject(t.getTopRight()))},getMinZoom:function(){return void 0===this.options.minZoom?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return void 0===this.options.maxZoom?void 0===this._layersMaxZoom?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(t,e,i){t=g(t),i=m(i||[0,0]);var n=this.getZoom()||0,o=this.getMinZoom(),s=this.getMaxZoom(),r=t.getNorthWest(),t=t.getSouthEast(),i=this.getSize().subtract(i),t=_(this.project(t,n),this.project(r,n)).getSize(),r=b.any3d?this.options.zoomSnap:1,a=i.x/t.x,i=i.y/t.y,t=e?Math.max(a,i):Math.min(a,i),n=this.getScaleZoom(t,n);return r&&(n=Math.round(n/(r/100))*(r/100),n=e?Math.ceil(n/r)*r:Math.floor(n/r)*r),Math.max(o,Math.min(s,n))},getSize:function(){return this._size&&!this._sizeChanged||(this._size=new p(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(t,e){t=this._getTopLeftPoint(t,e);return new f(t,t.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(t){return this.options.crs.getProjectedBounds(void 0===t?this.getZoom():t)},getPane:function(t){return"string"==typeof t?this._panes[t]:t},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(t,e){var i=this.options.crs;return e=void 0===e?this._zoom:e,i.scale(t)/i.scale(e)},getScaleZoom:function(t,e){var i=this.options.crs,t=(e=void 0===e?this._zoom:e,i.zoom(t*i.scale(e)));return isNaN(t)?1/0:t},project:function(t,e){return e=void 0===e?this._zoom:e,this.options.crs.latLngToPoint(w(t),e)},unproject:function(t,e){return e=void 0===e?this._zoom:e,this.options.crs.pointToLatLng(m(t),e)},layerPointToLatLng:function(t){t=m(t).add(this.getPixelOrigin());return this.unproject(t)},latLngToLayerPoint:function(t){return this.project(w(t))._round()._subtract(this.getPixelOrigin())},wrapLatLng:function(t){return this.options.crs.wrapLatLng(w(t))},wrapLatLngBounds:function(t){return this.options.crs.wrapLatLngBounds(g(t))},distance:function(t,e){return this.options.crs.distance(w(t),w(e))},containerPointToLayerPoint:function(t){return m(t).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(t){return m(t).add(this._getMapPanePos())},containerPointToLatLng:function(t){t=this.containerPointToLayerPoint(m(t));return this.layerPointToLatLng(t)},latLngToContainerPoint:function(t){return this.layerPointToContainerPoint(this.latLngToLayerPoint(w(t)))},mouseEventToContainerPoint:function(t){return De(t,this._container)},mouseEventToLayerPoint:function(t){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(t))},mouseEventToLatLng:function(t){return this.layerPointToLatLng(this.mouseEventToLayerPoint(t))},_initContainer:function(t){t=this._container=_e(t);if(!t)throw new Error("Map container not found.");if(t._leaflet_id)throw new Error("Map container is already initialized.");S(t,"scroll",this._onScroll,this),this._containerId=h(t)},_initLayout:function(){var t=this._container,e=(this._fadeAnimated=this.options.fadeAnimation&&b.any3d,M(t,"leaflet-container"+(b.touch?" leaflet-touch":"")+(b.retina?" leaflet-retina":"")+(b.ielt9?" leaflet-oldie":"")+(b.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":"")),pe(t,"position"));"absolute"!==e&&"relative"!==e&&"fixed"!==e&&"sticky"!==e&&(t.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var t=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),Z(this._mapPane,new p(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(M(t.markerPane,"leaflet-zoom-hide"),M(t.shadowPane,"leaflet-zoom-hide"))},_resetView:function(t,e,i){Z(this._mapPane,new p(0,0));var n=!this._loaded,o=(this._loaded=!0,e=this._limitZoom(e),this.fire("viewprereset"),this._zoom!==e);this._moveStart(o,i)._move(t,e)._moveEnd(o),this.fire("viewreset"),n&&this.fire("load")},_moveStart:function(t,e){return t&&this.fire("zoomstart"),e||this.fire("movestart"),this},_move:function(t,e,i,n){void 0===e&&(e=this._zoom);var o=this._zoom!==e;return this._zoom=e,this._lastCenter=t,this._pixelOrigin=this._getNewPixelOrigin(t),n?i&&i.pinch&&this.fire("zoom",i):((o||i&&i.pinch)&&this.fire("zoom",i),this.fire("move",i)),this},_moveEnd:function(t){return t&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return r(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(t){Z(this._mapPane,this._getMapPanePos().subtract(t))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(t){this._targets={};var e=t?k:S;e((this._targets[h(this._container)]=this)._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&e(window,"resize",this._onResize,this),b.any3d&&this.options.transform3DLimit&&(t?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){r(this._resizeRequest),this._resizeRequest=x(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var t=this._getMapPanePos();Math.max(Math.abs(t.x),Math.abs(t.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(t,e){for(var i,n=[],o="mouseout"===e||"mouseover"===e,s=t.target||t.srcElement,r=!1;s;){if((i=this._targets[h(s)])&&("click"===e||"preclick"===e)&&this._draggableMoved(i)){r=!0;break}if(i&&i.listens(e,!0)){if(o&&!We(s,t))break;if(n.push(i),o)break}if(s===this._container)break;s=s.parentNode}return n=n.length||r||o||!this.listens(e,!0)?n:[this]},_isClickDisabled:function(t){for(;t&&t!==this._container;){if(t._leaflet_disable_click)return!0;t=t.parentNode}},_handleDOMEvent:function(t){var e,i=t.target||t.srcElement;!this._loaded||i._leaflet_disable_events||"click"===t.type&&this._isClickDisabled(i)||("mousedown"===(e=t.type)&&Me(i),this._fireDOMEvent(t,e))},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(t,e,i){"click"===t.type&&((a=l({},t)).type="preclick",this._fireDOMEvent(a,a.type,i));var n=this._findEventTargets(t,e);if(i){for(var o=[],s=0;s<i.length;s++)i[s].listens(e,!0)&&o.push(i[s]);n=o.concat(n)}if(n.length){"contextmenu"===e&&O(t);var r,a=n[0],h={originalEvent:t};for("keypress"!==t.type&&"keydown"!==t.type&&"keyup"!==t.type&&(r=a.getLatLng&&(!a._radius||a._radius<=10),h.containerPoint=r?this.latLngToContainerPoint(a.getLatLng()):this.mouseEventToContainerPoint(t),h.layerPoint=this.containerPointToLayerPoint(h.containerPoint),h.latlng=r?a.getLatLng():this.layerPointToLatLng(h.layerPoint)),s=0;s<n.length;s++)if(n[s].fire(e,h,!0),h.originalEvent._stopped||!1===n[s].options.bubblingMouseEvents&&-1!==G(this._mouseEvents,e))return}},_draggableMoved:function(t){return(t=t.dragging&&t.dragging.enabled()?t:this).dragging&&t.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var t=0,e=this._handlers.length;t<e;t++)this._handlers[t].disable()},whenReady:function(t,e){return this._loaded?t.call(e||this,{target:this}):this.on("load",t,e),this},_getMapPanePos:function(){return Pe(this._mapPane)||new p(0,0)},_moved:function(){var t=this._getMapPanePos();return t&&!t.equals([0,0])},_getTopLeftPoint:function(t,e){return(t&&void 0!==e?this._getNewPixelOrigin(t,e):this.getPixelOrigin()).subtract(this._getMapPanePos())},_getNewPixelOrigin:function(t,e){var i=this.getSize()._divideBy(2);return this.project(t,e)._subtract(i)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(t,e,i){i=this._getNewPixelOrigin(i,e);return this.project(t,e)._subtract(i)},_latLngBoundsToNewLayerBounds:function(t,e,i){i=this._getNewPixelOrigin(i,e);return _([this.project(t.getSouthWest(),e)._subtract(i),this.project(t.getNorthWest(),e)._subtract(i),this.project(t.getSouthEast(),e)._subtract(i),this.project(t.getNorthEast(),e)._subtract(i)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(t){return this.latLngToLayerPoint(t).subtract(this._getCenterLayerPoint())},_limitCenter:function(t,e,i){var n,o;return!i||(n=this.project(t,e),o=this.getSize().divideBy(2),o=new f(n.subtract(o),n.add(o)),o=this._getBoundsOffset(o,i,e),Math.abs(o.x)<=1&&Math.abs(o.y)<=1)?t:this.unproject(n.add(o),e)},_limitOffset:function(t,e){var i;return e?(i=new f((i=this.getPixelBounds()).min.add(t),i.max.add(t)),t.add(this._getBoundsOffset(i,e))):t},_getBoundsOffset:function(t,e,i){e=_(this.project(e.getNorthEast(),i),this.project(e.getSouthWest(),i)),i=e.min.subtract(t.min),e=e.max.subtract(t.max);return new p(this._rebound(i.x,-e.x),this._rebound(i.y,-e.y))},_rebound:function(t,e){return 0<t+e?Math.round(t-e)/2:Math.max(0,Math.ceil(t))-Math.max(0,Math.floor(e))},_limitZoom:function(t){var e=this.getMinZoom(),i=this.getMaxZoom(),n=b.any3d?this.options.zoomSnap:1;return n&&(t=Math.round(t/n)*n),Math.max(e,Math.min(i,t))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){z(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(t,e){t=this._getCenterOffset(t)._trunc();return!(!0!==(e&&e.animate)&&!this.getSize().contains(t))&&(this.panBy(t,e),!0)},_createAnimProxy:function(){var t=this._proxy=P("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(t),this.on("zoomanim",function(t){var e=ue,i=this._proxy.style[e];be(this._proxy,this.project(t.center,t.zoom),this.getZoomScale(t.zoom,1)),i===this._proxy.style[e]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){T(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var t=this.getCenter(),e=this.getZoom();be(this._proxy,this.project(t,e),this.getZoomScale(e,1))},_catchTransitionEnd:function(t){this._animatingZoom&&0<=t.propertyName.indexOf("transform")&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(t,e,i){if(!this._animatingZoom){if(i=i||{},!this._zoomAnimated||!1===i.animate||this._nothingToAnimate()||Math.abs(e-this._zoom)>this.options.zoomAnimationThreshold)return!1;var n=this.getZoomScale(e),n=this._getCenterOffset(t)._divideBy(1-1/n);if(!0!==i.animate&&!this.getSize().contains(n))return!1;x(function(){this._moveStart(!0,i.noMoveStart||!1)._animateZoom(t,e,!0)},this)}return!0},_animateZoom:function(t,e,i,n){this._mapPane&&(i&&(this._animatingZoom=!0,this._animateToCenter=t,this._animateToZoom=e,M(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:t,zoom:e,noUpdate:n}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(a(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&z(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function Ue(t){return new B(t)}var B=et.extend({options:{position:"topright"},initialize:function(t){c(this,t)},getPosition:function(){return this.options.position},setPosition:function(t){var e=this._map;return e&&e.removeControl(this),this.options.position=t,e&&e.addControl(this),this},getContainer:function(){return this._container},addTo:function(t){this.remove(),this._map=t;var e=this._container=this.onAdd(t),i=this.getPosition(),t=t._controlCorners[i];return M(e,"leaflet-control"),-1!==i.indexOf("bottom")?t.insertBefore(e,t.firstChild):t.appendChild(e),this._map.on("unload",this.remove,this),this},remove:function(){return this._map&&(T(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null),this},_refocusOnMap:function(t){this._map&&t&&0<t.screenX&&0<t.screenY&&this._map.getContainer().focus()}}),Ve=(A.include({addControl:function(t){return t.addTo(this),this},removeControl:function(t){return t.remove(),this},_initControlPos:function(){var i=this._controlCorners={},n="leaflet-",o=this._controlContainer=P("div",n+"control-container",this._container);function t(t,e){i[t+e]=P("div",n+t+" "+n+e,o)}t("top","left"),t("top","right"),t("bottom","left"),t("bottom","right")},_clearControlPos:function(){for(var t in this._controlCorners)T(this._controlCorners[t]);T(this._controlContainer),delete this._controlCorners,delete this._controlContainer}}),B.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(t,e,i,n){return i<n?-1:n<i?1:0}},initialize:function(t,e,i){for(var n in c(this,i),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1,t)this._addLayer(t[n],n);for(n in e)this._addLayer(e[n],n,!0)},onAdd:function(t){this._initLayout(),this._update(),(this._map=t).on("zoomend",this._checkDisabledLayers,this);for(var e=0;e<this._layers.length;e++)this._layers[e].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(t){return B.prototype.addTo.call(this,t),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var t=0;t<this._layers.length;t++)this._layers[t].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(t,e){return this._addLayer(t,e),this._map?this._update():this},addOverlay:function(t,e){return this._addLayer(t,e,!0),this._map?this._update():this},removeLayer:function(t){t.off("add remove",this._onLayerChange,this);t=this._getLayer(h(t));return t&&this._layers.splice(this._layers.indexOf(t),1),this._map?this._update():this},expand:function(){M(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var t=this._map.getSize().y-(this._container.offsetTop+50);return t<this._section.clientHeight?(M(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=t+"px"):z(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return z(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var t="leaflet-control-layers",e=this._container=P("div",t),i=this.options.collapsed,n=(e.setAttribute("aria-haspopup",!0),Ie(e),Be(e),this._section=P("section",t+"-list")),o=(i&&(this._map.on("click",this.collapse,this),S(e,{mouseenter:this._expandSafely,mouseleave:this.collapse},this)),this._layersLink=P("a",t+"-toggle",e));o.href="#",o.title="Layers",o.setAttribute("role","button"),S(o,{keydown:function(t){13===t.keyCode&&this._expandSafely()},click:function(t){O(t),this._expandSafely()}},this),i||this.expand(),this._baseLayersList=P("div",t+"-base",n),this._separator=P("div",t+"-separator",n),this._overlaysList=P("div",t+"-overlays",n),e.appendChild(n)},_getLayer:function(t){for(var e=0;e<this._layers.length;e++)if(this._layers[e]&&h(this._layers[e].layer)===t)return this._layers[e]},_addLayer:function(t,e,i){this._map&&t.on("add remove",this._onLayerChange,this),this._layers.push({layer:t,name:e,overlay:i}),this.options.sortLayers&&this._layers.sort(a(function(t,e){return this.options.sortFunction(t.layer,e.layer,t.name,e.name)},this)),this.options.autoZIndex&&t.setZIndex&&(this._lastZIndex++,t.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(this._container){me(this._baseLayersList),me(this._overlaysList),this._layerControlInputs=[];for(var t,e,i,n=0,o=0;o<this._layers.length;o++)i=this._layers[o],this._addItem(i),e=e||i.overlay,t=t||!i.overlay,n+=i.overlay?0:1;this.options.hideSingleBase&&(this._baseLayersList.style.display=(t=t&&1<n)?"":"none"),this._separator.style.display=e&&t?"":"none"}return this},_onLayerChange:function(t){this._handlingClick||this._update();var e=this._getLayer(h(t.target)),t=e.overlay?"add"===t.type?"overlayadd":"overlayremove":"add"===t.type?"baselayerchange":null;t&&this._map.fire(t,e)},_createRadioElement:function(t,e){t='<input type="radio" class="leaflet-control-layers-selector" name="'+t+'"'+(e?' checked="checked"':"")+"/>",e=document.createElement("div");return e.innerHTML=t,e.firstChild},_addItem:function(t){var e,i=document.createElement("label"),n=this._map.hasLayer(t.layer),n=(t.overlay?((e=document.createElement("input")).type="checkbox",e.className="leaflet-control-layers-selector",e.defaultChecked=n):e=this._createRadioElement("leaflet-base-layers_"+h(this),n),this._layerControlInputs.push(e),e.layerId=h(t.layer),S(e,"click",this._onInputClick,this),document.createElement("span")),o=(n.innerHTML=" "+t.name,document.createElement("span"));return i.appendChild(o),o.appendChild(e),o.appendChild(n),(t.overlay?this._overlaysList:this._baseLayersList).appendChild(i),this._checkDisabledLayers(),i},_onInputClick:function(){if(!this._preventClick){var t,e,i=this._layerControlInputs,n=[],o=[];this._handlingClick=!0;for(var s=i.length-1;0<=s;s--)t=i[s],e=this._getLayer(t.layerId).layer,t.checked?n.push(e):t.checked||o.push(e);for(s=0;s<o.length;s++)this._map.hasLayer(o[s])&&this._map.removeLayer(o[s]);for(s=0;s<n.length;s++)this._map.hasLayer(n[s])||this._map.addLayer(n[s]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var t,e,i=this._layerControlInputs,n=this._map.getZoom(),o=i.length-1;0<=o;o--)t=i[o],e=this._getLayer(t.layerId).layer,t.disabled=void 0!==e.options.minZoom&&n<e.options.minZoom||void 0!==e.options.maxZoom&&n>e.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var t=this._section,e=(this._preventClick=!0,S(t,"click",O),this.expand(),this);setTimeout(function(){k(t,"click",O),e._preventClick=!1})}})),qe=B.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(t){var e="leaflet-control-zoom",i=P("div",e+" leaflet-bar"),n=this.options;return this._zoomInButton=this._createButton(n.zoomInText,n.zoomInTitle,e+"-in",i,this._zoomIn),this._zoomOutButton=this._createButton(n.zoomOutText,n.zoomOutTitle,e+"-out",i,this._zoomOut),this._updateDisabled(),t.on("zoomend zoomlevelschange",this._updateDisabled,this),i},onRemove:function(t){t.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(t){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(t.shiftKey?3:1))},_zoomOut:function(t){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(t.shiftKey?3:1))},_createButton:function(t,e,i,n,o){i=P("a",i,n);return i.innerHTML=t,i.href="#",i.title=e,i.setAttribute("role","button"),i.setAttribute("aria-label",e),Ie(i),S(i,"click",Re),S(i,"click",o,this),S(i,"click",this._refocusOnMap,this),i},_updateDisabled:function(){var t=this._map,e="leaflet-disabled";z(this._zoomInButton,e),z(this._zoomOutButton,e),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),!this._disabled&&t._zoom!==t.getMinZoom()||(M(this._zoomOutButton,e),this._zoomOutButton.setAttribute("aria-disabled","true")),!this._disabled&&t._zoom!==t.getMaxZoom()||(M(this._zoomInButton,e),this._zoomInButton.setAttribute("aria-disabled","true"))}}),Ge=(A.mergeOptions({zoomControl:!0}),A.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new qe,this.addControl(this.zoomControl))}),B.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(t){var e="leaflet-control-scale",i=P("div",e),n=this.options;return this._addScales(n,e+"-line",i),t.on(n.updateWhenIdle?"moveend":"move",this._update,this),t.whenReady(this._update,this),i},onRemove:function(t){t.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(t,e,i){t.metric&&(this._mScale=P("div",e,i)),t.imperial&&(this._iScale=P("div",e,i))},_update:function(){var t=this._map,e=t.getSize().y/2,t=t.distance(t.containerPointToLatLng([0,e]),t.containerPointToLatLng([this.options.maxWidth,e]));this._updateScales(t)},_updateScales:function(t){this.options.metric&&t&&this._updateMetric(t),this.options.imperial&&t&&this._updateImperial(t)},_updateMetric:function(t){var e=this._getRoundNum(t);this._updateScale(this._mScale,e<1e3?e+" m":e/1e3+" km",e/t)},_updateImperial:function(t){var e,i,t=3.2808399*t;5280<t?(i=this._getRoundNum(e=t/5280),this._updateScale(this._iScale,i+" mi",i/e)):(i=this._getRoundNum(t),this._updateScale(this._iScale,i+" ft",i/t))},_updateScale:function(t,e,i){t.style.width=Math.round(this.options.maxWidth*i)+"px",t.innerHTML=e},_getRoundNum:function(t){var e=Math.pow(10,(Math.floor(t)+"").length-1),t=t/e;return e*(t=10<=t?10:5<=t?5:3<=t?3:2<=t?2:1)}})),Ke=B.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(b.inlineSvg?'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg> ':"")+"Leaflet</a>"},initialize:function(t){c(this,t),this._attributions={}},onAdd:function(t){for(var e in(t.attributionControl=this)._container=P("div","leaflet-control-attribution"),Ie(this._container),t._layers)t._layers[e].getAttribution&&this.addAttribution(t._layers[e].getAttribution());return this._update(),t.on("layeradd",this._addAttribution,this),this._container},onRemove:function(t){t.off("layeradd",this._addAttribution,this)},_addAttribution:function(t){t.layer.getAttribution&&(this.addAttribution(t.layer.getAttribution()),t.layer.once("remove",function(){this.removeAttribution(t.layer.getAttribution())},this))},setPrefix:function(t){return this.options.prefix=t,this._update(),this},addAttribution:function(t){return t&&(this._attributions[t]||(this._attributions[t]=0),this._attributions[t]++,this._update()),this},removeAttribution:function(t){return t&&this._attributions[t]&&(this._attributions[t]--,this._update()),this},_update:function(){if(this._map){var t,e=[];for(t in this._attributions)this._attributions[t]&&e.push(t);var i=[];this.options.prefix&&i.push(this.options.prefix),e.length&&i.push(e.join(", ")),this._container.innerHTML=i.join(' <span aria-hidden="true">|</span> ')}}}),n=(A.mergeOptions({attributionControl:!0}),A.addInitHook(function(){this.options.attributionControl&&(new Ke).addTo(this)}),B.Layers=Ve,B.Zoom=qe,B.Scale=Ge,B.Attribution=Ke,Ue.layers=function(t,e,i){return new Ve(t,e,i)},Ue.zoom=function(t){return new qe(t)},Ue.scale=function(t){return new Ge(t)},Ue.attribution=function(t){return new Ke(t)},et.extend({initialize:function(t){this._map=t},enable:function(){return this._enabled||(this._enabled=!0,this.addHooks()),this},disable:function(){return this._enabled&&(this._enabled=!1,this.removeHooks()),this},enabled:function(){return!!this._enabled}})),ft=(n.addTo=function(t,e){return t.addHandler(e,this),this},{Events:e}),Ye=b.touch?"touchstart mousedown":"mousedown",Xe=it.extend({options:{clickTolerance:3},initialize:function(t,e,i,n){c(this,n),this._element=t,this._dragStartTarget=e||t,this._preventOutline=i},enable:function(){this._enabled||(S(this._dragStartTarget,Ye,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Xe._dragging===this&&this.finishDrag(!0),k(this._dragStartTarget,Ye,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(t){var e,i;this._enabled&&(this._moved=!1,ve(this._element,"leaflet-zoom-anim")||(t.touches&&1!==t.touches.length?Xe._dragging===this&&this.finishDrag():Xe._dragging||t.shiftKey||1!==t.which&&1!==t.button&&!t.touches||((Xe._dragging=this)._preventOutline&&Me(this._element),Le(),re(),this._moving||(this.fire("down"),i=t.touches?t.touches[0]:t,e=Ce(this._element),this._startPoint=new p(i.clientX,i.clientY),this._startPos=Pe(this._element),this._parentScale=Ze(e),i="mousedown"===t.type,S(document,i?"mousemove":"touchmove",this._onMove,this),S(document,i?"mouseup":"touchend touchcancel",this._onUp,this)))))},_onMove:function(t){var e;this._enabled&&(t.touches&&1<t.touches.length?this._moved=!0:!(e=new p((e=t.touches&&1===t.touches.length?t.touches[0]:t).clientX,e.clientY)._subtract(this._startPoint)).x&&!e.y||Math.abs(e.x)+Math.abs(e.y)<this.options.clickTolerance||(e.x/=this._parentScale.x,e.y/=this._parentScale.y,O(t),this._moved||(this.fire("dragstart"),this._moved=!0,M(document.body,"leaflet-dragging"),this._lastTarget=t.target||t.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),M(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(e),this._moving=!0,this._lastEvent=t,this._updatePosition()))},_updatePosition:function(){var t={originalEvent:this._lastEvent};this.fire("predrag",t),Z(this._element,this._newPos),this.fire("drag",t)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(t){z(document.body,"leaflet-dragging"),this._lastTarget&&(z(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),k(document,"mousemove touchmove",this._onMove,this),k(document,"mouseup touchend touchcancel",this._onUp,this),Te(),ae();var e=this._moved&&this._moving;this._moving=!1,Xe._dragging=!1,e&&this.fire("dragend",{noInertia:t,distance:this._newPos.distanceTo(this._startPos)})}});function Je(t,e,i){for(var n,o,s,r,a,h,l,u=[1,4,2,8],c=0,d=t.length;c<d;c++)t[c]._code=si(t[c],e);for(s=0;s<4;s++){for(h=u[s],n=[],c=0,o=(d=t.length)-1;c<d;o=c++)r=t[c],a=t[o],r._code&h?a._code&h||((l=oi(a,r,h,e,i))._code=si(l,e),n.push(l)):(a._code&h&&((l=oi(a,r,h,e,i))._code=si(l,e),n.push(l)),n.push(r));t=n}return t}function $e(t,e){var i,n,o,s,r,a,h;if(!t||0===t.length)throw new Error("latlngs not passed");I(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);for(var l=w([0,0]),u=g(t),c=(u.getNorthWest().distanceTo(u.getSouthWest())*u.getNorthEast().distanceTo(u.getNorthWest())<1700&&(l=Qe(t)),t.length),d=[],_=0;_<c;_++){var p=w(t[_]);d.push(e.project(w([p.lat-l.lat,p.lng-l.lng])))}for(_=r=a=h=0,i=c-1;_<c;i=_++)n=d[_],o=d[i],s=n.y*o.x-o.y*n.x,a+=(n.x+o.x)*s,h+=(n.y+o.y)*s,r+=3*s;u=0===r?d[0]:[a/r,h/r],u=e.unproject(m(u));return w([u.lat+l.lat,u.lng+l.lng])}function Qe(t){for(var e=0,i=0,n=0,o=0;o<t.length;o++){var s=w(t[o]);e+=s.lat,i+=s.lng,n++}return w([e/n,i/n])}var ti,gt={__proto__:null,clipPolygon:Je,polygonCenter:$e,centroid:Qe};function ei(t,e){if(e&&t.length){var i=t=function(t,e){for(var i=[t[0]],n=1,o=0,s=t.length;n<s;n++)(function(t,e){var i=e.x-t.x,e=e.y-t.y;return i*i+e*e})(t[n],t[o])>e&&(i.push(t[n]),o=n);o<s-1&&i.push(t[s-1]);return i}(t,e=e*e),n=i.length,o=new(typeof Uint8Array!=void 0+""?Uint8Array:Array)(n);o[0]=o[n-1]=1,function t(e,i,n,o,s){var r,a,h,l=0;for(a=o+1;a<=s-1;a++)h=ri(e[a],e[o],e[s],!0),l<h&&(r=a,l=h);n<l&&(i[r]=1,t(e,i,n,o,r),t(e,i,n,r,s))}(i,o,e,0,n-1);var s,r=[];for(s=0;s<n;s++)o[s]&&r.push(i[s]);return r}return t.slice()}function ii(t,e,i){return Math.sqrt(ri(t,e,i,!0))}function ni(t,e,i,n,o){var s,r,a,h=n?ti:si(t,i),l=si(e,i);for(ti=l;;){if(!(h|l))return[t,e];if(h&l)return!1;a=si(r=oi(t,e,s=h||l,i,o),i),s===h?(t=r,h=a):(e=r,l=a)}}function oi(t,e,i,n,o){var s,r,a=e.x-t.x,e=e.y-t.y,h=n.min,n=n.max;return 8&i?(s=t.x+a*(n.y-t.y)/e,r=n.y):4&i?(s=t.x+a*(h.y-t.y)/e,r=h.y):2&i?(s=n.x,r=t.y+e*(n.x-t.x)/a):1&i&&(s=h.x,r=t.y+e*(h.x-t.x)/a),new p(s,r,o)}function si(t,e){var i=0;return t.x<e.min.x?i|=1:t.x>e.max.x&&(i|=2),t.y<e.min.y?i|=4:t.y>e.max.y&&(i|=8),i}function ri(t,e,i,n){var o=e.x,e=e.y,s=i.x-o,r=i.y-e,a=s*s+r*r;return 0<a&&(1<(a=((t.x-o)*s+(t.y-e)*r)/a)?(o=i.x,e=i.y):0<a&&(o+=s*a,e+=r*a)),s=t.x-o,r=t.y-e,n?s*s+r*r:new p(o,e)}function I(t){return!d(t[0])||"object"!=typeof t[0][0]&&void 0!==t[0][0]}function ai(t){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),I(t)}function hi(t,e){var i,n,o,s,r,a;if(!t||0===t.length)throw new Error("latlngs not passed");I(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);for(var h=w([0,0]),l=g(t),u=(l.getNorthWest().distanceTo(l.getSouthWest())*l.getNorthEast().distanceTo(l.getNorthWest())<1700&&(h=Qe(t)),t.length),c=[],d=0;d<u;d++){var _=w(t[d]);c.push(e.project(w([_.lat-h.lat,_.lng-h.lng])))}for(i=d=0;d<u-1;d++)i+=c[d].distanceTo(c[d+1])/2;if(0===i)a=c[0];else for(n=d=0;d<u-1;d++)if(o=c[d],s=c[d+1],i<(n+=r=o.distanceTo(s))){a=[s.x-(r=(n-i)/r)*(s.x-o.x),s.y-r*(s.y-o.y)];break}l=e.unproject(m(a));return w([l.lat+h.lat,l.lng+h.lng])}var vt={__proto__:null,simplify:ei,pointToSegmentDistance:ii,closestPointOnSegment:function(t,e,i){return ri(t,e,i)},clipSegment:ni,_getEdgeIntersection:oi,_getBitCode:si,_sqClosestPointOnSegment:ri,isFlat:I,_flat:ai,polylineCenter:hi},yt={project:function(t){return new p(t.lng,t.lat)},unproject:function(t){return new v(t.y,t.x)},bounds:new f([-180,-90],[180,90])},xt={R:6378137,R_MINOR:6356752.314245179,bounds:new f([-20037508.34279,-15496570.73972],[20037508.34279,18764656.23138]),project:function(t){var e=Math.PI/180,i=this.R,n=t.lat*e,o=this.R_MINOR/i,o=Math.sqrt(1-o*o),s=o*Math.sin(n),s=Math.tan(Math.PI/4-n/2)/Math.pow((1-s)/(1+s),o/2),n=-i*Math.log(Math.max(s,1e-10));return new p(t.lng*e*i,n)},unproject:function(t){for(var e,i=180/Math.PI,n=this.R,o=this.R_MINOR/n,s=Math.sqrt(1-o*o),r=Math.exp(-t.y/n),a=Math.PI/2-2*Math.atan(r),h=0,l=.1;h<15&&1e-7<Math.abs(l);h++)e=s*Math.sin(a),e=Math.pow((1-e)/(1+e),s/2),a+=l=Math.PI/2-2*Math.atan(r*e)-a;return new v(a*i,t.x*i/n)}},wt={__proto__:null,LonLat:yt,Mercator:xt,SphericalMercator:rt},Pt=l({},st,{code:"EPSG:3395",projection:xt,transformation:ht(bt=.5/(Math.PI*xt.R),.5,-bt,.5)}),li=l({},st,{code:"EPSG:4326",projection:yt,transformation:ht(1/180,1,-1/180,.5)}),Lt=l({},ot,{projection:yt,transformation:ht(1,0,-1,0),scale:function(t){return Math.pow(2,t)},zoom:function(t){return Math.log(t)/Math.LN2},distance:function(t,e){var i=e.lng-t.lng,e=e.lat-t.lat;return Math.sqrt(i*i+e*e)},infinite:!0}),o=(ot.Earth=st,ot.EPSG3395=Pt,ot.EPSG3857=lt,ot.EPSG900913=ut,ot.EPSG4326=li,ot.Simple=Lt,it.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(t){return t.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(t){return t&&t.removeLayer(this),this},getPane:function(t){return this._map.getPane(t?this.options[t]||t:this.options.pane)},addInteractiveTarget:function(t){return this._map._targets[h(t)]=this},removeInteractiveTarget:function(t){return delete this._map._targets[h(t)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(t){var e,i=t.target;i.hasLayer(this)&&(this._map=i,this._zoomAnimated=i._zoomAnimated,this.getEvents&&(e=this.getEvents(),i.on(e,this),this.once("remove",function(){i.off(e,this)},this)),this.onAdd(i),this.fire("add"),i.fire("layeradd",{layer:this}))}})),ui=(A.include({addLayer:function(t){var e;if(t._layerAdd)return e=h(t),this._layers[e]||((this._layers[e]=t)._mapToAdd=this,t.beforeAdd&&t.beforeAdd(this),this.whenReady(t._layerAdd,t)),this;throw new Error("The provided object is not a Layer.")},removeLayer:function(t){var e=h(t);return this._layers[e]&&(this._loaded&&t.onRemove(this),delete this._layers[e],this._loaded&&(this.fire("layerremove",{layer:t}),t.fire("remove")),t._map=t._mapToAdd=null),this},hasLayer:function(t){return h(t)in this._layers},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},_addLayers:function(t){for(var e=0,i=(t=t?d(t)?t:[t]:[]).length;e<i;e++)this.addLayer(t[e])},_addZoomLimit:function(t){isNaN(t.options.maxZoom)&&isNaN(t.options.minZoom)||(this._zoomBoundLayers[h(t)]=t,this._updateZoomLevels())},_removeZoomLimit:function(t){t=h(t);this._zoomBoundLayers[t]&&(delete this._zoomBoundLayers[t],this._updateZoomLevels())},_updateZoomLevels:function(){var t,e=1/0,i=-1/0,n=this._getZoomSpan();for(t in this._zoomBoundLayers)var o=this._zoomBoundLayers[t].options,e=void 0===o.minZoom?e:Math.min(e,o.minZoom),i=void 0===o.maxZoom?i:Math.max(i,o.maxZoom);this._layersMaxZoom=i===-1/0?void 0:i,this._layersMinZoom=e===1/0?void 0:e,n!==this._getZoomSpan()&&this.fire("zoomlevelschange"),void 0===this.options.maxZoom&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),void 0===this.options.minZoom&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}}),o.extend({initialize:function(t,e){var i,n;if(c(this,e),this._layers={},t)for(i=0,n=t.length;i<n;i++)this.addLayer(t[i])},addLayer:function(t){var e=this.getLayerId(t);return this._layers[e]=t,this._map&&this._map.addLayer(t),this},removeLayer:function(t){t=t in this._layers?t:this.getLayerId(t);return this._map&&this._layers[t]&&this._map.removeLayer(this._layers[t]),delete this._layers[t],this},hasLayer:function(t){return("number"==typeof t?t:this.getLayerId(t))in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(t){var e,i,n=Array.prototype.slice.call(arguments,1);for(e in this._layers)(i=this._layers[e])[t]&&i[t].apply(i,n);return this},onAdd:function(t){this.eachLayer(t.addLayer,t)},onRemove:function(t){this.eachLayer(t.removeLayer,t)},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},getLayer:function(t){return this._layers[t]},getLayers:function(){var t=[];return this.eachLayer(t.push,t),t},setZIndex:function(t){return this.invoke("setZIndex",t)},getLayerId:h})),ci=ui.extend({addLayer:function(t){return this.hasLayer(t)?this:(t.addEventParent(this),ui.prototype.addLayer.call(this,t),this.fire("layeradd",{layer:t}))},removeLayer:function(t){return this.hasLayer(t)?((t=t in this._layers?this._layers[t]:t).removeEventParent(this),ui.prototype.removeLayer.call(this,t),this.fire("layerremove",{layer:t})):this},setStyle:function(t){return this.invoke("setStyle",t)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var t,e=new s;for(t in this._layers){var i=this._layers[t];e.extend(i.getBounds?i.getBounds():i.getLatLng())}return e}}),di=et.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(t){c(this,t)},createIcon:function(t){return this._createIcon("icon",t)},createShadow:function(t){return this._createIcon("shadow",t)},_createIcon:function(t,e){var i=this._getIconUrl(t);if(i)return i=this._createImg(i,e&&"IMG"===e.tagName?e:null),this._setIconStyles(i,t),!this.options.crossOrigin&&""!==this.options.crossOrigin||(i.crossOrigin=!0===this.options.crossOrigin?"":this.options.crossOrigin),i;if("icon"===t)throw new Error("iconUrl not set in Icon options (see the docs).");return null},_setIconStyles:function(t,e){var i=this.options,n=i[e+"Size"],n=m(n="number"==typeof n?[n,n]:n),o=m("shadow"===e&&i.shadowAnchor||i.iconAnchor||n&&n.divideBy(2,!0));t.className="leaflet-marker-"+e+" "+(i.className||""),o&&(t.style.marginLeft=-o.x+"px",t.style.marginTop=-o.y+"px"),n&&(t.style.width=n.x+"px",t.style.height=n.y+"px")},_createImg:function(t,e){return(e=e||document.createElement("img")).src=t,e},_getIconUrl:function(t){return b.retina&&this.options[t+"RetinaUrl"]||this.options[t+"Url"]}});var _i=di.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(t){return"string"!=typeof _i.imagePath&&(_i.imagePath=this._detectIconPath()),(this.options.imagePath||_i.imagePath)+di.prototype._getIconUrl.call(this,t)},_stripUrl:function(t){function e(t,e,i){return(e=e.exec(t))&&e[i]}return(t=e(t,/^url\((['"])?(.+)\1\)$/,2))&&e(t,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var t=P("div","leaflet-default-icon-path",document.body),e=pe(t,"background-image")||pe(t,"backgroundImage");return document.body.removeChild(t),(e=this._stripUrl(e))?e:(t=document.querySelector('link[href$="leaflet.css"]'))?t.href.substring(0,t.href.length-"leaflet.css".length-1):""}}),pi=n.extend({initialize:function(t){this._marker=t},addHooks:function(){var t=this._marker._icon;this._draggable||(this._draggable=new Xe(t,t,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),M(t,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&z(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(t){var e=this._marker,i=e._map,n=this._marker.options.autoPanSpeed,o=this._marker.options.autoPanPadding,s=Pe(e._icon),r=i.getPixelBounds(),a=i.getPixelOrigin(),a=_(r.min._subtract(a).add(o),r.max._subtract(a).subtract(o));a.contains(s)||(o=m((Math.max(a.max.x,s.x)-a.max.x)/(r.max.x-a.max.x)-(Math.min(a.min.x,s.x)-a.min.x)/(r.min.x-a.min.x),(Math.max(a.max.y,s.y)-a.max.y)/(r.max.y-a.max.y)-(Math.min(a.min.y,s.y)-a.min.y)/(r.min.y-a.min.y)).multiplyBy(n),i.panBy(o,{animate:!1}),this._draggable._newPos._add(o),this._draggable._startPos._add(o),Z(e._icon,this._draggable._newPos),this._onDrag(t),this._panRequest=x(this._adjustPan.bind(this,t)))},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(t){this._marker.options.autoPan&&(r(this._panRequest),this._panRequest=x(this._adjustPan.bind(this,t)))},_onDrag:function(t){var e=this._marker,i=e._shadow,n=Pe(e._icon),o=e._map.layerPointToLatLng(n);i&&Z(i,n),e._latlng=o,t.latlng=o,t.oldLatLng=this._oldLatLng,e.fire("move",t).fire("drag",t)},_onDragEnd:function(t){r(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",t)}}),mi=o.extend({options:{icon:new _i,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(t,e){c(this,e),this._latlng=w(t)},onAdd:function(t){this._zoomAnimated=this._zoomAnimated&&t.options.markerZoomAnimation,this._zoomAnimated&&t.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(t){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&t.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(t){var e=this._latlng;return this._latlng=w(t),this.update(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},setZIndexOffset:function(t){return this.options.zIndexOffset=t,this.update()},getIcon:function(){return this.options.icon},setIcon:function(t){return this.options.icon=t,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){var t;return this._icon&&this._map&&(t=this._map.latLngToLayerPoint(this._latlng).round(),this._setPos(t)),this},_initIcon:function(){var t=this.options,e="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),i=t.icon.createIcon(this._icon),n=!1,i=(i!==this._icon&&(this._icon&&this._removeIcon(),n=!0,t.title&&(i.title=t.title),"IMG"===i.tagName&&(i.alt=t.alt||"")),M(i,e),t.keyboard&&(i.tabIndex="0",i.setAttribute("role","button")),this._icon=i,t.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&S(i,"focus",this._panOnFocus,this),t.icon.createShadow(this._shadow)),o=!1;i!==this._shadow&&(this._removeShadow(),o=!0),i&&(M(i,e),i.alt=""),this._shadow=i,t.opacity<1&&this._updateOpacity(),n&&this.getPane().appendChild(this._icon),this._initInteraction(),i&&o&&this.getPane(t.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&k(this._icon,"focus",this._panOnFocus,this),T(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&T(this._shadow),this._shadow=null},_setPos:function(t){this._icon&&Z(this._icon,t),this._shadow&&Z(this._shadow,t),this._zIndex=t.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(t){this._icon&&(this._icon.style.zIndex=this._zIndex+t)},_animateZoom:function(t){t=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center).round();this._setPos(t)},_initInteraction:function(){var t;this.options.interactive&&(M(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),pi&&(t=this.options.draggable,this.dragging&&(t=this.dragging.enabled(),this.dragging.disable()),this.dragging=new pi(this),t&&this.dragging.enable()))},setOpacity:function(t){return this.options.opacity=t,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var t=this.options.opacity;this._icon&&C(this._icon,t),this._shadow&&C(this._shadow,t)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var t,e,i=this._map;i&&(t=(e=this.options.icon.options).iconSize?m(e.iconSize):m(0,0),e=e.iconAnchor?m(e.iconAnchor):m(0,0),i.panInside(this._latlng,{paddingTopLeft:e,paddingBottomRight:t.subtract(e)}))},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});var fi=o.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(t){this._renderer=t.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(t){return c(this,t),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&t&&Object.prototype.hasOwnProperty.call(t,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),gi=fi.extend({options:{fill:!0,radius:10},initialize:function(t,e){c(this,e),this._latlng=w(t),this._radius=this.options.radius},setLatLng:function(t){var e=this._latlng;return this._latlng=w(t),this.redraw(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(t){return this.options.radius=this._radius=t,this.redraw()},getRadius:function(){return this._radius},setStyle:function(t){var e=t&&t.radius||this._radius;return fi.prototype.setStyle.call(this,t),this.setRadius(e),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var t=this._radius,e=this._radiusY||t,i=this._clickTolerance(),t=[t+i,e+i];this._pxBounds=new f(this._point.subtract(t),this._point.add(t))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(t){return t.distanceTo(this._point)<=this._radius+this._clickTolerance()}});var vi=gi.extend({initialize:function(t,e,i){if(c(this,e="number"==typeof e?l({},i,{radius:e}):e),this._latlng=w(t),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(t){return this._mRadius=t,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var t=[this._radius,this._radiusY||this._radius];return new s(this._map.layerPointToLatLng(this._point.subtract(t)),this._map.layerPointToLatLng(this._point.add(t)))},setStyle:fi.prototype.setStyle,_project:function(){var t,e,i,n,o,s=this._latlng.lng,r=this._latlng.lat,a=this._map,h=a.options.crs;h.distance===st.distance?(n=Math.PI/180,o=this._mRadius/st.R/n,t=a.project([r+o,s]),e=a.project([r-o,s]),e=t.add(e).divideBy(2),i=a.unproject(e).lat,n=Math.acos((Math.cos(o*n)-Math.sin(r*n)*Math.sin(i*n))/(Math.cos(r*n)*Math.cos(i*n)))/n,!isNaN(n)&&0!==n||(n=o/Math.cos(Math.PI/180*r)),this._point=e.subtract(a.getPixelOrigin()),this._radius=isNaN(n)?0:e.x-a.project([i,s-n]).x,this._radiusY=e.y-t.y):(o=h.unproject(h.project(this._latlng).subtract([this._mRadius,0])),this._point=a.latLngToLayerPoint(this._latlng),this._radius=this._point.x-a.latLngToLayerPoint(o).x),this._updateBounds()}});var yi=fi.extend({options:{smoothFactor:1,noClip:!1},initialize:function(t,e){c(this,e),this._setLatLngs(t)},getLatLngs:function(){return this._latlngs},setLatLngs:function(t){return this._setLatLngs(t),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(t){for(var e=1/0,i=null,n=ri,o=0,s=this._parts.length;o<s;o++)for(var r=this._parts[o],a=1,h=r.length;a<h;a++){var l,u,c=n(t,l=r[a-1],u=r[a],!0);c<e&&(e=c,i=n(t,l,u))}return i&&(i.distance=Math.sqrt(e)),i},getCenter:function(){if(this._map)return hi(this._defaultShape(),this._map.options.crs);throw new Error("Must add layer to map before using getCenter()")},getBounds:function(){return this._bounds},addLatLng:function(t,e){return e=e||this._defaultShape(),t=w(t),e.push(t),this._bounds.extend(t),this.redraw()},_setLatLngs:function(t){this._bounds=new s,this._latlngs=this._convertLatLngs(t)},_defaultShape:function(){return I(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(t){for(var e=[],i=I(t),n=0,o=t.length;n<o;n++)i?(e[n]=w(t[n]),this._bounds.extend(e[n])):e[n]=this._convertLatLngs(t[n]);return e},_project:function(){var t=new f;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,t),this._bounds.isValid()&&t.isValid()&&(this._rawPxBounds=t,this._updateBounds())},_updateBounds:function(){var t=this._clickTolerance(),t=new p(t,t);this._rawPxBounds&&(this._pxBounds=new f([this._rawPxBounds.min.subtract(t),this._rawPxBounds.max.add(t)]))},_projectLatlngs:function(t,e,i){var n,o,s=t[0]instanceof v,r=t.length;if(s){for(o=[],n=0;n<r;n++)o[n]=this._map.latLngToLayerPoint(t[n]),i.extend(o[n]);e.push(o)}else for(n=0;n<r;n++)this._projectLatlngs(t[n],e,i)},_clipPoints:function(){var t=this._renderer._bounds;if(this._parts=[],this._pxBounds&&this._pxBounds.intersects(t))if(this.options.noClip)this._parts=this._rings;else for(var e,i,n,o,s=this._parts,r=0,a=0,h=this._rings.length;r<h;r++)for(e=0,i=(o=this._rings[r]).length;e<i-1;e++)(n=ni(o[e],o[e+1],t,e,!0))&&(s[a]=s[a]||[],s[a].push(n[0]),n[1]===o[e+1]&&e!==i-2||(s[a].push(n[1]),a++))},_simplifyPoints:function(){for(var t=this._parts,e=this.options.smoothFactor,i=0,n=t.length;i<n;i++)t[i]=ei(t[i],e)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(t,e){var i,n,o,s,r,a,h=this._clickTolerance();if(this._pxBounds&&this._pxBounds.contains(t))for(i=0,s=this._parts.length;i<s;i++)for(n=0,o=(r=(a=this._parts[i]).length)-1;n<r;o=n++)if((e||0!==n)&&ii(t,a[o],a[n])<=h)return!0;return!1}});yi._flat=ai;var xi=yi.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(this._map)return $e(this._defaultShape(),this._map.options.crs);throw new Error("Must add layer to map before using getCenter()")},_convertLatLngs:function(t){var t=yi.prototype._convertLatLngs.call(this,t),e=t.length;return 2<=e&&t[0]instanceof v&&t[0].equals(t[e-1])&&t.pop(),t},_setLatLngs:function(t){yi.prototype._setLatLngs.call(this,t),I(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return(I(this._latlngs[0])?this._latlngs:this._latlngs[0])[0]},_clipPoints:function(){var t=this._renderer._bounds,e=this.options.weight,e=new p(e,e),t=new f(t.min.subtract(e),t.max.add(e));if(this._parts=[],this._pxBounds&&this._pxBounds.intersects(t))if(this.options.noClip)this._parts=this._rings;else for(var i,n=0,o=this._rings.length;n<o;n++)(i=Je(this._rings[n],t,!0)).length&&this._parts.push(i)},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(t){var e,i,n,o,s,r,a,h,l=!1;if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(o=0,a=this._parts.length;o<a;o++)for(s=0,r=(h=(e=this._parts[o]).length)-1;s<h;r=s++)i=e[s],n=e[r],i.y>t.y!=n.y>t.y&&t.x<(n.x-i.x)*(t.y-i.y)/(n.y-i.y)+i.x&&(l=!l);return l||yi.prototype._containsPoint.call(this,t,!0)}});var wi=ci.extend({initialize:function(t,e){c(this,e),this._layers={},t&&this.addData(t)},addData:function(t){var e,i,n,o=d(t)?t:t.features;if(o){for(e=0,i=o.length;e<i;e++)((n=o[e]).geometries||n.geometry||n.features||n.coordinates)&&this.addData(n);return this}var s,r=this.options;return(!r.filter||r.filter(t))&&(s=bi(t,r))?(s.feature=Zi(t),s.defaultOptions=s.options,this.resetStyle(s),r.onEachFeature&&r.onEachFeature(t,s),this.addLayer(s)):this},resetStyle:function(t){return void 0===t?this.eachLayer(this.resetStyle,this):(t.options=l({},t.defaultOptions),this._setLayerStyle(t,this.options.style),this)},setStyle:function(e){return this.eachLayer(function(t){this._setLayerStyle(t,e)},this)},_setLayerStyle:function(t,e){t.setStyle&&("function"==typeof e&&(e=e(t.feature)),t.setStyle(e))}});function bi(t,e){var i,n,o,s,r="Feature"===t.type?t.geometry:t,a=r?r.coordinates:null,h=[],l=e&&e.pointToLayer,u=e&&e.coordsToLatLng||Li;if(!a&&!r)return null;switch(r.type){case"Point":return Pi(l,t,i=u(a),e);case"MultiPoint":for(o=0,s=a.length;o<s;o++)i=u(a[o]),h.push(Pi(l,t,i,e));return new ci(h);case"LineString":case"MultiLineString":return n=Ti(a,"LineString"===r.type?0:1,u),new yi(n,e);case"Polygon":case"MultiPolygon":return n=Ti(a,"Polygon"===r.type?1:2,u),new xi(n,e);case"GeometryCollection":for(o=0,s=r.geometries.length;o<s;o++){var c=bi({geometry:r.geometries[o],type:"Feature",properties:t.properties},e);c&&h.push(c)}return new ci(h);case"FeatureCollection":for(o=0,s=r.features.length;o<s;o++){var d=bi(r.features[o],e);d&&h.push(d)}return new ci(h);default:throw new Error("Invalid GeoJSON object.")}}function Pi(t,e,i,n){return t?t(e,i):new mi(i,n&&n.markersInheritOptions&&n)}function Li(t){return new v(t[1],t[0],t[2])}function Ti(t,e,i){for(var n,o=[],s=0,r=t.length;s<r;s++)n=e?Ti(t[s],e-1,i):(i||Li)(t[s]),o.push(n);return o}function Mi(t,e){return void 0!==(t=w(t)).alt?[i(t.lng,e),i(t.lat,e),i(t.alt,e)]:[i(t.lng,e),i(t.lat,e)]}function zi(t,e,i,n){for(var o=[],s=0,r=t.length;s<r;s++)o.push(e?zi(t[s],I(t[s])?0:e-1,i,n):Mi(t[s],n));return!e&&i&&0<o.length&&o.push(o[0].slice()),o}function Ci(t,e){return t.feature?l({},t.feature,{geometry:e}):Zi(e)}function Zi(t){return"Feature"===t.type||"FeatureCollection"===t.type?t:{type:"Feature",properties:{},geometry:t}}Tt={toGeoJSON:function(t){return Ci(this,{type:"Point",coordinates:Mi(this.getLatLng(),t)})}};function Si(t,e){return new wi(t,e)}mi.include(Tt),vi.include(Tt),gi.include(Tt),yi.include({toGeoJSON:function(t){var e=!I(this._latlngs);return Ci(this,{type:(e?"Multi":"")+"LineString",coordinates:zi(this._latlngs,e?1:0,!1,t)})}}),xi.include({toGeoJSON:function(t){var e=!I(this._latlngs),i=e&&!I(this._latlngs[0]),t=zi(this._latlngs,i?2:e?1:0,!0,t);return Ci(this,{type:(i?"Multi":"")+"Polygon",coordinates:t=e?t:[t]})}}),ui.include({toMultiPoint:function(e){var i=[];return this.eachLayer(function(t){i.push(t.toGeoJSON(e).geometry.coordinates)}),Ci(this,{type:"MultiPoint",coordinates:i})},toGeoJSON:function(e){var i,n,t=this.feature&&this.feature.geometry&&this.feature.geometry.type;return"MultiPoint"===t?this.toMultiPoint(e):(i="GeometryCollection"===t,n=[],this.eachLayer(function(t){t.toGeoJSON&&(t=t.toGeoJSON(e),i?n.push(t.geometry):"FeatureCollection"===(t=Zi(t)).type?n.push.apply(n,t.features):n.push(t))}),i?Ci(this,{geometries:n,type:"GeometryCollection"}):{type:"FeatureCollection",features:n})}});var Mt=Si,Ei=o.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(t,e,i){this._url=t,this._bounds=g(e),c(this,i)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(M(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){T(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(t){return this.options.opacity=t,this._image&&this._updateOpacity(),this},setStyle:function(t){return t.opacity&&this.setOpacity(t.opacity),this},bringToFront:function(){return this._map&&fe(this._image),this},bringToBack:function(){return this._map&&ge(this._image),this},setUrl:function(t){return this._url=t,this._image&&(this._image.src=t),this},setBounds:function(t){return this._bounds=g(t),this._map&&this._reset(),this},getEvents:function(){var t={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var t="IMG"===this._url.tagName,e=this._image=t?this._url:P("img");M(e,"leaflet-image-layer"),this._zoomAnimated&&M(e,"leaflet-zoom-animated"),this.options.className&&M(e,this.options.className),e.onselectstart=u,e.onmousemove=u,e.onload=a(this.fire,this,"load"),e.onerror=a(this._overlayOnError,this,"error"),!this.options.crossOrigin&&""!==this.options.crossOrigin||(e.crossOrigin=!0===this.options.crossOrigin?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),t?this._url=e.src:(e.src=this._url,e.alt=this.options.alt)},_animateZoom:function(t){var e=this._map.getZoomScale(t.zoom),t=this._map._latLngBoundsToNewLayerBounds(this._bounds,t.zoom,t.center).min;be(this._image,t,e)},_reset:function(){var t=this._image,e=new f(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),i=e.getSize();Z(t,e.min),t.style.width=i.x+"px",t.style.height=i.y+"px"},_updateOpacity:function(){C(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&void 0!==this.options.zIndex&&null!==this.options.zIndex&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var t=this.options.errorOverlayUrl;t&&this._url!==t&&(this._url=t,this._image.src=t)},getCenter:function(){return this._bounds.getCenter()}}),ki=Ei.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var t="VIDEO"===this._url.tagName,e=this._image=t?this._url:P("video");if(M(e,"leaflet-image-layer"),this._zoomAnimated&&M(e,"leaflet-zoom-animated"),this.options.className&&M(e,this.options.className),e.onselectstart=u,e.onmousemove=u,e.onloadeddata=a(this.fire,this,"load"),t){for(var i=e.getElementsByTagName("source"),n=[],o=0;o<i.length;o++)n.push(i[o].src);this._url=0<i.length?n:[e.src]}else{d(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(e.style,"objectFit")&&(e.style.objectFit="fill"),e.autoplay=!!this.options.autoplay,e.loop=!!this.options.loop,e.muted=!!this.options.muted,e.playsInline=!!this.options.playsInline;for(var s=0;s<this._url.length;s++){var r=P("source");r.src=this._url[s],e.appendChild(r)}}}});var Oi=Ei.extend({_initImage:function(){var t=this._image=this._url;M(t,"leaflet-image-layer"),this._zoomAnimated&&M(t,"leaflet-zoom-animated"),this.options.className&&M(t,this.options.className),t.onselectstart=u,t.onmousemove=u}});var Ai=o.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(t,e){t&&(t instanceof v||d(t))?(this._latlng=w(t),c(this,e)):(c(this,t),this._source=e),this.options.content&&(this._content=this.options.content)},openOn:function(t){return(t=arguments.length?t:this._source._map).hasLayer(this)||t.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(t){return this._map?this.close():(arguments.length?this._source=t:t=this._source,this._prepareOpen(),this.openOn(t._map)),this},onAdd:function(t){this._zoomAnimated=t._zoomAnimated,this._container||this._initLayout(),t._fadeAnimated&&C(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),t._fadeAnimated&&C(this._container,1),this.bringToFront(),this.options.interactive&&(M(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(t){t._fadeAnimated?(C(this._container,0),this._removeTimeout=setTimeout(a(T,void 0,this._container),200)):T(this._container),this.options.interactive&&(z(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(t){return this._latlng=w(t),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(t){return this._content=t,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var t={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&fe(this._container),this},bringToBack:function(){return this._map&&ge(this._container),this},_prepareOpen:function(t){if(!(i=this._source)._map)return!1;if(i instanceof ci){var e,i=null,n=this._source._layers;for(e in n)if(n[e]._map){i=n[e];break}if(!i)return!1;this._source=i}if(!t)if(i.getCenter)t=i.getCenter();else if(i.getLatLng)t=i.getLatLng();else{if(!i.getBounds)throw new Error("Unable to get source layer LatLng.");t=i.getBounds().getCenter()}return this.setLatLng(t),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var t=this._contentNode,e="function"==typeof this._content?this._content(this._source||this):this._content;if("string"==typeof e)t.innerHTML=e;else{for(;t.hasChildNodes();)t.removeChild(t.firstChild);t.appendChild(e)}this.fire("contentupdate")}},_updatePosition:function(){var t,e,i;this._map&&(e=this._map.latLngToLayerPoint(this._latlng),t=m(this.options.offset),i=this._getAnchor(),this._zoomAnimated?Z(this._container,e.add(i)):t=t.add(e).add(i),e=this._containerBottom=-t.y,i=this._containerLeft=-Math.round(this._containerWidth/2)+t.x,this._container.style.bottom=e+"px",this._container.style.left=i+"px")},_getAnchor:function(){return[0,0]}}),Bi=(A.include({_initOverlay:function(t,e,i,n){var o=e;return o instanceof t||(o=new t(n).setContent(e)),i&&o.setLatLng(i),o}}),o.include({_initOverlay:function(t,e,i,n){var o=i;return o instanceof t?(c(o,n),o._source=this):(o=e&&!n?e:new t(n,this)).setContent(i),o}}),Ai.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(t){return!(t=arguments.length?t:this._source._map).hasLayer(this)&&t._popup&&t._popup.options.autoClose&&t.removeLayer(t._popup),t._popup=this,Ai.prototype.openOn.call(this,t)},onAdd:function(t){Ai.prototype.onAdd.call(this,t),t.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof fi||this._source.on("preclick",Ae))},onRemove:function(t){Ai.prototype.onRemove.call(this,t),t.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof fi||this._source.off("preclick",Ae))},getEvents:function(){var t=Ai.prototype.getEvents.call(this);return(void 0!==this.options.closeOnClick?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(t.preclick=this.close),this.options.keepInView&&(t.moveend=this._adjustPan),t},_initLayout:function(){var t="leaflet-popup",e=this._container=P("div",t+" "+(this.options.className||"")+" leaflet-zoom-animated"),i=this._wrapper=P("div",t+"-content-wrapper",e);this._contentNode=P("div",t+"-content",i),Ie(e),Be(this._contentNode),S(e,"contextmenu",Ae),this._tipContainer=P("div",t+"-tip-container",e),this._tip=P("div",t+"-tip",this._tipContainer),this.options.closeButton&&((i=this._closeButton=P("a",t+"-close-button",e)).setAttribute("role","button"),i.setAttribute("aria-label","Close popup"),i.href="#close",i.innerHTML='<span aria-hidden="true">&#215;</span>',S(i,"click",function(t){O(t),this.close()},this))},_updateLayout:function(){var t=this._contentNode,e=t.style,i=(e.width="",e.whiteSpace="nowrap",t.offsetWidth),i=Math.min(i,this.options.maxWidth),i=(i=Math.max(i,this.options.minWidth),e.width=i+1+"px",e.whiteSpace="",e.height="",t.offsetHeight),n=this.options.maxHeight,o="leaflet-popup-scrolled";(n&&n<i?(e.height=n+"px",M):z)(t,o),this._containerWidth=this._container.offsetWidth},_animateZoom:function(t){var t=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center),e=this._getAnchor();Z(this._container,t.add(e))},_adjustPan:function(){var t,e,i,n,o,s,r,a;this.options.autoPan&&(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning?this._autopanning=!1:(t=this._map,e=parseInt(pe(this._container,"marginBottom"),10)||0,e=this._container.offsetHeight+e,a=this._containerWidth,(i=new p(this._containerLeft,-e-this._containerBottom))._add(Pe(this._container)),i=t.layerPointToContainerPoint(i),o=m(this.options.autoPanPadding),n=m(this.options.autoPanPaddingTopLeft||o),o=m(this.options.autoPanPaddingBottomRight||o),s=t.getSize(),r=0,i.x+a+o.x>s.x&&(r=i.x+a-s.x+o.x),i.x-r-n.x<(a=0)&&(r=i.x-n.x),i.y+e+o.y>s.y&&(a=i.y+e-s.y+o.y),i.y-a-n.y<0&&(a=i.y-n.y),(r||a)&&(this.options.keepInView&&(this._autopanning=!0),t.fire("autopanstart").panBy([r,a]))))},_getAnchor:function(){return m(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}})),Ii=(A.mergeOptions({closePopupOnClick:!0}),A.include({openPopup:function(t,e,i){return this._initOverlay(Bi,t,e,i).openOn(this),this},closePopup:function(t){return(t=arguments.length?t:this._popup)&&t.close(),this}}),o.include({bindPopup:function(t,e){return this._popup=this._initOverlay(Bi,this._popup,t,e),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(t){return this._popup&&(this instanceof ci||(this._popup._source=this),this._popup._prepareOpen(t||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return!!this._popup&&this._popup.isOpen()},setPopupContent:function(t){return this._popup&&this._popup.setContent(t),this},getPopup:function(){return this._popup},_openPopup:function(t){var e;this._popup&&this._map&&(Re(t),e=t.layer||t.target,this._popup._source!==e||e instanceof fi?(this._popup._source=e,this.openPopup(t.latlng)):this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(t.latlng))},_movePopup:function(t){this._popup.setLatLng(t.latlng)},_onKeyPress:function(t){13===t.originalEvent.keyCode&&this._openPopup(t)}}),Ai.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(t){Ai.prototype.onAdd.call(this,t),this.setOpacity(this.options.opacity),t.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(t){Ai.prototype.onRemove.call(this,t),t.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var t=Ai.prototype.getEvents.call(this);return this.options.permanent||(t.preclick=this.close),t},_initLayout:function(){var t="leaflet-tooltip "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=P("div",t),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+h(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(t){var e,i=this._map,n=this._container,o=i.latLngToContainerPoint(i.getCenter()),i=i.layerPointToContainerPoint(t),s=this.options.direction,r=n.offsetWidth,a=n.offsetHeight,h=m(this.options.offset),l=this._getAnchor(),i="top"===s?(e=r/2,a):"bottom"===s?(e=r/2,0):(e="center"===s?r/2:"right"===s?0:"left"===s?r:i.x<o.x?(s="right",0):(s="left",r+2*(h.x+l.x)),a/2);t=t.subtract(m(e,i,!0)).add(h).add(l),z(n,"leaflet-tooltip-right"),z(n,"leaflet-tooltip-left"),z(n,"leaflet-tooltip-top"),z(n,"leaflet-tooltip-bottom"),M(n,"leaflet-tooltip-"+s),Z(n,t)},_updatePosition:function(){var t=this._map.latLngToLayerPoint(this._latlng);this._setPosition(t)},setOpacity:function(t){this.options.opacity=t,this._container&&C(this._container,t)},_animateZoom:function(t){t=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center);this._setPosition(t)},_getAnchor:function(){return m(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}})),Ri=(A.include({openTooltip:function(t,e,i){return this._initOverlay(Ii,t,e,i).openOn(this),this},closeTooltip:function(t){return t.close(),this}}),o.include({bindTooltip:function(t,e){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(Ii,this._tooltip,t,e),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(t){var e,i;!t&&this._tooltipHandlersAdded||(e=t?"off":"on",i={remove:this.closeTooltip,move:this._moveTooltip},this._tooltip.options.permanent?i.add=this._openTooltip:(i.mouseover=this._openTooltip,i.mouseout=this.closeTooltip,i.click=this._openTooltip,this._map?this._addFocusListeners():i.add=this._addFocusListeners),this._tooltip.options.sticky&&(i.mousemove=this._moveTooltip),this[e](i),this._tooltipHandlersAdded=!t)},openTooltip:function(t){return this._tooltip&&(this instanceof ci||(this._tooltip._source=this),this._tooltip._prepareOpen(t)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(t){return this._tooltip&&this._tooltip.setContent(t),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(t){var e="function"==typeof t.getElement&&t.getElement();e&&(S(e,"focus",function(){this._tooltip._source=t,this.openTooltip()},this),S(e,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(t){t="function"==typeof t.getElement&&t.getElement();t&&t.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(t){var e;this._tooltip&&this._map&&(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag?(this._openOnceFlag=!0,(e=this)._map.once("moveend",function(){e._openOnceFlag=!1,e._openTooltip(t)})):(this._tooltip._source=t.layer||t.target,this.openTooltip(this._tooltip.options.sticky?t.latlng:void 0)))},_moveTooltip:function(t){var e=t.latlng;this._tooltip.options.sticky&&t.originalEvent&&(t=this._map.mouseEventToContainerPoint(t.originalEvent),t=this._map.containerPointToLayerPoint(t),e=this._map.layerPointToLatLng(t)),this._tooltip.setLatLng(e)}}),di.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(t){var t=t&&"DIV"===t.tagName?t:document.createElement("div"),e=this.options;return e.html instanceof Element?(me(t),t.appendChild(e.html)):t.innerHTML=!1!==e.html?e.html:"",e.bgPos&&(e=m(e.bgPos),t.style.backgroundPosition=-e.x+"px "+-e.y+"px"),this._setIconStyles(t,"icon"),t},createShadow:function(){return null}}));di.Default=_i;var Ni=o.extend({options:{tileSize:256,opacity:1,updateWhenIdle:b.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(t){c(this,t)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(t){t._addZoomLimit(this)},onRemove:function(t){this._removeAllTiles(),T(this._container),t._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(fe(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(ge(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(t){return this.options.opacity=t,this._updateOpacity(),this},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){var t;return this._map&&(this._removeAllTiles(),(t=this._clampZoom(this._map.getZoom()))!==this._tileZoom&&(this._tileZoom=t,this._updateLevels()),this._update()),this},getEvents:function(){var t={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=j(this._onMoveEnd,this.options.updateInterval,this)),t.move=this._onMove),this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},createTile:function(){return document.createElement("div")},getTileSize:function(){var t=this.options.tileSize;return t instanceof p?t:new p(t,t)},_updateZIndex:function(){this._container&&void 0!==this.options.zIndex&&null!==this.options.zIndex&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(t){for(var e,i=this.getPane().children,n=-t(-1/0,1/0),o=0,s=i.length;o<s;o++)e=i[o].style.zIndex,i[o]!==this._container&&e&&(n=t(n,+e));isFinite(n)&&(this.options.zIndex=n+t(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!b.ielt9){C(this._container,this.options.opacity);var t,e=+new Date,i=!1,n=!1;for(t in this._tiles){var o,s=this._tiles[t];s.current&&s.loaded&&(o=Math.min(1,(e-s.loaded)/200),C(s.el,o),o<1?i=!0:(s.active?n=!0:this._onOpaqueTile(s),s.active=!0))}n&&!this._noPrune&&this._pruneTiles(),i&&(r(this._fadeFrame),this._fadeFrame=x(this._updateOpacity,this))}},_onOpaqueTile:u,_initContainer:function(){this._container||(this._container=P("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var t=this._tileZoom,e=this.options.maxZoom;if(void 0!==t){for(var i in this._levels)i=Number(i),this._levels[i].el.children.length||i===t?(this._levels[i].el.style.zIndex=e-Math.abs(t-i),this._onUpdateLevel(i)):(T(this._levels[i].el),this._removeTilesAtZoom(i),this._onRemoveLevel(i),delete this._levels[i]);var n=this._levels[t],o=this._map;return n||((n=this._levels[t]={}).el=P("div","leaflet-tile-container leaflet-zoom-animated",this._container),n.el.style.zIndex=e,n.origin=o.project(o.unproject(o.getPixelOrigin()),t).round(),n.zoom=t,this._setZoomTransform(n,o.getCenter(),o.getZoom()),u(n.el.offsetWidth),this._onCreateLevel(n)),this._level=n}},_onUpdateLevel:u,_onRemoveLevel:u,_onCreateLevel:u,_pruneTiles:function(){if(this._map){var t,e,i,n=this._map.getZoom();if(n>this.options.maxZoom||n<this.options.minZoom)this._removeAllTiles();else{for(t in this._tiles)(i=this._tiles[t]).retain=i.current;for(t in this._tiles)(i=this._tiles[t]).current&&!i.active&&(e=i.coords,this._retainParent(e.x,e.y,e.z,e.z-5)||this._retainChildren(e.x,e.y,e.z,e.z+2));for(t in this._tiles)this._tiles[t].retain||this._removeTile(t)}}},_removeTilesAtZoom:function(t){for(var e in this._tiles)this._tiles[e].coords.z===t&&this._removeTile(e)},_removeAllTiles:function(){for(var t in this._tiles)this._removeTile(t)},_invalidateAll:function(){for(var t in this._levels)T(this._levels[t].el),this._onRemoveLevel(Number(t)),delete this._levels[t];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(t,e,i,n){var t=Math.floor(t/2),e=Math.floor(e/2),i=i-1,o=new p(+t,+e),o=(o.z=i,this._tileCoordsToKey(o)),o=this._tiles[o];return o&&o.active?o.retain=!0:(o&&o.loaded&&(o.retain=!0),n<i&&this._retainParent(t,e,i,n))},_retainChildren:function(t,e,i,n){for(var o=2*t;o<2*t+2;o++)for(var s=2*e;s<2*e+2;s++){var r=new p(o,s),r=(r.z=i+1,this._tileCoordsToKey(r)),r=this._tiles[r];r&&r.active?r.retain=!0:(r&&r.loaded&&(r.retain=!0),i+1<n&&this._retainChildren(o,s,i+1,n))}},_resetView:function(t){t=t&&(t.pinch||t.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),t,t)},_animateZoom:function(t){this._setView(t.center,t.zoom,!0,t.noUpdate)},_clampZoom:function(t){var e=this.options;return void 0!==e.minNativeZoom&&t<e.minNativeZoom?e.minNativeZoom:void 0!==e.maxNativeZoom&&e.maxNativeZoom<t?e.maxNativeZoom:t},_setView:function(t,e,i,n){var o=Math.round(e),o=void 0!==this.options.maxZoom&&o>this.options.maxZoom||void 0!==this.options.minZoom&&o<this.options.minZoom?void 0:this._clampZoom(o),s=this.options.updateWhenZooming&&o!==this._tileZoom;n&&!s||(this._tileZoom=o,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),void 0!==o&&this._update(t),i||this._pruneTiles(),this._noPrune=!!i),this._setZoomTransforms(t,e)},_setZoomTransforms:function(t,e){for(var i in this._levels)this._setZoomTransform(this._levels[i],t,e)},_setZoomTransform:function(t,e,i){var n=this._map.getZoomScale(i,t.zoom),e=t.origin.multiplyBy(n).subtract(this._map._getNewPixelOrigin(e,i)).round();b.any3d?be(t.el,e,n):Z(t.el,e)},_resetGrid:function(){var t=this._map,e=t.options.crs,i=this._tileSize=this.getTileSize(),n=this._tileZoom,o=this._map.getPixelWorldBounds(this._tileZoom);o&&(this._globalTileRange=this._pxBoundsToTileRange(o)),this._wrapX=e.wrapLng&&!this.options.noWrap&&[Math.floor(t.project([0,e.wrapLng[0]],n).x/i.x),Math.ceil(t.project([0,e.wrapLng[1]],n).x/i.y)],this._wrapY=e.wrapLat&&!this.options.noWrap&&[Math.floor(t.project([e.wrapLat[0],0],n).y/i.x),Math.ceil(t.project([e.wrapLat[1],0],n).y/i.y)]},_onMoveEnd:function(){this._map&&!this._map._animatingZoom&&this._update()},_getTiledPixelBounds:function(t){var e=this._map,i=e._animatingZoom?Math.max(e._animateToZoom,e.getZoom()):e.getZoom(),i=e.getZoomScale(i,this._tileZoom),t=e.project(t,this._tileZoom).floor(),e=e.getSize().divideBy(2*i);return new f(t.subtract(e),t.add(e))},_update:function(t){var e=this._map;if(e){var i=this._clampZoom(e.getZoom());if(void 0===t&&(t=e.getCenter()),void 0!==this._tileZoom){var n,e=this._getTiledPixelBounds(t),o=this._pxBoundsToTileRange(e),s=o.getCenter(),r=[],e=this.options.keepBuffer,a=new f(o.getBottomLeft().subtract([e,-e]),o.getTopRight().add([e,-e]));if(!(isFinite(o.min.x)&&isFinite(o.min.y)&&isFinite(o.max.x)&&isFinite(o.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(n in this._tiles){var h=this._tiles[n].coords;h.z===this._tileZoom&&a.contains(new p(h.x,h.y))||(this._tiles[n].current=!1)}if(1<Math.abs(i-this._tileZoom))this._setView(t,i);else{for(var l=o.min.y;l<=o.max.y;l++)for(var u=o.min.x;u<=o.max.x;u++){var c,d=new p(u,l);d.z=this._tileZoom,this._isValidTile(d)&&((c=this._tiles[this._tileCoordsToKey(d)])?c.current=!0:r.push(d))}if(r.sort(function(t,e){return t.distanceTo(s)-e.distanceTo(s)}),0!==r.length){this._loading||(this._loading=!0,this.fire("loading"));for(var _=document.createDocumentFragment(),u=0;u<r.length;u++)this._addTile(r[u],_);this._level.el.appendChild(_)}}}}},_isValidTile:function(t){var e=this._map.options.crs;if(!e.infinite){var i=this._globalTileRange;if(!e.wrapLng&&(t.x<i.min.x||t.x>i.max.x)||!e.wrapLat&&(t.y<i.min.y||t.y>i.max.y))return!1}return!this.options.bounds||(e=this._tileCoordsToBounds(t),g(this.options.bounds).overlaps(e))},_keyToBounds:function(t){return this._tileCoordsToBounds(this._keyToTileCoords(t))},_tileCoordsToNwSe:function(t){var e=this._map,i=this.getTileSize(),n=t.scaleBy(i),i=n.add(i);return[e.unproject(n,t.z),e.unproject(i,t.z)]},_tileCoordsToBounds:function(t){t=this._tileCoordsToNwSe(t),t=new s(t[0],t[1]);return t=this.options.noWrap?t:this._map.wrapLatLngBounds(t)},_tileCoordsToKey:function(t){return t.x+":"+t.y+":"+t.z},_keyToTileCoords:function(t){var t=t.split(":"),e=new p(+t[0],+t[1]);return e.z=+t[2],e},_removeTile:function(t){var e=this._tiles[t];e&&(T(e.el),delete this._tiles[t],this.fire("tileunload",{tile:e.el,coords:this._keyToTileCoords(t)}))},_initTile:function(t){M(t,"leaflet-tile");var e=this.getTileSize();t.style.width=e.x+"px",t.style.height=e.y+"px",t.onselectstart=u,t.onmousemove=u,b.ielt9&&this.options.opacity<1&&C(t,this.options.opacity)},_addTile:function(t,e){var i=this._getTilePos(t),n=this._tileCoordsToKey(t),o=this.createTile(this._wrapCoords(t),a(this._tileReady,this,t));this._initTile(o),this.createTile.length<2&&x(a(this._tileReady,this,t,null,o)),Z(o,i),this._tiles[n]={el:o,coords:t,current:!0},e.appendChild(o),this.fire("tileloadstart",{tile:o,coords:t})},_tileReady:function(t,e,i){e&&this.fire("tileerror",{error:e,tile:i,coords:t});var n=this._tileCoordsToKey(t);(i=this._tiles[n])&&(i.loaded=+new Date,this._map._fadeAnimated?(C(i.el,0),r(this._fadeFrame),this._fadeFrame=x(this._updateOpacity,this)):(i.active=!0,this._pruneTiles()),e||(M(i.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:i.el,coords:t})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),b.ielt9||!this._map._fadeAnimated?x(this._pruneTiles,this):setTimeout(a(this._pruneTiles,this),250)))},_getTilePos:function(t){return t.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(t){var e=new p(this._wrapX?H(t.x,this._wrapX):t.x,this._wrapY?H(t.y,this._wrapY):t.y);return e.z=t.z,e},_pxBoundsToTileRange:function(t){var e=this.getTileSize();return new f(t.min.unscaleBy(e).floor(),t.max.unscaleBy(e).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var t in this._tiles)if(!this._tiles[t].loaded)return!1;return!0}});var Di=Ni.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(t,e){this._url=t,(e=c(this,e)).detectRetina&&b.retina&&0<e.maxZoom?(e.tileSize=Math.floor(e.tileSize/2),e.zoomReverse?(e.zoomOffset--,e.minZoom=Math.min(e.maxZoom,e.minZoom+1)):(e.zoomOffset++,e.maxZoom=Math.max(e.minZoom,e.maxZoom-1)),e.minZoom=Math.max(0,e.minZoom)):e.zoomReverse?e.minZoom=Math.min(e.maxZoom,e.minZoom):e.maxZoom=Math.max(e.minZoom,e.maxZoom),"string"==typeof e.subdomains&&(e.subdomains=e.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(t,e){return this._url===t&&void 0===e&&(e=!0),this._url=t,e||this.redraw(),this},createTile:function(t,e){var i=document.createElement("img");return S(i,"load",a(this._tileOnLoad,this,e,i)),S(i,"error",a(this._tileOnError,this,e,i)),!this.options.crossOrigin&&""!==this.options.crossOrigin||(i.crossOrigin=!0===this.options.crossOrigin?"":this.options.crossOrigin),"string"==typeof this.options.referrerPolicy&&(i.referrerPolicy=this.options.referrerPolicy),i.alt="",i.src=this.getTileUrl(t),i},getTileUrl:function(t){var e={r:b.retina?"@2x":"",s:this._getSubdomain(t),x:t.x,y:t.y,z:this._getZoomForUrl()};return this._map&&!this._map.options.crs.infinite&&(t=this._globalTileRange.max.y-t.y,this.options.tms&&(e.y=t),e["-y"]=t),q(this._url,l(e,this.options))},_tileOnLoad:function(t,e){b.ielt9?setTimeout(a(t,this,null,e),0):t(null,e)},_tileOnError:function(t,e,i){var n=this.options.errorTileUrl;n&&e.getAttribute("src")!==n&&(e.src=n),t(i,e)},_onTileRemove:function(t){t.tile.onload=null},_getZoomForUrl:function(){var t=this._tileZoom,e=this.options.maxZoom;return(t=this.options.zoomReverse?e-t:t)+this.options.zoomOffset},_getSubdomain:function(t){t=Math.abs(t.x+t.y)%this.options.subdomains.length;return this.options.subdomains[t]},_abortLoading:function(){var t,e,i;for(t in this._tiles)this._tiles[t].coords.z!==this._tileZoom&&((i=this._tiles[t].el).onload=u,i.onerror=u,i.complete||(i.src=K,e=this._tiles[t].coords,T(i),delete this._tiles[t],this.fire("tileabort",{tile:i,coords:e})))},_removeTile:function(t){var e=this._tiles[t];if(e)return e.el.setAttribute("src",K),Ni.prototype._removeTile.call(this,t)},_tileReady:function(t,e,i){if(this._map&&(!i||i.getAttribute("src")!==K))return Ni.prototype._tileReady.call(this,t,e,i)}});function ji(t,e){return new Di(t,e)}var Hi=Di.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(t,e){this._url=t;var i,n=l({},this.defaultWmsParams);for(i in e)i in this.options||(n[i]=e[i]);var t=(e=c(this,e)).detectRetina&&b.retina?2:1,o=this.getTileSize();n.width=o.x*t,n.height=o.y*t,this.wmsParams=n},onAdd:function(t){this._crs=this.options.crs||t.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var e=1.3<=this._wmsVersion?"crs":"srs";this.wmsParams[e]=this._crs.code,Di.prototype.onAdd.call(this,t)},getTileUrl:function(t){var e=this._tileCoordsToNwSe(t),i=this._crs,i=_(i.project(e[0]),i.project(e[1])),e=i.min,i=i.max,e=(1.3<=this._wmsVersion&&this._crs===li?[e.y,e.x,i.y,i.x]:[e.x,e.y,i.x,i.y]).join(","),i=Di.prototype.getTileUrl.call(this,t);return i+U(this.wmsParams,i,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+e},setParams:function(t,e){return l(this.wmsParams,t),e||this.redraw(),this}});Di.WMS=Hi,ji.wms=function(t,e){return new Hi(t,e)};var Wi=o.extend({options:{padding:.1},initialize:function(t){c(this,t),h(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),M(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var t={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(t.zoomanim=this._onAnimZoom),t},_onAnimZoom:function(t){this._updateTransform(t.center,t.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(t,e){var i=this._map.getZoomScale(e,this._zoom),n=this._map.getSize().multiplyBy(.5+this.options.padding),o=this._map.project(this._center,e),n=n.multiplyBy(-i).add(o).subtract(this._map._getNewPixelOrigin(t,e));b.any3d?be(this._container,n,i):Z(this._container,n)},_reset:function(){for(var t in this._update(),this._updateTransform(this._center,this._zoom),this._layers)this._layers[t]._reset()},_onZoomEnd:function(){for(var t in this._layers)this._layers[t]._project()},_updatePaths:function(){for(var t in this._layers)this._layers[t]._update()},_update:function(){var t=this.options.padding,e=this._map.getSize(),i=this._map.containerPointToLayerPoint(e.multiplyBy(-t)).round();this._bounds=new f(i,i.add(e.multiplyBy(1+2*t)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),Fi=Wi.extend({options:{tolerance:0},getEvents:function(){var t=Wi.prototype.getEvents.call(this);return t.viewprereset=this._onViewPreReset,t},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Wi.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var t=this._container=document.createElement("canvas");S(t,"mousemove",this._onMouseMove,this),S(t,"click dblclick mousedown mouseup contextmenu",this._onClick,this),S(t,"mouseout",this._handleMouseOut,this),t._leaflet_disable_events=!0,this._ctx=t.getContext("2d")},_destroyContainer:function(){r(this._redrawRequest),delete this._ctx,T(this._container),k(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){for(var t in this._redrawBounds=null,this._layers)this._layers[t]._update();this._redraw()}},_update:function(){var t,e,i,n;this._map._animatingZoom&&this._bounds||(Wi.prototype._update.call(this),t=this._bounds,e=this._container,i=t.getSize(),n=b.retina?2:1,Z(e,t.min),e.width=n*i.x,e.height=n*i.y,e.style.width=i.x+"px",e.style.height=i.y+"px",b.retina&&this._ctx.scale(2,2),this._ctx.translate(-t.min.x,-t.min.y),this.fire("update"))},_reset:function(){Wi.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(t){this._updateDashArray(t);t=(this._layers[h(t)]=t)._order={layer:t,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=t),this._drawLast=t,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(t){this._requestRedraw(t)},_removePath:function(t){var e=t._order,i=e.next,e=e.prev;i?i.prev=e:this._drawLast=e,e?e.next=i:this._drawFirst=i,delete t._order,delete this._layers[h(t)],this._requestRedraw(t)},_updatePath:function(t){this._extendRedrawBounds(t),t._project(),t._update(),this._requestRedraw(t)},_updateStyle:function(t){this._updateDashArray(t),this._requestRedraw(t)},_updateDashArray:function(t){if("string"==typeof t.options.dashArray){for(var e,i=t.options.dashArray.split(/[, ]+/),n=[],o=0;o<i.length;o++){if(e=Number(i[o]),isNaN(e))return;n.push(e)}t.options._dashArray=n}else t.options._dashArray=t.options.dashArray},_requestRedraw:function(t){this._map&&(this._extendRedrawBounds(t),this._redrawRequest=this._redrawRequest||x(this._redraw,this))},_extendRedrawBounds:function(t){var e;t._pxBounds&&(e=(t.options.weight||0)+1,this._redrawBounds=this._redrawBounds||new f,this._redrawBounds.extend(t._pxBounds.min.subtract([e,e])),this._redrawBounds.extend(t._pxBounds.max.add([e,e])))},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var t,e=this._redrawBounds;e?(t=e.getSize(),this._ctx.clearRect(e.min.x,e.min.y,t.x,t.y)):(this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore())},_draw:function(){var t,e,i=this._redrawBounds;this._ctx.save(),i&&(e=i.getSize(),this._ctx.beginPath(),this._ctx.rect(i.min.x,i.min.y,e.x,e.y),this._ctx.clip()),this._drawing=!0;for(var n=this._drawFirst;n;n=n.next)t=n.layer,(!i||t._pxBounds&&t._pxBounds.intersects(i))&&t._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(t,e){if(this._drawing){var i,n,o,s,r=t._parts,a=r.length,h=this._ctx;if(a){for(h.beginPath(),i=0;i<a;i++){for(n=0,o=r[i].length;n<o;n++)s=r[i][n],h[n?"lineTo":"moveTo"](s.x,s.y);e&&h.closePath()}this._fillStroke(h,t)}}},_updateCircle:function(t){var e,i,n,o;this._drawing&&!t._empty()&&(e=t._point,i=this._ctx,n=Math.max(Math.round(t._radius),1),1!=(o=(Math.max(Math.round(t._radiusY),1)||n)/n)&&(i.save(),i.scale(1,o)),i.beginPath(),i.arc(e.x,e.y/o,n,0,2*Math.PI,!1),1!=o&&i.restore(),this._fillStroke(i,t))},_fillStroke:function(t,e){var i=e.options;i.fill&&(t.globalAlpha=i.fillOpacity,t.fillStyle=i.fillColor||i.color,t.fill(i.fillRule||"evenodd")),i.stroke&&0!==i.weight&&(t.setLineDash&&t.setLineDash(e.options&&e.options._dashArray||[]),t.globalAlpha=i.opacity,t.lineWidth=i.weight,t.strokeStyle=i.color,t.lineCap=i.lineCap,t.lineJoin=i.lineJoin,t.stroke())},_onClick:function(t){for(var e,i,n=this._map.mouseEventToLayerPoint(t),o=this._drawFirst;o;o=o.next)(e=o.layer).options.interactive&&e._containsPoint(n)&&(("click"===t.type||"preclick"===t.type)&&this._map._draggableMoved(e)||(i=e));this._fireEvent(!!i&&[i],t)},_onMouseMove:function(t){var e;!this._map||this._map.dragging.moving()||this._map._animatingZoom||(e=this._map.mouseEventToLayerPoint(t),this._handleMouseHover(t,e))},_handleMouseOut:function(t){var e=this._hoveredLayer;e&&(z(this._container,"leaflet-interactive"),this._fireEvent([e],t,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(t,e){if(!this._mouseHoverThrottled){for(var i,n,o=this._drawFirst;o;o=o.next)(i=o.layer).options.interactive&&i._containsPoint(e)&&(n=i);n!==this._hoveredLayer&&(this._handleMouseOut(t),n&&(M(this._container,"leaflet-interactive"),this._fireEvent([n],t,"mouseover"),this._hoveredLayer=n)),this._fireEvent(!!this._hoveredLayer&&[this._hoveredLayer],t),this._mouseHoverThrottled=!0,setTimeout(a(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(t,e,i){this._map._fireDOMEvent(e,i||e.type,t)},_bringToFront:function(t){var e,i,n=t._order;n&&(e=n.next,i=n.prev,e&&((e.prev=i)?i.next=e:e&&(this._drawFirst=e),n.prev=this._drawLast,(this._drawLast.next=n).next=null,this._drawLast=n,this._requestRedraw(t)))},_bringToBack:function(t){var e,i,n=t._order;n&&(e=n.next,(i=n.prev)&&((i.next=e)?e.prev=i:i&&(this._drawLast=i),n.prev=null,n.next=this._drawFirst,this._drawFirst.prev=n,this._drawFirst=n,this._requestRedraw(t)))}});function Ui(t){return b.canvas?new Fi(t):null}var Vi=function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(t){return document.createElement("<lvml:"+t+' class="lvml">')}}catch(t){}return function(t){return document.createElement("<"+t+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}}(),zt={_initContainer:function(){this._container=P("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Wi.prototype._update.call(this),this.fire("update"))},_initPath:function(t){var e=t._container=Vi("shape");M(e,"leaflet-vml-shape "+(this.options.className||"")),e.coordsize="1 1",t._path=Vi("path"),e.appendChild(t._path),this._updateStyle(t),this._layers[h(t)]=t},_addPath:function(t){var e=t._container;this._container.appendChild(e),t.options.interactive&&t.addInteractiveTarget(e)},_removePath:function(t){var e=t._container;T(e),t.removeInteractiveTarget(e),delete this._layers[h(t)]},_updateStyle:function(t){var e=t._stroke,i=t._fill,n=t.options,o=t._container;o.stroked=!!n.stroke,o.filled=!!n.fill,n.stroke?(e=e||(t._stroke=Vi("stroke")),o.appendChild(e),e.weight=n.weight+"px",e.color=n.color,e.opacity=n.opacity,n.dashArray?e.dashStyle=d(n.dashArray)?n.dashArray.join(" "):n.dashArray.replace(/( *, *)/g," "):e.dashStyle="",e.endcap=n.lineCap.replace("butt","flat"),e.joinstyle=n.lineJoin):e&&(o.removeChild(e),t._stroke=null),n.fill?(i=i||(t._fill=Vi("fill")),o.appendChild(i),i.color=n.fillColor||n.color,i.opacity=n.fillOpacity):i&&(o.removeChild(i),t._fill=null)},_updateCircle:function(t){var e=t._point.round(),i=Math.round(t._radius),n=Math.round(t._radiusY||i);this._setPath(t,t._empty()?"M0 0":"AL "+e.x+","+e.y+" "+i+","+n+" 0,23592600")},_setPath:function(t,e){t._path.v=e},_bringToFront:function(t){fe(t._container)},_bringToBack:function(t){ge(t._container)}},qi=b.vml?Vi:ct,Gi=Wi.extend({_initContainer:function(){this._container=qi("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=qi("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){T(this._container),k(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){var t,e,i;this._map._animatingZoom&&this._bounds||(Wi.prototype._update.call(this),e=(t=this._bounds).getSize(),i=this._container,this._svgSize&&this._svgSize.equals(e)||(this._svgSize=e,i.setAttribute("width",e.x),i.setAttribute("height",e.y)),Z(i,t.min),i.setAttribute("viewBox",[t.min.x,t.min.y,e.x,e.y].join(" ")),this.fire("update"))},_initPath:function(t){var e=t._path=qi("path");t.options.className&&M(e,t.options.className),t.options.interactive&&M(e,"leaflet-interactive"),this._updateStyle(t),this._layers[h(t)]=t},_addPath:function(t){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(t._path),t.addInteractiveTarget(t._path)},_removePath:function(t){T(t._path),t.removeInteractiveTarget(t._path),delete this._layers[h(t)]},_updatePath:function(t){t._project(),t._update()},_updateStyle:function(t){var e=t._path,t=t.options;e&&(t.stroke?(e.setAttribute("stroke",t.color),e.setAttribute("stroke-opacity",t.opacity),e.setAttribute("stroke-width",t.weight),e.setAttribute("stroke-linecap",t.lineCap),e.setAttribute("stroke-linejoin",t.lineJoin),t.dashArray?e.setAttribute("stroke-dasharray",t.dashArray):e.removeAttribute("stroke-dasharray"),t.dashOffset?e.setAttribute("stroke-dashoffset",t.dashOffset):e.removeAttribute("stroke-dashoffset")):e.setAttribute("stroke","none"),t.fill?(e.setAttribute("fill",t.fillColor||t.color),e.setAttribute("fill-opacity",t.fillOpacity),e.setAttribute("fill-rule",t.fillRule||"evenodd")):e.setAttribute("fill","none"))},_updatePoly:function(t,e){this._setPath(t,dt(t._parts,e))},_updateCircle:function(t){var e=t._point,i=Math.max(Math.round(t._radius),1),n="a"+i+","+(Math.max(Math.round(t._radiusY),1)||i)+" 0 1,0 ",e=t._empty()?"M0 0":"M"+(e.x-i)+","+e.y+n+2*i+",0 "+n+2*-i+",0 ";this._setPath(t,e)},_setPath:function(t,e){t._path.setAttribute("d",e)},_bringToFront:function(t){fe(t._path)},_bringToBack:function(t){ge(t._path)}});function Ki(t){return b.svg||b.vml?new Gi(t):null}b.vml&&Gi.include(zt),A.include({getRenderer:function(t){t=(t=t.options.renderer||this._getPaneRenderer(t.options.pane)||this.options.renderer||this._renderer)||(this._renderer=this._createRenderer());return this.hasLayer(t)||this.addLayer(t),t},_getPaneRenderer:function(t){var e;return"overlayPane"!==t&&void 0!==t&&(void 0===(e=this._paneRenderers[t])&&(e=this._createRenderer({pane:t}),this._paneRenderers[t]=e),e)},_createRenderer:function(t){return this.options.preferCanvas&&Ui(t)||Ki(t)}});var Yi=xi.extend({initialize:function(t,e){xi.prototype.initialize.call(this,this._boundsToLatLngs(t),e)},setBounds:function(t){return this.setLatLngs(this._boundsToLatLngs(t))},_boundsToLatLngs:function(t){return[(t=g(t)).getSouthWest(),t.getNorthWest(),t.getNorthEast(),t.getSouthEast()]}});Gi.create=qi,Gi.pointsToPath=dt,wi.geometryToLayer=bi,wi.coordsToLatLng=Li,wi.coordsToLatLngs=Ti,wi.latLngToCoords=Mi,wi.latLngsToCoords=zi,wi.getFeature=Ci,wi.asFeature=Zi,A.mergeOptions({boxZoom:!0});var _t=n.extend({initialize:function(t){this._map=t,this._container=t._container,this._pane=t._panes.overlayPane,this._resetStateTimeout=0,t.on("unload",this._destroy,this)},addHooks:function(){S(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){k(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){T(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){0!==this._resetStateTimeout&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(t){if(!t.shiftKey||1!==t.which&&1!==t.button)return!1;this._clearDeferredResetState(),this._resetState(),re(),Le(),this._startPoint=this._map.mouseEventToContainerPoint(t),S(document,{contextmenu:Re,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(t){this._moved||(this._moved=!0,this._box=P("div","leaflet-zoom-box",this._container),M(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(t);var t=new f(this._point,this._startPoint),e=t.getSize();Z(this._box,t.min),this._box.style.width=e.x+"px",this._box.style.height=e.y+"px"},_finish:function(){this._moved&&(T(this._box),z(this._container,"leaflet-crosshair")),ae(),Te(),k(document,{contextmenu:Re,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(t){1!==t.which&&1!==t.button||(this._finish(),this._moved&&(this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(a(this._resetState,this),0),t=new s(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point)),this._map.fitBounds(t).fire("boxzoomend",{boxZoomBounds:t})))},_onKeyDown:function(t){27===t.keyCode&&(this._finish(),this._clearDeferredResetState(),this._resetState())}}),Ct=(A.addInitHook("addHandler","boxZoom",_t),A.mergeOptions({doubleClickZoom:!0}),n.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(t){var e=this._map,i=e.getZoom(),n=e.options.zoomDelta,i=t.originalEvent.shiftKey?i-n:i+n;"center"===e.options.doubleClickZoom?e.setZoom(i):e.setZoomAround(t.containerPoint,i)}})),Zt=(A.addInitHook("addHandler","doubleClickZoom",Ct),A.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0}),n.extend({addHooks:function(){var t;this._draggable||(t=this._map,this._draggable=new Xe(t._mapPane,t._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),t.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),t.on("zoomend",this._onZoomEnd,this),t.whenReady(this._onZoomEnd,this))),M(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){z(this._map._container,"leaflet-grab"),z(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var t,e=this._map;e._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity?(t=g(this._map.options.maxBounds),this._offsetLimit=_(this._map.latLngToContainerPoint(t.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(t.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))):this._offsetLimit=null,e.fire("movestart").fire("dragstart"),e.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(t){var e,i;this._map.options.inertia&&(e=this._lastTime=+new Date,i=this._lastPos=this._draggable._absPos||this._draggable._newPos,this._positions.push(i),this._times.push(e),this._prunePositions(e)),this._map.fire("move",t).fire("drag",t)},_prunePositions:function(t){for(;1<this._positions.length&&50<t-this._times[0];)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var t=this._map.getSize().divideBy(2),e=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=e.subtract(t).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(t,e){return t-(t-e)*this._viscosity},_onPreDragLimit:function(){var t,e;this._viscosity&&this._offsetLimit&&(t=this._draggable._newPos.subtract(this._draggable._startPos),e=this._offsetLimit,t.x<e.min.x&&(t.x=this._viscousLimit(t.x,e.min.x)),t.y<e.min.y&&(t.y=this._viscousLimit(t.y,e.min.y)),t.x>e.max.x&&(t.x=this._viscousLimit(t.x,e.max.x)),t.y>e.max.y&&(t.y=this._viscousLimit(t.y,e.max.y)),this._draggable._newPos=this._draggable._startPos.add(t))},_onPreDragWrap:function(){var t=this._worldWidth,e=Math.round(t/2),i=this._initialWorldOffset,n=this._draggable._newPos.x,o=(n-e+i)%t+e-i,n=(n+e+i)%t-e-i,t=Math.abs(o+i)<Math.abs(n+i)?o:n;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=t},_onDragEnd:function(t){var e,i,n,o,s=this._map,r=s.options,a=!r.inertia||t.noInertia||this._times.length<2;s.fire("dragend",t),!a&&(this._prunePositions(+new Date),t=this._lastPos.subtract(this._positions[0]),a=(this._lastTime-this._times[0])/1e3,e=r.easeLinearity,a=(t=t.multiplyBy(e/a)).distanceTo([0,0]),i=Math.min(r.inertiaMaxSpeed,a),t=t.multiplyBy(i/a),n=i/(r.inertiaDeceleration*e),(o=t.multiplyBy(-n/2).round()).x||o.y)?(o=s._limitOffset(o,s.options.maxBounds),x(function(){s.panBy(o,{duration:n,easeLinearity:e,noMoveStart:!0,animate:!0})})):s.fire("moveend")}})),St=(A.addInitHook("addHandler","dragging",Zt),A.mergeOptions({keyboard:!0,keyboardPanDelta:80}),n.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(t){this._map=t,this._setPanDelta(t.options.keyboardPanDelta),this._setZoomDelta(t.options.zoomDelta)},addHooks:function(){var t=this._map._container;t.tabIndex<=0&&(t.tabIndex="0"),S(t,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),k(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){var t,e,i;this._focused||(i=document.body,t=document.documentElement,e=i.scrollTop||t.scrollTop,i=i.scrollLeft||t.scrollLeft,this._map._container.focus(),window.scrollTo(i,e))},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(t){for(var e=this._panKeys={},i=this.keyCodes,n=0,o=i.left.length;n<o;n++)e[i.left[n]]=[-1*t,0];for(n=0,o=i.right.length;n<o;n++)e[i.right[n]]=[t,0];for(n=0,o=i.down.length;n<o;n++)e[i.down[n]]=[0,t];for(n=0,o=i.up.length;n<o;n++)e[i.up[n]]=[0,-1*t]},_setZoomDelta:function(t){for(var e=this._zoomKeys={},i=this.keyCodes,n=0,o=i.zoomIn.length;n<o;n++)e[i.zoomIn[n]]=t;for(n=0,o=i.zoomOut.length;n<o;n++)e[i.zoomOut[n]]=-t},_addHooks:function(){S(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){k(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(t){if(!(t.altKey||t.ctrlKey||t.metaKey)){var e,i,n=t.keyCode,o=this._map;if(n in this._panKeys)o._panAnim&&o._panAnim._inProgress||(i=this._panKeys[n],t.shiftKey&&(i=m(i).multiplyBy(3)),o.options.maxBounds&&(i=o._limitOffset(m(i),o.options.maxBounds)),o.options.worldCopyJump?(e=o.wrapLatLng(o.unproject(o.project(o.getCenter()).add(i))),o.panTo(e)):o.panBy(i));else if(n in this._zoomKeys)o.setZoom(o.getZoom()+(t.shiftKey?3:1)*this._zoomKeys[n]);else{if(27!==n||!o._popup||!o._popup.options.closeOnEscapeKey)return;o.closePopup()}Re(t)}}})),Et=(A.addInitHook("addHandler","keyboard",St),A.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60}),n.extend({addHooks:function(){S(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){k(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(t){var e=He(t),i=this._map.options.wheelDebounceTime,e=(this._delta+=e,this._lastMousePos=this._map.mouseEventToContainerPoint(t),this._startTime||(this._startTime=+new Date),Math.max(i-(+new Date-this._startTime),0));clearTimeout(this._timer),this._timer=setTimeout(a(this._performZoom,this),e),Re(t)},_performZoom:function(){var t=this._map,e=t.getZoom(),i=this._map.options.zoomSnap||0,n=(t._stop(),this._delta/(4*this._map.options.wheelPxPerZoomLevel)),n=4*Math.log(2/(1+Math.exp(-Math.abs(n))))/Math.LN2,i=i?Math.ceil(n/i)*i:n,n=t._limitZoom(e+(0<this._delta?i:-i))-e;this._delta=0,this._startTime=null,n&&("center"===t.options.scrollWheelZoom?t.setZoom(e+n):t.setZoomAround(this._lastMousePos,e+n))}})),kt=(A.addInitHook("addHandler","scrollWheelZoom",Et),A.mergeOptions({tapHold:b.touchNative&&b.safari&&b.mobile,tapTolerance:15}),n.extend({addHooks:function(){S(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){k(this._map._container,"touchstart",this._onDown,this)},_onDown:function(t){var e;clearTimeout(this._holdTimeout),1===t.touches.length&&(e=t.touches[0],this._startPos=this._newPos=new p(e.clientX,e.clientY),this._holdTimeout=setTimeout(a(function(){this._cancel(),this._isTapValid()&&(S(document,"touchend",O),S(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",e))},this),600),S(document,"touchend touchcancel contextmenu",this._cancel,this),S(document,"touchmove",this._onMove,this))},_cancelClickPrevent:function t(){k(document,"touchend",O),k(document,"touchend touchcancel",t)},_cancel:function(){clearTimeout(this._holdTimeout),k(document,"touchend touchcancel contextmenu",this._cancel,this),k(document,"touchmove",this._onMove,this)},_onMove:function(t){t=t.touches[0];this._newPos=new p(t.clientX,t.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(t,e){t=new MouseEvent(t,{bubbles:!0,cancelable:!0,view:window,screenX:e.screenX,screenY:e.screenY,clientX:e.clientX,clientY:e.clientY});t._simulated=!0,e.target.dispatchEvent(t)}})),Ot=(A.addInitHook("addHandler","tapHold",kt),A.mergeOptions({touchZoom:b.touch,bounceAtZoomLimits:!0}),n.extend({addHooks:function(){M(this._map._container,"leaflet-touch-zoom"),S(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){z(this._map._container,"leaflet-touch-zoom"),k(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(t){var e,i,n=this._map;!t.touches||2!==t.touches.length||n._animatingZoom||this._zooming||(e=n.mouseEventToContainerPoint(t.touches[0]),i=n.mouseEventToContainerPoint(t.touches[1]),this._centerPoint=n.getSize()._divideBy(2),this._startLatLng=n.containerPointToLatLng(this._centerPoint),"center"!==n.options.touchZoom&&(this._pinchStartLatLng=n.containerPointToLatLng(e.add(i)._divideBy(2))),this._startDist=e.distanceTo(i),this._startZoom=n.getZoom(),this._moved=!1,this._zooming=!0,n._stop(),S(document,"touchmove",this._onTouchMove,this),S(document,"touchend touchcancel",this._onTouchEnd,this),O(t))},_onTouchMove:function(t){if(t.touches&&2===t.touches.length&&this._zooming){var e=this._map,i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]),o=i.distanceTo(n)/this._startDist;if(this._zoom=e.getScaleZoom(o,this._startZoom),!e.options.bounceAtZoomLimits&&(this._zoom<e.getMinZoom()&&o<1||this._zoom>e.getMaxZoom()&&1<o)&&(this._zoom=e._limitZoom(this._zoom)),"center"===e.options.touchZoom){if(this._center=this._startLatLng,1==o)return}else{i=i._add(n)._divideBy(2)._subtract(this._centerPoint);if(1==o&&0===i.x&&0===i.y)return;this._center=e.unproject(e.project(this._pinchStartLatLng,this._zoom).subtract(i),this._zoom)}this._moved||(e._moveStart(!0,!1),this._moved=!0),r(this._animRequest);n=a(e._move,e,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=x(n,this,!0),O(t)}},_onTouchEnd:function(){this._moved&&this._zooming?(this._zooming=!1,r(this._animRequest),k(document,"touchmove",this._onTouchMove,this),k(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))):this._zooming=!1}})),Xi=(A.addInitHook("addHandler","touchZoom",Ot),A.BoxZoom=_t,A.DoubleClickZoom=Ct,A.Drag=Zt,A.Keyboard=St,A.ScrollWheelZoom=Et,A.TapHold=kt,A.TouchZoom=Ot,t.Bounds=f,t.Browser=b,t.CRS=ot,t.Canvas=Fi,t.Circle=vi,t.CircleMarker=gi,t.Class=et,t.Control=B,t.DivIcon=Ri,t.DivOverlay=Ai,t.DomEvent=mt,t.DomUtil=pt,t.Draggable=Xe,t.Evented=it,t.FeatureGroup=ci,t.GeoJSON=wi,t.GridLayer=Ni,t.Handler=n,t.Icon=di,t.ImageOverlay=Ei,t.LatLng=v,t.LatLngBounds=s,t.Layer=o,t.LayerGroup=ui,t.LineUtil=vt,t.Map=A,t.Marker=mi,t.Mixin=ft,t.Path=fi,t.Point=p,t.PolyUtil=gt,t.Polygon=xi,t.Polyline=yi,t.Popup=Bi,t.PosAnimation=Fe,t.Projection=wt,t.Rectangle=Yi,t.Renderer=Wi,t.SVG=Gi,t.SVGOverlay=Oi,t.TileLayer=Di,t.Tooltip=Ii,t.Transformation=at,t.Util=tt,t.VideoOverlay=ki,t.bind=a,t.bounds=_,t.canvas=Ui,t.circle=function(t,e,i){return new vi(t,e,i)},t.circleMarker=function(t,e){return new gi(t,e)},t.control=Ue,t.divIcon=function(t){return new Ri(t)},t.extend=l,t.featureGroup=function(t,e){return new ci(t,e)},t.geoJSON=Si,t.geoJson=Mt,t.gridLayer=function(t){return new Ni(t)},t.icon=function(t){return new di(t)},t.imageOverlay=function(t,e,i){return new Ei(t,e,i)},t.latLng=w,t.latLngBounds=g,t.layerGroup=function(t,e){return new ui(t,e)},t.map=function(t,e){return new A(t,e)},t.marker=function(t,e){return new mi(t,e)},t.point=m,t.polygon=function(t,e){return new xi(t,e)},t.polyline=function(t,e){return new yi(t,e)},t.popup=function(t,e){return new Bi(t,e)},t.rectangle=function(t,e){return new Yi(t,e)},t.setOptions=c,t.stamp=h,t.svg=Ki,t.svgOverlay=function(t,e,i){return new Oi(t,e,i)},t.tileLayer=ji,t.tooltip=function(t,e){return new Ii(t,e)},t.transformation=ht,t.version="1.9.4",t.videoOverlay=function(t,e,i){return new ki(t,e,i)},window.L);t.noConflict=function(){return window.L=Xi,this},window.L=t});
;
/* Linha ✓ — as cores e os desenhos do mapa (estilo do MapLibre), de dia e à noite. Os dados vêm de tools/build_blocos.py:
   a (áreas), g (água), r (rios), b (prédios), s (ruas), n (nomes de rua), p (lugares), l (bairros, cidades e lagos).
   As camadas v… são do app: trajeto, caminho a pé, pontos e plataformas (mapa.gl.js). */
(function (root) {
'use strict';
const T = {
  dia: { terra: '#f5f3ee', v: '#d3ecca', m: '#bfe2b7', s: '#f1e6c4', r: '#d3ecca', e: '#efe9f6', h: '#fde8e8', i: '#efece6', q: '#b9e3b0', t: '#dfe6fa', agua: '#9bd3ef', aguaT: '#2f7fae', predio: '#eae5da', predioL: '#ddd6c8',
    casca: '#dcd6c9', casca3: '#ecd28a', casca2: '#e6bd55', casca1: '#dd9f45', rua: '#ffffff', rua3: '#fff0b8', rua2: '#ffe08c', rua1: '#ffcf70', perto: ['#fff1d2', '#fff4dc', '#fff8ea', '#e9d9b4'], tunel: '#efeadf', pe: '#c9bfa8', trilho: '#b9b3a6',
    tx: '#59606b', txP: '#574618', halo: '#ffffff', bairro: '#5d6675', cidade: '#2b3342', lugar: '#4c5a66', verde: '#3d7a4a', saude: '#b8403a' },
  noite: { terra: '#1b2230', v: '#1e322f', m: '#1d3a33', s: '#2c2e33', r: '#1e322f', e: '#232a3a', h: '#2c2835', i: '#212938', q: '#22413a', t: '#2c3650', agua: '#122a43', aguaT: '#6f9cc4', predio: '#232b3b', predioL: '#2b3447',
    casca: '#141a26', casca3: '#141a26', casca2: '#141a26', casca1: '#141a26', rua: '#333d50', rua3: '#465268', rua2: '#56637c', rua1: '#64718c', perto: ['#434f66', '#3f4a60', '#3b465b', '#141a26'], tunel: '#28313f', pe: '#3a4559', trilho: '#3b4558',
    tx: '#aeb8c8', txP: '#dfe5ee', halo: '#1b2230', bairro: '#93a0b5', cidade: '#dfe5ee', lugar: '#93a0b5', verde: '#7fb096', saude: '#e29a95' }
};
// largura das ruas em pontos da tela, por classe (1 rodovia … 6 acesso), nos zooms do MapLibre (um a menos que os do app)
const Z = [8, 10, 12, 13, 14, 15, 16, 17, 18, 20];
const W = { 1: [1, 1.8, 2.8, 4, 7, 11.5, 19, 32, 60, 210], 2: [.7, 1.5, 2.4, 3.6, 6.6, 11, 18.5, 31, 58, 200], 3: [0, .9, 1.8, 2.8, 5.4, 9.6, 16.5, 28, 52, 180], 4: [0, 0, 1.2, 2.1, 4.6, 8.4, 14.5, 25, 46, 160], 5: [0, 0, .5, 1, 2.7, 5.4, 10, 18, 34, 120], 6: [0, 0, 0, 0, .7, 1.9, 4.6, 8.5, 17, 60] };
const K = ['get', 'k'], por = (f, d) => ['match', K, 1, f(1), 2, f(2), 3, f(3), 4, f(4), 5, f(5), d == null ? f(6) : d];
const larg = borda => ['interpolate', ['exponential', 1.55], ['zoom'], ...Z.flatMap((z, i) => [z, por(k => { const w = W[k][i]; return w && borda ? +(w + (k < 4 ? 1.7 : 1.4) * (1 + Math.max(0, Math.min(1, (z - 14) / 4)))).toFixed(2) : w; })])];
const li = (...a) => ['interpolate', ['linear'], ['zoom'], ...a], ex = (...a) => ['interpolate', ['exponential', 1.55], ['zoom'], ...a];
const eh = (...k) => ['match', K, k, true, false], F = p => ['Overpass ' + p];
const VAZIO = { type: 'FeatureCollection', features: [] };
function estilo(tom, dados) {
  const t = T[tom], L = [], J = { 'line-cap': 'round', 'line-join': 'round' };
  const add = (id, type, sl, x) => L.push(Object.assign({ id, type }, sl ? { source: 'm', 'source-layer': sl } : {}, x));
  const meu = (id, type, source, x) => L.push(Object.assign({ id, type, source }, x));
  add('terra', 'background', null, { paint: { 'background-color': t.terra } });
  add('area', 'fill', 'a', { filter: ['match', K, ['q'], false, true], paint: { 'fill-antialias': false, 'fill-color': ['match', K, 'v', t.v, 'm', t.m, 's', t.s, 'r', t.r, 'e', t.e, 'h', t.h, 't', t.t, t.i], 'fill-opacity': ['match', K, 'r', .5, 1] } });
  add('quadra', 'fill', 'a', { minzoom: 14.5, filter: eh('q'), paint: { 'fill-color': t.q } });
  add('rio', 'line', 'r', { layout: J, paint: { 'line-color': t.agua, 'line-width': ex(8, ['match', K, 1, 1, 0], 12, ['match', K, 1, 2, .6], 14, ['match', K, 1, 4, 1.4], 18, ['match', K, 1, 22, 7]) } });
  add('agua', 'fill', 'g', { filter: ['!', ['has', 'k']], paint: { 'fill-color': t.agua } });
  add('predio', 'fill', 'b', { minzoom: 14, paint: { 'fill-color': t.predio, 'fill-outline-color': t.predioL, 'fill-opacity': li(14, 0, 14.8, 1) } });
  const R = f => ['all', ['<', K, 7], f];
  add('tunel', 'line', 's', { filter: R(['has', 't']), layout: J, paint: { 'line-color': t.tunel, 'line-width': larg() } });
  add('pe', 'line', 's', { minzoom: 15.4, filter: eh(7), layout: J, paint: { 'line-color': t.pe, 'line-width': ex(15, 1, 18, 3), 'line-dasharray': [1.6, 1.8] } });
  // a borda de todas as ruas primeiro, e o meio por cima: os cruzamentos ficam abertos. As maiores por último
  add('borda', 'line', 's', { minzoom: 10, filter: R(['!', ['has', 't']]), layout: Object.assign({ 'line-sort-key': ['-', K] }, J), paint: { 'line-color': li(16, por(k => t[k < 4 ? 'casca' + k : 'casca']), 18, por(k => k < 4 ? t.perto[3] : t.casca)), 'line-width': larg(1) } });
  add('rua', 'line', 's', { filter: R(['!', ['has', 't']]), layout: Object.assign({ 'line-sort-key': ['-', K] }, J), paint: { 'line-color': li(16, por(k => t[k < 4 ? 'rua' + k : 'rua']), 18, por(k => k < 4 ? t.perto[k - 1] : t.rua)), 'line-width': larg() } }); // de muito perto a rua ocupa a tela: a cor clareia
  add('trilho', 'line', 's', { filter: eh(8), paint: { 'line-color': t.trilho, 'line-width': ex(13, .8, 18, 4) } });
  // ---------- desenhos do app, por baixo dos nomes ----------
  meu('v-area', 'fill', 'va', { paint: { 'fill-color': ['get', 'c'], 'fill-opacity': ['get', 'o'] } });
  meu('v-linha', 'line', 'vl', { filter: ['!', ['has', 'd']], layout: Object.assign({ 'line-sort-key': ['get', 'i'] }, J), paint: { 'line-color': ['get', 'c'], 'line-width': ['get', 'w'], 'line-opacity': ['get', 'o'] } });
  // o caminho a pé é uma fila de bolinhas: um tracejado de linha ficaria achatado entre um zoom e outro
  meu('v-passo', 'symbol', 'vl', { filter: ['has', 'd'], layout: { 'symbol-placement': 'line', 'symbol-spacing': 9, 'icon-image': 'passo', 'icon-size': ['/', ['get', 'w'], 6], 'icon-allow-overlap': true, 'icon-ignore-placement': true, 'icon-padding': 0 }, paint: { 'icon-color': ['get', 'c'], 'icon-opacity': ['get', 'o'] } });
  meu('v-bola', 'circle', 'vc', { paint: { 'circle-radius': ['get', 'r'], 'circle-color': ['get', 'c'], 'circle-stroke-color': ['get', 's'], 'circle-stroke-width': ['get', 'w'] } });
  // ---------- nomes ----------
  const nome = (id, k, min, sz, cor, p, sp) => add(id, 'symbol', 'n', { minzoom: min, filter: eh(...k), layout: { 'symbol-placement': 'line', 'text-field': ['get', 'n'], 'text-font': F(p), 'text-size': sz, 'symbol-spacing': sp, 'text-max-angle': 32, 'text-padding': 3 }, paint: { 'text-color': cor, 'text-halo-color': t.halo, 'text-halo-width': 1.5 } });
  nome('n3', [5, 6], 14.6, li(14.6, 10.5, 16, 12.5, 18, 15), t.tx, 'Medium', 300);
  nome('n2', [4], 13.6, li(13.6, 10.5, 16, 13, 18, 16), t.tx, 'Medium', 300);
  nome('n1', [1, 2, 3], 12.2, li(12.2, 10.5, 14, 12, 16, 14, 18, 17), t.txP, 'SemiBold', 340);
  const texto = (n, sz, w, x) => Object.assign({ 'text-field': ['get', 'n'], 'text-font': F(n), 'text-size': sz, 'text-max-width': w }, x), tinta = (c, h, w) => ({ 'text-color': c, 'text-halo-color': h || t.halo, 'text-halo-width': w || 1.6 });
  add('lago', 'symbol', 'l', { minzoom: 14.5, filter: eh(4), layout: texto('Italic', 12, 6, { 'text-padding': 46 }), paint: tinta(t.aguaT, t.agua, 1) });
  add('lugar', 'symbol', 'p', { minzoom: 14.6, filter: ['<=', ['get', 'q'], ['step', ['zoom'], 6, 15.5, 14, 16.5, 40, 17.5, 200]], layout: texto('Medium', li(14.6, 10.5, 17, 12.5), 8, { 'icon-image': ['concat', 'p-', K], 'icon-padding': 2, 'text-padding': 6, 'symbol-sort-key': ['get', 'q'], 'text-variable-anchor': ['top', 'bottom', 'left', 'right'], 'text-radial-offset': tom === 'dia' ? .85 : .6, 'text-justify': 'auto' }), paint: tinta(['match', K, 'v', t.verde, 'h', t.saude, t.lugar], null, 1.4) });
  add('bairro', 'symbol', 'l', { minzoom: 12, maxzoom: 16.2, filter: eh(3), layout: texto('SemiBold', li(12, 11, 15, 15), 7, { 'text-padding': 14, 'symbol-sort-key': ['get', 'q'] }), paint: tinta(t.bairro) });
  add('cidade', 'symbol', 'l', { maxzoom: 13.5, filter: eh(1, 2), layout: texto('SemiBold', li(8, ['match', K, 1, 12, 10], 12, ['match', K, 1, 18, 13]), 8, { 'symbol-sort-key': ['get', 'q'] }), paint: tinta(t.cidade) });
  // por último, e por isso com a preferência: as caixas vazias do que o app põe por cima (alfinetes e etiquetas)
  meu('v-ocupa', 'symbol', 'vo', { layout: { 'icon-image': ['get', 'i'], 'icon-offset': ['array', 'number', 2, ['get', 'o']], 'icon-allow-overlap': true, 'icon-padding': 1 } });
  const D = dados || {};
  return { version: 8, glyphs: 'lc://f/{fontstack}/{range}', sources: { m: { type: 'vector', tiles: ['lc://{z}/{x}/{y}'], minzoom: 7, maxzoom: 14 }, va: { type: 'geojson', data: D.va || VAZIO }, vl: { type: 'geojson', data: D.vl || VAZIO, tolerance: .3 }, vc: { type: 'geojson', data: D.vc || VAZIO }, vo: { type: 'geojson', data: VAZIO } }, layers: L };
}
// os desenhos dos lugares: de dia, bolinha colorida com o símbolo em branco; à noite, só um ponto. Medidas em uma caixa de 20 x 20
const P2 = d => new Path2D(d);
const LUGAR = {
  h: ['#d9483f', c => { c.fillRect(8.8, 6, 2.4, 8); c.fillRect(6, 8.8, 8, 2.4); }],
  v: ['#3f9a57', c => { c.fill(P2('M10 4.6l3.7 5.1h-2l2.5 3.1H5.8l2.5-3.1h-2z')); c.fillRect(9.2, 12, 1.6, 3.2); }],
  e: ['#7a6bc4', c => { c.fill(P2('M10 6l5.2 2.6L10 11.2 4.8 8.6z')); c.lineWidth = 1.4; c.stroke(P2('M7 10.4v2.4c1.8 1.3 4.2 1.3 6 0v-2.4')); }],
  c: ['#d2862b', c => { c.fill(P2('M6 8.2h8l-.7 5.9H6.7z')); c.lineWidth = 1.3; c.stroke(P2('M8 8.7V7.4a2 2 0 0 1 4 0v1.3')); }],
  l: ['#7b8696', c => { c.beginPath(); c.arc(10, 10, 2.7, 0, 7); c.fill(); }]
};
function desenhos(tom) { // { nome: [ImageData, em campo de distância?] }, com 3 pontos por ponto da tela
  const o = {}, x = 3, dia = tom === 'dia', n = dia ? 20 : 9;
  for (const k in LUGAR) {
    const v = document.createElement('canvas'); v.width = v.height = n * x; const c = v.getContext('2d'); c.scale(x, x);
    c.beginPath(); c.arc(n / 2, n / 2, dia ? 8.6 : 2.4, 0, 7); c.fillStyle = dia ? LUGAR[k][0] : T[tom].lugar; c.fill(); c.lineWidth = 1.3; c.strokeStyle = T[tom].halo; c.stroke();
    if (dia) { c.fillStyle = c.strokeStyle = '#ffffff'; LUGAR[k][1](c); }
    o['p-' + k] = [c.getImageData(0, 0, n * x, n * x)];
  }
  // a bolinha do caminho a pé, de 6 pontos: guarda a distância até a borda, para poder ter qualquer cor
  const b = new ImageData(36, 36); for (let i = 0; i < 1296; i++) { const d = Math.hypot(i % 36 - 17.5, (i / 36 | 0) - 17.5) - 9; b.data.set([255, 255, 255, Math.max(0, Math.min(255, 255 - 255 * (d / 8 + .25)))], i * 4); }
  o.passo = [b, true];
  return o;
}
root.LCESTILO = { estilo, desenhos, T };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Linha ✓ — o mapa desenhado pela placa de vídeo (MapLibre), com os mesmos comandos do Leaflet que as telas usam.
   As telas (app.js) não sabem qual dos dois está por baixo: onde não há placa de vídeo, ou onde este já falhou, vale o Leaflet com o
   mapa de base.js. O zoom daqui para fora é o do Leaflet: um a mais que o do MapLibre.
   A biblioteca tem 1 MB, e lê-la antes de tudo atrasaria a primeira tela. Por isso o mapa responde aos comandos desde o começo, com
   as contas feitas aqui (centro e zoom), e o MapLibre entra logo depois que o cartão aparece. */
(function (root) {
'use strict';
const L0 = root.L, ES = root.LCESTILO; let GL = null;
const guarda = { get(k) { try { return localStorage.getItem('lc2.' + k); } catch (e) { return null; } }, set(k, v) { try { if (v == null) localStorage.removeItem('lc2.' + k); else localStorage.setItem('lc2.' + k, v); } catch (e) { /* sem espaço */ } } };
// Aparelho sem placa de vídeo (ou com ela desligada) desenharia tudo no processador: pior que o mapa antigo. E, se abrir o mapa
// derrubou o app duas vezes seguidas, os três dias seguintes vêm com o antigo. "mapa" guarda quantas aberturas não chegaram ao fim, e quando
const quedas = () => { const [n, t] = String(guarda.get('mapa') || '').split(' '); return Date.now() - (+t || 0) < 2592e5 ? +n || 0 : 0; };
function ok() {
  if (!ES || !L0) return false;
  if (root.LCGLFORCA != null) return !!root.LCGLFORCA;
  if (quedas() >= 2) return false;
  try {
    const c = document.createElement('canvas'), o = { failIfMajorPerformanceCaveat: true }, g = c.getContext('webgl2', o) || c.getContext('webgl', o); if (!g) return false;
    const i = g.getExtension('WEBGL_debug_renderer_info'), n = i ? String(g.getParameter(i.UNMASKED_RENDERER_WEBGL)) : '', x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext();
    return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(n); // placa imitada pelo processador não serve
  } catch (e) { return false; }
}

// ---------- blocos e letras ----------
// pega: nome do bloco ou da letra → Promise de Uint8Array, ou null quando não existe
let pega = null;
function pacote(buf) { // mapa.bin (tools/build_blocos.py)
  const v = new DataView(buf), n = v.getUint32(4), I = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, n))), d0 = 8 + n;
  if (v.getUint32(0) !== 0x4c434d31) throw new Error('mapa.bin'); // "LCM1"
  return k => { const r = I[k]; return r ? new Uint8Array(buf, d0 + r[0], r[1]) : null; };
}
const VAZIO = new ArrayBuffer(0);
const liga = f => { pega = f; };
const le = f => new Promise((ok, no) => { const x = new XMLHttpRequest(), ruim = () => no(new Error(f)); x.open('GET', f); x.responseType = 'arraybuffer'; x.onload = () => { try { ok(pacote(x.response)); } catch (e) { ruim(); } }; x.onerror = ruim; x.send(); });
const script = f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = f; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
// No app do celular o mapa e a biblioteca já vêm dentro dele: a leitura dos dois começa agora, em paralelo com o resto da abertura
const LIB = 'vendor/maplibre-gl.js', local = root.location && root.location.protocol === 'file:' && root.LCGLFORCA !== false && quedas() < 2, cedo = local ? le('mapa.bin') : null;
if (cedo) cedo.catch(() => { /* quem usa avisa (app.js) */ });
const lib = local ? script(LIB).then(() => { if (root.maplibregl) root.maplibregl.prewarm(); }, () => { /* carrega tenta de novo */ }) : null;
async function carrega() {
  if (lib) await lib;
  for (let i = 0; !root.maplibregl; i++) try { await script(root.LCGL.lib); break; } catch (e) { if (i > 3) throw new Error('rede'); await new Promise(ok => setTimeout(ok, 1500 * 2 ** i)); } // sem internet, no site
  if (!GL) { GL = root.maplibregl; GL.addProtocol('lc', async q => { const b = await pega(decodeURIComponent(q.url.slice(5))); return { data: b ? b.slice().buffer : VAZIO }; }); }
}
const quadro = () => new Promise(ok => { const t = setTimeout(ok, 200); requestAnimationFrame(() => setTimeout(() => { clearTimeout(t); ok(); }, 0)); }); // depois do próximo desenho da tela

// ---------- o mapa ----------
const pt = (x, y) => L0.point(x, y), CRS = () => L0.CRS.EPSG3857, ll = a => L0.latLng(a), r4 = z => Math.round(z * 1e4) / 1e4;
class Mapa {
  constructor(id, o) {
    this.o = o; this.el = document.getElementById(id); this.ev = {}; this.V = { va: new Map(), vl: new Map(), vc: new Map(), vo: new Map() }; this.M = new Set(); this.suja = new Set(); this.tom = 'dia'; this.z0 = null;
    this.c = null; this.z = 12; // onde o mapa está enquanto o MapLibre não entra
    this.cx = document.createElement('div'); this.cx.className = 'gl-marcas'; this.el.appendChild(this.cx);
  }
  // chamado na primeira posição: antes disso não há o que mostrar
  async abre() {
    await quadro();
    // navegador velho não entende a biblioteca: fica com o mapa antigo por dois meses
    try { await carrega(); } catch (e) { if (e.message === 'rede') this.diz('falhou'); else this.reserva(Date.now() + 5e9); return; }
    const antes = guarda.get('mapa'); let abrindo = root.LCGLFORCA == null; if (abrindo) guarda.set('mapa', (quedas() + 1) + ' ' + Date.now());
    const abriu = v => { if (abrindo) { abrindo = false; guarda.set('mapa', v); } };
    document.addEventListener('visibilitychange', () => { if (document.hidden) abriu(antes); }); // a pessoa saiu antes de o mapa aparecer: não foi queda
    this.cx.remove(); let g; // a biblioteca quer a caixa do mapa vazia
    try { g = new GL.Map({ container: this.el, style: ES.estilo(this.tom), center: [this.c.lng, this.c.lat], zoom: this.z - 1, minZoom: Math.max(7, this.o.minZoom - 1), maxZoom: this.o.maxZoom - 1, attributionControl: false, fadeDuration: 120, dragRotate: false, pitchWithRotate: false, touchPitch: false, maxPitch: 0,
      renderWorldCopies: false, refreshExpiredTiles: false, validateStyle: false, localIdeographFontFamily: false, pixelRatio: Math.min(2.5, root.devicePixelRatio || 1), maxTileCacheZoomLevels: 3 }); } catch (e) { abrindo = false; this.reserva(Date.now()); return; } // não abriu mesmo com a placa respondendo
    this.g = g; this.z0 = this.z;
    g.touchZoomRotate.disableRotation(); if (g.keyboard) g.keyboard.disableRotation();
    g.getCanvasContainer().appendChild(this.cx);
    g.on('error', e => { if (root.console && e && e.error && !/lc:/.test(String(e.error.message))) console.warn('mapa', e.error.message); });
    g.on('styleimagemissing', e => { const [t, w, h] = e.id.split('-'); if (t === 'o') { g.addImage(e.id, { width: +w, height: +h, data: new Uint8Array(w * h * 4) }); return; } // o: caixa vazia (ocupa)
      const d = ES.desenhos(this.tom); for (const k in d) if (!g.hasImage(k)) g.addImage(k, d[k][0], { pixelRatio: 3, sdf: !!d[k][1] }); if (!g.hasImage(e.id)) g.addImage(e.id, new ImageData(1, 1)); });
    g.once('render', () => setTimeout(() => abriu(null), 900)); // desenhou e continua de pé
    if (this.foto) { g.getCanvas().style.opacity = 0; g.on('zoomstart', e => { if (e.originalEvent) this.mostra(); }); g.on('dragstart', () => this.mostra()); setTimeout(() => this.mostra(), 5000); }
    g.on('idle', () => { this.calmo = true; if (this.avisa) this.avisa(); this.mostra(); this.guardaFoto(); });
    g.on('style.load', () => { this.pronto = true; for (const k in this.V) this.suja.add(k); this.passa(); });
    g.on('move', () => this.marcas()); g.on('resize', () => { this.marcas(); this.diz('resize'); });
    g.on('moveend', () => { this.marcas(true); const z = this.getZoom(), mudou = z !== this.z0; this.z0 = z; if (mudou) this.diz('zoomend'); this.diz('moveend'); });
    g.on('dragstart', e => { if (e.originalEvent) this.diz('dragstart'); });
    g.on('click', e => this.toque(e));
    // O Android tira a placa do app quando ele fica atrás dos outros. Enquanto não devolve, não há estilo para mudar; e, se as cores
    // trocaram nesse tempo (o celular ficou escuro à noite), a biblioteca voltaria com as antigas
    g.on('webglcontextlost', () => { this.pronto = false; this.sem = this.tom; });
    g.on('webglcontextrestored', () => { const t = this.sem; this.sem = ''; if (t !== this.tom) this.veste(); });
    this.marcas(true);
  }
  // troca para o mapa antigo: anota que este caiu e recarrega (ok, lá em cima, faz o resto)
  reserva(quando) { if (root.LCGLFORCA != null) throw new Error('o MapLibre não abriu'); guarda.set('mapa', '2 ' + quando); if (quedas() >= 2) root.location.reload(); }
  // quando as ruas já estão na tela, ou depois de ms: a hora boa para ler os arquivos grandes
  quieto(ms) { return new Promise(ok => { if (this.calmo) return ok(); const t = setTimeout(ok, ms); this.avisa = () => { clearTimeout(t); ok(); }; }); }
  // ---------- a foto da tela inicial ----------
  // A placa leva um ou dois segundos para desenhar pela primeira vez. A tela inicial fica guardada como foto, no aparelho; se da próxima
  // vez o app abrir no mesmo lugar, do mesmo tamanho e com as mesmas cores, ela já aparece e o mapa de verdade entra por cima
  cam() { const c = this.getCenter(), s = this.getSize(); return [c.lat.toFixed(5), c.lng.toFixed(5), this.getZoom().toFixed(2), s.x, s.y, this.tom].join(); }
  casa() { // a tela inicial acabou de posicionar o mapa
    const nota = () => { this.k = this.cam(); }; if (this.g && this.g.isMoving()) { this.g.once('moveend', nota); return; }
    nota(); if (this.g) return; let f = null; try { f = JSON.parse(guarda.get('foto')); } catch (e) { /* estragada: não vale */ }
    if (f && f.k === this.k && Date.now() - f.em < 6048e5) { this.foto = true; this.el.style.background = `url(${f.u}) 0 0/100% 100%`; }
  }
  // o mapa de verdade está pronto, ou a pessoa foi para outro lugar antes disso: a foto sai
  mostra() { if (!this.foto) return; this.foto = false; if (!this.g) { this.el.style.background = ''; return; } const c = this.g.getCanvas().style; c.transition = 'opacity .16s'; c.opacity = 1; setTimeout(() => { this.el.style.background = ''; }, 400); }
  guardaFoto() {
    clearTimeout(this.fT); if (!this.k) return;
    this.fT = setTimeout(() => {
      const k = this.k; if (document.hidden || k !== this.cam()) return;
      try { const f = JSON.parse(guarda.get('foto')); if (f && f.k === k && Date.now() - f.em < 2592e5) return; } catch (e) { /* tira outra */ }
      this.g.once('render', () => {
        if (k !== this.cam()) return; // andou nesse meio tempo
        try { const c = this.g.getCanvas(), e = Math.min(1, 720 / c.width), q = document.createElement('canvas'); q.width = Math.round(c.width * e); q.height = Math.round(c.height * e); q.getContext('2d').drawImage(c, 0, 0, q.width, q.height); guarda.set('foto', JSON.stringify({ k, em: Date.now(), u: q.toDataURL('image/jpeg', .75) })); } catch (e) { /* fica sem foto */ }
      });
      this.g.triggerRepaint();
    }, 2500);
  }
  // ---------- avisos ----------
  on(n, f) { n.split(' ').forEach(k => (this.ev[k] = this.ev[k] || []).push(f)); return this; }
  off(n, f) { n.split(' ').forEach(k => { this.ev[k] = (this.ev[k] || []).filter(q => q !== f); }); return this; }
  diz(n, e) { (this.ev[n] || []).slice().forEach(f => f(e || {})); }
  toque(e) {
    let b = null, bd = 1e9; // a bolinha tocada, com uma folga para o dedo
    for (const l of this.V.vc.values()) if (l.f) { const p = this.g.project([l.a.lng, l.a.lat]), d = Math.hypot(p.x - e.point.x, p.y - e.point.y) - l.r; if (d < 9 && d < bd) { bd = d; b = l; } }
    if (b) b.f({ latlng: b.a }); else this.diz('click', { latlng: ll([e.lngLat.lat, e.lngLat.lng]) });
  }
  // ---------- câmera ----------
  setView(c, z, o) {
    this.k = ''; this.mostra(); c = ll(c); z = this.lim(z == null ? this.getZoom() : z);
    if (!this.g) { const nova = !this.c, mudou = z !== this.z; this.c = c; this.z = z; this.marcas(true); if (nova) this.abre(); else { if (mudou) this.diz('zoomend'); this.diz('moveend'); } return this; }
    const a = this.latLngToContainerPoint(c), s = this.getSize(), longe = Math.hypot(a.x - s.x / 2, a.y - s.y / 2) > 3 * Math.max(s.x, s.y) || Math.abs(z - this.getZoom()) > 5;
    const q = { center: [c.lng, c.lat], zoom: z - 1 };
    if (!o || !o.animate || longe || document.hidden) this.g.jumpTo(q); else this.g.easeTo(Object.assign(q, { duration: 420, easing: suave })); return this;
  }
  lim(z) { return Math.max(this.getMinZoom(), Math.min(this.getMaxZoom(), z)); }
  setZoom(z) { if (!this.g) return this.setView(this.c, z); this.g.easeTo({ zoom: this.lim(z) - 1, duration: 300 }); return this; }
  setZoomAround(p, z) { if (!this.g) { z = this.lim(z); return this.setView(this.unproject(this.project(this.containerPointToLatLng(p), z).subtract(pt(p.x, p.y).subtract(this.getSize().divideBy(2))), z), z); } const c = this.g.unproject([p.x, p.y]); this.g.easeTo({ zoom: this.lim(z) - 1, around: c, duration: 300 }); return this; }
  panTo(c, o) { c = ll(c); if (!this.g) return this.setView(c); const q = { center: [c.lng, c.lat] }; if (!o || !o.animate || document.hidden) this.g.jumpTo(q); else this.g.easeTo(Object.assign(q, { duration: (o.duration || .25) * 1000, easing: o.easeLinearity === 1 ? t => t : suave })); return this; }
  panBy(p) { if (!this.g) return this.setView(this.containerPointToLatLng(this.getSize().divideBy(2).add(p))); this.g.panBy([p.x, p.y], { duration: 250 }); return this; }
  fitBounds(b, o) {
    b = L0.latLngBounds(b); const A = pt(...(o.paddingTopLeft || [0, 0])), B = pt(...(o.paddingBottomRight || [0, 0])), s = this.getSize().subtract(A).subtract(B), q = L0.bounds(this.project(b.getSouthEast(), 10), this.project(b.getNorthWest(), 10)).getSize();
    const z = this.lim(Math.min(o.maxZoom || 22, 10 + Math.log2(Math.min(Math.max(40, s.x) / Math.max(q.x, 1e-6), Math.max(40, s.y) / Math.max(q.y, 1e-6)))));
    const c = this.unproject(this.project(b.getSouthWest(), z).add(this.project(b.getNorthEast(), z)).divideBy(2).add(B.subtract(A).divideBy(2)), z);
    return this.setView(c, z, o);
  }
  getZoom() { return this.g ? r4(this.g.getZoom() + 1) : this.z; }
  getMinZoom() { return Math.max(8, this.o.minZoom); }
  getMaxZoom() { return this.o.maxZoom; }
  getCenter() { if (!this.g) return this.c; const c = this.g.getCenter(); return ll([c.lat, c.lng]); }
  getSize() { return pt(this.el.clientWidth, this.el.clientHeight); }
  getBounds() { if (!this.g) { const s = this.getSize(); return L0.latLngBounds([this.containerPointToLatLng([0, s.y]), this.containerPointToLatLng([s.x, 0])]); } const b = this.g.getBounds(); return L0.latLngBounds([b.getSouth(), b.getWest()], [b.getNorth(), b.getEast()]); }
  getContainer() { return this.el; }
  project(c, z) { return CRS().latLngToPoint(ll(c), z == null ? this.getZoom() : z); }
  unproject(p, z) { return CRS().pointToLatLng(L0.point(p), z == null ? this.getZoom() : z); }
  tela(c) { return this.g ? this.g.project([c.lng, c.lat]) : this.project(c, this.z).subtract(this.project(this.c, this.z)).add(this.getSize().divideBy(2)); }
  latLngToContainerPoint(c) { const p = this.tela(ll(c)); return pt(p.x, p.y); }
  containerPointToLatLng(p) { p = L0.point(p); if (!this.g) return this.unproject(this.project(this.c, this.z).add(p).subtract(this.getSize().divideBy(2)), this.z); const c = this.g.unproject([p.x, p.y]); return ll([c.lat, c.lng]); }
  distance(a, b) { return CRS().distance(ll(a), ll(b)); }
  invalidateSize() { if (this.g) this.g.resize(); else this.marcas(true); return this; }
  // ---------- desenhos ----------
  poe(k, l) { this.V[k].set(l.i, l); this.mancha(k); }
  tira(k, l) { if (this.V[k].delete(l.i)) this.mancha(k); }
  mancha(k) { this.suja.add(k); if (!this.fila && this.pronto) { this.fila = true; Promise.resolve().then(() => { this.fila = false; this.passa(); }); } } // vários de uma vez vão juntos
  passa() { if (!this.pronto) return; for (const k of this.suja) { const s = this.g.getSource(k); if (s) s.setData({ type: 'FeatureCollection', features: [...this.V[k].values()].map(l => l.geo()) }); } this.suja.clear(); }
  // O que o app põe por cima do mapa: nomes de rua e de lugar não ficam escondidos ali embaixo, eles mudam de lugar. B: [[lugar, x, y, largura,
  // altura]], a caixa em pontos da tela, contada a partir do lugar; g: um grupo de marcas, que entram do tamanho que têm
  ocupa(B, g) {
    const R = B.slice(); g.eachLayer(m => { if (!(m instanceof Marca)) return; const [w, h] = m.o.icon.iconSize, b = m.e.querySelector('b'), n = b ? b.textContent.length * 7 : 0; R.push([m.c, -m.a[0], -m.a[1], w, h]); if (n) R.push([m.c, -n / 2, h - m.a[1], n, 18]); });
    const F = R.map(([c, x, y, w, h]) => ({ type: 'Feature', properties: { i: `o-${Math.ceil(w / 8) * 8}-${h}`, o: [x + w / 2, y + h / 2] }, geometry: { type: 'Point', coordinates: [c.lng, c.lat] } })), k = JSON.stringify(F);
    if (k === this.kO) return; this.kO = k; this.V.vo = new Map(F.map((f, i) => [i, { geo: () => f }])); this.mancha('vo');
  }
  marcas(parado) { if (this.c) for (const m of this.M) m.lugar(parado); }
  tema(t) { if (t === this.tom) return; this.tom = t; this.mostra(); if (this.g && !this.sem) this.veste(); }
  veste() { const g = this.g; for (const k of ['h', 'v', 'e', 'c', 'l']) if (g.hasImage('p-' + k)) g.removeImage('p-' + k); this.pronto = false; g.setStyle(ES.estilo(this.tom), { diff: false }); }
}
const suave = t => 1 - Math.pow(1 - t, 3);

// ---------- as peças: grupo, marca, linha, área e bolinha ----------
let nI = 0;
class Peca {
  constructor() { this.i = ++nI; }
  addTo(m) { this.m = m; this.entra(); return this; }
  remove() { if (this.m) { this.sai(); this.m = null; } return this; }
  on(n, f) { if (n === 'click') this.f = f; return this; }
}
class Marca extends Peca {
  constructor(c, o) {
    super(); this.c = ll(c); this.o = o; const i = o.icon, e = this.e = document.createElement('div'); e.className = 'gl-marca ' + i.className; e.innerHTML = i.html; const [w, h] = i.iconSize, a = i.iconAnchor || [w / 2, h / 2]; this.a = a;
    if (w) { e.style.width = w + 'px'; e.style.height = h + 'px'; } e.style.zIndex = 1000 + (o.zIndexOffset || 0); if (o.interactive === false) e.style.pointerEvents = 'none';
    e.addEventListener('click', q => { if (this.f) { q.stopPropagation(); this.f({ latlng: this.c }); } });
  }
  entra() { this.m.M.add(this); this.m.cx.appendChild(this.e); this.lugar(true); }
  sai() { this.m.M.delete(this); this.e.remove(); }
  lugar(parado) { if (!this.m.c) return; const p = this.m.tela(this.c), x = p.x - this.a[0], y = p.y - this.a[1]; this.e.style.transform = parado ? `translate(${Math.round(x)}px,${Math.round(y)}px)` : `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }
  setLatLng(c) { this.c = ll(c); if (this.m) this.lugar(!this.m.g || !this.m.g.isMoving()); return this; }
  getLatLng() { return this.c; }
  getElement() { return this.e; }
}
const co = P => P.map(p => Array.isArray(p) ? [p[1], p[0]] : [p.lng, p.lat]);
class Linha extends Peca {
  constructor(P, o) { super(); this.P = P; this.o = o; }
  entra() { this.m.poe('vl', this); } sai() { this.m.tira('vl', this); }
  setLatLngs(P) { this.P = P; if (this.m) this.m.poe('vl', this); return this; }
  geo() { const o = this.o, p = { c: o.color, w: o.weight, o: o.opacity == null ? 1 : o.opacity, i: this.i }; if (o.dashArray) p.d = 1; const c = co(this.P); return { type: 'Feature', properties: p, geometry: { type: 'LineString', coordinates: c.length > 1 ? c : c.concat(c) } }; }
}
class Area extends Peca {
  constructor(P, o) { super(); this.P = P; this.o = o; }
  entra() { this.m.poe('va', this); } sai() { this.m.tira('va', this); }
  geo() { const c = co(this.P); return { type: 'Feature', properties: { c: this.o.fillColor, o: this.o.fillOpacity }, geometry: { type: 'Polygon', coordinates: [c.concat([c[0]])] } }; }
}
class Bola extends Peca {
  constructor(c, o) { super(); this.a = ll(c); this.o = o; this.r = o.radius; }
  entra() { this.m.poe('vc', this); } sai() { this.m.tira('vc', this); }
  geo() { const o = this.o; return { type: 'Feature', properties: { r: Math.max(.5, o.radius - o.weight / 2), w: o.weight, s: o.color, c: o.fillColor }, geometry: { type: 'Point', coordinates: [this.a.lng, this.a.lat] } }; }
}
class Grupo {
  constructor() { this.S = new Set(); }
  addTo(m) { this.m = m; return this; }
  addLayer(l) { this.S.add(l); l.addTo(this.m); return this; }
  removeLayer(l) { if (this.S.delete(l)) l.remove(); return this; }
  clearLayers() { this.S.forEach(l => l.remove()); this.S.clear(); return this; }
  eachLayer(f) { this.S.forEach(f); return this; }
  getLayers() { return [...this.S]; }
}
const LG = {
  gl: true, map: (id, o) => (root.LCGL.m = new Mapa(id, o)), // m: os testes de tela medem por ele
   layerGroup: () => new Grupo(), marker: (c, o) => new Marca(c, o), divIcon: o => o, polyline: (P, o) => new Linha(P, o), polygon: (P, o) => new Area(P, o), circleMarker: (c, o) => new Bola(c, o), canvas: () => null, DomEvent: { stop() { /* aqui o toque já não passa adiante */ } },
  get point() { return L0.point; }, get latLng() { return L0.latLng; }, get latLngBounds() { return L0.latLngBounds; }
};
// no lugar do mapa de base.js: aqui as ruas e os nomes já vêm com o estilo
const base = m => ({ ocupa: (B, g) => m.ocupa(B, g), theme(t) { m.tema(t === 'dark' ? 'noite' : 'dia'); }, labels() { /* o MapLibre cuida */ }, paint() { /* idem */ }, land: () => ES.T[m.tom].terra });
root.LCGL = { ok, L: LG, base, liga, pacote, le, cedo, lib: LIB };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Linha ✓ — contas de mapa (distâncias e trajetos), polilinha compacta e o lacre do link ao vivo (AES-GCM).
   Roda no navegador (window.LCG), na página de acompanhamento e no Node (testes). */
(function (root) {
'use strict';
const RAD = Math.PI / 180, R = 6371008.8;

function dist(aLat, aLon, bLat, bLon) {
  const dLat = (bLat - aLat) * RAD, dLon = (bLon - aLon) * RAD;
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(aLat * RAD) * Math.cos(bLat * RAD) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
}
// rumo de A para B em graus (0 = norte, 90 = leste)
function bearing(aLat, aLon, bLat, bLon) {
  const y = Math.sin((bLon - aLon) * RAD) * Math.cos(bLat * RAD);
  const x = Math.cos(aLat * RAD) * Math.sin(bLat * RAD) - Math.sin(aLat * RAD) * Math.cos(bLat * RAD) * Math.cos((bLon - aLon) * RAD);
  return (Math.atan2(y, x) / RAD + 360) % 360;
}

// ---------- trajeto ----------
// pontos [lat, lon] com a distância acumulada (m) de cada um
function measure(pts) {
  const P = (pts || []).filter(p => p && isFinite(p[0]) && isFinite(p[1]));
  const cum = new Array(P.length);
  if (P.length) cum[0] = 0;
  for (let i = 1; i < P.length; i++) cum[i] = cum[i - 1] + dist(P[i - 1][0], P[i - 1][1], P[i][0], P[i][1]);
  return { pts: P, cum, len: P.length ? cum[P.length - 1] : 0 };
}
// projeta um ponto no trajeto: distância até a linha (d), posição ao longo dela (s, em m)
// e o lado (side: -1 direita, +1 esquerda de quem segue o trajeto)
function project(m, lat, lon) {
  const P = m.pts, n = P.length;
  if (!n) return null;
  if (n === 1) return { d: dist(lat, lon, P[0][0], P[0][1]), s: 0, i: 0, t: 0, side: 0 };
  const kx = Math.cos(lat * RAD) * R * RAD, ky = R * RAD;
  let best = null;
  for (let i = 0; i < n - 1; i++) {
    const ax = (P[i][1] - lon) * kx, ay = (P[i][0] - lat) * ky;
    const bx = (P[i + 1][1] - lon) * kx, by = (P[i + 1][0] - lat) * ky;
    const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy;
    let t = L2 ? -(ax * dx + ay * dy) / L2 : 0;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    const px = ax + dx * t, py = ay + dy * t, d2 = px * px + py * py;
    if (!best || d2 < best.d2) best = { d2, i, t, cross: dx * -ay - dy * -ax };
  }
  const seg = m.cum[best.i + 1] - m.cum[best.i];
  return { d: Math.sqrt(best.d2), s: m.cum[best.i] + seg * best.t, i: best.i, t: best.t, side: best.cross > 0 ? 1 : best.cross < 0 ? -1 : 0 };
}
function segAt(m, s) {
  const c = m.cum;
  let lo = 0, hi = c.length - 1;
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (c[mid] <= s) lo = mid; else hi = mid; }
  return lo;
}
// por onde o trajeto passa a até tol metros de um lugar, entre s0 e s1: [{ s, d }] na ordem do caminho.
// rua usada na ida e na volta dá duas passagens: entre elas a distância sobe e desce de novo
function passes(m, s0, s1, lat, lon, tol) {
  const P = m.pts, c = m.cum, out = [], a = Math.max(0, s0), b = Math.min(m.len, s1);
  if (P.length < 2 || b < a) return out;
  const kx = Math.cos(lat * RAD) * R * RAD, ky = R * RAD;
  let best = null, up = -1; // up: distância que está subindo depois de uma passagem
  const see = (s, d) => {
    if (up >= 0) { if (d >= up) up = d; else { up = -1; best = { s, d }; } return; }
    if (!best || d < best.d) best = { s, d };
    else if (d > best.d + 15) { if (best.d <= tol) out.push(best); best = null; up = d; }
  };
  for (let i = segAt(m, a); i < P.length - 1 && c[i] <= b; i++) {
    const L = c[i + 1] - c[i]; if (!(L > 0)) continue;
    const ax = (P[i][1] - lon) * kx, ay = (P[i][0] - lat) * ky, dx = (P[i + 1][1] - P[i][1]) * kx, dy = (P[i + 1][0] - P[i][0]) * ky, L2 = dx * dx + dy * dy;
    const t0 = Math.max(0, (a - c[i]) / L), t1 = Math.min(1, (b - c[i]) / L), t = L2 ? -(ax * dx + ay * dy) / L2 : 0;
    for (const q of t > t0 && t < t1 ? [t0, t, t1] : [t0, t1]) see(c[i] + L * q, Math.hypot(ax + dx * q, ay + dy * q));
  }
  if (best && best.d <= tol) out.push(best);
  return out;
}
const turn = (a, b) => Math.abs(((a - b) % 360 + 540) % 360 - 180); // diferença entre dois rumos, de 0 a 180
// em que lugar do trajeto a pessoa está, entre s0 e s1. hd: para onde ela vai, se já dá para saber: só vale a passagem nesse rumo.
// na dúvida entre duas, a que vem antes: melhor avisar que ainda falta do que mandar descer cedo
function locate(m, s0, s1, lat, lon, tol, hd) {
  let V = passes(m, s0, s1, lat, lon, tol); if (!V.length) return null;
  if (hd != null && V.length > 1) { const W = V.filter(q => turn(headingAt(m, q.s), hd) < 100); if (W.length) V = W; }
  const dm = Math.min(...V.map(q => q.d)); return V.find(q => q.d <= dm + 20);
}
// ponto do trajeto a s metros do começo
function pointAt(m, s) {
  const P = m.pts;
  if (!P.length) return null;
  if (s <= 0 || P.length === 1) return P[0].slice();
  if (s >= m.len) return P[P.length - 1].slice();
  const i = segAt(m, s), seg = m.cum[i + 1] - m.cum[i], t = seg ? (s - m.cum[i]) / seg : 0;
  return [P[i][0] + (P[i + 1][0] - P[i][0]) * t, P[i][1] + (P[i + 1][1] - P[i][1]) * t];
}
function headingAt(m, s) {
  const P = m.pts;
  if (P.length < 2) return 0;
  let i = segAt(m, Math.max(0, Math.min(m.len, s)));
  if (i >= P.length - 1) i = P.length - 2;
  return bearing(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1]);
}
// pedaço do trajeto entre s0 e s1
function slice(m, s0, s1) {
  const P = m.pts;
  if (P.length < 2) return P.slice();
  const a = Math.max(0, Math.min(s0, s1)), b = Math.min(m.len, Math.max(s0, s1));
  const out = [pointAt(m, a)];
  for (let i = 0; i < P.length; i++) if (m.cum[i] > a && m.cum[i] < b) out.push(P[i]);
  out.push(pointAt(m, b));
  return out;
}
// Douglas-Peucker: tira pontos que não mudam o desenho mais que tol metros
function simplify(pts, tol) {
  const n = pts.length;
  if (n < 3) return pts.slice();
  const lat0 = pts[0][0], kx = Math.cos(lat0 * RAD) * R * RAD, ky = R * RAD, t2 = tol * tol;
  const X = pts.map(p => p[1] * kx), Y = pts.map(p => p[0] * ky), keep = new Uint8Array(n);
  keep[0] = keep[n - 1] = 1;
  const stack = [[0, n - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const dx = X[b] - X[a], dy = Y[b] - Y[a], L2 = dx * dx + dy * dy;
    let md = -1, mi = -1;
    for (let i = a + 1; i < b; i++) {
      let t = L2 ? ((X[i] - X[a]) * dx + (Y[i] - Y[a]) * dy) / L2 : 0;
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const ex = X[a] + dx * t - X[i], ey = Y[a] + dy * t - Y[i], d = ex * ex + ey * ey;
      if (d > md) { md = d; mi = i; }
    }
    if (mi > 0 && md > t2) { keep[mi] = 1; stack.push([a, mi], [mi, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
// ---------- nomes ----------
// número da linha sem zeros à esquerda, para comparar "4" com "004"
const lineKey = s => String(s || '').trim().toUpperCase().replace(/^0+(?=[0-9A-Z])/, '');
// "T VERA CRUZ" → "T. Vera Cruz"
function prettyDest(s) {
  const small = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'via']);
  const up = new Set(['UFG', 'PUC', 'HGG', 'BRT', 'UEG', 'IFG', 'GO', 'BR', 'DERGO', 'CAIS', 'HC', 'TJ', 'TRT', 'CEU', 'II', 'III', 'IV', 'VI']);
  return String(s || '').trim().split(/\s+/).filter(Boolean).map((w, i) => {
    const W = w.toUpperCase();
    if (up.has(W.replace(/[^A-Z]/g, ''))) return W;
    if (/^(T|PC|ST|JD|VL|PQ|RES|CJ|SET|AV|R)$/.test(W)) return { T: 'T.', PC: 'Pç.', ST: 'St.', JD: 'Jd.', VL: 'Vl.', PQ: 'Pq.', RES: 'Res.', CJ: 'Cj.', SET: 'Setor', AV: 'Av.', R: 'R.' }[W];
    const l = w.toLowerCase();
    if (i && small.has(l)) return l;
    return l.charAt(0).toUpperCase() + l.slice(1);
  }).join(' ');
}

// "no Terminal Praça A", "na Rua 5", "em Trindade"
const NO = /^(Terminal|Setor|Residencial|Res\.|Jardim|Jd\.|Parque|Pq\.|Condomínio|Conjunto|Cj\.|Bairro|Ponto|Hospital|Shopping|Centro|Colégio|Mercado|Supermercado|Posto|Clube|Aeroporto|Estádio|Instituto|Cemitério|Viaduto|Acesso|Anel|Eixo|Loteamento|Recanto|Restaurante|Bar|Banco|Hotel|CAIS|CMEI|CRAS|Tribunal|Fórum|Cartório|Campus|Núcleo|Edifício|Laboratório|Ginásio|Teatro|Museu|Memorial|Ministério|Consultório|Salão|Escritório|Trabalho|Serviço|Curso|Estágio|Treino|Médico|Dentista|Apartamento|Prédio|Sítio|Distrito|Povoado|Largo|Beco)\b/i;
const NA = /^(Rua|Avenida|Av\.|Praça|Pç\.|Alameda|Vila|Vl\.|Estação|Galeria|Travessa|Rodovia|Via|Marginal|Estrada|Igreja|Escola|Faculdade|Universidade|Farmácia|Drogaria|Padaria|Panificadora|Clínica|Loja|Auto ?escola|Academia|Feira|Chácara|Fazenda|Viela|Quadra|UPA|UBS|UFG|PUC|Lanchonete|Pizzaria|Oficina|Secretaria|Prefeitura|Câmara|Delegacia|Creche|Paróquia|Capela|Assembleia|Associação|Casa|Biblioteca|Rodoviária|Empresa|Firma|Obra|Natação|Unidade|Distribuidora|Barbearia|Papelaria|Pista|Entrada|Saída|Plataforma)\b/i;
// os lugares que a pessoa guardou: "em casa", "do trabalho". Casa, sozinha, não leva artigo
const CASA = /^casa$/i, TRAB = /^(trabalho|serviço)$/i, com = (o, a, sem) => s => CASA.test(s) ? sem + 'casa' : (NO.test(s) ? o : NA.test(s) ? a : sem) + (TRAB.test(s) ? s.toLowerCase() : s);
const inAt = com('no ', 'na ', 'em '), ofAt = com('do ', 'da ', 'de '), toAt = com('para o ', 'para a ', 'para '), ate = com('até o ', 'até a ', 'até '), ateAt = s => CASA.test(s) ? 'até em casa' : ate(s);

// ---------- polilinha compacta (algoritmo do Google) ----------
function encodePoly(pts, prec) {
  const f = Math.pow(10, prec || 5);
  let out = '', pa = 0, pb = 0;
  const enc = v => {
    v = v < 0 ? ~(v << 1) : v << 1;
    let s = '';
    while (v >= 0x20) { s += String.fromCharCode((0x20 | (v & 0x1f)) + 63); v >>>= 5; }
    return s + String.fromCharCode(v + 63);
  };
  for (const p of pts || []) {
    const a = Math.round(p[0] * f), b = Math.round(p[1] * f);
    out += enc(a - pa) + enc(b - pb);
    pa = a; pb = b;
  }
  return out;
}
function decodePoly(str, prec) {
  const f = Math.pow(10, prec || 5), s = String(str || ''), out = [];
  let i = 0, a = 0, b = 0;
  const next = () => {
    let res = 0, shift = 0, c;
    do {
      if (i >= s.length) return null;
      c = s.charCodeAt(i++) - 63;
      if (c < 0 || c > 63) return null;
      res |= (c & 0x1f) << shift;
      shift += 5;
    } while (c >= 0x20 && shift < 35);
    return res & 1 ? ~(res >> 1) : res >> 1;
  };
  while (i < s.length) {
    const da = next(), db = next();
    if (da == null || db == null) break;
    a += da; b += db;
    out.push([a / f, b / f]);
  }
  return out;
}

// ---------- link ao vivo: tópico, chave e lacre (AES-GCM) ----------
const cry = () => (root.crypto && root.crypto.subtle ? root.crypto : (typeof require === 'function' ? require('crypto').webcrypto : null));
function b64u(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  const b = typeof btoa === 'function' ? btoa(s) : Buffer.from(s, 'binary').toString('base64');
  return b.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function unb64u(str) {
  let s = String(str).replace(/-/g, '+').replace(/_/g, '/');
  if (/[^A-Za-z0-9+/]/.test(s)) throw new Error('código inválido');
  while (s.length % 4) s += '=';
  const bin = typeof atob === 'function' ? atob(s) : Buffer.from(s, 'base64').toString('binary');
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
const B32 = 'abcdefghijklmnopqrstuvwxyz234567';
function b32(bytes) {
  let bits = 0, val = 0, out = '';
  for (const x of bytes) { val = (val << 8) | x; bits += 8; while (bits >= 5) { out += B32[(val >>> (bits - 5)) & 31]; bits -= 5; } }
  if (bits) out += B32[(val << (5 - bits)) & 31];
  return out;
}
// o link leva um código curto: 1 letra diz em que metade de dia ele nasceu e 10 são sorteadas (sem 0, O, I e l, que se confundem).
// do código saem o canal e a chave: sem ele, quem encontrar o canal não consegue ler nada.
// 11 letras: canal do Linha ✓ (servidor/viagem.js); 10: viagens dos apps até o 1.5, que usavam o ntfy.sh
const B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz', CODE_RE = /^[1-9A-HJ-NP-Za-km-z]{10,11}$/;
const slot = ms => Math.floor((ms == null ? Date.now() : ms) / 432e5) % 58;
const ownCode = code => code.length === 11;
function newCode(now) {
  const c = cry(), b = new Uint8Array(1); let s = B58[slot(now)];
  while (s.length < 11) { c.getRandomValues(b); if (b[0] < 232) s += B58[b[0] % 58]; } // até 232 (4 x 58) todas as letras têm a mesma chance
  return s;
}
// idade do código em metades de dia (a letra se repete a cada 29 dias)
const codeAge = (code, now) => (slot(now) - B58.indexOf(code[0]) + 58) % 58;
async function fromCode(code) {
  if (!CODE_RE.test(code)) throw new Error('código inválido');
  const c = cry(), u = s => new TextEncoder().encode(s), k = await c.subtle.importKey('raw', u(code), 'PBKDF2', false, ['deriveBits']);
  const b = new Uint8Array(await c.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: u('linhacerta/viagem/1'), iterations: 100000 }, k, 248));
  return { code, topic: 'lc' + b32(b.slice(0, 15)), key: b64u(b.slice(15)) };
}
// segredo de quem começa a viagem: o servidor só aceita novas mensagens de quem o mandou na primeira
function newOwn() { const b = new Uint8Array(16); cry().getRandomValues(b); return b64u(b); }
const TOPIC_RE = /^lc[a-z2-7]{24}$/, KEY_RE = /^[A-Za-z0-9_-]{22}$/;
// endereço inteiro → { code } ou, nos links antigos (até o app 1.4), { topic, key, at }
function parseLink(s) {
  const [url, h] = String(s || '').trim().split('#');
  const m = /^(lc[a-z2-7]{24})\.([A-Za-z0-9_-]{22})(?:\.([0-9a-z]{5,7}))?$/.exec(h || '');
  if (m) return { topic: m[1], key: m[2], at: m[3] ? parseInt(m[3], 36) * 60000 : null };
  const code = h || url.replace(/\?.*$/, '').split('/').slice(3).pop() || '';
  return CODE_RE.test(code) ? { code } : null;
}
// na raiz de um site o código vai limpo (linhacerta.pages.dev/7KdQ2mXp9a); dentro de uma pasta, só depois do #
function linkFor(base, sh) {
  const b = String(base || '').trim().replace(/#.*$/, '');
  return sh.code ? b + (/^https?:\/\/[^/]+\/$/.test(b) ? '' : '#') + sh.code : b + '#' + sh.topic + '.' + sh.key + (sh.t0 ? '.' + sh.t0 : '');
}
function importKey(k) { return cry().subtle.importKey('raw', unb64u(k), { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']); }
async function seal(key, obj) {
  const c = cry(), iv = new Uint8Array(12);
  c.getRandomValues(iv);
  const ct = new Uint8Array(await c.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(obj))));
  const all = new Uint8Array(12 + ct.length);
  all.set(iv); all.set(ct, 12);
  return 'lc1.' + b64u(all);
}
async function unseal(key, str) {
  if (!/^lc1\.[A-Za-z0-9_-]{30,6000}$/.test(String(str || ''))) throw new Error('mensagem fora do formato');
  const all = unb64u(String(str).slice(4));
  const pt = await cry().subtle.decrypt({ name: 'AES-GCM', iv: all.slice(0, 12) }, key, all.slice(12));
  return JSON.parse(new TextDecoder().decode(pt));
}

const LCG = {
  dist, bearing, measure, project, passes, locate, turn, pointAt, headingAt, slice, simplify, lineKey, prettyDest, inAt, ofAt, toAt, ateAt, encodePoly, decodePoly,
  b64u, unb64u, b32, newCode, newOwn, ownCode, codeAge, fromCode, parseLink, linkFor, importKey, seal, unseal, TOPIC_RE, KEY_RE, CODE_RE
};
if (typeof module !== 'undefined' && module.exports) module.exports = LCG;
else root.LCG = LCG;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Linha ✓ — dias, feriados e tabela de horários: diz se uma linha está rodando agora e quando ela volta.
   Usado pelo app (net.js, app.js) e pelas páginas do site (site/paginas). Não acessa a internet. */
(function (root) {
'use strict';
// ---------- dias e horários ----------
function easter(y) { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = b >> 2, e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114; return [Math.floor(n / 31), n % 31 + 1]; }
const FIX = { '1-1': 'Confraternização Universal', '4-21': 'Tiradentes', '5-1': 'Dia do Trabalho', '5-24': 'Nossa Senhora Auxiliadora', '9-7': 'Independência', '10-12': 'Nossa Senhora Aparecida', '10-24': 'Aniversário de Goiânia', '11-2': 'Finados', '11-15': 'Proclamação da República', '11-20': 'Consciência Negra', '12-25': 'Natal' };
function holiday(y, m, d) {
  const f = FIX[m + '-' + d];
  if (f) return f;
  const [em, ed] = easter(y), t = Date.UTC(y, m - 1, d), e = Date.UTC(y, em - 1, ed), k = Math.round((t - e) / 864e5);
  return k === -2 ? 'Sexta-feira Santa' : k === 60 ? 'Corpus Christi' : '';
}
// relógio de Goiânia (UTC-3, sem horário de verão). De madrugada ainda vale o dia de serviço anterior
function clock(ms) {
  let t = new Date((ms == null ? Date.now() : ms) - 3 * 36e5), min = t.getUTCHours() * 60 + t.getUTCMinutes();
  if (min < 180) { t = new Date(t - 864e5); min += 1440; }
  const y = t.getUTCFullYear(), m = t.getUTCMonth() + 1, d = t.getUTCDate(), w = t.getUTCDay(), hol = holiday(y, m, d);
  return { min, k: hol || w === 0 ? 'd' : w === 6 ? 's' : 'u', hol, w, y, m, d };
}
// situação da linha agora, pela tabela publicada: off (não circula hoje), antes, rodando, pausa (sem saídas neste período), depois, sem (sem tabela)
function status(L, c) {
  c = c || clock();
  const f = L.f, h = { k: c.k, hol: c.hol };
  if (f && f.n) { // linhas da madrugada, todos os dias
    const m = c.min % 1440, x = { a: f.n[0], z: f.n[1], b: [[f.n[0], f.n[1], f.n[2], f.n[2]]] };
    return Object.assign(h, { a: x.a, z: x.z, x, b: m >= x.a && m <= x.z + 15 ? x.b[0] : null, st: m >= x.a && m <= x.z + 15 ? 'rodando' : 'antes' });
  }
  const x = f && f[c.k];
  if (x === 0) return Object.assign(h, { st: 'off' });
  if (!x || (x.a == null && !x.b.length)) return Object.assign(h, { st: 'sem' });
  const a = x.a != null ? x.a : x.b[0][0], end = x.z != null ? x.z : x.b.length ? x.b[x.b.length - 1][1] : null;
  const o = Object.assign(h, { a, z: x.z, b: null, x });
  if (c.min < a) { o.st = 'antes'; return o; }
  if (end != null && c.min > end) { o.st = 'depois'; return o; }
  o.st = 'rodando';
  o.b = x.b.find(b => c.min >= b[0] && c.min < b[1]) || (x.b.length && c.min < x.b[0][0] ? x.b[0] : null);
  if (!o.b) { const nx = x.b.find(b => b[0] > c.min); if (nx) { o.st = 'pausa'; o.nx = nx[0]; } }
  return o;
}
// véspera de Natal e de Ano-Novo: a RMTC roda com programação especial, que ela não publica por linha
const special = c => { c = c || clock(); return c.m === 12 && c.d === 24 ? 'véspera de Natal' : c.m === 12 && c.d === 31 ? 'véspera de Ano-Novo' : ''; };
const hhmm = m => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');

// ---------- em palavras ----------
const TIPO = { e: 'Eixo', a: 'Alimentadora', x: 'Expressa', h: 'Eixo Anhanguera', b: 'BRT Norte-Sul', n: '24 horas' };
const FLAG = { autodromo: 'Linha especial, só em dias de evento no autódromo', carnaval: 'Linha especial de Carnaval', cemiterio: 'Só circula no Dia de Finados', evento: 'Linha direta, só em datas de evento' };
const DIA = { u: 'dia útil', s: 'sábado', d: 'domingo e feriado' }, WD = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const every = b => !b[3] ? 'em horários de pico' : b[2] === b[3] ? `a cada ${b[2]} min` : `a cada ${b[2]} a ${b[3]} min`;
// depois da meia-noite ainda vale a tabela da véspera: o dia seguinte dela já é hoje
const late = () => clock().min >= 1440;
// a próxima vez que a linha começa a rodar: { day: 'hoje', at: minuto da primeira saída, nx: 1 se é só um intervalo do dia }
function firstRun(L0) {
  if (L0.flag) return null;
  const c0 = clock(), s0 = status(L0, c0), z = late() ? 1 : 0;
  if (L0.f && L0.f.n) return { day: 'de madrugada', at: L0.f.n[0], k: s0.k };
  if (s0.st === 'antes') return { day: 'hoje', at: s0.a, k: s0.k };
  if (s0.st === 'pausa') return { day: 'hoje', at: s0.nx, nx: 1, k: s0.k };
  for (let i = 1; i < 8; i++) { const c = clock(Date.now() + i * 864e5); c.min = 720; const s = status(L0, c); if (s.st !== 'off' && s.st !== 'sem') return { day: i === z ? 'hoje' : i === 1 + z ? 'amanhã' : WD[c.w], at: s.a, k: s.k }; }
  return null;
}
const firstTxt = L0 => { const r = firstRun(L0); return r ? `O ${r.nx ? 'próximo' : 'primeiro'} ônibus sai ${r.day}${r.at != null ? ', às ' + hhmm(r.at) : ''}.` : ''; };
const back1 = L0 => { const r = firstRun(L0); return r && r.at != null ? `, volta ${r.day} às ${hhmm(r.at)}` : ''; };
const shut = s => s.st === 'off' || s.st === 'depois';
const between = x => x.b.map(b => `das ${hhmm(b[0])} às ${hhmm(b[1])}`).join(' e ');
// frase curta da situação pela tabela
function brief(L0, s) {
  s = s || status(L0);
  return s.st === 'off' ? (L0.flag && FLAG[L0.flag]) || (late() ? 'Não circula agora' : 'Não circula hoje') + back1(L0) : s.st === 'depois' ? 'Já encerrou' + back1(L0) : s.st === 'antes' ? 'Começa às ' + hhmm(s.a) : s.st === 'pausa' ? 'Sem saídas agora, volta às ' + hhmm(s.nx) : s.st === 'sem' ? FLAG[L0.flag] || (L0.f ? 'Sem horário publicado para ' + DIA[s.k] : TIPO[L0.ty] + ', sem tabela publicada') : s.x.p ? 'Só no pico, ' + between(s.x) : s.b ? 'Passa ' + every(s.b) : 'Poucos horários hoje';
}

const LCH = { clock, holiday, status, special, hhmm, TIPO, FLAG, DIA, WD, every, late, firstRun, firstTxt, back1, shut, between, brief };
if (typeof module !== 'undefined' && module.exports) module.exports = LCH; else root.LCH = LCH;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Linha ✓ — rede inteira da RMTC guardada no app: linhas, pontos, tabela de horários,
   "como chegar", caminho a pé pelas ruas e busca de setores, ruas e estabelecimentos.
   Não acessa a internet. Roda no navegador (window.LCN) e no Node (testes). */
(function (root) {
'use strict';
const G = typeof require === 'function' && typeof module !== 'undefined' ? require('./geo.js') : root.LCG;
const { clock, holiday, status, special, hhmm } = typeof require === 'function' && typeof module !== 'undefined' ? require('./horario.js') : root.LCH;
const A64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const DEC = new Int16Array(128).fill(-1);
for (let i = 0; i < 64; i++) DEC[A64.charCodeAt(i)] = i;
// leitor dos números compactos (delta + zigue-zague, 5 bits por letra)
function reader(s) {
  let i = 0;
  const next = () => {
    let r = 0, k = 0, c;
    do { c = DEC[s.charCodeAt(i++)]; r += (c & 31) * Math.pow(2, k); k += 5; } while (c & 32);
    return r % 2 ? -(r + 1) / 2 : r / 2;
  };
  return { next, more: () => i < s.length };
}
const PLAIN = { á: 'a', à: 'a', â: 'a', ã: 'a', ä: 'a', é: 'e', ê: 'e', è: 'e', í: 'i', î: 'i', ó: 'o', ô: 'o', õ: 'o', ö: 'o', ú: 'u', ü: 'u', ç: 'c', ñ: 'n', ª: 'a', º: 'o' };
const nrm = s => String(s || '').toLowerCase().replace(/[áàâãäéêèíîóôõöúüçñªº]/g, c => PLAIN[c]).replace(/[^a-z0-9\n]+/g, ' ').replace(/([a-z])(\d)/g, '$1 $2').replace(/(\d)([a-z])/g, '$1 $2').trim();

// ---------- rede ----------
let N = null;
function load(R) {
  const id = R.st.id.split(' '), n = id.length, P = G.decodePoly(R.st.p), a = reader(R.st.a), h = reader(R.st.h), c = reader(R.st.c);
  const S = { n, id, lat: new Float64Array(n), lon: new Float64Array(n), a: new Uint16Array(n), h: new Uint16Array(n), c: new Uint8Array(n), at: [] };
  for (let i = 0; i < n; i++) { S.lat[i] = P[i][0]; S.lon[i] = P[i][1]; S.a[i] = a.next(); S.h[i] = h.next(); S.c[i] = c.next(); S.at.push([]); }
  N = { v: R.v, S, sn: R.sn, hn: R.hn, cn: R.cn, L: [], byId: new Map(id.map((x, i) => [x, i])), byN: new Map(), grid: new Map() };
  for (let i = 0; i < n; i++) { const k = gk(S.lat[i], S.lon[i]); if (!N.grid.has(k)) N.grid.set(k, []); N.grid.get(k).push(i); }
  R.L.forEach((x, li) => {
    const L = { i: li, n: x[0], name: x[1], ty: x[2], area: x[3], flag: x[4], f: x[6], far: x[7] || [], p: [] };
    x[5].forEach((q, d) => {
      const r = reader(q[2]), st = [], s = [];
      let si = 0, ss = 0;
      while (r.more()) { si += r.next(); ss += r.next(); st.push(si); s.push(ss * 5); }
      L.p.push({ L, d, dest: q[0], poly: q[1], len0: q[3], alt: q[4] || {}, st, s, m: null });
      st.forEach((x2, k) => S.at[x2].push([li, d, k]));
    });
    N.L.push(L);
    N.byN.set(G.lineKey(L.n), L);
  });
  for (const k in R.hw || {}) { const [li, d] = k.split('-'), r = reader(R.hw[k]), h = []; let v = 0; while (r.more()) { v += r.next(); h.push(v * 10); } N.L[li].p[d].h = h; }
  PAT = FT = null;
  terminals();
  return N;
}
const CELL = 0.005; // cerca de 550 m
const gk = (la, lo) => Math.floor((la + 20) / CELL) * 4096 + Math.floor((lo + 52) / CELL);
// trajeto medido (só quando a linha é aberta) e posição exata dos pontos nele
function geom(p) {
  if (p.m) return p.m;
  const m = p.m = G.measure(G.decodePoly(p.poly)), k = p.len0 ? m.len / p.len0 : 1;
  let prev = -1;
  p.s = p.s.map((s, i) => {
    const s0 = s * k, seg = G.measure(G.slice(m, s0 - 90, s0 + 90)), q = G.project(seg, N.S.lat[p.st[i]], N.S.lon[p.st[i]]);
    let v = q ? Math.max(0, s0 - 90) + q.s : s0;
    if (v < prev) v = prev;
    return (prev = v);
  });
  return m;
}
// Dois códigos no mesmo lugar (as duas plataformas de uma estação do Eixo, dois postes na mesma calçada, as plataformas de um
// terminal) são uma parada só para quem está no ônibus. Devolve o número da parada de cada ponto do sentido
function paradas(p) {
  if (p.pr) return p.pr;
  geom(p); let n = 0;
  return (p.pr = p.st.map((i, k) => { if (k) { const d = p.s[k] - p.s[k - 1], t = N.tm[i]; if (!(d <= 70 || (d <= 250 && t >= 0 && t === N.tm[p.st[k - 1]]))) n++; } return n; }));
}
const nparadas = (p, a, b) => Math.max(1, paradas(p)[b] - paradas(p)[a]); // quantas paradas do ponto a até o ponto b
const antesDe = (p, b) => { const r = paradas(p); let k = b - 1; while (k > 0 && r[k] === r[b]) k--; return Math.max(0, k); }; // último ponto da parada anterior
const line = n => N.byN.get(G.lineKey(n)) || null;
const stop = i => ({ i, id: N.S.id[i], lat: N.S.lat[i], lon: N.S.lon[i], name: stopName(i), sub: stopSub(i) });
const stopName = i => (N.sn[N.S.a[i]] || 'Ponto ' + N.S.id[i]).replace(/^(Terminal .+?) - (?:Entrada|Saída)\b.*$/, '$1');
function stopSub(i) { const h = N.hn[N.S.h[i]], c = N.cn[N.S.c[i]]; return h && c && h !== c ? h + ', ' + c : h || c; }
function near(la, lo, max, r) {
  const out = [], R = r || 1000, k = Math.ceil(R / 530), a = Math.floor((la + 20) / CELL), b = Math.floor((lo + 52) / CELL);
  for (let i = -k; i <= k; i++) for (let j = -k; j <= k; j++) for (const s of N.grid.get((a + i) * 4096 + b + j) || []) {
    if (!N.S.at[s].length) continue; // portão de terminal ou ponto sem linha
    const d = G.dist(la, lo, N.S.lat[s], N.S.lon[s]);
    if (d <= R) out.push({ i: s, d });
  }
  return out.sort((x, y) => x.d - y.d).slice(0, max || 1e9);
}
// ponto da linha mais perto, em cada sentido
function nearestOn(L, la, lo) {
  return L.p.map(p => {
    let b = null;
    // o último ponto do sentido é só de desembarque
    for (let k = 0; k < p.st.length - (p.st.length > 1 ? 1 : 0); k++) { const d = G.dist(la, lo, N.S.lat[p.st[k]], N.S.lon[p.st[k]]); if (!b || d < b.d) b = { k, i: p.st[k], d }; }
    return b;
  });
}
// letreiro abreviado ("T PE PELAGIO") → nome do terminal
function termOf(sign) {
  const m = /^\s*(?:T|TERM|TERMINAL)\b\.?\s*(.+)$/i.exec(String(sign || ''));
  if (!m) return -1;
  const q = nrm(m[1].split(/ - | VIA /i)[0]), of = OFT.find(z => q.startsWith(z[0])), k = nrm('Terminal ' + (of ? of[1] : q));
  return N.T.findIndex(t => nrm(t.name) === k);
}
// viagem que não vai até o fim da linha: em que ponto do sentido p ela termina (depois do ponto a)
function shortAt(p, a, sign) {
  const t = termOf(sign);
  if (t < 0) return null;
  for (let k = a + 1; k < p.st.length - 1; k++) if (N.tm[p.st[k]] === t) return p.st.slice(k + 1).some(i => N.tm[i] !== t) ? k : null;
  return null;
}
const OFT = [['isidoria', 'Isidória'], ['gyn viva', 'Goiânia Viva'], ['goiania viva', 'Goiânia Viva'], ['praca da biblia', 'Praça da Bíblia'], ['biblia', 'Praça da Bíblia'], ['praca a', 'Praça A'], ['p pelagio', 'Padre Pelágio'], ['pe pelagio', 'Padre Pelágio'], ['haile', 'Hailé Pinheiro'], ['rec', 'Recanto do Bosque'], ['sen', 'Senador Canedo']];
function terminals() {
  const T = new Map();
  for (let i = 0; i < N.S.n; i++) {
    const m = /^(Terminal|T\.) ([^-–(,|]+)/.exec(stopName(i));
    if (!m) continue;
    let nm = m[2].trim().replace(/\s+(Plataforma|Entrada|Saida|Saída|Embarque|Desembarque|Sentido|Rua|Avenida|Av\.?|Pista|Box|Lado|Interno|Externo|P\d).*$/i, '');
    const k0 = nrm(nm), of = OFT.find(z => k0.startsWith(z[0]));
    if (of) nm = of[1];
    const k = nrm(nm);
    if (!T.has(k)) T.set(k, { name: 'Terminal ' + nm, st: [] });
    T.get(k).st.push(i);
  }
  N.tm = new Int16Array(N.S.n).fill(-1);
  N.T = Array.from(T.values()).map((t, ti) => { for (const i of t.st) N.tm[i] = ti; const la = t.st.map(i => N.S.lat[i]).sort((a, b) => a - b), lo = t.st.map(i => N.S.lon[i]).sort((a, b) => a - b), q = la.length >> 1; t.lat = la[q]; t.lon = lo[q]; return t; });
}
const linesAt = i => { const s = new Set(); for (const [l] of N.S.at[i]) s.add(l); return Array.from(s).map(l => N.L[l]); };

// ---------- em que ponto a pessoa está ----------
// linhas que levam dali para outro ponto. Um terminal tem pontos só de desembarque, onde ninguém espera ônibus: neles não há nenhuma
const embarca = i => { const s = new Set(); for (const [l, d, k] of N.S.at[i]) if (k < N.L[l].p[d].st.length - 1) s.add(l); return Array.from(s).map(l => N.L[l]); };
/* Os pontos em que a pessoa já está, para o app não mandar andar até lá. o: { lat, lon, acc, src }. O GPS do celular erra de 5 a 30 metros, e a posição que a
   RMTC publica do ponto também erra um pouco. Na rua, contam os pontos que cabem nesse erro: em 28/12/2026, com 15 metros fixos, 53% das pessoas paradas no
   ponto certo (600 simuladas) recebiam ordem de andar. Com este raio, 98% delas estão nele, e 8% das que estão a 60 metros do ponto também. No terminal, todas
   as plataformas. Endereço digitado não diz que ela está no ponto: aí são 15 metros */
const raio = o => o.src === 'gps' ? Math.min(65, Math.max(30, 20 + 1.2 * (o.acc == null ? 20 : o.acc))) : 15;
function aqui(o) {
  const p = near(o.lat, o.lon, 1, 60)[0], t = p ? N.tm[p.i] : -1, V = near(o.lat, o.lon, 40, raio(o)).map(q => q.i).filter(i => t < 0 || N.tm[i] !== t);
  return V.concat(t < 0 ? [] : N.T[t].st).filter(i => embarca(i).length);
}
/* As plataformas do terminal onde a pessoa está, da mais provável para a menos: [{ i, d: metros, p: chance }]; null se ela não está em um.
   Elas ficam a 12 a 20 metros uma da outra, e o GPS erra isso ou mais: só pela distância, com erro de 12 metros, o app acerta menos da
   metade das vezes. Por isso o costume da pessoa também conta. peso(i): quantas vezes mais provável é ela esperar nesta do que em outra */
function plataformas(la, lo, acc, peso) {
  const e = Math.max(8, acc * .8), a = near(la, lo, 40, Math.min(90, 30 + 1.5 * e)).find(q => embarca(q.i).length); // e: o erro em cada direção. Embaixo de telhado ele é maior do que o celular diz
  if (!a || N.tm[a.i] < 0) return null;
  const V = N.T[N.tm[a.i]].st.filter(i => embarca(i).length).map(i => { const d = G.dist(la, lo, N.S.lat[i], N.S.lon[i]); return { i, d, p: Math.exp((a.d * a.d - d * d) / (2 * e * e)) * (peso ? peso(i) : 1) }; });
  const s = V.reduce((n, q) => n + q.p, 0); V.forEach(q => { q.p /= s; });
  return V.sort((x, y) => y.p - x.p || x.d - y.d);
}
/* Na rua, os pontos em que ela pode estar, quase sempre os dois lados da mesma rua, do mais provável para o menos: [{ i, d: metros, p }]. Em 1.000 pessoas
   paradas no ponto (28/12/2026), o mais perto era o delas em 85% das vezes; com esta conta, em 88%, e em 98% de quem já pegou ônibus ali uma vez */
function lados(o, peso) {
  const e = Math.max(8, (o.acc == null ? 20 : o.acc) * .8);
  return aqui(o).filter(i => N.tm[i] < 0).map(i => { const d = G.dist(o.lat, o.lon, N.S.lat[i], N.S.lon[i]); return { i, d, p: Math.exp(-d * d / (2 * e * e)) * (peso ? peso(i) : 1) }; }).sort((x, y) => y.p - x.p || x.d - y.d);
}
// O costume: linhas e pontos favoritos, a última linha aberta, [número, há quantos minutos], e quantas vezes a pessoa já esperou em cada ponto (ida)
function costume({ fav = [], favp = [], rec = null, ida = {} }) {
  return i => {
    const L = embarca(i).map(l => l.n), id = N.S.id[i];
    return (L.some(n => fav.includes(n)) || favp.includes(id) ? 6 : 1) * (rec && L.includes(rec[0]) ? rec[1] < 60 ? 8 : 2 : 1) * (1 + 4 * Math.min(5, ida[id] || 0));
  };
}

// ---------- como chegar ----------
const WALK = 80; // m por minuto a pé (perto do ritmo usado pelo Google)
const DET = 1.3; // a pé, o caminho pela rua é maior que a linha reta
// em qual ponto da linha (do ponto de em diante) descer para chegar antes a um lugar { lat, lon }, contando o ônibus e o trecho a pé pelas ruas:
// { k, t, m }, com m metros a pé. A linha reta escolhe os candidatos e a rua decide entre os 4 melhores: só com a linha reta, 1 escolha em cada 20
// custava 5 min ou mais, porque um rio, um muro ou uma rodovia não aparecem nela. null: a linha não passa a menos de 2,5 km dele, ou ir a pé desde o
// ponto de embarque, que é o anterior a de, demora menos. dentro: já está no ônibus. anda: quem calcula o caminho a pé (o app guarda os que já fez)
function desceEm(p, de, o, dentro, anda) {
  const a = Math.max(0, de - 1), m = k => G.dist(N.S.lat[p.st[k]], N.S.lon[p.st[k]], o.lat, o.lon) * DET, poe = (k, m) => ({ k, m, t: ride(p, a, k) + m / WALK }), K = [];
  for (let k = a + 1; k < p.st.length; k++) if (m(k) <= 2500 * DET) K.push(poe(k, m(k)));
  if (!K.length) return null;
  K.sort((x, y) => x.t - y.t); let P = K.filter((x, i) => i < 4 && x.t < K[0].t + 5); const R = P.map(x => (anda || walkRoute)(stop(p.st[x.k]), o));
  if (!R.some(r => r.wait)) P = P.map((x, i) => poe(x.k, R[i].len)).sort((x, y) => x.t - y.t); // sem as ruas da área, fica a linha reta para todos
  return dentro || m(a) / WALK > P[0].t ? P[0] : null;
}
// velocidade média com as paradas, em m por minuto: [cidade, rodovia]. A da noite foi medida nas previsões da RMTC
// (24/12/2026). As do dia foram acertadas pela duração publicada das viagens das linhas 113, 281, 019 e 526
function speeds(c) { const h = (c.min / 60) % 24; return h >= 20 || h < 6 ? [417, 790] : c.k !== 'u' ? [380, 680] : (h >= 6 && h < 9) || (h >= 16 && h < 19) ? [283, 480] : [335, 590]; }
const hwy = (p, k) => p.h ? p.h[k] : 0; // metros de rodovia até o ponto k
// minutos dentro do ônibus, do ponto a até o ponto b do sentido p. base: só pela velocidade média da hora; ride: com o que as viagens dela já mostraram (pontos.js)
function base(p, a, b, c) { const [v, w] = speeds(c || clock()), h = hwy(p, b) - hwy(p, a); return Math.max(0, p.s[b] - p.s[a] - h) / v + h / w; }
let PI = null; const aprendido = x => { PI = x; };
function ride(p, a, b, c) { if (!PI) return base(p, a, b, c); c = c || clock(); const x = PI.soma(p, c, j => base(p, j, j + 1, c)); return base(p, a, b, c) + (x ? x[b] - x[a] : 0); }
// minutos de uma posição do trajeto (em metros) até o ponto b
function rideFrom(p, s, b, c) {
  if (s >= p.s[b]) return 0;
  let k = 0; while (k < b - 1 && p.s[k + 1] <= s) k++;
  const f = Math.min(1, Math.max(0, (s - p.s[k]) / (p.s[k + 1] - p.s[k] || 1)));
  c = c || clock(); return ride(p, k, b, c) - (PI ? PI.tempo(p, k, f, c) : f) * ride(p, k, k + 1, c);
}
// posição no trajeto: t minutos antes do ponto k, ou t minutos depois da posição s
function sBefore(p, k, t, c) { c = c || clock(); while (k > 0 && t > 0) { const q = ride(p, k - 1, k, c); if (q > t) return p.s[k] - (p.s[k] - p.s[k - 1]) * t / q; t -= q; k--; } return p.s[k]; }
function sAfter(p, s, t, c) { c = c || clock(); let k = 0; while (k < p.s.length - 2 && p.s[k + 1] <= s) k++; for (; k < p.s.length - 1 && t > 0; k++) { const q = ride(p, k, k + 1, c) * (p.s[k + 1] - s) / (p.s[k + 1] - p.s[k] || 1); if (q > t) return s + (p.s[k + 1] - s) * t / q; t -= q; s = p.s[k + 1]; } return s; }
const special1 = (L, c) => L.flag && !(L.flag === 'cemiterio' && c.m === 11 && c.d === 2); // linha de evento
// espera média pela linha para quem chega ao ponto no minuto m do dia; lag = minutos do ponto inicial até ele.
// null: não circula nesse dia ou o último ônibus já passou
function waitAt(L, k, m, lag) {
  const f = L.f;
  if (f && f.n) { const t = m % 1440 - lag; return t > f.n[1] ? null : t < f.n[0] ? f.n[0] - t : f.n[2] / 2; }
  const x = f && f[k];
  if (x === 0) return null;
  if (!x || (x.a == null && !x.b.length)) return 15;
  const q = m - lag, B = x.b, a = x.a != null ? x.a : B[0][0], z = x.z != null ? x.z : B.length ? B[B.length - 1][1] : 1560;
  if (q > z) return null;
  if (q < a) return a - q;
  let b = B.find(y => q >= y[0] && q < y[1]);
  if (!b && B.length) { if (q < B[0][0]) b = B[0]; else { const nx = B.find(y => y[0] > q); if (nx) return nx[0] - q; b = B[B.length - 1]; } }
  return b && b[3] ? Math.max(2, (b[2] + b[3]) / 4) : 12;
}
let PAT = null, FT = null;
// pontos para trocar de ônibus a pé: até 320 m (as plataformas de um terminal ficam dentro disso)
// sair do terminal para trocar na rua pesa 2 min a mais
const foot = i => FT[i] || (FT[i] = near(N.S.lat[i], N.S.lon[i], 70, 320).filter(q => q.i !== i).map(q => [q.i, q.d * DET / WALK + (N.tm[i] !== N.tm[q.i] ? 2 : 0)]));
const MAXW = 75; // espera maior que isso não é opção para agora
// procura em rodadas (uma por ônibus): a chegada mais cedo em cada ponto usando 1, 2, 3 ou 4 ônibus.
// src: [ponto, minutos]; eg: ponto → minutos até o destino. Devolve o melhor caminho para cada última linha
function explore(src, eg, c, ban, K, cut) {
  const n = N.S.n, INF = 1e9, [v, w] = speeds(c);
  FT = FT || [];
  if (!PAT) { PAT = []; for (const L of N.L) for (const p of L.p) if (p.st.length > 1) PAT.push(p); }
  let at = new Float64Array(n).fill(INF);
  const bAt = new Float64Array(n).fill(INF), bArr = new Float64Array(n).fill(INF), R = [null], out = new Map();
  for (const [i, t] of src) if (t < at[i]) at[i] = bAt[i] = t;
  for (let r = 1; r <= K; r++) {
    const rp = new Int32Array(n).fill(-1), ra = new Int16Array(n), rb = new Int16Array(n), from = new Int32Array(n).fill(-1), hit = [], isHit = new Uint8Array(n);
    for (let pi = 0; pi < PAT.length; pi++) {
      const p = PAT[pi], L = p.L, st = p.st, s = p.s, lim = cut && cut[L.n + '-' + p.d], last = lim != null ? lim : st.length - 1;
      if ((ban && ban.has(L.n)) || special1(L, c)) continue;
      let off = INF, on = -1, tc = 0;
      for (let k = 0; k <= last; k++) {
        if (k) { const h = p.h ? p.h[k] - p.h[k - 1] : 0; tc += Math.max(0, s[k] - s[k - 1] - h) / v + h / w; }
        const i = st[k];
        if (on >= 0 && s[k] - s[on] > 350) {
          const t = off + tc, e = eg.get(i);
          if (e != null) { const key = r + L.n, z = out.get(key); if (!z || t + e < z.t) out.set(key, { t: t + e, r, p, a: on, b: k, R }); }
          if (t < bArr[i]) { bArr[i] = t; if (!isHit[i]) { isHit[i] = 1; hit.push(i); } rp[i] = pi; ra[i] = on; rb[i] = k; }
        }
        if (at[i] < INF && k < last) { const q = waitAt(L, c.k, c.min + at[i], tc); if (q != null && q <= MAXW && at[i] + q - tc < off) { off = at[i] + q - tc; on = k; } }
      }
    }
    R.push({ rp, ra, rb, from });
    if (r === K || !hit.length) break;
    at = new Float64Array(n).fill(INF);
    for (const i of hit) {
      const t = bArr[i] + 1;
      if (t < bAt[i]) { bAt[i] = at[i] = t; from[i] = i; }
      for (const [q, m] of foot(i)) if (t + m < bAt[q]) { bAt[q] = at[q] = t + m; from[q] = i; }
    }
  }
  return Array.from(out.values(), z => {
    const legs = [{ p: z.p, a: z.a, b: z.b }];
    for (let r = z.r - 1; r > 0; r--) { const g = legs[0], i = z.R[r].from[g.p.st[g.a]]; legs.unshift({ p: PAT[z.R[r].rp[i]], a: z.R[r].ra[i], b: z.R[r].rb[i] }); }
    return legs;
  });
}
// andar mais de 10 min pesa mais na escolha, e mais de 18 pesa muito
const pw = m => m <= 10 ? m : m <= 18 ? 10 + (m - 10) * 1.6 : 22.8 + (m - 18) * 2.6;
// outras linhas que saem do mesmo ponto e param no mesmo ponto de descer
function twins(g, c, t) {
  const i = g.p.st[g.a], j = g.p.st[g.b], base = ride(g.p, g.a, g.b, c), seen = new Set([g.p.L.n]), out = [];
  for (const [l, d, ka] of N.S.at[i]) {
    const L = N.L[l], p = L.p[d];
    if (seen.has(L.n) || special1(L, c)) continue;
    const kb = p.st.indexOf(j, ka + 1);
    if (kb < 0 || ride(p, ka, kb, c) > base * 1.25 + 2) continue;
    const w = waitAt(L, c.k, c.min + t, ride(p, 0, ka, c));
    if (w == null || w > MAXW) continue;
    seen.add(L.n); out.push({ p, a: ka, b: kb, w });
  }
  return out.sort((x, y) => x.w - y.w).slice(0, 5);
}
// tempo do caminho: a pé, espera (menor quando mais de uma linha serve) e dentro do ônibus
function timeIt(o, d, legs, c) {
  let t = 0, walk = 0, la = o.lat, lo = o.lon;
  const go = (a, b, ja) => { const m = ja ? 0 : G.dist(la, lo, a, b) * DET; walk += m; t += m / WALK; return m; };
  legs.forEach((g, n) => {
    const i = g.p.st[g.a];
    g.w = go(N.S.lat[i], N.S.lon[i], !n && o.aqui && o.aqui.has(i)); if (n) t += 1;
    const w0 = waitAt(g.p.L, c.k, c.min + t, ride(g.p, 0, g.a, c));
    g.tw = twins(g, c, t);
    const W = [w0 == null ? 30 : w0].concat(g.tw.map(x => x.w));
    g.wait = Math.min(...W, Math.max(2, 1 / W.reduce((s, x) => s + 1 / Math.max(1, x), 0)));
    t += g.wait + (g.b == null ? 0 : ride(g.p, g.a, g.b, c));
    if (g.b != null) { la = N.S.lat[g.p.st[g.b]]; lo = N.S.lon[g.p.st[g.b]]; }
  });
  const end = d ? go(d.lat, d.lon) : 0;
  return { t, legs, end, walk, cost: t + (legs.length - 1) * 6 + (pw(walk / WALK) - walk / WALK) };
}
const keyOf = x => x.legs.map(g => [g.p.L.n].concat(g.tw.map(y => y.p.L.n)).sort().join('/')).join('>');
const servem = x => x.legs.map(g => new Set([g.p.L.n, ...g.tw.map(z => z.p.L.n)])); // as linhas que servem em cada trecho
const repete = Z => Z.some((a, i) => Z.slice(i + 1).some(b => Array.from(b).some(n => a.has(n)))); // troca à toa: a mesma linha já faria os dois trechos
// junta as opções de várias buscas: a melhor, e as que existem sem cada uma das linhas dela
function gather(o, d, src, eg, c, K, ban, tail, cut) {
  const pool = new Map(), add = (B, from) => { for (const legs of explore(from || src, eg, c, B, K, cut)) { const x = timeIt(o, d, tail ? legs.concat(tail(legs)) : legs, c), k = keyOf(x), z = pool.get(k); if (!z || x.cost < z.cost) pool.set(k, x); } };
  const rank = () => Array.from(pool.values()).sort((a, b) => a.cost - b.cost);
  add(ban);
  const top = rank()[0];
  if (top) for (const g of top.legs) if (g.b != null) add(new Set([...(ban || []), g.p.L.n, ...g.tw.map(y => y.p.L.n)]));
  // quem não quer andar: só os pontos bem perto de casa
  const close = src.filter(x => x[1] <= 7);
  if (close.length && close.length < src.length && top && top.legs[0].w > 650) add(ban, close);
  const lim = pool.size ? rank()[0].cost * 1.45 + 15 : 0, out = [];
  for (const x of rank()) {
    if (x.cost > lim || out.length >= 6) break;
    const Z = servem(x);
    if (repete(Z)) continue;
    // não repete uma opção melhor com uma troca a mais, a não ser que a pessoa ande bem menos
    if (out.some(y => y.legs.length < x.legs.length && y.legs.every(g => Z.some(z => z.has(g.p.L.n))) && y.walk - x.walk < 450)) continue;
    out.push(x);
  }
  return out;
}
/* A melhor opção quase nunca sai do ponto mais perto da pessoa. Então a procura desce a escada: de novo, só com os pontos mais perto que o da
   melhor, e outra vez, até o mais perto de todos. O que presta entra na lista (quem escolhe o destaque é caminho.js), e a viagem do ponto mais
   perto vai em out.perto, boa ou não, para a tela dizer por que ele não serve. perto: o ponto mais perto pelas ruas, se o app já sabe */
function degraus(o, d, from, eg, c, K, cut, out, perto, plat) {
  const P = from.filter(x => embarca(x.i).length), J = P.filter(x => plat == null ? o.aqui.has(x.i) && N.tm[x.i] < 0 : x.i === plat), A = J.length ? J : [P.find(x => x.i === perto) || P[0]]; if (!A[0]) return;
  const emb = x => x.legs[0].p.st[x.legs[0].a], dm = new Map(from.map(x => [x.i, x.d])), lim = Math.min(...out.opts.map(x => x.cost)) * 1.45 + 15, rapida = V => V.reduce((a, x) => x.t < a.t ? x : a), dele = V => V.filter(x => A.some(y => y.i === emb(x)));
  const melhor = S => { let b = null; for (const legs of explore(S.map(x => [x.i, pw(x.d * DET / WALK)]), eg, c, null, K, cut)) { const x = timeIt(o, d, legs, c); if ((!b || x.cost < b.cost) && !repete(servem(x))) b = x; } return b; };
  const V = out.opts.slice(), poe = b => { if (b && !V.some(y => emb(y) === emb(b) && keyOf(y) === keyOf(b))) { V.push(b); if (b.cost <= lim) out.opts.push(b); } };
  if (J.length && !dele(V).length) poe(melhor(J));
  for (let b = rapida(V), n = 0; b && n < 6; n++) {
    const S = P.filter(x => x.d < dm.get(emb(b)) - 40); if (!S.length) break;
    b = melhor(S); poe(b);
  }
  const W = dele(V), x = W.length ? rapida(W) : melhor(A), i = x ? emb(x) : A[0].i; out.perto = { i, d: G.dist(o.lat, o.lon, N.S.lat[i], N.S.lon[i]), x, aqui: J.length > 0 };
  if (J.length) out.opts.concat(x || []).forEach(y => { y.aqui = J.some(q => q.i === emb(y)); });
}
// d: destino { lat, lon } ou { p } para chegar até uma linha (sentido p). opt.at: hora de sair (ms); opt.de: só saindo destes pontos; opt.plat: a plataforma
// do terminal em que ela está, se o app sabe
function plan(o, d, opt) {
  opt = opt || {};
  const c = opt.clock || clock(opt.at), K = opt.k || 4, R = opt.r || 1500; if (!o.aqui) o = Object.assign({}, o, { aqui: new Set(aqui(o)) });
  const from = near(o.lat, o.lon, 260, R).filter(x => !opt.de || opt.de.includes(x.i)).map(x => o.aqui.has(x.i) ? { i: x.i, d: 0 } : x), src = from.map(x => [x.i, pw(x.d * DET / WALK)]);
  const eg = new Map(), kOf = new Map(), direct = d.p ? null : G.dist(o.lat, o.lon, d.lat, d.lon) * DET;
  let ban = null, tail = null, to = null;
  if (d.p) { // qualquer ponto da linha serve para embarcar nela, menos o último
    FT = FT || [];
    d.p.st.forEach((i, k) => { if (k < d.p.st.length - 1 && !kOf.has(i)) { kOf.set(i, k); eg.set(i, 0); } });
    for (const i of Array.from(kOf.keys())) for (const [q, m] of foot(i)) if (!(eg.get(q) <= m)) { eg.set(q, m); kOf.set(q, kOf.get(i)); }
    ban = new Set([d.p.L.n]);
    tail = legs => [{ p: d.p, a: kOf.get(legs[legs.length - 1].p.st[legs[legs.length - 1].b]), b: null }];
  } else { to = near(d.lat, d.lon, 260, R); for (const x of to) eg.set(x.i, pw(x.d * DET / WALK)); }
  const out = { walk: direct, opts: [], closed: 0, at: opt.at || null };
  if (!from.length || !eg.size) { if (R < 3000) return plan(o, d, Object.assign({}, opt, { r: R * 1.5 })); out.far = !from.length ? 'o' : 'd'; return out; }
  out.opts = gather(o, d.p ? null : d, src, eg, c, K, ban, tail, opt.cut);
  if (!out.opts.length && R < 3000) { const z = plan(o, d, Object.assign({}, opt, { r: R * 1.5, once: 1 })); if (z.opts.length) return z; }
  if (!out.opts.length && !opt.once) {
    // agora não passa mais: procura a primeira saída dos próximos dias
    const t0 = opt.at || Date.now();
    for (let i = 0; i < 4; i++) for (const h of [5, 6.5, 9]) {
      const L0 = new Date(t0 - 3 * 36e5 + i * 864e5), ms = Date.UTC(L0.getUTCFullYear(), L0.getUTCMonth(), L0.getUTCDate()) + (h + 3) * 36e5;
      if (ms <= t0) continue;
      const z = plan(o, d, { at: ms, once: 1, k: opt.k }); // sem os cortes de agora
      if (z.opts.length) return Object.assign(z, { closed: 1, at: ms });
    }
  }
  if (!d.p && !opt.de && out.opts.length) degraus(o, d, from, eg, c, K, opt.cut, out, opt.perto, opt.plat);
  // o que cada opção tem de melhor
  out.opts.sort((a, b) => a.t - b.t);
  if (out.opts.length > 1) {
    const by = f => out.opts.slice().sort((a, b) => f(a) - f(b))[0], fast = by(x => x.t), few = by(x => x.legs.length * 1e4 + x.t), foot1 = by(x => x.walk);
    fast.tag = 'Mais rápida'; if (few !== fast && few.legs.length < fast.legs.length) few.tag = 'Menos trocas'; if (!foot1.tag && foot1.walk < fast.walk - 350) foot1.tag = 'Anda menos';
  }
  return out;
}

// ---------- caminho a pé pelas ruas ----------
let MP = null;
const WN = Math.pow(2, 25); // unidades do mapa no mundo inteiro (zoom 17)
const toX = lo => (lo + 180) / 360 * WN;
const toY = la => (1 - Math.asinh(Math.tan(la * Math.PI / 180)) / Math.PI) / 2 * WN;
const toLL = (x, y) => [Math.atan(Math.sinh(Math.PI * (1 - 2 * y / WN))) * 180 / Math.PI, x / WN * 360 - 180];
const setMap = m => { MP = m; };
const cellCache = new Map();
function cell(tx, ty) {
  const k = tx + '/' + ty;
  if (cellCache.has(k)) return cellCache.get(k);
  // no site o mapa vem em pedaços (site.js): enquanto o desta área não chega, null
  if (MP && MP.has && !MP.has(tx, ty)) return null;
  const raw = MP && MP.c[k], n0 = MP && MP.o ? MP.o[k] || 0 : 0; // n0: onde começam os nomes de rua deste pedaço
  const o = { roads: [], areas: [] };
  if (raw) {
    const [a, b] = raw.split('#'), ox = tx * 2048, oy = ty * 2048;
    if (a) for (const r of a.split('|')) { const f = r.split(','), n = reader(f[1]).next(); o.roads.push({ c: +f[0], n: n ? n + n0 : 0, P: pts(f[2], ox, oy) }); }
    if (b) for (const r of b.split('|')) { const f = r.split(','); o.areas.push({ k: f[0], R: f.slice(1).map(x => pts(x, ox, oy)) }); }
  }
  cellCache.set(k, o);
  return o;
}
function pts(s, ox, oy) { const r = reader(s), o = []; let x = ox, y = oy; while (r.more()) { x += r.next(); y += r.next(); o.push(x, y); } return o; }
class Heap {
  constructor() { this.a = []; }
  push(v, k) { const a = this.a; let i = a.length; a.push([v, k]); while (i) { const p = (i - 1) >> 1; if (a[p][0] <= a[i][0]) break; const t = a[p]; a[p] = a[i]; a[i] = t; i = p; } }
  pop() { const a = this.a, r = a[0], z = a.pop(); if (a.length) { a[0] = z; let i = 0; for (;;) { let l = 2 * i + 1; if (l >= a.length) break; if (l + 1 < a.length && a[l + 1][0] < a[l][0]) l++; if (a[i][0] <= a[l][0]) break; const t = a[l]; a[l] = a[i]; a[i] = t; i = l; } } return r; }
}
const COST = [0, 5, 1.25, 1.1, 1, 1, 1.05, 1];
function walkRoute(o, d) {
  const x0 = toX(o.lon), y0 = toY(o.lat), x1 = toX(d.lon), y1 = toY(d.lat), mpu = 40075016.7 * Math.cos(o.lat * Math.PI / 180) / WN;
  const straight = Math.hypot(x1 - x0, y1 - y0) * mpu;
  const flat = () => ({ pts: [[o.lat, o.lon], [d.lat, d.lon]], len: straight * DET, steps: [], straight: true });
  if (!MP || straight > 6000) return flat();
  const pad = Math.max(450, straight * .35) / mpu;
  const ax = Math.floor((Math.min(x0, x1) - pad) / 2048), bx = Math.floor((Math.max(x0, x1) + pad) / 2048), ay = Math.floor((Math.min(y0, y1) - pad) / 2048), by = Math.floor((Math.max(y0, y1) + pad) / 2048);
  const node = new Map(), X = [], Y = [], E = [], segs = [];
  const nid = (x, y) => { const k = x * 67108864 + y; let i = node.get(k); if (i == null) { i = X.length; node.set(k, i); X.push(x); Y.push(y); E.push([]); } return i; };
  const C = []; let miss = false;
  for (let tx = ax; tx <= bx; tx++) for (let ty = ay; ty <= by; ty++) { const c = cell(tx, ty); if (c) C.push(c); else miss = true; }
  if (miss) return Object.assign(flat(), { wait: true }); // em linha reta até as ruas chegarem
  for (const c of C) for (const r of c.roads) {
    if (r.c > 7) continue;
    let a = nid(r.P[0], r.P[1]);
    for (let i = 2; i < r.P.length; i += 2) { const b = nid(r.P[i], r.P[i + 1]), w = Math.hypot(X[a] - X[b], Y[a] - Y[b]); E[a].push(b, w, r.c, r.n); E[b].push(a, w, r.c, r.n); segs.push(a, b, r.c, r.n); a = b; }
  }
  if (!segs.length) return flat();
  // liga a pessoa e o ponto à rua mais perto (até 3 candidatas)
  const hook = (x, y) => {
    const c = [];
    for (let i = 0; i < segs.length; i += 4) {
      if (segs[i + 2] === 1) continue;
      const a = segs[i], b = segs[i + 1], dx = X[b] - X[a], dy = Y[b] - Y[a], L2 = dx * dx + dy * dy || 1;
      let t = ((x - X[a]) * dx + (y - Y[a]) * dy) / L2; t = t < 0 ? 0 : t > 1 ? 1 : t;
      const px = X[a] + dx * t, py = Y[a] + dy * t, q = Math.hypot(x - px, y - py);
      if (q * mpu < 320) c.push({ q, a, b, px, py, c: segs[i + 2], n: segs[i + 3] });
    }
    return c.sort((p, q) => p.q - q.q).slice(0, 4).filter((p, i, z) => p.q < z[0].q + 40 / mpu);
  };
  const H0 = hook(x0, y0), H1 = hook(x1, y1);
  if (!H0.length || !H1.length) return flat();
  const n0 = X.length; X.push(x0); Y.push(y0); E.push([]);
  const n1 = X.length; X.push(x1); Y.push(y1); E.push([]);
  const add = (n, h) => { const v = X.length; X.push(h.px); Y.push(h.py); E.push([]); E[n].push(v, h.q * 1.6, 7, 0); E[v].push(n, h.q * 1.6, 7, 0); for (const e of [h.a, h.b]) { const w = Math.hypot(X[e] - h.px, Y[e] - h.py); E[v].push(e, w, h.c, h.n); E[e].push(v, w, h.c, h.n); } return v; };
  const V0 = H0.map(h => add(n0, h)), V1 = H1.map(h => add(n1, h));
  H0.forEach((h, i) => H1.forEach((g, j) => { if (h.a === g.a && h.b === g.b) { const w = Math.hypot(h.px - g.px, h.py - g.py); E[V0[i]].push(V1[j], w, h.c, h.n); } }));
  const D = new Float64Array(X.length).fill(Infinity), PR = new Int32Array(X.length).fill(-1), PN = new Int32Array(X.length), hp = new Heap();
  D[n0] = 0; hp.push(0, n0);
  while (hp.a.length) {
    const [f, u] = hp.pop();
    if (u === n1) break;
    if (f > D[u] + Math.hypot(X[u] - x1, Y[u] - y1) + 1e-6) continue;
    const e = E[u];
    for (let i = 0; i < e.length; i += 4) { const v = e[i], nd = D[u] + e[i + 1] * COST[e[i + 2]]; if (nd < D[v]) { D[v] = nd; PR[v] = u; PN[v] = e[i + 3]; hp.push(nd + Math.hypot(X[v] - x1, Y[v] - y1), v); } }
  }
  if (PR[n1] < 0) return flat();
  const P = [], Nn = [];
  for (let u = n1; u >= 0; u = PR[u]) { P.unshift([X[u], Y[u]]); Nn.unshift(PN[u]); }
  // tira pontos repetidos e monta as curvas
  const Q = [P[0]], QN = [0];
  for (let i = 1; i < P.length; i++) if (Math.hypot(P[i][0] - Q[Q.length - 1][0], P[i][1] - Q[Q.length - 1][1]) > .3) { Q.push(P[i]); QN.push(Nn[i]); }
  const ll = Q.map(p => toLL(p[0], p[1])), m = G.measure(ll);
  const steps = [];
  let cur = null;
  for (let i = 1; i < Q.length; i++) {
    const nm = QN[i] ? MP.n[QN[i] - 1] : '';
    if (!cur) { cur = { s: 0, name: nm, turn: 'ini' }; steps.push(cur); continue; }
    const at = m.cum[i - 1], q0 = G.pointAt(m, at - 14), q1 = G.pointAt(m, at + 14), a = ((G.bearing(ll[i - 1][0], ll[i - 1][1], q1[0], q1[1]) - G.bearing(q0[0], q0[1], ll[i - 1][0], ll[i - 1][1])) % 360 + 540) % 360 - 180;
    if (at - cur.s < 14 && steps.length > 1) { cur.name = nm || cur.name; continue; }
    if (!cur.name && nm && Math.abs(a) < 35 && m.cum[i - 1] - cur.s < 45) { cur.name = nm; continue; }
    if (Math.abs(a) >= 35 || (nm && cur.name && nm !== cur.name)) {
      const t = Math.abs(a) < 20 ? 'reto' : a > 0 ? (a > 140 ? 'volta' : 'dir') : (a < -140 ? 'volta' : 'esq');
      if (m.cum[i - 1] - cur.s < 12 && steps.length > 1 && t === 'reto') { cur.name = nm || cur.name; continue; }
      cur = { s: m.cum[i - 1], name: nm, turn: t }; steps.push(cur);
    }
  }
  const K = [];
  for (const x of steps) { const l = K[K.length - 1]; if (l && x.turn === 'reto' && (!x.name || x.name === l.name)) continue; if (l && m.len - x.s < 14) continue; K.push(x); }
  return { pts: ll, m, len: m.len, steps: K, straight: false };
}

// ---------- busca ----------
const SYN = { st: 'setor', set: 'setor', jd: 'jardim', pq: 'parque', res: 'residencial', vl: 'vila', av: 'avenida', cj: 'conjunto', conj: 'conjunto', pc: 'praca', pca: 'praca', cond: 'condominio', term: 'terminal', shop: 'shopping', hosp: 'hospital', univ: 'universidade', gyn: 'goiania', rod: 'rodovia' };
const NW = {};
('um dois tres quatro cinco seis sete oito nove dez onze doze treze quatorze quinze dezesseis dezessete dezoito dezenove'.split(' ')).forEach((w, i) => { NW[w] = i + 1; });
('vinte trinta quarenta cinquenta sessenta setenta oitenta noventa'.split(' ')).forEach((w, i) => { NW[w] = (i + 2) * 10; });
const digits = s => s.replace(/\b(vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa) e (um|dois|tres|quatro|cinco|seis|sete|oito|nove)\b/g, (_, a, b) => NW[a] + NW[b]).replace(/^(rua|avenida|alameda|travessa) ([a-z]+)$/g, (z, a, b) => NW[b] ? a + ' ' + NW[b] : z).replace(/\b0+(\d)/g, '$1');
let IX = {};
// deixa os nomes sem acento e sem pontuação, mantendo um por linha
const flat = t => ' ' + t.toLowerCase().replace(/[áàâãäéêèíîóôõöúüçñªº]/g, c => PLAIN[c]).replace(/[^a-z0-9\n]+/g, ' ').replace(/([a-z])(\d)/g, '$1 $2').replace(/(\d)([a-z])/g, '$1 $2').replace(/ *\n */g, '\n ');
function index(names, streets) {
  const raw = names.split('\n');
  let b = flat(names);
  if (streets) b = ' ' + b.slice(1).split('\n ').map(digits).join('\n ');
  return lines(raw, b);
}
function lines(raw, b) {
  const n = raw.length, st = new Int32Array(n + 1);
  let p = 0;
  for (let i = 0; i < n; i++) { st[i] = p; const q = b.indexOf('\n', p); p = q < 0 ? b.length + 1 : q + 1; }
  st[n] = b.length + 1;
  return { raw, b, st, n };
}
function unpack(d, n) {
  const r = reader(d), o = { lat: new Float32Array(n), lon: new Float32Array(n), h: new Uint16Array(n), r: new Uint16Array(n) };
  let a = 0, b = 0, h = 0, q = 0;
  for (let i = 0; i < n; i++) { a += r.next(); b += r.next(); h += r.next(); q += r.next(); o.lat[i] = a / 1e5; o.lon[i] = b / 1e5; o.h[i] = h; o.r[i] = q; }
  return o;
}
function setPlaces(L) {
  IX.c = L.c; IX.k = L.k || [];
  for (const [k, v] of [['h', L.h], ['r', L.r], ['l', L.l]]) { const x = index(v.n, k === 'r'); IX[k] = Object.assign(x, unpack(v.d, x.n)); learn(x.b); }
}
function setEst(E) { const x = index(E.n); learn(x.b); IX.e = Object.assign(x, unpack(E.d, x.n), { s: E.s.split('\n'), q: E.q || '' }); }
// o mesmo, aos poucos: devolve a vez para a tela a cada pedaço
async function setEstSlow(E) {
  const pause = () => new Promise(ok => setTimeout(ok, 0)), raw = E.n.split('\n'), n = raw.length, B = [];
  await pause();
  for (let i = 0; i < n; i += 9000) { const b = flat(raw.slice(i, i + 9000).join('\n')); B.push(b); learn(b); await pause(); }
  const x = lines(raw, B.join('\n')), r = reader(E.d), o = { lat: new Float32Array(n), lon: new Float32Array(n), h: new Uint16Array(n), r: new Uint16Array(n) };
  await pause();
  let a = 0, b = 0, h = 0, q = 0;
  for (let i = 0; i < n; i++) { a += r.next(); b += r.next(); h += r.next(); q += r.next(); o.lat[i] = a / 1e5; o.lon[i] = b / 1e5; o.h[i] = h; o.r[i] = q; if (i % 30000 === 29999) await pause(); }
  IX.e = Object.assign(x, o, { s: E.s.split('\n'), q: E.q || '' });
}
const ready = () => ({ lug: !!IX.h, est: !!IX.e });
const lineOf = (x, p) => { let lo = 0, hi = x.n; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (x.st[m] <= p) lo = m; else hi = m; } return lo; };
const VIA = new Set(['rua', 'avenida', 'alameda', 'travessa', 'viela', 'praca', 'rodovia', 'estrada', 'via']);
function scan(x, toks, hoodOk, cap, o) {
  // procura pela palavra mais longa ("rua" por último, que está em quase tudo) e confere as outras no nome (ou no setor)
  const order = toks.slice().sort((a, b) => VIA.has(a) - VIA.has(b) || b.length - a.length), out = [], lim = o ? 8000 : cap;
  for (const key of order) {
    const k = ' ' + key, others = toks.filter(t => t !== key);
    let p = -1, last = -1, tries = 0;
    while ((p = x.b.indexOf(k, p + 1)) >= 0 && out.length < lim && tries++ < 60000) {
      const i = lineOf(x, p);
      if (i === last) continue;
      last = i;
      const s = x.b.slice(x.st[i], x.st[i + 1] - 1);
      if (others.every(t => s.includes(' ' + t) || (hoodOk && (' ' + IX.hb[x.h[i]]).includes(' ' + t)))) out.push(i);
    }
    if (out.length || !hoodOk) break;
  }
  if (out.length <= cap) return out;
  // "rua 1" e "farmácia" existem às centenas: ficam as de nome igual e as mais perto da pessoa, e não as primeiras da lista
  const n = toks.join(' ').length + 1, w = i => (x.st[i + 1] - 1 - x.st[i] === n ? 0 : 1) + ((x.lat[i] - o.lat) ** 2 + (x.lon[i] - o.lon) ** 2) / 9;
  return out.map(i => [w(i), i]).sort((a, b) => a[0] - b[0]).slice(0, cap).map(a => a[1]);
}
// quantas letras mudar para ir de uma palavra à outra (duas letras trocadas de lugar contam como uma)
function lev(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let o = null, p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const q = [i]; let m = i; for (let j = 1; j <= b.length; j++) { q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (o && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) q[j] = Math.min(q[j], o[j - 2] + 1); if (q[j] < m) m = q[j]; } if (m > max) return max + 1; o = p; p = q; }
  return p[b.length];
}
// ---- erro de digitação: palavras que existem nos nomes, por letra inicial
const VOC = new Map(); // letra → Map(palavra → vezes)
function learn(b) { for (const w of b.split(/[ \n]+/)) if (w.length > 3 && !(w.charCodeAt(0) < 58)) { let m = VOC.get(w[0]); if (!m) VOC.set(w[0], m = new Map()); m.set(w, (m.get(w) || 0) + 1); } }
const SND = new Map(); // como a palavra soa: "jorje" e "jorge", "shoping" e "shopping"
function sound(w) {
  let k = SND.get(w);
  if (k == null) { k = w.replace(/ph/g, 'f').replace(/th/g, 't').replace(/y/g, 'i').replace(/w/g, 'v').replace(/k/g, 'c').replace(/[cs]h/g, 'x').replace(/(ss|xc|sc|c)(?=[ei])/g, 's').replace(/g(?=[ei])/g, 'j').replace(/x(?=[^aeiou])/g, 's').replace(/z/g, 's').replace(/n(?=[pb])/g, 'm').replace(/^h/, '').replace(/(.)\1+/g, '$1').replace(/e$/, 'i').replace(/o$/, 'u'); SND.set(w, k); }
  return k;
}
const NEARL = { k: 'cq', c: 'kqsx', s: 'cz', z: 's', g: 'j', j: 'g', w: 'v', v: 'w', y: 'i', i: 'yh', h: 'aeiou', a: 'h', e: 'h', o: 'h', u: 'h', p: 'f', f: 'p', x: 'c' };
// letras vizinhas no teclado: trocar uma pela outra é mais comum
const KEYS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'], KP = {};
KEYS.forEach((r, y) => r.split('').forEach((l, x) => { KP[l] = [x + y * .5, y]; }));
const slip = (a, b) => { if (a.length !== b.length) return 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) { if (a[i] === b[i + 1] && a[i + 1] === b[i]) return 0; const p = KP[a[i]], q = KP[b[i]]; return p && q && Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.5 ? 0 : .35; } return 0; };
const known = t => { const m = VOC.get(t[0]); if (!m) return false; if (m.has(t)) return true; for (const w of m.keys()) if (w.startsWith(t)) return true; return false; };
const count = t => { const m = VOC.get(t[0]); return m && m.get(t) || 0; };
const FX = new Map();
// palavras parecidas com t, da mais provável para a menos: mesma pronúncia, uma letra a mais, a menos ou trocada
function fixes(t) {
  if (t.length < 4 || /\d/.test(t)) return [];
  if (FX.has(t)) return FX.get(t);
  const k = sound(t), max = t.length > 7 ? 2 : 1, c = [];
  for (const l of t[0] + (NEARL[t[0]] || '')) for (const [w, n] of VOC.get(l) || []) {
    const e = w.length - t.length;
    if (e < -max || w === t) continue;
    let d = 9;
    if (e < 5) { const q = sound(w); if (q === k) d = .4; else if (k.length > 3 && q.length > k.length && q.startsWith(k)) d = .7; }
    if (d > 8 && l === t[0]) d = e > max ? (t.length > 5 ? lev(t, w.slice(0, t.length), 1) + .4 : 9) : lev(t, w, max) + slip(t, w);
    if (d <= max + .4) c.push([d - Math.min(.5, Math.log10(n + 1) * .12), w]);
  }
  const r = c.sort((a, b) => a[0] - b[0]).slice(0, 4).map(x => x[1]);
  if (FX.size > 300) FX.clear(); FX.set(t, r);
  return r;
}
const like = (t, w) => w.startsWith(t) || (t.length >= 4 && lev(t, w, t.length >= 7 ? 2 : 1) <= (t.length >= 7 ? 2 : 1));
const GEN = new Set(['setor', 'jardim', 'parque', 'residencial', 'vila', 'conjunto', 'bairro', 'rua', 'avenida', 'terminal', 'condominio']);
function searchLines(q) {
  const t = String(q || '').trim(), k = G.lineKey(t.replace(/^(linha|onibus|ônibus)\s+/i, '').replace(/\s/g, ''));
  if (!k) return [];
  const pad = /^\d{1,3}$/.test(k) ? k : null, ex = [], pre = [], nm = [];
  const toks = nrm(t).split(' ').filter(Boolean).map(w => SYN[w] || w);
  for (const L of N.L) {
    const lk = G.lineKey(L.n);
    if (lk === k) ex.push(L);
    else if (pad ? L.n.startsWith(t) || lk.startsWith(pad) : k.length > 1 && lk.startsWith(k)) pre.push(L);
    else if (!pad && t.length >= 3) { const s = ' ' + (L.nm || (L.nm = nrm(L.name).split(' ').map(w => SYN[w] || (w === 't' ? 'terminal' : w)).join(' '))); if (toks.every(w => s.includes(' ' + w))) nm.push(L); }
  }
  return ex.concat(pre, nm);
}
// jeitos diferentes de escrever a mesma coisa: procura por todos
const EQV = [['auto escola', 'cfc'], ['farmacia', 'drogaria'], ['padaria', 'panificadora'], ['supermercado', 'mercado'], ['escola', 'colegio'], ['posto de gasolina', 'posto'], ['posto de gasolina', 'auto posto'], ['salao de beleza', 'cabeleireiro'], ['consultorio', 'clinica'], ['doutor', 'dr'], ['doutora', 'dra'], ['professor', 'prof'], ['padre', 'pe'], ['coronel', 'cel'], ['general', 'gal'], ['presidente', 'pres'], ['governador', 'gov'], ['engenheiro', 'eng'], ['santo', 'sto'], ['santa', 'sta'], ['sao', 's'], ['upa', 'pronto atendimento'], ['ubs', 'unidade basica de saude'], ['posto de saude', 'unidade basica de saude'], ['cmei', 'centro municipal de educacao infantil'], ['cras', 'centro de referencia de assistencia social'], ['delegacia', 'distrito policial']];
const JOIN = [['autoescola', 'auto escola'], ['autoposto', 'auto posto'], ['lavajato', 'lava jato'], ['pitdog', 'pit dog'], ['petshop', 'pet shop'], ['autopecas', 'auto pecas'], ['minimercado', 'mini mercado'], ['self service', 'self service']];
// palavras que dizem o tipo do lugar, não o nome dele
const KIND = new Set('auto escola cfc loja lojas farmacia drogaria restaurante bar salao clinica consultorio oficina mercado supermercado hipermercado mercearia posto igreja academia hotel motel colegio padaria panificadora lanchonete distribuidora galeria edificio shopping centro hospital maternidade condominio residencial faculdade universidade banco agencia pizzaria hamburgueria sorveteria acougue otica papelaria pet shop barbearia estetica studio espaco grupo empresa instituto de da do e'.split(' '));
// e as dos lugares de referência (parque, estádio, praça): "vaca brava" é o parque, "flamboyant" é o shopping. A "Rodoviária de Goiânia", em
// Goiânia, é a que a pessoa procura quando escreve só "rodoviária"
const REF = new Set('parque estadio ginasio praca lago teatro museu jardim terminal memorial paroquia catedral'.split(' ')), FIM = new Set('center mall plaza municipal estadual'.split(' '));
const core = (s, ref, city) => {
  let w = s.split(' '); if (city && s.endsWith(' de ' + city)) w = w.slice(0, -1 - city.split(' ').length);
  while (w.length > 1 && (KIND.has(w[w.length - 1]) || FIM.has(w[w.length - 1]))) w.pop();
  let i = 0; while (i < w.length - 1 && (KIND.has(w[i]) || (ref && REF.has(w[i]) && (!i || w[i] !== 'jardim')))) i++; return w.slice(i).join(' ');
};
// todas as palavras digitadas estão no nome, em outra ordem: vale mais quanto menos palavras sobram
const sameWords = (nn, z) => { const a = nn.split(' ').filter(w => !SMALL.has(w)), b = z.split(' ').filter(w => !SMALL.has(w)); return b.length > 1 && b.every(t => a.some(w => w.startsWith(t))) ? 40 * b.length / Math.max(a.length, b.length) : 0; };
const SMALL = new Set(['de', 'da', 'do', 'dos', 'das', 'e']), semMiudas = q => { const w = q.split(' '), z = w.filter(t => !SMALL.has(t)); return z.some(t => !VIA.has(t)) ? z : w; };
const BIG = { 'Goiânia': 5, 'Aparecida de Goiânia': 4, 'Trindade': 2, 'Senador Canedo': 2, 'Goianira': 2 };
// texto que termina com o nome de uma cidade: { head: o resto, i: qual cidade }
const CITY2 = { 'aparecida de goiania': 'aparecida', 'senador canedo': 'canedo', 'santo antonio de goias': 'santo antonio', 'abadia de goias': 'abadia', 'terezopolis de goias': 'terezopolis', 'bela vista de goias': 'bela vista' };
function cityTail(v) {
  if (!IX.cn) IX.cn = IX.c.map(nrm);
  let b = null;
  IX.cn.forEach((n, i) => { for (const f of [n, CITY2[n]]) if (f && v.endsWith(' ' + f) && (!b || f.length > b.f.length)) b = { f, i }; });
  if (!b) return null;
  const h = v.slice(0, -b.f.length - 1).split(' '); while (h.length && (SMALL.has(h[h.length - 1]) || h[h.length - 1] === 'em')) h.pop();
  return h.length && h.join('').length > 2 && !(h.length === 1 && GEN.has(h[0])) ? { head: h.join(' '), i: b.i } : null;
}
// quick: não tenta corrigir a digitação (quem está digitando ainda não terminou). weak na resposta: valeria tentar
function search(q, o, max, quick) {
  let q0 = digits(nrm(q));
  for (const [a, b] of JOIN) q0 = (' ' + q0 + ' ').replace(' ' + a + ' ', ' ' + b + ' ').trim();
  let toks = q0.split(' ').filter(Boolean).map(w => SYN[w] || w);
  const Q = toks.join(' ');
  if (!Q) return [];
  // a mesma busca com a outra palavra (farmácia e drogaria, auto escola e CFC...)
  const Qs = [Q];
  for (const [a, b] of EQV) for (const [x, y] of [[a, b], [b, a]]) if ((' ' + Q + ' ').includes(' ' + x + ' ') && Qs.length < 4) { const v = (' ' + Q + ' ').replace(' ' + x + ' ', ' ' + y + ' ').trim(); if (!Qs.includes(v)) Qs.push(v); }
  const cityOf = s => s.slice(s.lastIndexOf(', ') + (s.includes(', ') ? 2 : 1)), mc = o && IX.h ? near(o.lat, o.lon, 1, 2500)[0] : null, myCity = mc ? cityOf(stopSub(mc.i)) : '';
  const out = [], dk = (la, lo) => o ? G.dist(o.lat, o.lon, la, lo) / 1000 : 0;
  const syn = s => nrm(s).replace(/\b0+(\d)/g, '$1').split(' ').map(z => SYN[z] || z).join(' ');
  const put = (kind, name, sub, la, lo, w, xtra) => { const nn = syn(name), ci = nrm(cityOf(sub)), st = kind === 'setor', c1 = st || kind === 'terminal' ? nn.replace(/^(terminal|setor|bairro) /, '') : core(nn, false, ci), c2 = kind === 'lugar' || kind === 'terminal' ? core(nn, true, ci) : c1, si = kind === 'cidade' ? CITY2[nn] : name.includes(' - ') ? syn(name.split(' - ')[0]) : ''; out.push(Object.assign({ kind, name, sub, lat: la, lon: lo, w, x: xtra, sc: w + (Qs.reduce((m, z) => Math.max(m, nn === z ? 60 : [c1, c2, si && core(si)].includes(core(z)) ? (c1 === z || c2 === z) && !KIND.has(z) && nn.endsWith(' de ' + ci) ? myCity && ci === nrm(myCity) ? 72 : 64 : 50 : st && nn.replace(/^(jardim|parque|vila|residencial|conjunto|loteamento) /, '') === z ? 36 : nn.startsWith(z + ' ') ? 26 : nn.startsWith(z) ? 18 : (' ' + nn).includes(' ' + z) ? 14 : sameWords(nn, z)), 0)) + (BIG[cityOf(sub)] || 0) + (myCity && cityOf(sub) === myCity ? 5 : 0) - Math.min(24, dk(la, lo) * .8) - nn.length * .12 }, xtra)); };
  // na busca de um app de ônibus, "isidória" e "praça a" são os terminais
  for (const T of N.T) { const nt = syn(T.name), w = nt.split(' '), qq = toks; if (qq.every(t => w.some(z => like(t, z))) && qq.some(t => t !== 'terminal' || qq.length === 1)) put('terminal', T.name, 'Terminal de ônibus', T.lat, T.lon, nt === 'terminal ' + Q ? 44 : qq.length === 1 && qq[0] !== 'terminal' ? 30 : 64, { T }); }
  if (/^\d{1,5}$/.test(q.trim()) && N.byId.has(q.trim())) { const s = stop(N.byId.get(q.trim())); put('ponto', 'Ponto ' + s.id, s.name + ', ' + s.sub, s.lat, s.lon, 20, { stop: s.i }); }
  if (IX.h) {
    if (!IX.hb) { IX.hb = Array.from({ length: IX.h.n }, (_, i) => IX.h.b.slice(IX.h.st[i] + 1, IX.h.st[i + 1] - 1)); }
    const city = i => IX.c[IX.h.h[i]] || '', sub = i => IX.h.raw[i] + ', ' + city(i);
    if (toks.join(' ').length > 2) for (const [n, la, lo] of IX.k) { const w = nrm(n); if ((' ' + w).includes(' ' + Q)) put('cidade', n, 'Centro da cidade', la, lo, 58); }
    const run = IX.run = (tk, exact) => {
      let H = scan(IX.h, tk, false, 60);
      const real = tk.filter(t => !GEN.has(t));
      if (!exact && H.length < 2 && real.length) { const z = []; IX.hb.forEach((s, i) => { const w = s.split(' '); if (real.every(t => w.some(v => like(t, v)))) z.push(i); }); H = H.concat(z.filter(i => !H.includes(i)).slice(0, 25)); }
      H.forEach(i => put('setor', IX.h.raw[i], city(i), IX.h.lat[i], IX.h.lon[i], 34 + Math.min(8, IX.h.r[i] / 1500)));
      const hoodOk = tk.length > 1;
      scan(IX.l, tk, hoodOk, 200, o).forEach(i => put('lugar', IX.l.raw[i], sub(IX.l.h[i]), IX.l.lat[i], IX.l.lon[i], 24 + IX.l.r[i] * 14));
      scan(IX.r, tk, hoodOk, 400, o).forEach(i => put('rua', IX.r.raw[i], sub(IX.r.h[i]), IX.r.lat[i], IX.r.lon[i], /^(rua|avenida|alameda|t|c)\b/.test(Q) || /\d/.test(Q) ? 30 : 14));
      if (IX.e) scan(IX.e, tk, hoodOk, 500, o).forEach(i => put('estab', IX.e.raw[i], (IX.e.s[IX.e.r[i]] ? IX.e.s[IX.e.r[i]] + ', ' : '') + sub(IX.e.h[i]), IX.e.lat[i], IX.e.lon[i], 15 + ((IX.e.q.charCodeAt(i) || 57) - 55) * 1.2));
    };
    Qs.forEach(v => run(v.split(' ')));
    // "cartório goianira", "upa de trindade": o que procurar e a cidade
    for (const v of Qs.slice()) {
      const c = cityTail(v); if (!c) continue;
      if (!Qs.includes(c.head)) Qs.push(c.head);
      for (const [k, x, w] of [['lugar', IX.l, 56], ['estab', IX.e, 48], ['rua', IX.r, 34]]) if (x) scan(x, semMiudas(c.head), false, 4000).forEach(i => { if (IX.h.h[x.h[i]] === c.i) put(k, x.raw[i], (k === 'estab' && x.s[x.r[i]] ? x.s[x.r[i]] + ', ' : '') + sub(x.h[i]), x.lat[i], x.lon[i], w); });
    }
    // "Avenida T-63, 1234": sem resultado com o número da casa, procura sem ele
    if (!out.length && toks.length > 1 && /^\d+$/.test(toks[toks.length - 1])) { toks = toks.slice(0, -1); run(toks); }
    // "loja delta": sem resultado com a palavra do tipo de lugar, procura só pelo nome
    if (!out.length) { const nm = toks.filter(t => !KIND.has(t)); if (nm.length && nm.length < toks.length && nm.join('').length > 2) { Qs.push(nm.join(' ')); run(nm); } }
    // "Via Veneto Parque Amazonas": setor escrito quase certo junto do nome do lugar
    if (!out.length && toks.length > 2) for (let c = toks.length - 1; c > 0 && !out.length; c--) {
      const tail = toks.slice(c).filter(t => !GEN.has(t)), head = toks.slice(0, c);
      if (!tail.length) continue;
      const hs = new Set(); IX.hb.forEach((s, i) => { const w = s.split(' '); if (tail.every(t => w.some(v => like(t, v)))) hs.add(i); });
      if (!hs.size) continue;
      for (const [k, x] of [['lugar', IX.l], ['rua', IX.r], ['estab', IX.e]]) if (x) scan(x, head, false, 3000).forEach(i => { if (hs.has(x.h[i])) put(k, x.raw[i], sub(x.h[i]), x.lat[i], x.lon[i], 40); });
    }
  }
  // nenhum nome tem todas as palavras digitadas: procura com a grafia que existe nos nomes ("via venetto", "araujo jorje")
  let fix = '', weak = false;
  if (IX.h && Q.length > 3) {
    const full = (r, tk) => { const z = ' ' + nrm(r.name + ' ' + r.sub).split(' ').map(w => SYN[w] || w).join(' '); return tk.every(t => z.includes(' ' + t)); };
    const hit = Qs.some(v => { const tk = v.split(' '); return out.some(r => full(r, tk)); }), T0 = hit ? Q.split(' ') : semMiudas(Q);
    weak = !hit || T0.some(t => t.length > 4 && count(t) > 0 && count(t) < 3); // palavra que só aparece escrita errada
    if (weak && !quick) {
      const A = T0.map(fixes), bad = T0.map((t, i) => A[i].length > 0 && (hit ? count(t) < 3 && !!count(t) && count(A[i][0]) > 60 : !known(t))), tries = [], seen = new Set([Q]);
      const tryOne = v => { const z = v.join(' '); if (!seen.has(z)) { seen.add(z); tries.push(v); } };
      if (bad.some(Boolean)) for (let j = 0; j < 3; j++) tryOne(T0.map((t, i) => bad[i] ? A[i][Math.min(j, A[i].length - 1)] : t));
      if (!hit) T0.forEach((t, i) => A[i].slice(0, 3).forEach(a => tryOne(T0.map((z, j) => j === i ? a : z))));
      for (const v of tries.slice(0, 8)) {
        const n = out.length; IX.run(v, true);
        for (const [a, la, lo] of IX.k) if (nrm(a) === v.join(' ')) put('cidade', a, 'Centro da cidade', la, lo, 48);
        if (out.some(r => full(r, v))) { fix = v.join(' '); Qs.push(fix); for (const r of out.splice(0)) put(r.kind, r.name, r.sub, r.lat, r.lon, r.w, r.x); break; }
        out.length = n;
      }
      // "avenida Meco de Faria": é Rua Meco Faria
      const nm = semMiudas(Q).filter(t => !VIA.has(t));
      if (!out.length && nm.length && nm.length < T0.length && /[a-z]{4}/.test(nm.join(' '))) { Qs.push(nm.join(' ')); IX.run(nm, true); }
    }
  }
  out.sort((a, b) => b.sc - a.sc);
  const res = [], seen = new Set();
  res.fix = fix; res.weak = weak && !fix;
  for (const r of out) { const k = nrm(r.name) + (r.lat * 250 | 0) + '|' + (r.lon * 250 | 0); if (seen.has(k)) continue; seen.add(k); res.push(r); if (res.length >= (max || 24)) break; }
  return res;
}

const LCN = { load, get N() { return N; }, geom, paradas, nparadas, antesDe, line, stop, stopName, stopSub, near, nearestOn, linesAt, embarca, aqui, plataformas, lados, costume, clock, holiday, status, special, hhmm, plan, setMap, get MP() { return MP; }, cell, reader, pts, toX, toY, toLL, WN, walkRoute, setPlaces, setEst, setEstSlow, ready, searchLines, search, nrm, WALK, DET, speeds, base, ride, aprendido, desceEm, rideFrom, sBefore, sAfter, waitAt, termOf, shortAt };
if (typeof module !== 'undefined' && module.exports) module.exports = LCN; else root.LCN = LCN;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Linha ✓ — em que parte da viagem a pessoa está: a pé, no ponto, dentro do ônibus (andando ou parado) ou já fora dele.
   Junta as posições do celular, os passos que o sensor de movimento sente e o caminho da viagem. Não toca na tela nem na internet:
   o app.js conta o que chega e mostra o que mudou. test/etapa.test.js faz viagens simuladas, com GPS ruim, sinal que some e
   sensor que erra.
   O que não se sabe aqui: com o ônibus parado no terminal, quem já sentou nele e quem está em pé na plataforma têm quase a mesma
   posição. A pessoa pode dizer no botão; no app do celular, sinal.js e lugar.js dão um palpite, que não muda a etapa; e a dúvida
   acaba quando o ônibus anda. Por isso, perto da hora de sair, as telas não afirmam que ela está fora. */
(function (root) {
'use strict';
const NODE = typeof require === 'function' && typeof module !== 'undefined';
const G = NODE ? require('./geo.js') : root.LCG, C = NODE ? require('./net.js') : root.LCN;
const MIN = 6e4;

// ---------- passos ----------
// A força total (m/s²) sentida pelo celular, em pedaços de 50 ms. Andando, ela balança forte e no compasso dos passos.
// Medido com 4,4 h de caminhada e 9,6 h de ônibus de verdade (dados abertos QROWD TMD, 2018): olhando 8 s, percebe 82% da
// caminhada e se engana em 0,4% do ônibus, contando quem andou dentro dele
const Q = 50, W = 80; // 4 segundos por vez, um resultado por segundo
function balanco(x) { // x: 100 pedaços. Devolve [força do balanço, quanto ele se repete]
  const n = x.length, S = [0], y = [];
  for (let i = 0; i < n; i++) S.push(S[i] + x[i]);
  for (let i = 10; i < n - 10; i++) y.push(x[i] - (S[i + 11] - S[i - 10]) / 21); // tira o peso do celular
  const z = y.map((v, i) => ((y[i - 1] == null ? v : y[i - 1]) + v + (y[i + 1] == null ? v : y[i + 1])) / 3), k = z.length;
  let a = 0; for (const v of z) a += v; a /= k;
  let e = 0; for (let i = 0; i < k; i++) { z[i] -= a; e += z[i] * z[i]; }
  let r = 0;
  if (e > 0) for (let q = 7; q <= 30; q++) { let c = 0; for (let i = 0; i + q < k; i++) c += z[i] * z[i + q]; r = Math.max(r, c / e * k / (k - q)); } // de 0,35 a 1,5 s: passo e passada
  return [Math.sqrt(e / k), r];
}
// t em ms, m = força total. Aceita qualquer ritmo de 15 por segundo para cima
function sente(N, t, m) {
  if (!(m >= 0 && m < 200)) return;
  const k = Math.floor(t / Q); let P = N.mov;
  if (!P || k < P.k || k - P.k > 40) { N.mov = { k, sum: m, n: 1, t, B: [], W: P && t > P.t ? P.W : [], pe: P && P.pe, up: P && P.up, anda: P && P.anda }; return; } // sem leitura por mais de 2 s: recomeça
  if (k === P.k) { P.sum += m; P.n++; P.t = t; return; }
  const a = P.sum / P.n, gap = k - P.k, s0 = Math.floor(P.k / 20);
  for (let i = 0; i < gap; i++) P.B.push(a + (m - a) * i / gap);
  if (P.B.length > W + 20) P.B.splice(0, P.B.length - W - 20);
  P.k = k; P.sum = m; P.n = 1; P.t = t;
  if (Math.floor(k / 20) !== s0 && P.B.length === W + 20) { const [f, r] = balanco(P.B); anota(P, t, f >= .9 && r >= .42 ? 1 : 0); }
}
function anota(P, t, pe) { P.W.push([t, pe]); if (P.W.length > 90) P.W.shift(); if (pe && P.pe && t - P.pe < 6000) P.up = t; if (pe) { P.pe = t; if (!P.anda && conta(P, t, 10000) >= .6) P.anda = 1; } } // up: a última vez em que andou mesmo
// Nem todo mundo dá passos que o sensor sente: quem usa cadeira de rodas, quem arrasta o pé, quem leva o celular na bolsa ou no
// carrinho do bebê. anda: 1 se já sentiu esta pessoa andar, 0 se ela saiu do lugar a pé e ele não sentiu nada. Só com 1 a falta de
// passos quer dizer que ela está parada ou no ônibus; sem isso, tudo é decidido pela posição
function aprende(N, now) {
  const P = N.mov; if (!P || now - P.t > 5000 || N.phase !== 'walk') return;
  const v = vel(N, now, 30000), dt = Math.min(5000, now - (P.ta || now)); P.ta = now;
  if (v && v.v > .6 && v.v < 2.4 && conta(P, now, 30000) < .15) { P.sem = (P.sem || 0) + dt; if (P.sem > 30000) P.anda = 0; } else P.sem = 0;
}
// parte dos últimos ms em que a pessoa deu passos (0 a 1); null: sem sensor agora, ou ele não serve para esta pessoa
const passos = (N, now, ms) => N.mov && N.mov.anda === 1 ? conta(N.mov, now, ms) : null;
function conta(P, now, ms) {
  if (now - P.t > 5000) return null;
  let n = 0, s = 0; for (let i = P.W.length - 1; i >= 0 && now - P.W[i][0] <= ms; i--) { n++; s += P.W[i][1]; }
  return n >= Math.min(3, ms / 2500) ? s / n : null;
}

// ---------- posições ----------
const peso = f => 1 / Math.pow(Math.max(6, f.acc), 2);
const pulo = (a, b) => G.dist(a.lat, a.lon, b.lat, b.lon) > 28 * Math.max(1, Math.abs(b.t - a.t) / 1000) + a.acc + b.acc + 15;
// Posição nova { t, lat, lon, acc }; devolve se ela valeu. O celular às vezes se localiza pelo Wi-Fi do próprio ônibus e pula
// para longe: um pulo maior que o possível fica de fora, até virem quatro seguidas de acordo entre si
function posicao(N, f) {
  const F = N.F, l = F[F.length - 1];
  if (!(f.acc <= 120) || (l && f.t <= l.t)) return false;
  if (l && pulo(l, f)) {
    const X = N.X = N.X.filter(x => f.t - x.t < 20000); if (X.length && pulo(X[X.length - 1], f)) X.length = 0;
    X.push(f);
    if (X.length < 4 || f.t - X[0].t < 3000 || f.t - l.t < 3000) return false;
    F.length = 0; F.push(...X); N.X = []; N.volt = N.far ? 0 : f.t;
  } else {
    if (l && f.t - l.t > 40000) N.volt = N.far ? 0 : f.t; // o sinal voltou depois de um sumiço, e antes dele ela ainda estava no ponto
    F.push(f); N.X = []; while (F.length > 1 && f.t - F[0].t > 120000) F.shift();
  }
  // quando passou por último no ponto de cada ônibus que ainda vai pegar
  for (let j = N.i, n = 0; j < N.I.length && n < 2; j++) {
    const g = N.I[j]; if (g.k !== 'b' || (j === N.i && N.phase === 'ride')) continue; n++;
    for (const q of [g].concat(g.tw || [])) { const A = C.stop(q.p.st[q.a]); if (G.dist(f.lat, f.lon, A.lat, A.lon) < (term(A.i) ? 110 : 60) + f.acc * .5) { N.near[j] = f.t; N.np[j] = N.np[j] || f.t; } }
  }
  return true;
}
const term = i => C.N.tm[i] >= 0; // ponto dentro de terminal
const noTerm = (l, i) => C.N.T[C.N.tm[i]].st.some(j => C.N.S.at[j].length && G.dist(l.lat, l.lon, C.N.S.lat[j], C.N.S.lon[j]) < 35 + l.acc * .3); // já está entre as plataformas dele
const atual = (N, now, ms) => { const l = N.F[N.F.length - 1]; return l && now - l.t <= ms && l.acc <= 90 ? l : null; };
// reta que melhor passa por [t, v, peso]: quanto v muda por segundo
function reta(X) {
  let w = 0, t = 0, v = 0; for (const x of X) { w += x[2]; t += x[2] * x[0]; v += x[2] * x[1]; } t /= w; v /= w;
  let a = 0, b = 0; for (const x of X) { const d = (x[0] - t) / 1000; a += x[2] * d * d; b += x[2] * d * (x[1] - v); }
  return a > 0 ? b / a : 0;
}
// quanto os pontos seguem mesmo uma reta, de 0 a 1. As posições do GPS e as do Android ficam às vezes 100 m uma da outra: indo e vindo entre as duas, parece que a pessoa anda
function firme(X) {
  const n = X.length, t = X.reduce((a, x) => a + x[0], 0) / n, v = X.reduce((a, x) => a + x[1], 0) / n; let a = 0, b = 0, c = 0;
  for (const x of X) { const d = (x[0] - t) / 1000, e = x[1] - v; a += d * d; b += d * e; c += e * e; } return a > 0 && c > 0 ? b * b / (a * c) : 0;
}
// velocidade (m/s) e rumo nos últimos ms, sem se enganar com o balanço do GPS
function vel(N, now, ms) {
  const F = N.F.filter(f => now - f.t <= ms); if (F.length < 3) return null;
  const a = F[0], z = F[F.length - 1]; if (z.t - a.t < ms * .55) return null;
  const kx = Math.cos(a.lat * Math.PI / 180) * 111195, x = reta(F.map(f => [f.t, (f.lon - a.lon) * kx, peso(f)])), y = reta(F.map(f => [f.t, (f.lat - a.lat) * 111195, peso(f)]));
  return { v: Math.hypot(x, y), hd: (Math.atan2(x, y) * 180 / Math.PI + 360) % 360 };
}
// está em um carro ou em um ônibus: em 8 segundos, saiu do lugar mais do que o GPS balança, e sempre para a frente
function veloz(N, now) {
  const F = N.F.filter(f => now - f.t <= 8000 && f.acc <= 60); if (F.length < 4) return false;
  const v = vel(N, now, 8000), a = F[0], z = F[F.length - 1]; if (!v || v.v < 4.5) return false;
  const h = v.hd * Math.PI / 180, kx = Math.cos(a.lat * Math.PI / 180) * 111195, X = F.map(f => [f.t, (f.lon - a.lon) * kx * Math.sin(h) + (f.lat - a.lat) * 111195 * Math.cos(h)]);
  return X[X.length - 1][1] > 24 + z.acc && firme(X) >= .85;
}
const pes = (N, now, ms) => { const v = vel(N, now, ms); return !!v && v.v > .6 && v.v < 2.2; }; // anda em velocidade de gente
const parou = (N, now, ms) => { const v = vel(N, now, ms); return !!v && v.v < .6 && !(passos(N, now, ms) > .3); };
// nos últimos ms a pessoa andou pelo trajeto m, entre s0 e s1, no sentido dele? Onde está (s) e a que velocidade (v). Se o trajeto passa mais de uma
// vez pela mesma rua, vale a passagem mais rápida; com perto, a mais perto daquela altura do trajeto, entre as de velocidade vm para cima
function trilha(N, m, s0, s1, now, ms, perto, vm) {
  const F = N.F.filter(f => now - f.t <= ms && f.acc <= 60); if (F.length < 3) return null;
  const a = F[0], z = F[F.length - 1]; if (now - z.t > 8000 || z.t - a.t < ms * .6) return null;
  let B = null;
  for (const c0 of G.passes(m, s0, s1, a.lat, a.lon, 45 + a.acc * .5).slice(0, 5)) {
    let s = c0.s, pt = a.t, miss = 0; const X = [[a.t, s, peso(a)]];
    for (const f of F.slice(1)) {
      const c = G.locate(m, Math.max(s0, s - 30 - f.acc), Math.min(s1, s + .033 * (f.t - pt) + 30 + f.acc), f.lat, f.lon, 45 + f.acc * .5);
      if (!c) { miss++; continue; } s = c.s; pt = f.t; X.push([f.t, s, peso(f)]);
    }
    if (pt !== z.t || miss > F.length * .25 || X.length < 3 || X[X.length - 2][1] - X[0][1] < (s - X[0][1]) * .4) continue; // tudo no último instante é pulo do GPS, não viagem
    const v = reta(X), adv = v * (z.t - a.t) / 1000;
    if (G.dist(a.lat, a.lon, z.lat, z.lon) < adv * .6) continue; // só o trajeto deu a volta: ela não saiu do lugar
    if (perto == null ? !B || v > B.v : v >= vm && firme(X) >= .85 && (!B || Math.abs(s - perto) < Math.abs(B.s - perto))) B = { s, v, adv };
  }
  return B;
}

// ---------- etapas ----------
// I: partes da viagem, { k: 'w', r: { m }, to } a pé e { k: 'b', p, a, b, tw } de ônibus (tw: outras linhas que servem). sem: ela não disse
// onde vai descer, e b é o fim da linha; aí, sem sinal, não dá para seguir pelo tempo: ela pode ter descido em qualquer ponto
function cria(I) { return { I, i: 0, phase: '', s: 0, d: 0, fired: {}, F: [], X: [], mov: null, near: {}, np: {}, hold: {}, volta: null, de: null, antes: null, ja: false, b0: null, sg: 0, se: null, mt: 0, ft: 0, t1: 0, end: 0, tA: 0, out: 0, off: 0, dt: 0, vz: -1e9, vz0: null, fa: 0, far: 0, still: 0, back: 0, lost: false, pk: false, est: false, cego: false, hand: false, foi: false, fim: 0, volt: 0, sid: 0 }; }
// A viagem começou com a pessoa já dentro do ônibus: em vez do ponto escolhido, que ficou atrás ou ainda está à frente, ela conta desde a última
// parada por onde ele passou. s: a altura dele no trajeto de g.p; as outras linhas que servem ganham o ponto delas perto dali
const parada = (p, s, b) => { let k = 0; while (k + 1 < p.st.length && (b == null || k + 1 < b) && p.s[k + 1] <= s + 5) k++; return k; };
function desde(g, s) {
  const [la, lo] = G.pointAt(C.geom(g.p), s), poe = (q, s1) => ({ a: parada(q.p, s1, q.b), a0: q.a0 == null ? q.a : q.a0 });
  if (g.tw) g.tw = g.tw.map(q => { const c = perto(C.geom(q.p), 0, q.b == null ? 1 / 0 : q.p.s[q.b], la, lo, 60, null, q.p.s[q.a]); return c ? Object.assign({}, q, poe(q, c.s)) : q; });
  Object.assign(g, poe(g, s));
}
// não estava: volta a valer o ponto escolhido
function solta(g) { const f = q => { if (q.a0 == null) return q; const r = Object.assign({}, q, { a: q.a0 }); delete r.a0; return r; }; if (g.tw) g.tw = g.tw.map(f); if (g.a0 != null) { g.a = g.a0; delete g.a0; } }
// a passagem do trajeto por este lugar que fica mais perto da altura sa
function perto(m, s0, s1, la, lo, tol, hd, sa) {
  let V = G.passes(m, s0, s1, la, lo, tol); if (hd != null) V = V.filter(q => G.turn(G.headingAt(m, q.s), hd) < 100); if (!V.length) return null;
  const d = Math.min(...V.map(q => q.d)); return V.filter(q => q.d <= d + 20).sort((x, y) => Math.abs(x.s - sa) - Math.abs(y.s - sa))[0];
}
const LONGE = 4000; // até quantos metros antes do ponto escolhido ela pode estar, se já está no ônibus
// muda de etapa. o: { t: hora, s: lugar no trajeto, hand: foi a pessoa que disse, ja: ela já estava no ônibus quando a viagem começou }
function vai(N, i, ph, o) {
  o = o || {}; const g = N.I[i], t = o.t || Date.now();
  N.i = i; N.fired = {}; N.t1 = N.mt = t; N.ft = 0; N.hand = !!o.hand; N.ja = !!o.ja; N.se = null;
  N.end = N.tA = N.out = N.off = N.fa = N.far = N.still = N.back = N.fim = N.sid = N.dt = 0; N.lost = N.pk = N.est = N.cego = false;
  if (!g) { N.phase = 'fim'; return; }
  if (g.k === 'w') { N.phase = 'walk'; N.s = N.sg = 0; return; }
  if (ph !== 'ride') solta(g);
  const m = C.geom(g.p), sa = g.p.s[g.a]; N.phase = ph === 'ride' ? 'ride' : 'wait'; N.s = sa; N.b0 = null;
  if (N.phase === 'ride') {
    // disse que entrou com o ônibus já andando: começa de onde ele está, mesmo antes do ponto escolhido
    const l = atual(N, t, 30000), A = C.stop(g.p.st[g.a]), sb = g.b == null ? m.len : g.p.s[g.b];
    if (o.s != null) N.s = o.s; else if (l && G.dist(l.lat, l.lon, A.lat, A.lon) > 120) {
      const v = vel(N, t, 8000), hd = v && v.v > 3 ? v.hd : null, tol = 60 + l.acc * .5, c = G.locate(m, sa - 60, sb, l.lat, l.lon, tol, hd) || (G.dist(l.lat, l.lon, A.lat, A.lon) > 120 + l.acc && perto(m, sa - LONGE, sa - 60, l.lat, l.lon, tol, hd, sa));
      if (c) { N.s = c.s; if (c.s < sa - 60 || !N.np[i]) N.ja = true; } // antes do ponto, ou depois dele sem nunca ter passado por ali nesta viagem
    }
    if (N.ja) desde(g, N.s);
    N.b0 = { t, s: N.s };
  }
  N.sg = N.s;
}
// Entrou no ônibus da parte j? Vale quem se afasta do ponto pelo trajeto, no sentido certo, mais do que a pé daria. Andar pela faixa do
// ônibus para trocar de plataforma não conta: com passos (ou sem o sensor), tem de ir mais longe do que alguém andando iria no mesmo
// tempo; sem passos, basta sair do lugar mais do que o GPS balança. Cada janela de tempo é uma chance: rápido, percebe na primeira
const JANELAS = [9, 14, 20, 28];
// Ela pode ter começado a viagem já dentro do primeiro ônibus, porque esqueceu de abrir o app antes. Aí o ponto escolhido ficou atrás ou ainda está à
// frente, e ela não passou por ele a pé. Vale quem anda pelo trajeto, no sentido dele, mais depressa do que alguém correndo.
// vinha: pelas posições de quando ela procurou o caminho (N.antes, já sem os pulos do GPS), ela veio até aqui assim? Com o ônibus parado no sinaleiro na
// hora em que ela começa, é o que mostra. Uma posição guardada pode ser até 10 s mais velha do que diz
function vinha(N, q, l, now) {
  const Z = (N.antes || []).filter(z => z.acc <= 45 && now - z.t < 3 * MIN && l.t - z.t > 12000), m = C.geom(q.p), sa = q.p.s[q.a], sb = q.b == null ? m.len : q.p.s[q.b], n = Math.ceil(Z.length / 12), X = [];
  if (!Z.length || l.acc > 45 || N.F.length < 3 || l.t - N.F[0].t < 3000) return null; // as primeiras posições às vezes saem a 1 km dali, por 1 ou 2 segundos
  const V = G.passes(m, Math.max(0, sa - LONGE), sb, l.lat, l.lon, 35 + l.acc * .5); if (!V.length) return null;
  for (let i = 0; i < Z.length; i += n) {
    const z = Z[i], reto = G.dist(z.lat, z.lon, l.lat, l.lon), min = 150 + 2 * (z.acc + l.acc); if (reto < min * .5) continue;
    for (const a of G.passes(m, Math.max(0, sa - LONGE), sb, z.lat, z.lon, 35 + z.acc * .5)) for (const b of V) { const d = b.s - a.s, v = d / ((l.t - z.t) / 1000 + 10); if (d >= min && v >= 3.5 && v < 20 && reto > d * .5) X.push({ s: b.s, v, adv: d }); }
  }
  return X.sort((x, y) => Math.abs(x.s - sa) - Math.abs(y.s - sa))[0] || null;
}
function jaDentro(N, q, l, now) {
  const m = C.geom(q.p), sa = q.p.s[q.a], sb = q.b == null ? m.len : q.p.s[q.b], s0 = Math.max(0, sa - LONGE), A = C.stop(q.p.st[q.a]);
  // em volta do ponto pode ter sido uma carona até ele: espera ver o ônibus sair dali
  const u = G.dist(l.lat, l.lon, A.lat, A.lon) > (term(A.i) ? 250 : 100) + l.acc && vinha(N, q, l, now); if (u) return u;
  for (const [w, vm, d] of [[12, 4.2, 55], [22, 4.2, 55], [50, 3.4, 150]]) { const r = trilha(N, m, s0, sb, now, w * 1000, sa, vm); if (r && r.adv >= d + 3 * Math.max(l.acc, 8)) return r; } // a última janela é para o anda e para do trânsito
  return null;
}
function embarcou(N, j, now) {
  const l = atual(N, now, 8000); if (!l || now < (N.hold[j] || 0)) return null;
  const g = N.I[j], ini = !N.I.slice(0, j).some(x => x.k === 'b'), pe = passos(N, now, 8000), sem = pe != null && pe < .2 ? now - Math.max(N.mov.up || 0, now - 60000) : 0, seen = N.near[j] && now - N.near[j] < 20 * MIN, R = [], J = [], veio = ini && N.phase === 'walk' && N.vz0 != null && N.vz0 <= (N.np[j] || 0); // sem: há quanto tempo não dá passos. veio: chegou ao ponto já andando de ônibus ou de carro
  for (const q of [g].concat(g.tw || [])) {
    const A = C.stop(q.p.st[q.a]), T = (term(A.i) ? 35 : 0) + (N.phase === 'walk' ? 25 : 0), dA = G.dist(l.lat, l.lon, A.lat, A.lon), colada = dA < 45 + T + l.acc * .5;
    if (ini && !(pe > .3) && !(colada && term(A.i))) { const k = jaDentro(N, q, l, now); if (k && (!seen || veio || k.s - k.adv < q.p.s[q.a] - 60)) { J.push({ q, s: k.s, v: k.v }); continue; } } // veio de antes do ponto, sem parar nele
    if (colada) continue; // no terminal o trajeto dá voltas perto das plataformas
    const m = C.geom(q.p), sa = q.p.s[q.a], sb = q.b == null ? m.len : q.p.s[q.b], s1 = Math.min(sb + 60, sa + 7000); let r = null;
    const er = T ? 3.6 * Math.max(l.acc, 12) : 3 * Math.max(l.acc, 8), perto = dA < 90 + T + l.acc * .5; // er: quanto o GPS pode andar sozinho; coberto, erra mais
    if (seen) for (const w of JANELAS) {
      const k = trilha(N, m, sa - 40, s1, now, w * 1000); if (!k) continue;
      if ((sem >= w * 1000 - 1500 && k.v >= 2 && k.adv >= er && k.s - sa >= 45 + T) || (!perto && k.adv >= 1.9 * w + er && k.s - sa >= 90 + T)) { r = k; break; }
    } else if (dA >= 120) { r = trilha(N, m, sa, s1, now, 22000); if (r && !(r.v >= 4.2 && r.adv >= 75 + er && r.s - sa >= 120)) r = null; }
    if (r) R.push({ q, s: r.s, v: r.v });
  }
  if (J.length || (R.length && veio)) return { R: J.length ? J : R, s: (J[0] || R[0]).s, t: now, ja: true };
  return R.length ? { R, s: R[0].s, t: seen ? N.near[j] : now - 20000 } : null;
}
function tenta(N, now) {
  for (let j = N.i, n = 0; j < N.I.length && n < 2; j++) {
    if (N.I[j].k !== 'b' || (j === N.i && N.phase === 'ride')) continue; n++;
    const r = embarcou(N, j, now); if (r) return Object.assign({ e: 'entrou', i: j }, r);
  }
  return segue(N, now);
}
// O app achou que ela desceu, mas o mesmo ônibus seguiu com ela. Se o próximo ônibus passa pela mesma rua, é dele que se trata. N.volta: { i: parte da
// viagem, t: quando, s: em que altura do trajeto, se não foi no ponto de descer }
function segue(N, now) {
  const u = N.volta, g = u && N.I[u.i], l = atual(N, now, 8000), meio = !!u && u.s != null;
  if (g && l && now - u.t < 5 * MIN) {
    const m = C.geom(g.p), sb = meio ? u.s : g.p.s[g.b], [bla, blo] = meio ? G.pointAt(m, sb) : [C.stop(g.p.st[g.b]).lat, C.stop(g.p.st[g.b]).lon], pe = passos(N, now, 8000), nx = N.I.slice(u.i + 1).find(x => x.k === 'b');
    if (m.len > sb + 130 && G.dist(l.lat, l.lon, bla, blo) > (!meio && term(g.p.st[g.b]) ? 220 : 110) + l.acc) {
      const so = pe != null && pe < .2, r = trilha(N, m, sb, Math.min(m.len, sb + 4000), now, so ? 11000 : 15000);
      if (r && r.s > sb + 110 && r.v > (so ? 3.5 : 5) && !(nx && trilha(N, C.geom(nx.p), nx.p.s[nx.a] - 40, C.geom(nx.p).len, now, 10000))) return { e: 'seguiu', i: u.i, s: r.s, antes: meio };
    }
  }
  return null;
}
// no trecho final, a até 120 m do lugar, e há 3 minutos sem sair dali: ela chegou. Dentro do prédio o GPS some, e o lugar pode ter sido
// guardado um pouco ao lado. Sem isto a viagem, e o link, ficariam abertos com a pessoa já em casa
function sossegou(N, g, now) {
  const u = N.F[N.F.length - 1], v = u && now - u.t < 25000 ? vel(N, now, 100000) : null;
  if (!u || G.dist(u.lat, u.lon, g.to.lat, g.to.lon) > 120 || (v && v.v > .5) || conta(N.mov || { t: 0 }, now, 60000) > .3) { N.fim = 0; return false; }
  N.fim = N.fim || Math.max(u.t, N.t1); return now - N.fim > 3 * MIN;
}
function aPe(N, g, now) {
  const e = tenta(N, now); if (e) return [e];
  const l = atual(N, now, 25000), m = g.r.m, fim = !N.I[N.i + 1]; if (fim && sossegou(N, g, now)) return [{ e: 'chegou' }];
  if (!l) return [];
  // veio de carro ou de ônibus: parar ali ainda não quer dizer que ela desceu. vz: quando andou assim por último; vz0: a primeira vez
  if (N.antes && N.F.length < 2) return [];
  if (!fim) { const b = N.I[N.i + 1]; if (veloz(N, now)) { N.vz = now; N.vz0 = N.vz0 == null ? now : N.vz0; } else if (N.vz0 == null && !N.i && b && b.k === 'b' && [b].concat(b.tw || []).some(q => vinha(N, q, l, now))) { N.vz = now; N.vz0 = 0; } }
  const roda = now - N.vz < 40000;
  if (l.t !== N.ft) {
    N.ft = l.t; const c = G.locate(m, N.s - 40, N.s + .004 * (l.t - N.mt) + 40 + l.acc, l.lat, l.lon, 40 + l.acc * .5);
    if (c) { N.d = c.d; N.mt = l.t; N.off = 0; N.s = Math.max(N.s, c.s); } else { const z = G.project(m, l.lat, l.lon); N.d = z ? z.d : 999; N.off = N.off || l.t; }
  }
  const d = G.dist(l.lat, l.lon, g.to.lat, g.to.lon), L1 = m.len - N.s, T = g.to.i != null && term(g.to.i);
  // a viagem acabou de começar, e ela já está onde cabe o erro do GPS: o caminho foi feito com uma posição velha
  const ja = !fim && !N.i && now - N.t1 < 20000 && N.F.length > 2 && d < 70 && C.aqui({ lat: l.lat, lon: l.lon, acc: l.acc, src: 'gps' }).includes(g.to.i);
  // o GPS erra uns 10 a 30 m: quem parou perto do ponto está no ponto
  if (!roda && (ja || L1 < (fim ? 25 : 14) || (l.acc < 60 && d < (fim ? 35 : 18)) || (fim ? d < 55 && parou(N, now, 60000) : d < (T ? 90 : 45) + l.acc * .5 && parou(N, now, 15000)))) return [{ e: fim ? 'chegou' : 'ponto' }];
  if (N.off && l.t - N.off >= 6000 && now - (N.rr || 0) > 9000 && !(roda && now - N.t1 < 45000)) { N.rr = now; N.off = 0; return [{ e: 'fora' }]; }
  return [];
}
function noPonto(N, g, now) {
  const e = tenta(N, now); if (e) return [e];
  const l = atual(N, now, 25000); if (!l) return [];
  const A = C.stop(g.p.st[g.a]), T = term(A.i), d = G.dist(l.lat, l.lon, A.lat, A.lon);
  if (d < 40 && N.hold[N.i] && now > N.hold[N.i] - 3.5 * MIN) N.hold[N.i] = 0; // voltou para o ponto: pode perceber de novo
  // o sinal sumiu e voltou com ela já perto de onde ia descer, e longe de onde estava
  const B = g.b == null ? null : C.stop(g.p.st[g.b]);
  if (B && N.volt && now - N.volt < 4 * MIN && d > 350 && G.dist(l.lat, l.lon, B.lat, B.lon) < 250 && (passos(N, now, 10000) >= .6 || parou(N, now, 30000) || pes(N, now, 25000))) return [{ e: 'entrou', i: N.i, s: g.p.s[g.b], t: N.near[N.i] || N.t1, R: [], pulou: true }];
  // saiu de perto do ponto
  if (d > (T ? 250 : 130) + l.acc) { N.fa = N.fa || l.t; if (l.t - N.fa > 40000) N.far = Math.round(d); } else if (d < (T ? 200 : 100) + l.acc * .5) N.fa = N.far = 0; else if (N.far) N.far = Math.round(d);
  return [];
}
// quantas paradas faltam até descer, e qual é a próxima: [quantas, ponto]
function faltam(g, s) {
  const S = g.p.s, R = C.paradas(g.p); let la = R[g.a], nx = g.b, n = 0;
  for (let k = g.a + 1; k <= g.b; k++) { if (S[k] <= s + 25) { la = R[k]; continue; } if (R[k] === la) continue; if (!n) nx = k; if (!n || R[k] !== R[k - 1]) n++; }
  return S[g.b] <= s + 25 ? [0, g.b] : [Math.max(1, n), nx];
}
// sem o sensor, depois de um sumiço do sinal: anda fora do trajeto ou volta a pé por ele. Ônibus parado no semáforo antes do
// ponto não conta: aí o aviso de descer ainda tem de sair
function aPeJa(N, m, l, now) {
  const v = vel(N, now, 25000); if (!v || v.v < .9 || v.v > 2.2) return false;
  return N.d > 35 + l.acc * .6 || G.turn(v.hd, G.headingAt(m, N.sg)) > 120;
}
function noOnibus(N, g, now) {
  const m = C.geom(g.p), S = g.p.s, sa = S[g.a], sb = S[g.b], A = C.stop(g.p.st[g.a]), B = C.stop(g.p.st[g.b]), T = term(B.i), f = N.fired, out = [];
  const l = atual(N, now, 25000), v = vel(N, now, 8000), pe = passos(N, now, 8000), dB = l ? G.dist(l.lat, l.lon, B.lat, B.lon) : null;
  if (l && l.t !== N.ft) {
    // o sinal sumiu por um tempo que daria para chegar ao ponto de descer
    if (N.ft && l.t - N.ft > 20000 && C.sAfter(g.p, N.sg, (l.t - N.ft) * 1.3 / MIN) > sb - 60) { N.cego = true; N.ve = 0; }
    N.ft = l.t;
    const dt = Math.max(0, l.t - N.mt) / 1000, c = G.locate(m, N.sg - 120, Math.min(N.sg + 28 * dt + 60 + l.acc, sb + 1500), l.lat, l.lon, 60 + l.acc * .5, v && v.v > 3 ? v.hd : null);
    if (c) {
      const al = 1 - Math.pow(l.acc <= 10 ? .2 : l.acc <= 25 ? .45 : .65, Math.max(.5, dt)); // alisa o balanço do GPS
      N.d = c.d; N.mt = l.t; N.sg = c.s; N.se = N.se == null ? c.s : N.se + (c.s - N.se) * al;
      if (N.se >= N.s || N.est) { N.s = N.se; N.back = 0; } else if (N.s - N.se > 60) { if (++N.back >= 4) { N.s = N.se; N.back = 0; if (sb - N.s > 200 && !f.over) f.a0 = 0; } } else N.back = 0;
      N.est = false; if (c.s > sa - 200) N.out = 0; else N.out = N.out || l.t; // sentido contrário
    } else { const z = G.project(m, l.lat, l.lon); N.d = z ? z.d : 999; if (l.acc < 60 && N.d > 120) N.out = N.out || l.t; }
    N.dt = N.d > 45 + l.acc ? N.dt || l.t : 0; // desde quando está fora da rua do ônibus: um pulo do GPS dura 1 ou 2 segundos
  } else if (!l && !f.a1 && N.b0 && now > N.mt && !g.sem) { // sem GPS: segue pelo tempo de costume, mas não passa do ponto antes do seu
    const lim = S[Math.max(g.a, C.antesDe(g.p, g.b))] - 60; if (!N.est) { N.est = true; N.te = N.mt; } N.s = Math.max(N.s, Math.min(lim, C.sAfter(g.p, N.s, (now - N.te) / MIN))); N.te = now;
  }
  // o app achou que ela entrou, mas ela continua perto do ponto de embarque, parada há mais de um minuto e meio ou a pé. Se achou que ela já estava no
  // ônibus, pode ter sido uma carona até o ponto escolhido: fica parada nele por mais tempo do que um ônibus na rua, com sinaleiro e tudo
  const e0 = g.a0 == null ? g.a : g.a0, E0 = C.stop(g.p.st[e0]), dE = l ? G.dist(l.lat, l.lon, E0.lat, E0.lon) : 1e9;
  if (!N.hand && l && now - N.t1 > 25000 && N.s - S[e0] < 400 && dE < 200 + l.acc && ((N.ja ? !term(E0.i) && dE < 60 + l.acc && N.still && now - N.still > 130000 : parou(N, now, 100000)) || (passos(N, now, 15000) >= .75 && !(v && v.v > 2.6)))) return [{ e: 'engano' }];
  if (N.cego && v && v.v > 4 && N.d < 30 && ++N.ve > 12) N.cego = false; // voltou a ver o ônibus andando
  // parado: conta desde que parou, mesmo com o GPS balançando
  if (N.still) { if (l && (G.dist(l.lat, l.lon, N.la, N.lo) > 45 + l.acc * .7 || (v && v.v > 3.2))) N.still = 0; } else if (l && v && v.v < .8) { N.still = now - 6000; N.la = l.lat; N.lo = l.lon; }
  N.pk = !!l && !N.ja && N.s - sa < 45 && G.dist(l.lat, l.lon, A.lat, A.lon) < 100 + l.acc && !(v && v.v > 2.5); // ainda não saiu do ponto
  if (N.pk) N.b0 = { t: now, s: N.s };
  else if (N.hand && !f.saiu && l && now - N.t1 > 40000 && N.s - sa > 80) { f.saiu = 1; if (N.b0.t - N.t1 > MIN) out.push({ e: 'saiu', t: N.b0.t }); } // entrou com ele parado, e agora ele foi
  N.lost = !!N.out && !f.a0 && now - N.out > 45000;
  // já foi embora em outro ônibus da viagem, sem o app ter visto a troca
  if ((N.out && now - N.out > 15000) || (f.a0 && l && dB > 200 + l.acc && N.s > sb - 40)) { const e = tenta(N, now); if (e) return [{ e: 'desceu', t: N.tA || e.t }, e]; }
  // avisos de descer
  const n = faltam(g, N.s)[0], rem = sb - N.s;
  if (!f.a0) {
    const foot = pe >= .6 && !(v && v.v > 2.6);
    if (rem < 40 || (rem < 48 && parou(N, now, 9000)) || (T && l && rem < 350 && dB < 170 && noTerm(l, B.i) && (foot || parou(N, now, dB < 70 ? 14000 : 40000)))) { f.a0 = f.a1 = f.a2 = 1; N.end = N.tA = now; N.sA = N.s; out.push({ e: 'aqui' }); }
    // o GPS sumiu na chegada e voltou com a pessoa já a pé
    else if (l && dB < 350 && l.acc < 50 && (pe != null && foot && passos(N, now, 20000) >= .7 || (pe == null && N.cego && aPeJa(N, m, l, now)) || (pe == null && N.dt && l.t - N.dt >= 6000 && pes(N, now, 35000)))) { N.tA = now; out.push({ e: 'desceu', t: now }); }
    // desceu antes do ponto: meio minuto andando a pé, longe de onde ia descer
    else if (foot && l && l.acc < 50 && dB >= 350 && !N.pk && now - N.t1 > 60000 && !(now < N.hold['d' + N.i]) && passos(N, now, 30000) >= .75 && pes(N, now, 30000)) { N.tA = now - 25000; out.push({ e: 'desceu', t: now - 25000, antes: true }); }
    // sem o sensor, e sem ela ter dito onde desce: 40 segundos andando devagar para fora da rua do ônibus, ou de volta por ela
    else if (g.sem && pe == null && l && !N.pk && now - N.t1 > 60000 && !(now < N.hold['d' + N.i]) && (N.sid = aPeJa(N, m, l, now) ? N.sid || now : 0) && now - N.sid > 40000) { N.tA = N.sid - 25000; out.push({ e: 'desceu', t: N.tA, antes: true }); }
    else if (n === 1 && !f.a1) { f.a1 = f.a2 = 1; out.push({ e: 'aviso', n: 1 }); }
    else if (n === 2 && !f.a2) { f.a2 = 1; out.push({ e: 'aviso', n: 2 }); }
    return out;
  }
  // chegou no ponto de descer: passou direto, desceu ou continua sentado?
  const slow = !(v && v.v > 2.6); if (!f.over && v && v.v > 3.5 && N.s > N.sA + 20 && N.s < sb + 60) { N.end = N.tA = now; N.sA = N.s; } // ainda anda dentro do terminal
  const el = now - N.end;
  if (!f.over && l && N.s > sb + 110 && dB > (T ? 200 : 100) + l.acc * .5 && v && v.v > (pe != null && pe < .2 ? 2.8 : 3.6)) { f.over = 1; N.end = now; return [{ e: 'passou' }]; }
  if (now < (N.hold['d' + N.i] || 0)) return out;
  const foot = pe >= .6 && slow, side = v && v.v > .5 && v.v < 2.4 && N.d > 25 + l.acc * .6 && l && l.acc < 40;
  if (!side) N.sid = 0; else N.sid = N.sid || now;
  const T0 = f.over ? 45000 : !l ? 60000 : pe == null ? (T && dB > 60 ? 65000 : N.I[N.i + 1] ? 35000 : 45000) : T ? 150000 : 90000;
  if ((foot && el > 2000) || (side && el > 8000 && (!(pe < .2) || now - N.sid > 20000)) || (el > T0 && slow && (f.over ? parou(N, now, 40000) : !l || dB < (T ? 170 : 80) + l.acc * .5 || parou(N, now, 30000)))) out.push({ e: 'desceu', t: f.over ? now : N.tA, over: !!f.over });
  return out;
}
// chegou ao destino por outro caminho: a pé, de carona ou em outro ônibus
function noDestino(N, now) {
  const z = N.I.length - 1, u = N.I[z], l = atual(N, now, 10000), D = u.k === 'w' ? u.to : u.b == null ? null : C.stop(u.p.st[u.b]);
  if (!D || !l || l.acc > 60 || N.phase === 'ride' || (N.i === z && u.k === 'w')) return false;
  const d = G.dist(l.lat, l.lon, D.lat, D.lon), v = vel(N, now, 10000), g = u.k === 'b' ? u : u.r.m.len < 160 ? N.I[z - 1] : null, i = g && g.k === 'b' && g.b != null ? g.p.st[g.b] : -1; if (d > 400) N.foi = true;
  if (!N.foi || !(d <= 45 + l.acc * .4 || (i >= 0 && term(i) && noTerm(l, i))) || (v && v.v > 2.6)) { N.fim = 0; return false; }
  N.fim = N.fim || now; return now - N.fim > 25000;
}
/* o que mudou desde a última batida (uma por segundo):
   ponto: chegou no ponto · entrou: { i, s, t, R: linhas possíveis } · aviso: { n } faltam n pontos · aqui: é o ponto de descer
   engano: não tinha entrado · saiu: o ônibus em que ela já estava saiu do ponto · desceu: { t, over: depois do ponto, antes: antes dele } · passou: passou do ponto · seguiu: não tinha descido, e passou do ponto (antes: ainda não chegou nele) · fora: saiu do caminho a pé · chegou: fim */
function bate(N, now) {
  const g = N.I[N.i]; if (!g) return [];
  aprende(N, now);
  if (noDestino(N, now)) return [{ e: 'chegou' }];
  return N.phase === 'walk' ? aPe(N, g, now) : N.phase === 'wait' ? noPonto(N, g, now) : g.b == null ? [] : noOnibus(N, g, now);
}
// passa para a etapa que o acontecimento pede
function aplica(N, e, now) {
  const i = N.i;
  if (e.e === 'ponto') vai(N, i + 1, 'wait', { t: now });
  else if (e.e === 'entrou') { const de = [i, N.phase, N.s]; vai(N, e.i, 'ride', { t: now, s: e.s, ja: e.ja }); N.volta = null; N.de = de; }
  else if (e.e === 'engano') { const [i0, ph, s] = N.de || [i, 'wait', 0]; solta(N.I[i]); vai(N, i0, ph, { t: now }); if (ph === 'walk') N.s = N.sg = s; N.hold[i] = now + 15000; }
  else if (e.e === 'desceu') { vai(N, i + 1, 'wait', { t: now }); N.volta = { i, t: now }; const j = N.I.findIndex((g, k) => k > i && g.k === 'b'); if (j > 0) N.hold[j] = now + 25000; }
  else if (e.e === 'seguiu') { vai(N, e.i, 'ride', { t: now, s: e.s }); if (!e.antes) { Object.assign(N.fired, { a0: 1, a1: 1, a2: 1, over: 1 }); N.end = now; } N.volta = null; }
  else if (e.e === 'chegou') vai(N, N.I.length, '', { t: now });
}
// A faixa onde o ônibus para neste ponto: o trajeto dele de 60 m antes a 40 m depois. Devolve a quantos metros dela a pessoa está
// (média do último meio minuto) e a folga que o erro do GPS pede: passou da folga, está fora do ônibus com certeza; dentro dela não
// dá para saber, porque do meio da plataforma ao meio do ônibus são uns 3 m e o GPS erra 5 ou mais
const FX = new Map();
function faixa(N, g, now) {
  const F = N.F.filter(f => now - f.t <= 30000 && f.acc <= 60); if (!F.length) return null;
  let w = 0, la = 0, lo = 0, ac = 0, d = 1e9; for (const f of F) { const p = peso(f); w += p; la += p * f.lat; lo += p * f.lon; ac += p * f.acc; } la /= w; lo /= w; ac /= w;
  for (const q of [g].concat(g.tw || [])) {
    const k = q.p.L.n + '-' + q.p.d + '-' + q.a, A = C.stop(q.p.st[q.a]); let m = FX.get(k);
    if (!m) { const r = C.geom(q.p), s = q.p.s[q.a]; m = G.measure(G.slice(r, Math.max(0, s - 60), Math.min(r.len, s + 40))); FX.set(k, m); }
    const z = G.project(m, la, lo); d = Math.min(d, G.dist(la, lo, A.lat, A.lon), z ? z.d : 1e9);
  }
  return { d, folga: 25 + 1.2 * ac };
}
// a situação de agora, para a tela e para o link: [código, desde quando]
// saindo: no ônibus que ainda não saiu do ponto · parado: no ônibus, parado no caminho há quase um minuto · fora: longe do trajeto
// passou: no ônibus, depois do ponto de descer · longe: saiu do ponto
function situacao(N, now) {
  if (N.phase === 'ride') return N.fired.a0 ? (N.fired.over ? ['passou', N.end] : null) : N.lost ? ['fora', N.out] : N.pk ? ['saindo', N.t1] : N.still && now - N.still > 45000 ? ['parado', N.still] : null;
  return N.phase === 'wait' && N.far ? ['longe', N.fa] : null;
}

const LCE = { cria, vai, aplica, sente, anota, conta, passos, balanco, posicao, vel, trilha, bate, segue, situacao, faixa, faltam, term };
if (typeof module !== 'undefined' && module.exports) module.exports = LCE; else root.LCE = LCE;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Linha ✓ — o passo a passo da viagem em palavras: o que já aconteceu (com a hora), onde a pessoa está agora e o que falta.
   O app e a página do link montam a lista com este mesmo código e os mesmos dados: os dois lados dizem sempre a mesma coisa.

   x, a mensagem da viagem (app.js, snapShare):
     nm: o nome que ela quis mostrar · ds: 'm' se ela escolheu o desenho da mulher (sem isso, o do homem)
     st: walk, wait, ride ou off · i: parte de agora · L: partes, ['w', até onde] ou ['b', linha, cor, letreiro, onde entra, onde desce, outras linhas]
     H: o que aconteceu, [código, segundos, linha, lugar, 1 se só dá para dizer que saiu nele, 2 se já estava nele quando a viagem começou] · P: hora de entrar e de sair de cada parte, a partir da de agora, em minutos
     velho: o celular parou de mandar (só na página do link): em vez de "agora", a hora da última notícia
     m: quantos metros faltam a pé, nesta parte · to: o lugar aonde ela vai, [nome, lat, lon]
     B: a previsão do ônibus que ela espera, [minutos, ao vivo ou pela tabela] · q: situação, [saindo, parado, fora, passou, longe, saida ou dentro, desde quando] · left: paradas até descer · eta */
(function (root) {
'use strict';
const G = typeof require === 'function' && typeof module !== 'undefined' ? require('./geo.js') : root.LCG;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const FMT = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
const hm = ms => FMT.format(new Date(ms));
const num = v => typeof v === 'number' && isFinite(v);
const cor = c => /^#[0-9a-f]{6}$/i.test(String(c || '')) ? c : '#25324b';
const mn = t => { t = Math.max(1, Math.round(t)); return t < 60 ? t + ' min' : Math.floor(t / 60) + ' h' + (t % 60 ? ' ' + String(t % 60).padStart(2, '0') : ''); };
const fm = m => m < 950 ? Math.max(10, Math.round(m / 10) * 10) + ' m' : (m / 1000).toFixed(1).replace('.', ',') + ' km';
// "113", "113 ou 118", "113, 116 ou 118"
const ou = g => { const a = [g[1]].concat(String(g[6] || '').split(' ').filter(Boolean)); return a.length < 2 ? String(a[0]) : a.slice(0, -1).join(', ') + ' ou ' + a[a.length - 1]; };
// para entrar no ônibus a plataforma importa; para descer, basta o terminal
const onde = s => String(s || '').replace(' - Plataforma', ', Plataforma'), aqui = s => String(s || '').replace(/ - Plataforma.*$/, '');
const lista = v => Array.isArray(v) ? v.filter(Array.isArray) : [];
// "Passa às 10:44", ou "Pela tabela, passa perto das 10:44" quando a RMTC não tem a posição do ônibus
const previsto = (x, frase) => !x.B || !num(x.B[0]) ? '' : x.B[0] * 6e4 < x.t - 9e4 ? `Era para ${frase === 'Sai' ? 'sair' : 'passar'} às ${hm(x.B[0] * 6e4)}` : x.B[1] ? `${frase} às ${hm(x.B[0] * 6e4)}` : `Pela tabela, ${frase[0].toLowerCase()}${frase.slice(1)} perto das ${hm(x.B[0] * 6e4)}`;
const junta = (...a) => a.filter(Boolean).join('. ');

// já desceu do último ônibus, mas não disse para onde vai a pé: a viagem ainda não acabou (app.js, noFim)
const foraJa = x => { const H = lista(x.H), u = H[H.length - 1]; return x.st === 'off' && !!u && u[0] === 'd'; };
// onde a pessoa está agora: { n: linha, c: cor, ic: desenho, b: frase, s: detalhe }
function agora(x) {
  const L = lista(x.L), g = L[x.i] || [], nx = L.slice(x.i + 1).find(z => z[0] === 'b'), q = Array.isArray(x.q) ? x.q : [], n = g[1], c = cor(g[2]);
  const vai = g[1] || (x.to && x.to[0]) || 'destino'; // só vale no último trecho a pé
  if (x.st === 'walk') return nx ? { ic: 'walk', b: `Andando até o ponto do ${ou(nx)}`, s: junta(onde(g[1]), previsto(x, 'O ônibus passa')) } : { ic: 'walk', b: `A caminho ${vai === 'destino' ? 'do destino' : G.ofAt(vai)}, a pé`, s: !num(x.m) ? '' : x.m < 25 ? 'Chegando' : 'Faltam ' + fm(x.m) };
  if (g[0] !== 'b') return { ic: 'bus', b: 'A caminho', s: '' };
  if (x.st === 'wait') return q[0] === 'dentro' ? { n, c, b: `Parece que entrou no ${ou(g)}`, s: junta('O ônibus ainda não saiu', previsto(x, 'Sai')) } : q[0] === 'longe' ? { ic: 'walk', b: `Longe do ponto do ${ou(g)}`, s: onde(g[4]) } : q[0] === 'saida' ? { n, c, b: `${/^Terminal/.test(g[4]) ? 'No terminal' : 'No ponto'}, esperando o ${ou(g)} sair`, s: junta(onde(g[4]), previsto(x, 'Sai')) } : { n, c, b: `Fora do ônibus, esperando o ${ou(g)}`, s: junta(onde(g[4]), previsto(x, 'Passa')) };
  if (foraJa(x)) return { ic: 'walk', b: `Desceu do ${n}`, s: aqui(lista(x.H).pop()[3] || g[5]) };
  if (x.st === 'off' && q[0] === 'passou') return { n, c, b: `Dentro do ${n}, passou do ponto`, s: 'Desce no próximo' };
  if (x.st === 'off') return { n, c, b: 'Chegou ' + G.inAt(aqui(g[5])), s: `Descendo do ${n}` };
  const falta = !g[5] ? '' : !num(x.left) ? 'Desce ' + G.inAt(aqui(g[5])) : x.left <= 1 ? 'Desce no próximo ponto, ' + aqui(g[5]) : `Faltam ${x.left} pontos para descer ${G.inAt(aqui(g[5]))}`;
  if (q[0] === 'saindo') return { n, c, b: `Dentro do ${n}, que ainda não saiu`, s: junta(onde(g[4]), previsto(x, 'Sai')) };
  if (q[0] === 'parado') return { n, c, b: `Dentro do ${n}, parado há ${mn((x.t / 1000 - q[1]) / 60)}`, s: falta };
  if (q[0] === 'fora') return { n, c, b: `Dentro do ${n}, fora do trajeto`, s: 'Pode ser um desvio do ônibus' };
  return { n, c, b: `Dentro do ${n}`, s: falta };
}
// uma linha do que já aconteceu. al: pede atenção
function fato(h) {
  const [c, , n, l, so] = h;
  return c === 'i' ? { b: 'Começou a viagem', s: n } : c === 'p' ? { b: 'Chegou no ponto', s: onde(n) } : c === 'e' ? { b: so === 2 ? `Já estava no ${n || 'ônibus'}` : `${so ? 'Saiu' : 'Entrou'} no ${n}`, s: onde(l) } : c === 's' ? { b: `O ${n} saiu`, s: '' } : c === 'd' ? { b: `Desceu do ${n}`, s: aqui(l) }
    : c === 'x' ? { b: `Perdeu o ${n}${num(l) ? ' das ' + hm(l * 1000) : ''}`, s: '', al: 1 } : c === 'o' ? { b: 'Passou do ponto de descer', s: aqui(l), al: 1 } : c === 'm' ? { b: 'Mudou o caminho', s: '' } : null;
}
// a lista toda: { k: foi, agora ou vai, t: hora em ms, b, s, c, al }
const feitos = x => lista(x.H).map(h => { const f = fato(h); return f && num(h[1]) ? Object.assign({ k: 'foi', t: h[1] * 1000 }, f) : null; }).filter(Boolean);
function passos(x) {
  const L = lista(x.L), P = Array.isArray(x.P) ? x.P : [], R = feitos(x), fim = L.length - 1, dest = x.to && x.to[0] ? String(x.to[0]) : '';
  R.push(Object.assign({ k: 'agora', t: x.velho ? x.t : 0 }, agora(x)));
  for (let j = Math.max(0, x.i | 0); j <= fim; j++) {
    const g = L[j], p = (Array.isArray(P[j - x.i]) && P[j - x.i]) || [], cur = j === x.i, a = num(p[0]) ? p[0] * 6e4 : null, b = num(p[1]) ? p[1] * 6e4 : null;
    if (g[0] === 'b') {
      if (!(cur && (x.st === 'ride' || x.st === 'off' || (x.st === 'wait' && x.q && x.q[0] === 'dentro')))) R.push({ k: 'vai', t: a, b: `Entra no ${ou(g)}`, s: cur && x.st === 'wait' ? '' : onde(g[4]), c: cor(g[2]) });
      // o destino é o próprio lugar de descer: uma linha só
      const u = L[fim], so = j === fim - 1 && u[0] === 'w' && dest && aqui(g[5]) === dest;
      if (g[5] && !so && !(cur && x.st === 'off')) R.push({ k: 'vai', t: j === fim && x.eta ? x.eta : b, b: (j === fim ? 'Chega ' : 'Desce ') + G.inAt(aqui(g[5])), s: '', c: cor(g[2]) });
    } else if (j === fim) R.push({ k: 'vai', t: x.eta || b, b: dest ? 'Chega ' + G.inAt(dest) : 'Chega ao destino', s: '' });
  }
  return R;
}
const li = r => `<li class="${r.k}${r.al ? ' al' : ''}"${r.c ? ` style="--c:${cor(r.c)}"` : ''}><span class="h">${r.t ? hm(r.t) : r.k === 'agora' ? 'agora' : ''}</span><i></i><span class="q"><b>${esc(r.b)}</b>${r.s ? `<small>${esc(r.s)}</small>` : ''}</span></li>`;
const html = R => `<ol class="pp">${R.map(li).join('')}</ol>`;

const LCD = { agora, foraJa, fato, feitos, passos, html, hm, mn, fm, onde, aqui };
if (typeof module !== 'undefined' && module.exports) module.exports = LCD; else root.LCD = LCD;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Linha ✓ — a pessoa disse para onde vai: qual ponto mostrar em destaque e o caminho inteiro explicado, para quem nunca andou de ônibus.
   As rotas vêm de net.js (plan). Não toca na tela nem na rede: app.js mostra o que sai daqui. Roda no navegador (window.LCK) e no Node. */
(function (root) {
'use strict';
const NODE = typeof require === 'function' && typeof module !== 'undefined', G = NODE ? require('./geo.js') : root.LCG, D = NODE ? require('./diario.js') : root.LCD;
const WALK = 80; // m por minuto a pé, como em net.js

/* Qual das opções mostrar. V: [{ w: metros a pé até o ponto, t: minutos no total, n: quantos ônibus, a: metros a pé na viagem toda }].
   A pessoa pede o ponto mais perto que leva até lá, mas só isso estraga a viagem: em 199 sorteadas (28/12/2026), em 134 a mais rápida não
   sai do ponto mais perto, e nelas insistir nele custa 12 minutos a mais no caso do meio, e 63 no pior. Então o ponto mais perto ganha
   enquanto a viagem não fica mais de 10 minutos maior que a mais rápida, e na proporção do que ela deixa de andar. q: ela já está nesse ponto. Aí ele
   ganha até o limite de 10 minutos, por menos que ela fosse andar até o outro, ou 5 se o outro também é ali (plataformas do mesmo terminal) */
function destaque(V) {
  let f = 0; V.forEach((x, i) => { if (x.t < V[f].t) f = i; });
  const F = V[f], serve = x => { const m = F.w - x.w, ja = x.q && !F.q; return (m > 0 || ja) && x.t - F.t <= (ja ? m > 0 ? 10 : 5 : Math.min(10, 2 * m / WALK + (m >= 150 ? 3 : 0))) && (x.n <= F.n || m >= 400) && x.a <= F.a + 100; };
  const A = V.map((x, i) => i).filter(i => i !== f && serve(V[i])); if (!A.length) return f;
  const w0 = Math.min(...A.map(i => V[i].w)); return A.filter(i => V[i].w < w0 + 30).reduce((a, i) => V[i].t < V[a].t ? i : a); // distância quase igual: o mais rápido
}
const emb = x => x.legs[0].p.st[x.legs[0].a];
const nums = g => [g.p].concat((g.tw || []).map(q => q.p)).map(p => p.L.n);
const ou = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' ou ' + a[a.length - 1];
const mais = n => n + (n === 1 ? ' troca' : ' trocas') + ' a mais';
/* O ponto mais perto da pessoa não é o do destaque: por quê. x: a opção em destaque; perto: { i, d, x, aqui } (plan); m: metros até ele pelas ruas; J: os pontos
   em que ela pode já estar (aqui, em net.js). k: 'lado' (lá a mesma linha vai no sentido contrário), 'nao' (nenhum ônibus de lá chega) ou 'pior' (dá, mas demora mais). t: a frase da tela */
function outroPonto(C, x, perto, m, J) {
  if (!x || !perto) return null;
  const N = C.N, a = emb(x), g = x.legs[0], volta = j => [g].concat(g.tw || []).find(q => { const V = N.S.at[j].filter(([l]) => l === q.p.L.i); return V.length && V.every(([, d]) => d !== q.p.d); }), vaoDe = j => G.dist(C.stop(a).lat, C.stop(a).lon, C.stop(j).lat, C.stop(j).lon);
  // ela está nele, ou no do outro lado da rua: o GPS não sabe
  const o2 = J && J.includes(a) && N.tm[a] < 0 ? J.find(j => j !== a && N.tm[j] < 0 && vaoDe(j) <= 60 && volta(j)) : null; if (o2 != null) { const n = volta(o2).p.L.n; return { i: o2, k: 'lado', n, min: 0, tr: 0, x: null, t: `Do outro lado da rua fica o ponto ${N.S.id[o2]}. Não é ele: lá o ${n} vai no sentido contrário.` }; }
  const i = perto.i; if (i === a || (J && J.includes(a)) || (N.tm[i] >= 0 && N.tm[i] === N.tm[a])) return null;
  const P = C.stop(i), vao = vaoDe(i), min = perto.x ? perto.x.t - x.t : 0, tr = perto.x ? perto.x.legs.length - x.legs.length : 0;
  // a mesma linha passa lá, só que para o outro lado
  const la = volta(i), n = la && la.p.L.n, nele = perto.aqui && `O ponto ${P.id}, bem perto de você,`;
  const onde = `, ${G.inAt(D.aqui(P.name))}, a ${D.fm(m == null ? perto.d * C.DET : m)}`, o = { i, k: la ? 'lado' : perto.x ? 'pior' : 'nao', n, min, tr, x: perto.x };
  if (la) o.t = vao <= 60 ? `O ponto ${P.id}, do outro lado da rua, fica mais perto. Não é ele: lá o ${n} vai no sentido contrário.` : `O ponto mais perto de você é outro${onde}. Não é ele: lá o ${n} vai no sentido contrário.`;
  else if (!perto.x) o.t = nele ? `${nele} não serve: agora não há ônibus de lá para o seu destino.` : `O ponto mais perto de você é outro${onde}. Agora não há ônibus de lá para o seu destino.`;
  else { const u = Math.max(5, Math.round(min / 5) * 5), q = [min >= 3 ? `demora uns ${u} min a mais` : '', tr > 0 ? `tem ${mais(tr)}` : ''].filter(Boolean); if (!q.length) return null; o.t = `${nele ? `${nele} também serve, mas por ele` : `O ponto mais perto de você é outro${onde}. Por ele`} a viagem ${q.join(' e ')}.`; }
  return o;
}
// Ela trocou o destaque pelo ponto mais perto. s: a opção sugerida; min: minutos a mais da que ela escolheu
function trocou(C, x, s, min) {
  const n = D.aqui(C.stopName(emb(s)));
  return `Você escolheu este ponto. ${min >= 3 ? `Pelo ${G.ofAt(n)} a viagem demora uns ${Math.max(5, Math.round(min / 5) * 5)} min a menos.` : `O sugerido fica ${G.inAt(n)}.`}`;
}

// ---------- o caminho, uma instrução de cada vez ----------
const ate = s => /^casa$/i.test(s) ? 'até a sua casa' : G.toAt(s).replace(/^para/, 'até');
const pela = s => G.inAt(s).replace(/^n([oa]) /, 'pel$1 ').replace(/^em /, 'por ');
const plat = s => (/ - Plataforma (.+)$/.exec(s) || [])[1];
const estacao = s => /^Estação/.test(s);
// as ruas do caminho a pé, na ordem: só as que têm nome e um pedaço que se nota
function ruas(r) {
  const S = r.steps || [], V = S.map((x, j) => [x.name, (S[j + 1] ? S[j + 1].s : r.len) - x.s]).filter(([n, m]) => n && m >= 40 && !/^Terminal/.test(n)).map(([n]) => n).filter((n, j, a) => a.indexOf(n) === j).slice(0, 3).map(pela);
  return V.length < 2 ? V.join('') : V.slice(0, -1).join(', ') + ' e ' + V[V.length - 1];
}
/* I: as partes da viagem; T: [{ w: espera, v: minutos a pé ou no ônibus }] de cada uma; o: { t0: hora de sair, dest: nome do destino, vem(i): quando o ônibus passa,
   tm: o terminal onde ela já está; m: a quantos metros do primeiro ponto o GPS mostra a pessoa, quando ela já está nele ou quase }.
   Devolve [{ i: parte, k: aqui, w (a pé), b (pega), d (desce) ou fim, b: a instrução, s: [detalhes], h: a hora em que começa, L: linha }] */
function ensina(C, I, T, o) {
  const R = [], N = C.N, naRua = s => N.tm[s.i] < 0 && !estacao(s.name); let t = o.t0, sinal = false;
  if (I[0] && I[0].k === 'b') {
    const s = C.stop(I[0].p.st[I[0].a]), p = plat(s.name), onde = G.inAt(D.aqui(s.name)), certo = !(o.m > 15);
    R.push({ i: 0, k: 'aqui', b: certo ? 'Você já está no ponto certo' : p ? `Espere na Plataforma ${p}` : `Espere no ponto ${s.id}`, s: [certo ? `${p ? `Plataforma ${p}` : `Ponto ${s.id}`}, ${onde}` : p ? `Ela fica ${onde}, a uns ${D.fm(o.m)} de você` : `Ele fica ${onde}. O GPS mostra você a ${D.fm(o.m)} dele.`], h: t });
  }
  I.forEach((g, i) => {
    const q = T[i], ant = I[i - 1], h = t;
    if (g.k === 'w') {
      const m = D.fm(g.r.len), r = ruas(g.r), s = g.to, tempo = `Cerca de ${D.mn(q.v)}${r ? ', ' + r : ''}`; t += q.v * 6e4;
      const troca = ant ? 'Troque de ônibus: ' : '', A = troca ? 'ande' : 'Ande', de = ant && ant.k === 'b' && ant.b != null ? ant.p.st[ant.b] : -1;
      if (s.i == null) { if (!(de >= 0 && D.aqui(C.stopName(de)) === s.name)) R.push({ i, k: 'w', b: `Ande ${m} ${ate(s.name || 'o destino')}`, s: [tempo], h }); return; } // desceu no próprio terminal: já chegou
      const p = plat(s.name), dentro = N.tm[s.i] >= 0;
      if (p && (de >= 0 ? N.tm[de] : o.tm) === N.tm[s.i]) R.push({ i, k: 'w', b: `${troca}${troca ? 'vá' : 'Vá'} até a Plataforma ${p}`, s: [`Fica a ${m}, ${troca ? 'dentro do mesmo' : 'aqui no'} terminal`], h });
      else R.push({ i, k: 'w', b: `${troca}${A} ${m} ${dentro || estacao(s.name) ? ate(D.aqui(s.name)) : 'até o ponto ' + s.id}`, s: [p ? `Lá dentro, vá até a Plataforma ${p}` : dentro || estacao(s.name) ? '' : `Ele fica ${G.inAt(s.name)}`, tempo].filter(Boolean), h });
      return;
    }
    const a = C.stop(g.p.st[g.a]), n = nums(g), s = []; t += (q.w || 0) * 6e4;
    if (n.length > 1) s.push(`Também serve o ${ou(n.slice(1))}`);
    const v = o.vem && o.vem(i); if (v) s.push(v);
    if (naRua(a) && !sinal) { sinal = true; s.push('Quando ele estiver chegando, levante o braço para ele parar.'); }
    R.push({ i, k: 'b', L: g.p.L, b: `${ant && ant.k === 'b' ? `No mesmo ${naRua(a) ? 'ponto' : 'lugar'}, pegue` : 'Pegue'} o ${n[0]} para ${g.p.dest}`, s, h: t });
    if (g.b == null) { R.push({ i, k: 'fim', b: `Você já está no ${n[0]}`, s: ['Ao embarcar, escolha onde vai descer.'], h: t }); return; }
    t += q.v * 6e4;
    const b = C.stop(g.p.st[g.b]), np = C.nparadas(g.p, g.a, g.b), antes = D.aqui(C.stopName(g.p.st[C.antesDe(g.p, g.b)]));
    R.push({ i, k: 'd', L: g.p.L, b: `Desça ${G.inAt(D.aqui(b.name))}${naRua(b) ? `, ponto ${b.id}` : ''}`, h: t,
      s: [`${np === 1 ? 'É o próximo ponto' : `São ${np} pontos`}, cerca de ${D.mn(q.v)}.`, g.b === g.p.st.length - 1 ? 'É o último ponto da linha: todo mundo desce.' : `O ponto antes é ${G.inAt(antes)}.${naRua(b) ? ' Passou dele, aperte o botão para descer.' : ''}`] });
  });
  const u = I[I.length - 1]; if (u && u.b !== null) R.push({ i: I.length - 1, k: 'fim', b: o.dest ? `Você chega ${G.inAt(o.dest)}` : 'Você chega ao destino', s: [], h: t });
  return R;
}

const LCK = { destaque, outroPonto, trocou, ensina, emb };
if (NODE && module.exports) module.exports = LCK; else root.LCK = LCK;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Linha ✓ — o desenho da pessoa que anda a pé no mapa, no app e na página da viagem. Os pés ficam no lugar exato; ela olha para o lado
   aonde vai e só mexe as pernas quando está andando. O traço branco em volta separa o desenho das ruas.
   São dois desenhos, com as mesmas pernas e braços: 'h', o homem, e 'm', a mulher. A própria pessoa escolhe, e quem não escolheu fica com o primeiro.
   html(quem): o desenho · qual(v): 'm' ou 'h', de qualquer coisa que venha na mensagem do link · de(el): de quem é o desenho que já está na tela
   olha(rumo, antes): para que lado ele vira · poe(el, { hd, anda }): acerta um desenho que já está na tela */
(function (root) {
'use strict';
const QUADRIL = [17.5, 31], OMBRO = [17.4, 19.6], NUCA = [15, 6];
const FRANJA = 'M13 9.9C12.3 5.6 15 2.6 18.9 2.6c2.9 0 5 1.6 5.4 4-1.8.9-4.2 1-6.6.6-.2 1.7-1.1 3.2-2.3 4.3-1.4-.1-2.2-.6-2.4-1.6z';
// dela: o cabelo comprido, que cai por cima da mochila e balança, e a blusa com cintura
const SOLTO = 'M13 9.4C12.4 4.8 15.1 2.6 18.9 2.6c-1.5 2.5-2 5.2-1.9 8.1.1 3.9-.6 7.4-2.6 10.6-1.9.8-4.2.5-5.4-.7 2.6-2.8 3.8-6.4 4-11.2z';
const BLUSA = 'M17.3 16c2.8 0 4.7 1.6 4.8 4.3 0 1.9-.6 3.3-.6 5 0 1.8.9 3 .9 4.6 0 1.8-1.6 2.5-5.1 2.5s-5.1-.7-5.1-2.5c0-1.6.9-2.8.9-4.6 0-1.7-.6-3.1-.6-5 .1-2.7 2-4.3 4.8-4.3z';
// uma perna ou um braço: duas partes, uma presa na outra, para dobrar no joelho e no cotovelo
const membro = (c, [x, y], a, b, l1, l2, w, p) => `<g class="${c}1"><path d="M${x} ${y}v${a}" stroke="${l1}" stroke-width="${w}"/><g class="${c}2"><path d="M${x} ${y + a}v${b}" stroke="${l2}" stroke-width="${w * .92}"/>${p || ''}</g></g>`;
function corpo(ela, casca) { // casca: a volta branca, com as mesmas peças mais grossas
  const k = casca ? 2.6 : 0, c = v => casca ? '#fff' : v, peca = (d, v) => `<path d="${d}" fill="${c(v)}"${casca ? ` stroke="#fff" stroke-width="${k}"` : ''}/>`, pe = `<path d="M17.1 48.3h3.6" stroke="${c('#141b2a')}" stroke-width="${3.4 + k}"/>`;
  const perna = (n, v) => membro(n, QUADRIL, 8.6, 7.6, c(v), c(v), 4.5 + k, pe), braco = (n, m, p) => membro(n, OMBRO, 6.2, 5.6, c(m), c(p), 3.5 + k);
  const tronco = ela ? peca(BLUSA, '#cf4908') : `<rect x="${12.4 - k / 2}" y="${15.8 - k / 2}" width="${9.8 + k}" height="${16.6 + k}" rx="${4.4 + k / 2}" fill="${c('#cf4908')}"/>`;
  return braco('lb', '#a83a05', '#a8714d') + perna('lp', '#17213a') + `<g class="lc"><rect x="${8.6 - k / 2}" y="${17.4 - k / 2}" width="${6.4 + k}" height="${11.4 + k}" rx="${2.8 + k / 2}" fill="${c('#25324b')}"/>${tronco}<circle cx="18.6" cy="9" r="${5.6 + k / 2}" fill="${c('#c08a63')}"/>${ela ? `<g class="cb1">${peca(SOLTO, '#2a1c16')}</g>` : ''}${casca && !ela ? '' : peca(FRANJA, '#2a1c16')}</g>` + perna('rp', '#25324b') + braco('rb', '#e2590f', '#c08a63');
}
const desenho = q => `<div class="pes${q === 'm' ? ' ela' : ''}"><svg viewBox="0 0 36 52" aria-hidden="true"><ellipse cx="18" cy="49.8" rx="10" ry="2.1" fill="#101830" opacity=".28"/><g class="co" fill="none" stroke-linecap="round" stroke-linejoin="round">${corpo(q === 'm', true)}${corpo(q === 'm', false)}</g></svg></div>`;
const PRONTO = { h: desenho('h'), m: desenho('m') };

const sen = u => Math.sin(6.28318 * u), cosn = u => Math.cos(6.28318 * u);
const passo = (n, f, un) => `@keyframes ${n}{${Array.from({ length: 13 }, (_, i) => `${(i / 12 * 100).toFixed(1)}%{transform:${un || 'rotate'}(${f(i / 12).toFixed(1)}${un ? 'px' : 'deg'})}`).join('')}}`;
const CSS = passo('lcx', u => -2 - 23 * cosn(u)) + passo('lcj', u => 5 + 42 * Math.max(0, -sen(u)) + 5 * Math.max(0, sen(u))) + passo('lco', u => 21 * cosn(u)) + passo('lct', u => -20 - 9 * Math.max(0, -cosn(u))) + passo('lcs', u => -.45 * (1 - cosn(2 * u)), 'translateY') + passo('lcc', u => 1.5 + 3 * sen(u * 2))
  + `.pes{position:relative;width:36px;height:52px}.pes svg{display:block;width:100%;height:100%;overflow:visible}.pes.esq svg{transform:scaleX(-1)}
.pes g{animation-duration:1s;animation-iteration-count:infinite;animation-timing-function:linear}
.pes .rp1,.pes .lp1{transform-origin:${QUADRIL[0]}px ${QUADRIL[1]}px}.pes .rp2,.pes .lp2{transform-origin:${QUADRIL[0]}px ${QUADRIL[1] + 8.6}px}.pes .rb1,.pes .lb1{transform-origin:${OMBRO[0]}px ${OMBRO[1]}px}.pes .rb2,.pes .lb2{transform-origin:${OMBRO[0]}px ${OMBRO[1] + 6.2}px}.pes .cb1{transform-origin:${NUCA[0]}px ${NUCA[1]}px}
.pes .rp1{transform:rotate(-4deg)}.pes .lp1{transform:rotate(6deg)}.pes .rb1{transform:rotate(4deg)}.pes .lb1{transform:rotate(-6deg)}.pes .rb2,.pes .lb2{transform:rotate(-14deg)}
.pes.anda .rp1,.pes.anda .lp1{animation-name:lcx}.pes.anda .rp2,.pes.anda .lp2{animation-name:lcj}.pes.anda .rb1,.pes.anda .lb1{animation-name:lco}.pes.anda .rb2,.pes.anda .lb2{animation-name:lct}.pes.anda .co{animation-name:lcs}.pes.anda .cb1{animation-name:lcc}
.pes .lp1,.pes .lp2,.pes .lb1,.pes .lb2{animation-delay:-.5s}
@media (prefers-reduced-motion:reduce){.pes g{animation:none!important}.pes.anda .rp1{transform:rotate(-24deg)}.pes.anda .lp1{transform:rotate(18deg)}.pes.anda .lp2{transform:rotate(16deg)}.pes.anda .rb1{transform:rotate(20deg)}.pes.anda .lb1{transform:rotate(-20deg)}}`;

// rumo em graus (0 norte, 90 leste). Indo quase reto para cima ou para baixo, continua virada para o lado de antes
function olha(hd, antes) { if (hd == null) return antes || 'dir'; const x = Math.sin(hd * Math.PI / 180); return x > .17 ? 'dir' : x < -.17 ? 'esq' : antes || 'dir'; }
const qual = v => v === 'm' ? 'm' : 'h', html = q => PRONTO[qual(q)], de = el => !el ? null : el.classList.contains('ela') ? 'm' : 'h';
function poe(el, o) {
  if (!el) return; const l = olha(o.hd, el.classList.contains('esq') ? 'esq' : 'dir');
  el.classList.toggle('esq', l === 'esq'); el.classList.toggle('anda', !!o.anda);
}
const LCPE = { html, qual, de, olha, poe, CSS, TAM: [36, 52], PE: [18, 50] };
if (typeof module !== 'undefined' && module.exports) module.exports = LCPE;
else { root.LCPE = LCPE; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); }
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Linha ✓ — o que mudou no app, e o recado de atualização da tela inicial do app do celular. Não toca na tela nem na rede.
   L: as novidades, da mais nova para a mais velha: [número, o que a pessoa vê]. Vai publicar telas novas? Escreva aqui o que mudou, com o número
   seguinte: é ele que vai na lista do site (a linha "novo", em tools/build_www.py) e que faz o app avisar. Sem número novo, tools/publicar_site.py não publica.
   desde(n): o que saiu depois da novidade n · recado(o): o que a faixa da tela inicial diz agora, ou null */
(function (root) {
'use strict';
const L = [
  [12, 'O app aprende quanto tempo o ônibus leva nas suas viagens e acerta mais a hora de chegada.'],
  [11, 'Já está no ponto? A viagem começa direto na espera do ônibus.'],
  [10, 'A tela inicial mostra os dois lados da rua, e você troca com um toque.'],
  [9, 'Começou a viagem já dentro do ônibus? O app percebe e conta o tempo de onde você está.'],
  [8, 'Ao voltar para o app, o tempo do ônibus se atualiza na hora.'],
  [7, 'O app avisa na tela inicial quando tem atualização, e conta o que mudou.'],
  [6, 'No mapa e no link, você escolhe se aparece como homem ou como mulher.'],
  [5, 'Depois de descer do ônibus, o app e o link seguem com você a pé até chegar.'],
  [4, 'Diga para onde vai: o app destaca o ponto certo e ensina o caminho em passos.'],
  [3, 'Dentro do terminal, o app usa as suas linhas para achar a plataforma, e na dúvida pergunta.'],
  [2, 'Guarde casa, trabalho e outros lugares. Eles aparecem primeiro quando você diz para onde vai.'],
  [1, 'A tela da linha diz há quanto tempo passou o último ônibus.']
];
const MEU = L[0][0]; // a novidade mais nova destas telas
const desde = n => L.filter(x => x[0] > n).slice(0, 6).map(x => x[1]);
/* st, mb, apk: a última resposta da parte nativa (Updater.java): igual, pronta, espera ou cheio · site: o número da lista do site, 0 se ainda não se leu
   falhou: a internet caiu no meio · baixando: a pessoa pediu para baixar já · visto: a última novidade que ela viu
   t: o recado · s: o detalhe · b, act: o botão. App novo para instalar (apk) quem avisa é o cartão grande */
function recado(o) {
  if (!o.apk) {
    if (o.st === 'pronta') return { t: 'Atualização pronta', s: 'Sem instalar nada.', b: 'Usar agora', act: 'upNow' };
    if (o.st === 'espera') return Object.assign({ t: `Atualização de ${o.mb} MB` }, o.baixando ? { s: 'Baixando…' } : { s: 'Baixa sozinha no Wi-Fi.', b: 'Baixar agora', act: 'upGet' });
    if (o.st === 'cheio') return { t: 'Falta espaço para atualizar', s: 'Libere espaço no celular e abra o app de novo.' };
    if (o.site > MEU && o.st !== 'igual') return { t: 'Saiu uma atualização', s: o.falhou ? 'A internet falhou. Já tento de novo.' : 'Baixando…' };
  }
  const n = desde(o.visto).length;
  return n ? { t: 'App atualizado', s: n === 1 ? '1 novidade' : `${n} novidades`, b: 'O que mudou', act: 'mudou' } : null;
}
const LCNOV = { L, MEU, desde, recado };
if (typeof module !== 'undefined' && module.exports) module.exports = LCNOV; else root.LCNOV = LCNOV;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Linha ✓ — mapa de ruas desenhado no próprio aparelho (dados do OpenStreetMap guardados no app):
   funciona sem internet e dentro do Claude. Camada do Leaflet com ruas, parques, rios e nomes. */
(function (root) {
'use strict';
const TH = {
  light: { land: '#f5f3ee', g: '#d3ecca', v: '#dcefd3', w: '#9bd3ef', e: '#efe9f6', h: '#fde8e8', c: '#eae5da', minor: '#ffffff', minorC: '#dcd6c9', main: '#ffffff', mainC: '#d3ccbd', hi: '#ffe08c', hiC: '#e6bd55', path: '#c9bfa8', rail: '#b9b3a6', tx: '#59606b', hood: '#5d6675', city: '#2b3342', halo: 'rgba(255,255,255,.92)', park: '#3d7a4a', hosp: '#b8403a', poi: '#6b7482', wt: '#2f7fae' },
  dark: { land: '#1b2230', g: '#1e322f', v: '#1d2f2e', w: '#122a43', e: '#232a3a', h: '#2c2835', c: '#232b3b', minor: '#333d50', minorC: '#141a26', main: '#465268', mainC: '#141a26', hi: '#5c6a85', hiC: '#141a26', path: '#3a4559', rail: '#3b4558', tx: '#aeb8c8', hood: '#93a0b5', city: '#dfe5ee', halo: 'rgba(27,34,48,.92)', park: '#7fb096', hosp: '#e29a95', poi: '#93a0b5', wt: '#6f9cc4' }
};
// largura da rua em px por classe e zoom (interpolada)
const W = { 1: [[8, .9], [9, 1.2], [11, 2.4], [13, 4], [15, 8], [17, 17], [19, 34]], 2: [[8, .5], [9, .8], [11, 1.7], [13, 3.4], [15, 7.5], [17, 16], [19, 32]], 3: [[10, .6], [12, 1.8], [13, 2.8], [15, 6.8], [17, 14.5], [19, 30]], 4: [[11, .5], [12, 1.1], [13, 2], [15, 5.6], [17, 13], [19, 28]], 5: [[13, .9], [14, 1.8], [15, 4], [16, 7], [17, 11.5], [19, 26]], 6: [[14, .7], [15, 1.6], [17, 5.5], [19, 14]], 7: [[15, .9], [17, 1.8], [19, 3]], 8: [[12, .7], [16, 1.6], [19, 3]], 9: [[11, .7], [14, 1.4], [17, 3.4], [19, 6]] };
// passando do último zoom da tabela, a rua cresce como no chão, e as linhas finas quase nada
function wid(c, z) { const a = W[c], u = a[a.length - 1]; if (z > u[0]) return u[1] * Math.pow(c < 7 ? 2 : 1.3, z - u[0]); if (z <= a[0][0]) return z < a[0][0] - .01 ? 0 : a[0][1]; for (let i = 1; i < a.length; i++) if (z <= a[i][0]) { const [z0, w0] = a[i - 1], [z1, w1] = a[i]; return w0 * Math.pow(w1 / w0, (z - z0) / (z1 - z0)); } }
const mainCache = new Map();
function mainCell(x, y) {
  const LCN = root.LCN, k = x + '/' + y;
  if (mainCache.has(k)) return mainCache.get(k);
  const raw = LCN.MP && LCN.MP.m[k], o = { roads: [], areas: [] };
  if (raw) { const [a, b] = raw.split('#'), ox = x * 16384, oy = y * 16384; if (a) a.split('|').forEach(r => { const f = r.split(','); o.roads.push({ c: +f[0], n: 0, P: LCN.pts(f[2], ox, oy) }); }); if (b) b.split('|').forEach(r => { const f = r.split(','); o.areas.push({ k: f[0], R: f.slice(1).map(s => LCN.pts(s, ox, oy)) }); }); }
  mainCache.set(k, o);
  return o;
}
function cellsFor(x0, y0, x1, y1, z) {
  const LCN = root.LCN, o = new Set(), S = z >= 13 ? 2048 : 16384;
  // bloco que ainda não chegou (só na página do link): entram as avenidas da visão geral
  for (let i = Math.floor(x0 / S); i <= Math.floor(x1 / S); i++) for (let j = Math.floor(y0 / S); j <= Math.floor(y1 / S); j++) o.add(S === 2048 ? LCN.cell(i, j) || mainCell(i >> 3, j >> 3) : mainCell(i, j));
  return o;
}
function drawTile(cv, coords, theme, res) {
  const T = TH[theme], z = coords.z, k = Math.pow(2, z - 17), ox = coords.x * 256 / k, oy = coords.y * 256 / k, cx = cv.getContext('2d', { alpha: false });
  cx.setTransform(res, 0, 0, res, 0, 0);
  cx.fillStyle = T.land; cx.fillRect(0, 0, 256, 256);
  const pad = 40 / k, C = cellsFor(ox - pad, oy - pad, ox + 256 / k + pad, oy + 256 / k + pad, z);
  const by = {};
  for (const c of C) for (const a of c.areas) { (by[a.k] = by[a.k] || []).push(a); }
  for (const key of ['c', 'e', 'h', 'v', 'g', 'w']) {
    if (!by[key]) continue;
    cx.beginPath();
    for (const a of by[key]) for (const r of a.R) { cx.moveTo((r[0] - ox) * k, (r[1] - oy) * k); for (let i = 2; i < r.length; i += 2) cx.lineTo((r[i] - ox) * k, (r[i + 1] - oy) * k); cx.closePath(); }
    cx.fillStyle = T[key]; cx.fill('evenodd');
    // cobre a emenda entre blocos vizinhos
    cx.strokeStyle = T[key]; cx.lineWidth = .7; cx.stroke();
  }
  const R = {}, x1 = 256 + 24, x0 = -24;
  for (const c of C) for (const r of c.roads) (R[r.c] = R[r.c] || []).push(r);
  const trace = L => { cx.beginPath(); for (const r of L) { const P = r.P; let px = (P[0] - ox) * k, py = (P[1] - oy) * k, pen = false; for (let i = 2; i < P.length; i += 2) { const X = (P[i] - ox) * k, Y = (P[i + 1] - oy) * k; if ((px < x0 && X < x0) || (px > x1 && X > x1) || (py < x0 && Y < x0) || (py > x1 && Y > x1)) pen = false; else { if (!pen) { cx.moveTo(px, py); pen = true; } cx.lineTo(X, Y); } px = X; py = Y; } } };
  cx.lineCap = 'round'; cx.lineJoin = 'round';
  const line = (c, w, col, dash) => { if (!R[c] || w <= 0) return; trace(R[c]); cx.lineWidth = w; cx.strokeStyle = col; cx.setLineDash(dash || []); cx.stroke(); if (dash) cx.setLineDash([]); };
  line(9, wid(9, z), T.w);
  line(8, wid(8, z), T.rail);
  line(7, wid(7, z), T.path, [3, 3]);
  const col = c => c <= 2 ? [T.hi, T.hiC] : c <= 4 ? [T.main, T.mainC] : [T.minor, T.minorC];
  const cs = z >= 16 ? 2 : z >= 14 ? 1.5 : 1;
  for (const c of [6, 5, 4, 3, 2, 1]) { const w = wid(c, z); if (w > 1.6 || (c < 5 && w > .8)) line(c, w + cs, col(c)[1]); }
  for (const c of [6, 5, 4, 3, 2, 1]) line(c, wid(c, z), wid(c, z) <= 1.6 && c >= 5 && theme === 'light' ? T.minorC : col(c)[0]);
}
// ocupa: [[x, y, raio]] em pontos do zoom 17, o que o app desenha por cima de perto (as plataformas): ali o mapa não escreve nomes
function make(L, theme0, ocupa) {
  let theme = theme0 || 'light';
  const res = Math.min(2, Math.max(1.5, root.devicePixelRatio || 1));
  const Tiles = L.GridLayer.extend({
    createTile(co) { const cv = L.DomUtil.create('canvas', 'leaflet-tile'); cv.width = cv.height = Math.round(256 * res); drawTile(cv, co, theme, res); return cv; }
  });
  const tiles = new Tiles({ minZoom: 8, maxZoom: 21, updateWhenZooming: false, keepBuffer: 3 });
  const Labels = L.Layer.extend({
    onAdd(map) { this._map = map; if (!map.getPane('nomes')) { map.createPane('nomes').style.zIndex = 350; map.getPane('nomes').style.pointerEvents = 'none'; } this.cv = L.DomUtil.create('canvas', 'leaflet-zoom-hide', map.getPane('nomes')); map.on('moveend resize', this.draw, this); this.draw(); },
    onRemove(map) { map.off('moveend resize', this.draw, this); this.cv.remove(); },
    draw() {
      const m = this._map, LCN = root.LCN;
      if (!m || !LCN || !LCN.MP) return;
      const sz = m.getSize(), pd = .15, w = Math.round(sz.x * (1 + 2 * pd)), h = Math.round(sz.y * (1 + 2 * pd)), dpr = Math.min(2, root.devicePixelRatio || 1), cv = this.cv, z = m.getZoom(), T = TH[theme];
      if (!sz.x || !sz.y) return;
      if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = w + 'px'; cv.style.height = h + 'px'; }
      const tl = m.containerPointToLayerPoint([-sz.x * pd, -sz.y * pd]).round(); L.DomUtil.setPosition(cv, tl);
      const org = m.getPixelOrigin().add(tl), k = Math.pow(2, z - 17), ox = org.x / k, oy = org.y / k, cx = cv.getContext('2d');
      cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, w, h); cx.lineJoin = 'round'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      const boxes = [], hit = (x, y, a, b) => boxes.some(q => Math.abs(q[0] - x) < q[2] + a && Math.abs(q[1] - y) < q[3] + b);
      const text = (s, x, y, font, col, hw, gap) => { cx.font = font; const tw = cx.measureText(s).width / 2, th = hw; if (hit(x, y, tw + (gap || 6), th + 3)) return false; boxes.push([x, y, tw + 4, th]); cx.strokeStyle = T.halo; cx.lineWidth = 3.2; cx.strokeText(s, x, y); cx.fillStyle = col; cx.fillText(s, x, y); return true; };
      const F = 'Overpass,system-ui,sans-serif';
      if (ocupa && z >= 16.5) for (const [X, Y, r] of ocupa) { const x = (X - ox) * k, y = (Y - oy) * k, q = r * k; if (x > -q && y > -q && x < w + q && y < h + q) boxes.push([x, y, q, q]); }
      for (const [n, r, X, Y] of LCN.MP.l) {
        const x = (X - ox) * k, y = (Y - oy) * k;
        if (x < -60 || y < -20 || x > w + 60 || y > h + 20) continue;
        if (r === 0) { if (z < 14) text(n, x, y, '700 ' + (z < 11 ? 14 : 16) + 'px ' + F, T.city, 9); }
        else if (r === 1) { if (z >= 10 && z < 15) text(n, x, y, '600 13px ' + F, T.city, 8); }
        else if (r === 2) { if (z >= 11) text(n, x, y, '600 12px ' + F, T.city, 7); }
        else if (z >= 13 && z < 17.5) text(n, x, y, '600 ' + (z >= 15 ? 13 : 11.5) + 'px ' + F, T.hood, 8, 14);
      }
      if (z >= 15.5) for (const [n, t, X, Y] of LCN.MP.p) { const x = (X - ox) * k, y = (Y - oy) * k; if (x < 0 || y < 0 || x > w || y > h) continue; const c = t === 'g' ? T.park : t === 'h' ? T.hosp : T.poi; if (text(n, x, y + 11, '500 11px ' + F, c, 7)) { cx.beginPath(); cx.arc(x, y, 3.2, 0, 7); cx.fillStyle = c; cx.fill(); } }
      if (z < 13.5) return;
      const done = [], R = [];
      for (const c of cellsFor(ox, oy, ox + w / k, oy + h / k, 14)) for (const r of c.roads) if (r.n && r.c <= (z >= 16 ? 6 : z >= 15 ? 5 : 3)) R.push(r);
      R.sort((a, b) => a.c - b.c);
      let cnt = 0;
      for (const r of R) {
        if (cnt > 160) break;
        const P = r.P, name = LCN.MP.n[r.n - 1], fs = r.c <= 3 ? 11.5 : 10.5;
        cx.font = '600 ' + fs + 'px ' + F;
        const tw = cx.measureText(name).width;
        // maior trecho quase reto
        let bl = 0, bi = 0, bj = 0, i = 0;
        while (i < P.length - 2) {
          const a0 = Math.atan2(P[i + 3] - P[i + 1], P[i + 2] - P[i]); let j = i + 2;
          while (j < P.length - 2) { let d = Math.abs(Math.atan2(P[j + 3] - P[j + 1], P[j + 2] - P[j]) - a0); if (d > Math.PI) d = 2 * Math.PI - d; if (d > .16) break; j += 2; }
          const l = Math.hypot(P[j] - P[i], P[j + 1] - P[i + 1]); if (l > bl) { bl = l; bi = i; bj = j; } i = j;
        }
        if (bl * k < tw + 10) continue;
        const x = ((P[bi] + P[bj]) / 2 - ox) * k, y = ((P[bi + 1] + P[bj + 1]) / 2 - oy) * k;
        if (x < 0 || y < 0 || x > w || y > h || done.some(q => q[0] === r.n && Math.hypot(q[1] - x, q[2] - y) < 260)) continue;
        let an = Math.atan2(P[bj + 1] - P[bi + 1], P[bj] - P[bi]); if (an > Math.PI / 2) an -= Math.PI; if (an < -Math.PI / 2) an += Math.PI;
        const a = tw / 2 * Math.abs(Math.cos(an)) + 7, b = tw / 2 * Math.abs(Math.sin(an)) + 7;
        if (hit(x, y, a, b)) continue;
        boxes.push([x, y, a, b]); done.push([r.n, x, y]); cnt++;
        cx.save(); cx.translate(x, y); cx.rotate(an); cx.strokeStyle = T.halo; cx.lineWidth = 3; cx.strokeText(name, 0, .5); cx.fillStyle = T.tx; cx.fillText(name, 0, .5); cx.restore();
      }
    }
  });
  const labels = new Labels();
  // redesenha no lugar o que toca a área b [x0, y0, x1, y1]
  const paint = b => { for (const q in tiles._tiles) { const t = tiles._tiles[q], s = 256 / Math.pow(2, t.coords.z - 17), x = t.coords.x * s, y = t.coords.y * s; if (x < b[2] && x + s > b[0] && y < b[3] && y + s > b[1]) drawTile(t.el, t.coords, theme, res); } labels.draw(); };
  return { addTo(map) { tiles.addTo(map); labels.addTo(map); return this; }, theme(t) { if (t === theme) return; theme = t; tiles.redraw(); labels.draw(); }, labels: () => labels.draw(), paint, land: () => TH[theme].land };
}
// o meio da parte do mapa que aparece não sai da região da RMTC. O meio da tela não serve de medida: o painel cobre um pedaço.
// pad: as margens de agora, ou nada quando quem manda é a posição da pessoa
const REG = [-17.02, -49.75, -16.24, -48.9]; // os pontos mais afastados, com uns 4 km de folga
function hold(L, map, pad) {
  map.on('moveend', () => {
    const o = pad(); if (!o) return;
    const sz = map.getSize(), p = L.point((o.paddingTopLeft[0] + sz.x - o.paddingBottomRight[0]) / 2, (o.paddingTopLeft[1] + sz.y - o.paddingBottomRight[1]) / 2), c = map.containerPointToLatLng(p);
    const la = Math.max(REG[0], Math.min(REG[2], c.lat)), lo = Math.max(REG[1], Math.min(REG[3], c.lng)); if (la === c.lat && lo === c.lng) return;
    // menos de 2 pontos é só arredondamento. Corrigir isso faz o mapa andar sozinho, porque cada movimento chama a conta de novo
    const d = map.latLngToContainerPoint([la, lo]).subtract(p).round(); if (Math.abs(d.x) > 1 || Math.abs(d.y) > 1) map.panBy(d);
  });
}
root.LCBASE = { make, hold, TH };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Linha ✓ — o mapa colorido (mapa.gl.js) no navegador: de onde vêm a biblioteca, os blocos e as letras.
   No app do celular tudo isso já vem dentro (mapa.bin). Aqui cada bloco é um arquivo pequeno e comprimido, e a página baixa só os da área
   que a pessoa olha. Vale para o app no navegador (site.js) e para a página da viagem (viewer.js). */
(function (root) {
'use strict';
const LIB = "app/maplibre-gl.c3d5cc52aa.js";
const TEM = {"v":"de971b126f","f":["f/Overpass Italic/0-255","f/Overpass Italic/8192-8447","f/Overpass Medium/0-255","f/Overpass Medium/8192-8447","f/Overpass SemiBold/0-255","f/Overpass SemiBold/8192-8447"],"z":{"10":[370,[[[559,560]],[[558,561]],[[559,561]]]],"11":[740,[[[1119,1119]],[[1119,1121]],[[1118,1122]],[[1117,1122]],[[1118,1122]],[[1118,1122]]]],"12":[1481,[[[2238,2239]],[[2238,2240],[2242,2243]],[[2238,2243]],[[2236,2243]],[[2236,2244]],[[2235,2244]],[[2235,2244]],[[2236,2244]],[[2237,2243]],[[2237,2244]],[[2239,2244]]]],"13":[2963,[[[4477,4479]],[[4477,4480],[4486,4487]],[[4477,4480],[4485,4487]],[[4477,4480],[4484,4487]],[[4478,4480],[4483,4487]],[[4474,4476],[4478,4486]],[[4473,4487]],[[4473,4488]],[[4474,4488]],[[4473,4487]],[[4471,4487]],[[4470,4488]],[[4470,4489]],[[4473,4489]],[[4473,4489]],[[4474,4485]],[[4474,4486]],[[4474,4488]],[[4474,4482],[4484,4489]],[[4478,4482],[4485,4489]],[[4478,4480],[4487,4489]]]],"14":[5928,[[[8956,8958]],[[8955,8958]],[[8955,8959],[8972,8974]],[[8955,8959],[8971,8974]],[[8956,8960],[8970,8974]],[[8957,8960],[8969,8974]],[[8957,8960],[8969,8973]],[[8958,8960],[8968,8972]],[[8958,8961],[8967,8971]],[[8958,8962],[8966,8971]],[[8949,8952],[8958,8963],[8965,8970]],[[8948,8952],[8958,8970]],[[8948,8954],[8956,8968],[8970,8975]],[[8948,8975]],[[8949,8975]],[[8949,8975]],[[8949,8971]],[[8947,8951],[8954,8971]],[[8946,8954],[8956,8973]],[[8946,8973]],[[8942,8944],[8946,8973]],[[8942,8944],[8951,8976]],[[8942,8944],[8947,8977]],[[8947,8977]],[[8947,8971],[8973,8977]],[[8947,8971],[8973,8977]],[[8953,8971]],[[8952,8968]],[[8951,8968]],[[8950,8968]],[[8950,8970]],[[8949,8971]],[[8949,8973]],[[8949,8960],[8962,8965],[8968,8974]],[[8949,8955],[8957,8960],[8962,8964],[8969,8977]],[[8957,8960],[8962,8964],[8971,8977]],[[8957,8960],[8972,8977]],[[8957,8960],[8974,8977]],[[8975,8977]]]],"7":[46,[[[69,70]]]],"8":[92,[[[139,140]],[[139,140]]]],"9":[185,[[[279,280]],[[279,280]]]]}};
// fora da região da RMTC não há nada para baixar
const existe = k => { if (k[0] === 'f') return TEM.f.includes(k); const [z, x, y] = k.split('/').map(Number), c = TEM.z[z], q = c && c[1][x - c[0]]; return !!q && q.some(t => y >= t[0] && y <= t[1]); };
const vindo = new Map(), dorme = ms => new Promise(ok => setTimeout(ok, ms));
async function baixa(k) {
  for (let i = 0, r; ; i++) try {
    r = null; r = await fetch(`app/m-${k.replace(/[/ ]/g, '-')}.${TEM.v}.gz`, { credentials: 'omit' }); if (!r.ok) throw new Error('HTTP ' + r.status);
    return new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  } catch (e) { if (i > 5 || (r && r.status === 404)) throw e; await dorme(1500 * 2 ** i); } // sem internet: tenta de novo por um minuto e meio
}
// nome do bloco ou da letra → Promise de Uint8Array, ou null quando não existe
function bloco(k) { const p = vindo.get(k); vindo.delete(k); return p || (existe(k) ? baixa(k) : Promise.resolve(null)); }
// O mapa colorido vai abrir: a biblioteca e o bloco da rua onde a pessoa está começam a vir já, sem esperar a primeira tela
let ligou = false;
function lib(lat, lon) {
  if (!ligou) { ligou = true; const l = document.createElement('link'); l.rel = 'preload'; l.as = 'script'; l.href = LIB; document.head.appendChild(l); }
  if (Number.isFinite(lat) && Number.isFinite(lon)) {
    const n = 2 ** 14, r = lat * Math.PI / 180, k = `14/${Math.floor((lon + 180) / 360 * n)}/${Math.floor((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n)}`;
    if (existe(k) && !vindo.has(k)) { const p = baixa(k); p.catch(() => { /* quem pedir o bloco avisa */ }); vindo.set(k, p); }
  }
  return LIB;
}
if (!root.DecompressionStream) root.LCGLFORCA = false; // navegador de antes de 2023 não abre os blocos: fica com o mapa simples
root.LCBLOCOS = { bloco, lib };
})(window);
;
/* Linha ✓ — só na versão do navegador (linhacerta.pages.dev): endereços do servidor, cores e os mapas em pedaços.
   No app do celular tudo já vem dentro; aqui a página baixa só a área que a pessoa olha ou onde vai andar. São dois mapas: o que aparece
   (blocos.js) e o das ruas por onde se anda a pé (map e near), que também é o que aparece onde não há placa de vídeo. */
(function (root) {
'use strict';
const FILES = {"lug": "app/lugares.314e02abf9.js", "est": "app/estab.00a34039eb.js"};
const get = async f => { const r = await fetch('mapa/' + f + '.json', { credentials: 'omit' }); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); };
const MP = { n: [], c: {}, o: {}, m: {}, l: [], p: [] }, got = new Set(), asked = new Set(), T = 4096; // cada pedaço junta 2 x 2 blocos
let have = null, seen = () => { /* o app ainda não pediu para ser avisado */ }, news = null;
// o pedaço que tem este bloco já chegou (ou não existe)? Se falta, pede
MP.has = (tx, ty) => { const g = (tx >> 1) + '-' + (ty >> 1); if (got.has(g) || !have.has(g)) return true; ask(g); return false; };
async function ask(g) {
  if (asked.has(g)) return;
  asked.add(g);
  const [X, Y] = g.split('-').map(Number), area = [X * T, Y * T, X * T + T, Y * T + T];
  try {
    const d = await get(g), n = MP.n.length;
    for (const s of d.n) MP.n.push(s);
    for (const k of Object.keys(d.c)) { MP.c[k] = d.c[k]; MP.o[k] = n; }
    got.add(g); tell(area);
  } catch (e) { setTimeout(() => { asked.delete(g); tell(area); }, 8000); } // sem internet: o que ainda fizer falta é pedido de novo
}
// vários pedaços chegam quase juntos: avisa uma vez só
function tell(b) {
  if (news) { news = [Math.min(news[0], b[0]), Math.min(news[1], b[1]), Math.max(news[2], b[2]), Math.max(news[3], b[3])]; return; }
  news = b; setTimeout(() => { const q = news; news = null; seen(q); }, 60);
}
async function map(f) { seen = f; const d = await get('geral'); MP.m = d.m; MP.l = d.l; MP.p = d.p; have = new Set(d.k); return MP; }
// adianta as ruas em volta da pessoa: é por elas que passa o caminho até o ponto
function near(lat, lon) {
  if (!have) return;
  const C = root.LCN, x = C.toX(lon), y = C.toY(lat), r = 900;
  for (const a of [x - r, x + r]) for (const b of [y - r, y + r]) MP.has(Math.floor(a / 2048), Math.floor(b / 2048));
}
// ---------- cores ----------
// O site abre claro, com o mapa colorido, mesmo em aparelho que usa tudo escuro. Quem preferir troca em Cores do app, e a escolha fica
// guardada (a página já aplica antes de desenhar: TEMA, em tools/build_site.py). Aqui, a barra do navegador acompanha
const barra = document.querySelector('meta[name=theme-color]'), escuro = root.matchMedia('(prefers-color-scheme: dark)');
const pinta = () => { barra.content = getComputedStyle(document.getElementById('bar')).backgroundColor; };
new MutationObserver(pinta).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
if (escuro.addEventListener) escuro.addEventListener('change', pinta);
pinta();

// teclado do iPhone cobre o fim da lista: o espaço de baixo cresce junto (style.css do site usa --kb)
const vv = root.visualViewport;
if (vv) vv.addEventListener('resize', () => document.documentElement.style.setProperty('--kb', Math.max(0, Math.round(root.innerHeight - vv.height * vv.scale)) + 'px'));
// guarda o app no aparelho depois que tudo abriu: na próxima vez abre rápido, e também sem internet
if ('serviceWorker' in navigator) root.addEventListener('load', () => {
  navigator.serviceWorker.register('/sw.js').then(() => navigator.serviceWorker.ready).then(r => setTimeout(() => { if (r.active) r.active.postMessage('guardar'); }, 4000)).catch(() => { /* navegador sem esse recurso: o site abre sempre pela internet */ });
});
root.LCSITE = Object.assign({
  ponto: '/api/ponto/', viagem: '/api/viagem/', map, near, bloco: root.LCBLOCOS.bloco,
  get gl() { let me = null; try { me = JSON.parse(localStorage.getItem('lc2.me')); } catch (e) { /* sem lugar guardado */ } return root.LCBLOCOS.lib(me && me.lat, me && me.lon); } // o app só lê isto quando vai abrir o mapa colorido
}, FILES);
})(window);
;
/* Linha ✓ — o que o app busca na internet: a previsão de cada ponto, na página que a RMTC deixa aberta para
   qualquer celular (m.rmtcgoiania.com.br), a posição do ônibus calculada por essas previsões e o canal do link
   ao vivo. Tudo com prazo, memória curta e mensagens de erro em português. */
(function (root) {
'use strict';
const G = root.LCG;
const PONTO = 'https://m.rmtcgoiania.com.br/horariodeviagem/visualizar/ssky/f8eKAp16dDo2Druke6kihtxkk4oHFhQ4gDzqYNvdl1LqGjlwDv/ponto/';
// no site quem busca é o servidor do Linha ✓: o navegador não deixa uma página ler a de outro endereço
const SITE = root.LCSITE || null;
const why = e => !e ? 'sem conexão' : e.name === 'AbortError' ? 'demorou demais para responder' : e.name === 'TypeError' ? 'sem conexão' : e.message || 'sem conexão';

const PRAZO = 15000;
async function http(url, o, sai) { // sai: recebe a função que desiste do pedido
  const ctl = typeof AbortController === 'function' ? new AbortController() : null, larga = () => { if (ctl) ctl.abort(); };
  const timer = setTimeout(larga, PRAZO); if (sai) sai(larga);
  try {
    const r = await fetch(url, Object.assign({ signal: ctl ? ctl.signal : undefined, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' }, o));
    if (!r.ok) { const e = new Error(SITE && r.status === 502 ? 'ela ' + (await r.text()).slice(0, 60) : 'o servidor respondeu ' + r.status); e.code = r.status; throw e; }
    return { t: await r.text(), age: Number(r.headers.get('x-idade')) || 0 };
  } finally { clearTimeout(timer); }
}
// pedidos iguais ao mesmo tempo viram um só
const inflight = new Map();
function once(k, fn) {
  if (inflight.has(k)) return inflight.get(k);
  const p = Promise.resolve().then(fn).finally(() => inflight.delete(k));
  inflight.set(k, p);
  return p;
}

// O celular dorme, ou o Android para o app, no meio de um pedido. Na volta a resposta é a de antes de dormir, e com a hora de agora passaria por nova; ou
// nem vem mais. Dá para saber pelo relógio: passou mais tempo do que o prazo deixa. Nos dois casos o app pede outra
const VIVOS = new Set(), dormiu = q => Date.now() - q.t0 > PRAZO + 3000;
async function acordado(url) {
  for (let n = 0; n < 3; n++) {
    const q = { t0: Date.now(), larga: null }; VIVOS.add(q);
    try { const p = await http(url, null, f => { q.larga = f; }); if (!dormiu(q)) return p; } catch (e) { if (!dormiu(q)) throw e; } finally { VIVOS.delete(q); }
  }
  throw Object.assign(new Error('dormiu'), { name: 'AbortError' });
}
// a pessoa voltou para o app: desiste dos pedidos que se perderam no caminho, sem esperar o prazo deles, e cada um é feito de novo
const acorda = () => VIVOS.forEach(q => { if (dormiu(q)) q.larga(); });

// ---------- previsão em um ponto ----------
// minutos até o próximo ônibus e o seguinte de cada linha. ap = posição do ônibus desconhecida,
// tempo tirado da tabela (a RMTC marca com "Aprox.")
const txt = s => String(s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
function minutes(t) {
  const m = /^(<\s*)?(\d{1,3})\s*min/i.exec(t);
  return m ? { min: m[1] ? .5 : +m[2], ap: /aprox/i.test(t) } : /^(agora|chegando)/i.test(t) ? { min: .5, ap: false } : null;
}
function parseTimes(html, id) {
  const t = String(html || ''), a = t.indexOf('subtab-previsoes');
  if (a < 0) throw new Error(/tipo de acesso inv|naopermitido/i.test(t) ? 'ela recusou o pedido' : /just a moment|cf-chl|attention required/i.test(t) ? 'ela pediu para confirmar que não é um robô' : 'ela mandou uma página diferente');
  const code = /C[óo]digo do Ponto:[\s\S]{0,80}?<p>\s*(\d*)\s*<\/p>/i.exec(t);
  if (id != null && code && code[1] && code[1] !== String(id)) throw new Error('ela respondeu com outro ponto');
  const out = [], body = t.slice(a, t.indexOf('</table>', a) + 1 || undefined);
  for (const m of body.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const c = Array.from(m[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi), x => txt(x[1]));
    if (c.length < 3 || !/^[A-Z]{0,3}\d{1,3}$/i.test(c[0])) continue;
    const mins = [c[2], c[3] || ''].map(minutes).filter(Boolean);
    // o próximo veio com um texto que não é tempo: o segundo não pode passar por primeiro calado
    if (mins.length && !minutes(c[2]) && /[a-zà-ú\d]/i.test(c[2])) mins[0].antes = c[2].slice(0, 30);
    if (mins.length) out.push({ line: c[0], dest: c[1].slice(0, 60), mins });
  }
  return out;
}
const timesC = new Map();
function stopTimes(id, force) {
  const k = String(id), c = timesC.get(k);
  if (!/^\d{1,6}$/.test(k)) return Promise.reject(new Error('ponto inválido'));
  if (!force && c && Date.now() - c.at < 15000) return Promise.resolve(c);
  return once('p' + k, async () => {
    try {
      const p = await acordado((SITE ? SITE.ponto : PONTO) + k), v = { rows: parseTimes(p.t, k), at: Date.now() - p.age * 1000 };
      timesC.set(k, v);
      if (timesC.size > 90) timesC.delete(timesC.keys().next().value);
      return v;
    } catch (e) { throw Object.assign(new Error(why(e)), { rede: e.name === 'TypeError' || e.name === 'AbortError' }); } // rede: ela nem respondeu
  });
}
const stopUrl = id => PONTO + encodeURIComponent(id);

// ---------- onde está o ônibus ----------
// A RMTC diz quantos minutos faltam em cada ponto. Olhando os pontos antes do seu, dá para saber por quais o
// ônibus já passou. p: sentido da linha; k: ponto da pessoa; Ts: minutos do próximo e do seguinte até ele;
// get(i): previsões desta linha no ponto i ([{ min, ap }]); tt(a, b): minutos de viagem entre dois pontos.
// Devolve o ponto que ele ainda vai passar (hi), em quantos minutos (t) e o último por onde já passou (lo), ou null.
async function whereBus(p, k, Ts, get, tt, hint) {
  const T = Ts[0];
  let hi = k, th = T, t2 = Ts[1], lo = -1, r = hint && hint.r || 1, n = 0; // r: quanto a RMTC demora a mais (ou a menos) que a nossa conta
  const off = (diff, d) => diff < -.6 ? 99 : Math.abs(diff - d) / (.28 * d + .9);
  for (; n < 5 && th > 1.6 && hi - lo > 1; n++) {
    let j = hi - 1;
    const goal = !n && !(hint && hint.r) && th > 8 ? th * .5 : th - 1; // primeiro mede no meio do caminho
    while (j > lo + 1 && tt(j, hi) * r < goal) j--;
    const v = await get(p.st[j]), d = tt(j, hi) * r;
    if (!v) break;
    // é o mesmo ônibus se a diferença de tempo combina com a viagem de j até hi, e combina melhor que com o seguinte
    const m = v.filter(x => !x.ap).map(x => ({ x, z: off(th - x.min, d), z2: t2 != null ? off(t2 - x.min, d) : 99 })).filter(q => q.z < 1.9 && q.z <= q.z2 + .15).sort((a, b) => a.z - b.z)[0];
    if (!m) { lo = j; continue; }
    const nx = v.filter(x => x.min > m.x.min)[0];
    hi = j; th = m.x.min; t2 = nx ? nx.min : null;
    const q = tt(hi, k);
    if (q > 4) r = Math.min(1.9, Math.max(.55, (T - th) / q));
  }
  return hi < k || T <= 3 ? { hi, t: th, lo, r, n } : null; // nenhum ponto confirmou: melhor não mostrar
}

// ---------- link ao vivo ----------
// A mensagem lacrada vai para o canal da viagem no servidor do Linha ✓ (servidor/viagem.js). No celular quem manda
// é a parte nativa do app, que continua com a tela apagada; no site, a própria página.
const nat = () => { try { return root.LinhaCertaApp && root.LinhaCertaApp.publish ? root.LinhaCertaApp : null; } catch (e) { return null; } };
const sentC = new Map(); // pedidos esperando resposta
let sentN = 0;
root.lcSent = (id, code, seen) => { const f = sentC.get(id); if (f) { sentC.delete(id); f([code, seen]); } };
const canPublish = () => !!(nat() || SITE);
// own: segredo de quem começou a viagem; o servidor só aceita mensagens de quem mandou a primeira.
// base: endereço do site. Devolve quantas pessoas estão com o link aberto
async function publish(topic, text, own, base) {
  if (!G.TOPIC_RE.test(topic)) throw new Error('tópico inválido');
  const fail = (m, code) => { const e = new Error(m); e.busy = code === 429 || code === 403; return e; };
  if (SITE) {
    try { return Number((await http(SITE.viagem + topic, { method: 'POST', body: text, headers: { 'content-type': 'text/plain', 'x-dono': own }, keepalive: true })).t) || 0; }
    catch (e) { throw fail(why(e), e && e.code); }
  }
  const n = nat(); if (!n) throw new Error('o link ao vivo só funciona no app instalado');
  const id = ++sentN, [code, seen] = await new Promise(ok => { sentC.set(id, ok); setTimeout(() => { sentC.delete(id); ok([0]); }, 30000); n.publish(base + 'api/viagem/', topic, text, own, id); });
  if (code === 200) return seen || 0;
  throw fail(code ? 'o servidor respondeu ' + code : 'sem conexão', code);
}

// ---------- versão nova do app do celular ----------
// As telas leem a lista do site (atualiza.txt) por conta própria, para avisar que saiu app novo. Ela só vale com a assinatura da chave do app, a mesma
// conta de Updater.java: sem isso, quem invadisse o site poria o aviso que quisesse na tela de todo mundo. CHAVE é a parte pública, a que está em
// tools/assinatura/certificado.der. Devolve o que foi assinado, ou vazio se não confere: pedir de novo não mudaria a resposta
const CHAVE = 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAkZqhL/lwWQw9B8ozjMn5AfztrfzGdrd2WZBjsju3XEf21QmYqWHLB7f1oEysst4LHScFeQhQ+PAmcNlXozS4ON8GOVHjor2/qPuVBfGvIv5EvlJ6Pc8olw6OdBSMSx3wN4rdCHcWLDGpPWrE05UMhc5FqL3tsc+HYDxyqwkjpnz3CaeeSk5JyrNcJK8Sl+O9jMFW5oAT5qgo2jUeCJ/iGzuqaIkncdO8tks4UJ7RcLtFI3gTirK27uA5+FTWZunOeN4XqQ34IN6GMEljHywQ8ERRM5ftDQ3yFJbAyq5EE9GKA+2X+xQQUr/2eBTkJtq5JH9D5ENEf3UYrLDmcd3d2wIDAQAB';
async function lista(url, chave) {
  const t = (await http(url)).t, i = t.indexOf('\nassinatura ') + 1, txt = t.slice(0, i), h = t.slice(i + 11).trim(), rsa = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' };
  if (!i || !/^([0-9a-f]{2})+$/.test(h)) return '';
  try {
    const C = root.crypto.subtle, k = await C.importKey('spki', G.unb64u(chave || CHAVE), rsa, false, ['verify']);
    return await C.verify(rsa, k, Uint8Array.from(h.match(/../g), x => parseInt(x, 16)), new TextEncoder().encode(txt)) ? txt : '';
  } catch (e) { return ''; } // este aparelho não sabe conferir: fica o aviso da parte nativa
}

const LCRT = { CHAVE, lista, stopTimes, acorda, parseTimes, stopUrl, whereBus, publish, canPublish };
if (typeof module !== 'undefined' && module.exports) module.exports = LCRT; else root.LCRT = LCRT;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Linha ✓ — a nossa conta em cima da previsão da RMTC. A página dela diz só quando vem o próximo. Olhando também um ponto mais
   à frente, dá para saber quando o último passou; e acompanhando as contagens dá para saber quanto ela erra e descontar.
   Não acessa a internet nem a tela (testes no Node). */
(function (root) {
'use strict';
const MIN = 6e4;
// a RMTC corta os segundos: "5 min" é qualquer coisa entre 5 e 6. Vale o meio
const meio = m => m.min < 1 ? .5 : m.min + .5;

// o ponto à frente que conta quem passou há pouco: o primeiro a "alvo" minutos do ponto k. n: quantos pontos tem o sentido.
// null: o ponto k é o último, ou o que há na frente está perto demais para separar um ônibus do outro.
// 5 minutos: com ônibus de verdade, mais longe a conta enxerga mais para trás, mas erra mais (README)
function adiante(n, k, tt, alvo) {
  let j = k + 1;
  while (j < n - 1 && tt(k, j) < (alvo || 5)) j++;
  return j < n && tt(k, j) >= 1.5 ? j : null;
}

// Quem passou pelo ponto da pessoa há pouco. K e J: o que a RMTC diz agora no ponto dela e no da frente ({ t: hora da leitura,
// m: [{ min, ap }] }, até dois ônibus em cada um); d: minutos de viagem entre os dois, pela nossa velocidade média.
// O ônibus que o ponto da frente espera e o dela não espera mais está entre os dois: já passou. Para saber qual é qual, testa
// nenhum, um ou dois ônibus entre os dois pontos e fica com o caso em que a viagem dá um tempo mais parecido com o esperado.
// Devolve { n: quantos se vê entre os dois, at: hora em que o último passou }, ou null quando não dá para saber.
function passou(now, K, J, d) {
  if (!K || !J || !J.m.length || !(d > 0)) return null;
  const vai = r => r.m.map(m => ({ x: meio(m) - (now - r.t) / MIN, ap: m.ap })).sort((p, q) => p.x - q.x).slice(0, 2);
  const a = vai(K), b = vai(J), fora = .25 * d + .9; // quanto a viagem costuma fugir da nossa conta
  const nota = v => ((v - d) / fora) ** 2, H = [];
  if (a[0]) {
    if (b[0].x > a[0].x) H.push({ n: 0, c: a[1] && b[1] ? (nota(b[0].x - a[0].x) + nota(b[1].x - a[1].x)) / 2 : nota(b[0].x - a[0].x), v: b[0].x - a[0].x });
    if (b[1] && b[1].x - a[0].x > b[0].x) H.push({ n: 1, c: nota(b[1].x - a[0].x), v: b[1].x - a[0].x });
    if (!b[1] && b[0].x < d + fora) H.push({ n: 1, c: Math.max(0, (b[0].x - d) / fora) ** 2 + .8, v: Math.max(d, b[0].x) });
  } else if (b[0].x < d * .85) H.push({ n: b[1] && b[1].x < d * .85 ? 2 : 1, c: .5, v: d }); // o ponto dela não tem previsão nenhuma
  if (a[0] && b[1] && b[1].x < d + fora) H.push({ n: 2, c: Math.max(0, (b[1].x - d) / fora) ** 2 + .5, v: Math.max(d, b[1].x) });
  const h = H.sort((p, q) => p.c - q.c)[0];
  if (!h || h.c > 4.5) return null;
  const u = h.n ? b[h.n - 1] : null;
  if (u && u.ap) return null; // tempo tirado da tabela não prova que ele passou
  return { n: h.n, at: u ? now - Math.max(0, h.v - u.x) * MIN : null };
}

// ---------- o app confere a RMTC ----------
// Enquanto a pessoa olha um ponto, o app vê a contagem de cada ônibus descer até zero e sumir: é a hora em que ele passou. Aí
// compara com o que a RMTC dizia de 5 em 5 minutos, até 30 minutos antes. Ninguém precisa ficar olhando.
// Segue as leituras de um ponto. st: {} na primeira vez; t: hora da leitura; m: [{ min, ap }]. Devolve os ônibus que saíram da
// lista desta vez: { P: hora em que passou, ou null se sumiu com tempo ainda por vir, p: [[hora, minutos ditos, se era da
// tabela], …], a: hora prevista }
function segue(st, t, m) {
  const v = m.map(q => ({ q, a: t + meio(q) * MIN })), par = [], us = new Set(), fim = [];
  if (st.t && t - st.t > 4 * MIN) st.v = []; // ficou sem olhar: não dá para dizer quando cada um passou
  st.t = t; st.v = st.v || [];
  for (const b of st.v) for (const x of v) { const d = Math.abs(x.a - b.a) / MIN; if (d <= Math.max(2.2, Math.min(6, .45 * Math.max(1, (b.a - t) / MIN) + 1.5))) par.push([d + (x.q.ap !== b.ap ? .7 : 0), b, x]); }
  par.sort((x, y) => x[0] - y[0]);
  const liga = (b, x) => { us.add(b); x.b = b; b.a = x.a; b.ap = x.q.ap; b.f = 0; b.p.push([t, x.q.min, x.q.ap]); if (b.p.length > 200) b.p.splice(1, 1); };
  for (const [, b, x] of par) if (!us.has(b) && !x.b) liga(b, x);
  // o primeiro da fila pulou para bem mais cedo ("19 min" virou "1 min"): é o mesmo ônibus, que a RMTC achava mais longe
  const b0 = st.v.filter(b => !us.has(b)).sort((x, y) => x.a - y.a)[0], x0 = v.filter(x => !x.b).sort((x, y) => x.a - y.a)[0];
  if (b0 && x0 && x0.a < b0.a && !st.v.some(b => us.has(b) && b.a < b0.a) && !v.some(x => x.b && x.a < x0.a)) liga(b0, x0);
  st.v = st.v.filter(b => {
    if (us.has(b)) return true;
    const [u, n] = b.p[b.p.length - 1]; b.f++;
    if (v.some(x => x.a <= b.a - .5 * MIN) && b.f <= 6) return true; // a página só mostra dois: este pode voltar quando o da frente passar
    fim.push({ P: n <= 2.5 ? Math.min(t, u + Math.max(10, Math.min(n, 1.5) * 60) * 1000) : null, p: b.p, a: b.a, ap: b.ap });
    return false;
  }).concat(v.filter(x => !x.b).map(x => ({ a: x.a, ap: x.q.ap, f: 0, p: [[t, x.q.min, x.q.ap]] })));
  return fim;
}
// Os ônibus que passaram, com as duas provas que existem: a contagem que chegou a zero ou, para o que sumiu da lista com tempo ainda
// por vir, o ponto da frente mostrando que um acabou de passar: foi ele, antes da hora. s: {} na primeira vez; ult: função que
// devolve o passou() de agora. Quem sumiu sem prova nenhuma (viagem cancelada, falha da RMTC) fica de fora. Devolve [{ b, P }]
function passaram(s, t, m, ult) {
  const R = [], foi = (b, P) => { R.push({ b, P }); s.pas = (s.pas || []).concat(P).slice(-6); };
  s.sai = (s.sai || []).filter(b => t - b.fim < 3 * MIN);
  for (const b of segue(s, t, m)) if (!b.ap) { if (b.P) foi(b, b.P); else s.sai.push(Object.assign(b, { fim: t })); } // contagem da tabela chega a zero sem ônibus nenhum passar
  const q = s.sai.length ? ult() : null;
  if (q && q.at && !(s.pas || []).some(P => Math.abs(P - q.at) < 2.5 * MIN)) { // o que passou pode ser outro, já anotado
    const u = b => b.p[b.p.length - 1][0], b = s.sai.filter(b => q.at >= u(b) - 1.5 * MIN && q.at < b.a - 2 * MIN).sort((x, y) => x.a - y.a)[0];
    if (b) { s.sai = s.sai.filter(x => x !== b); foi(b, Math.min(t, Math.max(u(b), q.at))); }
  }
  return R;
}
// o que a RMTC errou com um ônibus, quando dizia perto de 5, 10, 15… 30 minutos: { 5: minutos a mais que ela disse, … }.
// Tempo tirado da tabela não entra: não é previsão dela
const FALTAS = [5, 10, 15, 20, 25, 30];
function erros(p, P) {
  const o = {}, v = p.filter(x => !x[2]);
  for (const h of FALTAS) for (const larga of [1, 2]) { // a média das leituras em volta: uma só erra até meio minuto, porque ela corta os segundos
    const q = v.filter(x => Math.abs(x[1] - h) <= larga); if (!q.length || o[h] != null) continue;
    o[h] = Math.round(q.reduce((s, x) => s + (x[0] - P) / MIN + meio({ min: x[1] }), 0) / q.length * 10) / 10;
  }
  return o;
}
const meioDe = v => { const o = v.slice().sort((a, b) => a - b), k = o.length >> 1; return o.length % 2 ? o[k] : (o[k - 1] + o[k]) / 2; };
// o erro com um ônibus já conferido (r: erros()) quando ela dizia "min" minutos, de 5 para cima. Entre uma medida e outra vai em linha
// reta, para o tempo da tela não dar saltos. null: ninguém olhou a essa distância
function erroEm(r, min) {
  const b = FALTAS.find(h => h >= min) || 35, a = b - 5, ea = r[a], eb = r[b];
  if (ea != null && eb != null) return ea + (eb - ea) * (min - a) / 5;
  return ea != null && min - a <= 2.5 ? ea : eb != null && b - min <= 2.5 ? eb : null;
}
// O nosso tempo: o da RMTC menos o que ela costuma errar neste ponto e nesta linha. R: erros() dos ônibus já conferidos aqui.
// Só vale se já teria acertado mais que ela: cada ônibus é refeito com a conta dos outros. Devolve { d: minutos a tirar, n, dela,
// nosso: erro médio de cada um } ou null
function acerto(R, min) {
  const e = R.map(r => erroEm(r, Math.max(5, min))).filter(x => x != null).slice(-30);
  if (e.length < 5) return null;
  const media = v => v.reduce((s, x) => s + Math.abs(x), 0) / v.length, dela = media(e), nosso = media(e.map((x, i) => x - meioDe(e.filter((_, j) => j !== i))));
  return nosso <= dela - .5 && nosso <= dela * .85 ? { d: meioDe(e) * Math.min(1, min / 5), n: e.length, dela, nosso } : null; // nos 5 minutos finais o erro diminui até o zero: aí ele está no ponto
}

const LCPV = { adiante, passou, segue, passaram, erros, acerto };
if (typeof module !== 'undefined' && module.exports) module.exports = LCPV; else root.LCPV = LCPV;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Linha ✓ — os pontos invisíveis. Entre uma parada e a próxima, o trajeto é cortado em partes de uns 200 metros. Durante a viagem o app anota quanto tempo o
   ônibus levou em cada parte, e na próxima vez conta a chegada com isso, em vez de uma velocidade só para a cidade inteira. Nada disto sai do aparelho.
   Ideia do Felipe (28/12/2026), medida com 297 viagens de verdade de 7 linhas, das 7h às 8h (README): para quem está no ônibus, a hora de chegada errava 3,2 minutos em
   média; depois de cada linha passar uma vez por ali, 2,4.
   Não toca na tela nem na rede (testes no Node). */
(function (root) {
'use strict';
const PARTE = 200, MAX = 6000, TETO = 9; // metros de cada parte · quantas partes guardar · a partir daqui, viagem nova vale 1/10 e a antiga vai sumindo
let C = null, M = {}, V = 1, PAR = null; // net.js · o que se aprendeu, parte → [vezes, razão] para manhã, tarde e resto · muda a cada coisa nova · os pares de paradas com alguma coisa
// A razão é quantas vezes o tempo da conta do app o ônibus levou. Assim o que se aprende às 7h também serve um pouco às 20h, quando a rua anda mais
const faixa = c => c.k === 'u' ? c.min >= 300 && c.min < 600 ? 0 : c.min >= 900 && c.min < 1200 ? 1 : 2 : 2;
// as partes de um sentido p: B, as bordas em metros do trajeto; K, o nome de cada uma, "ponto>ponto/parte"; I[j], a primeira parte depois do ponto j.
// O nome não tem a linha: todas as que fazem as mesmas paradas aprendem juntas
function partes(p) {
  if (p.pi) return p.pi;
  C.geom(p); const id = C.N.S.id, B = [p.s[0]], K = [], I = [0];
  for (let j = 1; j < p.st.length; j++) { const a = p.s[j - 1], L = p.s[j] - a, n = Math.max(1, Math.round(L / PARTE)); for (let q = 1; q <= n; q++) { B.push(q === n ? p.s[j] : a + L * q / n); K.push(id[p.st[j - 1]] + '>' + id[p.st[j]] + '/' + q); } I.push(K.length); }
  return p.pi = { B, K, I };
}
// a razão de uma parte nesta faixa do dia. A tabela pesa como uma viagem, e o que foi visto em outra faixa, como meia
function razao(k, f) {
  const x = M[k]; if (!x) return 1; let s = 1, w = 1;
  for (let j = 0; j < 3; j++) { const n = x[2 * j] || 0, u = j === f ? n : Math.min(2, n) * .5; if (u) { s += u * x[2 * j + 1]; w += u; } } return s / w;
}
/* Para net.js: minutos a mais (ou a menos) desde o começo do sentido até cada ponto, na hora c. null: não há nada aprendido nesta linha.
   base(j): minutos do ponto j até o próximo, pela conta do app */
function soma(p, c, base) {
  if (p.pv !== V) { // vê pelas paradas se há algo aprendido aqui: abrir o desenho das 610 linhas à toa pesa no celular
    const id = C.N.S.id; PAR = PAR || new Set(Object.keys(M).map(k => k.slice(0, k.lastIndexOf('/')))); p.pv = V; p.px = {}; p.pn = PAR.size > 0 && p.st.some((x, j) => j && PAR.has(id[p.st[j - 1]] + '>' + id[x])); }
  if (!p.pn) return null;
  const f = faixa(c), k = f + ':' + C.speeds(c)[0]; if (p.px[k]) return p.px[k];
  const { K, I } = partes(p), x = [0]; for (let j = 0; j + 1 < p.st.length; j++) { let e = 0; const n = I[j + 1] - I[j]; for (let q = I[j]; q < I[j + 1]; q++) e += razao(K[q], f) - 1; x.push(x[j] + (n ? base(j) * e / n : 0)); }
  return p.px[k] = x;
}
// a que fração do tempo entre os pontos j e j + 1 fica a fração d da distância
function tempo(p, j, d, c) {
  if (p.pv !== V || !p.pn) return d; const { K, I } = partes(p), f = faixa(c), n = I[j + 1] - I[j]; let s = 0, a = 0;
  for (let q = 0; q < n; q++) { const r = razao(K[I[j] + q], f); s += r; a += r * Math.min(1, Math.max(0, d * n - q)); } return s ? a / s : d;
}
// ---------- aprender ----------
// L: o que foi medido nesta viagem, [parte, razão, faixa do dia]
const nova = () => ({ p: null, s: 0, t: 0, k: 0, t0: null, L: [] });
// o ônibus dela está na altura s do trajeto de p na hora t. A parte só conta com a posição vista nas duas bordas: 20 segundos sem GPS, e recomeça na próxima.
// Parado é diferente: alguns celulares se calam enquanto a pessoa não sai do lugar, e esse tempo no sinaleiro ou no terminal faz parte da conta
function passa(R, p, s, t) {
  const { B, K } = partes(p), dt = t - R.t;
  if (R.p !== p || dt < 0 || s < R.s - 60 || dt > 20000 && (s > R.s + 60 || dt > 36e4)) { R.p = p; R.s = s; R.t = t; R.t0 = null; R.k = B.findIndex(b => b > s); if (R.k < 0) R.k = B.length; return; }
  while (R.k < B.length && s >= B[R.k]) {
    const tk = R.t + dt * (s > R.s ? Math.max(0, B[R.k] - R.s) / (s - R.s) : 1), c = C.clock(tk);
    if (R.t0 != null) { const e = conta(p, R.k - 1, c), m = (tk - R.t0) / 6e4; if (e > .02 && m > 0) R.L.push([K[R.k - 1], m / e, faixa(c)]); }
    R.t0 = tk; R.k++;
  }
  R.s = Math.max(R.s, s); R.t = t;
}
// minutos da parte q pela conta do app, sem o que se aprendeu
function conta(p, q, c) { const { I } = partes(p); let j = 0; while (I[j + 1] <= q) j++; return C.base(p, j, j + 1, c) / (I[j + 1] - I[j]); }
// a viagem acabou bem: o que ela mediu passa a valer. Uma pane ou um salto do GPS não vira regra: cada medida conta de 1/3 a 4 vezes o tempo da conta
function guarda(R) {
  const L = R.L; R.L = []; if (!L.length) return 0;
  for (const [k, r, f] of L) { const x = M[k] = M[k] || [], n = x[2 * f] || 0, a = n ? x[2 * f + 1] : 0; for (let j = 0; j < 2 * f + 2; j++) if (x[j] == null) x[j] = 0; x[2 * f] = Math.min(TETO, n) + 1; x[2 * f + 1] = +(a + (Math.min(4, Math.max(.33, r)) - a) / (Math.min(TETO, n) + 1)).toFixed(3); }
  const Q = Object.keys(M), vezes = k => (M[k][0] || 0) + (M[k][2] || 0) + (M[k][4] || 0); if (Q.length > MAX) { const novo = new Set(L.map(x => x[0])); Q.filter(k => !novo.has(k)).sort((a, b) => vezes(a) - vezes(b)).slice(0, Q.length - MAX * .9).forEach(k => { delete M[k]; }); }
  V++; PAR = null; return L.length;
}
const certo = x => Array.isArray(x) && x.length >= 2 && x.length <= 6 && x.length % 2 === 0 && x.every(v => typeof v === 'number' && v >= 0 && v < 1e3) && [0, 2, 4].every(j => !x[j] || (x[j + 1] >= .3 && x[j + 1] <= 4));
// as medidas de uma viagem que ficou aberta quando o app fechou
const limpa = L => Array.isArray(L) ? L.filter(x => Array.isArray(x) && typeof x[0] === 'string' && x[1] > 0 && x[1] < 1e3 && [0, 1, 2].includes(x[2])).slice(0, 400) : [];
// quantos metros de rua já foram medidos
function metros() { const I = new Map(); let t = 0; C.N.S.id.forEach((x, i) => I.set(String(x), i)); for (const k in M) { const m = /^(.+)>(.+)\/(\d+)$/.exec(k), a = m && I.get(m[1]), b = m && I.get(m[2]); if (a == null || b == null) continue; const q = C.N.S.at[a].map(([l, d, j]) => [C.N.L[l].p[d], j]).find(([p, j]) => p.st[j + 1] === b); if (!q) continue; const { I: P, B } = partes(q[0]); t += (B[P[q[1] + 1]] - B[P[q[1]]]) / (P[q[1] + 1] - P[q[1]]); } return t; }
function abre(o) { M = {}; V++; PAR = null; if (o && typeof o === 'object' && !Array.isArray(o)) for (const k in o) if (certo(o[k])) M[k] = o[k].slice(); }
const LCPI = { liga: c => { C = c; }, partes, soma, tempo, nova, passa, guarda, limpa, metros, abre, tudo: () => M, quantas: () => Object.keys(M).length, razao, faixa };
if (typeof module !== 'undefined' && module.exports) module.exports = LCPI; else root.LCPI = LCPI;
})(typeof window !== 'undefined' ? window : globalThis);
;
// Gerado por tools/terminais.py a partir de dados/terminais.geojson. Não edite à mão.
(typeof window !== 'undefined' ? window : globalThis).LCTERM = [["30521 30522 30523 30524","Maranata","Oeste",12.0,1,[-16811709,-49363085,621,171]],["30512 30513","Maranata","Leste",12.0,1,[-16811133,-49362689,-630,-149]],["30121 30122 30123 30124 30125","Araguaia","Norte",9.3,1,[-16811649,-49242053,344,599]],["30111 30112 30113 30114","Araguaia","Sul",9.3,1,[-16811453,-49241346,-290,-541]],["30175 30176 30177 30178 30179","Veiga Jardim","Sul",11.5,1,[-16787503,-49279319,213,-713]],["30161 30162 30163 30164 30165 30166","Veiga Jardim","Norte",11.5,1,[-16787160,-49279604,-283,940]],["30412 30413 30414 30415 30416 30417 30418","Garavelo","A",9.0,1,[-16765442,-49349116,-58,-44,-160,-120,-130,-90,-130,-90,-140,-80,-150,-80,-120,-70,-63,-37]],["30420 30421 30422 30423 30424 30425 30426 30427","Garavelo","B",9.0,1,[-16766303,-49349526,63,36,160,90,130,80,130,100,120,80,160,120,100,80,100,90,55,49]],["30221 30222 30223","Cruzeiro","B",6.0,1,[-16745034,-49281415,-269,-512]],["30244 30245 30246","Cruzeiro","D Sul",3.6,1,[-16745285,-49281274,-292,-531]],["30242 30243","Cruzeiro","D Norte",3.6,1,[-16745375,-49281576,179,342]],["30251 30252 30253","Cruzeiro","E",6.0,1,[-16745404,-49281195,-292,-530]],["30262 30263","Cruzeiro","F",6.0,1,[-16745661,-49281366,-167,-277]],["30271 30272 30273","Cruzeiro","G",6.0,1,[-16745685,-49281014,-251,-461]],["30212 30213","Cruzeiro","A",9.0,1,[-16744253,-49280239,-317,-601]],["30072 30073 30074","Vila Brasília","A Oeste",3.8,1,[-16742489,-49255419,509,-150]],["30062 30063 30064 30065","Vila Brasília","A Leste",3.8,1,[-16742221,-49255428,-537,163]],["30343 30345 30346 30347","Bandeiras","C",7.0,1,[-16710332,-49310667,674,-23]],["30333 30334 30335 30336 30337 30338 30339","Bandeiras","B Oeste",6.4,1,[-16710671,-49310491,1063,-78]],["30327 30328 30329 30330","Bandeiras","B Leste",6.4,1,[-16710178,-49310408,-654,47]],["30314 30315 30316 30317 30318","Bandeiras","A",6.0,1,[-16710661,-49310232,933,-69]],["30016 30017","Isidória","E Oeste",2.7,1,[-16714055,-49253149,469,104]],["30014","Isidória","E Leste",2.7,1,[-16713595,-49252997,-468,-99]],["30041 30042 30043","Isidória","D",6.0,1,[-16713980,-49252948,420,105]],["30031 30032 30033","Isidória","C",6.0,1,[-16714001,-49252825,411,91]],["30021 30022 30023","Isidória","B",6.0,1,[-16714020,-49252717,390,94]],["30012 30013","Isidória","A",6.0,1,[-16714041,-49252597,271,63]],["30611 30612 30613","Parque Oeste","Norte",5.8,1,[-16701398,-49334285,44,480]],["30621 30622 30623 30624","Parque Oeste","Sul",5.8,1,[-16701451,-49333726,-58,-539]],["30711 30712 30713","Goiânia Viva","Sul",6.3,1,[-16696556,-49351283,311,-395]],["30722 30723","Goiânia Viva","Norte",6.3,1,[-16696264,-49351468,-202,256]],["31721 31722 31723 31726 31728","Senador Canedo","Oeste",9.6,1,[-16698036,-49101647,1073,-805]],["31713 31714 31715 31716","Senador Canedo","Leste",9.6,1,[-16697239,-49102024,-722,542]],["31724","Senador Canedo","Oeste externa",5.0,0,[-16697762,-49102000,124,-101]],["31411 31412 31413","Praça A","A",6.0,1,[-16673499,-49284231,199,-467]],["31422 31423 31424","Praça A","E",6.0,1,[-16673862,-49284849,-185,469]],["31414 31415 31416","Praça A","B",6.0,0,[-16673639,-49284271,204,-519]],["31417","Praça A","C",4.0,0,[-16673604,-49284527,104,-281]],["31418","Praça A","C Leste",4.0,0,[-16673724,-49284527,-119,282]],["31419 31420 31421","Praça A","D",6.0,0,[-16673693,-49284789,-196,488]],["31511 31512 31513 31514 31515 31516 31517 31518 31519 31520","Praça da Bíblia","A",6.0,1,[-16671542,-49235655,27,-1440]],["31534 31537","Praça da Bíblia","B Norte",4.0,1,[-16671590,-49236861,-30,1783]],["31535 31536","Praça da Bíblia","B Sul",4.0,1,[-16671684,-49235078,25,-1783]],["31524 31525 31526 31527 31528 31529 31530 31531","Praça da Bíblia","C",7.0,1,[-16671751,-49236235,-13,1180]],["31218 31217 31216 31215","Padre Pelágio","A",8.5,1,[-16659481,-49327992,881,11]],["31223 31222 31221 31220","Padre Pelágio","B",8.5,1,[-16659481,-49327840,881,29]],["31227 31226 31225 31224","Padre Pelágio","C",8.0,1,[-16659481,-49327666,881,14]],["31232 31233","Padre Pelágio","D Oeste",9.0,0,[-16659976,-49327536,522,17]],["31235 31234","Padre Pelágio","D Leste",8.0,0,[-16658861,-49327248,-881,6]],["31321 31322 31323 31324 31325 31326 31327","Dergo","B",8.0,1,[-16668282,-49305139,281,-1024]],["31311","Dergo","A Sul",2.0,1,[-16668207,-49304936,126,-469]],["31312","Dergo","A Norte",2.0,1,[-16668049,-49305399,-119,459]],["31661 31662 31663 31664 31665","Paulo Garcia","A",5.0,1,[-16660669,-49260879,988,-291]],["31671","Paulo Garcia","B Leste",5.0,0,[-16661107,-49260843,1317,-396]],["31672","Paulo Garcia","B Oeste",8.0,0,[-16659816,-49261327,-1317,395]],["31621 31622 31623 31624 31625 31626 31627 31628 31629 31630 31631","Novo Mundo","Sul",9.0,1,[-16666573,-49211919,1002,-1216]],["31611 31612","Novo Mundo","Eixo",9.0,1,[-16665517,-49212948,-1130,1371]],["30921 30922 30923","Trindade","B",8.0,1,[-16650646,-49489700,-356,-342]],["30920","Trindade","A",7.5,1,[-16650861,-49489734,-318,-332]],["30811 30813 30814","Vera Cruz","A Oeste",8.5,1,[-16657860,-49381888,580,144]],["30821 30822 30823 30824","Vera Cruz","A Leste",8.5,1,[-16657351,-49381591,-538,-150]],["30831 30832","Vera Cruz","B",7.0,1,[-16657246,-49381850,-387,-80]],["31911 31912 31913 31914 31915 31916","Hailé Pinheiro","A",5.0,1,[-16632262,-49272895,1023,-108]],["31921","Hailé Pinheiro","B Oeste",5.0,0,[-16632071,-49273122,-621,70]],["31924","Hailé Pinheiro","B Leste",4.3,0,[-16632341,-49272960,720,-79]],["31111 31113 31114","Recanto do Bosque","A",9.0,1,[-16606630,-49316946,603,-1093]],["31119 31120","Recanto do Bosque","C Sul",9.0,1,[-16606191,-49318189,-661,1136]],["31116 31117 31118","Recanto do Bosque","C Norte",3.8,0,[-16606145,-49318143,-613,1064]],["31121","Recanto do Bosque","B",10.0,0,[-16606731,-49317062,613,-1064]],["31004","Goianira","Oeste",7.0,1,[-16497429,-49424932,225,43]],["31005","Goianira","Leste",7.0,1,[-16497249,-49424751,-225,-46]],["31810 31813","Nerópolis","Oeste",4.8,1,[-16420546,-49220898,369,40]],["31812","Nerópolis","Leste",4.8,1,[-16420168,-49220751,-369,-38]]];
;
/* Linha ✓ — de que lado da borda da plataforma a pessoa está, descontando o erro do GPS. Ideia do Felipe: a borda é uma linha;
   de um lado é o embarque, do outro os ônibus, e atravessar a linha é entrar.

   O GPS erra 3 a 8 metros em um terminal, mais do que a distância que importa. Mas esse erro muda devagar, e dá para descobrir boa
   parte dele: enquanto espera, a pessoa só pode estar em cima da plataforma; se o GPS a mostra em outro lugar, a diferença é erro.
   Para isso o app imagina centenas de versões da mesma viagem, cada uma com um lugar, um erro de GPS e uma direção do celular
   (filtro de partículas). A cada passo todas andam; as que não combinam com o GPS ou com o mapa do terminal somem. No fim, a parte
   das que atravessaram a linha é a chance de a pessoa ter entrado.

   u: metros da borda, positivo no embarque e negativo do lado do ônibus. v: metros ao longo da borda. As bordas vêm de
   dados/terminais.geojson. Não toca na tela nem na internet. */
(function (root) {
'use strict';
const R = Math.PI / 180, N = 600, JP = .15, JS = 18;
const sorte = s => { let a = s >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

/* o: { W: fundura da plataforma, H: rumo da borda (graus; o ônibus fica à esquerda dele) } */
function cria(o) { const P = { W: o.W, H: o.H, u: new Float64Array(N), v: new Float64Array(N), a: new Float64Array(N), k: new Float64Array(N), eu: new Float64Array(N), ev: new Float64Array(N), w: new Float64Array(N).fill(1 / N), p: 0, t: 0, g: 0, r: sorte(o.semente || 7), ok: false, pa: 9 }; return P; }
const normal = P => Math.sqrt(-2 * Math.log(1 - P.r())) * Math.cos(6.283185 * P.r());
// primeira posição: espalha as versões pela plataforma, com o erro que cada uma precisa ter
function comeca(P, t, gu, gv, acc) {
  const s = erro(acc); for (let i = 0; i < N; i++) { P.u[i] = .3 + P.r() * Math.max(.5, P.W - .5); P.v[i] = gv + normal(P) * s; P.a[i] = P.r() * 360; P.k[i] = 1.15 + normal(P) * .18; P.eu[i] = 0; P.ev[i] = 0; }
  // o erro do GPS é calculado à parte em cada versão (filtro de Kalman): eu e ev são o palpite dele, p o quanto ainda pode variar
  P.p = s * s; P.t = P.g = t; P.gu = P.gv = 1e9; P.ok = true; mede(P, t, gu, gv, acc);
}
const erro = acc => Math.max(2.2, Math.min(9, acc * .75));
/* um segundo: anda: a pessoa deu passos; giro: para onde o celular aponta (graus, zero qualquer) ou null; porta: 0 a 1, a chance de
   haver um ônibus de porta aberta na borda */
function passo(P, anda, giro, porta) {
  if (!P.ok) return;
  if (!anda) { P.pa++; return; }
  // cada vez que ela volta a andar, a direção pode ter mudado sem o app notar (trocou de mão, virou o celular)
  if (P.pa > 3) for (let i = 0; i < N; i++) P.a[i] = P.r() < JP ? P.r() * 360 : P.a[i] + normal(P) * JS;
  P.pa = 0; P.p += 1.2; // andando, o GPS erra mais: chega atrasado e, em muitos celulares, só se mexe depois de alguns passos
  for (let i = 0; i < N; i++) {
    const h = giro == null ? P.r() * 360 : giro + P.a[i] + normal(P) * 14, m = P.k[i] * (P.u[i] < .3 ? .7 : 1) * (.75 + P.r() * .5), d = (h - P.H) * R, u0 = P.u[i];
    let u = u0 + Math.sin(d) * m, v = P.v[i] + Math.cos(d) * m;
    if (u0 > 0 && u <= 0) { // atravessar a borda: só com ônibus ali; sem ele, quase ninguém desce para a pista
      if (P.r() > porta) { u = .15 + P.r() * .3; if (porta < .05) P.w[i] *= .6; }
    } else if (u0 <= 0 && u < -2.4) u = -2.2 + P.r() * .5; // dentro do ônibus só dá para andar no corredor
    if (u > P.W) { u = P.W - P.r() * .5; P.w[i] *= .7; }
    P.u[i] = u; P.v[i] = v;
  }
}
// celular mudou de lugar no corpo: a direção em que ele aponta não vale mais. bus: o que a bússola diz agora, e se ele está na mão
// (na mão, quase sempre aponta para onde a pessoa vai); perto de ferro ela erra, então é só um palpite
function mexeu(P, giro, bus, mao) { if (P.ok) for (let i = 0; i < N; i++) if (P.r() < .85) P.a[i] = mao && giro != null && bus != null && P.r() < .75 ? bus - giro + normal(P) * 28 : P.r() * 360; }
// posição do GPS. outra: veio de outra fonte (GPS, Wi-Fi…), e o erro dela ainda não se sabe
function mede(P, t, gu, gv, acc, outra) {
  if (!P.ok) { comeca(P, t, gu, gv, acc); return; }
  if (outra) { P.p = erro(acc) * erro(acc); P.eu.fill(0); P.ev.fill(0); }
  // muito celular segura a posição enquanto a pessoa está quase parada: a mesma posição de novo não é notícia, e o erro segue mudando por baixo
  else if (Math.hypot(gu - P.gu, gv - P.gv) < .4) return;
  P.gu = gu; P.gv = gv;
  const dt = Math.max(0, (t - P.t) / 1000), s = erro(acc), ro = Math.exp(-dt / 80), q = s * s * (1 - ro * ro), r = 1.4 * 1.4; P.t = t;
  const p = P.p * ro * ro + q, K = p / (p + r), v2 = p + r; let W = 0;
  for (let i = 0; i < N; i++) {
    const eu = P.eu[i] * ro, ev = P.ev[i] * ro, iu = gu - P.u[i] - eu, iv = gv - P.v[i] - ev;
    P.w[i] *= Math.exp(-(iu * iu + iv * iv) / (2 * v2)) + 1e-4; P.eu[i] = eu + K * iu; P.ev[i] = ev + K * iv; W += P.w[i];
  }
  P.p = p * (1 - K); let n = 0; for (let i = 0; i < N; i++) { P.w[i] /= W; n += P.w[i] * P.w[i]; }
  if (1 / n < N * .5) sorteia(P);
}
function sorteia(P) { // as versões que combinam se multiplicam; as que não combinam somem
  const c = ['u', 'v', 'a', 'k', 'eu', 'ev'], o = c.map(k => P[k].slice()); let x = P.r() / N, s = P.w[0], j = 0;
  for (let i = 0; i < N; i++) { while (x > s && j < N - 1) s += P.w[++j]; c.forEach((k, n) => { P[k][i] = o[n][j]; }); P.a[i] += normal(P) * 4; P.k[i] = Math.max(.6, Math.min(1.8, P.k[i] + normal(P) * .03)); x += 1 / N; }
  P.w.fill(1 / N);
}
// { p: chance de estar do lado do ônibus, u: metros da borda, v: metros ao longo dela, erro: quanto u ainda pode variar }
function onde(P) { if (!P.ok) return null; let p = 0, u = 0, v = 0, q = 0; for (let i = 0; i < N; i++) { if (P.u[i] <= 0) p += P.w[i]; u += P.w[i] * P.u[i]; v += P.w[i] * P.v[i]; } for (let i = 0; i < N; i++) q += P.w[i] * Math.pow(P.u[i] - u, 2); return { p, u, v, erro: Math.sqrt(q) }; }

// ---------- as bordas (terminais.js) ----------
let BD = null;
function bordas() { // { t: terminal, n: plataforma, W: fundura, ok: a imagem deixou ver bem, pts, ids }
  if (!BD) BD = (root.LCTERM || []).map(([ids, t, n, W, ok, c]) => { let a = c[0], b = c[1]; const pts = [[a / 1e6, b / 1e6]]; for (let i = 2; i < c.length; i += 2) { a += c[i]; b += c[i + 1]; pts.push([a / 1e6, b / 1e6]); } return { t, n, W, ok: !!ok, pts, ids: ids.split(' ') }; });
  return BD;
}
const M1 = 111195, kx = la => M1 * Math.cos(la * R);
/* a borda no pedaço em que fica o ponto id, como eixo de medida: o lugar mais perto do ponto, o rumo ali e onde a borda começa e acaba
   (de, ate: metros a partir do ponto). null: ponto sem borda */
function borda(id, lat, lon) {
  const b = bordas().find(x => x.ids.includes(String(id))); if (!b) return null; const k = kx(lat); let m = null, c = 0;
  for (let i = 1; i < b.pts.length; i++) {
    const [a0, o0] = b.pts[i - 1], [a1, o1] = b.pts[i], dx = (o1 - o0) * k, dy = (a1 - a0) * M1, l = Math.hypot(dx, dy), px = (lon - o0) * k, py = (lat - a0) * M1, f = Math.max(0, Math.min(1, (px * dx + py * dy) / (l * l))), d = Math.hypot(px - f * dx, py - f * dy);
    if (!m || d < m.d) m = { d, lat: a0 + f * (a1 - a0), lon: o0 + f * (o1 - o0), H: (Math.atan2(dx, dy) / R + 360) % 360, de: -c - f * l };
    c += l;
  }
  return Object.assign(m, { ate: c + m.de, W: b.W, ok: b.ok, n: b.n });
}
// [metros da borda (positivo no embarque), metros ao longo dela]
function uv(b, lat, lon) { const x = (lon - b.lon) * kx(b.lat), y = (lat - b.lat) * M1, s = Math.sin(b.H * R), c = Math.cos(b.H * R); return [x * c - y * s, x * s + y * c]; }
// o caminho de volta: [latitude, longitude] de quem está a u metros da borda e v metros ao longo dela
function ll(b, u, v) { const s = Math.sin(b.H * R), c = Math.cos(b.H * R); return [b.lat + (v * c - u * s) / M1, b.lon + (u * c + v * s) / kx(b.lat)]; }
// contorno da faixa de largura w ao lado da borda: positiva no embarque, negativa nos ônibus
function lado(b, w) {
  const k = kx(b.pts[0][0]), q = b.pts.map(([la, lo], i) => { const a = b.pts[Math.max(0, i - 1)], z = b.pts[Math.min(b.pts.length - 1, i + 1)], x = (z[1] - a[1]) * k, y = (z[0] - a[0]) * M1, l = Math.hypot(x, y); return [la - x / l * w / M1, lo + y / l * w / k]; });
  return b.pts.concat(q.reverse());
}

const trechos = b => { const k = kx(b.pts[0][0]); return b.pts.slice(1).map((p, i) => Math.hypot((p[1] - b.pts[i][1]) * k, (p[0] - b.pts[i][0]) * M1)); }, comp = b => trechos(b).reduce((x, y) => x + y, 0); // metros
// um lugar da borda (q: que parte dela já ficou para trás, de 0 a 1), afastado w metros, e o rumo ali: onde vai o nome da faixa
function meio(b, w, q) {
  const k = kx(b.pts[0][0]), D = trechos(b); let f = comp(b) * (q == null ? .5 : q), i = 0; while (i < D.length - 1 && f > D[i]) f -= D[i++];
  const a = b.pts[i], z = b.pts[i + 1], x = (z[1] - a[1]) * k / D[i], y = (z[0] - a[0]) * M1 / D[i]; return { ll: [a[0] + (y * f - x * w) / M1, a[1] + (x * f + y * w) / k], H: (Math.atan2(x, y) / R + 360) % 360 };
}

const LCP = { cria, passo, mexeu, mede, onde, erro, bordas, borda, uv, ll, lado, meio, comp };
if (typeof module !== 'undefined' && module.exports) module.exports = LCP; else root.LCP = LCP;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Linha ✓ — telas do app: busca, linha, ponto, como chegar, guia a pé e dentro do ônibus.
   A rede (linhas, pontos, ruas, lugares) vem de net.js e funciona sem internet; o tempo real vem de rt.js. */
(() => {
'use strict';
const G = window.LCG, C = window.LCN, RT = window.LCRT, E = window.LCE, D = window.LCD, PV = window.LCPV, CM = window.LCK, PE = window.LCPE, NV = window.LCNOV, PI = window.LCPI;
// o mapa vem da placa de vídeo (mapa.gl.js) ou, onde não dá, do Leaflet com base.js. Os comandos são os mesmos
const GLM = !!(window.LCGL && window.LCGL.ok()), L = GLM ? window.LCGL.L : window.L;
const $ = (s, r) => (r || document).querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const NATIVE = (() => { try { return window.LinhaCertaApp || null; } catch (e) { return null; } })();
const IN_CLAUDE = !NATIVE && (!!window.claude || (() => { try { return window.self !== window.top; } catch (e) { return true; } })());
const LIVE = !IN_CLAUDE; // dentro do Claude a página não pode buscar nada na internet
const SITE = window.LCSITE || null; // versão que abre no navegador, em linhacerta.pages.dev (site.js)
const CANVIB = !!NATIVE || (typeof navigator.vibrate === 'function' && !(SITE && window.matchMedia('(hover: hover)').matches)); // iPhone e computador não vibram
const RM = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
const DK = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : { matches: false };
const isDark = () => { const t = document.documentElement.dataset.theme; return LD && (t ? t === 'dark' : DK.matches); }; // LD: navegador velho só tem as cores claras
const store = {
  get(k, d) { try { const v = localStorage.getItem('lc2.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { if (v == null) localStorage.removeItem('lc2.' + k); else localStorage.setItem('lc2.' + k, JSON.stringify(v)); } catch (e) { /* sem espaço: segue sem guardar */ } }
};
// tipo de linha: nome, cor da placa, cor no mapa escuro e, onde a placa sumiria no escuro, a cor dela lá
const TY = { e: ['Eixo', '#25324b', '#8fa6d8', '#4d6499'], a: ['Alimentadora', '#0c7c57', '#43c08a'], x: ['Expressa', '#c02a20', '#f2766f'], h: ['Eixo Anhanguera', '#c4460b', '#ff8a4c'], b: ['BRT Norte-Sul', '#6b2fa0', '#c08af0'], n: ['24 horas', '#5b6577', '#a9b6c8'] };
const col = L => TY[L.ty][1], colM = L => TY[L.ty][isDark() ? 2 : 1]; // placa e traço no mapa
const LD = !!(window.CSS && CSS.supports && CSS.supports('color', 'light-dark(#000,#fff)')), colP = L => LD && TY[L.ty][3] ? `light-dark(${TY[L.ty][1]},${TY[L.ty][3]})` : TY[L.ty][1];
const FLAG = window.LCH.FLAG;
const S = { view: 'home', me: store.get('me', null), dest: store.get('dest', null), q: '', aviso: store.get('aviso', 'txt'), vib: store.get('vib', true), fav: store.get('fav', []), favp: store.get('favp', []), rec: store.get('rec2', []), lug: store.get('lug', []), lf: '', lk: {}, lto: {}, ldt: {}, ty: '', pickFor: '', when: null, via: '', far: false, nome: store.get('nome', null), des: store.get('des', null) }; // des: o desenho que a pessoa escolheu para ela, 'h' ou 'm'
// página do link ao vivo. O endereço que vai na mensagem vem de link.json: dá para trocar sem instalar o app de novo
const HOME = 'https://linhacerta.pages.dev/';
const { fm, mn } = D;
const pts = n => n + (n === 1 ? ' ponto' : ' pontos');
const falta = t => (Math.round(t) <= 1 ? 'falta ' : 'faltam ') + mn(t);
const clk = ms => new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' }).format(new Date(ms));
const plate = (L, o) => `<span class="pl${o && o.s ? ' sl' : ''}${o && o.off ? ' off' : ''}" style="--c:${colP(L)}">${esc(L.n)}</span>`;
const fix6 = v => +v.toFixed(6);
let toastT = 0;
function toast(t) { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { e.hidden = true; }, 4200); }

// ---------- painel e mapa ----------
const desk = () => window.innerWidth >= 720;
// alturas do painel: peek (só o cartão do ponto mais perto), min, half, nav (em viagem), full e pag (a tela inteira, sem mapa)
let snap = 'half', shPx = 0;
const alto = q => { const e = $(q); return e ? e.offsetHeight : 0; }, baixo = q => { const e = $(q), b = e && e.offsetHeight && e.getBoundingClientRect(); return b ? b.bottom : 0; };
const navPx = () => alto('#nav'), topoPx = () => NAV ? baixo('#guide') : Math.max(baixo('#bar'), baixo('#top'));
function shH(n) {
  const H = window.innerHeight - navPx();
  if (n === 'peek') { const e = $('#body').firstElementChild; return e ? Math.min(H * .6, e.offsetHeight + 13) : 160; }
  return n === 'full' ? H - topoPx() - 8 : n === 'pag' ? H - baixo('#bar') : n === 'min' ? 150 : n === 'nav' ? Math.min(H * .44, 330) : Math.round(H * .5);
}
function setSnap(n, silent) {
  snap = n; const c = $('#sheet').classList; c.toggle('cart', n === 'peek'); c.toggle('pag', n === 'pag'); c.toggle('alto', n === 'full');
  shPx = Math.round(shH(n)); document.documentElement.style.setProperty('--sh', shPx + 'px'); if (!silent) setTimeout(() => base && base.labels(), 280);
}
let map, base, LY, meM = null, follow = false;
function initMap() {
  const c = S.me || { lat: -16.69, lon: -49.27 };
  map = L.map('map', { zoomControl: false, attributionControl: false, zoomSnap: .5, minZoom: 8, maxZoom: 21, wheelPxPerZoomLevel: 90 });
  if (GLM) { base = window.LCGL.base(map); base.theme(isDark() ? 'dark' : 'light'); }
  map.setView([c.lat, c.lon], S.me ? 16 : 12);
  LY = { zona: L.layerGroup().addTo(map), route: L.layerGroup().addTo(map), dots: L.layerGroup().addTo(map), marks: L.layerGroup().addTo(map), bus: L.layerGroup().addTo(map) };
  const zc = () => map.getContainer().classList.toggle('zlo', map.getZoom() < 13.5);
  map.on('zoomend', () => { zc(); drawDots(); }); zc();
  map.on('moveend', () => { drawDots(); layPins(); });
  window.LCBASE.hold(L, map, () => NAV && follow ? null : padOpt());
  map.on('falhou', () => toast('O mapa não carregou. ' + AGAIN));
  map.on('dragstart', () => { if (NAV && follow) { follow = false; fabs(); } });
  map.on('click', e => { if (S.pickFor || S.q || S.pickQ || S.viaQ) return; const s = C.near(e.latlng.lat, e.latlng.lng, 1, 60)[0]; if (s && !NAV && map.getZoom() >= 15) go('#p-' + C.N.S.id[s.i]); });
}
const zoomPor = k => map.setZoomAround(meio(), Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(), map.getZoom() + k)));
// a parte do mapa que aparece. Com o painel aberto inteiro ele nem aparece: vale o espaço que terá quando o painel voltar
function padOpt() {
  if (desk()) return { paddingTopLeft: [alto('#sheet') ? $('#sheet').offsetWidth + 60 : 60, NAV ? baixo('#guide') + 60 : 70], paddingBottomRight: [90, 50] };
  const ab = snap === 'peek' ? shPx + 12 : Math.min(shPx, shH(NAV ? 'nav' : 'half'));
  return { paddingTopLeft: [46, topoPx() + 68], paddingBottomRight: [64, navPx() + ab + 28] };
}
function fit(pts, z) { if (!pts.length) return; map.fitBounds(L.latLngBounds(pts), Object.assign({ maxZoom: z || 16.5, animate: !RM.matches }, padOpt())); }
// o meio do mapa que aparece, descontando o painel
const meio = () => { const p = padOpt(), s = map.getSize(); return L.point((p.paddingTopLeft[0] + s.x - p.paddingBottomRight[0]) / 2, (p.paddingTopLeft[1] + s.y - p.paddingBottomRight[1]) / 2); };
function center(ll, z, soft) {
  z = z || map.getZoom();
  const off = meio().subtract(map.getSize().divideBy(2));
  const c = map.unproject(map.project(ll, z).subtract(off), z);
  if (soft && z === map.getZoom()) map.panTo(c, { animate: !RM.matches, duration: .9, easeLinearity: 1 }); else map.setView(c, z, { animate: !RM.matches });
}
// anda: ela vai a pé no meio de uma viagem (true: está andando agora), e em cima do ponto azul aparece o desenho da pessoa
function drawMe(ll, hd, anda) {
  const p = ll || (S.me && [S.me.lat, S.me.lon]);
  if (!p) { if (meM) { meM.remove(); meM = null; } return; }
  if (!meM) meM = L.marker(p, { icon: L.divIcon({ className: '', html: '<div class="me"></div>', iconSize: [20, 20], iconAnchor: [10, 10] }), interactive: false, zIndexOffset: 800, keyboard: false }).addTo(map); else meM.setLatLng(p);
  const e = meM.getElement() && meM.getElement().firstChild;
  if (!e) return; e.classList.toggle('go', hd != null); if (hd != null) e.style.setProperty('--h', Math.round(hd) + 'deg');
  if (e.nextSibling && (anda == null || PE.de(e.nextSibling) !== PE.qual(S.des))) e.nextSibling.remove();
  if (anda != null) { if (!e.nextSibling) e.insertAdjacentHTML('afterend', PE.html(S.des)); PE.poe(e.nextSibling, { hd, anda }); }
}
let dots = null; // pontos da linha aberta: { p, my }
function clearMap() { LY.route.clearLayers(); LY.dots.clearLayers(); LY.marks.clearLayers(); clearBuses(); dots = null; arruma(); }
const casing = () => isDark() ? '#121824' : '#ffffff';
function road(pts, c, w, o) { return [L.polyline(pts, { color: casing(), weight: w + 4, opacity: .95, lineJoin: 'round', lineCap: 'round', interactive: false }), L.polyline(pts, Object.assign({ color: c, weight: w, lineJoin: 'round', lineCap: 'round', interactive: false }, o))]; }
const azul = () => isDark() ? '#4c9bff' : '#1a73e8';
function walkLine(pts, solid) { return [L.polyline(pts, { color: casing(), weight: 10, opacity: .95, lineCap: 'round', lineJoin: 'round', interactive: false }), L.polyline(pts, { color: azul(), weight: solid ? 7 : 6, dashArray: solid ? null : '0.1 10', lineCap: 'round', lineJoin: 'round', interactive: false })]; }
const addAll = (g, a) => { a.forEach(x => g.addLayer(x)); return a; };
// gota com a ponta no lugar exato; o desenho cabe em 44 x 54
const GOTA = '<path class="g" d="M22 52C18 44 2 34 2 22a20 20 0 0 1 40 0c0 12-16 22-20 30z"/>';
function pin(ll, txt, end) {
  arruma();
  return L.marker(ll, { icon: L.divIcon({ className: '', html: `<div class="pt${end ? ' end' : ''}"><svg viewBox="0 0 44 54" aria-hidden="true">${GOTA}</svg><span class="bx">${ic(end === 2 ? 'pin' : 'logo')}</span>${txt ? `<em>${esc(txt)}</em>` : ''}</div>`, iconSize: [0, 0] }), interactive: false, keyboard: false, zIndexOffset: 500 });
}
// nome de alfinete que sairia da tela, ou cobriria outro, vai para o lado esquerdo; se não couber de lado nenhum, some
let layT = 0;
const arruma = () => { cancelAnimationFrame(layT); layT = requestAnimationFrame(layPins); };
function layPins() {
  cancelAnimationFrame(layT); const O = [], W = map.getSize().x, x0 = desk() ? $('#sheet').offsetWidth : 0, A = [], R = [], f = $('#fab').lastElementChild, fb = f && f.offsetHeight && f.getBoundingClientRect(); if (fb) R.push([fb.left - 4, fb.top - 4, fb.right, fb.bottom]); // o botão redondo também não cobre nome
  LY.marks.eachLayer(m => { const e = m.getElement(), b = e && $('.pt', e); if (b) { const g = m.getLatLng(), c = map.latLngToContainerPoint(g); A.push([b, $('em', b), c, g]); R.push([c.x - 22, c.y - 54, c.x + 22, c.y]); O.push([g, -22, -54, 44, 54]); } });
  const free = (q, i) => q[0] > x0 + 2 && q[2] < W - 2 && !R.some((r, j) => j !== i && q[0] < r[2] && q[2] > r[0] && q[1] < r[3] && q[3] > r[1]);
  const k0 = R.length - A.length; A.forEach(([b, t, c, g], q) => {
    const i = q + k0; if (!t) return;
    t.hidden = false; const w = t.offsetWidth, y = c.y - 45, a = [c.x + 25, y, c.x + 25 + w, y + 29], l = [c.x - 25 - w, y, c.x - 25, y + 29], r = free(a, i), f = !r && free(l, i);
    const e = f || (!r && a[2] > W - 2 && l[0] > x0); b.classList.toggle('lf', e); if (!r && !f && R.length > 1) t.hidden = true; else { R.push(r ? a : l); O.push([g, e ? -25 - w : 25, -45, w, 29]); }
  });
  if (base && base.ocupa) base.ocupa(O, LY.dots); // o mapa não escreve nomes de rua por baixo disso
}
const SR = typeof L !== 'undefined' ? L.canvas({ padding: .3 }) : null;
const LU = window.LCP;
// os terminais por dentro: a plataforma de embarque e, do outro lado da borda, a faixa onde o ônibus para (terminais.js). As bordas que
// a imagem de satélite não deixou ver bem ficam de fora
function zonas(z) {
  LY.zona.clearLayers(); if (z < 16.5) return; const q = map.getBounds().pad(.1), e = isDark(), O = { renderer: SR, stroke: false, interactive: false }, gr = z >= 19.5;
  const nome = (m, t, c) => { let g = ((m.H - 90) % 180 + 180) % 180; if (g > 90) g -= 180; LY.zona.addLayer(L.marker(m.ll, { icon: L.divIcon({ className: 'zn' + c + (gr ? ' g' : ''), html: `<span style="--a:${Math.round(g)}deg">${esc(t)}</span>`, iconSize: [0, 0] }), interactive: false, keyboard: false })); }; // escrito ao longo da faixa
  // o nome sai de perto dos alfinetes, que cobririam as letras
  const P = []; LY.marks.eachLayer(m => P.push(map.latLngToContainerPoint(m.getLatLng()).subtract([0, 30])));
  const livre = (b, q0, r) => [q0, q0 + r, q0 - r].map(k => { const c = map.latLngToContainerPoint(LU.meio(b, 0, k).ll); return [k, P.reduce((n, p) => Math.min(n, p.distanceTo(c)), 110)]; }).sort((x, y) => y[1] - x[1])[0][0];
  for (const b of LU.bordas()) {
    if (!b.ok || !q.intersects(L.latLngBounds(b.pts))) continue;
    LY.zona.addLayer(L.polygon(LU.lado(b, b.W), Object.assign({ fillColor: e ? '#8fa6d8' : '#25324b', fillOpacity: .2 }, O))).addLayer(L.polygon(LU.lado(b, -3.2), Object.assign({ fillColor: '#ff7a2f', fillOpacity: e ? .4 : .45 }, O))).addLayer(L.polyline(b.pts, { renderer: SR, color: e ? '#eef2f8' : '#25324b', weight: z >= 18 ? 3 : 2, interactive: false }));
    if (z < 18) continue;
    const n = Math.max(1, Math.round(LU.comp(b) / (gr ? 45 : 80))), px = b.W * 2 ** z / 149900; // em plataforma comprida o nome se repete, para sempre haver um na tela. px: a largura dela na tela
    for (let i = 0; i < n; i++) { const k = livre(b, (i + .5) / n, .21 / n); nome(LU.meio(b, b.W / 2, k), (px < 16 ? '' : 'Embarque ') + b.n, ''); if (z >= 19) nome(LU.meio(b, -1.6, k), 'Ônibus', ' o'); }
  }
}
// onde ficam as plataformas, para o mapa não escrever nomes por baixo delas (base.js)
const ocupa = () => LU.bordas().filter(b => b.ok).flatMap(b => { const n = Math.ceil(LU.comp(b) / 5); return [...Array(n + 1)].map((_, i) => { const p = map.project(LU.meio(b, (b.W - 3.2) / 2, i / n).ll, 17); return [p.x, p.y, (b.W + 3.2) / 2 / 1.143]; }); }); // no zoom 17, cada ponto tem 1,143 metro
function drawDots() {
  LY.dots.clearLayers(); arruma();
  const z = map.getZoom(); zonas(z);
  if (dots && z >= 13) {
    const r = z >= 16 ? 5.5 : z >= 14.5 ? 4 : 2.6, c = colM(dots.p.L), from = dots.from || 0, to = dots.to == null ? dots.p.st.length - 1 : dots.to;
    for (let k = from; k <= to; k++) { if (dots.sMin != null && dots.p.s[k] < dots.sMin) continue; const i = dots.p.st[k], m = L.circleMarker([C.N.S.lat[i], C.N.S.lon[i]], { renderer: SR, radius: r, color: c, weight: z >= 14.5 ? 2.5 : 1.5, fillColor: '#fff', fillOpacity: 1 }); if (!NAV) m.on('click', ev => { L.DomEvent.stop(ev); S.lk[dots.p.L.n + dots.p.d] = k; vLine(dots.p.L, dots.p.d, true); }); LY.dots.addLayer(m); }
  } else if (!dots && !NAV && (S.pickFor || ['home', 'stop'].includes(S.view))) pontosMapa(z); // com um caminho desenhado, só o que é dele
}
// Os pontos em volta. De longe, só os terminais, com nome; de perto, um pino por ponto, e uma bolinha onde dois ficariam por cima um do outro
const PINO = `<svg viewBox="0 0 44 54" aria-hidden="true">${GOTA}<svg class="i" x="9" y="8" width="26" height="26"><use href="#i-logo"/></svg></svg>`, TERM = '<svg viewBox="0 0 34 34" aria-hidden="true"><rect class="g" x="1.5" y="1.5" width="31" height="31" rx="9.5"/><svg class="i" x="6.5" y="6.5" width="21" height="21"><use href="#i-logo"/></svg></svg>';
let VIZ = null; // o ponto mais perto da pessoa, que já tem o alfinete grande
function pontosMapa(z) {
  const b = map.getBounds().pad(.08), q = b.getCenter(), S0 = C.N.S, R = [], toca = (m, f) => LY.dots.addLayer(m.on('click', ev => { L.DomEvent.stop(ev); f(); }));
  if (z < 15.5) {
    if (z < 11.5) return;
    for (const t of C.N.T) if (b.contains([t.lat, t.lon])) toca(L.marker([t.lat, t.lon], { icon: L.divIcon({ className: 'pn tm', html: TERM + (z >= 13 ? `<b>${esc(t.name.replace('Terminal ', 'T. '))}</b>` : ''), iconSize: [34, 34], iconAnchor: [17, 17] }), keyboard: false, zIndexOffset: 20 }), () => abreTerm(t));
    return;
  }
  LY.marks.eachLayer(m => R.push(map.latLngToContainerPoint(m.getLatLng())));
  const P = C.near(q.lat, q.lng, 260, G.dist(b.getNorth(), b.getWest(), q.lat, q.lng)).filter(s => s.i !== VIZ && b.contains([S0.lat[s.i], S0.lon[s.i]])).sort((x, y) => S0.at[y.i].length - S0.at[x.i].length || x.i - y.i);
  for (const { i } of P) {
    const ll = [S0.lat[i], S0.lon[i]], c = map.latLngToContainerPoint(ll), f = () => go('#p-' + S0.id[i]);
    if (R.some(o => Math.hypot(o.x - c.x, o.y - c.y) < 46)) toca(L.circleMarker(ll, { renderer: SR, radius: 5, color: casing(), weight: 1.5, fillColor: isDark() ? '#e2590f' : '#25324b', fillOpacity: 1 }), f);
    else { R.push(c); toca(L.marker(ll, { icon: L.divIcon({ className: 'pn', html: PINO, iconSize: [30, 37], iconAnchor: [15, 36] }), keyboard: false, zIndexOffset: 10 }), f); }
  }
}
const abreTerm = t => setDest({ lat: t.lat, lon: t.lon, name: t.name, sub: '', term: t.name, label: t.name }, '');

// ---------- ônibus no mapa ----------
const BUS_SVG = '<svg viewBox="0 0 18 40" aria-hidden="true"><rect class="bd" x="1" y="1" width="16" height="38" rx="4.6"/><rect class="gl" x="3" y="3.2" width="12" height="5.6" rx="1.7"/><rect class="gl sd" x="2.6" y="11.2" width="1.7" height="23.2" rx=".85"/><rect class="gl sd" x="13.7" y="11.2" width="1.7" height="23.2" rx=".85"/><rect class="rf" x="5.2" y="14.2" width="7.6" height="9.4" rx="1.6"/><rect class="rf sm" x="6" y="27" width="6" height="5" rx="1.1"/><rect class="gl" x="4.2" y="36.1" width="9.6" height="1.6" rx=".8"/></svg>';
const BM = new Map(); // marca → { mk, hd }
function clearBuses() { BM.clear(); LY && LY.bus.clearLayers(); }
function dropBus(id) { const b = BM.get(id); if (b) { LY.bus.removeLayer(b.mk); BM.delete(id); } }
function busMark(id, ll, hd, L0) {
  let b = BM.get(id);
  if (!b) { b = { hd: hd || 0, mk: L.marker(ll, { icon: L.divIcon({ className: 'bwrap', html: `<div class="bus2" style="--c:${col(L0)}"><span class="rot" style="transform:rotate(${Math.round(hd || 0)}deg)">${BUS_SVG}</span><b class="bn">${esc(L0.n)}</b></div>`, iconSize: [52, 52], iconAnchor: [26, 26] }), keyboard: false, interactive: false, zIndexOffset: 700 }) }; LY.bus.addLayer(b.mk); BM.set(id, b); } else b.mk.setLatLng(ll);
  const e = b.mk.getElement();
  if (e && hd != null) { b.hd += ((hd - b.hd) % 360 + 540) % 360 - 180; const r = $('.rot', e); if (r) r.style.transform = `rotate(${Math.round(b.hd)}deg)`; }
  return b;
}
// O próximo ônibus da linha aberta. A posição sai das previsões da RMTC nos pontos antes do seu (rt.js, whereBus):
// conferida com 11 ônibus de verdade em 24/12/2026, o erro foi de 3 a 216 m
const NB = { key: '', at: 0, busy: false, s: null, show: null, r: 0, wait: null, eta: 0 }; // eta: a que horas ele chega, pela previsão que achou a posição
function resetBus(key) { NB.key = key || ''; NB.at = 0; NB.s = NB.show = NB.wait = null; NB.r = 0; dropBus('nb'); }
const busGoal = () => { // qual ônibus interessa agora: [sentido, ponto]
  if (NAV) { const g = NAV.I[NAV.i], n = NAV.phase === 'wait' ? g : NAV.phase === 'walk' ? NAV.I[NAV.i + 1] : null; return n && n.k === 'b' ? [n.p, n.a] : null; }
  return S.view === 'line' && S.k != null && !S.far ? [S.L.p[S.d], S.k] : null;
};
const noBusAt = () => { NB.s = NB.wait = null; dropBus('nb'); paintBusNote(); };
async function trackBus() {
  const q = busGoal();
  if (!q) { if (NB.key) resetBus(); return; }
  const [p, k] = q, key = p.L.n + '-' + p.d + '-' + k;
  if (NB.key !== key) resetBus(key);
  olhaUltimo(p, k);
  const e = eta(p, k), v = e && e.mins ? e.mins.filter(m => !m.ap) : [], f = v[0], outro = () => { const x = eta(p, k), y = x && x.mins && x.mins.find(m => !m.ap); return !!y && Date.now() + dela(y) * 6e4 - NB.eta > 15e4; };
  if (NB.s != null && outro()) { noBusAt(); NB.at = 0; } // a previsão pulou para mais tarde: o do desenho já passou, e este é outro
  if (!LIVE || NB.busy || Date.now() - NB.at < 18000) return;
  if (!f || f.min > 50 || !k) { noBusAt(); return; } // no primeiro ponto ela diz a hora marcada para a saída: não dá para saber onde o ônibus está
  const ini = Date.now(), chega = ini + dela(f) * 6e4;
  NB.busy = true;
  try {
    const kk = k, w = await RT.whereBus(p, kk, v.filter(m => m.dest === f.dest).map(dela), i => RT.stopTimes(C.N.S.id[i]).then(t => (etaRows(p, i, p.st.indexOf(i), t) || []).filter(m => m.dest === f.dest)).catch(() => null), (a, b) => C.ride(p, a, b), NB.r ? { r: NB.r } : null);
    if (NB.key !== key) return;
    if (Date.now() - ini > 4e4) { noBusAt(); NB.at = 0; return; } // dormiu no meio da conta: ela misturou tempos de horas diferentes
    NB.at = Date.now(); NB.eta = chega;
    if (!w || outro()) noBusAt();
    else {
      NB.r = w.r; NB.wait = w.hi === 0 && w.t > 1.5 ? w.t : null; // ainda não saiu do ponto inicial
      NB.s = Math.max(w.lo >= 0 ? p.s[w.lo] : 0, C.sBefore(p, w.hi, w.t / w.r)); NB.p = p; NB.k = k;
    }
    paintBusNote();
  } finally { NB.busy = false; }
}
// entre uma consulta e outra o desenho anda pelo trajeto na velocidade calculada
setInterval(() => {
  if (document.hidden || NB.s == null || !NB.p) return;
  if (Date.now() - NB.at > VALE) { noBusAt(); return; }
  if (NB.wait != null && NB.p.s[NB.k] - NB.s < 60) { dropBus('nb'); return; }
  const p = NB.p, m = C.geom(p), goal = NB.wait != null ? NB.s : Math.min(p.s[NB.k], C.sAfter(p, NB.s, (Date.now() - NB.at) / 60000 / (NB.r || 1)));
  NB.show = NB.show == null || Math.abs(goal - NB.show) > 1500 ? goal : NB.show + (goal - NB.show) * .12;
  busMark('nb', G.pointAt(m, NB.show), G.headingAt(m, NB.show), p.L);
}, 250);
function busNote() {
  const q = busGoal();
  if (!q || NB.s == null || Date.now() - NB.at > VALE || NB.p !== q[0] || NB.k !== q[1]) return '';
  const p = q[0], R = C.paradas(p), n = new Set(R.filter((r, j) => j < NB.k && r !== R[NB.k] && p.s[j] > NB.s + 40)).size, j = p.s.findIndex(s => s > NB.s);
  const w = NB.wait != null ? NB.wait - (Date.now() - NB.at) / 6e4 : 0;
  return NB.wait != null ? 'Ele ainda não saiu do ponto inicial. ' + (w < 1.5 ? 'Deve sair agora.' : `A RMTC prevê a saída em ${mn(w)}.`) : n < 1 ? 'Ele já está chegando no seu ponto.' : `Ele está a ${n} ${n > 1 ? 'pontos' : 'ponto'} do seu, perto de ${C.stopName(p.st[Math.max(0, j)])}.`;
}
function paintBusNote() { const e = $('#bnote'); if (e) { const t = busNote(); e.textContent = t; e.hidden = !t; } }

// ---------- horários ----------
const { DIA, WD, every, late, firstRun, firstTxt, shut, brief } = window.LCH;
function stText(L0) {
  const s = C.status(L0), sp = C.special(), tab = s.st === 'rodando' && s.b ? 'Pela tabela, passa ' + every(s.b) + '.' : '';
  // o que está ao vivo vale mais que a tabela
  const e0 = S.view === 'line' && S.L === L0 && S.k != null ? eta(L0.p[S.d], S.k) : null;
  if (e0 && e0.mins && !e0.mins[0].ap && e0.mins[0].min <= 90) return ['ok', 'Circulando agora', tab];
  if (s.st === 'off') return ['bad', L0.flag ? FLAG[L0.flag] : late() ? 'Não circula agora' : 'Não circula hoje' + (s.hol ? ' (feriado: ' + s.hol + ')' : s.k === 'd' ? ' (domingo)' : s.k === 's' ? ' (sábado)' : ''), L0.flag ? '' : firstTxt(L0)];
  if (s.st === 'sem') return ['warn', FLAG[L0.flag] || (L0.f ? 'A RMTC não publica horário de ' + DIA[s.k] + ' para esta linha' : 'A RMTC não publica a tabela desta linha'), LIVE ? '' : 'Confira no app da RMTC antes de sair.'];
  if (s.st === 'antes') return ['warn', 'Ainda não começou', firstTxt(L0)];
  if (s.st === 'depois') return ['bad', late() ? 'Já encerrou' : 'Já encerrou hoje', `${s.z != null ? `A última saída foi às ${C.hhmm(s.z)}. ` : ''}${firstTxt(L0)}`];
  const last = s.z != null ? ` Última saída às ${C.hhmm(s.z)}.` : '';
  // a tabela diz que passa, mas a RMTC não prevê nenhum ônibus: vale o que está ao vivo
  if (e0 && e0.none && !S.far) return ['warn', 'Sem ônibus previsto agora', (tab || 'Pela tabela, a linha circula hoje.') + ' A RMTC não mostra nenhum chegando neste ponto.'];
  if (sp) return ['warn', brief(L0, s), `Tabela de ${DIA[s.k]}. ${late() ? 'Na ' + sp : 'Hoje é ' + sp + ' e'} a RMTC pode rodar com horário reduzido: confira antes de sair.`];
  if (s.st === 'pausa') return ['warn', 'Sem saídas agora', `Volta a sair a partir das ${C.hhmm(s.nx)}.${last}`];
  return ['ok', brief(L0, s), `Tabela de ${DIA[s.k]}.${last}${L0.f.q ? ' A RMTC já teve ônibus desta linha fora deste horário.' : ''}`];
}
// recado da RMTC sobre a linha ("Aos domingos, utilize a...")
const warnTxt = L0 => { const m = /(?:Atenção|Obs)\s*:\s*[.*\s]*(.+)$/i.exec((L0.f && L0.f.o) || ''); return m ? m[1].trim() : ''; };
const simil = (a, b) => { const X = C.nrm(a).split(' ').filter(w => w.length > 1), Y = C.nrm(b).split(' '); return X.length ? X.filter(w => Y.some(v => v.startsWith(w.slice(0, 5)) || w.startsWith(v.slice(0, 5)) && v.length > 2)).length / X.length : 0; };
const same = (x, y) => Math.max(simil(x, y), simil(y, x)); // a RMTC mostra o letreiro abreviado ("T CRUZEIRO")
// previsões por ponto. at: a hora em que a RMTC respondeu, de onde a contagem segue. Tentativa que falha não mexe nela (só anota nao, a hora da falha, n,
// quantas seguidas, e esp, quanto esperar): senão o tempo do ônibus parava de descer, por até 1 minuto e meio, e a tela do ponto dizia "ao vivo" com a hora errada
const TM = new Map();
// Uma leitura vale por 1 minuto e meio. Com o app na tela ela não chega a ficar tão velha; com ele no fundo, fica. Mais velha que isso não aparece como se
// fosse de agora, nem serve para dizer que não vem ônibus: é como se o app ainda não tivesse perguntado
const VALE = 9e4, lida = i => { const t = TM.get(C.N.S.id[i]); return t && t.rows && Date.now() - t.at < VALE ? t : null; };
let pedT = 0;
function ask(i) {
  if (!LIVE) return;
  const id = C.N.S.id[i], t = TM.get(id), now = Date.now();
  if (t && (t.busy || now - t.at < 2e4 || now - (t.nao || 0) < (t.esp || 2e4))) return;
  TM.set(id, Object.assign(t || { rows: null, at: 0 }, { busy: true }));
  RT.stopTimes(id).then(v => { TM.set(id, { at: v.at, rows: v.rows, err: '' }); confereTudo(i); }).catch(e => {
    // A RMTC nem respondeu: costuma ser a internet do celular acordando. Tenta de novo em 3, 6 e 12 segundos, e a primeira falha ainda não vira aviso na tela
    const o = TM.get(id) || { rows: null, at: 0 }, n = (o.n || 0) + 1, esp = e.rede && n < 4 ? 1500 * Math.pow(2, n) : 2e4;
    TM.set(id, { at: o.at, rows: o.rows, err: n < 2 && e.message === 'sem conexão' ? '' : e.message || 'sem conexão', nao: Date.now(), n, esp });
    if (esp < 2e4) { clearTimeout(pedT); pedT = setTimeout(pede, esp); }
  }).then(() => { paintTimes(); trackBus(); });
}
// previsões desta linha neste ponto e neste sentido. cut: a viagem termina no meio da linha, neste ponto do sentido
function etaRows(p, i, k, t, now) {
  if (!t || !t.rows) return null;
  const key = G.lineKey(p.L.n), o = p.L.p[1 - p.d], all = q => q.st.concat(...Object.values(q.alt)), both = o && all(o).includes(i);
  const fit = (q, d) => same(d, q.dest) + (C.shortAt(q, Math.max(0, q === p ? k : q.st.indexOf(i)), d) != null ? .6 : 0);
  const R = t.rows.filter(r => G.lineKey(r.line) === key && (!both || fit(p, r.dest) >= fit(o, r.dest))), el = ((now || Date.now()) - t.at) / 60000;
  return R.flatMap(r => { const cut = C.shortAt(p, Math.max(0, k), r.dest); return r.mins.map(x => ({ min: Math.max(0, x.min - el), ap: x.ap, antes: x.antes, dest: r.dest, cut, out: x.min - el < -1.5, alt: cut == null && same(r.dest, p.dest) === 0 })); }).filter(x => !x.out).sort((x, y) => x.min - y.min);
}
function etaAt(p, i, k) { const t = lida(i), ms = acerta(p, i, etaRows(p, i, k, t)); return ms ? ms.length ? { mins: ms, at: t.at, i } : { none: true, at: t.at, i } : null; }
// no terminal a linha pode ter mais de uma plataforma: fica com a que tem previsão para este destino
const spots = (p, k) => [p.st[k]].concat(p.alt[k] || []);
function eta(p, k) {
  const v = spots(p, k).map(i => etaAt(p, i, k)).filter(Boolean);
  if (!v.length) return null;
  const w = x => x.none ? 0 : x.mins.some(m => !m.alt) ? 2 : 1;
  return v.sort((x, y) => w(y) - w(x))[0];
}
const askK = (p, k) => spots(p, k).forEach(ask);
// o ônibus serve se for pelo menos até o ponto de descer
function goodFor(m, p, b) {
  if (b == null) return true;
  if (m.cut != null) return b <= m.cut;
  if (!m.alt) return true;
  const y = eta(p, b); return !y || !y.mins || y.mins.some(q => q.dest === m.dest);
}
// O último que passou. A RMTC só diz quando vem o próximo; quem chega ao ponto com "19 min" na tela não sabe se acabou de perder um.
// Uma vez por minuto o app olha também um ponto uns 5 minutos à frente: o ônibus que ele espera e o ponto da pessoa não espera
// mais já passou por ela (previsao.js)
const ULT = new Map(); // "171-1-0" → { at: hora do pedido, busy, j: ponto da frente, t: o que ele respondeu }
const ulKey = (p, k) => p.L.n + '-' + p.d + '-' + k;
function olhaUltimo(p, k) {
  const u = ULT.get(ulKey(p, k)) || { at: 0 }, j = !LIVE || u.busy || Date.now() - u.at < 6e4 ? null : PV.adiante(p.st.length, k, (a, b) => C.ride(p, a, b));
  if (j == null) return;
  ULT.set(ulKey(p, k), Object.assign(u, { at: Date.now(), busy: true, j }));
  RT.stopTimes(C.N.S.id[p.st[j]]).then(t => { u.t = t; }).catch(() => {}).then(() => { u.busy = false; if (u.t) paintTimes(); });
}
function ultimo(p, k) {
  const u = ULT.get(ulKey(p, k)), e = eta(p, k), now = Date.now();
  if (!u || !u.t || !e || now - u.t.at > 15e4 || e.mins && e.mins[0].antes) return null;
  const vai = m => m.cut == null || m.cut >= u.j; // o que para antes não aparece no ponto da frente
  return PV.passou(now, { t: now, m: (e.mins || []).filter(vai).map(m => ({ min: dela(m), ap: m.ap })) }, { t: now, m: (etaRows(p, p.st[u.j], u.j, u.t) || []).filter(vai) }, C.ride(p, k, u.j));
}
function ultimoTxt(p, k) {
  const q = ultimo(p, k), f = q && q.at ? (Date.now() - q.at) / 6e4 : 99; // é conta, não aviso da RMTC: a frase diz
  return f > 10 ? '' : `Pela nossa conta, o último ${k ? 'passou aqui' : 'saiu daqui'} ${f < 1.5 ? 'agora há pouco' : 'há uns ' + mn(f)}.`;
}
// ---------- o app confere a RMTC ----------
// Enquanto a pessoa olha um ponto, o app vê a contagem de cada ônibus chegar a zero e guarda, só neste aparelho, quanto a RMTC tinha errado.
// Com 5 ônibus ou mais da mesma linha no mesmo ponto, o tempo da tela desconta esse erro, mas só se isso já teria acertado mais que ela
// (acerto, em previsao.js). m.rm é o tempo dela, que a tela continua mostrando
const CNF = store.get('conf', {}), SG = new Map(); // CNF: "171-1-31412" → [[minuto em que passou, erros], …]. SG: contagens em andamento
const dela = m => m.rm != null ? m.rm : m.min, cnfKey = (p, i) => p.L.n + '-' + p.d + '-' + C.N.S.id[i];
function confereTudo(i) { const vi = new Set(); for (const [l, d, k] of C.N.S.at[i]) if (!vi.has(l + '-' + d)) { vi.add(l + '-' + d); confere(C.N.L[l].p[d], i, k); } }
function confere(p, i, k) {
  const t = TM.get(C.N.S.id[i]), key = cnfKey(p, i), s = SG.get(key) || {}, R = t && etaRows(p, i, k, t, t.at); if (!R || s.t === t.at) return;
  SG.set(key, s); for (const { b, P } of PV.passaram(s, t.at, R, () => ultimo(p, k))) anotaErro(key, b, P);
}
function anotaErro(key, b, P) {
  const e = PV.erros(b.p, P); if (!Object.keys(e).length) return;
  const v = CNF[key] || (CNF[key] = []); v.push([Math.round(P / 6e4), e]); if (v.length > 40) v.shift();
  const Q = Object.keys(CNF); if (Q.length > 60) delete CNF[Q.sort((x, y) => CNF[x][CNF[x].length - 1][0] - CNF[y][CNF[y].length - 1][0])[0]];
  store.set('conf', CNF);
}
function acerta(p, i, ms) {
  const v = (CNF[cnfKey(p, i)] || []).filter(x => x[0] > Date.now() / 6e4 - 86400); if (!ms || v.length < 5) return ms; // de até 60 dias
  for (const m of ms) { const c = m.ap || m.cut != null || m.alt ? null : PV.acerto(v.map(x => x[1]), m.min); if (c) Object.assign(m, { rm: m.min, ac: c, min: Math.max(0, m.min - c.d) }); }
  return ms.sort((x, y) => x.min - y.min);
}
// o mesmo desconto para uma linha da página do ponto i, no cartão da tela inicial
function nosso(i, r, min) {
  const Q = r.mins[0].ap || min <= 0 ? [] : C.N.S.at[i].map(([l, d]) => C.N.L[l].p[d]).filter(p => G.lineKey(p.L.n) === G.lineKey(r.line)).sort((x, y) => same(y.dest, r.dest) - same(x.dest, r.dest));
  return Q.length ? acerta(Q[0], i, [{ min, ap: false }])[0].min : min;
}
const v1 = x => x.toFixed(1).replace('.', ','), acTxt = m => `A RMTC diz ${mn(m.rm)}. Nos ${m.ac.n} ônibus que este aparelho conferiu aqui, ela errou ${v1(m.ac.dela)} min em média. A nossa conta teria errado ${v1(m.ac.nosso)}.`;
// de onde vem o tempo. No primeiro ponto o ônibus ainda não saiu: a RMTC diz a hora marcada para a saída, não onde ele está
const fonte = (m, k) => m.antes ? 'Segundo da fila' : m.ap ? 'Pela tabela' : m.ac ? 'Nossa conta' : k ? 'Ao vivo' : 'Saída prevista';
// o que já foi conferido, linha por linha (menu, "Conferindo a RMTC")
function confM() {
  const Q = Object.keys(CNF).sort((a, b) => CNF[b].length - CNF[a].length), n = Q.reduce((s, k) => s + CNF[k].length, 0);
  modal('Conferindo a RMTC', `<p class="pd sm" style="padding-top:0">Enquanto você olha um ponto, o app vê a contagem de cada ônibus chegar a zero e compara com o que a RMTC dizia antes. Com 5 ônibus conferidos da mesma linha no mesmo ponto, o tempo da tela passa a descontar o erro dela, se isso já teria acertado mais.</p>${Q.map(k => {
    const [l, d, id] = k.split('-'), L0 = C.line(l), i = C.N.S.id.findIndex(x => String(x) === id), e = CNF[k].map(x => { const v = Object.values(x[1]); return v[v.length - 1]; }), cedo = e.filter(x => x >= 1.5).length;
    return !L0 || i < 0 ? '' : `<div class="row">${plate(L0)}<span class="t"><span class="nm">${esc(C.stopName(i))}, ponto ${esc(id)}</span><span class="s">${e.length} ônibus. A RMTC errou ${v1(e.reduce((s, x) => s + Math.abs(x), 0) / e.length)} min em média${cedo ? `, e ${cedo} ${cedo > 1 ? 'passaram' : 'passou'} antes da hora` : ''}</span></span></div>`;
  }).join('') || '<p class="pd">Nenhum ônibus conferido ainda. Deixe a tela de uma linha ou de um ponto aberta enquanto espera.</p>'}<p class="pd sm mut">Isso fica só neste aparelho.</p>${n ? '<div class="bs"><button class="btn" type="button" data-act="confCopia">Copiar os números</button><button class="btn" type="button" data-act="confZera">Apagar</button></div>' : ''}`);
}
// tempo dentro do ônibus: pela diferença das previsões da RMTC nos dois pontos ou pela velocidade média
function rideT(p, a, b, c) {
  const est = C.ride(p, a, b, c);
  if (!c) { const x = eta(p, a), y = eta(p, b); if (x && y && x.mins && y.mins) for (const q of y.mins) { const d = q.min - x.mins[0].min; if (q.dest === x.mins[0].dest && d > est * .5 && d < est * 2.2) return { t: d, live: true }; } }
  return { t: est, live: false };
}
// quando vem o ônibus de um trecho (w: item de timeOf). Na saída do terminal é a hora marcada, e não um ônibus andando
const vemTxt = (w, n) => { const q = n ? `O ${esc(n)} ` : '', m = `em ${Math.max(1, Math.round(w.at))} min`; return w.wi ? `${q ? q + 'tem saída' : 'Saída'} prevista ${m}` : `${q ? q + 'passa' : 'Passa'} ${m}, ${w.wa ? 'pela nossa conta' : 'ao vivo'}`; };
// espera no ponto por esta linha ou por outra que faz o mesmo trecho (tw). c: relógio de outra hora (sem previsão)
function waitT(p, k, walk, b, tw, c) {
  const Q = [{ p, a: k, b }].concat(tw || []);
  let best = null, none = 0;
  if (!c) for (const q of Q) {
    const e = eta(q.p, q.a), x = e && e.mins && e.mins.find(m => m.min >= walk - .5 && goodFor(m, q.p, q.b));
    if (e && !x) none++;
    if (x && (!best || x.min < best.at)) best = { t: Math.max(0, x.min - walk), live: !x.ap, at: x.min, p: q.p, ini: !q.a, ac: !!x.ac };
  }
  if (best) return best;
  const z = c || C.clock(), W = Q.map(q => C.waitAt(q.p.L, z.k, z.min + walk, C.ride(q.p, 0, q.a, z))).filter(w => w != null);
  // none: a RMTC respondeu e nenhuma dessas linhas está chegando
  return { t: W.length ? Math.min(...W, Math.max(2, 1 / W.reduce((s, w) => s + 1 / Math.max(1, w), 0))) : null, live: false, none: none === Q.length };
}

// dá para pegar a linha neste ponto agora? Vale o que está ao vivo; sem isso, a tabela.
// none: a RMTC respondeu e não mostra nenhum chegando · soon: o primeiro ainda vai sair, em wait minutos, e passa no ponto por volta de at · last: o último já saiu do começo da linha e pode estar a caminho
function service(p, k, more) {
  const e = eta(p, k); if (e && e.mins && e.mins[0].min <= 90) return { on: true }; // mais que isso é o primeiro de amanhã: vale a tabela
  const L0 = p.L, c = C.clock(), s = C.status(L0, c), none = !!(e && e.none);
  if (s.st === 'rodando') return { on: true, none };
  if (s.st === 'sem') return { on: !L0.flag, none, unk: true };
  if (s.st === 'antes' || s.st === 'pausa') { const t = s.st === 'antes' ? s.a : s.nx, lag = C.ride(p, 0, k, { min: t, k: c.k }), w = L0.f.n ? ((t - c.min) % 1440 + 1440) % 1440 : t - c.min; return w + lag <= SOON ? { on: true, none, soon: t, at: t + lag, nx: s.st === 'pausa', wait: w } : { on: false, none }; }
  if (s.st === 'depois' && !none && s.z != null && c.min <= s.z + C.ride(p, 0, k, c) + 15 + (more || 0)) return { on: true, last: s.z };
  return { on: false, none };
}
const SOON = 45; // minutos: falta pouco para o primeiro ônibus passar no ponto, dá para ir andando
const five = m => Math.floor(m / 5) * 5; // estimativas para baixo, de 5 em 5 min: melhor a pessoa esperar um pouco do que perder o ônibus
const soonTxt = v => five(v.s.at) <= v.s.soon + 2 ? firstTxt(v.p.L) : `O ${v.s.nx ? 'próximo' : 'primeiro'} ônibus sai às ${C.hhmm(v.s.soon)} e deve passar no ponto por volta das ${C.hhmm(five(v.s.at))}.`;
// a melhor das linhas que servem no trecho
function legS(g) { const V = [g].concat(g.tw || []).map(q => ({ p: q.p, s: service(q.p, q.a) })); return V.find(v => v.s.on && sure1(v.s)) || V.find(v => v.s.on) || V[0]; }
// antes da primeira saída é normal a RMTC ainda não mostrar nenhum ônibus
const sure1 = s => !s.none || s.soon != null;

// ---------- caminho a pé ----------
const WR = new Map();
function walk(o, d) { const k = [o.lat, o.lon, d.lat, d.lon].map(v => v.toFixed(5)).join(); let r = WR.get(k); if (!r) { r = C.walkRoute(o, d); if (!r.m) r.m = G.measure(r.pts); if (WR.size > 150) WR.clear(); if (r.wait) late1 = true; else if (C.MP) WR.set(k, r); } return r; }
// site: as ruas chegam em pedaços. Quando chega um que faltava para um caminho, refaz o caminho e a tela
let late1 = false, lateT = 0;
const rewalk = I => { let n = 0; for (const g of I) if (g.k === 'w' && g.r.wait) { g.r = walk({ lat: g.r.pts[0][0], lon: g.r.pts[0][1] }, g.to); n++; } return n; };
function mapNews(b) {
  if (base) base.paint(b);
  if (!late1 || lateT) return;
  lateT = setTimeout(() => {
    lateT = 0; late1 = false; if (dlg.open && chP) chP(); // a lista de lugares aberta também conta o trecho a pé
    if (NAV) { const g = NAV.I[NAV.i], w = g.k === 'w' && g.r.wait, P = pos(); if (w && P) g.r = Object.assign({}, g.r, { pts: [[P.lat, P.lon], g.r.pts[1]] }); if (!rewalk(NAV.I)) return; if (w) NAV.s = 0; NAV.eta = null; tickEta(); navMap(); navPaint(); return; }
    for (const q of [PL, PLL]) if (q) { q.r.opts.forEach(x => rewalk(x.I)); q.map = null; }
    if (S.pickFor || document.body.classList.contains('busca')) return;
    if (S.view === 'home') vHome(true); else if (S.view === 'line') vLine(S.L, S.d, true); else if (S.view === 'stop') vStop(S.i); else if (S.view === 'plan' && PL) { planPaint(); planMap(); } else if (S.view === 'opt' && CP) vOpt(S.o, CP);
  }, 60);
}
function bestStop(p) {
  if (!S.me) return null;
  const c = [];
  for (let k = 0; k < p.st.length - 1; k++) c.push([G.dist(S.me.lat, S.me.lon, C.N.S.lat[p.st[k]], C.N.S.lon[p.st[k]]), k]);
  c.sort((a, b) => a[0] - b[0]);
  let b = null;
  if (c.length && c[0][0] > 2500) { const s = C.stop(p.st[c[0][1]]), pts = [[S.me.lat, S.me.lon], [s.lat, s.lon]]; return { k: c[0][1], r: { pts, m: G.measure(pts), len: c[0][0] * C.DET, steps: [], straight: true } }; }
  for (const [d, k] of c.slice(0, 4)) { if (b && d > b.r.len) break; const r = walk(S.me, C.stop(p.st[k])); if (!b || r.len < b.r.len) b = { k, r }; }
  return b;
}

// ---------- telas ----------
const body = () => $('#body');
let cur = '';
function show(html, keep) { const b = body(), y = b.scrollTop; b.innerHTML = html; b.scrollTop = keep ? y : 0; }
const NOME = '<svg class="nome" role="img" aria-label="Linha ✓"><use href="#i-nome"/></svg>', LOGO = ic('logo') + NOME; // o desenho do nome sai de tools/nome.py
const icb = (act, i, l, on) => `<button type="button" data-act="${act}" aria-label="${l}"${on == null ? '' : ` aria-pressed="${on}"`}>${ic(i)}</button>`;
const tit2 = (a, b) => `<div class="sign"><div class="d"><b>${esc(a)}</b>${b ? `<span>${esc(b)}</span>` : ''}</div></div>`; // título e a linha de baixo
// o: { aba, tit } telas das abas · { volta, meio, dir } telas de dentro, com a seta · { busca } digitando · { nav } em viagem
function chrome(o) {
  const B = document.body.classList, V = { ini: o.aba === 'inicio', busca: !!o.busca, sem: !o.aba, nav: !!o.nav }; for (const k in V) B.toggle(k, V[k]);
  $('#guide').hidden = !o.nav; $('#bk').hidden = !o.busca; $('#bs').hidden = !!o.busca; $('#cl').hidden = !$('#q').value;
  if (o.busca || o.nav) return;
  document.querySelectorAll('#nav [data-aba]').forEach(b => { if (b.dataset.aba === o.aba) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  const h = o.volta ? icb('back', 'back', 'Voltar') + (o.meio || `<h1>${o.tit}</h1>`) + (o.dir || (o.meio ? '' : '<span style="width:46px"></span>'))
    : icb('menu', 'menu', 'Menu') + (o.tit ? `<h1>${o.tit}</h1>` : `<h1 class="logo">${SITE ? `<a href="/" aria-label="Linha ✓, página inicial">${LOGO}</a>` : LOGO}</h1>`) + icb('favs', 'star', 'Favoritas');
  const e = $('#tb'); if (e.dataset.h !== h) { e.innerHTML = h; e.dataset.h = h; }
}
function fabs() {
  const z = desk() ? `<button type="button" class="z" data-act="mais" aria-label="Aproximar">${ic('mais')}</button><button type="button" class="z" data-act="menos" aria-label="Afastar">${ic('menos')}</button>` : '';
  $('#fab').innerHTML = z + (['plan', 'opt'].includes(S.view) && !NAV ? '' : NAV ? follow ? '' : `<button type="button" class="w" data-act="recenter">${ic('mira')}Centralizar</button>` : `<button type="button" data-act="gps" aria-label="Usar minha localização">${ic('mira')}</button>`);
}
const go = h => { if (location.hash === h) route(); else location.hash = h; };
const HS = []; // telas visitadas, para o botão voltar
const ABAS = ['linhas', 'planejar', 'avisos'];
function route() {
  if (NAV) return;
  trackBus();
  let h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) { /* endereço quebrado: abre o início */ }
  // as abas são o começo do caminho: voltar de qualquer uma leva ao início
  cur = h; if (!h) HS.length = 0; else if (ABAS.includes(h)) HS.splice(0, HS.length, ''); if (HS[HS.length - 1] !== h) { HS.push(h); if (HS.length > 40) HS.shift(); }
  let m;
  if ((m = /^l-([A-Z0-9]+)(?:-([01]))?$/i.exec(h)) && C.line(m[1])) return vLine(C.line(m[1]), m[2] == null ? null : +m[2]);
  if ((m = /^p-(\d+)$/.exec(h)) && C.N.byId.has(m[1])) return vStop(C.N.byId.get(m[1]));
  if (h === 'destino' && S.dest) return vPlan();
  if ((m = /^opcao-(\d)$/.exec(h)) && S.dest) return vOpt(+m[1]);
  if ((m = /^ate-(\d)$/.exec(h)) && PLL) return vOpt(+m[1], PLL);
  if (h === 'linhas') return vLines();
  if (h === 'planejar') return vPlanejar();
  if (h === 'avisos') return vAvisos();
  if (h === 'favoritas') return vFav();
  // vindo das páginas do site: busca já escrita ou "usar minha localização"
  if ((m = /^busca-(.+)$/.exec(h)) || h === 'perto') { history.replaceState(null, '', '#'); cur = HS[HS.length - 1] = ''; vHome(); if (m) seek(m[1].slice(0, 80)); else useGps(); return; }
  vHome();
}
function seek(q) { const t = C.search(q, S.me, 4).find(r => r.kind === 'terminal' && C.nrm(r.name) === C.nrm(q)); if (t) pickRes(t); else { $('#q').value = q; onQ(true); } }
function back() { if (S.pickFor) { endPick(); return; } if (document.body.classList.contains('busca')) { clearQ(); return; } HS.pop(); go('#' + (HS.pop() || '')); }

const meRow = () => S.me ? `<button class="row" type="button" data-act="where">${ic('locate')}<span class="t"><span class="s" style="margin:0 0 2px">Você está em</span><span class="nm">${esc((aqui() || { name: S.me.label }).name)}</span></span><span class="e" style="color:var(--act);font-weight:700">Mudar</span></button>`
  : `<div class="pd" style="padding-top:4px;padding-bottom:16px"><p class="nm" style="font-size:19px;font-weight:700">Onde você está?</p><p class="mut sm" style="margin:4px 0 12px">Com isso o app acha o ponto mais perto e o caminho até ele.</p><div class="bs" style="padding:0">${IN_CLAUDE ? '' : `<button class="btn p w" type="button" data-act="gps">${ic('mira')}Usar minha localização</button>`}<button class="btn${IN_CLAUDE ? ' p' : ''}" type="button" data-act="where">${ic('search')}Digitar</button><button class="btn" type="button" data-act="pick">${ic('pin')}Marcar no mapa</button></div></div>`;
const lineRow = (L0, e) => { const s = C.status(L0), off = shut(s); return `<button class="row" type="button" data-go="#l-${L0.n}">${plate(L0, { off })}<span class="t"><span class="nm">${esc(L0.name)}</span><span class="s${off ? ' bad' : ''}">${esc(brief(L0, s))}</span></span>${e || ''}</button>`; };
const stopRow = (i, d) => `<button class="row" type="button" data-go="#p-${C.N.S.id[i]}" style="align-items:flex-start"><span class="t"><span class="nm">${esc(C.stopName(i))}</span><span class="s">Ponto ${C.N.S.id[i]}, ${esc(C.stopSub(i))}</span><span class="pls">${C.linesAt(i).slice(0, 9).map(l => plate(l, { s: 1, off: ['off', 'depois'].includes(C.status(l).st) })).join('')}${C.linesAt(i).length > 9 ? `<span class="mut sm">e mais ${C.linesAt(i).length - 9}</span>` : ''}</span></span>${d != null ? `<span class="e"><b>${mn(d * C.DET / C.WALK)}</b>${fm(d)}</span>` : ''}</button>`;

// o ponto mais perto a pé: compara o caminho pelas ruas até os três mais próximos em linha reta
function maisPerto() {
  let b = null; for (const s of C.near(S.me.lat, S.me.lon, 12, 1200).filter(q => C.embarca(q.i).length).slice(0, 3)) { if (b && s.d > b.r.len) break; const r = walk(S.me, C.stop(s.i)); if (!b || r.len < b.r.len) b = { i: s.i, r }; } return b;
}
const costume = () => { const r = store.get('rec', null); return C.costume({ fav: S.fav, favp: S.favp, rec: Array.isArray(r) ? [r[0], (Date.now() - r[1]) / 6e4] : null, ida: store.get('ida', {}) }); };
// O ponto que a pessoa escolheu na mão vai para a frente. Vale por 2 horas, ou até ela sair dali, e fica como costume para a próxima vez
function naMao(V) {
  const e = store.get('plat', null), k = e && Date.now() - e.at < 72e5 ? V.findIndex(q => C.N.S.id[q.i] === e.id) : -1;
  if (k > 0) V.unshift(...V.splice(k, 1)); if (e && k < 0) store.set('plat', null); return k >= 0;
}
// No terminal: as plataformas, da mais provável para a menos (net.js). sabe: dá para mostrar a primeira; sem isso, a tela pergunta
function plataformas() {
  const m = S.me, V = C.plataformas(m.lat, m.lon, m.acc == null ? 30 : m.acc, costume()); if (!V) return null;
  V.sabe = naMao(V) || !V[1] || V[0].p >= 2 * V[1].p; return V;
}
// O ponto do cartão da tela inicial: { i, r: o caminho a pé, ja: a quantos metros, se ela já está nele, V: ele e os outros em que ela também pode estar }
function noCartao(T) {
  if (T) return T.sabe ? { i: T[0].i } : null;
  const V = C.lados(S.me, costume()); naMao(V); return V.length ? { i: V[0].i, ja: V[0].d, V } : maisPerto();
}
// a pessoa disse em que plataforma está. Trocou logo depois: conta só a última
function escolhePlat(id) {
  const e = store.get('plat', null), J = store.get('ida', {}); if (e && Date.now() - e.at < 72e5 && J[e.id]) J[e.id]--;
  store.set('plat', { id, at: Date.now() }); foiDe(id, J); vHome(true);
}
const foiDe = (id, J) => { J = J || store.get('ida', {}); J[id] = Math.min(9, (J[id] || 0) + 1); const K = Object.keys(J); if (K.length > 80) K.forEach(k => { if (k !== id && J[k] < 2) delete J[k]; }); store.set('ida', J); };
const platNome = i => { const p = C.stopName(i).split(' - Plataforma ')[1]; return p ? 'Plataforma ' + p : 'Ponto ' + C.N.S.id[i]; };
function termHTML(V) {
  const a = V[0].i, topo = `<span class="a"><span>Você está no ${esc(C.N.T[C.N.tm[a]].name)}</span></span>`, R = V.sabe ? V.slice(1) : V;
  return `<div class="perto no">${V.sabe ? `<button type="button" data-go="#p-${C.N.S.id[a]}">${topo}<span class="nm">${esc(platNome(a))}</span><span class="prox" id="hp">${proxHTML(a)}</span></button>` : `<div>${topo}<span class="nm">Qual é a sua plataforma?</span></div>`}${R.length ? `<div class="chips"${V.sabe ? ' aria-label="Outras plataformas"' : ''}>${R.map(q => `<button type="button" data-plat="${C.N.S.id[q.i]}" aria-label="${esc(platNome(q.i))}, ${C.embarca(q.i).length > 1 ? 'linhas' : 'linha'} ${esc(C.embarca(q.i).map(l => l.n).join(', '))}"><b>${esc(platNome(q.i).replace('Plataforma ', ''))}</b>${C.embarca(q.i).map(l => plate(l, { s: 1 })).join('')}</button>`).join('')}</div>` : ''}</div>`;
}
// na rua: o ponto mais perto e, quando o GPS não separa, os outros em que ela pode estar, quase sempre o do outro lado da rua
function pertoHTML(v) {
  const a = v.i, A = C.stop(a), R = (v.V || []).slice(1, 3), nome = i => { const B = C.stop(i), ls = C.N.S.at[a]; return G.dist(A.lat, A.lon, B.lat, B.lon) <= 60 && C.N.S.at[i].some(([l, d]) => ls.some(([m, e]) => l === m && d !== e)) ? 'Outro lado da rua' : 'Ponto ' + B.id; };
  const c = `type="button" data-go="#p-${A.id}"><span class="a"><span>Ponto mais perto</span><b>${v.ja == null ? `${ic('walk')}<span style="padding-top:2px">${mn(v.r.len / C.WALK)}, ${fm(v.r.len)}</span>` : 'a ' + fm(v.ja)}</b></span><span class="nm">${esc(A.name)}</span><span class="prox" id="hp">${proxHTML(a)}</span></button>`;
  return R.length ? `<div class="perto no"><button ${c}<div class="chips" aria-label="Outros pontos aqui">${R.map(q => `<button type="button" data-plat="${C.N.S.id[q.i]}" aria-label="${nome(q.i)}, linhas ${esc(C.embarca(q.i).map(l => l.n).join(', '))}"><b>${nome(q.i)}</b>${C.embarca(q.i).slice(0, 3).map(l => plate(l, { s: 1 })).join('')}</button>`).join('')}</div></div>` : `<button class="perto" ${c}`;
}
// os próximos ônibus de um ponto, para o cartão: com a ondinha verde, ao vivo; sem ela, pela tabela
function proxHTML(i) {
  const t = lida(i), n = window.innerWidth < 350 ? 2 : 3;
  const R = t ? t.rows.filter(r => r.mins[0] && !r.mins[0].antes).map(r => ({ n: r.line, m: nosso(i, r, r.mins[0].min - (Date.now() - t.at) / 6e4), ap: r.mins[0].ap })).filter(x => x.m > -1.5).sort((a, b) => a.m - b.m).slice(0, n) : [];
  if (R.length) return R.map(x => { const l = C.line(x.n); return `<span>${l ? plate(l) : `<span class="pl" style="--c:#5b6577">${esc(x.n)}</span>`}<b${x.ap ? '' : ' class="ok"'}>${x.m < 1 ? 'Agora' : Math.round(x.m) + ' min'}</b></span>`; }).join('');
  const l = C.linesAt(i), on = l.filter(q => !shut(C.status(q))), v = on.length ? on : l;
  return v.slice(0, n + 1).map(q => plate(q, { off: !on.length })).join('') + (v.length > n + 1 ? `<span class="mut" style="background:none;flex:none">e mais ${v.length - n - 1}</span>` : '');
}
let CASA = null; // o que o cartão do início mostra: { i, r }
function vHome(keep) {
  S.view = 'home'; chrome({ aba: 'inicio' }); selo();
  const T = S.me && plataformas(), v = CASA = S.me ? noCartao(T) : null; VIZ = v && v.i;
  let h = '';
  if (!S.me) h = meRow();
  else if (T) h = termHTML(T);
  else if (v) h = pertoHTML(v);
  else h = `<div class="pd" style="padding-top:4px;padding-bottom:16px"><p class="nm">Nenhum ponto a menos de 1,2 km</p><p class="mut sm" style="margin:3px 0 10px">Confira se o lugar marcado está certo.</p><button class="btn w" type="button" data-act="where">Mudar o lugar</button></div>`;
  if (S.me) {
    h += meRow() + guardaRow();
    const fav = S.fav.map(n => C.line(n)).filter(Boolean); if (fav.length) h += `<div class="hd">Favoritas</div>${fav.map(l => lineRow(l)).join('')}`;
    const N = C.near(S.me.lat, S.me.lon, 60, 1200).filter(s => T ? C.N.tm[s.i] !== C.N.tm[T[0].i] : !v || s.i !== v.i), seen = new Set(v && !T ? C.linesAt(v.i).map(l => l.n) : []), out = [];
    for (const s of N) { const ls = C.linesAt(s.i).map(l => l.n); if (out.length < 2 || ls.some(n => !seen.has(n))) { out.push(s); ls.forEach(n => seen.add(n)); } if (out.length >= 7) break; }
    if (out.length) h += `<div class="hd">Outros pontos perto</div>${out.map(s => stopRow(s.i, s.d)).join('')}`;
  }
  if (SITE && ANDROID && !window.matchMedia('(display-mode: standalone)').matches) h += `<button class="row" type="button" data-act="getApp"><span class="q">${ic('down')}</span><span class="t"><span class="nm">Baixar o app para Android</span><span class="s">Avisa a hora de descer com a tela apagada</span></span>${ic('chev')}</button>`;
  else if (canInstall()) h += `<button class="row" type="button" data-act="${inst ? 'install' : 'telaIni'}"><span class="q">${ic('bus')}</span><span class="t"><span class="nm">Deixar na tela inicial</span><span class="s">Abre igual a um aplicativo, com um toque</span></span>${ic('chev')}</button>`;
  h += `<p class="pd sm mut">Linhas, pontos e previsões do site da RMTC. O Linha ✓ não é um serviço da RMTC.</p>`;
  show(h, keep); if (!keep || snap === 'peek') setSnap('peek'); fabs();
  clearMap(); drawMe();
  if (v) { if (v.r) addAll(LY.route, walkLine(v.r.pts)); LY.marks.addLayer(pin([C.N.S.lat[v.i], C.N.S.lon[v.i]], T ? platNome(v.i) : 'Mais perto')); ask(v.i); }
  if (!keep && S.me) { if (v && v.r && v.r.len < 900) fit(v.r.pts, 16.4); else center([S.me.lat, S.me.lon], T ? 19 : v && v.ja != null ? 17.5 : 16); if (GLM) map.casa(); }
  drawDots();
}
function vLines() {
  S.view = 'lines'; VIZ = null; chrome({ aba: 'linhas', tit: 'Linhas' }); fabs();
  const c = [['', 'Todas'], ...Object.entries(TY).map(([k, v]) => [k, v[0]])];
  show(`<div class="pd" style="padding-bottom:0"><input class="fld" id="lf" type="search" placeholder="Número ou nome da linha" aria-label="Filtrar as linhas" value="${esc(S.lf)}"></div><div class="chips">${c.map(([k, n]) => `<button type="button" data-ty="${k}" aria-pressed="${S.ty === k}">${n}</button>`).join('')}</div><div id="ll"></div>`);
  const f = $('#lf'), pinta = () => { S.lf = f.value; const q = f.value.trim(), R = (q ? C.searchLines(q) : C.N.L).filter(l => !S.ty || l.ty === S.ty); $('#ll').innerHTML = R.map(l => lineRow(l)).join('') || `<p class="pd mut">Nenhuma linha com “${esc(q)}”.</p>`; };
  f.oninput = pinta; pinta(); setSnap('pag');
}
// ---------- planejar, avisos e favoritas ----------
const paraRow = () => `<div class="rota"><button type="button" data-act="where">${ic('locate')}<span class="t"><span>De</span><b>${S.me ? esc(S.me.label) : 'Escolha onde você está'}</b></span></button><button type="button" data-act="para">${ic('pin')}<span class="t"><span>Para</span><b>Para onde você vai?</b></span></button><button type="button" data-act="when">${ic('clock')}<span class="t"><span>Saída</span><b>${S.when ? `${dayName(S.when)}, às ${clk(S.when)}` : 'Agora'}</b></span></button></div>`;
function vPlanejar() {
  S.view = 'planejar'; VIZ = null; chrome({ aba: 'planejar', tit: 'Planejar' }); fabs();
  show(paraRow() + lugares() + recentes()
    + `<div class="hd">Terminais</div>${C.N.T.slice().sort((a, b) => S.me ? G.dist(S.me.lat, S.me.lon, a.lat, a.lon) - G.dist(S.me.lat, S.me.lon, b.lat, b.lon) : a.name < b.name ? -1 : 1).map(t => `<button class="row" type="button" data-term="${esc(t.name)}">${ic('bus')}<span class="t nm">${esc(t.name)}</span>${S.me ? `<span class="e">${fm(G.dist(S.me.lat, S.me.lon, t.lat, t.lon))}</span>` : ''}</button>`).join('')}`);
  setSnap('pag');
}
// recados: os da RMTC sobre as linhas, a tabela que vale hoje e as favoritas que não estão rodando
const avisosFav = () => S.fav.map(n => C.line(n)).filter(l => l && (warnTxt(l) || shut(C.status(l))));
// a bolinha vermelha: quantos recados das favoritas a pessoa ainda não viu. Abrir a aba apaga
const chaveAv = l => l.n + (shut(C.status(l)) ? '-' + C.clock().d : '');
function selo(viu) {
  const F = avisosFav().map(chaveAv); if (viu) store.set('visto', F); const v = store.get('visto', []), n = F.filter(k => !v.includes(k)).length, i = $('#nav [data-aba=avisos] i'), e = $('em', i);
  if (e) e.remove(); if (n) i.insertAdjacentHTML('beforeend', `<em>${n}</em>`);
}
function vAvisos() {
  S.view = 'avisos'; VIZ = null; chrome({ aba: 'avisos', tit: 'Avisos' }); fabs(); selo(true);
  const c = C.clock(), sp = C.special(), per = new Set(S.me ? C.near(S.me.lat, S.me.lon, 25, 900).flatMap(s => C.linesAt(s.i).map(l => l.n)) : []), F = avisosFav(), R = C.N.L.filter(l => warnTxt(l) && !F.includes(l)), p1 = R.filter(l => per.has(l.n)), p2 = R.filter(l => !per.has(l.n));
  const item = l => { const s = C.status(l), w = warnTxt(l), off = shut(s); return `<button class="row" type="button" data-go="#l-${l.n}" style="align-items:flex-start">${plate(l, { off })}<span class="t"><span class="nm">${esc(l.name)}</span>${off || !w ? `<span class="s${off ? ' bad' : ''}">${esc(brief(l, s))}</span>` : ''}${w ? `<span class="s">${esc(w)}.</span>` : ''}</span></button>`; };
  show(`<div class="row"><span class="q">${ic('clock')}</span><span class="t"><span class="nm">Hoje vale a tabela de ${DIA[c.k]}</span><span class="s">${c.hol ? `É feriado: ${esc(c.hol)}.` : sp ? `É ${esc(sp)}, e a RMTC pode rodar com horário reduzido.` : `${WD[c.w][0].toUpperCase() + WD[c.w].slice(1)}, ${c.d}/${c.m}`}</span></span></div>`
    + (F.length ? `<div class="hd">Suas favoritas</div>${F.map(item).join('')}` : '') + (p1.length ? `<div class="hd">Recados das linhas perto de você</div>${p1.map(item).join('')}` : '') + (p2.length ? `<div class="hd">${p1.length ? 'Outros recados' : 'Recados'} da RMTC</div>${p2.map(item).join('')}` : '')
    + `<button class="row" type="button" data-act="traffic">${ic('alert')}<span class="t"><span class="nm">Trânsito e acidentes agora</span><span class="s">Abre no Google Maps</span></span>${ic('out')}</button><p class="pd sm mut">Recados publicados pela RMTC na página de cada linha, baixados em ${C.N.v.split('-').reverse().join('/')}. A RMTC não avisa por aqui acidentes nem desvios na hora.</p>`);
  setSnap('pag');
}
function vFav() {
  S.view = 'fav'; VIZ = null; chrome({ volta: 1, tit: 'Favoritas' }); fabs();
  const F = S.fav.map(n => C.line(n)).filter(Boolean), P = S.favp.map(id => C.N.byId.get(id)).filter(i => i != null);
  show(`<div class="hd">Lugares</div>${S.lug.map((o, i) => `<div class="row dup"><button type="button" data-lug="${i}">${lugMiolo(o)}</button><button type="button" class="e" data-act="lugE" data-i="${i}" aria-label="Mudar ${esc(o.name)}">Mudar</button></div>`).join('')}${guardaRow(true)}` + (F.length || P.length ? (F.length ? `<div class="hd">Linhas</div>${F.map(l => lineRow(l)).join('')}` : '') + (P.length ? `<div class="hd">Pontos</div>${P.map(i => stopRow(i, S.me ? G.dist(S.me.lat, S.me.lon, C.N.S.lat[i], C.N.S.lon[i]) : null)).join('')}` : '')
    : `<div class="pd" style="padding-top:44px;text-align:center"><span style="display:grid;place-items:center;color:var(--act)"><svg class="ic" style="width:44px;height:44px"><use href="#i-star"/></svg></span><p class="nm" style="margin-top:12px;font-size:18px">Nenhuma linha ou ponto ainda</p><p class="mut" style="margin:4px auto 0;max-width:270px">Toque na estrela de uma linha ou de um ponto para achar rápido aqui.</p></div>`));
  setSnap('pag');
}

// ---------- linha ----------
const FAR = 1500; // m a pé: mais longe que isso o app mostra quais ônibus pegar, não o caminho a pé
let PLL = null; // como chegar até a linha aberta
function vLine(L0, d, keep) {
  S.view = 'line'; S.L = L0;
  const B = L0.p.map(bestStop);
  if (d == null) { // o sentido que passa mais perto. No terminal os dois ficam lado a lado: vale o da plataforma da pessoa
    const V = S.me && plataformas(), q = V && V.sabe ? L0.p.findIndex(p => { const k = p.st.indexOf(V[0].i); return k >= 0 && k < p.st.length - 1; }) : -1;
    d = q >= 0 ? q : B[0] && B[1] && B[1].r.len < B[0].r.len ? 1 : 0;
  }
  S.d = d; const p = L0.p[d], key = L0.n + d; C.geom(p);
  let k = S.lk[key], my = null; const picked = k != null;
  if (!picked && B[d]) { k = B[d].k; my = B[d]; } else if (picked && S.me) my = { k, r: walk(S.me, C.stop(p.st[k])) };
  if (my) my.ja = C.aqui(S.me).includes(p.st[k]); // já está nele: nada de andar
  S.far = !!(my && !my.ja && my.r.len > FAR);
  S.k = k; S.my = my;
  VIZ = null;
  if (S.ldt[key]) { const q = C.desceEm(p, k == null ? 0 : k + 1, S.ldt[key], false, walk); if (q) S.lto[key] = q.k; } // embarca em outro ponto, ou chegaram as ruas que faltavam
  const to = S.lto[key], st = C.status(L0), fav = S.fav.includes(L0.n), off = shut(st);
  chrome({ volta: 1, meio: `<div class="sign${keep === 'flip' ? ' flip' : ''}" style="--c:${colP(L0)}"><span class="n">${esc(L0.n)}</span><div class="d"><b>${esc(p.dest)}</b><span>${TY[L0.ty][0]}, ${d ? 'volta' : 'ida'}</span></div></div>`,
    dir: icb('flip', 'swap', 'Trocar o sentido para ' + esc(L0.p[1 - d].dest)) + icb('fav', 'star', fav ? 'Tirar das favoritas' : 'Guardar nas favoritas', fav) }); fabs();
  let h = '';
  const rec = warnTxt(L0) ? `<p class="pd sm"><b>Recado da RMTC:</b> ${esc(warnTxt(L0))}.</p>` : '';
  if (rec && (k == null || off)) h += rec;
  if (k == null || (S.far && !picked)) h = '<div id="lst"></div>' + h;
  if (!S.me && k == null) h += meRow();
  if (S.far && !picked) {
    h += `<div class="hd" style="padding-top:14px;padding-bottom:2px">O ${esc(L0.n)} passa longe de você</div><p class="pd mut" style="padding-top:0">O ponto mais perto fica a ${fm(my.r.len)}. ${off ? 'Como ele não está circulando agora, diga para onde vai e o app mostra outros ônibus.' : 'Diga para onde vai e o app mostra quais ônibus pegar, ou veja abaixo como chegar até ele.'}</p>
      <div class="bs"><button class="btn p" type="button" data-act="goWhere">${ic('pin')}Para onde você vai?</button>${my.r.len < 3000 && !off ? `<button class="btn" type="button" data-act="goStop">${ic('walk')}Ir a pé até ele, ${mn(my.r.len / C.WALK)}</button>` : ''}</div>${off ? '' : '<div id="ltl"><p class="pd mut">Procurando quais ônibus pegar…</p></div>'}`;
  } else if (k != null) {
    const s = C.stop(p.st[k]);
    // o que importa primeiro: em quantos minutos ele passa e onde pegar
    h += `<div id="leta"></div><button class="row" type="button" data-act="stops" style="border-top:1px solid var(--hair);margin-top:10px"><span class="q">${ic(my && !my.ja && !S.far ? 'walk' : 'pin')}</span><span class="t"><span class="nm">${esc(s.name)}</span><span class="s">Ponto ${s.id}${my && my.ja ? ', bem perto de você' : my && !S.far ? `, a ${mn(my.r.len / C.WALK)} a pé, ${fm(my.r.len)}` : ', ' + esc(s.sub)}</span></span><span class="e" style="color:var(--act);font-weight:700">Trocar</span></button>${platNote(p, k)}
      <div class="bs" style="padding-top:12px">${S.far ? `<button class="btn p" type="button" data-act="planStop">${ic('bus')}Quais ônibus pegar até aqui</button>` : my ? `<button class="btn p" type="button" data-act="goStop">${my.ja ? `${ic('bus')}Esperar o ${esc(L0.n)}` : `${ic('walk')}Ir até o ponto`}</button>` : ''}<button class="btn" type="button" data-act="destOn">${to != null ? 'Trocar destino' : 'Onde vou descer'}</button></div><div id="ltrip"></div><div id="lst"></div>`;
  }
  if (rec && !off && k != null) h += rec;
  h += `<button class="row" type="button" data-act="table" style="border-top:1px solid var(--hair);margin-top:12px">${ic('clock')}<span class="t nm">Tabela de horários</span>${ic('chev')}</button>
    <button class="row" type="button" data-act="olho">${ic('bus')}<span class="t"><span class="nm">Todos os ônibus da linha no mapa</span><span class="s">Olho no Ônibus, no site da RMTC</span></span>${ic('out')}</button>
    <button class="row" type="button" data-act="traffic">${ic('alert')}<span class="t"><span class="nm">Trânsito e acidentes</span><span class="s">Google Maps</span></span>${ic('out')}</button>`;
  const inst = off ? Array.from(new Set(warnTxt(L0).match(/\b\d{3}\b/g) || []), n => C.line(n)).filter(l => l && l !== L0) : [];
  if (inst.length) h += `<div class="hd">${inst.length > 1 ? 'Linhas que a RMTC indica' : 'Linha que a RMTC indica'}</div>${inst.map(l => lineRow(l)).join('')}`;
  if (off && k != null && !S.far) { const alt = altLines(p, k).filter(l => !inst.includes(l)); if (alt.length) h += `<div class="hd">Outras linhas neste ponto</div>${alt.map(a => lineRow(a)).join('')}`; }
  h += `<div class="hd">${p.st.length} pontos até ${esc(p.dest)}</div><ol class="tl" style="--c:${col(L0)}">${p.st.map((i, j) => `<li${j === k && !(S.far && !picked) ? ' class="my"' : ''}><button type="button" data-k="${j}"><span class="nm">${esc(C.stopName(i))}</span><span class="s">${C.N.S.id[i]}, ${esc(C.stopSub(i))}</span></button></li>`).join('')}</ol>`;
  if (!p.st.length) h += '<p class="pd mut">A RMTC ainda não cadastrou os pontos desta linha. O trajeto aparece no mapa.</p>';
  if (L0.far.length) h += `<p class="pd mut sm">Mais ${L0.far.length} pontos aparecem no cadastro desta linha, mas ficam fora do trajeto publicado.</p>`;
  show(h, keep && keep !== 'flip'); if (!keep) setSnap('half');
  paintTimes();
  // mapa
  clearMap(); drawMe();
  const m = C.geom(p);
  addAll(LY.route, [L.polyline(C.geom(L0.p[1 - d]).pts, { color: colM(L0), weight: 4, opacity: .28, interactive: false }), ...road(m.pts, colM(L0), 6)]);
  if (my && !S.far) addAll(LY.route, walkLine(my.r.pts));
  dots = { p }; drawDots();
  if (k != null && !(S.far && !picked)) LY.marks.addLayer(pin([C.N.S.lat[p.st[k]], C.N.S.lon[p.st[k]]], my && !S.far ? 'Pegue aqui' : 'Ponto ' + C.N.S.id[p.st[k]]));
  if (to != null) { const B = C.stop(p.st[to]), o = S.ldt[key]; LY.marks.addLayer(pin([B.lat, B.lon], 'Desça aqui', 1)); if (o) { addAll(LY.route, walkLine(walk(B, o).pts)); LY.marks.addLayer(pin([o.lat, o.lon], o.name.slice(0, 26), 2)); } }
  if (keep !== true) { if (my && !S.far) fit(my.r.pts, 16.5); else fit(S.far ? m.pts.concat([[S.me.lat, S.me.lon]]) : m.pts, 14); }
  if (k != null && !S.far) askK(p, k); if (to != null) askK(p, to);
  if (S.far && !picked && !off) later(() => { if (S.view === 'line' && S.L === L0 && S.d === d) { toLine(p); toLinePaint(true, keep === true); } });
  trackBus();
  store.set('rec', [L0.n, Date.now()]);
}
const later = f => setTimeout(f, 30); // deixa a tela aparecer antes da conta mais pesada
// quais ônibus levam até esta linha
function toLine(p) {
  const k = [S.me.lat, S.me.lon, p.L.n, p.d].join();
  if (!PLL || PLL.k !== k || Date.now() - PLL.at > 3e5) { const r = C.plan(S.me, { p }, { cut: cuts() }); r.opts.forEach(x => refine(S.me, null, x)); PLL = { k, at: Date.now(), r, kind: 'line', p }; r.opts.forEach(askFirst); }
  return PLL;
}
function toLinePaint(map1, still) {
  const e = $('#ltl'); if (!e || !PLL) return;
  if (learnCuts(PLL)) { PLL = null; toLine(S.L.p[S.d]); }
  const r = PLL.r, p = PLL.p;
  e.innerHTML = r.opts.length ? `<div class="hd">Para pegar o ${esc(p.L.n)} sentido ${esc(p.dest)}</div>${closedNote(r)}${optRows(PLL, 'ate')}` : `<p class="pd">Não achei ônibus até o ${esc(p.L.n)} saindo de onde você está.</p>`;
  if (map1 && r.opts[0]) { drawTrip(r.opts[0].I, 0); if (!still) fit(tripPts(r.opts[0].I).concat([[S.me.lat, S.me.lon]]), 15); }
}
function altLines(p, k) { const i = p.st[k]; return C.linesAt(i).concat(...C.near(C.N.S.lat[i], C.N.S.lon[i], 8, 300).map(s => C.linesAt(s.i))).filter((l, j, a) => l !== p.L && a.indexOf(l) === j && !['off', 'depois', 'antes', 'pausa', 'sem'].includes(C.status(l).st) && !l.flag).slice(0, 5); }
const errHTML = (err, i) => `<p class="pd sm bad" style="padding-top:0">Não consegui a previsão da RMTC: ${esc(err)}. <button type="button" data-act="retry" class="lk">Tentar de novo</button> ou <a class="lk" target="_blank" rel="noopener" href="${RT.stopUrl(C.N.S.id[i])}">ver no site da RMTC</a>.</p>`;
function etaHTML(p, k, walkMin, b) {
  const t = TM.get(C.N.S.id[p.st[k]]), e = eta(p, k);
  if (e && e.mins) {
    const x = e.mins.filter(m => goodFor(m, p, b)), v = x.length ? x : e.mins, f = v[0], miss = walkMin != null && f.min < walkMin - 1, nx = v[1], other = spots(p, k).length > 1 && e.i !== p.st[k] || (p.alt[k] ? 1 : 0);
    const end = f.cut != null ? C.stopName(p.st[f.cut]).split(' - ')[0] : '', ul = ultimoTxt(p, k);
    return `<div class="eta"><span class="big">${f.min < 1 ? 'Agora' : f.min < 100 ? Math.round(f.min) + '<small>min</small>' : mn(f.min)}</span><span class="x">${k && !f.antes && !f.ap ? `<span class="viv">${ic('vivo')}${fonte(f, k)}</span>` : fonte(f, k) + (f.antes || f.ac ? '' : f.ap ? ' da RMTC' : ' pela RMTC')}<br>${nx ? 'Depois, em ' + Math.round(nx.min) + ' min' : 'Sem previsão do seguinte'}</span></div><p class="pd sm" id="bnote" style="padding-bottom:0"${busNote() ? '' : ' hidden'}>${esc(busNote())}</p>${f.ac ? `<p class="pd sm" style="padding-bottom:0">${esc(acTxt(f))}</p>` : ''}${ul ? `<p class="pd sm" style="padding-bottom:0">${esc(ul)}</p>` : ''}${f.antes ? `<p class="pd sm warn" style="padding-bottom:0">Pode vir outro antes desse: no lugar do tempo do próximo, a RMTC escreveu “${esc(f.antes)}”.</p>` : ''}${end ? `<p class="pd sm warn" style="padding-bottom:0">Esse ônibus vai só até o ${esc(end)}${b != null && b > f.cut ? ': não chega onde você vai descer' : ''}.</p>` : f.alt ? `<p class="pd sm warn" style="padding-bottom:0">O letreiro desse ônibus é ${esc(G.prettyDest(f.dest))}. Confirme com o motorista se ele vai até onde você precisa.</p>` : ''}${other ? `<p class="pd sm" style="padding-bottom:0">${esc((C.stopName(e.i).split(' - ')[1] || ''))}, pela RMTC.</p>` : ''}${miss ? `<p class="pd sm warn" style="padding-bottom:0">Andando você leva ${mn(walkMin)}: ${nx && nx.min >= walkMin - 1 ? 'conte com o de ' + Math.round(nx.min) + ' min.' : 'esse ônibus passa antes de você chegar.'}</p>` : ''}`;
  }
  if (!LIVE) return '<p class="pd sm mut">O tempo ao vivo até o ônibus chegar aparece no app instalado no celular.</p>';
  if (t && t.err) return errHTML(t.err, p.st[k]);
  if (e && e.none) return '<p class="pd sm warn">A RMTC não tem previsão desta linha para este ponto agora.</p>';
  return '<p class="pd sm mut">Buscando a previsão da RMTC…</p>';
}
const platNote = (p, k) => p.alt[k] ? `<p class="pd sm warn" style="padding-top:0">Neste terminal a linha usa ${esc([p.st[k]].concat(p.alt[k]).map(i => C.stopName(i).split(' - ')[1]).join(' ou '))}. Confira a placa.</p>` : '';
function tripHTML(p, a, b, walkMin, o) { // o: o lugar aonde ela vai a pé depois de descer
  const w = waitT(p, a, walkMin || 0, b), r = rideT(p, a, b), z = o ? walk(C.stop(p.st[b]), o).len : 0, tot = (walkMin || 0) + (w.t || 0) + r.t + z / C.WALK;
  const run = C.status(p.L).st;
  return `<div class="pd" style="padding-top:2px"><p class="mut sm">Descer ${esc(G.inAt(C.stopName(p.st[b])))}, ${pts(C.nparadas(p, a, b))} depois${o ? `, e andar ${fm(z)} ${esc(G.ateAt(o.name))}` : ''}</p><p style="font-size:21px;font-weight:700;margin-top:3px">${w.t == null ? `${mn(r.t)} dentro do ônibus` : `${mn(tot)} até lá, chega às ${clk(Date.now() + tot * 6e4)}`}</p><p class="mut sm">${[walkMin ? mn(walkMin) + ' a pé' : '', w.t != null ? mn(w.t) + (w.live ? w.ini ? ' de espera (saída prevista)' : w.ac ? ' de espera (nossa conta)' : ' de espera (ao vivo)' : ' de espera, em média') : '', mn(r.t) + ' no ônibus' + (r.live ? ' (previsão da RMTC)' : ', estimado'), o ? 'e ' + mn(z / C.WALK) + ' a pé no fim' : ''].filter(Boolean).join(', ')}${['off', 'depois'].includes(run) && !w.live ? '. A linha não está circulando agora.' : '.'}</p></div>`;
}
function paintTimes() {
  if (NAV) { navPaint(); return; }
  if (S.view === 'line') {
    const p = S.L.p[S.d], l = $('#lst'), s = stText(S.L);
    if (l) l.innerHTML = `<div class="st ${s[0]}"><span>${esc(s[1])}${s[2] ? `<span class="mut sm" style="display:block;font-weight:400">${esc(s[2])}</span>` : ''}</span></div>`;
    if ($('#ltl')) { if (PLL) toLinePaint(); return; }
    if (S.k == null) return;
    const w = S.my ? S.my.ja ? 0 : S.my.r.len / C.WALK : null, e = $('#leta'), t = $('#ltrip'), to = S.lto[S.L.n + S.d];
    if (e) e.innerHTML = S.far ? '' : etaHTML(p, S.k, w, to != null && to > S.k ? to : null);
    if (t) t.innerHTML = to != null && to > S.k ? tripHTML(p, S.k, to, S.far ? null : w, S.ldt[S.L.n + S.d]) : '';
  } else if (S.view === 'stop') stopTimesPaint();
  else if (S.view === 'home') { const e = $('#hp'), h = CASA && e ? proxHTML(CASA.i) : ''; if (h && e.innerHTML !== h) { e.innerHTML = h; if (snap === 'peek') setSnap('peek', true); } } // a resposta da RMTC muda a altura do cartão
  else if (S.view === 'plan') planPaint();
  else if (S.view === 'opt') optPaint();
}

// ---------- ponto ----------
function vStop(i) {
  S.view = 'stop'; S.i = i; VIZ = null;
  const s = C.stop(i), fav = S.favp.includes(s.id); chrome({ volta: 1, meio: tit2(s.name, `Ponto ${s.id}, ${s.sub}`), dir: icb('favp', 'star', fav ? 'Tirar das favoritas' : 'Guardar nas favoritas', fav) }); fabs();
  const r = S.me && !C.aqui(S.me).includes(i) ? walk(S.me, s) : null, far = r && r.len > FAR; // já está nele: não há aonde ir
  S.walkR = r;
  show(`<div id="sts"></div>${r ? `<div class="bs" style="padding-top:14px">${far ? `<button class="btn p" type="button" data-act="planStop">${ic('bus')}Quais ônibus pegar até aqui</button>` : `<button class="btn p" type="button" data-act="goStop">${ic('walk')}Ir até o ponto, ${mn(r.len / C.WALK)}</button>`}</div>` : ''}`); setSnap('half');
  clearMap(); drawMe();
  if (r && !far) addAll(LY.route, walkLine(r.pts));
  LY.marks.addLayer(pin([s.lat, s.lon], 'Ponto ' + s.id));
  if (r && !far) fit(r.pts, 17); else center([s.lat, s.lon], 16.5);
  ask(i); stopTimesPaint(); trackBus();
}
function stopTimesPaint() {
  const e = $('#sts'); if (!e) return;
  const i = S.i, T = TM.get(C.N.S.id[i]), t = lida(i), el = t ? (Date.now() - t.at) / 6e4 : 0, PP = [], seen = new Set();
  for (const [l, d, k] of C.N.S.at[i]) { const q = l + '-' + d; if (seen.has(q)) continue; seen.add(q); PP.push([C.N.L[l].p[d], k]); }
  const known = new Set(PP.map(([p]) => G.lineKey(p.L.n))), more = t ? t.rows.filter(r => !known.has(G.lineKey(r.line)) && r.mins[0].min - el > -1.5) : [];
  const late = s => ['off', 'depois'].includes(s.st) ? 90 : 0;
  const v = PP.map(([p, k]) => ({ p, k, e: etaAt(p, i, k), s: C.status(p.L) })).sort((a, b) => (a.e && a.e.mins ? a.e.mins[0].min : 900 + late(a.s)) - (b.e && b.e.mins ? b.e.mins[0].min : 900 + late(b.s)));
  const T1 = m => m.min < 1 ? 'Agora' : Math.round(m.min) + ' min';
  e.innerHTML = (T && T.err ? errHTML(T.err, i) : '') + `<div class="hd" style="padding-top:6px">Linhas neste ponto${t || (T && T.busy) ? `<span class="mut sm" style="font-weight:400">${t ? 'ao vivo, ' + clk(t.at) : 'atualizando…'}</span>` : ''}</div>` +
    v.map(({ p, k, e, s }) => { const off = ['off', 'depois'].includes(s.st), m = e && e.mins, cut = m && m[0].cut != null ? C.stopName(p.st[m[0].cut]).split(' - ')[0] : ''; return `<button class="row" type="button" data-go="#l-${p.L.n}-${p.d}">${plate(p.L, { off: off && !m })}<span class="t"><span class="nm">${esc(p.dest)}</span><span class="s">${m ? fonte(m[0], k) + (m[1] ? ', depois em ' + Math.round(m[1].min) + ' min' : '') + (cut ? '. Vai só até o ' + esc(cut) : '') : esc(brief(p.L, s))}</span></span>${m ? `<span class="e"><b>${T1(m[0])}</b></span>` : ''}</button>`; }).join('') + more.map(r => { const l = C.line(r.line); return `<div class="row">${l ? plate(l) : `<span class="pl" style="--c:#3a4656">${esc(r.line)}</span>`}<span class="t"><span class="nm">${esc(G.prettyDest(r.dest))}</span><span class="s">${r.mins[0].ap ? 'Pela tabela' : 'Ao vivo'}</span></span><span class="e"><b>${T1({ min: r.mins[0].min - el })}</b></span></div>`; }).join('') + (PP.length || more.length ? '' : '<p class="pd mut">Este código é de uma entrada ou saída de terminal. Procure a plataforma da sua linha.</p>') + (LIVE ? '' : '<p class="pd mut sm">Os minutos até cada ônibus chegar aparecem no app instalado no celular.</p>');
}

// ---------- como chegar ----------
let PL = null; // opções para o destino escolhido
const CUT = new Map(); // viagens que hoje, agora, param no meio da linha: "113-1" → { k, at }
const cuts = () => { const o = {}; for (const [k, v] of CUT) if (Date.now() - v.at < 15 * 6e4) o[k] = v.k; return o; };
const busLegs = x => x.I.filter(g => g.k === 'b');
const askFirst = x => { const g = busLegs(x)[0]; if (g) [g].concat(g.tw || []).forEach(q => askK(q.p, q.a)); };
// se os próximos ônibus da primeira linha param antes do ponto de descer, a rota precisa ser refeita sem esse trecho
function learnCuts(P) {
  if (!LIVE || P.r.at) return false;
  let ch = false;
  for (const x of P.r.opts) {
    let t = 0; for (const g of x.I) { if (g.k === 'b') break; t += g.r.len / C.WALK; }
    const g = busLegs(x)[0]; if (!g || g.b == null) continue;
    const e = eta(g.p, g.a), v = e && e.mins ? e.mins.filter(m => !m.ap && m.min >= t - 1) : [], key = g.p.L.n + '-' + g.p.d;
    if (v.length && v.every(m => m.cut != null && m.cut < g.b) && !(key in cuts())) { CUT.set(key, { k: Math.max(...v.map(m => m.cut)), at: Date.now(), p: g.p }); ch = true; }
  }
  return ch;
}
function refine(o, d, x) {
  const ja = C.aqui(o); let from = o; x.I = []; // no primeiro ponto vale o erro do GPS: quem já está nele não recebe ordem de andar
  x.legs.forEach((g, j) => { C.geom(g.p); const a = C.stop(g.p.st[g.a]); if (j ? G.dist(from.lat, from.lon, a.lat, a.lon) > 15 : !ja.includes(a.i)) x.I.push({ k: 'w', to: a, r: walk(from, a) }); x.I.push({ k: 'b', p: g.p, a: g.a, b: g.b, tw: g.tw }); if (g.b != null) from = C.stop(g.p.st[g.b]); });
  if (d && G.dist(from.lat, from.lon, d.lat, d.lon) > 15) x.I.push({ k: 'w', to: { lat: d.lat, lon: d.lon, name: d.name }, r: walk(from, d) });
}
// tempo total com o que se sabe agora (ou pela tabela, quando a saída é em outra hora)
function timeOf(x, P) {
  const c = P && P.r.at ? C.clock(P.r.at) : null, T = [];
  let t = 0, live = false, first = true, none = false;
  for (const g of x.I) {
    if (g.k === 'w') { const v = g.r.len / C.WALK; T.push({ v }); t += v; continue; }
    const w = waitT(g.p, g.a, t, g.b, g.tw, c), r = g.b == null ? { t: 0 } : rideT(g.p, g.a, g.b, c), ww = w.t == null ? 12 : w.t;
    T.push({ v: r.t, w: ww, wl: w.live, wi: w.ini, wa: w.ac, at: w.at, by: w.p, rl: r.live, unk: w.t == null, none: w.none });
    if (first) { live = w.live; none = !!w.none; first = false; }
    t += ww + r.t;
  }
  return { t, T, live, none };
}
const base0 = P => P && P.r.at || Date.now();
const dayName = ms => { const a = new Date(ms - 3 * 36e5), n = new Date(Date.now() - 3 * 36e5), k = Math.round((Date.UTC(a.getUTCFullYear(), a.getUTCMonth(), a.getUTCDate()) - Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate())) / 864e5), h = C.holiday(a.getUTCFullYear(), a.getUTCMonth() + 1, a.getUTCDate()); return (k === 0 ? 'hoje' : k === 1 ? 'amanhã' : WD[a.getUTCDay()] + ', ' + a.getUTCDate() + '/' + (a.getUTCMonth() + 1)) + (h && k ? ' (feriado)' : ''); };
const closedNote = r => r.closed && r.at ? `<p class="st warn"><span>Agora não passa mais ônibus nesse caminho.<span class="mut sm" style="display:block;font-weight:400">As opções abaixo são para sair ${dayName(r.at)}, às ${clk(r.at)}.</span></span></p>` : '';
const cutNote = () => { const v = Array.from(CUT.values()).filter(x => Date.now() - x.at < 15 * 6e4); return v.length ? `<p class="pd sm warn">${v.map(x => `Agora o ${esc(x.p.L.n)} está indo só até o ${esc(C.stopName(x.p.st[x.k]).split(' - ')[0])}.`).join(' ')} As opções já consideram isso.</p>` : ''; };
const names = g => [g.p].concat((g.tw || []).map(q => q.p)).map(p => p.L.n);
const orList = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' ou ' + a[a.length - 1];
const legsHTML = (x, T) => `<span class="legs">${x.I.map((g, i) => g.k === 'w' ? (T.T[i].v < 1.5 ? '' : `<span>${ic('walk')}${Math.round(T.T[i].v)} min</span>`) : `<span>${plate(g.p.L, { s: 1 })}${g.tw && g.tw.length ? `<small>ou ${esc(orList(g.tw.slice(0, 2).map(q => q.p.L.n)))}</small>` : ''}</span>`).filter(Boolean).join('<i></i>')}</span>`;
// opções da mais rápida para a mais lenta com o que se sabe agora; sem ônibus previsto vai para o fim
function order(P) {
  const v = P.r.opts.map((x, i) => ({ x, i, T: timeOf(x, P) }));
  if (LIVE && !P.r.at) v.sort((a, b) => (a.T.none ? 999 : 0) + a.T.t - (b.T.none ? 999 : 0) - b.T.t);
  return v;
}
// uma opção por linha da lista: ônibus, onde embarcar, onde trocar e a hora de chegada. h: a do destaque, que já apareceu
function optRows(P, hash, h) {
  const v = order(P), linhas = x => x.legs.map(g => g.p.L.n).join('>');
  const fast = v.length > 1 ? v.reduce((a, b) => (b.T.none ? 999 : 0) + b.T.t < (a.T.none ? 999 : 0) + a.T.t ? b : a) : null;
  return v.filter(z => !h || (z.i !== h.i && !(linhas(z.x) === linhas(h.x) && z.T.t > h.T.t - 3))).map(z => {
    const { x, i, T } = z, tag = z === fast ? 'Mais rápida' : x.tag === 'Mais rápida' ? '' : x.tag;
    const B = busLegs(x), g = B[0], b = T.T[x.I.indexOf(g)], sw = B.slice(1).map(q => C.stopName(q.p.st[q.a]).split(' - ')[0]).filter((n, j, a) => a.indexOf(n) === j);
    const go1 = b.none ? `<span class="s bad">A RMTC não mostra o ${esc(orList(names(g)))} chegando agora</span>` : `<span class="s">${b.wl ? vemTxt(b, b.by.L.n) : b.unk ? 'Horário da linha sem tabela' : `Espera média de ${mn(b.w)} pelo ${esc(orList(names(g).slice(0, 3)))}`}</span>`;
    return `<button class="row" type="button" data-go="#${hash}-${i}" style="align-items:flex-start"><span class="t">${tag ? `<span class="tag">${esc(tag)}</span>` : ''}${legsHTML(x, T)}<span class="s" style="margin-top:8px;color:var(--ink)">Embarque ${esc(G.inAt(C.stopName(g.p.st[g.a])))}${sw.length ? '. Troque ' + esc(sw.map(G.inAt).join(' e ')) : ''}</span>${go1}</span><span class="e"><b>${mn(T.t)}</b>chega ${clk(base0(P) + T.t * 6e4)}</span></button>`;
  }).join('');
}
function vPlan() {
  S.view = 'plan'; VIZ = null; gpsRefresh(2e4);
  const d = S.dest; chrome({ volta: 1, meio: tit2(d.name, d.sub || 'Quais ônibus pegar') }); fabs();
  clearMap(); drawMe();
  if (!S.me) {
    LY.marks.addLayer(pin([d.lat, d.lon], d.name.slice(0, 26), 2));
    const near = C.near(d.lat, d.lon, 40, 700), ls = near.flatMap(s => C.linesAt(s.i)).filter((l, i, a) => a.indexOf(l) === i && !l.flag);
    show(meRow() + `<div class="hd">Linhas que passam perto</div>${ls.slice(0, 40).map(l => lineRow(l)).join('') || '<p class="pd mut">Nenhum ponto a menos de 700 m.</p>'}`); setSnap('half');
    center([d.lat, d.lon], 15.5); PL = null; return;
  }
  const T = d.term && C.N.T.find(t => t.name === d.term), TL = T ? T.st.flatMap(i => C.linesAt(i)).filter((l, i, z) => z.indexOf(l) === i).sort((x, y) => x.i - y.i) : [];
  // o destino já está no alto da tela: aqui, só de onde e quando
  show(`<div class="chips" style="padding-top:2px"><button type="button" data-act="where">De: ${esc(S.me.label.split(',')[0])}</button><button type="button" data-act="when">${S.when ? `Saindo ${dayName(S.when)}, às ${clk(S.when)}` : 'Saindo agora'}</button></div><div id="opts"><p class="pd mut">Procurando os ônibus…</p></div>` + (TL.length ? `<div class="hd">Linhas do ${esc(d.name)}</div>${TL.map(l => lineRow(l)).join('')}` : '')); setSnap('half');
  const go2 = () => { if (S.view !== 'plan' || S.dest !== d) return; makePlan(); planPaint(); planMap(); };
  LY.marks.addLayer(pin([d.lat, d.lon], d.name.slice(0, 26), 2));
  fit([[S.me.lat, S.me.lon], [d.lat, d.lon]], 15);
  if (PL && PL.k === planKey() && Date.now() - PL.at < 3e5) go2(); else later(go2);
}
const planKey = () => [S.me.lat, S.me.lon, S.dest.lat, S.dest.lon, S.when || ''].join();
function makePlan() {
  const k = planKey();
  if (PL && PL.k === k && Date.now() - PL.at < 3e5) return PL;
  const perto = meuTerm() == null ? maisPerto() : null, T = plataformas(); // o mesmo da tela inicial
  const r = C.plan(S.me, S.dest, { at: S.when || undefined, cut: S.when ? undefined : cuts(), perto: perto ? perto.i : undefined, plat: T && T.sabe ? T[0].i : undefined });
  // quem abriu uma linha antes quer ver primeiro as opções que passam por ela
  if (S.via) r.opts.sort((a, b) => (busLegs2(b).includes(S.via) ? 1 : 0) - (busLegs2(a).includes(S.via) ? 1 : 0));
  if (DQ && DQ.dela && DQ.k === k && r.perto && r.perto.x && chaveOp(r.perto.x) === DQ.v && !r.opts.some(x => chaveOp(x) === DQ.v)) r.opts.push(r.perto.x); // refez as contas: a escolha dela continua
  r.opts.forEach(x => refine(S.me, S.dest, x)); PL = { k, at: Date.now(), r, kind: 'dest' };
  if (!r.at) r.opts.forEach(askFirst);
  return PL;
}
const busLegs2 = x => x.legs.flatMap(names);
const tripPts = I => I.flatMap(g => g.k === 'w' ? g.r.pts : g.b == null ? [[C.N.S.lat[g.p.st[g.a]], C.N.S.lon[g.p.st[g.a]]]] : G.slice(C.geom(g.p), g.p.s[g.a], g.p.s[g.b]));
// já mostra no mapa o caminho do destaque
function planMap(still) { const x = PL && PL.r.opts.length ? principal(PL).x : null; if (!x || (still && PL.map === x)) return; PL.map = x; clearMap(); drawMe(); drawTrip(x.I, 0); if (!still) fit(tripPts(x.I).concat([[S.me.lat, S.me.lon]]), 15.5); }
function planPaint() {
  const e = $('#opts'); if (!e || !PL) return;
  if (learnCuts(PL)) { PL = null; makePlan(); planMap(); }
  const r = PL.r, d = S.dest, wk = G.dist(S.me.lat, S.me.lon, d.lat, d.lon) < 2600 ? walk(S.me, d) : null, h = r.opts.length ? principal(PL) : null;
  const pe = wk && wk.len < 2400 ? `<button class="row" type="button" data-act="walkAll">${ic('walk')}<span class="t"><span class="nm">Ir a pé</span><span class="s">${fm(wk.len)} pelas ruas</span></span><span class="e"><b>${mn(wk.len / C.WALK)}</b></span></button>` : '', antes = !h || (pe && wk.len / C.WALK <= h.T.t);
  let t = closedNote(r) + (r.at ? '' : cutNote()) + (antes ? pe : '');
  if (h) {
    CP = PL; S.o = h.i; const o = (antes ? '' : pe) + optRows(PL, 'opcao', h);
    t += caminhoHTML(h, PL) + (o ? `<div class="hd" id="outros">Outros jeitos de ir</div>${o}` : '');
  } else t += `<p class="pd">${r.far === 'o' ? 'Não há ponto de ônibus perto de onde você está.' : r.far === 'd' ? 'Não há ponto de ônibus perto desse destino.' : 'Não achei caminho de ônibus com até quatro ônibus.'}</p>`;
  t += `<div class="bs" style="padding-top:14px"><a class="btn l" target="_blank" rel="noopener" href="${gDir(S.me, d)}">${ic('out')}Conferir no Google Maps</a></div>`;
  if (e.t !== t) e.innerHTML = e.t = t;
  if (PL.map) planMap(true);
}

// ---------- o ponto em destaque e o caminho explicado ----------
/* Quem escolhe é caminho.js: o ponto mais perto que leva até lá sem estragar a viagem. Os tempos ao vivo mudam com a tela aberta, e a pessoa pode
   já estar andando até o ponto. Por isso, passados os primeiros segundos, o destaque só muda se o ônibus dele sumir da RMTC ou se outra opção
   ficar mais de 6 minutos melhor. DQ: { k: de onde, para onde e quando, v: a opção, em: desde quando, dela: foi ela que escolheu } */
let DQ = null, PS = null; // PS: os passos que estão na tela
const meuTerm = () => { const q = C.near(S.me.lat, S.me.lon, 1, 60)[0], t = q ? C.N.tm[q.i] : -1; return t < 0 ? null : t; }; // o terminal onde a pessoa está
const chaveOp = x => CM.emb(x) + ':' + x.legs.map(g => g.p.L.n).join('>');
// voltou para o app: enquanto as previsões das opções estão chegando de novo não dá para comparar, e o destaque fica onde estava
const voltando = P => Date.now() - voltou < 3e4 && P.r.opts.some(x => { const g = busLegs(x)[0]; return g && [g].concat(g.tw || []).some(q => spots(q.p, q.a).some(i => { const t = TM.get(C.N.S.id[i]); return t && t.rows && !lida(i); })); });
function principal(P) {
  const k = planKey(), V = P.r.opts.map((x, i) => ({ x, i, T: timeOf(x, P) })), via = S.via ? V.filter(v => busLegs2(v.x).includes(S.via)) : [], A = via.length ? via : V;
  const Z = A.map(({ x, T }) => ({ w: x.I[0].k === 'w' ? x.I[0].r.len : 0, t: T.t + (T.none ? 999 : 0), n: x.legs.length, a: x.I.reduce((m, g) => m + (g.k === 'w' ? g.r.len : 0), 0), q: x.aqui })), n = CM.destaque(Z), sug = A[n];
  const ant = DQ && DQ.k === k ? DQ : null, q = ant && (ant.dela ? V : A).find(v => chaveOp(v.x) === ant.v);
  if (q && ant.dela) return Object.assign(q, { sug });
  if (q && !q.T.none && !(sug.x.aqui && !q.x.aqui) && (voltando(P) || (Date.now() - ant.em > 8e3 && Z[A.indexOf(q)].t - Z[n].t <= 6))) return q;
  DQ = { k, v: chaveOp(sug.x), em: ant ? ant.em : Date.now() }; return sug;
}
// ela prefere o ponto mais perto, mesmo demorando mais; ou volta para o sugerido
function trocaIda() {
  const x = DQ && DQ.dela ? null : PL.r.perto.x; if (x && !PL.r.opts.some(o => chaveOp(o) === chaveOp(x))) { refine(S.me, S.dest, x); PL.r.opts.push(x); askFirst(x); }
  DQ = { k: planKey(), v: x ? chaveOp(x) : '', em: 0, dela: !!x }; planPaint(); planMap(); $('#body').scrollTop = 0;
}
// quando passam os ônibus que servem, no ponto onde a viagem começa. Com a ondinha verde é ao vivo
function proxIda(g, P) {
  const Q = [g].concat(g.tw || []).map(q => { const e = P.r.at ? null : eta(q.p, q.a), m = e && e.mins && e.mins.find(z => !z.antes && goodFor(z, q.p, q.b)); return { L: q.p.L, m: m ? m.min : null, ap: m && m.ap }; }), R = Q.filter(q => q.m != null).sort((a, b) => a.m - b.m);
  return R.length ? R.slice(0, 3).map(q => `<span>${plate(q.L)}<b${q.ap ? '' : ' class="ok"'}>${q.m < 1 ? 'Agora' : Math.round(q.m) + ' min'}</b></span>`).join('') : Q.slice(0, 4).map(q => plate(q.L)).join('');
}
function caminhoHTML(v, P) {
  const { x, T } = v, t0 = base0(P), dest = P.kind === 'dest' ? S.dest : null, w = x.I[0].k === 'w' ? x.I[0] : null, B = busLegs(x), g = B[0], s = C.stop(g.p.st[g.a]), pl = platNome(s.i), term = C.N.tm[s.i] >= 0, tn = term && C.N.T[C.N.tm[s.i]].name, no = term && S.me && meuTerm() === C.N.tm[s.i], m = !w && S.me && S.me.src === 'gps' ? G.dist(S.me.lat, S.me.lon, s.lat, s.lon) : 0; // m: a quantos metros do ponto o GPS mostra ela
  const z = S.view !== 'plan' ? null : v.sug && v.sug !== v ? { t: CM.trocou(C, x, v.sug.x, T.t - v.sug.T.t), b: 'Voltar' } : DQ.dela ? null : (() => { const o = CM.outroPonto(C, x, P.r.perto, P.r.perto && walk(S.me, C.stop(P.r.perto.i)).len, C.aqui(S.me)); return o && { t: o.t, b: o.k === 'pior' ? 'Ir por ele' : '' }; })();
  const hora = clk(t0 + T.t * 6e4);
  PS = { x, L: CM.ensina(C, x.I, T.T, { t0, dest: dest ? dest.name : '', tm: no ? C.N.tm[s.i] : null, m, vem: i => { const q = T.T[i], b = x.I[i]; return q.none && b === g ? 'Sem previsão da RMTC agora' : q.wl ? vemTxt(q, q.by !== b.p && q.by.L.n) : q.unk ? 'A RMTC não publica a tabela desta linha' : `Espera média de ${mn(q.w)}`; } }) };
  return `<button type="button" class="ida" data-passo="0" data-ponto="${s.id}"><span class="a"><span>${w ? 'Vá até este ponto' : m <= 15 ? 'Você já está no ponto certo' : no && /^Plat/.test(pl) ? 'Espere nesta plataforma' : 'Espere neste ponto'}</span>${w ? `<b>${ic('walk')}<span>${mn(w.r.len / C.WALK)}, ${fm(w.r.len)}</span></b>` : ''}</span><span class="nm">${esc(!term ? s.name : no ? pl : tn)}</span><span class="s">${esc(term ? (no ? tn : pl) : `Ponto ${s.id}${s.sub ? ', ' + s.sub.split(',')[0] : ''}`)}</span><span class="prox">${proxIda(g, P)}</span><span class="f">${dest ? 'Você chega' : 'Você embarca no ' + esc(P.p.L.n)} às <b>${hora}</b>, em ${mn(T.t)}${P.r.at ? '' : T.live ? '' : ', pela tabela'}</span></button>`
    + (z ? `<div class="nt" id="outro"><span>${esc(z.t)}</span>${z.b ? `<button type="button" data-act="trocaIda">${z.b}</button>` : ''}</div>` : '')
    + `<div class="bs"><button class="btn p" type="button" data-act="start">${ic('play')}Começar</button>${S.view === 'opt' && dest ? `<a class="btn" target="_blank" rel="noopener" href="${gDir(S.me, dest)}">${ic('out')}Google Maps</a>` : ''}</div>`
    + (T.none ? `<p class="pd sm bad" style="padding-top:0">A RMTC não mostra ônibus do ${esc(orList(names(g)))} chegando agora neste ponto. Confira antes de sair.</p>` : '')
    + `<div class="hd">O caminho todo</div><p class="pd sm mut" style="padding-top:0">Toque em Começar e o app mostra um passo de cada vez, com o aviso de descer.</p><ol class="tl como">${PS.L.map((p, j) => {
      const b = x.I[p.i], L0 = p.L, n = L0 && p.k === 'b' ? p.b.indexOf(' ' + L0.n + ' ') : -1, av = p.k === 'b' && SHORT[L0.n] && b.b != null && /Eixo/.test(L0.name) ? `<span class="s warn">Olhe o letreiro: algumas viagens do ${esc(L0.n)} terminam no ${SHORT[L0.n]}.</span>` : '';
      return `<li class="${p.k === 'w' ? 'wk' : p.k === 'fim' ? 'my' : p.k}"${L0 ? ` style="--c:${col(L0)}"` : ''}><button type="button" data-passo="${j}"><span class="hr">${clk(p.h)}</span><span class="nm">${n < 0 ? esc(p.b) : `${esc(p.b.slice(0, n))} ${plate(L0, { s: 1 })} ${esc(p.b.slice(n + L0.n.length + 2))}`}</span>${p.s.map(t => `<span class="s">${esc(t)}</span>`).join('')}${av}</button></li>`;
    }).join('')}</ol><button class="row" type="button" data-act="novato">${ic('info')}<span class="t">Nunca andou de ônibus? <b>Veja como é</b></span>${ic('chev')}</button>`;
}
// para quem nunca andou de ônibus. Preço, tempo e trocas: Carta de Serviço da Metrobus de maio de 2026, conferida em dezembro de 2026
const novatoM = () => modal('Como andar de ônibus', `<ol class="tl nov">${[
  ['Tenha um Cartão Fácil com crédito', 'A passagem custa R$ 4,30 (preço de maio de 2026). O cartão é feito nos terminais. A recarga é no app SiMRmtc, no site do Sitpass ou no WhatsApp (62) 3110-8938.'],
  ['Espere no ponto que o app mostra', 'Se a rua tiver ponto dos dois lados, veja no mapa de que lado é o seu.'],
  ['Olhe o número na frente do ônibus', 'É o seu? Na rua, levante o braço para o motorista parar. No terminal, espere na plataforma.'],
  ['Encoste o cartão no validador', 'É o aparelho que lê o cartão. Ele fica dentro do ônibus ou na entrada do terminal e da estação.'],
  ['Vai trocar de ônibus? Use o mesmo cartão', 'Por 2 horas e meia, contadas da primeira vez que você encostou o cartão, dá para fazer até 4 trocas sem pagar de novo.'],
  ['Para descer, aperte o botão', 'O app avisa quando o seu ponto está chegando. Aí aperte o botão, e o motorista para no próximo ponto.']
].map(([b, s]) => `<li><span class="nm">${b}</span><span class="s">${s}</span></li>`).join('')}</ol><p class="pd sm mut">Dúvida sobre cartão ou linha: RMTC, <a href="tel:08006482222" style="white-space:nowrap">0800 648 2222</a>, ligação grátis.</p>`);
// tocou em um passo: o mapa mostra aquele pedaço
function verPasso(j) {
  const p = PS && PS.L[j], g = p && PS.x.I[p.i]; if (!g) return;
  // o passo tocado fica no alto do painel, e os outros logo abaixo. De novo depois que o painel terminou de descer: antes, a lista não rola até lá
  const sobe = () => { const B = $('#body'), li = document.querySelectorAll('.tl.como li')[j]; if (li) B.scrollTop += li.getBoundingClientRect().top - B.getBoundingClientRect().top - 6; };
  if (snap === 'full') { setSnap('half'); setTimeout(sobe, 320); } sobe();
  const ll = i => [C.N.S.lat[i], C.N.S.lon[i]];
  if (g.k === 'w' && p.k !== 'fim') fit(g.r.pts, 18); else if (g.k === 'w') center([g.to.lat, g.to.lon], 17); else center(ll(g.p.st[p.k === 'd' || (p.k === 'fim' && g.b != null) ? g.b : g.a]), 17);
}
const gDir = (o, d, m) => `https://www.google.com/maps/dir/?api=1&amp;origin=${fix6(o.lat)}%2C${fix6(o.lon)}&amp;destination=${fix6(d.lat)}%2C${fix6(d.lon)}&amp;travelmode=${m || 'transit'}`;
let CP = null; // plano da opção aberta
function vOpt(i, P) {
  if (!P) { S.view = 'plan'; if (S.me && S.dest) makePlan(); P = PL; }
  const x = P && P.r.opts[i];
  if (!x) return go(S.dest ? '#destino' : '#');
  S.view = 'opt'; S.o = i; CP = P; VIZ = null; chrome({ volta: 1, meio: tit2(P.kind === 'line' ? `Até o ${P.p.L.n}` : S.dest.name, 'Passo a passo') }); fabs();
  show('<div id="od"></div>'); setSnap('half'); optPaint();
  clearMap(); drawMe(); drawTrip(x.I, 0);
  fit(tripPts(x.I), 16);
  if (!P.r.at) busLegs(x).forEach(g => { askK(g.p, g.a); (g.tw || []).forEach(q => askK(q.p, q.a)); if (g.b != null) askK(g.p, g.b); });
}
// ate: onde termina a etapa de agora, no guia. Daí para a frente o desenho fica apagado, e o próximo ônibus não ganha outro
// alfinete em cima do mesmo lugar
function drawTrip(I, from, ate) {
  const fraco = (pts, c, o) => [L.polyline(pts, Object.assign({ color: c, weight: 5, opacity: .42, lineCap: 'round', lineJoin: 'round', interactive: false }, o))], ao = (la, lo) => ate && ate.lat != null && G.dist(ate.lat, ate.lon, la, lo) < 250;
  I.slice(from).forEach((g, j, a) => {
    if (g.k === 'w') { addAll(LY.route, ate ? fraco(g.r.pts, azul(), { dashArray: '0.1 10' }) : walkLine(g.r.pts)); if (j === a.length - 1) LY.marks.addLayer(pin([g.to.lat, g.to.lon], (g.to.name || 'Destino').slice(0, 26), 2)); return; }
    const A = C.stop(g.p.st[g.a]); if (!ao(A.lat, A.lon)) LY.marks.addLayer(pin([A.lat, A.lon], 'Pegue o ' + orList(names(g).slice(0, 2))));
    if (g.b == null) return;
    const pts = G.slice(C.geom(g.p), g.p.s[g.a], g.p.s[g.b]); addAll(LY.route, ate ? fraco(pts, colM(g.p.L)) : road(pts, colM(g.p.L), 6));
    const B = C.stop(g.p.st[g.b]), nx = a.slice(j + 1).find(q => q.k === 'b'); // perto da próxima linha, um aviso só
    if (!nx || (!ate && G.dist(B.lat, B.lon, C.N.S.lat[nx.p.st[nx.a]], C.N.S.lon[nx.p.st[nx.a]]) > 250)) LY.marks.addLayer(pin([B.lat, B.lon], 'Desça aqui', 1));
  });
}
// linhas do Eixo Anhanguera que têm viagens mais curtas (lista da Metrobus)
const SHORT = { 112: 'T. Padre Pelágio', 113: 'T. Padre Pelágio ou T. Praça A', 116: 'T. da Bíblia', 117: 'T. da Bíblia ou T. Praça A', 118: 'T. Praça A' };
function optPaint() {
  const e = $('#od'), x = CP && CP.r.opts[S.o]; if (!e || !x) return;
  const t = closedNote(CP.r) + caminhoHTML({ x, i: S.o, T: timeOf(x, CP) }, CP); if (e.t !== t) e.innerHTML = e.t = t;
}

// ---------- ônibus que não está rodando ----------
// quadro com a hora da primeira saída e a estimativa para o ponto i
function firstHTML(p, i) {
  const L0 = p.L, r = firstRun(L0); if (!r || r.at == null) return '';
  const k = p.st.indexOf(i), m = k < 0 ? null : five(r.at + C.ride(p, 0, k, { min: r.at, k: r.k }));
  return `<div class="eta"><span class="big">${C.hhmm(r.at)}</span><span class="x">${r.nx ? 'Próxima saída' : 'Primeiro ônibus'} do ${esc(L0.n)}<br>${r.day}, no ponto inicial</span></div><p class="pd sm mut" style="padding-top:8px">${m == null ? '' : m <= r.at + 2 ? 'No seu ponto ele passa logo depois dessa hora.' : `No seu ponto, a estimativa é por volta das ${C.hhmm(m)}. Confira a previsão ao vivo antes de sair.`}</p>`;
}
let GO = null; // o que cada botão do aviso faz
// aviso antes de começar ou de embarcar. o: { go, walk, other, dentro, inside } — inside: a pessoa diz que já entrou, e a RMTC não respondeu para desmentir
function noBus(v, g, o) {
  const L0 = v.p.L, s = C.status(L0), soft = v.s.on, n = L0.n, B = [];
  const why = L0.flag ? FLAG[L0.flag] : s.st === 'depois' ? `Já encerrou${s.z != null ? ', a última saída foi às ' + C.hhmm(s.z) : ''}` : s.st === 'antes' ? 'Ele ainda não começou a rodar' : s.st === 'pausa' ? 'Ele não tem saída neste horário' : late() ? 'Ele não circula neste horário' : s.hol ? `Hoje é feriado (${s.hol}) e ele não circula` : 'Hoje ele não circula';
  GO = o;
  if (o.other) B.push(`<button class="btn p" type="button" data-act="goOther">${ic('bus')}Ver outros ônibus</button>`);
  if (o.walk) B.push(`<button class="btn" type="button" data-act="goWalk">${ic('walk')}Só ver o caminho até o ponto</button>`);
  if (o.dentro) B.push('<button class="btn" type="button" data-act="goIn">Já estou dentro dele</button>');
  if (o.go && (soft || (o.inside && !v.s.none))) B.push(`<button class="btn" type="button" data-act="goAny">${o.inside ? 'Já estou dentro dele' : 'Ir assim mesmo'}</button>`);
  if (!B.length) B.push('<button class="btn p" type="button" data-act="close">Entendi</button>');
  modal(soft ? `Nenhum ônibus do ${n} chegando` : `O ${n} não está rodando agora`,
    (soft ? `<p class="pd">${v.s.unk ? 'A RMTC não publica a tabela desta linha para hoje' : 'Pela tabela ele passa hoje'}, mas agora a RMTC não mostra nenhum ônibus vindo para este ponto. Confira antes de sair.</p>`
      : `<p class="pd">${esc(why)}.</p>${firstHTML(v.p, g.p.st[g.a])}`) + `<div class="bs" style="flex-direction:column">${B.join('')}</div>`);
}
// só começa se tiver ônibus para pegar; sem isso, avisa e diz a hora do primeiro
function guard(g, o) { const v = legS(g); if (v.s.on && sure1(v.s)) { o.go(); if (v.s.soon != null) toast(soonTxt(v)); } else noBus(v, g, podeEstar(g, o.go, o)); }
// Não vem outro ônibus para o ponto, mas ela pode estar dentro do que acabou de passar: o GPS mostra ela na rua dele, longe do ponto escolhido
function naRuaDele(g) {
  const m = S.me; if (!m || m.src !== 'gps' || Date.now() - (m.at || 0) > 18e4) return null;
  return [g].concat(g.tw || []).find(q => { const A = C.stop(q.p.st[q.a]); return aindaRoda(q.p) && G.dist(m.lat, m.lon, A.lat, A.lon) > 80 && G.passes(C.geom(q.p), 0, q.b == null ? 1 / 0 : q.p.s[q.b], m.lat, m.lon, 40 + Math.min(40, m.acc || 40)).length; }) || null;
}
const podeEstar = (g, go, o) => { const q = naRuaDele(g); return q ? Object.assign({ dentro: () => { go(); jaEstou(q); } }, o) : o; };
// ela disse, antes de começar, que já está nele: conta de onde ela estava na última posição, e o GPS acerta o resto
function jaEstou(q) {
  const m = S.me, j = NAV.I.findIndex(g => g.k === 'b'); E.posicao(NAV, { t: Date.now(), lat: m.lat, lon: m.lon, acc: Math.min(90, m.acc || 60) });
  FIX = FIX || { lat: m.lat, lon: m.lon, acc: Math.min(90, m.acc || 60), at: Date.now() }; entrei(j, q.p.L.n);
}
const offHTML = v => { const L0 = v.p.L; return v.s.on ? v.s.soon != null ? `<p class="pd sm warn" style="padding-top:0">${esc(soonTxt(v))}</p>` : v.s.last != null ? `<p class="pd sm warn" style="padding-top:0">O último saiu do ponto inicial às ${C.hhmm(v.s.last)} e ainda pode passar aqui.</p>` : '' : `<div class="st bad"><span>O ${esc(L0.n)} não está rodando agora<span class="mut sm" style="display:block;font-weight:400">${esc(L0.flag ? FLAG[L0.flag] + '.' : firstTxt(L0))}</span></span></div>`; };
// o próximo ônibus do trecho: a previsão ao vivo ou, sem ela, quando sai o primeiro (ou se o último ainda pode passar)
const nextHTML = (g, w) => { const v = legS(g), e = eta(g.p, g.a); return !v.s.on || ((v.s.soon != null || v.s.last != null) && !(e && e.mins)) ? offHTML(v) : etaHTML(g.p, g.a, w, g.b); };
// mais à frente na viagem, uma linha que já terá encerrado
function offAhead() { let t = 0; for (let i = NAV.i; i < NAV.I.length; i++) { const g = NAV.I[i]; if (g.k === 'w') { t += g.r.len / C.WALK; continue; } if (g.b == null) return ''; if (!(i === NAV.i && NAV.phase === 'ride')) { const w = waitT(g.p, g.a, t, g.b, g.tw); if (w.t == null) return i === NAV.i || (i === NAV.i + 1 && NAV.phase === 'walk') ? '' : `<p class="pd sm bad">O ${esc(orList(names(g)))} não deve estar mais rodando quando você chegar ao ponto.</p>`; t += w.t; } t += rideT(g.p, g.a, g.b).t; } return ''; }

// ---------- guia: a pé e dentro do ônibus ----------
// Em que etapa a pessoa está: etapa.js percebe sozinho (posição, passos e trajeto) e os botões dizem na mão. Os dois caminhos
// contam no diário (diario.js), que aparece aqui e na página do link, e dá para desfazer
let NAV = null, FIX = null, gw = null, navL = null;
function startNav(I, name, dest, v) { // v: viagem guardada, quando o app fechou no meio dela
  if (!v && I[1] && I[0].k === 'w' && S.me && C.aqui(S.me).includes(I[0].to.i)) I.shift(); // já está no ponto: a posição melhorou depois que a tela montou o caminho
  NAV = Object.assign(E.cria(I), { name: name || '', dest: dest || null, sim: false, eta: null, prev: {}, bus: null, tg: null, mi: null, skip: null, sai: null, vez: {}, H: [], hv: 0, un: null, nt: null });
  follow = true; tickAt = Date.now(); keepAwake(true); gpsOn();
  chrome({ nav: 1 }); setSnap('nav');
  if (v) { NAV.H = Array.isArray(v.H) ? v.H : []; E.vai(NAV, I[v.i] ? v.i : 0, v.phase, { s: v.phase === 'ride' ? v.s : null, hand: true, t: v.at }); Object.assign(NAV, { ja: !!v.ja, fired: v.fired || {}, eta0: v.eta0 || null, sai: v.sai || null, fp: v.fp || 0, fl: v.fl || null, ff: v.ff || 0, tA: v.tA || 0, end: v.fired && v.fired.a0 ? Date.now() : 0 }); if (v.b0) NAV.b0 = v.b0; if (NAV.phase === 'ride') NAV.pi = Object.assign(PI.nova(), { i: NAV.i, L: PI.limpa(v.pl) }); depois(); }
  else {
    const g = I.find(q => q.k === 'b'), id = g ? C.N.S.id[g.p.st[g.a]] : '', e = store.get('plat', null); if (id && !(e && e.id === id && Date.now() - e.at < 72e5)) foiDe(id); // a plataforma de onde ela sai
    const r = E.cria([]); RAS.forEach(f => E.posicao(r, f)); NAV.antes = r.F; // por onde ela andou enquanto procurava o caminho: já pode estar no ônibus (vinha, em etapa.js)
    anota('i', Date.now()); enter(0);
  }
  if (IN_CLAUDE) simOn();
  if (SITE && S.aviso === 'voz') speak('Viagem iniciada.'); // o iPhone só libera a voz se a primeira fala vier de um toque
}
const packLeg = g => ({ k: 'b', n: g.p.L.n, d: g.p.d, a: g.a, b: g.b, sem: g.sem ? 1 : 0, tw: (g.tw || []).map(q => [q.p.L.n, q.p.d, q.a, q.b]) });
function saveNav() { if (!NAV) { store.set('nav', null); return; } NAV.sv = Date.now(); store.set('nav', { at: Date.now(), i: NAV.i, phase: NAV.phase, s: Math.round(NAV.s), ja: NAV.ja ? 1 : 0, name: NAV.name, dest: NAV.dest, b0: NAV.b0, fired: NAV.fired, H: NAV.H, sai: NAV.sai, tA: NAV.tA, eta0: NAV.eta0, fp: NAV.fp, fl: NAV.fl, ff: NAV.ff, pl: NAV.pi && NAV.pi.L.length ? NAV.pi.L : undefined, I: NAV.I.map(g => g.k === 'w' ? { k: 'w', to: g.to, o: { lat: g.r.pts[0][0], lon: g.r.pts[0][1] } } : packLeg(g)) }); }
function restoreNav() {
  const v = store.get('nav', null);
  if (!v || Date.now() - v.at > 3 * 36e5 || !Array.isArray(v.I)) return false;
  try {
    const leg = (n, d, a, b) => { const p = C.line(n).p[d]; C.geom(p); if (!p.st[a] || (b != null && !p.st[b])) throw 0; return { p, a, b }; };
    const I = v.I.map(g => g.k === 'w' ? { k: 'w', to: g.to, r: walk(g.o, g.to) } : Object.assign({ k: 'b', sem: g.sem, tw: (g.tw || []).map(q => leg(...q)) }, leg(g.n, g.d, g.a, g.b)));
    const g0 = I[v.i], b0 = g0 && g0.k === 'b' ? g0 : null;
    if (b0) { // a linha encerrou, ou já passou muito do tempo da viagem
      const rd = v.phase === 'ride' && b0.b != null, long = rd && v.b0 && Date.now() - v.b0.t > (C.ride(b0.p, b0.a, b0.b) * 2.2 + 45) * 6e4;
      if (long || !service(b0.p, rd ? b0.b : b0.a, rd ? 45 : 0).on) { store.set('nav', null); toast(long ? 'Encerrei a viagem que tinha ficado aberta.' : `Encerrei a viagem que tinha ficado aberta: o ${b0.p.L.n} não está mais rodando.`); return false; }
    }
    startNav(I, v.name, v.dest, v); return true;
  } catch (e) { store.set('nav', null); NAV = null; return false; }
}
// ---------- mudança de etapa ----------
function enter(i, ph, o) { E.vai(NAV, i, ph, o); depois(); }
function depois() { // refaz a tela, o mapa e a conta para a etapa nova
  if (NAV.pi && (NAV.phase !== 'ride' || NAV.i !== NAV.pi.i)) colhe();
  if (NAV.phase === 'fim') { finish(); return; }
  acertaSem(); Object.assign(NAV, { said: -1, eta: null, prev: {}, top: true, din: null }); tripNote(null); resetBus();
  askLegs(); body().scrollTop = 0; tickEta(); navMap(); navPaint(); saveNav(); fabs(); trackBus();
}
// diário: i começou, p chegou no ponto, e entrou (so: 1 se só dá para dizer que saiu nele, 2 se já estava nele antes de a viagem começar), s o ônibus saiu, d desceu, x perdeu o ônibus, o passou do ponto, m mudou o caminho
function anota(c, t, a, b, i, so) { const u = NAV.H[NAV.H.length - 1]; NAV.H.push({ c, t: Math.max(Math.round(t), u ? u.t : 0), a, b, i: i == null ? NAV.i : i, so: +so || 0 }); NAV.hv++; }
const ponto = (g, k) => C.stopName(g.p.st[k]);
// descer aqui já é chegar: não falta nada, ou só uns passos dentro do terminal que é o próprio destino
const acaba = () => { const g = NAV.I[NAV.i], nx = NAV.I[NAV.i + 1]; return !nx || (nx.k === 'w' && !NAV.I[NAV.i + 2] && E.term(g.p.st[g.b]) && D.aqui(ponto(g, g.b)) === goalName()); };
// a que horas ela chegou: quem desceu no ponto final e não disse mais nada chegou quando desceu
const chegouAs = () => { const h = NAV.fp && NAV.H.filter(x => x.c === 'd').pop(); return h ? h.t : Date.now(); };
// troca de etapa que dá para desfazer. auto: o que o app percebeu sozinho; txt e bt: o recado e o botão que aparecem
function muda(auto, txt, bt, f) {
  const u = { auto, i: NAV.i, phase: NAV.phase, s: NAV.s, sg: NAV.sg, fired: Object.assign({}, NAV.fired), b0: NAV.b0, tA: NAV.tA, sai: NAV.sai, hand: NAV.hand, fp: NAV.fp, dest: NAV.dest, name: NAV.name, H: NAV.H.slice(), I: NAV.I.map(g => Object.assign({}, g)) };
  f(); NAV.un = u; NAV.nt = txt ? { txt, bt, at: Date.now(), ms: auto ? 18e4 : 4e4 } : null; depois();
}
function desfaz() {
  const u = NAV.un, now = Date.now(); if (!u) return; desconta(u); if (u.phase !== 'ride') NAV.pi = null; // ela não tinha entrado
  const j = NAV.i; NAV.I = u.I; E.vai(NAV, u.i, u.phase, { s: u.s, hand: u.hand }); Object.assign(NAV, { s: u.s, sg: u.sg, fired: u.fired, b0: u.b0, tA: u.tA, end: now, sai: u.sai, fp: u.fp ? now : 0, dest: u.dest, name: u.name, volta: null, un: null, nt: null });
  // o app não insiste no que a pessoa acabou de negar
  if (u.auto === 'entrou') NAV.hold[j] = now + 24e4; if (u.auto === 'desceu') NAV.hold['d' + u.i] = now + 24e4;
  NAV.H = u.H; NAV.hv++; depois();
}
// entrou pouco depois da hora do que tinha sido dado como perdido: era ele mesmo, que saiu atrasado
function naoPerdeu(i, t) {
  const nx = NAV.tg && NAV.tg.i === i ? NAV.tg.at : 1 / 0;
  NAV.H = NAV.H.filter(h => { const a = h.b * 1000; return h.c !== 'x' || h.i !== i || typeof h.b !== 'number' || t - a > Math.min(48e4, (nx - a) / 2); });
}
// linhas que servem no mesmo trecho: em qual delas ela entrou? Na que a previsão mostrava passando naquela hora
function qual(g, e) {
  const R = e.R && e.R.length ? e.R : [{ q: g, s: e.s }], w = r => { const t = NAV.vez[r.q.p.L.n]; return t && Math.abs(t - e.t) < 24e4 ? Math.abs(t - e.t) : r.q === g ? 25e4 : 26e4; };
  return R.slice().sort((x, y) => w(x) - w(y))[0];
}
// Já estava no ônibus, e mais de uma linha serve no trecho: a dela é a que a RMTC espera no ponto escolhido na hora em que este ônibus chega lá.
// { r, certo }: sem certeza, a tela não afirma qual é
function aDela(e, g) {
  const R = e.R && e.R.length ? e.R : [{ q: g, s: e.s }]; if (R.length < 2 && !(g.tw || []).length) return { r: R[0], certo: true };
  const V = R.map(r => { const k = r.q.p.s[r.q.a] > r.s + 60 && eta(r.q.p, r.q.a), t = k && k.mins ? C.rideFrom(r.q.p, r.s, r.q.a) : 0; return { r, t, d: k && k.mins ? Math.min(...k.mins.filter(m => !m.ap).map(m => Math.abs(dela(m) - t))) : 1 / 0 }; }).sort((x, y) => x.d - y.d);
  return { r: V[0].d < 1 / 0 ? V[0].r : R[0], certo: V[0].d <= 1.5 + V[0].t * .2 && (V.length < 2 || V[1].d - V[0].d >= 2) };
}
// Para quem já está nele, não importa se a RMTC não mostra outro vindo para o ponto que ficou atrás: basta a linha rodar a esta hora
const aindaRoda = p => { const c = C.clock(), s = C.status(p.L, c); return !p.L.flag && ['rodando', 'sem', 'pausa'].includes(s.st) || (s.st === 'depois' && s.z != null && c.min <= s.z + C.ride(p, 0, p.st.length - 1, c) + 30); };
const JA = (g, m, certo) => certo ? `Pelo GPS, você já está no ${m}.` : `Pelo GPS, você já está no ônibus. Se não é o ${m}, toque no certo.`;
// o que etapa.js percebeu
function acontece(e, now) {
  const g = NAV.I[NAV.i], n = g.k === 'b' ? g.p.L.n : '', nm = g.k === 'b' && g.b != null ? ponto(g, g.b) : '', nx = NAV.I[NAV.i + 1], T = nm && E.term(g.p.st[g.b]), voz = t => { if (S.aviso === 'voz') speak(t); };
  if (e.e === 'aviso') {
    if (g.sem) { if (e.n === 1) warn(`O próximo é o último ponto do ${n}`, D.aqui(nm), [300, 120, 300, 120, 300], `O próximo é o último ponto do ${n}.`); }
    else if (e.n === 1) warn('O próximo ponto é o seu', (T ? 'Você desce ' + G.inAt(D.aqui(nm)) : 'Dê o sinal. ' + nm), [300, 120, 300, 120, 300], 'O próximo ponto é o seu. Prepare-se para descer.');
    else warn('Faltam 2 pontos', 'Você desce ' + G.inAt(D.aqui(nm)), [250, 120, 250], 'Faltam dois pontos para você descer.');
    saveNav();
  } else if (e.e === 'aqui') { NAV.hv++; const f = oFim(); warn(g.sem ? `Último ponto do ${n}` : f ? 'Desça aqui, é o ponto final' : 'Desça aqui', D.aqui(nm) + depoisDaqui(nx), [700, 200, 700, 200, 700], `Este é ${f ? 'o ponto final. Desça aqui' : 'o ponto onde você deve descer'}. ${D.aqui(nm)}`); saveNav(); }
  else if (e.e === 'passou') { anota('o', now, n, nm); warn('Você passou do ponto', 'Desça no próximo', [900, 200, 900], 'Você passou do seu ponto. Desça no próximo.'); saveNav(); }
  else if (e.e === 'fora') {
    const P = pos(); if (!P) return;
    const r = walk(P, g.to), v = E.vel(NAV, now, 12000);
    if (r.len > 2200 && NAV.dest && !(v && v.v > 3) && NAV.I.slice(NAV.i).some(x => x.k === 'b') && replan(P)) return;
    g.r = r; NAV.s = NAV.sg = 0; NAV.mt = now; navMap(); if (!(now - NAV.av < 9e4)) { NAV.av = now; toast('Refiz o caminho a partir de onde você está.'); }
  } else if (e.e === 'chegou') { buzz([200, 100, 200]); voz('Você chegou.'); finish('arrived'); }
  else if (e.e === 'ponto') { buzz([200, 100, 200]); voz('Você chegou ao ponto.'); anota('p', now, ponto(nx, nx.a), '', NAV.i + 1); E.aplica(NAV, e, now); depois(); }
  else if (e.e === 'entrou') {
    const h = NAV.I[e.i]; if (e.ja ? !e.R.some(x => aindaRoda(x.q.p)) : !legS(h).s.on) return; // a linha não está rodando: é outro carro pela mesma rua
    if (e.ja) {
      const { r, certo } = aDela(e, h), m = r.q.p.L.n;
      muda('entrou', JA(h, m, certo), 'Não estou nele', () => { if (r.q !== h) toLineLeg(h, m); E.aplica(NAV, Object.assign({}, e, { s: r.s }), now); Object.assign(NAV, { sai: null, eta0: null, e0t: 0 }); anota('e', now, certo ? m : '', ponto(NAV.I[NAV.i], NAV.I[NAV.i].a), NAV.i, 2); });
      if (NAV.I[NAV.i].sem) warn(`Você está no ${m}`, 'Onde você vai descer? Toque para escolher e receber o aviso.', [120], `Você está no ${m}. Diga no aplicativo onde vai descer.`); else { buzz([120]); voz(certo ? `Você já está no ${m}.` : 'Você já está no ônibus.'); }
      return;
    }
    const r = qual(h, e), m = r.q.p.L.n, A = ponto(r.q, r.q.a), d = NAV.din && NAV.din.i === e.i ? NAV.din : null; if (d) conferiu(true, queda());
    muda('entrou', d ? `O ${m} saiu com você às ${clk(now)}.` : `Pelo GPS, você entrou no ${m} às ${clk(e.t)}.`, 'Não entrei', () => { naoPerdeu(e.i, e.t); if (r.q !== h) toLineLeg(h, m); NAV.sai = null; E.aplica(NAV, Object.assign({}, e, { s: r.s }), now); anota('e', d ? d.t : e.t, m, A, NAV.i, d ? 0 : abre(r.q)); if (d) anota('s', now, m); });
    if (d) NAV.un.cf = 1; if (NAV.I[NAV.i].sem) warn(`Você está no ${m}`, 'Onde você vai descer? Toque para escolher e receber o aviso.', [120], `Você entrou no ${m}. Diga no aplicativo onde vai descer.`); else { buzz([120]); if (!d) voz(`Você entrou no ${m}.`); }
  } else if (e.e === 'saiu') { anota('s', e.t, n); saveNav(); } // tinha entrado com ele parado
  else if (e.e === 'engano') { const ja = NAV.ja; NAV.pi = null; desconta(NAV.un); NAV.H = NAV.H.filter(x => !(x.c === 'e' && x.i === NAV.i)); NAV.hv++; NAV.un = NAV.nt = null; E.aplica(NAV, e, now); toast(ja ? 'Você não estava no ônibus. Continuo com você até ele chegar.' : 'Você não saiu do ponto. Continuo esperando o ônibus com você.'); depois(); }
  else if (e.e === 'desceu') {
    if (!NAV.fired.a0 && !e.antes && !g.sem) warn('Confira se é aqui que você desce', nm, [700, 200, 700], 'Confira se é aqui que você desce. ' + nm); // o GPS sumiu bem na chegada
    const fora = e.over || e.antes;
    if (aindaVai()) { noFim(e.t, fora ? pertoDe(g.sem ? '' : nm) : nm, fora); return; }
    if (acaba() && !fora) { anota('d', e.t, n, nm); buzz([200, 100, 200]); voz('Você chegou.'); finish('arrived'); return; }
    muda('desceu', `Pelo GPS, você desceu do ${n} às ${clk(e.t)}.`, 'Ainda estou no ônibus', () => { anota('d', e.t, n, fora ? pertoDe(nm) : nm); if (fora) falta1(); E.aplica(NAV, e, now); });
    buzz([120]); if (!fora) voz(nx.k === 'b' ? `Agora espere o ${names(nx)[0]}.` : NAV.I[NAV.i + 1] ? 'Agora vá a pé até o próximo ponto.' : `Agora vá a pé ${G.ateAt(goalName())}.`);
    if (fora) refaz();
  } else if (e.e === 'seguiu') { const h = NAV.I[e.i]; NAV.H = NAV.H.filter(x => !(x.c === 'd' && x.i === e.i)); NAV.un = NAV.nt = null; NAV.fp = 0; E.aplica(NAV, e, now); if (e.antes) toast(`Você continua no ${h.p.L.n}. Sigo com você.`); if (e.antes || NAV.H.some(x => x.c === 'o' && x.i === e.i)) { depois(); return; } anota('o', now, h.p.L.n, ponto(h, h.b)); depois(); warn('Você passou do ponto', 'Desça no próximo', [900, 200, 900], 'Você passou do seu ponto. Desça no próximo.'); }
}
const pertoDe = nm => { const P = pos(), s = P && C.near(P.lat, P.lon, 1, 400)[0]; return s ? C.stopName(s.i) : nm; };
// a viagem acabava no ponto de descer, e ela desceu em outro: falta ir a pé até ele
function falta1() { const g = NAV.I[NAV.i], P = pos(), B = NAV.dest && NAV.dest.lat != null ? NAV.dest : C.stop(g.p.st[g.b]); if (P && !NAV.I[NAV.i + 1]) NAV.I.push({ k: 'w', to: { lat: B.lat, lon: B.lon, name: goalName() }, r: walk(P, B) }); }
// desceu antes ou depois do ponto: refaz o caminho a partir de onde está. Se o que vem agora fica perto, vai a pé; se não, procura outro ônibus
function refaz() {
  const P = pos(); if (!P || !NAV) return;
  const g = NAV.I[NAV.i], to = g.k === 'w' ? g.to : C.stop(g.p.st[g.a]), r = walk(P, to), { un, nt } = NAV;
  if (!(r.len > 700 && NAV.dest && NAV.dest.lat != null && replan(P, 'Refiz o caminho a partir de onde você desceu.'))) {
    if (g.k === 'w') g.r = r; else NAV.I.splice(NAV.i, 0, { k: 'w', to, r });
    enter(NAV.i);
  }
  NAV.un = un; NAV.nt = nt; navPaint(); // ainda dá para dizer que não desceu
}

// ---------- a pessoa diz em que etapa está ----------
// distância até um lugar, se o GPS tem certeza de que ela está longe dele
const longe = (A, m) => { const P = pos(), d = P && P.acc < 60 && !NAV.sim ? G.dist(P.lat, P.lon, A.lat, A.lon) : 0; return d > m ? d : 0; };
const confirma = (t, txt, bt, f) => { GO = { go: f }; modal(t, `<p class="pd">${txt}</p><div class="bs" style="flex-direction:column"><button class="btn p" type="button" data-act="close">Voltar</button><button class="btn" type="button" data-act="goAny">${bt}</button></div>`); };
function chegueiPonto() { // a pé até o ponto
  const g = NAV.I[NAV.i], d = longe(g.to, 200), f = () => { const nx = NAV.I[NAV.i + 1]; if (nx) anota('p', Date.now(), ponto(nx, nx.a), '', NAV.i + 1); enter(NAV.i + 1, 'wait', { hand: true }); };
  if (d) confirma('Você ainda está longe do ponto', `O GPS mostra você a ${fm(d)} ${g.to.id ? 'do ponto ' + g.to.id : 'dele'}.`, 'Já estou no ponto', f); else f();
}
function chegueiDescer() { // no ônibus, disse que chegou onde vai descer
  const g = NAV.I[NAV.i], nx = NAV.I[NAV.i + 1], B = C.stop(g.p.st[g.b]), d = NAV.fired.a0 ? 0 : longe(B, 350);
  const f = () => { if (!acaba() && nx.k === 'b') { const now = Date.now(); Object.assign(NAV.fired, { a0: 1, a1: 1, a2: 1 }); NAV.end = NAV.tA = now; NAV.sA = NAV.s; NAV.hv++; NAV.nt = null; buzz([120]); NAV.top = true; navPaint(); saveNav(); } else desci(true); };
  if (d) confirma('Ainda falta um pouco', `O GPS mostra você a ${fm(d)} ${G.ofAt(D.aqui(B.name))}.`, 'Já desci do ônibus', () => desci(true)); else f();
}
function desci(certo) {
  const g = NAV.I[NAV.i], B = C.stop(g.p.st[g.b]), d = certo === true || NAV.fired.a0 ? 0 : longe(B, 350);
  const f = () => {
    const lg = longe(B, 350); if (aindaVai()) { noFim(NAV.tA || Date.now(), lg ? pertoDe(g.sem ? '' : B.name) : B.name, lg); return; }
    if (acaba() && !lg) { anota('d', NAV.tA || Date.now(), g.p.L.n, B.name); finish('arrived'); return; }
    muda('', `Você desceu do ${g.p.L.n}.`, 'Desfazer', () => { anota('d', NAV.tA || Date.now(), g.p.L.n, lg ? pertoDe(B.name) : B.name); if (lg) falta1(); E.vai(NAV, NAV.i + 1, 'wait', { hand: true }); });
    if (lg) refaz(); // desceu antes do ponto
  };
  if (d && !g.sem) confirma('Você ainda não chegou', `O GPS mostra você a ${fm(d)} ${G.ofAt(D.aqui(B.name))}.`, 'Já desci do ônibus', f); else f();
}
// ---------- depois do ponto de descer ----------
// Quem começa pela tela da linha pode ter dito só o ponto, ou nem isso. dest.ponto: o destino é só o ponto. sem: ela não disse onde desce; no
// ônibus a conta usa o fim da linha (etapa.js), e as telas não dão hora nem aviso de descer. Com um lugar, o app e o link seguem com ela a pé
// até lá. Sem um lugar o app pergunta quando ela desce, e só segue mostrando a posição dela no link se ela responder
const semB = g => g.b == null || !!g.sem, temLugar = () => !!NAV.dest && !NAV.dest.ponto, ultBus = () => NAV.I.map(g => g.k).lastIndexOf('b'), lugDest = o => ({ lat: o.lat, lon: o.lon, name: o.name });
function acertaSem() { NAV.I.forEach((g, j) => { if (g.k !== 'b' || j < NAV.i) return; const nele = j === NAV.i && NAV.phase === 'ride'; if (nele && g.b == null) Object.assign(g, { b: g.p.st.length - 1, sem: 1 }); else if (!nele && g.sem) Object.assign(g, { b: null, sem: 0 }); }); }
// é o último ônibus da viagem, e o que vem depois do ponto de descer
const oFim = () => !NAV.I.slice(NAV.i + 1).some(g => g.k === 'b');
const depoisDaqui = nx => !nx || acaba() ? '' : nx.k === 'b' ? `. Depois, pegue o ${orList(names(nx))}` : NAV.I[NAV.i + 2] ? `. Depois, ande ${fm(nx.r.len)} até o ponto do ${orList(names(NAV.I[NAV.i + 2]))}` : `. Depois, ${fm(nx.r.len)} a pé ${G.ateAt(goalName())}`;
// ao descer, ainda falta saber para onde ela vai? Só pergunta se isso serve para alguém: quem está com o link, ou ela, com um lugar guardado por perto
function aindaVai() { const g = NAV.I[NAV.i]; if (g.k !== 'b' || temLugar() || !acaba()) return false; const B = C.stop(g.p.st[g.b]); return !!g.sem || !!S.share || S.lug.some(o => G.dist(B.lat, B.lon, o.lat, o.lon) < 2500); }
// em qual ponto da linha descer para ir a um lugar, e quanto se anda dali. dentro: ela já está no ônibus
const descePara = (p, de, dentro) => o => { const b = C.desceEm(p, de, o, dentro, walk); return b && { k: b.k, txt: `Desça ${G.inAt(D.aqui(C.stopName(p.st[b.k])))}${b.m < 60 ? ', em frente' : ` e ande uns ${fm(b.m)}`}` }; };
const daqui = l => o => { const m = G.dist(l[0], l[1], o.lat, o.lon) * C.DET, d = m > 1800 ? m : walk({ lat: l[0], lon: l[1] }, o).len; return { d, txt: d > 1800 ? `A ${fm(d)}. O app procura um ônibus daqui` : `Uns ${fm(d)} a pé, ${mn(d / C.WALK)}` }; };
// para onde ela vai: antes de descer, um lugar ou só o ponto; depois, só o lugar. f: o que fazer com a resposta dada; alem: um botão a mais
function rumo(f, alem) {
  const j = ultBus(), g = NAV.I[j], nele = j === NAV.i && NAV.phase === 'ride', P = pos();
  if (NAV.fp || j < NAV.i) { const B = C.stop(g.p.st[g.b]); chooseStop(null, 0, 'Para onde você vai?', (k, o) => { vaiA(o); if (f) f(); }, daqui(NAV.fp ? NAV.fl : P ? [P.lat, P.lon] : [B.lat, B.lon]), alem); return; }
  const k0 = nele ? g.p.s.findIndex(s => s > NAV.s + 60) : g.a + 1, de = k0 < 0 ? g.p.st.length - 1 : k0;
  chooseStop(g.p, de, 'Para onde você vai?', (k, o) => { desceNo(k, o); if (f) f(); }, descePara(g.p, de, nele), alem);
}
// ainda não desceu, e disse onde: no ponto k e, se for o caso, a pé até o lugar o
function desceNo(k, o) {
  const j = ultBus(), g = NAV.I[j], B = C.stop(g.p.st[k]);
  if (o) NAV.dest = lugDest(o); else if (!temLugar()) NAV.dest = Object.assign(lugDest(B), { ponto: 1 }); NAV.name = NAV.dest.name;
  const w = temLugar() && G.dist(B.lat, B.lon, NAV.dest.lat, NAV.dest.lon) > 15 ? { k: 'w', to: lugDest(NAV.dest), r: walk(B, NAV.dest) } : null;
  const poe = I => { const q = I[j]; if (!q || q.k !== 'b' || q.p !== g.p) return; Object.assign(q, { b: k, sem: 0 }); I.length = j + 1; if (w) I.push(Object.assign({}, w)); };
  poe(NAV.I); if (NAV.un) { poe(NAV.un.I); Object.assign(NAV.un, { dest: NAV.dest, name: NAV.name }); } // desfazer a etapa não desfaz a escolha
  if (j === NAV.i && NAV.phase === 'ride') Object.assign(NAV.fired, { a0: 0, a1: 0, a2: 0, over: 0 }); // os avisos valem para o ponto novo
  NAV.hv++; Object.assign(NAV, { eta: null, eta0: null, prev: {}, top: true }); askK(g.p, k); tickEta(); navMap(); navPaint(); saveNav();
}
// Desceu no último ponto que disse, e o app não sabe se ela ainda vai a algum lugar: pergunta. Até ela responder, o link diz que ela desceu e
// mostra o lugar em que desceu, sem seguir a posição dela; sem resposta, a viagem acaba. fora: não era o ponto que ela tinha dito
function noFim(t, nm, fora) {
  const g = NAV.I[NAV.i], P = pos(), B = C.stop(g.p.st[g.b]), tt = fora || g.sem ? `Você desceu do ${g.p.L.n}` : 'Você chegou ao ponto final'; if (dlg.open) dlg.close();
  muda('desceu', '', '', () => { anota('d', t, g.p.L.n, nm); Object.assign(NAV.fired, { a0: 1, a1: 1, a2: 1 }); NAV.end = Date.now(); Object.assign(NAV, { fp: Date.now(), ff: fora || g.sem ? 1 : 0, fl: P ? [P.lat, P.lon] : [B.lat, B.lon], volta: { i: NAV.i, t: Date.now(), s: fora || g.sem ? NAV.s : null } }); });
  warn(tt, 'Vai a pé para algum lugar? Toque para escolher.', [200, 100, 200], tt + '.');
}
function esperaRumo(now) {
  const q = E.segue(NAV, now); if (q) { acontece(q, now); return; } // não tinha descido: o ônibus seguiu com ela
  const P = pos(), o = P && P.acc < 60 && S.lug.find(q => G.dist(P.lat, P.lon, q.lat, q.lon) < 45); if (o) { NAV.name = o.name; NAV.fp = 0; } // chegou agora a um dos lugares dela
  if (o || now - NAV.fp > (S.share ? 6e5 : 18e4)) { buzz([200, 100, 200]); finish('arrived'); return; }
  if (!document.hidden) navDraw(); navPaint();
}
function fimHTML() {
  const f = daqui(NAV.fl), R = S.lug.map((o, i) => ({ o, i, x: f(o) })).filter(y => y.x.d < 8000).sort((a, b) => a.x.d - b.x.d).slice(0, 4), r = (act, i, c, a, b) => `<button class="row" type="button" data-act="${act}" data-i="${i}"><span class="q">${ic(c)}</span><span class="t"><span class="nm">${esc(a)}</span><span class="s">${esc(b)}</span></span>${ic('chev')}</button>`;
  return R.map(({ o, i, x }) => r('vaiA', i, lugIc(o.name), o.name, x.txt)).join('') + r('rumo', '', 'pin', R.length ? 'Outro lugar' : 'Escolher o lugar', 'Digite a rua, o setor ou o nome') + `<div class="bs" style="padding-top:14px">${btn('fim', 'Não, já cheguei', 1)}${btn('undo', 'Ainda estou no ônibus')}</div><p class="pd sm mut" style="padding-top:0">${S.share ? 'Quem tem o link vê onde você desceu. Sem resposta, a viagem acaba sozinha em 10 minutos.' : 'Sem resposta, a viagem acaba sozinha em 3 minutos.'}</p>`;
}
// segue até o lugar, de onde ela está: a pé ou, se for longe, com outro ônibus
function vaiA(o) {
  if (dlg.open) dlg.close(); const P = pos(), g = NAV.I[NAV.i], l = P ? [P.lat, P.lon] : NAV.fp ? NAV.fl : G.pointAt(g.k === 'w' ? g.r.m : C.geom(g.p), NAV.s), de = { lat: l[0], lon: l[1] }, to = lugDest(o), r = walk(de, to), { dest, name, eta0 } = NAV;
  if (r.len > 1800) {
    Object.assign(NAV, { dest: to, name: to.name, eta0: null }); if (replan(de, `Refiz o caminho ${G.ateAt(to.name)}.`)) return; Object.assign(NAV, { dest, name, eta0 });
    if (r.len > 4000) { toast(`Não achei ônibus daqui ${G.toAt(to.name)} agora.`); return; } // sem ônibus, a pé só o que dá para andar
  }
  const j = g.k === 'w' ? NAV.i : NAV.i + 1;
  muda('', `Agora, a pé ${G.ateAt(to.name)}.`, 'Trocar', () => { NAV.I = NAV.I.slice(0, j).concat({ k: 'w', to, r }); Object.assign(NAV, { dest: to, name: to.name, fp: 0, eta0: null }); NAV.hv++; E.vai(NAV, j, 'walk', { hand: true }); });
}
// o que falta ela dizer, em uma linha da tela da viagem
function rumoHTML() {
  const j = ultBus(); if (j < 0 || temLugar()) return ''; const sem = j >= NAV.i && semB(NAV.I[j]);
  return `<button class="row rumo" type="button" data-act="rumo"><span class="q">${ic('pin')}</span><span class="t"><span class="nm">${sem ? 'Onde você vai descer?' : 'Vai a pé para algum lugar depois?'}</span><span class="s">${sem ? 'Diga o lugar ou o ponto, e o app avisa a hora de descer' : `O app${S.share ? ' e o link seguem' : ' segue'} com você até lá`}</span></span>${ic('chev')}</button>`;
}
// está dando passos agora? Sem o sensor, vale a velocidade
function andando() { const now = Date.now(), p = E.passos(NAV, now, 5000), v = p == null && E.vel(NAV, now, 9000); return NAV.sim || (p == null ? !!v && v.v > .5 : p > .3); }

// o ônibus de que se trata agora: o que pode ter acabado de sair ou, sem ele, o próximo
const alvo = () => [NAV.mi, NAV.tg].find(o => o && o.i === NAV.i) || null;
// a hora dele como está no alto da tela: a RMTC manda minutos inteiros, que vão e voltam
const horaDe = o => NAV.bus && NAV.bus.at && NAV.bus.i === o.i && Math.abs(NAV.bus.at - o.at) < 9e4 ? NAV.bus.at : o.at;
// perdeu o ônibus: a conta passa para o seguinte
function perdi() {
  const g = NAV.I[NAV.i], o = alvo(), now = Date.now(), at = o && o.at < now + 9e5 ? o.at : now, h = o && horaDe(o);
  dlg.open && dlg.close(); naoEra(); NAV.skip = { i: NAV.i, at: at + 15e4 }; NAV.tg = NAV.mi = null; anota('x', now, o ? o.n : g.p.L.n, o && at === o.at ? Math.round(h / 1000) : null); NAV.eta = null; tickEta(); navPaint(); saveNav();
  toast(NAV.tg ? `O próximo passa às ${clk(NAV.tg.at)}.` : 'A RMTC ainda não mostra o próximo.');
}
function etapasModal() {
  const R = []; NAV.I.forEach((g, i) => {
    const nx = NAV.I[i + 1];
    if (g.k === 'w') R.push([i, 'walk', 'walk', nx ? 'A pé até o ponto do ' + orList(names(nx)) : 'A pé até o destino', g.to.name || '']);
    else { R.push([i, 'wait', 'clock', 'No ponto, esperando o ' + orList(names(g)), D.onde(ponto(g, g.a))]); R.push([i, 'ride', 'bus', 'Dentro do ' + g.p.L.n, semB(g) ? 'Letreiro ' + g.p.dest : 'A' + G.ateAt(D.aqui(ponto(g, g.b))).slice(1)]); }
  });
  modal('Em que parte você está?', R.map(([i, ph, c, a, b]) => { const eu = i === NAV.i && ph === NAV.phase; return `<button class="row" type="button" data-act="jump" data-i="${i}" data-ph="${ph}"${eu ? ' aria-current="step"' : ''}>${ic(c)}<span class="t"><span class="nm">${esc(a)}</span><span class="s">${esc(b)}</span></span>${eu ? `<span class="e" style="color:var(--ok);font-weight:700">Agora</span>` : ''}</button>`; }).join('') + `<div class="bs" style="padding-top:12px">${NAV.dest ? `<button class="btn" type="button" data-act="other">${ic('bus')}Refazer o caminho daqui</button>` : ''}</div>`);
}
function pula(i, ph) {
  dlg.close(); if (!NAV || !NAV.I[i] || (i === NAV.i && ph === NAV.phase)) return;
  const w = { walk: 0, wait: 1, ride: 2 }, O = { p: 1, x: 1, e: 2, s: 2, o: 3, d: 3 }, alvo = i * 4 + w[ph], g = NAV.I[i], now = Date.now();
  muda('', 'Etapa trocada.', 'Desfazer', () => {
    // o diário fica só com o que vem antes da etapa escolhida
    NAV.H = NAV.H.filter(h => h.i < 0 || !O[h.c] || h.i * 4 + O[h.c] <= alvo);
    for (let j = 0; j < i; j++) { const b = NAV.I[j]; if (b.k === 'b' && NAV.H.some(h => h.c === 'e' && h.i === j) && !NAV.H.some(h => h.c === 'd' && h.i === j)) anota('d', now, b.p.L.n, semB(b) ? '' : ponto(b, b.b), j); }
    if (ph === 'ride' && !NAV.H.some(h => h.c === 'e' && h.i === i)) anota('e', now, g.p.L.n, ponto(g, g.a), i);
    NAV.sai = null; NAV.fp = 0; E.vai(NAV, i, ph, { hand: true });
  });
}

// ---------- a conta da chegada ----------
// previsões do ônibus de agora ou do próximo, do ponto de descer e das outras linhas que servem
function askLegs() {
  let n = 0; if (NAV.fp) return;
  for (let i = NAV.i; i < NAV.I.length && n < 2; i++) { const g = NAV.I[i]; if (g.k !== 'b') continue; n++; if (!(i === NAV.i && NAV.phase === 'ride' && !NAV.pk)) { askK(g.p, g.a); (g.tw || []).forEach(q => askK(q.p, q.a)); } if (g.b != null && !g.sem) askK(g.p, g.b); }
}
// ritmo desta viagem: quanto o trânsito de agora está mais lento (ou mais rápido) que a média
function pace(g) {
  const b = NAV.b0; if (!b || NAV.sim || g.b == null) return 1;
  const el = (Date.now() - b.t) / 6e4, est = C.rideFrom(g.p, b.s, g.b) - C.rideFrom(g.p, NAV.s, g.b);
  // .3: com viagens de verdade, descontar o ritmo inteiro errava mais do que não descontar nada (README, "Os pontos invisíveis")
  return el < 3 || est < 2 ? 1 : 1 + .3 * (Math.min(2.2, Math.max(.6, el / est)) - 1) * Math.min(1, est / 10);
}
// ---------- os pontos invisíveis (pontos.js) ----------
// durante a viagem, quanto tempo o ônibus dela leva de um ao outro. Só vale com o GPS mostrando ela na rua dele
function mede() {
  if (NAV.phase !== 'ride' || NAV.sim || NAV.fired.a0 || NAV.est || NAV.out || NAV.pk || NAV.d > 45 || NAV.mt === NAV.pm) return;
  NAV.pm = NAV.mt; NAV.pi = NAV.pi || Object.assign(PI.nova(), { i: NAV.i }); PI.passa(NAV.pi, NAV.I[NAV.i].p, NAV.s, NAV.mt);
}
// saiu do ônibus: o que ele mediu passa a valer na próxima viagem
function colhe() { const R = NAV.pi; NAV.pi = null; if (R && PI.guarda(R)) store.set('pi', PI.tudo()); }
// entrou e o ônibus ainda não saiu: falta a hora da saída
const faltaSair = () => NAV.pk && NAV.sai && NAV.sai > Date.now() ? (NAV.sai - Date.now()) / 6e4 : 0;
const rideLeft = g => NAV.fired.a0 ? 0 : faltaSair() + C.rideFrom(g.p, NAV.s, g.b) * pace(g);
// minutos até cada etapa que falta, com o que se sabe agora. t: até o fim (null: não dá para saber); P: [entra, sai] de cada
// parte; b: o ônibus que ela vai pegar agora
function conta() {
  const P = {}, now = Date.now(); let t = 0, ok = true, b = null;
  for (let i = NAV.i; i < NAV.I.length && ok; i++) {
    const g = NAV.I[i], c = i === NAV.i, t0 = t;
    if (g.k === 'w') { t += Math.max(0, g.r.len - (c ? NAV.s : 0)) / C.WALK; P[i] = [t0, t]; continue; }
    if (c && NAV.phase === 'ride') { if (NAV.fp || semB(g)) { ok = false; break; } t += rideLeft(g); P[i] = [null, t]; continue; }
    if (c && NAV.far) t = NAV.far * C.DET / C.WALK; // tem de voltar para o ponto
    if (i && !c && NAV.I[i - 1].k === 'b') t += .5; // descer de um e chegar ao outro
    const t1 = Math.max(t, NAV.skip && NAV.skip.i === i ? (NAV.skip.at - now) / 6e4 : 0), w = waitT(g.p, g.a, t1, g.b, g.tw);
    if (!b) b = { i, at: w.at == null ? null : now + w.at * 6e4, live: !!w.live, n: (w.p || g.p).L.n, none: !!w.none };
    if (w.t == null) { ok = false; break; } // sem ônibus rodando não há hora de chegada
    t = t1 + w.t; P[i] = [t, null]; if (g.b == null) { ok = false; break; }
    t += rideT(g.p, g.a, g.b).t; P[i][1] = t;
  }
  return { t: ok ? t : null, P, b };
}
// Acompanha o ônibus com que a conta vinha contando. Quando a previsão passa para um mais tarde, o de antes ficou para trás.
// Devolve true enquanto ele está passando e ainda não dá para saber se ela entrou: até lá a hora de chegada não muda
function ficou(b, now) {
  const o = NAV.tg, wt = NAV.phase === 'wait' && !NAV.sim;
  if (!b) { NAV.tg = NAV.mi = null; return false; }
  if (!o || o.i !== b.i) { NAV.mi = null; NAV.tg = b.at == null ? null : { i: b.i, at: b.at, n: b.n }; return false; }
  if (b.at == null ? b.none : b.at - o.at > 24e4) { if (!NAV.mi) NAV.mi = { i: o.i, at: o.at, n: o.n }; } else if (NAV.mi && b.at != null && b.at < NAV.mi.at + 18e4) NAV.mi = null;
  if (b.at != null) NAV.tg = { i: b.i, at: b.at, n: b.n };
  const m = NAV.mi; if (!m) return false;
  if (!wt) { if (now < m.at + 4e4 || b.i > NAV.i + 1) return false; } // ainda pode voltar a dar tempo
  else {
    const g = NAV.I[NAV.i], A = C.stop(g.p.st[g.a]), P = pos(), d = P ? G.dist(P.lat, P.lon, A.lat, A.lon) : 1e9;
    if (now < m.at + 1e5) return true;
    if (d > (E.term(A.i) ? 170 : 90) + (P ? P.acc * .5 : 0) && now < m.at + 3e5) return true; // sem GPS ou saindo do ponto: deve ter entrado
    if (!P) return false; // sem GPS não dá para saber: a tela pergunta
    if (NAV.din ? now < m.at + 36e4 : now < m.at + 24e4 && comeca(g) && !foraDaFaixa(now)) { if (!m.q && !NAV.din) { m.q = 1; NAV.per = m; } return true; } // onde a linha começa, ele pode estar atrasado com a pessoa já dentro
  }
  NAV.mi = null; if (wt) naoEra(); anota('x', now, m.n, Math.round(m.at / 1000), m.i); NAV.say = m; saveNav(); return false;
}
// a hora de chegada só muda quando a diferença passa de 1 minuto: é a mesma que vai no link
function tickEta() {
  const now = Date.now(), c = conta(), e = c.t == null ? null : now + c.t * 6e4, z = NAV.I.length - 1, h = c.b && NAV.I[c.b.i];
  if (h) for (const q of [h].concat(h.tw || [])) { const x = eta(q.p, q.a), m = x && x.mins && x.mins.find(y => !y.ap); if (m && m.min < 3) NAV.vez[q.p.L.n] = now + m.min * 6e4; }
  if (NAV.pk && NAV.phase === 'ride') { const g = NAV.I[NAV.i], x = eta(g.p, g.a), m = x && x.mins && x.mins[0]; const s1 = m && now + m.min * 6e4, df = Math.abs(s1 - NAV.sai); if (m && (!NAV.sai || (df >= 9e4 && df < 36e4))) NAV.sai = s1; }
  const b = c.b, o = NAV.bus, passando = ficou(b, now);
  if (b && b.at && o && o.i === b.i && o.at && Math.abs(b.at - o.at) < 9e4) b.at = o.at; // a RMTC manda minutos inteiros, que vão e voltam
  if (passando && NAV.eta) { NAV.bus = { i: NAV.mi.i, at: NAV.mi.at, n: NAV.mi.n, live: true }; return; } // está passando agora
  NAV.bus = b;
  if (e == null || NAV.eta == null || Math.abs(e - NAV.eta) >= 6e4) NAV.eta = e;
  const P = {}; for (const i in c.P) P[i] = c.P[i].map((v, k) => { if (v == null) return null; const a = now + v * 6e4, o = (NAV.prev[i] || [])[k]; return o != null && Math.abs(a - o) < 6e4 ? o : a; });
  if (P[z] && NAV.eta) P[z][1] = NAV.eta; NAV.prev = P;
  // a hora do começo, com que o link compara: vale depois que a RMTC respondeu, ou em 1 minuto sem resposta. A tirada da tabela segundos antes faria a viagem parecer atrasada
  if (NAV.eta0) NAV.e0t = 0; else if (NAV.eta) { NAV.e0t = NAV.e0t || now; if (!b || b.live || b.none || now - NAV.e0t > 6e4) NAV.eta0 = NAV.eta; }
}
// conta que o ônibus esperado foi embora, já com a nova hora de chegada
function dizFicou() {
  const m = NAV.say, b = NAV.bus, q = NAV.per, nx = NAV.tg; NAV.say = NAV.per = null;
  if (q) warn(`O ${q.n} das ${clk(q.at)} já saiu?`, `Se você está nele, toque em “Entrei no ${q.n}”.${nx && nx.at > q.at + 18e4 ? ` Se perdeu, o próximo sai às ${clk(nx.at)}.` : ''}`, [200, 100, 200], `O ${q.n} já saiu? Se você está nele, avise no aplicativo.`);
  if (!m) return;
  const p = b && b.at ? `O próximo passa às ${clk(b.at)}.${NAV.eta ? ` Você chega às ${clk(NAV.eta)}.` : ''}` : 'A RMTC ainda não mostra o próximo.';
  warn(`Você perdeu o ${m.n} das ${clk(m.at)}`, p, [200, 100, 200], `Você perdeu o ${m.n}. ${p}`); toast(`Você perdeu o ${m.n} das ${clk(m.at)}. ${p}`);
}
// ele costuma esperar aqui de portas abertas: é onde a linha começa, ou um terminal
const comeca = g => C.paradas(g.p)[g.a] === C.paradas(g.p)[0], abre = g => comeca(g) || E.term(g.p.st[g.a]);
// o ônibus já pode estar parado na plataforma, e nada no celular mostra se a pessoa sentou nele ou está em pé ao lado: aí as telas
// não dizem que ela está fora, e a notificação pergunta. Quem está longe da faixa do ônibus, passando do erro do GPS, está fora com certeza
const foraDaFaixa = now => { const y = E.faixa(NAV, NAV.I[NAV.i], now); return !!y && y.d > y.folga && y; };
function talvez(now) { const g = NAV.I[NAV.i], b = NAV.bus; return NAV.phase === 'wait' && !NAV.far && !!b && b.i === NAV.i && !!b.at && abre(g) && b.at - now < (comeca(g) ? 6e5 : 18e4) && !foraDaFaixa(now); }
// está chegando, ou vai sair: avisa uma vez por ônibus
function dizVem(now) {
  const b = NAV.bus; if (NAV.phase !== 'wait' || NAV.din || !b || b.i !== NAV.i || !b.live || !b.at || b.at - now > (comeca(NAV.I[NAV.i]) ? 24e4 : 15e4) || (NAV.vem && Math.abs(b.at - NAV.vem) < 36e4)) return;
  NAV.vem = b.at; const g = NAV.I[NAV.i], m = Math.max(1, Math.round((b.at - now) / 6e4));
  const pf = E.term(g.p.st[g.a]) ? G.inAt(ponto(g, g.a).split(' - ')[1] || D.aqui(ponto(g, g.a))) : '';
  const lg = abre(g) && foraDaFaixa(now);
  if (lg) warn(`O ${b.n} ${comeca(g) ? 'sai' : 'passa'} em ${m} min`, `Vá ${pf ? 'para ' + pf.replace(/^na /, 'a ').replace(/^no /, 'o ') : 'para o ponto'}: você está a ${fm(lg.d)}.`, [150, 80, 150], `O ${b.n} ${comeca(g) ? 'sai' : 'passa'} em ${m} ${m === 1 ? 'minuto' : 'minutos'}.`);
  else if (comeca(g)) warn(`O ${b.n} sai em ${m} min`, `${pf ? pf[0].toUpperCase() + pf.slice(1) + '. ' : ''}Já entrou nele? Toque em “Entrei no ${b.n}”.`, [150, 80, 150], `O ${b.n} sai em ${m} ${m === 1 ? 'minuto' : 'minutos'}.`);
  else warn(`O ${b.n} está chegando`, `Passa em ${m} min${pf ? ' ' + pf : ''}`, [150, 80, 150], `O ${b.n} está chegando.`);
}

// ---------- entrou no ônibus parado? ----------
// No app do celular (1.8.1 em diante). Enquanto a pessoa espera onde o ônibus costuma ficar parado, sinal.js e lugar.js comparam os sinais
// que o metal tampa e calculam de que lado da borda da plataforma ela está. É um palpite, e as telas dizem "parece": a conta da chegada
// não muda por causa dele, um toque corrige, e a certeza vem quando o ônibus anda. ESP: a espera de agora, { j: parte da viagem, Z }
const SN = window.LCM; let ESP = null;
function espreita(now) {
  let j = -1; if (SN && NATIVE && NATIVE.sinais && !NAV.sim) {
    const g = NAV.I[NAV.i], nx = NAV.I[NAV.i + 1]; if (NAV.phase === 'wait' && abre(g)) j = NAV.i;
    else if (NAV.phase === 'walk' && nx && nx.k === 'b' && abre(nx) && g.r.m.len - NAV.s < 150) j = NAV.i + 1; // o que se mede chegando já serve de comparação
  }
  if (j >= 0 && ESP && ESP.j === j) { if (now - ESP.Z.at > 9000 && now - ESP.ped > 9000) { ESP.ped = now; NATIVE.sinais(true); } return; }
  if (j < 0) { if (ESP) { ESP = null; NATIVE.sinais(false); } return; }
  const g = NAV.I[j], a = C.stop(g.p.st[g.a]), so = !(g.tw || []).some(q => q.p.st[q.a] !== g.p.st[g.a]); // linhas em plataformas diferentes: não há uma borda só
  ESP = { j, ped: now, wt: now - 1500, gt: 0, Z: SN.vigia(LU, so ? LU.borda(a.id, a.lat, a.lon) : null, folga()) }; NATIVE.sinais(true);
}
window.lcSin = (t, giros, bolso, campo, rumo, txt) => { const Z = NAV && ESP ? ESP.Z : MED && MED.Z; if (Z) SN.le(Z, Date.now(), giros, bolso, campo, rumo, txt); };
// os passos e as posições que chegaram desde a última vez. q: { wt, gt }, até onde a conta já viu; N: { mov, F }
function entrega(Z, q, N, now, rola) {
  const W = N.mov ? N.mov.W.filter(w => w[0] > q.wt) : [];
  if (W.length) { W.forEach(w => SN.andou(Z, w[0], w[1], rola)); q.wt = W[W.length - 1][0]; } else if (now - q.wt > 6000) SN.andou(Z, now, 0, rola);
  for (const f of N.F) if (f.t > q.gt) { q.gt = f.t; SN.gps(Z, f.t, f.lat, f.lon, f.acc, f.de); }
}
function parece(now) { // uma vez por segundo
  espreita(now); if (!ESP) return; const Z = ESP.Z, M = NAV.mov;
  // quem não dá passos que o sensor sinta (cadeira de rodas, celular na bolsa): vale a posição, andando na velocidade de gente
  const v = M && M.anda === 1 ? null : E.vel(NAV, now, 9000), rola = !!v && v.v > .45 && v.v < 2.6;
  entrega(Z, ESP, NAV, now, rola);
  const g = NAV.I[NAV.i], b = NAV.bus, pode = NAV.phase === 'wait' && !NAV.far && !!b && b.i === NAV.i && !!b.at && b.at - now < (comeca(g) ? 72e4 : 24e4) && !foraDaFaixa(now), r = SN.olha(Z, now, { falta: b && b.at ? Math.max(0, (b.at - now) / 6e4) : null, pode, no: NAV.phase === 'wait' && !NAV.far });
  if (r === 'dentro') { NAV.din = { i: NAV.i, t: Math.min(now, Z.S.din.t + 4000), n: b.n }; buzz([120]); if (S.aviso === 'voz') speak(`Parece que você entrou no ${b.n}.`); NAV.top = true; NAV.hv++; navMap(); }
  else if (r === 'fora' && NAV.din) { toast(`Parece que você saiu do ${NAV.din.n}. Continuo esperando com você.`); NAV.din = null; NAV.hv++; navMap(); }
}
// onde ela está na plataforma, sem a parte do erro do GPS que a conta de lugar.js descobriu: é o que o mapa e o link mostram.
// null quando não há conta ou quando o GPS diz que ela está em outro lugar do terminal
function noTerminal() {
  const c = NAV.phase === 'wait' && ESP && ESP.j === NAV.i && ESP.Z.p, P = c && pos(), b = c && ESP.Z.b; if (!P) return null;
  const q = LU.ll(b, NAV.din ? Math.min(c.u, -1.2) : Math.max(c.u, .6), Math.max(b.de, Math.min(b.ate, c.v))); return NAV.din || G.dist(P.lat, P.lon, q[0], q[1]) < Math.max(12, P.acc * 2) ? q : null;
}
// o que o app já acertou e errou neste celular. Errando muito, ele passa a exigir mais ou se cala
const feito = () => store.get('sinal', { ok: 0, err: 0, q: [] });
function conferiu(ok, q) { const f = feito(); if (ok != null) f[ok ? 'ok' : 'err']++; if (q != null) f.q = f.q.concat(Math.round(q)).slice(-8); store.set('sinal', f); }
const folga = () => { const f = feito(), n = f.ok + f.err; return f.err >= 3 && f.err / n > .5 ? 99 : f.err >= 2 && f.err / n > .25 ? 1.2 : 0; };
const feitoTxt = () => { const f = feito(), n = f.ok + f.err; return (n ? ` Neste celular, acertou ${f.ok} de ${n} ${n === 1 ? 'vez' : 'vezes'}.` : '') + (f.q.length ? ` Quanto os sinais caíram nas últimas entradas: ${f.q.join(', ')} dB.` : ''); };
const queda = () => { const s = ESP && ESP.Z.S; return s && s.r && Date.now() - s.et < 9e4 ? s.r.M : null; }; // quanto os sinais caíram na última medida
const desconta = u => { if (!u || !u.cf) return; const f = feito(); f.ok = Math.max(0, f.ok - 1); f.err++; store.set('sinal', f); }; // a pessoa desfez o que tinha contado como acerto
function naoEra() { if (!NAV.din) return; NAV.din = null; NAV.hv++; navMap(); if (ESP) SN.nega(ESP.Z, Date.now()); conferiu(false); }
function naoEntrei() { naoEra(); NAV.eta = null; tickEta(); navPaint(); saveNav(); toast('Certo. Continuo esperando com você.'); }

// Teste no terminal (Ajustes): meio minuto na plataforma, meio minuto dentro do ônibus parado, com as mesmas contas da viagem. O app diz
// se perceberia a entrada e quanto cada valor mudou. É assim que se sabe se a ideia funciona em um ônibus de verdade
let MED = null;
const MEIO = 32, pl = (n, t) => `${n} ${t}${n === 1 ? '' : 's'}`;
function medir() {
  const now = Date.now(); MED = { Z: SN.vigia(LU, null, 0), N: { F: [], phase: 'wait', mov: null }, f: 0, t: 0, ped: 0, wt: now, gt: 0, ini: now, B: [], n: {} };
  const liga = () => { if (!MED) return; try { NATIVE.trip('Teste dos sinais', 'Ligado enquanto a janela do teste estiver aberta.', false); NATIVE.locStart(); } catch (e) { /* sem o serviço não há o que medir */ } };
  if (navigator.geolocation) navigator.geolocation.getCurrentPosition(liga, liga, { timeout: 8000, maximumAge: 6e4 }); else liga(); // pede a permissão, se ainda não tem
  keepAwake(true); medeTela(now);
}
// a plataforma onde ela está, pelas últimas posições: a borda mais perto, se houver uma desenhada ali
function qualBorda(F) {
  const P = F.filter(f => f.de !== 'network' && f.acc <= 30).slice(-6); if (!P.length) return null; const la = P.reduce((s, f) => s + f.lat, 0) / P.length, lo = P.reduce((s, f) => s + f.lon, 0) / P.length;
  return LU.bordas().filter(b => b.ok).map(b => Object.assign(LU.borda(b.ids[0], la, lo), { t: b.t })).filter(b => b.d < b.W + 15).sort((a, b) => a.d - b.d)[0] || null;
}
const medeF = f => { const m = MED; m.f = f; m.t = Date.now(); if (f === 1) { const b = qualBorda(m.N.F); m.Z = SN.vigia(LU, b, 0); m.gt = m.t - 6000; m.Z.at = m.t; } medeTela(m.t); };
// a que distância da borda ela estava no meio minuto que acabou: pelo GPS puro e pela conta que desconta o erro
function medeLugar(m) {
  const b = m.Z.b, p = m.Z.p; if (!b) return null; const U = m.N.F.filter(f => f.t > m.t && f.de === m.Z.de).map(f => LU.uv(b, f.lat, f.lon)[0]).sort((x, y) => x - y);
  return { n: `${b.t}, ${b.n}`, gps: U.length ? U[U.length >> 1] : null, u: p && p.u, p: p && p.p, acc: Math.round((m.N.F[m.N.F.length - 1] || {}).acc || 0), de: m.Z.de };
}
function medeTick(now) {
  const m = MED; if (!m) return; if (!dlg.open) { medeFim(); return; }
  if (now - m.Z.at > 5000 && now - m.ped > 3000) { m.ped = now; NATIVE.sinais(true); }
  entrega(m.Z, m, m.N, now, false); if (m.f) SN.olha(m.Z, now, { falta: null, pode: true });
  if ((m.f === 1 || m.f === 3) && now - m.t >= MEIO * 1000) {
    const X = m.Z.S.R.filter(x => x.t > m.t && x.t <= m.t + MEIO * 1000 + 1500), g = medeLugar(m);
    if (m.f === 1) { m.B = X; m.g0 = g; } else { m.g1 = g; m.r = SN.mede(m.Z.S, [X], m.B); if (m.r) conferiu(null, m.r.M); }
    m.f++; buzz([200]);
  }
  medeTela(now);
}
function medeTela(now) {
  const m = MED, R = m.Z.S.R, l = R[R.length - 1], tem = now - m.Z.at < 6000 && now - m.ini > 1000, c = {}; if (l && now - l.t < 6000) for (const k of l.k.keys()) c[k[0]] = (c[k[0]] || 0) + 1;
  for (const k of 'saw') m.n[k] = k === 's' ? c.s || 0 : Math.max(m.n[k] || 0, c[k] || 0); // antenas e redes não vêm em toda leitura
  const V = [[m.n.s, 'satélite'], [m.n.a, 'antena'], [m.n.w, 'rede Wi-Fi']].filter(v => v[0]).map(v => v[1] === 'rede Wi-Fi' ? `${v[0]} ${v[0] > 1 ? 'redes' : 'rede'} Wi-Fi` : pl(...v)), vendo = tem && V.length ? `Recebendo ${V.length > 1 ? V.slice(0, -1).join(', ') + ' e ' : ''}${V[V.length - 1]}.` : now - m.ini < 12000 ? 'Ligando os sensores…' : 'O celular não está mandando os sinais. Veja se a localização está ligada e se o Linha ✓ pode usar a localização precisa.';
  const botao = (act, t) => `<p class="pd sm mut" id="mv" style="padding-top:0"></p><div class="bs"><button class="btn p" id="mb" type="button" data-act="${act}">${t}</button></div>`, conta = '<p class="pd"><b id="mc" style="font-size:26px"></b> segundos</p>', p = (t, o) => `<p class="pd"${o ? ' style="padding-top:0"' : ''}>${t}</p>`;
  if (m.h !== m.f) { // cada parte é desenhada uma vez; o que muda a cada segundo é só o texto, para o toque no botão não se perder
    m.h = m.f; modal('Teste no terminal', m.f === 0 ? p('Faça isto em um terminal, com o ônibus parado na plataforma e a porta aberta.') + p('Primeiro, fique em pé na plataforma, perto da porta, com o celular na mão.', 1) + botao('medFora', 'Estou na plataforma')
      : m.f === 1 ? p('Medindo do lado de fora. Pode virar o corpo de um lado para o outro.') + conta
        : m.f === 2 ? p('Pronto. Agora entre no ônibus, com o celular na mão do mesmo jeito, sente ou fique parado e toque no botão.') + botao('medDentro', 'Estou dentro do ônibus')
          : m.f === 3 ? p('Medindo do lado de dentro.') + conta : medeFimHTML(m));
  }
  const T = (q, t) => { const e = $(q); if (e && e.textContent !== t) e.textContent = t; }; T('#mc', String(Math.max(0, MEIO - Math.round((now - m.t) / 1000)))); T('#mv', vendo); const b = $('#mb'); if (b) b.disabled = !tem;
}
function medeFimHTML(m) {
  const r = m.r, a = m.g0, z = m.g1, D1 = v => Math.round(v), n1 = v => v == null ? '?' : v.toFixed(1).replace('.', ','), N1 = { s: 'Satélites', a: 'Antenas', w: 'Redes Wi-Fi' }, K = ['s', 'a', 'w'].filter(c => r && r.X[c]), linha = (x, y) => `<tr><td>${x}</td><td>${y}</td></tr>`;
  const denovo = '<button class="btn" type="button" data-act="medir">Fazer de novo</button>';
  if (!r) return `<p class="pd">O celular não mandou sinais suficientes. Tente de novo em um lugar mais aberto do terminal.</p><div class="bs">${denovo}</div>`;
  // a mesma nota da viagem, como se o ônibus fosse sair em 2 minutos
  const nt = SN.nota(r, z && z.p, 2), viu = nt >= SN.LIM && r.n >= 4 && !!(r.X.a || r.X.s), dz = viu ? 'Nesse ônibus, o app perceberia sozinho que você entrou.' : nt >= SN.LIM - 1.2 ? 'Quase. O app ficaria na dúvida e esperaria o ônibus andar ou o botão Entrei.' : 'O app não perceberia. Aqui vale o botão Entrei, ou o GPS quando o ônibus sair.';
  const passou = !z ? 'sem desenho aqui' : z.p == null ? 'sem GPS' : z.p > .7 ? 'lado do ônibus' : z.p < .3 ? 'lado do embarque' : 'em dúvida', m2 = g => `GPS ${n1(g.gps)} m, conta ${n1(g.u)} m`;
  m.txt = `Teste do Linha ✓ ${NATIVE.version ? NATIVE.version().split(' ')[0] : ''}: ${viu ? 'percebeu' : nt >= SN.LIM - 1.2 ? 'quase' : 'não percebeu'} (nota ${n1(nt)}). Metal ${n1(r.M)}, virada ${n1(r.V)}, ${K.map(c => `${N1[c].toLowerCase()} ${n1(r.X[c].d)} (${r.X[c].n})`).join(', ')}${r.campo == null ? '' : `, campo ${n1(r.campo)}`}. ${a && z ? `Terminal ${a.n}: fora, ${m2(a)}; dentro, ${m2(z)} (${Math.round((z.p || 0) * 100)}%, erro ${z.acc} m, ${z.de}).` : 'Sem plataforma desenhada perto.'}`;
  return `<p class="pd"><b>${dz}</b></p><table class="med">${linha('Metal: queda de todos', D1(r.M) + ' dB')}${linha('Virada: só do corpo', D1(r.V) + ' dB')}${linha('Linha da plataforma', passou)}${K.map(c => linha(`${N1[c]} (${r.X[c].n})`, D1(r.X[c].d) + ' dB')).join('')}${r.campo == null ? '' : linha('Bússola', D1(r.campo) + ' µT')}</table><p class="pd sm mut">O comum dentro de um ônibus é cair uns 5 dB. A cada 3 dB, o sinal fica com metade da força.</p><div class="bs"><button class="btn p" type="button" data-act="medManda">${ic('share')}Mandar o resultado</button>${denovo}</div>`;
}
function medeFim() { MED = null; if (NAV) return; keepAwake(false); try { NATIVE.sinais(false); NATIVE.locStop(); } catch (e) { /* já parou */ } }

// ---------- mapa do guia ----------
function navMap() {
  clearMap();
  const g = NAV.I[NAV.i]; navL = null; if (NAV.fp) { navDraw(); return; } // já desceu: só ela no mapa, até dizer para onde vai
  // o que vem depois fica apagado: a cor forte é só da etapa de agora
  drawTrip(NAV.I, NAV.i + 1, g.k === 'b' && g.b != null ? C.stop(g.p.st[g.b]) : g.k === 'w' ? g.to : true);
  if (g.k === 'w') { const nx = NAV.I[NAV.i + 1]; navL = addAll(LY.route, walkLine(g.r.pts, true)); LY.marks.addLayer(pin([g.to.lat, g.to.lon], nx ? 'Pegue o ' + orList(names(nx).slice(0, 2)) : (g.to.name || 'Chegada').slice(0, 26), nx || g.to.id ? 0 : 2)); }
  else {
    const m = C.geom(g.p), end = g.b == null ? m.len : g.p.s[g.b];
    navL = addAll(LY.route, road(G.slice(m, NAV.s, end), colM(g.p.L), 8));
    const A = C.stop(g.p.st[g.a]); if (NAV.phase === 'wait') LY.marks.addLayer(pin([A.lat, A.lon], NAV.din ? '' : 'Espere aqui'));
    if (!semB(g)) { const B = C.stop(g.p.st[g.b]); LY.marks.addLayer(pin([B.lat, B.lon], 'Desça aqui', 1)); }
    dots = { p: g.p, from: g.a, to: g.b == null ? undefined : g.b, sMin: NAV.s }; drawDots();
    if (NAV.phase === 'ride') drawMe(null);
  }
  navDraw();
}
const pos = () => (NAV && NAV.simp) || (FIX && Date.now() - FIX.at < 40000 && FIX.acc < 250 ? FIX : null);
function navDraw() {
  const g = NAV.I[NAV.i], m = g.k === 'w' ? g.r.m : C.geom(g.p), end = g.k === 'w' ? m.len : g.b == null ? m.len : g.p.s[g.b];
  const P = pos();
  if (navL && NAV.phase !== 'wait') { const pts = G.slice(m, Math.min(NAV.s, end), end); navL.forEach(l => l.setLatLngs(pts)); }
  let ll, hd = null;
  if (NAV.fp) { ll = P ? [P.lat, P.lon] : NAV.fl; const v = E.vel(NAV, Date.now(), 9000); drawMe(ll, v && v.v > .5 ? v.hd : null, andando()); }
  else if (NAV.phase === 'ride') { ll = NAV.lost && P ? [P.lat, P.lon] : G.pointAt(m, NAV.s); hd = G.headingAt(m, NAV.s); busMark('me', ll, hd, g.p.L); if (meM) { meM.remove(); meM = null; } if (dots) { const n = g.p.s.findIndex(s => s >= NAV.s - 5); if (dots.nx !== n) { dots.nx = n; dots.sMin = NAV.s - 5; drawDots(); } } }
  else if (NAV.phase === 'walk') { ll = P && NAV.d > 35 ? [P.lat, P.lon] : G.pointAt(m, NAV.s); hd = G.headingAt(m, NAV.s + 1); drawMe(ll, hd, andando()); }
  else { const A = C.stop(g.p.st[g.a]); ll = noTerminal() || (P ? [P.lat, P.lon] : [A.lat, A.lon]); drawMe(ll); }
  if (!follow) return;
  // o Leaflet ignora um zoom pedido no meio de outro: só vale como feito quando mudou mesmo
  const q = NAV.phase === 'wait' && plataforma(g, ll), k = q ? 'wait' + q.z : NAV.fp ? 'walk' : NAV.phase, novo = NAV.z !== k, z = !novo ? map.getZoom() : q ? q.z : k === 'ride' ? 16 : 17.5;
  if (novo || !q || map.latLngToContainerPoint(q.ll).distanceTo(meio()) > 40) center(q ? q.ll : ll, z, !novo);
  if (map.getZoom() === z) NAV.z = k;
}
// esperando em uma plataforma: de que perto mostrar, e o meio do mapa, entre a pessoa e o lugar do ônibus. O mapa fica parado, para
// o tremido do GPS mexer só o ponto azul. null: rua, plataforma sem desenho, ou ela ainda está longe
function plataforma(g, ll) {
  const A = C.stop(g.p.st[g.a]), b = LU.borda(A.id, A.lat, A.lon), d = b && b.ok ? G.dist(ll[0], ll[1], A.lat, A.lon) : 1e9, v = NAV.z || '';
  return d > (v === 'wait19' ? 80 : 60) ? null : { z: d < (v === 'wait20' ? 34 : 22) ? 20 : 19, ll: [(ll[0] + A.lat) / 2, (ll[1] + A.lon) / 2] };
}
function stepsOf(g) { const ST = g.r.steps, j = ST.findIndex((x, i) => i && x.s > NAV.s + 4); return { j, nx: j > 0 ? ST[j] : null, cur: ST[(j > 0 ? j : ST.length) - 1] }; }
const naRua = n => G.inAt(n).replace(/^em /, 'na ');
const TURN = { dir: 'Vire à direita', esq: 'Vire à esquerda', reto: 'Siga em frente', volta: 'Faça o retorno' };

// ---------- tela do guia ----------
const goalName = () => NAV.name || (NAV.dest && NAV.dest.name) || (() => { const g = NAV.I[NAV.I.length - 1]; return g.k === 'w' ? g.to.name || 'destino' : semB(g) ? '' : D.aqui(C.stopName(g.p.st[g.b])); })();
const goalHTML = () => { const many = NAV.I.length > 1 && !(NAV.i === NAV.I.length - 1 && NAV.phase === 'walk'); return NAV.eta && many ? `<div class="goal">${ic('pin')}<span>Chega ${G.inAt(goalName()).split(' ')[0]} <b>${esc(goalName())}</b> <span class="jt">às <b>${clk(NAV.eta)}</b>,</span> <span class="jt">${falta((NAV.eta - Date.now()) / 6e4)}</span></span></div>` : ''; };
const btn = (act, t, p, n) => `<button class="btn${p ? ' p' : ''}" type="button" data-act="${act}"${n ? ` data-n="${esc(n)}"` : ''}>${t}</button>`;
// o botão da próxima etapa, sempre no mesmo lugar. Quem não quer depender do GPS faz a viagem inteira por ele
function acaoHTML() {
  const g = NAV.I[NAV.i], nx = NAV.I[NAV.i + 1], k = nx && nx.k === 'b' ? names(nx) : [], so = k.length === 1 ? 'no ' + k[0] : 'no ônibus', h = [];
  if (NAV.phase === 'walk') h.push(nx ? btn('arrived', 'Cheguei no ponto', 1) + btn('board', 'Já entrei ' + so) : btn('fim', 'Cheguei', 1));
  else if (NAV.phase === 'wait') { if (!(g.tw && g.tw.length)) h.push(btn('board', NAV.din ? `Sim, entrei no ${g.p.L.n}` : `Entrei no ${g.p.L.n}`, 1)); if (NAV.din) return `<div class="bs">${h.join('')}${btn('notin', 'Ainda não entrei')}</div>`; const o = alvo(); if (o && o.at - Date.now() < 6e5) h.push(btn('missed', `Perdi o das ${clk(horaDe(o))}`)); if (NAV.far > 300 && NAV.dest) h.push(btn('other', 'Refazer o caminho daqui')); }
  else if (g.sem) h.push(btn('left', `Desci do ${g.p.L.n}`, 1));
  else if (NAV.fired.a0) h.push(aindaVai() ? btn('left', `Desci do ${g.p.L.n}`, 1) : acaba() ? btn('left', 'Cheguei', 1) : nx.k === 'b' ? btn('left', `Estou esperando o ${orList(k)}`, 1) + btn('board', 'Já entrei ' + so) : btn('left', `Desci do ${g.p.L.n}`, 1));
  else { const B = C.stop(g.p.st[g.b]); h.push(btn('came', E.term(B.i) ? 'Cheguei no ' + esc(D.aqui(B.name)) : acaba() && !aindaVai() ? 'Cheguei' : `Desci do ${g.p.L.n}`, 1)); }
  return h.length ? `<div class="bs">${h.join('')}</div>` : '';
}
// recado de mudança de etapa, com a volta
const notaHTML = () => { const n = NAV.nt; return n && Date.now() - n.at < n.ms ? `<div class="nt"><span>${esc(n.txt)}</span><button type="button" data-act="undo">${n.bt}</button></div>` : ''; };
// o que só a pessoa sabe
function duvidaHTML() {
  const now = Date.now(), g = NAV.I[NAV.i], m = NAV.mi; if (NAV.sim) return '';
  if (NAV.phase === 'wait' && m && !pos() && now > m.at + 12e4) return `<div class="nt"><span>Sem GPS, não sei se você entrou no ${esc(m.n)} das ${clk(m.at)}.</span>${g.tw && g.tw.length ? '' : '<button type="button" data-act="board">Entrei</button>'}<button type="button" data-act="missed">Perdi</button></div>`;
  if (g.sem && NAV.still && now - NAV.still > 24e4 && !NAV.pk) return `<div class="nt"><span>O ${esc(g.p.L.n)} está parado há ${mn((now - NAV.still) / 6e4)}. Você já desceu?</span><button type="button" data-act="left">Já desci</button></div>`;
  if (NAV.phase === 'ride' && NAV.pk && NAV.hand && NAV.sai && now > NAV.sai + 3e5) return `<div class="nt"><span>O ${esc(g.p.L.n)} das ${clk(NAV.sai)} já deve ter saído, e o GPS mostra você no ponto.</span><button type="button" data-act="unboard">Não estou nele</button></div>`;
  return '';
}
function navPaint() {
  if (!NAV) return;
  const now = Date.now(), g = NAV.I[NAV.i], q = $('#guide'), nx = NAV.I[NAV.i + 1], endB = (IN_CLAUDE || !RT.canPublish() ? '' : `<button class="btn ico${S.share ? ' on' : ''}" type="button" data-act="${S.share ? 'shSend' : 'shStart'}" aria-label="${S.share ? 'Mandar o link de novo' : 'Compartilhar a viagem'}">${ic('share')}</button>`) + '<button class="btn r" type="button" data-act="endAsk">Encerrar</button>'; let A = '', h = '', al = false;
  const bar = (b, s) => `<div class="bar"><span class="m"><b>${b}</b><span>${s}</span></span>${endB}</div>${notaHTML() || duvidaHTML()}`, etapas = NAV.I.length > 1 || NAV.phase !== 'walk' ? `<div class="hd">Etapas da viagem<button type="button" data-act="steps">Corrigir</button></div>${D.html(D.passos(Object.assign(snapShare(), partsShare())))}` : '';
  chrome({ nav: 1 });
  if (NAV.fp) {
    A = `${ic('pin')}<div><b>${NAV.ff ? `Você desceu do ${esc(g.p.L.n)}` : 'Você chegou ao ponto final'}</b><span>${esc(D.aqui((NAV.H[NAV.H.length - 1] || {}).b))}</span></div>`;
    h = bar('Vai a pé para algum lugar?', `O app${S.share ? ' e o link seguem' : ' segue'} com você até lá`).replace('<b>', '<b style="font-size:21px">') + fimHTML() + etapas + shareHTML();
  } else if (NAV.phase === 'walk') {
    const L1 = Math.max(0, g.r.len - NAV.s), x = stepsOf(g), nm = g.to.id ? 'o ponto ' + g.to.id : g.to.name || 'o destino', pf = nx && g.to.i != null && E.term(g.to.i) && NAV.i ? D.onde(g.to.name).split(', ')[1] : '';
    if (x.nx) A = `${ic(x.nx.turn)}<div><b>${TURN[x.nx.turn]}${x.nx.name ? ' ' + esc(naRua(x.nx.name)) : ''}</b><span>Em ${fm(x.nx.s - NAV.s)}${x.cur && x.cur.name ? ', seguindo pela ' + esc(x.cur.name) : ''}</span></div>`;
    else A = `${ic('reto')}<div><b>${L1 < 25 ? 'Você está chegando' : 'Siga ' + esc(G.ateAt(nm))}</b><span>${fm(L1)}${x.cur && x.cur.name ? ', pela ' + esc(x.cur.name) : ''}</span></div>`;
    if (pf && g.r.len < 260) A = `${ic('walk')}<div><b>Vá até a ${esc(pf)}</b><span>${fm(L1)} daqui. É de lá que sai o ${esc(orList(names(nx)))}</span></div>`; // troca dentro do terminal
    h = bar(mn(L1 / C.WALK), `${fm(L1)} ${esc(G.ateAt(nm))}${g.r.straight ? ', em linha reta' : ''}, <span class="jt">${nx ? 'às ' + clk(now + L1 / C.WALK * 6e4) : 'chega às ' + clk(NAV.eta || now + L1 / C.WALK * 6e4)}</span>`) + goalHTML() + simHTML() + acaoHTML() + rumoHTML();
    if (nx && nx.k === 'b') h += `<div class="hd">Depois, pegue o ${esc(orList(names(nx)))} para ${esc(nx.p.dest)}</div>${nextHTML(nx, L1 / C.WALK)}${offAhead()}`;
    h += etapas + shareHTML() + `<div class="bs"><a class="btn" target="_blank" rel="noopener" href="${gDir({ lat: G.pointAt(g.r.m, NAV.s)[0], lon: G.pointAt(g.r.m, NAV.s)[1] }, g.to, 'walking')}">${ic('out')}Conferir no Google Maps</a></div>`;
  } else if (NAV.phase === 'wait') {
    const Q = [{ p: g.p, a: g.a, b: g.b }].concat(g.tw || []), v0 = legS(g), T = E.term(g.p.st[g.a]), nm = D.onde(ponto(g, g.a)), far = NAV.far;
    A = !v0.s.on ? `${ic('alert')}<div><b>O ${esc(v0.p.L.n)} não está rodando</b><span>${esc(v0.p.L.flag ? FLAG[v0.p.L.flag] : firstTxt(v0.p.L))}</span></div>` : far ? `${ic('walk')}<div><b>Volte para o ponto</b><span>Você está a ${fm(far)} dele</span></div>` : NAV.din ? `${ic('bus')}<div><b>Parece que você entrou no ${esc(NAV.din.n)}</b><span>${NAV.bus && NAV.bus.at && NAV.bus.at - now > 3e4 ? 'Ele sai às ' + clk(NAV.bus.at) : 'Ele está para sair'}</span></div>` : NAV.mi && NAV.mi.q ? `${ic('bus')}<div><b>O ${esc(NAV.mi.n)} das ${clk(NAV.mi.at)} já saiu?</b><span>Se você está nele, toque em Entrei</span></div>` : talvez(now) ? `${ic('bus')}<div><b>O ${esc(NAV.bus.n)} ${NAV.bus.at - now < 3e4 ? 'está para sair' : 'sai às ' + clk(NAV.bus.at)}</b><span>Já entrou nele? Toque em Entrei</span></div>` : `${ic('bus')}<div><b>Espere o ${esc(orList(Q.map(z => z.p.L.n)))}</b><span>${Q.length > 1 ? 'O primeiro que passar serve' : 'Letreiro ' + esc(g.p.dest)}</span></div>`;
    h = bar(T ? esc(nm.split(', ')[1] || nm) : `Ponto ${C.N.S.id[g.p.st[g.a]]}`, T ? esc(nm.split(', ')[0]) : esc(nm)).replace('<b>', '<b style="font-size:21px">') + (v0.s.on ? platNote(g.p, g.a) : '') +
      (!v0.s.on ? `<div style="padding-top:8px">${firstHTML(v0.p, g.p.st[g.a])}</div><div class="bs"><button class="btn p" type="button" data-act="other">${ic('bus')}Ver outros ônibus</button></div>` : Q.length > 1 ? Q.map(z => { const e = eta(z.p, z.a), m = e && e.mins && e.mins.find(y => goodFor(y, z.p, z.b)); return `<button class="row" type="button" data-act="board" data-n="${esc(z.p.L.n)}">${plate(z.p.L)}<span class="t"><span class="nm">Letreiro ${esc(z.p.dest)}</span><span class="s">${m ? fonte(m, z.a) : LIVE && e && e.none ? 'Sem previsão agora' : esc(brief(z.p.L))}</span></span><span class="e">${m ? `<b>${m.min < 1 ? 'Agora' : Math.round(m.min) + ' min'}</b>` : ''}<span class="go">Entrei</span></span></button>`; }).join('') + `<p class="pd sm" id="bnote"${busNote() ? '' : ' hidden'}>${esc(busNote())}</p>`
        : nextHTML(g, null) + (LIVE ? '' : `<p class="pd sm" style="padding-top:0">${esc(stText(g.p.L)[1])}. ${esc(stText(g.p.L)[2])}</p>`)) +
      acaoHTML() + rumoHTML() + goalHTML() + offAhead() + simHTML() + `<p class="pd sm mut" style="padding-top:0">${NAV.din ? 'O app percebeu pelos sinais que o metal do ônibus tampa e pela sua posição na plataforma. Se errou, toque em Ainda não entrei.' : ESP ? 'Se você entrar com o ônibus ainda parado, o app tenta perceber. Se ele não disser nada, toque em Entrei. Quando o ônibus sai, ele percebe pela posição.' : 'Quando o ônibus sair com você dentro, o app percebe sozinho. Com ele parado no ponto, toque em Entrei.'}</p>` + etapas + shareHTML();
  } else {
    const [n, kN] = E.faltam(g, NAV.s), nm = D.aqui(ponto(g, g.b)), rem = Math.max(0, g.p.s[g.b] - NAV.s), done = NAV.fired.a0, st = E.situacao(NAV, now), z = NAV.prev[NAV.i], nb = nx && nx.k === 'b' ? nx : null, so = !done && acaba() && NAV.eta; // so: o destino é o próprio lugar de descer, e uma hora só basta
    al = done || (n === 1 && !g.sem);
    A = g.sem ? `${ic('bus')}<div><b>${done ? `Último ponto do ${esc(g.p.L.n)}` : `Você está no ${esc(g.p.L.n)}`}</b><span>${done ? 'Desça aqui' : st && st[0] === 'saindo' ? 'Ele ainda não saiu' + (NAV.sai && NAV.sai > now ? ', sai às ' + clk(NAV.sai) : '') : 'Próximo ponto: ' + esc(D.aqui(ponto(g, kN)))}</span></div>` : NAV.fired.over ? `${ic('alert')}<div><b>Você passou do ponto</b><span>Desça no próximo: o app refaz o caminho</span></div>` : done ? `${ic('pin')}<div><b>${oFim() ? 'Desça aqui, é o ponto final' : 'Desça aqui'}</b><span>${esc(nm + depoisDaqui(nx))}</span></div>` : `${ic('bus')}<div><b>${st && st[0] === 'saindo' ? `Você está no ${esc(g.p.L.n)}` : n <= 1 ? 'O próximo ponto é o seu' : `Faltam ${n} pontos`}</b><span>${st && st[0] === 'saindo' ? 'Ele ainda não saiu' + (NAV.sai && NAV.sai > now ? ', sai às ' + clk(NAV.sai) : '') : n <= 1 ? (E.term(g.p.st[g.b]) ? '' : 'Dê o sinal. ') + esc(nm) : 'Próximo: ' + esc(D.aqui(ponto(g, kN)))}</span></div>`;
    h = (g.sem ? bar('Linha ' + esc(g.p.L.n), 'Letreiro ' + esc(g.p.dest)) : done ? bar('Chegou', esc(nm)) : bar(mn(so ? (so - now) / 6e4 : rideLeft(g)), `${fm(rem)} até descer ${esc(G.inAt(nm))}, <span class="jt">às ${clk(so || z && z[1] || now + rideLeft(g) * 6e4)}</span>`)) + (g.sem ? rumoHTML() + acaoHTML() : acaoHTML() + rumoHTML()) + (nx && !so ? goalHTML() : '') + offAhead() + simHTML() +
      (NAV.mi && nb ? `<p class="pd sm warn" style="padding-top:0">Não deve dar tempo de pegar o ${esc(NAV.mi.n)} das ${clk(NAV.mi.at)}.${NAV.tg ? ` O próximo passa às ${clk(NAV.tg.at)}.` : ''}</p>` : '') +
      (NAV.lost ? `<div class="st warn"><span>O GPS mostra você fora do trajeto do ${esc(g.p.L.n)}<span class="mut sm" style="display:block;font-weight:400">Pode ser um desvio do ônibus.</span></span></div><div class="bs"><button class="btn" type="button" data-act="unboard">Não estou no ônibus</button>${NAV.dest ? '<button class="btn" type="button" data-act="other">Refazer o caminho</button>' : ''}</div>` : '') +
      (!NAV.hand && !done && g.tw && g.tw.length && NAV.s < g.p.s[g.a] + 4000 ? `<div class="chips">${g.tw.map(y => `<button type="button" data-act="swapLine" data-n="${esc(y.p.L.n)}">${NAV.ja ? 'Estou' : 'Entrei'} no ${esc(y.p.L.n)}</button>`).join('')}</div>` : '') +
      etapas + (g.sem ? '' : avisoHTML()) + shareHTML() + `<div class="hd">${g.sem ? 'Próximos pontos' : 'Pontos até descer'}</div><ol class="tl" style="--c:${col(g.p.L)}">${pontosHTML(g, kN)}</ol>`;
  }
  q.className = al ? 'al' : ''; if (q.dataset.h !== A) { q.innerHTML = A; q.dataset.h = A; }
  // notificação da viagem: o que está no alto da tela e a hora de chegada
  const nt = ($('b', q) || {}).textContent || '', b = NAV.bus, nx1 = [NAV.phase === 'wait' && b && b.i === NAV.i && b.at ? `${NAV.din ? 'Sai' : 'Passa'} às ${clk(b.at)}` : '', NAV.fp ? 'Vai a pé para algum lugar? Toque para escolher' : NAV.phase === 'ride' && g.sem ? 'Onde você vai descer? Toque para escolher' : NAV.eta ? `Chega ${G.inAt(goalName())} às ${clk(NAV.eta)}` : goalName() ? 'A' + G.ateAt(goalName()).slice(1) : ''].filter(Boolean).join('. ');
  const no = nt + nx1 + bota().join(); if (NAV.note !== no) { NAV.note = no; tripNote(nt, nx1); }
  if (NAV.html !== h) { NAV.html = h; const a = document.activeElement, act = a && a.dataset && a.dataset.act; show(h, !NAV.top); NAV.top = false; if (act) { const b1 = $(`#body [data-act="${act}"]`); if (b1) b1.focus({ preventScroll: true }); } }
}
// paradas da de agora até a de descer. Dois códigos no mesmo lugar aparecem juntos
function pontosHTML(g, kN) {
  const R = C.paradas(g.p), out = [];
  for (let k = g.a; k <= g.b; k++) {
    if (k < g.b && R[k + 1] === R[k] && k + 1 <= g.b) continue;
    const gone = g.p.s[k] <= NAV.s + 25, ids = []; for (let j = k; j >= g.a && R[j] === R[k]; j--) ids.unshift(C.N.S.id[g.p.st[j]]);
    if (gone && k < kN && R[k] < R[kN] - 1) continue;
    out.push(`<li class="${k === g.b && !g.sem ? 'my' : gone ? 'gone' : ''}"><span class="nm">${esc(ponto(g, k))}</span><span class="s">${k === g.b && !g.sem ? 'Você desce aqui' : gone ? 'Já passou' : (ids.length > 1 ? 'Pontos ' : 'Ponto ') + orList(ids).replace(' ou ', ' e ')}</span></li>`);
  }
  return out.join('');
}
const GPSOFF = SITE ? 'Libere no cadeado ao lado do endereço do site.' : 'Libere nas configurações do celular.';
const simHTML = () => NAV.sim ? `<div class="simt"><b>Simulação, não é a sua posição real</b><button type="button" data-act="sim">Parar</button></div>` : IN_CLAUDE ? '<div class="simt"><b>O GPS só funciona no app do celular</b><button type="button" data-act="sim">Simular</button></div>' : !FIX ? `<div class="simt"><b>${gErr === 1 ? 'A localização está bloqueada. ' + GPSOFF : gErr ? 'Sem sinal do GPS. Tentando de novo…' : 'Procurando o GPS…'}</b></div>` : '';
const avisoHTML = () => `<div class="hd">Aviso de descer</div><div class="chips" aria-label="Aviso de descer" style="padding-top:2px"><button type="button" data-av="txt" aria-pressed="${S.aviso === 'txt'}">Escrito</button><button type="button" data-av="voz" aria-pressed="${S.aviso === 'voz'}">Escrito e com voz</button>${CANVIB ? `<button type="button" data-av="vib" aria-pressed="${S.vib}">Vibrar</button>` : ''}</div>${SITE ? '<p class="pd sm mut" style="padding-top:0">Deixe esta página aberta na tela durante a viagem: no navegador, o GPS e os avisos param quando ela sai da frente.</p>' : ''}`;
function simOn() { NAV.sim = true; NAV.simp = null; NAV.sw = 0; navPaint(); }
// demonstração: anda sozinha pelo caminho, com 8 segundos de espera em cada ponto
function simula(now) {
  const g = NAV.I[NAV.i], m = g.k === 'w' ? g.r.m : C.geom(g.p), out = [], f = NAV.fired;
  if (NAV.phase === 'walk') { NAV.s = Math.min(m.len, NAV.s + 11); if (m.len - NAV.s < 14) out.push({ e: NAV.I[NAV.i + 1] ? 'ponto' : 'chegou' }); }
  else if (NAV.phase === 'wait') { NAV.sw = NAV.sw || now; if (now - NAV.sw > 8000) { NAV.sw = 0; out.push({ e: 'entrou', i: NAV.i, s: g.p.s[g.a], t: now }); } }
  else if (f.a0) { if (now - NAV.end > 5000) out.push({ e: 'desceu', t: NAV.tA }); }
  else {
    NAV.s = NAV.sg = Math.min(g.p.s[g.b], NAV.s + 45); const n = E.faltam(g, NAV.s)[0];
    if (g.p.s[g.b] - NAV.s < 40) { f.a0 = f.a1 = f.a2 = 1; NAV.end = NAV.tA = now; out.push({ e: 'aqui' }); } else if (n === 1 && !f.a1) { f.a1 = f.a2 = 1; out.push({ e: 'aviso', n }); } else if (n === 2 && !f.a2) { f.a2 = 1; out.push({ e: 'aviso', n }); }
  }
  const ll = G.pointAt(m, NAV.phase === 'wait' ? g.p.s[g.a] : NAV.s); NAV.simp = { lat: ll[0], lon: ll[1], at: now, acc: 5 }; NAV.d = 0;
  return out;
}
let tickAt = 0;
function navTick() {
  if (!NAV) return;
  const now = tickAt = Date.now(), i = NAV.i, ph = NAV.phase; if (NAV.fp) { esperaRumo(now); return; }
  for (const e of NAV.sim ? simula(now) : E.bate(NAV, now)) { acontece(e, now); if (!NAV) return; }
  if (NAV.phase === 'walk' && NAV.i === i && ph === 'walk') { const x = stepsOf(NAV.I[i]); if (x.nx && x.nx.s - NAV.s < 32 && NAV.said !== x.j) { NAV.said = x.j; buzz([120]); if (S.aviso === 'voz') speak(TURN[x.nx.turn] + (x.nx.name ? ' ' + naRua(x.nx.name) : '')); } }
  mede(); tickEta(); parece(now); dizFicou(); dizVem(now); if (!document.hidden) navDraw(); navPaint();
  if (now - NAV.sv > 15000) saveNav(); // se o app fechar, volta de onde estava
}
function unboard() { const j = NAV.i; NAV.pi = null; NAV.H = NAV.H.filter(h => !(h.i === j && 'esod'.includes(h.c))); NAV.hv++; NAV.un = NAV.nt = null; NAV.hold[j] = Date.now() + 24e4; dropBus('me'); enter(j, 'wait', { hand: true }); }
function otherBus() { if (dlg.open) dlg.close(); const P = pos() || (NAV && NAV.I[NAV.i].k === 'b' ? C.stop(NAV.I[NAV.i].p.st[NAV.I[NAV.i].a]) : null); if (!NAV) { if (S.dest) go('#destino'); else goWhere(); return; } if (!P || !NAV.dest || NAV.dest.lat == null || !replan(P, 'Refiz o caminho com os ônibus de agora.')) toast('Não achei outro ônibus para lá agora.'); }
// a pessoa saiu do caminho: procura de novo os ônibus a partir de onde ela está
function replan(P, msg) {
  const o = { lat: P.lat, lon: P.lon, acc: P.acc, src: 'gps' }, r = C.plan(o, NAV.dest, { cut: cuts() }), x0 = r.closed || !r.opts.length ? null : r.opts[CM.destaque(r.opts.map(x => ({ w: x.aqui ? 0 : 300, t: x.t, n: x.legs.length, a: x.walk, q: x.aqui })))];
  const pe = r.walk != null && r.walk < 1800 && !(x0 && x0.t < r.walk / C.WALK), x = pe ? { I: [{ k: 'w', to: { lat: NAV.dest.lat, lon: NAV.dest.lon, name: goalName() }, r: walk(o, NAV.dest) }] } : x0; // já está perto: vai a pé
  if (!x) return false;
  if (NAV.phase === 'ride' && !NAV.H.some(h => h.c === 'd' && h.i === NAV.i)) { const g = NAV.I[NAV.i]; anota('d', Date.now(), g.p.L.n, C.near(P.lat, P.lon, 1, 400).map(s => C.stopName(s.i))[0] || ''); }
  if (!pe) refine(o, NAV.dest, x); NAV.I = x.I; NAV.H = NAV.H.map(h => Object.assign({}, h, { i: -1 })); Object.assign(NAV, { near: {}, hold: {}, volta: null, un: null, nt: null, tg: null, mi: null, skip: null, sai: null, fp: 0 });
  anota('m', Date.now(), '', '', -1); toast(msg || 'Você saiu do caminho. Refiz a rota.'); enter(0); return true;
}
// fim da viagem: 'arrived' (chegou) ou 'cancelled' (cancelou). Quem está com o link vê a mesma coisa
function finish(st) {
  st = typeof st === 'string' ? st : 'arrived';
  const P = pos(), ok = st === 'arrived', sim = NAV.sim, tell = ok && S.share ? `Cheguei ${goalName() ? G.inAt(goalName()) + ' ' : ''}às ${clk(chegouAs())}.` : '';
  if (NAV.pi && (ok || NAV.hand || Date.now() - NAV.t1 > 3e5)) colhe(); // cancelou logo depois de o app achar que ela entrou: não era esse ônibus
  shareEnd(st); NAV = null; saveNav(); keepAwake(false); tripNote(null); if (!tell) toast(ok ? 'Você chegou.' : 'Viagem cancelada.');
  if (P && !sim) { S.me = { lat: P.lat, lon: P.lon, label: hoodAt(P.lat, P.lon).replace('Perto de ', ''), src: 'gps', acc: P.acc, at: Date.now() }; store.set('me', S.me); S.lk = {}; PL = PLL = null; }
  if (ok) { history.replaceState(null, '', '#'); HS.length = 0; }
  endUI(); procura();
  // a página do link só avisa quem está com ela aberta: um toque manda "cheguei" para quem não está
  if (tell) { tripNote('Você chegou', 'Toque para avisar quem está acompanhando.', true); modal('Você chegou', `<p class="pd">Quem está com o link aberto já viu. Para avisar também quem fechou a página, mande uma mensagem.</p><div class="bs" style="flex-direction:column"><button class="btn p" type="button" data-act="shCame" data-t="${esc(tell)}">${ic('share')}Mandar “cheguei”</button><button class="btn" type="button" data-act="close">Agora não</button></div>`); }
}
// ask: veio do botão voltar do celular, que se aperta sem querer; pergunta mesmo sem ninguém acompanhando
function endAsk(ask) {
  if (!S.share && ask !== true) { finish('cancelled'); return; }
  const go1 = '<button class="btn" type="button" data-act="close">Continuar a viagem</button>';
  modal('Encerrar a viagem?', S.share ? `<p class="pd">Quem está com o link vai ver a sua escolha na hora.</p><div class="bs" style="flex-direction:column"><button class="btn p" type="button" data-act="endOk">${ic('check')}Já cheguei</button><button class="btn r" type="button" data-act="endNo">${ic('x')}Cancelar a viagem</button>${go1}</div>`
    : `<div class="bs" style="flex-direction:column"><button class="btn r" type="button" data-act="endNo">${ic('x')}Encerrar</button>${go1}</div>`);
}
function endUI() { gpsOff(); resetBus(); follow = false; navL = null; clearMap(); drawMe(); $('#guide').dataset.h = ''; route(); }
function toLineLeg(g, n) { const q = (g.tw || []).find(z => z.p.L.n === n); if (!q) return; const old = { p: g.p, a: g.a, b: g.b, a0: g.a0 }; g.tw = g.tw.map(z => z === q ? old : z); g.p = q.p; g.a = q.a; g.b = q.b; g.a0 = q.a0; C.geom(q.p); }
// ela está no ônibus da linha n, na parte j da viagem. Longe do ponto escolhido, já estava nele: a conta parte de onde ele está (vai, em etapa.js)
function entrei(j, n) {
  const g = NAV.I[j], now = Date.now(), de = NAV.I[NAV.i], off = NAV.phase === 'ride' && NAV.fired.a0, sai = NAV.tg && NAV.tg.i === j ? NAV.tg.at : null, d = NAV.din, q0 = queda();
  if (d || q0 != null) conferiu(d ? true : null, q0);
  muda('', `Você entrou no ${n}.`, 'Desfazer', () => {
    naoPerdeu(j, now); if (off) anota('d', NAV.tA || now, de.p.L.n, ponto(de, de.b)); if (n !== g.p.L.n) toLineLeg(g, n);
    E.vai(NAV, j, 'ride', { hand: true }); Object.assign(NAV, NAV.ja ? { sai: null, eta0: null, e0t: 0 } : { sai }); anota('e', d ? d.t : now, n, ponto(g, g.a), NAV.i, NAV.ja ? 2 : 0);
  });
  if (NAV.ja) { NAV.nt.txt = `Certo, você já está no ${n}. O tempo conta de onde ele está.`; navPaint(); }
  if (d) NAV.un.cf = 1; buzz([120]); if (NAV.I[NAV.i].sem) rumo(); // já conta que ela entrou, e só depois pergunta onde ela desce
}
// "entrei no ônibus": no ponto, ainda a pé ou logo depois de descer do anterior
function board(t) {
  const g = NAV.I[NAV.phase === 'wait' ? NAV.i : NAV.i + 1], n = t && t.dataset && t.dataset.n; if (!g || g.k !== 'b') return;
  if (dlg.open) dlg.close();
  if (!n && g.tw && g.tw.length) { modal('Em qual você entrou?', [g].concat(g.tw).map(z => `<button class="row" type="button" data-act="board" data-n="${esc(z.p.L.n)}">${plate(z.p.L)}<span class="t"><span class="nm">Letreiro ${esc(z.p.dest)}</span></span></button>`).join('')); return; }
  const q = n && n !== g.p.L.n ? g.tw.find(z => z.p.L.n === n) || g : g, j = NAV.I.indexOf(g), entra = () => entrei(j, q.p.L.n);
  if (!NAV.sim) {
    const s = service(q.p, q.a), A = C.stop(q.p.st[q.a]), d = longe(A, 350), P = pos();
    if (!s.on || s.wait > 5) { noBus({ p: q.p, s: Object.assign({}, s, { on: false }) }, q, { go: entra, inside: true, other: () => otherBus() }); return; } // ainda nem saiu do ponto inicial
    const z = d ? G.project(C.geom(q.p), P.lat, P.lon) : null; // o GPS mostra a pessoa longe do ponto e do trajeto
    if (z && z.d > (z.s < q.p.s[q.a] - 400 ? 60 + P.acc : 200)) { confirma('Você está longe do ponto', `O GPS mostra você a ${fm(d)} do ponto ${A.id}. O app acompanha a viagem depois que você entrar no ônibus.`, 'Já estou dentro do ônibus', entra); return; }
  }
  entra();
}
function swapLine(t) { const g = NAV.I[NAV.i], n = t.dataset.n, ll = G.pointAt(C.geom(g.p), NAV.s), h = NAV.H.filter(x => x.c === 'e' && x.i === NAV.i).pop(); toLineLeg(g, n); if (h) h.a = n; NAV.hv++; NAV.hand = true; NAV.nt = NAV.un = null; dropBus('me'); const q = G.project(C.geom(g.p), ll[0], ll[1]); NAV.s = NAV.sg = Math.max(g.p.s[g.a], q ? q.s : 0); NAV.se = null; NAV.b0 = { t: Date.now(), s: NAV.s }; NAV.eta = null; tickEta(); navMap(); navPaint(); saveNav(); }
// posição nova: uma pouco precisa não toma o lugar de uma boa recente
let gErr = 0; // último erro do GPS: 1 bloqueado, 2 sem sinal, 3 demorou
// de: de onde veio (app 1.8.1 em diante): gps, fused (o Android juntando tudo) ou network (Wi-Fi e antenas), que só vale quando falta melhor
function setFix(lat, lon, acc, de) {
  const now = Date.now(); gErr = 0; if (de === 'network' && FIX && FIX.acc < acc && now - FIX.at < 8000) return;
  if (NAV && !NAV.sim && acc <= 120 && !E.posicao(NAV, { t: now, lat, lon, acc, de })) return;
  if (FIX && acc > 80 && FIX.acc < acc && now - FIX.at < 15000) return;
  FIX = { lat, lon, acc, at: now };
}
// Passos: a página lê o sensor de movimento com a tela acesa. No app, da versão 1.7 em diante, o serviço da viagem lê também com
// a tela apagada e manda uns 2 segundos por vez: a hora da primeira leitura e uma leitura a cada 50 ms, em centésimos de m/s²
let movAt = 0, movOff = null;
const onMov = ev => { const a = ev.accelerationIncludingGravity, now = Date.now(); if (NAV && a && a.x != null && now - movAt > 4000) E.sente(NAV, now, Math.hypot(a.x, a.y, a.z)); };
window.lcMov = (t0, csv) => {
  const N = NAV || (MED && MED.N); if (!N) return; const v = String(csv).split(','), now = Date.now(), fim = t0 + v.length * 50; movAt = now;
  if (movOff == null || Math.abs(fim + movOff - now) > 3000) movOff = now - fim;
  v.forEach((x, k) => { if (x) E.sente(N, t0 + movOff + k * 50, x / 100); });
};
function gpsOn() { // só durante o guia, para não gastar bateria
  if (gw != null || IN_CLAUDE) return; paraGps();
  window.addEventListener('devicemotion', onMov);
  if (navigator.geolocation) gw = navigator.geolocation.watchPosition(p => setFix(p.coords.latitude, p.coords.longitude, p.coords.accuracy || 50), e => { gErr = e.code; }, { enableHighAccuracy: true, maximumAge: 2000, timeout: 20000 });
  // no app do celular, um serviço também manda a posição: o guia, os avisos e o link continuam com a tela apagada
  if (NATIVE && NATIVE.locStart) { try { NATIVE.locStart(); } catch (e) { /* fica só com o GPS da tela */ } }
}
function gpsOff() { ESP = null; if (NATIVE && NATIVE.locStop) { try { NATIVE.locStop(); } catch (e) { /* já parou */ } } if (gw != null) navigator.geolocation.clearWatch(gw); gw = null; FIX = null; window.removeEventListener('devicemotion', onMov); movOff = null; }
window.lcFix = (lat, lon, acc, de) => {
  if (MED) MED.N.F = MED.N.F.concat({ t: Date.now(), lat, lon, acc: acc || 30, de }).slice(-90);
  if (NAV) { setFix(lat, lon, acc || 30, de); if (Date.now() - tickAt > 2500) beat(); }
};
let gpsAt = 0, gl = null, glT = 0;
// O GPS acerta aos poucos: a primeira posição costuma vir do Wi-Fi e das antenas, com dezenas de metros de erro, e a boa chega segundos depois.
// Lê por até 15 segundos, ou até ela ficar boa. f(lat, lon, erro, n): n é 0 na primeira
let RAS = []; // as posições dos últimos 2 minutos, lidas antes de a viagem começar
function leGps(f, no) {
  paraGps(); let n = 0; glT = setTimeout(paraGps, 15000);
  gl = navigator.geolocation.watchPosition(p => { const c = p.coords, e = c.accuracy || 50, now = Date.now(); RAS = RAS.filter(x => now - x.t < 12e4); RAS.push({ t: now, lat: c.latitude, lon: c.longitude, acc: e }); f(c.latitude, c.longitude, e, n++); if (e <= 6) paraGps(); }, e => { if (!n) { paraGps(); no(e); } }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 });
}
function paraGps() { clearTimeout(glT); if (gl != null) navigator.geolocation.clearWatch(gl); gl = null; }
// A pessoa mudou de lugar? Ao abrir, ao voltar para o app, a cada minuto com uma tela que depende disso e, sem esperar o minuto (ms), quando ela vai
// dizer o destino: quem abriu o app na rua e só procurou depois de chegar ao ponto recebia ordem de andar até ele
function gpsRefresh(ms = 6e4) {
  if (IN_CLAUDE || NAV || !S.me || S.me.src !== 'gps' || !navigator.geolocation || Date.now() - gpsAt < ms) return;
  gpsAt = Date.now(); leGps(melhora, () => { /* fica com a última posição */ });
}
// Posição nova: vale se é mais certa que a de antes ou se não cabe no erro das duas. O da de antes cresce com o tempo, porque a pessoa pode ter andado:
// uns 70 metros por minuto. Longe da outra, a tela começa de novo; perto, só muda o que depende da posição, e só se mudou alguma coisa
function melhora(lat, lon, acc) {
  const m = S.me; if (NAV || !m || m.src !== 'gps') return;
  const d = G.dist(lat, lon, m.lat, m.lon), e = (m.acc == null ? 60 : m.acc) + 1.2 * (Date.now() - (m.at || 0)) / 1000, k = S.dest && planKey(), ja = C.aqui(m).join(); if (acc > e && d < acc + e) return;
  const segue = S.view === 'home' && map.latLngToContainerPoint([m.lat, m.lon]).distanceTo(meio()) < 40; // o mapa estava centrado nela
  S.me = { lat, lon, label: hoodAt(lat, lon).replace('Perto de ', ''), src: 'gps', acc, at: Date.now() }; store.set('me', S.me); if (SITE) SITE.near(lat, lon); drawMe();
  if (d >= 60) { S.lk = {}; PL = PLL = null; }
  if (S.pickFor || document.body.classList.contains('busca')) return;
  const mudou = d > 15 || ja !== C.aqui(S.me).join();
  if (d >= 60) route();
  else if (mudou && S.view === 'plan' && PL) { if (DQ && DQ.k === k) DQ.k = planKey(); PL = null; makePlan(); planPaint(); planMap(true); }
  else if (mudou && S.view === 'opt' && CP && CP.kind === 'dest') { refine(S.me, S.dest, CP.r.opts[S.o]); optPaint(); clearMap(); drawMe(); drawTrip(CP.r.opts[S.o].I, 0); }
  else if (mudou && S.view === 'line') vLine(S.L, S.d, true);
  else if (S.view === 'home') { const h = CASA && CASA.i, v = noCartao(plataformas()); if (d > 15 || h !== (v && v.i)) vHome(true); if (segue && d > 5) center([lat, lon], null, true); }
}
function buzz(p) {
  if (!S.vib) return;
  if (NATIVE && NATIVE.vibrate) { try { NATIVE.vibrate(p.join(',')); return; } catch (e) { /* tenta pelo navegador */ } }
  try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* sem vibração */ }
}
// aviso de descer: vibra, mostra na notificação (vale com a tela apagada) e fala, se a pessoa escolheu voz
function warn(title, text, vib, voice) { buzz(vib); tripNote(title, text, true); if (S.aviso === 'voz') speak(voice); }
// o botão da notificação (app 1.7 em diante): a mesma resposta do botão da tela, sem abrir o app. [código, texto]
function bota() {
  const g = NAV && !NAV.sim && NAV.I[NAV.i]; if (!g || g.k !== 'b') return ['', ''];
  if (NAV.fp) return ['fim', 'Já cheguei'];
  if (NAV.din) return ['notin', 'Ainda não entrei'];
  if (NAV.phase === 'wait' && !NAV.far && legS(g).s.on) { const n = NAV.bus && NAV.bus.i === NAV.i ? NAV.bus.n : g.p.L.n; return ['board:' + n, 'Entrei no ' + n]; }
  return NAV.phase === 'ride' && NAV.fired.a0 && !NAV.fired.over ? ['left', 'Desci do ' + g.p.L.n] : ['', ''];
}
window.lcAct = c => {
  const [a, n] = String(c).split(':'); if (!NAV || bota()[0] !== String(c)) return; // de uma etapa que já passou
  ACT[a]({ dataset: n ? { n } : {} }); if (dlg.open) tripNote('Confirme no app', ($('#dlg .h') || {}).textContent || '', true);
};
// title vazio tira o aviso de descer da tela
function tripNote(title, text, loud) { if (!NATIVE || !NATIVE.trip) return; try { if (NATIVE.tripAct) NATIVE.tripAct(...bota()); if (title) NATIVE.trip(title, text || '', !!loud); else NATIVE.tripEnd(); } catch (e) { /* o aviso na tela continua */ } }
let tts = null, wake = null;
async function speak(t) {
  if (NATIVE) { try { NATIVE.speak(t); return; } catch (e) { /* tenta a voz do navegador */ } }
  if (tts) { try { await tts.speak(t, { language: 'pt-BR' }); return; } catch (e) { /* tenta a voz do navegador */ } }
  try { const u = new SpeechSynthesisUtterance(t); u.lang = 'pt-BR'; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { /* o aviso escrito continua na tela */ }
}
async function keepAwake(on) {
  if (NATIVE) { try { NATIVE.keepAwake(!!on); } catch (e) { /* ok */ } return; }
  if (IN_CLAUDE) return;
  try { if (on && navigator.wakeLock && !wake) { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); } else if (!on && wake) { wake.release(); wake = null; } } catch (e) { /* a tela pode apagar */ }
}

// ---------- link ao vivo ----------
const SHK = { key: null, id: '' };
let pubBusy = false;
function shareHTML() {
  if (IN_CLAUDE) return '';
  if (!RT.canPublish()) return '<div class="hd">Compartilhar a viagem</div><p class="pd sm mut" style="padding-top:0">O link ao vivo só funciona no app instalado no celular.</p>';
  const sh = S.share;
  return `<div class="hd">Compartilhar a viagem</div><p class="pd sm mut" style="padding-top:0">${sh ? (sh.err ? 'Não consegui enviar a posição agora (' + esc(sh.err) + '). Tento de novo sozinho.' : 'Quem tem o link vê onde você está e a hora de chegada, e é avisado quando você chegar ou cancelar.' + (SITE ? ' No navegador, isso só funciona com esta página aberta na tela.' : '')) : 'Mande um link: a pessoa só toca e acompanha você no mapa, com a hora de chegada.'}</p><div class="bs"><button class="btn" type="button" data-act="${sh ? 'shSend' : 'shStart'}">${ic('share')}${sh ? 'Mandar de novo' : 'Compartilhar ao vivo'}</button>${sh ? '<button class="btn r" type="button" data-act="shStop">Parar</button>' : ''}</div>`;
}
let vUp = 0;
const baseOk = b => /^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)+\/([\w-]+\/)*$/.test(String(b || ''));
const linkBase = () => { const b = store.get('base', HOME); return baseOk(b) ? b : HOME; };
async function viewerUp() {
  if (Date.now() - vUp < 6e5) return true;
  try {
    const r = await Promise.race([fetch(HOME + 'link.json', { cache: 'no-store', credentials: 'omit' }), new Promise((ok, no) => setTimeout(() => no(new Error('demorou')), 6000))]);
    if (!r.ok) return false;
    const b = (await r.json()).base; if (baseOk(b)) store.set('base', b); vUp = Date.now(); return true;
  } catch (e) { return null; }
}
// como a pessoa aparece no mapa, aqui e no link. As duas ficam na mesma rua, e a escolhida é a que anda. O app não tenta adivinhar pelo nome: muitos servem para os dois
const quemHTML = () => `<div class="quem" role="radiogroup" aria-label="Seu desenho no mapa">${[['h', 'Homem'], ['m', 'Mulher']].map(([v, t]) => `<label><input type="radio" name="des" value="${v}"${v === PE.qual(S.des) ? ' checked' : ''}>${PE.html(v)}<span>${t}</span></label>`).join('')}</div>`;
const quemAnda = () => dlg.querySelectorAll('.quem input').forEach(i => PE.poe(i.parentNode.querySelector('.pes'), { hd: 90, anda: i.checked }));
const nomeCampo = id => `<div class="pd" style="padding-top:0"><input class="fld" id="${id}" maxlength="24" placeholder="Seu nome" aria-label="Seu nome" autocomplete="given-name" value="${esc(S.nome || '')}"></div>`;
function shareStart() {
  if (S.nome != null && S.des) {
    // sem um lugar, o link acabaria no ponto de descer: pergunta uma vez, e dá para não dizer
    const j = ultBus(); if (j < 0 || temLugar() || NAV.fp || NAV.perg) { shareGo(); return; }
    NAV.perg = 1; rumo(shareGo, `<div class="bs pe"><button class="btn" type="button" data-act="shSo">${semB(NAV.I[j]) ? 'Compartilhar sem dizer para onde' : 'Compartilhar só até o ponto'}</button></div>`); return;
  }
  modal('Compartilhar a viagem', `<p class="pd">Como você quer aparecer para quem abrir o link?</p>${nomeCampo('snm')}${quemHTML()}<div class="bs pe"><button class="btn p" type="button" data-act="shName">${ic('share')}Criar o link</button></div>`); quemAnda();
  if (S.nome == null) setTimeout(() => { const f = $('#snm'); if (f) f.focus(); }, 60); // quem já disse o nome só escolhe o desenho: o teclado não precisa abrir
}
async function shareGo() {
  if (!SITE && (await viewerUp()) === false) {
    const P = pos(), g = NAV && NAV.I[NAV.i], ll = NAV && NAV.phase === 'ride' ? G.pointAt(C.geom(g.p), NAV.s) : P ? [P.lat, P.lon] : null;
    modal('Compartilhar a viagem', `<p class="pd">A página do link ao vivo não está respondendo agora, então o link não abriria para a outra pessoa. Tente de novo daqui a pouco.</p>${ll ? `<div class="bs"><button class="btn p" type="button" data-act="shNow" data-p="${fix6(ll[0])},${fix6(ll[1])}">${ic('share')}Mandar minha posição de agora</button></div>` : ''}`);
    return;
  }
  let s; try { s = await G.fromCode(G.newCode()); } catch (e) { toast('Este celular não conseguiu criar o link.'); return; }
  if (!NAV || S.share) return; // a viagem acabou, ou foi um toque duplo
  S.share = { code: s.code, topic: s.topic, key: s.key, own: G.newOwn(), base: SITE ? location.origin + '/' : linkBase(), sent: null, err: '' }; store.set('share', S.share); shareSend(); publish(true); navPaint();
}
function sendText(t) {
  if (NATIVE) { try { NATIVE.share(t); return; } catch (e) { /* tenta o do navegador */ } }
  if (!navigator.share) { copyText(t); return; }
  // o navegador só abre a lista de apps logo depois de um toque: se demorou para criar o link, pede outro toque
  navigator.share({ text: t }).catch(e => { if (e && e.name === 'NotAllowedError') sendModal(t); });
}
const copyText = t => navigator.clipboard.writeText(t).then(() => toast('Mensagem copiada. Agora é só colar na conversa.'), () => sendModal(t));
let SEND = '';
function sendModal(t) {
  SEND = t;
  modal('Mandar a mensagem', `<p class="pd" style="white-space:pre-wrap;overflow-wrap:anywhere;user-select:text">${esc(t)}</p><div class="bs" style="flex-direction:column">${navigator.share ? `<button class="btn p" type="button" data-act="sendGo">${ic('share')}Escolher para quem mandar</button>` : ''}<button class="btn" type="button" data-act="sendCopy">${ic('copy')}Copiar</button></div>`);
}
function shareSend() {
  if (!S.share || !NAV) return;
  const to = goalName(), bus = NAV.I.some(g => g.k === 'b');
  sendText(`Estou a caminho${to && to !== 'destino' ? ' ' + G.ofAt(to) : ''}${NAV.eta ? `, com chegada prevista às ${clk(NAV.eta)}` : ''}. Acompanhe ${bus ? 'minha viagem de ônibus' : 'meu caminho'} em tempo real:\n${G.linkFor(S.share.base || HOME, S.share)}`);
}
// o que vai no link, e a lista de etapas desta tela: onde a pessoa está, o que já aconteceu e a hora do que falta (diario.js)
function snapShare() {
  const now = Date.now(), g = NAV.I[NAV.i], P = pos(), m = g.k === 'w' ? g.r.m : C.geom(g.p), rd = NAV.phase === 'ride', A = g.k === 'b' && C.stop(g.p.st[g.a]), b = NAV.bus, q = NAV.din ? ['dentro', NAV.din.t] : E.situacao(NAV, now) || (talvez(now) ? ['saida', b.at - 6e5] : null), min = v => v == null ? null : Math.floor(v / 6e4);
  const ll = NAV.fp ? NAV.fl : NAV.phase === 'wait' ? noTerminal() || (P ? [P.lat, P.lon] : [A.lat, A.lon]) : P && NAV.d > (rd ? 120 : 35) ? [P.lat, P.lon] : G.pointAt(m, NAV.s);
  return { v: 2, t: now, st: rd && NAV.fired.a0 ? 'off' : NAV.phase, nm: S.nome || '', ds: PE.qual(S.des) === 'm' ? 'm' : undefined, la: fix6(ll[0]), lo: fix6(ll[1]), hd: Math.round(G.headingAt(m, NAV.s)), eta: NAV.eta ? Math.round(NAV.eta) : null, e0: min(NAV.eta0), i: NAV.i, left: rd && !semB(g) ? E.faltam(g, NAV.s)[0] : null, m: g.k === 'w' ? Math.round(Math.max(0, m.len - NAV.s)) : null, sim: NAV.sim ? 1 : 0, gps: P ? 1 : 0,
    H: diario(), P: NAV.I.slice(NAV.i).map((_, k) => (NAV.prev[NAV.i + k] || [null, null]).map(min)),
    B: rd ? (q && q[0] === 'saindo' && NAV.sai > now ? [min(NAV.sai), 1] : null) : b && b.at && b.i <= NAV.i + 1 ? [min(b.at), b.live ? 1 : 0] : null, q: q ? [q[0], Math.round(q[1] / 1000)] : null };
}
const diario = () => NAV.H.slice(0, 1).concat(NAV.H.slice(1).slice(-15)).map(h => h.c === 'i' || h.c === 'm' ? [h.c, Math.round(h.t / 1000)] : [h.c, Math.round(h.t / 1000), String(h.a || '').slice(0, 48), typeof h.b === 'number' ? h.b : String(h.b || '').slice(0, 48)].concat(h.so ? [h.so] : []));
// as partes da viagem e o destino
function partsShare() {
  const last = NAV.I[NAV.I.length - 1], D1 = NAV.fp ? null : last.k === 'w' ? last.to : !semB(last) ? C.stop(last.p.st[last.b]) : null;
  return { to: D1 ? [goalName().slice(0, 60), fix6(D1.lat), fix6(D1.lon)] : null, L: NAV.I.map(g => g.k === 'w' ? ['w', (g.to.name || '').slice(0, 48)] : ['b', g.p.L.n, col(g.p.L), g.p.dest, ponto(g, g.a).slice(0, 48), semB(g) ? '' : ponto(g, g.b).slice(0, 48)].concat(g.tw && g.tw.length && !(NAV.phase === 'ride' && g === NAV.I[NAV.i]) ? [names(g).slice(1, 6).join(' ')] : [])) };
}
// e o desenho do caminho que falta, resumido até caber na mensagem
const bytes = o => new TextEncoder().encode(JSON.stringify(o)).length;
function snapRoute(x) {
  Object.assign(x, partsShare()); if (NAV.fp) { x.rt = []; return; } const max = Math.min(2300, 4250 - bytes(x));
  for (const tol of [12, 25, 50, 100, 200, 400, 700]) {
    x.rt = NAV.I.slice(NAV.i).map((g, j) => {
      if (g.k === 'b' && g.b == null) return null;
      const m = g.k === 'w' ? g.r.m : C.geom(g.p), s0 = j === 0 && NAV.phase !== 'wait' ? Math.max(0, NAV.s - 60) : g.k === 'w' ? 0 : g.p.s[g.a], s1 = g.k === 'w' ? m.len : g.p.s[g.b] + 5;
      return [NAV.i + j, G.encodePoly(G.simplify(G.slice(m, s0, Math.max(s0 + 5, s1)), tol))];
    }).filter(Boolean);
    if (bytes(x.rt) < max) break;
  }
}
const sealFor = async (sh, x) => { if (SHK.id !== sh.key) { SHK.key = await G.importKey(sh.key); SHK.id = sh.key; } return G.seal(SHK.key, x); };
async function publish(force) {
  const sh = S.share, now = Date.now(); if (!sh || !NAV || pubBusy) return;
  const l = sh.sent, dt = l ? now - l.at : 1e9;
  if (!force && (dt < 4e3 || now < (sh.retry || 0))) return;
  const x = snapShare(), gap = sh.seen ? 1e4 : 3e4; // ninguém com o link aberto: manda menos, para poupar internet e bateria
  const de = l ? Math.abs((l.eta || 0) - (x.eta || 0)) : 0, qk = x.q ? x.q[0] : '', turn = !l || l.st !== x.st || l.i !== x.i || l.hv !== NAV.hv || (l.q !== qk && dt >= 8e3);
  // mudou a parte da viagem ou a hora de chegada: manda logo
  if (!(force || turn || de >= 12e4 || ((de >= 6e4 || (l.left !== x.left && x.left != null && x.left <= 3)) && dt >= 12e3) || (dt >= gap && (G.dist(l.la, l.lo, x.la, x.lo) >= 25 || dt >= 9e4)))) return;
  pubBusy = true; const hv = NAV.hv;
  try {
    snapRoute(x);
    let box = await sealFor(sh, x); if (box.length > 5900) { x.rt = x.rt.slice(0, 1); box = await sealFor(sh, x); } if (box.length > 5900) { delete x.rt; box = await sealFor(sh, x); }
    sh.seen = await RT.publish(sh.topic, box, sh.own, sh.base || HOME);
    if (S.share === sh) { sh.sent = { at: now, la: x.la, lo: x.lo, st: x.st, i: x.i, left: x.left, eta: x.eta, hv, q: qk }; sh.err = ''; sh.fails = 0; sh.retry = 0; }
  } catch (e) { sh.err = (e && e.message) || 'sem conexão'; sh.fails = (sh.fails || 0) + 1; sh.retry = now + Math.min(e && e.busy ? 6e5 : 12e4, 1e4 * Math.pow(2, sh.fails - 1)); }
  finally { pubBusy = false; }
}
// fim: 'arrived' (chegou), 'cancelled' (cancelou) ou 'ended' (parou de compartilhar)
function shareEnd(st) {
  const sh = S.share; if (!sh) return;
  store.set('fim', { topic: sh.topic, key: sh.key, own: sh.own, base: sh.base, m: Object.assign({ v: 2, t: Date.now(), st, nm: S.nome || '', to: NAV ? goalName().slice(0, 60) : '' }, NAV && st === 'arrived' ? { H: diario() } : {}, NAV && NAV.fp && st === 'arrived' ? { ch: chegouAs() } : {}) });
  S.share = null; store.set('share', null); sendEnd(0);
}
// o aviso de fim tem de chegar: tenta até conseguir, mesmo que o app feche e abra depois
let endT = 0;
async function sendEnd(n) {
  clearTimeout(endT);
  const f = store.get('fim', null); if (!f) return;
  if (Date.now() - f.m.t > 12 * 36e5 || !f.own) { store.set('fim', null); return; }
  try {
    const box = await G.seal(await G.importKey(f.key), f.m);
    await RT.publish(f.topic, box, f.own, f.base || HOME);
    const c = store.get('fim', null); if (c && c.topic === f.topic) store.set('fim', null);
  } catch (e) { endT = setTimeout(() => sendEnd(n + 1), Math.min(6e4, 4000 * Math.pow(1.6, n))); }
}
window.addEventListener('online', () => { sendEnd(0); if (S.share) { S.share.retry = 0; publish(); } }); // a internet voltou: o link não espera a próxima tentativa

// ---------- busca ----------
let qT = 0;
const PH = 'Linha, ponto ou destino';
function clearQ() { $('#q').value = ''; S.q = ''; S.viaQ = ''; if (S.pickQ || $('#q').placeholder !== PH) { S.pickQ = false; $('#q').placeholder = PH; } $('#q').blur(); route(); }
const KI = { terminal: 'bus', setor: 'pin', cidade: 'pin', rua: 'pin', lugar: 'pin', estab: 'pin', ponto: 'bus' };
let RES = [], fxT = 0;
// no site a lista de estabelecimentos é baixada só quando faz falta. Enquanto ela não chega, a busca não diz que não achou; se ninguém a pediu ("t 9" é rua),
// não fala dela. tem: já há algo na tela
const chegando = (q, tem) => SITE && (estP || estBad) && q.trim().length >= 2 && C.ready().lug && !C.ready().est ? `<p class="pd mut sm">${estP ? (tem ? 'Buscando também nos estabelecimentos…' : 'Procurando nos estabelecimentos…') : 'A lista de estabelecimentos não carregou. ' + AGAIN}</p>` : '';
const CARREGA = '<p class="pd mut">Carregando setores, ruas e lugares…</p>';
// full: também tenta corrigir a digitação (depois de uma pausa, porque é mais demorado)
function onQ(full) {
  const q = $('#q').value; S.q = q; clearTimeout(fxT); full = full === true;
  chrome({ busca: 1 }); setSnap('pag');
  if (!q.trim()) { if (S.pickQ) askWhere(); else if (S.viaQ) goWhere(S.viaQ); else show(dicas()); return; }
  if (!SITE || (/[a-zà-ú]{2}/i.test(q) && Date.now() - estBad > 5000)) loadEst(); // no site a lista é baixada só quando faz falta
  const lines = S.pickQ || S.viaQ ? [] : C.searchLines(q).slice(0, 8);
  RES = q.trim().length >= 2 ? C.search(q, S.me, 26, !full) : [];
  if (RES.weak && !full) fxT = setTimeout(() => { if (S.q === q) onQ(true); }, 260);
  const num = /^\s*\d+\s*$/.test(q), P = RES.map((r, i) => ({ r, i })), pt = P.filter(x => x.r.kind === 'ponto'), pl = P.filter(x => x.r.kind !== 'ponto');
  const pre = num && q.trim().length >= 3 && !S.pickQ ? C.N.S.id.map((id, i) => [id, i]).filter(([id]) => id.startsWith(q.trim()) && id !== q.trim()).slice(0, 4) : [];
  const near = S.me && pl.length > 1, isL = num || !pl.length || (lines.length && G.lineKey(lines[0].n) === G.lineKey(q));
  const hL = lines.length ? `<div class="hd">${lines.length > 1 ? 'Linhas' : 'Linha'}</div>${lines.slice(0, isL ? 8 : 6).map(l => lineRow(l)).join('')}` : '';
  const hP = (pt.length || pre.length) && !S.pickQ ? `<div class="hd">Número do ponto</div>${pt.map(x => stopRow(x.r.stop)).join('')}${pre.map(([, i]) => stopRow(i)).join('')}` : '';
  const hG = pl.length ? `<div class="hd">${S.pickQ ? 'Você está em' : 'Ir para'}</div>${pl.slice(0, num ? 6 : lines.length ? 12 : 26).map(({ r, i }) => `<button class="row" type="button" data-r="${i}">${ic(KI[r.kind])}<span class="t"><span class="nm">${esc(r.name)}</span><span class="s">${esc(r.sub)}</span></span>${near ? `<span class="e">${fm(G.dist(S.me.lat, S.me.lon, r.lat, r.lon))}</span>` : ''}</button>`).join('')}` : '';
  // número: linha e ponto primeiro; texto: lugares primeiro
  const seus = lugares(q); // os que ela guardou, antes de tudo
  let h = seus + (RES.fix ? `<p class="pd sm mut" style="padding-bottom:0">Resultados para <b>${esc(RES.fix)}</b></p>` : '') + (isL ? hL + hP + hG : hG + hL);
  if (!h && RES.weak && !full) h = '<p class="pd mut">Procurando…</p>';
  if (!num) h += chegando(q, h);
  if (!h) h = C.ready().lug ? `<p class="pd"><b>Nada encontrado para “${esc(q)}”.</b></p><p class="pd mut" style="padding-top:0">Tente o número da linha, o código que fica na placa do ponto, o setor ou a rua.${!C.ready().est && (!SITE || estP) ? ' A lista de estabelecimentos ainda está carregando.' : ''}</p>` : CARREGA;
  show(h);
}
function pickRes(r) {
  const o = { lat: r.lat, lon: r.lon, name: r.name, sub: r.sub, term: r.kind === 'terminal' ? r.name : '', label: r.name + (r.sub && r.kind !== 'terminal' ? ', ' + r.sub.split(',')[0] : '') };
  $('#q').value = ''; S.q = ''; $('#q').placeholder = PH; $('#q').blur();
  if (S.pickQ) { S.pickQ = false; $('#q').placeholder = PH; setMe(o.lat, o.lon, o.label, 'addr'); return; }
  setDest(o, S.viaQ); S.viaQ = '';
}
function setDest(o, via) { S.dest = o; store.set('dest', o); if (!o.lug) S.rec = [o].concat(S.rec.filter(q => q.name !== o.name || G.dist(q.lat, q.lon, o.lat, o.lon) > 200)).slice(0, 6); store.set('rec2', S.rec); S.via = via || ''; PL = null; go('#destino'); }
// acc: o erro da posição, em metros. Marcada no mapa ela é exata; pelo nome do lugar, não
function setMe(lat, lon, label, src, acc) { S.me = { lat, lon, label, src, acc: acc == null ? src === 'pick' ? 4 : 30 : acc, at: Date.now() }; store.set('me', S.me); if (SITE) SITE.near(lat, lon); S.lk = {}; PL = PLL = null; CUT.clear(); drawMe(); route(); }
function hoodAt(la, lo) { const s = C.near(la, lo, 1, 2500)[0], t = s && C.N.T[C.N.tm[s.i]]; return s ? 'Perto de ' + (t ? t.name : C.stopName(s.i)) + ', ' + (C.N.hn[C.N.S.h[s.i]] || '') : 'Local marcado no mapa'; } // no terminal, sem dizer a plataforma: o GPS não sabe
function useGps() {
  if (!navigator.geolocation || IN_CLAUDE) { toast(IN_CLAUDE ? 'O GPS só funciona no app do celular. Digite o endereço ou marque no mapa.' : 'Este aparelho não informou a localização.'); if (IN_CLAUDE) askWhere(); return; }
  toast('Procurando a sua localização…');
  leGps((a, b, acc, n) => {
    if (n) { melhora(a, b, acc); return; }
    gpsAt = Date.now();
    if (!C.near(a, b, 1, 3e4).length) { toast('Você está fora da Grande Goiânia. Digite um endereço da região ou marque no mapa.'); return; }
    // computador sem GPS adivinha pela internet, com erro de quilômetros: isso apontaria o ponto errado
    if (acc > 1500) { toast(`Este aparelho não sabe onde você está: o erro é de ${fm(acc)}. Digite o endereço ou marque no mapa.`); askWhere(); return; }
    setMe(a, b, hoodAt(a, b).replace('Perto de ', ''), 'gps', acc); if (!plataformas()) center([a, b], 16); if (acc > 250) toast(`Localização aproximada, com erro de até ${fm(acc)}. Confira no mapa.`);
  }, e => toast(e.code === 1 ? 'A localização está bloqueada. ' + (SITE ? 'Libere no cadeado ao lado do endereço do site ou digite onde você está.' : 'Libere nas configurações do celular ou digite o endereço.') : 'O GPS não respondeu. Tente de novo em lugar aberto.'));
}
function askWhere() { S.pickQ = true; const q = $('#q'); q.value = ''; q.placeholder = 'Onde você está?'; chrome({ busca: 1 }); setSnap('pag'); show(`<div class="bs" style="padding-top:14px">${IN_CLAUDE ? '' : `<button class="btn p" type="button" data-act="gps">${ic('mira')}Usar o GPS</button>`}<button class="btn" type="button" data-act="pick">${ic('pin')}Marcar no mapa</button></div><p class="pd mut">Ou digite a rua, o setor ou um lugar perto de você.</p>${S.lug.length ? lugares() : ''}`); q.focus(); }
// pergunta o destino. via: a linha que a pessoa abriu e passa longe, para ter preferência ('*': nenhuma)
function goWhere(via) { S.viaQ = typeof via === 'string' ? via : S.L.n; const q = $('#q'); q.value = ''; q.placeholder = 'Para onde você vai?'; chrome({ busca: 1 }); setSnap('pag'); show(lugares() + (recentes() || '<p class="pd mut">Digite o setor, a rua, o lugar ou o número do ponto para onde você vai.</p>')); q.focus(); }
function recentes() { // sem repetir os que ela guardou
  const R = S.rec.map((o, i) => S.lug.some(q => G.dist(q.lat, q.lon, o.lat, o.lon) < 30) ? '' : `<button class="row" type="button" data-rec="${i}">${ic('clock')}<span class="t"><span class="nm">${esc(o.name)}</span>${o.sub ? `<span class="s">${esc(o.sub)}</span>` : ''}</span></button>`).join('');
  return R && `<div class="hd">Lugares recentes</div>${R}`;
}
// tocou na busca e ainda não digitou nada
const dicas = () => { const F = S.fav.map(n => C.line(n)).filter(Boolean); return lugares() + (S.lug.length ? guardaRow() : '') + (F.length ? `<div class="hd">Favoritas</div>${F.map(l => lineRow(l)).join('')}` : '') + recentes() + (F.length && S.rec.length ? '' : '<p class="pd mut">Digite o número da linha, o código da placa do ponto, um setor, uma rua ou um lugar.</p>'); };
function whenModal() {
  const d = new Date((S.when || Date.now() + 6e5) - 3 * 36e5).toISOString().slice(0, 16);
  modal('Quando você vai sair?', `<div class="bs" style="padding-top:0"><button class="btn${S.when ? '' : ' p'}" type="button" data-act="whenNow">Agora</button></div><div class="pd"><label class="sm mut" for="wt">Ou escolha o dia e a hora</label><input class="fld" id="wt" type="datetime-local" value="${d}" style="margin-top:6px"></div><div class="bs"><button class="btn" type="button" data-act="whenOk">${ic('check')}Usar este horário</button></div>`);
}
function setWhen(ms) { S.when = ms; PL = null; dlg.close(); if (S.view === 'planejar') vPlanejar(); else vPlan(); }
function startPick(q) { const lug = q === 'lug', c = lug && LG.lat != null ? LG : S.me; S.pickFor = lug ? 'lug' : 'me'; S.pickQ = false; $('#q').placeholder = PH; $('#q').value = ''; $('#q').blur(); $('#pick').hidden = false; VIZ = null; clearMap(); chrome({ volta: 1, tit: 'Marque no mapa' }); setSnap('min'); show(`<p class="pd">Arraste o mapa até o alfinete ficar ${lug ? 'no lugar certo' : 'onde você está'}.</p><div class="bs"><button class="btn p" type="button" data-act="pickOk">${ic('check')}${lug ? 'É aqui' : 'Estou aqui'}</button></div>`); if (c) center([c.lat, c.lon], lug ? 18 : 16.5); else if (map.getZoom() < 14) map.setZoom(14); }
function endPick(ok) { const sz = map.getSize(); let ll = null; if (ok) { const x = desk() ? sz.x / 2 + 200 : sz.x / 2, y = desk() ? sz.y / 2 : (sz.y - shPx) / 2; ll = map.containerPointToLatLng([x, y]); } const lug = S.pickFor === 'lug'; S.pickFor = ''; $('#pick').hidden = true; if (ll && !lug) setMe(ll.lat, ll.lng, hoodAt(ll.lat, ll.lng), 'pick'); else route(); if (ll && lug && LG) { poeLG(ll.lat, ll.lng, 0); LG.mapa = true; guardaM(); } }

// ---------- lugares guardados ----------
// Casa, trabalho ou o nome que a pessoa quiser, quantos ela quiser: { name, lat, lon, sub }, com casa e trabalho na frente. Ficam só no aparelho
// (lc2.lug), e aparecem antes de tudo quando ela vai dizer para onde vai. Em uma viagem compartilhada, quem tem o link vê o que for o destino
const chaveLug = n => C.nrm(n) || n, lugIc = n => ({ casa: 'casa', trabalho: 'maleta', servico: 'maleta' }[C.nrm(n)] || 'star');
const lugMiolo = o => `<span class="q">${ic(lugIc(o.name))}</span><span class="t"><span class="nm">${esc(o.name)}</span><span class="s">${esc(o.sub)}</span></span>`;
const aqui = () => S.me && S.lug.find(o => G.dist(o.lat, o.lon, S.me.lat, S.me.lon) < 60); // em qual deles ela está
const guardaRow = sempre => aqui() && !sempre ? '' : `<button class="row" type="button" data-act="guarda"><span class="q">${ic('mais')}</span><span class="t"><span class="nm">Guardar onde estou agora</span><span class="s">Como casa, trabalho ou o nome que quiser</span></span></button>`;
function lugares(q) { // q: o que ela já escreveu; sem nada, a lista inteira
  const f = q && ' ' + C.nrm(q), R = S.lug.map((o, i) => f && !(' ' + C.nrm(o.name)).includes(f) ? '' : `<button class="row" type="button" data-lug="${i}">${lugMiolo(o)}${S.me ? `<span class="e">${fm(G.dist(S.me.lat, S.me.lon, o.lat, o.lon))}</span>` : ''}</button>`).join('');
  return R ? `<div class="hd">Seus lugares</div>${R}` : q == null && !S.lug.length ? `<div class="hd">Seus lugares</div>${guardaRow()}` : '';
}
function poeLugares(v) { const o = n => ['casa', 'trabalho'].indexOf(C.nrm(n)) + 1 || 3; S.lug = v.sort((a, b) => o(a.name) - o(b.name)); store.set('lug', S.lug); if (document.body.classList.contains('busca')) onQ(); else if (S.view === 'home') vHome(true); else if (S.view === 'fav') vFav(); else if (S.view === 'planejar') vPlanejar(); }
let LG = null; // o que está sendo guardado: { i: o que já existe e vai mudar de lugar, lat, lon, acc, sub, err: o GPS não veio, mapa: foi marcado no mapa }
function poeLG(lat, lon, acc) { Object.assign(LG, { lat, lon, acc, sub: hoodAt(lat, lon), err: 0 }); }
function guarda(i) {
  LG = { i }; const m = S.me; if (m && m.src === 'gps' && m.acc != null && Date.now() - m.at < 6e4) poeLG(m.lat, m.lon, m.acc);
  if (IN_CLAUDE || !navigator.geolocation) LG.err = 2;
  else leGps((lat, lon, acc) => { melhora(lat, lon, acc); if (LG && !LG.mapa && (LG.lat == null || acc <= LG.acc || G.dist(lat, lon, LG.lat, LG.lon) > acc + LG.acc)) { poeLG(lat, lon, acc); pintaLG(); } }, e => { if (LG && LG.lat == null) { LG.err = e.code; pintaLG(); } });
  guardaM();
}
function guardaM() {
  const o = S.lug[LG.i], linha = n => { const j = S.lug.find(q => chaveLug(q.name) === chaveLug(n)); return `<button class="row" type="button" data-nome="${n}"><span class="q">${ic(lugIc(n))}</span><span class="t"><span class="nm">${n}</span>${j ? `<span class="s">Já guardado: ${esc(j.sub[0].toLowerCase() + j.sub.slice(1))}</span>` : ''}</span>${ic('chev')}</button>`; };
  modal(o ? `Novo lugar: ${o.name}` : 'Guardar onde você está', `<div id="lgp"></div>${o ? `<div class="bs"><button class="btn p" type="button" data-act="lugTroca">${ic('check')}Usar este lugar</button></div>`
    : `<div class="hd">Com que nome?</div>${linha('Casa')}${linha('Trabalho')}<div class="pd"><label class="sm mut" for="lgn">Ou escreva outro nome</label><div class="lgn"><input class="fld" id="lgn" maxlength="30" placeholder="Academia, escola, igreja" autocomplete="off"><button class="btn p" type="button" data-act="lugOk">Guardar</button></div></div>`}<p class="pd sm mut" style="padding-top:0">Fica só neste aparelho.</p>`);
  pintaLG();
}
function pintaLG() { // a posição de agora, e se já dá para guardar
  const e = $('#lgp'); if (!e || !dlg.open) return; const tem = LG.lat != null && LG.acc <= 1500;
  e.innerHTML = `<div class="row">${ic('pin')}<span class="t"><span class="nm">${tem ? esc(LG.sub) : LG.err === 1 ? 'A localização está bloqueada' : LG.err || LG.lat != null ? 'O aparelho não sabe onde você está' : 'Procurando a sua localização…'}</span>${tem ? LG.mapa ? '' : `<span class="s${LG.acc > 30 ? ' warn' : ''}">${LG.acc > 30 ? `O GPS pode estar errando até ${fm(LG.acc)}. Confira no mapa` : 'Posição do GPS'}</span>` : LG.err ? `<span class="s">${LG.err === 1 ? GPSOFF + ' Ou marque' : 'Marque'} o lugar no mapa.</span>` : ''}</span><button type="button" class="e lk" data-act="lugMapa">${tem ? 'Ver no mapa' : 'Marcar no mapa'}</button></div>`;
  dlg.querySelectorAll('[data-nome],[data-act=lugOk],[data-act=lugTroca]').forEach(b => { b.disabled = !tem; });
}
function guardaLug(nome) { // um nome que já existe muda de lugar, com o sim dela
  nome = String(nome).replace(/\s+/g, ' ').trim().slice(0, 30).trim(); if (!nome || !LG || LG.lat == null) return;
  const { lat, lon, sub } = LG, j = S.lug.findIndex(o => chaveLug(o.name) === chaveLug(nome)), o = S.lug[j], f = () => { LG = null; if (dlg.open) dlg.close(); poeLugares(o ? S.lug.map(q => q === o ? { name: o.name, lat, lon, sub } : q) : S.lug.concat({ name: nome, lat, lon, sub })); toast(`Guardei este lugar como ${o ? o.name : nome}.`); };
  if (o) confirma(`Trocar o lugar de ${o.name}?`, `Hoje: ${esc(o.sub)}.<br>Novo: ${esc(sub)}.`, 'Trocar', f); else f();
}
function lugE(t) { const i = +t.dataset.i, o = S.lug[i], b = (act, c, a, st) => `<button class="row" type="button" data-act="${act}" data-i="${i}">${ic(c)}<span class="t nm"${st || ''}>${a}</span></button>`; modal(o.name, `<p class="pd sm mut" style="padding-top:0">${esc(o.sub)}</p><div class="pd" style="padding-top:0"><label class="sm mut" for="lgn">Nome</label><div class="lgn"><input class="fld" id="lgn" maxlength="30" autocomplete="off" value="${esc(o.name)}"><button class="btn" type="button" data-act="lugNome" data-i="${i}">Mudar</button></div></div>${b('lugAqui', 'mira', 'Trocar para onde estou agora')}${b('lugApaga', 'x', 'Apagar', ' style="color:var(--bad)"')}`); }
function lugNome(t) {
  const i = +t.dataset.i, n = $('#lgn').value.replace(/\s+/g, ' ').trim(); if (!n) return;
  if (S.lug.some((o, k) => k !== i && chaveLug(o.name) === chaveLug(n))) { toast('Já existe um lugar com esse nome.'); return; }
  dlg.close(); poeLugares(S.lug.map((o, k) => k === i ? Object.assign({}, o, { name: n }) : o));
}
function lugApaga(t) { const o = S.lug[+t.dataset.i]; confirma(`Apagar ${o.name}?`, 'O lugar sai da sua lista neste aparelho.', 'Apagar', () => poeLugares(S.lug.filter(q => q !== o))); }

// ---------- janelas ----------
const dlg = $('#dlg');
function modal(t, h) { dlg.className = ''; dlg.innerHTML = `<div class="h"><span>${esc(t)}</span><button type="button" data-act="close" aria-label="Fechar">${ic('x')}</button></div>${h}`; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
let stopCb = null, LUG = [], chT = 0, chP = null; // chP: refaz a lista aberta
// Escolher um ponto da linha p, do from em diante. lug: também vale um lugar, guardado ou digitado; ela diz o que fazer com ele, { k: ponto, txt },
// ou null se ele não serve. Com p null, só lugares. alem: um botão embaixo. cb(ponto, lugar)
function chooseStop(p, from, title, cb, lug, alem) {
  stopCb = cb; LUG = []; const ph = !lug ? 'Filtrar por rua, setor ou número' : p ? 'Lugar, rua ou número do ponto' : 'Rua, setor ou nome do lugar';
  modal(title, `<div class="pd"><input class="fld" id="sf" type="search" placeholder="${ph}" aria-label="${ph}"></div><div id="sl"></div>${alem || ''}`);
  const pt = full => {
    const e = $('#sf'), v = e ? e.value : '', f = C.nrm(v); let h = '', mais = ''; clearTimeout(chT); if (!e) return;
    if (lug) {
      if (f && (!SITE || (/[a-zà-ú]{2}/i.test(v) && Date.now() - estBad > 5000))) loadEst();
      const P = NAV && (pos() || (NAV.fp && { lat: NAV.fl[0], lon: NAV.fl[1] })), R = f.length > 1 ? C.search(v, P || S.me, 200, full !== true) : [], B = R.filter(r => r.kind !== 'ponto'); LUG = []; for (const o of S.lug.filter(o => !f || (' ' + C.nrm(o.name)).includes(' ' + f)).concat(B)) { const x = lug(o); if (x && LUG.push({ o, x }) >= (f ? 8 : 6)) break; }
      if (R.weak && full !== true) chT = setTimeout(pt, 260, true);
      h = LUG.map(({ o, x }, i) => `<button class="row" type="button" data-sl="${i}">${o.kind ? ic(KI[o.kind]) : `<span class="q">${ic(lugIc(o.name))}</span>`}<span class="t"><span class="nm">${esc(o.name)}</span><span class="s">${esc(o.kind ? `${o.sub}. ${x.txt}` : x.txt)}</span></span></button>`).join('');
      if (B.length && !LUG.length && p) h = `<p class="pd sm mut">O ${esc(p.L.n)} não passa perto de nenhum lugar com esse nome.</p>`;
      if (/[a-zà-ú]/i.test(v)) mais = C.ready().lug ? chegando(v, h) : CARREGA;
    }
    const st = !p ? '' : p.st.map((i, k) => k < from ? '' : f && !(' ' + C.nrm(C.stopName(i) + ' ' + C.stopSub(i) + ' ' + C.N.S.id[i])).includes(' ' + f) ? '' : `<button class="row" type="button" data-sk="${k}"><span class="t"><span class="nm">${esc(C.stopName(i))}</span><span class="s">${C.N.S.id[i]}, ${esc(C.stopSub(i))}</span></span></button>`).join('');
    $('#sl').innerHTML = h + mais + (st && lug ? `<div class="hd">${h ? 'Ou escolha o ponto' : 'Pontos do ' + esc(p.L.n)}</div>` : '') + st || `<p class="pd mut">${!p ? f ? 'Não achei nenhum lugar com esse nome.' : 'Digite para onde você vai.' : 'Nenhum ponto com esse nome neste sentido.'}</p>`;
  };
  $('#sf').oninput = lug ? () => { clearTimeout(chT); chT = setTimeout(pt, 110); } : pt; pt(); chP = pt;
}
function tableModal() {
  const L0 = S.L, f = L0.f, now = C.clock();
  let h = '';
  if (!f) h = `<p class="pd">${FLAG[L0.flag] || 'A RMTC não publica a tabela de horários desta linha'}.</p>`;
  else if (f.n) h = `<div class="hd">Todos os dias</div><div class="pd" style="padding-top:0"><table><tr><td>Primeira saída</td><td>${C.hhmm(f.n[0])}</td></tr><tr><td>Intervalo</td><td>a cada ${f.n[2]} min</td></tr><tr><td>Última saída</td><td>${C.hhmm(f.n[1])}</td></tr></table></div>`;
  else for (const k of [now.k, ...['u', 's', 'd'].filter(x => x !== now.k)]) {
    const x = f[k]; if (x === undefined) continue;
    h += `<div class="hd">${DIA[k][0].toUpperCase() + DIA[k].slice(1)}${k === now.k ? '<span class="mut sm" style="font-weight:400">hoje</span>' : ''}</div><div class="pd" style="padding-top:0">${x === 0 ? '<p class="bad">Não circula.</p>' : `<table>${x.a != null && !x.p ? `<tr><td>Primeira saída</td><td>${C.hhmm(x.a)}</td></tr>` : ''}${x.b.map(b => `<tr><td>${C.hhmm(b[0])} às ${b[1] >= 1560 ? 'fim' : C.hhmm(b[1])}</td><td>${every(b)}</td></tr>`).join('')}${x.z != null && !x.p ? `<tr><td>Última saída</td><td>${C.hhmm(x.z)}</td></tr>` : ''}</table>`}</div>`;
  }
  if (f && f.x) h += f.x.map(x => `<p class="pd sm">${esc(x[0])}: ${esc(x[1])}</p>`).join('');
  if (f && f.o) h += `<p class="pd sm mut">${esc(f.o)}</p>`;
  modal(`Linha ${L0.n}`, h + `<p class="pd sm mut">Tabela publicada pela RMTC, baixada em ${C.N.v.split('-').reverse().join('/')}.</p>`);
}
// ---------- menu e ajustes ----------
const TEMA = { '': 'Igual ao do celular', light: 'Claro', dark: 'Escuro' };
function menu() {
  const m = (act, i, a, b) => `<button class="row" type="button" data-act="${act}">${ic(i)}<span class="t"><span class="nm">${a}</span>${b ? `<span class="s">${b}</span>` : ''}</span></button>`, ver = versao();
  dlg.className = 'gav';
  dlg.innerHTML = `<div class="mrc"><i>${ic('logo')}</i>${NOME}</div>${UP[0] === 'pronta' ? m('upNow', 'down', 'Atualização pronta', 'Toque para usar agora') : UP[0] === 'espera' ? m('upGet', 'down', `Atualização de ${esc(UP[1])} MB`, 'Baixa sozinha no Wi-Fi. Toque para baixar agora') : ''}${m('favs', 'star', 'Favoritas', 'Linhas, pontos e lugares guardados')}${m('avisoM', 'sino', 'Aviso de descer', S.aviso === 'voz' ? 'Escrito e com voz' : 'Escrito')}${m('temaM', 'gear', 'Cores do app', TEMA[store.get('tema', '') || ''])}${m('nomeM', 'share', 'Seu nome e desenho', S.nome ? esc(S.nome) : 'Sem nome')}${SN && NATIVE && NATIVE.sinais && !NAV ? m('testeM', 'bus', 'Teste no terminal', 'Entrar com o ônibus parado') : ''}${PI.quantas() ? m('piM', 'bus', 'O tempo das suas viagens', aprendi()) : ''}${LIVE ? m('confM', 'clock', 'Conferindo a RMTC', (n => n ? `${n} ônibus ${n > 1 ? 'conferidos' : 'conferido'}` : 'Quanto ela erra')(Object.values(CNF).reduce((s, v) => s + v.length, 0))) : ''}<hr>${ver ? m('upLook', 'down', 'Procurar atualização', `Versão ${esc(ver)}${esH ? `, última procura às ${clk(esH)}` : ''}`) : SITE && ANDROID ? m('getApp', 'down', 'Baixar o app para Android') : canInstall() ? m('telaIni', 'down', 'Deixar na tela inicial') : ''}${m('indica', 'out', 'Mandar o app para alguém')}${m('sobre', 'info', 'Sobre o app e os dados')}`;
  if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0;
}
// os pontos invisíveis: o que o app já mediu nas viagens dela
const aprendi = () => { const m = PI.metros(); return `${m < 1e3 ? 'Menos de 1 km medido' : `${Math.round(m / 1e3)} km medidos`} nas suas viagens`; };
const piM = () => modal('O tempo das suas viagens', PI.quantas() ? `<p class="pd" style="padding-top:0">${aprendi()}.</p><p class="pd sm">Enquanto você está no ônibus, o app marca quanto tempo ele leva de um ponto invisível ao próximo, um a cada 200 metros, mais ou menos. Da próxima vez que você passar por ali, a hora de chegada já conta com isso.</p><p class="pd sm mut">Isso fica só neste aparelho.</p><div class="bs"><button class="btn" type="button" data-act="piZera">Apagar</button></div>` : '<p class="pd">Nada medido ainda. O app mede enquanto você anda de ônibus com uma viagem aberta.</p>');
const opcao = (n, v, c, t) => `<label class="opt"><span>${t}</span><input type="radio" name="${n}" value="${v}"${c ? ' checked' : ''}></label>`;
const avisoM = () => modal('Aviso de descer', `${opcao('av', 'txt', S.aviso === 'txt', 'Só escrito')}${opcao('av', 'voz', S.aviso === 'voz', 'Escrito e com voz')}${CANVIB ? `<label class="opt"><span>Vibrar dois pontos antes e na hora de descer</span><input type="checkbox" id="cv"${S.vib ? ' checked' : ''}></label>` : ''}<div class="bs" style="padding-top:14px"><button class="btn" type="button" data-act="test">Testar o aviso</button></div>`);
const temaM = () => { const t = store.get('tema', '') || ''; modal('Cores do app', Object.keys(TEMA).map(k => opcao('tema', k, k === t, TEMA[k])).join('') + '<p class="pd sm mut">O mapa muda junto: colorido no claro, noturno no escuro.</p>'); };
const nomeM = () => { modal('Seu nome e desenho', `<p class="pd sm mut" style="padding-top:0">É assim que você aparece para quem acompanha a sua viagem pelo link.</p>${nomeCampo('cn')}${quemHTML()}`); quemAnda(); };
const testeM = () => modal('Teste no terminal', `<p class="pd sm" style="padding-top:0">Enquanto você espera em um terminal, o app compara a força dos sinais em volta (satélites, antenas e Wi-Fi) para tentar perceber quando você entra. Ele só mede a força, não se conecta a nada, e isso não sai do celular.${feitoTxt()}</p><div class="bs"><button class="btn p" type="button" data-act="medir">Fazer o teste</button></div>`);
const sobreM = () => modal('Sobre', `<p class="pd sm" style="padding-top:0">${C.N.L.length} linhas e ${C.N.S.n.toLocaleString('pt-BR')} pontos do site da RMTC, baixados em ${C.N.v.split('-').reverse().join('/')}. A previsão ao vivo vem da página de cada ponto no site da RMTC, e a posição do ônibus no mapa é calculada por essa previsão. Mapa do OpenStreetMap. Setores, ruas e estabelecimentos do IBGE (Censo 2022), da Overture Maps (dezembro de 2026) e do OpenStreetMap. Plataformas dos terminais desenhadas sobre imagens da Esri e o OpenStreetMap.</p><p class="pd sm">A RMTC não informa placa, motorista, ar-condicionado nem se o ônibus é elétrico. O Linha ✓ não é um serviço da RMTC.</p>${LIVE ? '<div class="bs"><button class="btn" type="button" data-act="diag">Testar a conexão com a RMTC</button></div><div id="dg"></div>' : '<p class="pd sm mut">Aqui dentro do Claude o app não acessa a internet: a previsão ao vivo e o GPS funcionam no app do celular.</p>'}`);
const TEMAS = () => { const t = store.get('tema', ''); if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; };
// a barra do Android em cima e embaixo, na cor das telas (app 1.9 em diante)
const barras = () => { if (NATIVE && NATIVE.barra) try { NATIVE.barra(isDark() ? '#171d29' : '#ffffff', isDark()); } catch (e) { /* app antigo */ } };
async function diag() { const e = $('#dg'); if (!e) return; e.innerHTML = '<p class="pd sm">Testando…</p>'; let h; try { const v = await RT.stopTimes('30212', true); h = `<p class="pd sm ok">Funcionou: a RMTC mandou ${v.rows.length} ${v.rows.length === 1 ? 'previsão' : 'previsões'} para o ponto 30212, no Terminal Cruzeiro.</p>`; } catch (x) { h = `<p class="pd sm bad">Não funcionou: ${esc(x.message)}.</p>`; } if ($('#dg')) $('#dg').innerHTML = h; }

// ---------- atualização do app do celular ----------
// a parte nativa procura, baixa e confere (Updater.java) e responde aqui: situação|MB|versão nova do APK.
// Sozinha ela procura no máximo de hora em hora, e de 6 em 6 horas se o app só voltou para a tela: por isso a tela pede também, toda vez que a pessoa
// entra no app, sem espera nenhuma entre uma procura e outra.
// E só responde depois de baixar todas as telas novas. Em internet ruim a pessoa fecha o app antes disso, então o app novo para instalar quem descobre é a
// própria tela, lendo o começo da lista do site (espia). A tela confere a assinatura da lista, como a parte nativa (RT.lista)
let UP = ['', '', ''], upAsk = 0, upNao = 0, caiu = false, esT = 0, esH = 0, esN = 0, montado = false; // upAsk: a pessoa pediu (1 procurar, 2 baixar já). upNao: quantas vezes seguidas o download falhou, e caiu: se foi agora. esH: hora em que o site respondeu desta vez, que o menu mostra. esN: a novidade mais nova na lista dele. montado: o mapa já foi lido e a viagem que estava aberta voltou
const versao = () => NATIVE && NATIVE.version ? NATIVE.version().split(' ')[0] : '';
const procura = (n = 0) => { if (!NATIVE) return; if (UP[0] === 'igual') UP[0] = ''; if (!n) upNao = 0; caiu = false; if (!NAV) NATIVE.update(false); faixa(); espia(n); }; // na viagem só lê a lista: baixar telas novas fica para depois dela (finish)
// há telas novas e a internet caiu no meio: tenta de novo sozinho, cada vez mais espaçado. O que já chegou fica guardado. Chamada quando se sabe das duas coisas, em qualquer ordem
const retoma = () => { if (caiu && esH && esN > NV.MEU && !NAV && !document.hidden) { clearTimeout(esT); esT = setTimeout(procura, Math.min(6e4, 1e4 * Math.pow(1.6, upNao - 1)), 1); } };
const valor = v => v.split('.').reduce((s, n, i) => s + n / 1e3 ** i, 0); // para comparar versões: a 1.10 vem depois da 1.9
// n: quantas vezes seguidas já falhou. Sem internet na hora de entrar, tenta de novo enquanto o app estiver na tela; até lá vale o que já se sabia
async function espia(n = 0) {
  clearTimeout(esT); if (!n) esH = 0;
  let t; try { t = await RT.lista(HOME + 'atualiza.txt'); } catch (e) { clearTimeout(esT); if (!document.hidden) esT = setTimeout(procura, Math.min(6e4, 4000 * Math.pow(1.6, n)), n + 1); return; }
  const m = /^apk \d+ (\d+(?:\.\d+)*)$/m.exec(t); if (!m) return;
  esH = Date.now(); esN = +(/^novo (\d+)$/m.exec(t) || [])[1] || 0;
  if (valor(m[1]) > valor(versao())) { UP[2] = m[1]; store.set('apk', [m[1], versao()]); novaVersao(); }
  retoma(); faixa();
}
window.lcUpd = t => {
  const r = String(t).split('|'), [st, mb, apk] = r;
  if (st === 'baixando') return; // já tem uma procura andando, e a resposta dela vem
  if (st === 'espera' && upAsk > 1) return NATIVE.update(true); // essa procura começou antes de a pessoa pedir para baixar já
  caiu = st === 'erro'; if (!caiu) { UP = r; upNao = 0; store.set('apk', apk ? [apk, versao()] : null); } // sem resposta do site vale o que já se sabia
  else { upNao++; retoma(); }
  if (upAsk) { upAsk = 0; toast(st === 'pronta' ? 'Atualização pronta.' : apk ? `Saiu a versão ${apk} do app.` : { igual: 'Você já tem a versão mais nova.', espera: `A atualização tem ${mb} MB e espera o Wi-Fi.`, cheio: 'Falta espaço no celular para baixar a atualização.' }[st] || 'Não consegui procurar agora. Confira a internet.'); }
  novaVersao(); faixa();
};
// Telas novas, e o que mudou nelas: uma faixa na tela inicial (o texto vem de novidades.js). Antes disto elas chegavam caladas, e só o menu contava.
// lc2.novo: [a última novidade que a pessoa já viu, em quantas aberturas a faixa contou as seguintes]. Quem acabou de instalar já começa em dia
const jaUsou = () => { try { return Object.keys(localStorage).some(k => k.startsWith('lc2.')); } catch (e) { return false; } };
let [visto, vezes] = !NATIVE ? [0, 0] : store.get('novo', null) || [jaUsou() ? 0 : NV.MEU, 0];
const viu = (n, k) => { [visto, vezes] = [n, k]; store.set('novo', [n, k]); };
if (NATIVE) viu(visto, vezes);
function faixa() {
  if (!NATIVE) return;
  const e = $('#upd'), r = NV.recado({ st: UP[0], mb: UP[1], apk: UP[2], site: esN, falhou: caiu, baixando: upAsk > 1, visto }), h = !r ? '' : `<span class="t"><b>${esc(r.t)}</b><span>${esc(r.s)}</span></span>${r.b ? `<button type="button" data-act="${r.act}">${r.b}</button>` : ''}`;
  if (e.dataset.h !== h) { e.dataset.h = h; e.innerHTML = h; e.hidden = !h; }
}
function mudou() {
  modal('O que mudou', `<ul class="mud">${NV.desde(visto).map(t => `<li>${ic('check')}<span>${esc(t)}</span></li>`).join('')}</ul><div class="bs"><button class="btn p" type="button" data-act="close">Entendi</button></div>`);
  viu(NV.MEU, 0); faixa();
}
// Saiu app novo para instalar: um cartão trava as telas até a pessoa atualizar ou pedir para lembrar depois (volta no dia seguinte).
// Nunca no meio de uma viagem ou de uma busca, nem sem internet. As telas não passam por aqui: elas se atualizam sozinhas
const livre = () => montado && !NAV && !$('#ab') && !dlg.open && !document.hidden && !document.body.classList.contains('busca') && !S.pickFor && navigator.onLine !== false;
let nvT = 0;
function novaVersao() {
  clearTimeout(nvT); const v = UP[2], n = store.get('nova', null); if (!v || !NATIVE || (n && n.v === v && Date.now() < n.ate)) return;
  if (!livre()) { nvT = setTimeout(novaVersao, $('#ab') ? 300 : 20000); return; }
  dlg.className = 'nova'; dlg.innerHTML = `<div class="mrc">${ic('logo')}</div><h2>Atualize o Linha ✓</h2><p>A versão ${esc(v)} está pronta para instalar por cima desta.</p><button class="btn p" type="button" data-act="upApk">Atualizar agora</button><button class="btn l" type="button" data-act="upDepois">Me lembre mais tarde</button>`;
  dlg.showModal(); dlg.focus(); // o foco no cartão, e não no botão, que abriria com o contorno azul
}
dlg.addEventListener('cancel', e => { if (dlg.classList.contains('nova')) e.preventDefault(); });
// o aviso que ficou sem resposta volta na abertura seguinte, antes mesmo de procurar. Depois de instalar, a versão muda e ele não vale mais
const upVolta = () => {
  const a = store.get('apk', null); montado = true; if (a && a[1] === versao()) UP[2] = a[0]; novaVersao();
  if (NATIVE && !NAV && visto < NV.MEU) viu(vezes < 3 ? visto : NV.MEU, vezes < 3 ? vezes + 1 : 0); // sem tocar, a faixa do que mudou desiste depois de três aberturas
  faixa();
};
const upLook = free => { upAsk = free ? 2 : 1; caiu = false; if (!free) store.set('nova', null); if (dlg.open) dlg.close(); toast(free ? 'Baixando a atualização…' : 'Procurando atualização…'); NATIVE.update(!!free); if (!free) espia(); faixa(); };

// ---------- site na tela do celular ----------
let inst = null; // convite do navegador para instalar
const naCasa = () => { if (S.view === 'home' && !document.body.classList.contains('busca') && !S.pickFor && !NAV) vHome(true); };
if (SITE) window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); inst = e; naCasa(); });
if (SITE) window.addEventListener('appinstalled', () => { inst = null; naCasa(); });
const ANDROID = /Android/.test(navigator.userAgent);
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const canInstall = () => !!SITE && !navigator.standalone && !window.matchMedia('(display-mode: standalone)').matches && !!(inst || IOS);
const telaIni = () => modal('Deixar na tela inicial', inst ? `<p class="pd" style="padding-top:0">O Linha ✓ abre igual a um aplicativo, com um toque.</p><div class="bs"><button class="btn p" type="button" data-act="install">Pôr na tela inicial</button></div>` : '<p class="pd" style="padding-top:0;padding-bottom:20px">No iPhone, abra o site no Safari, toque em Compartilhar e depois em Adicionar à Tela de Início.</p>');
function install() { const e = inst; if (!e) return; inst = null; if (dlg.open) dlg.close(); e.prompt(); }

// ---------- ações ----------
const openUrl = u => { const l = document.createElement('a'); l.href = u; l.target = '_blank'; l.rel = 'noopener'; document.body.appendChild(l); l.click(); l.remove(); };
const ACT = {
  guarda: () => guarda(null), lugAqui: t => guarda(+t.dataset.i), lugOk: () => guardaLug($('#lgn').value), lugTroca: () => { const o = S.lug[LG.i], { lat, lon, sub } = LG; LG = null; dlg.close(); poeLugares(S.lug.map(q => q === o ? { name: o.name, lat, lon, sub } : q)); toast(`${o.name}: lugar trocado.`); }, lugMapa: () => { paraGps(); dlg.close(); startPick('lug'); }, lugE, lugNome, lugApaga,
  back, clear: clearQ, gps: useGps, where: askWhere, pick: startPick, pickOk: () => endPick(true), menu, avisoM, temaM, nomeM, testeM, sobre: sobreM, telaIni, install, favs: () => { if (dlg.open) dlg.close(); go('#favoritas'); },
  mais: () => zoomPor(1), menos: () => zoomPor(-1), para: () => goWhere('*'), indica: () => { dlg.close(); sendText('Linha ✓: a linha, o ponto mais perto e a que horas o ônibus passa em Goiânia e região.\n' + HOME); },
  close: () => dlg.close(), table: tableModal, diag,
  flip: () => { S.d = 1 - S.d; HS.pop(); history.replaceState(null, '', `#l-${S.L.n}-${S.d}`); cur = `l-${S.L.n}-${S.d}`; HS.push(cur); vLine(S.L, S.d, 'flip'); },
  fav: () => { const n = S.L.n; S.fav = S.fav.includes(n) ? S.fav.filter(x => x !== n) : S.fav.concat(n); store.set('fav', S.fav); vLine(S.L, S.d, true); selo(); toast(S.fav.includes(n) ? `Linha ${n} guardada nas favoritas.` : `Linha ${n} tirada das favoritas.`); },
  favp: () => { const id = C.N.S.id[S.i], on = S.favp.includes(id), b = $('#tb [data-act=favp]'); S.favp = on ? S.favp.filter(x => x !== id) : S.favp.concat(id); store.set('favp', S.favp); if (b) { b.setAttribute('aria-pressed', String(!on)); b.setAttribute('aria-label', on ? 'Guardar nas favoritas' : 'Tirar das favoritas'); } toast(on ? 'Ponto tirado das favoritas.' : 'Ponto guardado nas favoritas.'); },
  stops: () => chooseStop(S.L.p[S.d], 0, 'Escolha o ponto', k => { S.lk[S.L.n + S.d] = k; vLine(S.L, S.d); }),
  destOn: () => { const p = S.L.p[S.d], de = S.k == null ? 0 : S.k + 1, key = S.L.n + S.d; chooseStop(p, de, 'Onde você vai descer?', (k, o) => { S.lto[key] = k; S.ldt[key] = o ? lugDest(o) : null; askK(p, k); vLine(S.L, S.d, true); }, descePara(p, de)); },
  rumo: () => rumo(), vaiA: t => vaiA(S.lug[+t.dataset.i]), shSo: () => { dlg.close(); shareGo(); },
  goStop: () => { if (S.view === 'stop') { const s = C.stop(S.i); startNav([{ k: 'w', to: s, r: S.walkR }], s.name, { lat: s.lat, lon: s.lon, name: s.name }); return; } const p = S.L.p[S.d], to = S.lto[S.L.n + S.d], b = to != null && to > S.k ? to : null, B = b == null ? null : C.stop(p.st[b]), o = B && S.ldt[S.L.n + S.d];
    const w = { k: 'w', to: C.stop(p.st[S.k]), r: S.my.r }, g = { k: 'b', p, a: S.k, b };
    guard(g, { go: () => startNav((S.my.ja ? [g] : [w, g]).concat(o ? { k: 'w', to: o, r: walk(B, o) } : []), o ? o.name : B ? B.name : '', o || (B && { lat: B.lat, lon: B.lon, name: B.name, ponto: 1 })), walk: S.my.ja ? null : () => startNav([w], w.to.name, { lat: w.to.lat, lon: w.to.lon, name: w.to.name }), other: () => { if (B) setDest({ lat: B.lat, lon: B.lon, name: 'Ponto ' + B.id, sub: B.name + ', ' + B.sub, term: '', label: '' }, ''); else goWhere(); } }); },
  planStop: () => { const s = C.stop(S.view === 'stop' ? S.i : S.L.p[S.d].st[S.k]); setDest({ lat: s.lat, lon: s.lon, name: 'Ponto ' + s.id, sub: s.name + ', ' + s.sub, term: '', label: '' }, S.view === 'line' ? S.L.n : ''); },
  mudou, upNow: () => { toast('Abrindo a versão nova…'); NATIVE.restart(); }, upGet: () => upLook(true), upLook: () => upLook(false), upApk: () => openUrl(HOME + 'baixar'), upDepois: () => { store.set('nova', { v: UP[2], ate: Date.now() + 20 * 36e5 }); dlg.close(); }, getApp: () => { location.href = '/baixar'; },
  goWhere, when: whenModal, whenNow: () => setWhen(null), whenOk: () => { const v = $('#wt').value; if (v) { const ms = Date.parse(v + ':00-03:00'); setWhen(ms < Date.now() + 12e4 ? null : ms); } },
  start: () => {
    const D = CP.kind === 'dest' ? S.dest : null, x = CP.r.opts[S.o], g = busLegs(x)[0], at = CP.r.at, go1 = () => startNav(x.I.map(z => Object.assign({}, z)), D ? D.name : '', D && { lat: D.lat, lon: D.lon, name: D.name });
    if (!at || at - Date.now() < SOON * 6e4) { guard(g, { go: go1, other: CP.r.opts.length > 1 ? () => { const e = $('#outros'); if (S.view === 'opt') back(); else if (e) { setSnap('full'); e.scrollIntoView(); } } : null }); return; }
    if (CP.r.closed) { const v = legS(g); if (!v.s.on) { noBus(v, g, podeEstar(g, go1, {})); return; } }
    GO = { go: () => setWhen(null) };
    modal(CP.r.closed ? 'Agora não tem ônibus até lá' : 'Ainda não está na hora', `<p class="pd">Esta viagem é para sair ${dayName(at)}, às ${clk(at)}. Abra de novo perto dessa hora para começar.</p><div class="bs" style="flex-direction:column"><button class="btn p" type="button" data-act="close">Entendi</button>${S.when ? '<button class="btn" type="button" data-act="goAny">Ver ônibus para sair agora</button>' : ''}</div>`);
  },
  goAny: () => { const o = GO; dlg.close(); if (o && o.go) o.go(); }, goIn: () => { const o = GO; dlg.close(); if (o && o.dentro) o.dentro(); }, goWalk: () => { const o = GO; dlg.close(); if (o && o.walk) o.walk(); }, goOther: () => { const o = GO; dlg.close(); if (o && o.other) o.other(); }, other: () => otherBus(), unboard,
  trocaIda, novato: novatoM, walkAll: () => startNav([{ k: 'w', to: { lat: S.dest.lat, lon: S.dest.lon, name: S.dest.name }, r: walk(S.me, S.dest) }], S.dest.name, { lat: S.dest.lat, lon: S.dest.lon, name: S.dest.name }),
  retry: () => { TM.clear(); NB.at = 0; pede(); paintTimes(); },
  olho: () => openUrl('https://www.rmtcgoiania.com.br/olho-no-onibus'),
  traffic: () => { const c = map.getCenter(); openUrl(`https://www.google.com/maps/@?api=1&map_action=map&center=${fix6(c.lat)}%2C${fix6(c.lng)}&zoom=${Math.max(12, Math.min(16, Math.round(map.getZoom())))}&layer=traffic`); },
  recenter: () => { follow = true; NAV.z = ''; navDraw(); fabs(); }, endAsk, endOk: () => { dlg.close(); finish('arrived'); }, endNo: () => { dlg.close(); finish('cancelled'); }, arrived: chegueiPonto, came: chegueiDescer, left: desci, missed: perdi, notin: naoEntrei, medir, medFora: () => medeF(1), medDentro: () => medeF(3), medManda: () => sendText(MED.txt), undo: desfaz, steps: etapasModal, jump: t => pula(+t.dataset.i, t.dataset.ph), fim: () => finish('arrived'), board, swapLine,
  sim: () => { if (NAV.sim) { NAV.sim = NAV.simUser = false; NAV.simp = null; } else { NAV.simUser = true; simOn(); } navPaint(); },
  shNow: t => { dlg.close(); const g = NAV && NAV.I[NAV.i]; sendText(`Tô ${NAV && NAV.phase === 'ride' ? 'no ônibus ' + g.p.L.n : 'aqui'} agora: https://www.google.com/maps/search/?api=1&query=${t.dataset.p.replace(',', '%2C')}`); },
  piM, piZera: () => { PI.abre({}); store.set('pi', null); piM(); }, confM, confCopia: () => navigator.clipboard.writeText('Linha ✓ conferindo a RMTC ' + JSON.stringify(CNF)).then(() => toast('Números copiados.'), () => toast('O aparelho não deixou copiar.')), confZera: () => { for (const k in CNF) delete CNF[k]; store.set('conf', null); confM(); },
  sendGo: () => { dlg.close(); navigator.share({ text: SEND }).catch(() => { /* fechou */ }); }, sendCopy: () => navigator.clipboard.writeText(SEND).then(() => { dlg.close(); toast('Mensagem copiada. Agora é só colar na conversa.'); }, () => toast('Não consegui copiar. Selecione o texto e copie.')),
  shStart: shareStart, shSend: shareSend, shCame: t => { dlg.close(); tripNote(null); sendText(t.dataset.t); }, shStop: () => { shareEnd('ended'); toast('Parei de compartilhar.'); navPaint(); }, shName: () => { S.nome = $('#snm').value.trim(); store.set('nome', S.nome); S.des = PE.qual((dlg.querySelector('.quem :checked') || {}).value); store.set('des', S.des); dlg.close(); shareStart(); },
  test: () => { buzz([300, 120, 300]); if (S.aviso === 'voz') speak('Este é o ponto onde você deve descer.'); toast('Este é o ponto onde você deve descer.'); }
};
// fecha a busca sem redesenhar a tela de trás
const sai = () => { const q = $('#q'); q.value = ''; S.q = ''; S.viaQ = ''; if (!S.pickQ) q.placeholder = PH; q.blur(); };
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act],[data-go],[data-k],[data-r],[data-sk],[data-ty],[data-av],[data-rec],[data-term],[data-plat],[data-lug],[data-nome],[data-passo],[data-sl]');
  if (!t) { if (e.target === dlg && !dlg.classList.contains('nova')) dlg.close(); return; }
  const D = t.dataset;
  if (D.act) { if (ACT[D.act]) ACT[D.act](t); } else if (D.go) { sai(); go(D.go); }
  else if (D.k) { S.lk[S.L.n + S.d] = +D.k; vLine(S.L, S.d); }
  else if (D.rec) { const o = S.rec[+D.rec], via = S.viaQ; sai(); if (S.pickQ) { S.pickQ = false; setMe(o.lat, o.lon, o.name, 'addr'); } else setDest(o, via); }
  else if (D.passo) verPasso(+D.passo); else if (D.plat) escolhePlat(D.plat); else if (D.nome) guardaLug(D.nome);
  else if (D.lug) { const { name, lat, lon, sub } = S.lug[+D.lug], via = S.viaQ; sai(); if (S.pickQ) { S.pickQ = false; setMe(lat, lon, name, 'addr', 15); } else setDest({ lat, lon, name, sub, term: '', label: name, lug: 1 }, via); }
  else if (D.term) { const x = C.N.T.find(q => q.name === D.term); if (x) abreTerm(x); }
  else if (D.sl) { const y = LUG[+D.sl], f = stopCb; stopCb = null; dlg.close(); if (f && y) f(y.x.k, y.o); }
  else if (D.r) pickRes(RES[+D.r]); else if (D.sk) { const f = stopCb; stopCb = null; dlg.close(); if (f) f(+D.sk); }
  else if (D.ty != null) { S.ty = D.ty; vLines(); }
  else if (D.av) { if (D.av === 'vib') { S.vib = !S.vib; store.set('vib', S.vib); } else { S.aviso = D.av; store.set('aviso', S.aviso); if (D.av === 'voz') speak('Aviso com voz ligado.'); } if (NAV) navPaint(); }
});
document.addEventListener('change', e => { if (e.target.name === 'tema') { store.set('tema', e.target.value || null); TEMAS(); } else if (e.target.name === 'av') { S.aviso = e.target.value; store.set('aviso', S.aviso); } else if (e.target.id === 'cv') { S.vib = e.target.checked; store.set('vib', S.vib); } else if (e.target.id === 'cn') { S.nome = e.target.value.trim(); store.set('nome', S.nome); } else if (e.target.name === 'des') { S.des = e.target.value; store.set('des', S.des); quemAnda(); } });
$('#q').addEventListener('input', () => { clearTimeout(qT); qT = setTimeout(() => onQ(), 70); $('#cl').hidden = !$('#q').value; });
$('#q').addEventListener('focus', () => { gpsRefresh(2e4); if (!SITE) loadEst(); if (!document.body.classList.contains('busca')) onQ(); });
$('#top').addEventListener('submit', e => { e.preventDefault(); clearTimeout(qT); onQ(true); const b = $('#body button.row'); if (b && $('#q').value.trim()) b.click(); $('#q').blur(); });
{ // arrastar o painel: pela alça e, com o dedo, por qualquer parte dele. Com o painel aberto inteiro, o dedo rola a lista e só puxa o painel quando ela está no começo
  const g = $('#grab'), sh = $('#sheet'), B = $('#body'); let y0 = 0, h0 = 0, mv = false, on = false, u = [0, 0], vel = 0;
  const paradas = () => NAV ? ['min', 'nav', 'full'] : S.view === 'home' && !S.pickFor ? ['peek', 'half', 'full'] : ['min', 'half', 'full'];
  const ini = y => { on = true; mv = false; y0 = y; h0 = sh.offsetHeight; u = [y, performance.now()]; vel = 0; sh.classList.add('drag'); };
  const vai = y => { if (!on) return; const d = y0 - y, t = performance.now(); if (Math.abs(d) > 5) mv = true; if (t - u[1] > 24) { vel = (u[0] - y) / (t - u[1]); u = [y, t]; } if (mv) { shPx = Math.max(100, Math.min(shH('full'), h0 + d)); document.documentElement.style.setProperty('--sh', shPx + 'px'); } };
  const fim = () => {
    if (!on) return; on = false; sh.classList.remove('drag'); const o = paradas(), H = o.map(shH);
    if (!mv) { setSnap(o[(o.indexOf(snap) + 1) % 3]); return; } // um toque na alça passa para a próxima altura
    let k = H.map((h, i) => [Math.abs(h - shPx), i]).sort((a, b) => a[0] - b[0])[0][1];
    if (Math.abs(vel) > .35 && performance.now() - u[1] < 90) { const w = vel > 0 ? H.findIndex(h => h > h0 + 8) : H.length - 1 - H.slice().reverse().findIndex(h => h < h0 - 8); if (w >= 0 && w < 3) k = vel > 0 ? Math.max(k, w) : Math.min(k, w); } // jogou com o dedo
    if (o[k] !== 'full') B.scrollTop = 0; setSnap(o[k]);
  };
  g.addEventListener('pointerdown', e => { ini(e.clientY); g.setPointerCapture(e.pointerId); }); g.addEventListener('pointermove', e => vai(e.clientY)); g.addEventListener('pointerup', fim); g.addEventListener('pointercancel', fim);
  let x1 = 0, y1 = 0, modo = 2; // 0 ainda não se sabe, 1 puxa o painel, 2 rola a lista
  sh.addEventListener('touchstart', e => { const t = e.touches[0]; modo = desk() || snap === 'pag' || e.touches.length > 1 || g.contains(e.target) ? 2 : 0; x1 = t.clientX; y1 = t.clientY; }, { passive: true });
  sh.addEventListener('touchmove', e => {
    if (modo === 2) return; const t = e.touches[0], dy = t.clientY - y1, dx = t.clientX - x1;
    if (!modo) { if (Math.hypot(dx, dy) < 7) return; if (Math.abs(dx) > Math.abs(dy) || (snap === 'full' && (dy < 0 || B.scrollTop > 0)) || (dy > 0 && B.scrollTop > 0)) { modo = 2; return; } modo = 1; ini(y1); }
    if (e.cancelable) e.preventDefault(); vai(t.clientY);
  }, { passive: false });
  const solta = () => { if (modo === 1) fim(); modo = 2; }; sh.addEventListener('touchend', solta); sh.addEventListener('touchcancel', solta);
}
window.addEventListener('hashchange', route);
document.addEventListener('visibilitychange', () => { if (document.hidden) saiu = Date.now(); else volta(saiu ? Date.now() - saiu : 0); });
window.addEventListener('online', () => { procura(); zeraFalhas(); pede(); }); // a internet voltou
window.addEventListener('resize', () => { setSnap(snap); if (map) map.invalidateSize(); });
window.lcBack = () => { if (dlg.open && !dlg.classList.contains('nova')) { dlg.close(); return true; } if (dlg.open) { if (NATIVE) try { NATIVE.exit(); } catch (e) { /* ok */ } return false; } if (S.pickFor || document.body.classList.contains('busca')) { if (S.pickFor) endPick(); else clearQ(); return true; } if (NAV) { endAsk(true); return true; } if (cur) { back(); return true; } if (NATIVE) try { NATIVE.exit(); } catch (e) { /* ok */ } return false; };
const themed = () => { barras(); if (!base) return; base.theme(isDark() ? 'dark' : 'light'); if (NAV) navMap(); else if (S.view === 'line') vLine(S.L, S.d, true); else if (S.view === 'home') vHome(true); else drawDots(); };
if (DK.addEventListener) DK.addEventListener('change', themed);
new MutationObserver(themed).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

// ---------- relógio ----------
let tk = 0, bt = 0, ub = Date.now(), saiu = 0, voltou = 0; // ub: a última batida. saiu e voltou: quando a pessoa deixou o app no fundo e quando voltou para ele
const coberta = () => S.pickFor || document.body.classList.contains('busca'); // a busca ou o alfinete tomou o lugar da tela
// pede à RMTC o que a tela de agora mostra. Quem segura o intervalo entre um pedido e outro do mesmo ponto é ask
function pede() {
  if (NAV) { bt = Date.now(); askLegs(); trackBus(); return; }
  if (document.hidden || coberta()) return;
  if (S.view === 'home') { if (CASA) ask(CASA.i); }
  else if (S.view === 'stop') ask(S.i);
  else if (S.view === 'line' && S.far) { if (PLL) PLL.r.opts.forEach(askFirst); }
  else if (S.view === 'line') { const p = S.L.p[S.d], to = S.lto[S.L.n + S.d]; if (S.k != null) askK(p, S.k); if (to != null) askK(p, to); }
  else if (S.view === 'plan' && PL && !PL.r.at) { PL.r.opts.forEach(askFirst); if (PL.r.opts.length) busLegs(principal(PL).x).slice(1).forEach(g => askK(g.p, g.a)); }
  else if (S.view === 'opt' && CP && !CP.r.at) busLegs(CP.r.opts[S.o]).forEach(g => { askK(g.p, g.a); (g.tw || []).forEach(q => askK(q.p, q.a)); if (g.b != null) askK(g.p, g.b); });
}
const zeraFalhas = () => TM.forEach(t => { t.nao = t.n = 0; t.err = ''; });
// A mesma tela, no mesmo lugar, com a hora de agora: além do tempo dos ônibus, mudou quais linhas estão rodando
function repinta() {
  if (S.view === 'home') vHome(true); else if (S.view === 'line') vLine(S.L, S.d, true); else if (S.view === 'lines') $('#lf').oninput();
  else if (S.view === 'plan' && PL) { makePlan(); planMap(true); }
  else if (S.view === 'avisos' || S.view === 'fav') { const y = body().scrollTop; if (S.view === 'fav') vFav(); else vAvisos(); body().scrollTop = y; }
}
// Voltou para o app: o que está na tela é de quando a pessoa saiu. Pede a previsão nova já, sem esperar a batida do relógio, e escreve o que se sabe com a
// hora de agora. fora: quanto tempo passou. O app no fundo não pede nada, e o Android para ele por inteiro depois de uns segundos
function volta(fora) {
  voltou = ub = Date.now(); tk = 0; RT.acorda(); zeraFalhas(); gpsRefresh(); procura();
  if (NAV) { keepAwake(true); navDraw(); } else if (fora > 6e5 && !coberta()) repinta();
  pede(); paintTimes();
}
// uma batida por segundo; com a tela apagada quem bate é a posição do GPS (lcFix)
function beat() {
  const salto = Date.now() - ub; ub += salto; tk++; if (MED) medeTick(ub);
  if (salto > 1e4 && !document.hidden) volta(salto); // ninguém saiu do app: foi o aparelho que dormiu com ele na tela
  if (NAV) { navTick(); if (S.share) publish(false); if (NAV && Date.now() - bt > 24e3) pede(); return; }
  if (document.hidden || coberta()) return;
  if (tk % (S.view === 'plan' ? 30 : 25) === 0) pede();
  if (tk % 10 === 0) { paintTimes(); if (S.view === 'line') trackBus(); }
  if (['home', 'plan', 'opt', 'line'].includes(S.view) && tk % 60 === 0) gpsRefresh();
}
setInterval(beat, 1000);

// ---------- início ----------
const js = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error(src)); document.head.appendChild(s); });
let estP = null, estBad = 0;
const AGAIN = SITE ? 'Confira a internet e recarregue a página.' : 'Feche e abra o app de novo.';
function loadEst() { if (!estP) estP = js(SITE ? SITE.est : 'estab.js').then(() => { const E = window.LCEST; window.LCEST = null; return C.setEstSlow(E); }).then(rebusca).catch(() => { estP = null; if (SITE) { estBad = Date.now(); rebusca(); } }); return estP; }
// chegou uma lista de lugares: a busca que estiver aberta conta com ela
const rebusca = () => { if (S.q) onQ(); if (dlg.open && chP) chP(); };
(async () => {
  C.load(window.LCREDE); window.LCREDE = null; PI.liga(C); PI.abre(store.get('pi', null)); C.aprendido(PI);
  TEMAS(); barras(); setSnap('peek', true);
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', () => { if (snap === 'peek') setSnap('peek', true); }); // com a letra certa o texto do cartão muda de altura
  if (GLM) { const M = window.LCGL, P = SITE ? null : M.cedo || M.le('mapa.bin'); if (P) P.catch(() => toast('O mapa não carregou. ' + AGAIN)); if (SITE) M.lib = SITE.gl; M.liga(SITE ? SITE.bloco : async k => (await P)(k)); }
  initMap(); route();
  if (window.lcAbre) window.lcAbre('.tb .nome'); // a tela está pronta: a abertura termina de escrever e sai
  if (NATIVE && NATIVE.ready) try { NATIVE.ready(); procura(); } catch (e) { /* app antigo */ }
  try {
    if (GLM && !store.get('nav', null)) await map.quieto(1500); // primeiro as ruas na tela; os arquivos grandes vêm depois. Com uma viagem em andamento, ela vem antes
    if (SITE) { C.setMap(await SITE.map(mapNews)); if (S.me) SITE.near(S.me.lat, S.me.lon); } else { await js('mapa.js'); C.setMap(window.LCMAPA); }
    if (!GLM) base = window.LCBASE.make(L, isDark() ? 'dark' : 'light', ocupa()).addTo(map); WR.clear(); PL = null;
    if (!GLM && document.fonts && document.fonts.load) Promise.all([document.fonts.load('600 12px Overpass'), document.fonts.load('700 16px Overpass')]).then(() => base.labels()).catch(() => { /* usa a letra do sistema */ });
    S.share = store.get('share', null); if (S.share && !S.share.own) { S.share = null; store.set('share', null); } // link do app 1.5
    if (!restoreNav()) { if (S.share) shareEnd('ended'); if (!document.body.classList.contains('busca') && !S.pickFor) { if (S.view === 'home') vHome(true); else route(); } }
  } catch (e) { toast('O mapa de ruas não carregou. ' + AGAIN); }
  upVolta();
  try { await js(SITE ? SITE.lug : 'lugares.js'); C.setPlaces(window.LCLUG); window.LCLUG = null; rebusca(); } catch (e) { toast('A lista de setores e ruas não carregou. ' + AGAIN); }
  if (!SITE) setTimeout(loadEst, 1500);
  gpsRefresh(); sendEnd(0);
  try { if (window.claude && window.claude.use) tts = await window.claude.use('tts'); } catch (e) { tts = null; }
})();
})();
