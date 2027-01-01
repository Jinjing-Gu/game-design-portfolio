/*!
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
var KRScene=(()=>{var sl=Object.defineProperty;var np=Object.getOwnPropertyDescriptor;var ip=Object.getOwnPropertyNames;var sp=Object.prototype.hasOwnProperty;var ai=(i,t)=>()=>(i&&(t=i(i=0)),t);var rp=(i,t)=>{for(var e in t)sl(i,e,{get:t[e],enumerable:!0})},op=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of ip(t))!sp.call(i,s)&&s!==e&&sl(i,s,{get:()=>t[s],enumerable:!(n=np(t,s))||n.enumerable});return i};var ap=i=>op(sl({},"__esModule",{value:!0}),i);function pi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function cp(i,t){return(i%t+t)%t}function ol(i,t,e){return(1-e)*i+e*t}function qn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function rh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xf(){let i=Ys("canvas");return i.style.display="block",i}function Zs(i){i in nu||(nu[i]=!0,console.warn(i))}function _f(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function lp(){let i={enabled:!0,workingColorSpace:is,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?Hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[is]:{primaries:t,whitePoint:n,transfer:Hr,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}}),i}function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ul(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Tl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function bp(i,t,e,n,s,r,o,a){let l;if(t.side===Ve?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===gi,a),l===null)return null;jo.copy(a),jo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jo);return c<e.near||c>e.far?null:{distance:c,point:jo.clone(),object:i}}function Qo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Zo),i.getVertexPosition(l,Jo),i.getVertexPosition(c,$o);let h=bp(i,t,e,n,Zo,Jo,$o,mu);if(h){let u=new k;di.getBarycoord(mu,Zo,Jo,$o,u),s&&(h.uv=di.getInterpolatedAttribute(s,a,l,c,u,new yt)),r&&(h.uv1=di.getInterpolatedAttribute(r,a,l,c,u,new yt)),o&&(h.normal=di.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new k,materialIndex:0};di.getNormal(Zo,Jo,$o,p.normal),h.face=p,h.barycoord=u}return h}function ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ze(i){let t={};for(let e=0;e<i.length;e++){let n=ds(i[e]);for(let s in n)t[s]=n[s]}return t}function Sp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function oh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}function na(i,t,e,n,s,r){Gs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ur.x=r*Gs.x-s*Gs.y,Ur.y=s*Gs.x+r*Gs.y):Ur.copy(Gs),i.copy(t),i.x+=Ur.x,i.y+=Ur.y,i.applyMatrix4(Mf)}function Su(i,t,e,n,s,r,o){let a=Ol.distanceSqToPoint(i);if(a<e){let l=new k;Ol.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function ah(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,f*=h,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}function Tu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Pp(i,t){let e=1-i;return e*e*t}function Dp(i,t){return 2*(1-i)*i*t}function Lp(i,t){return i*i*t}function kr(i,t,e,n){return Pp(i,t)+Dp(i,e)+Lp(i,n)}function Up(i,t){let e=1-i;return e*e*e*t}function Np(i,t){let e=1-i;return 3*e*e*i*t}function Fp(i,t){return 3*(1-i)*i*i*t}function Bp(i,t){return i*i*i*t}function Vr(i,t,e,n,s){return Up(i,t)+Np(i,e)+Fp(i,n)+Bp(i,s)}function Op(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=bf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Hp(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let p=e;p<s;p+=e){let f=i[p],m=i[p+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return co(r,o,e,a,l,c,0),o}function bf(i,t,e,n,s){let r;if(s===tm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=wu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=wu(o/n|0,i[o],i[o+1],r);return r&&nr(r,r.next)&&(ho(r),r=r.next),r}function as(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(nr(e,e.next)||Se(e.prev,e,e.next)===0)){if(ho(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function co(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Zp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?kp(i,n,s,r):zp(i)){t.push(l.i,i.i,c.i),ho(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vp(as(i),t),co(i,t,e,n,s,r,2)):o===2&&Gp(i,t,e,n,s,r):co(as(i),t,e,n,s,r,1);break}}}function zp(i){let t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),p=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=p&&m.y>=u&&m.y<=f&&zr(s,a,r,l,o,c,m.x,m.y)&&Se(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function kp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Se(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,p=o.y,f=Math.min(a,l,c),m=Math.min(h,u,p),x=Math.max(a,l,c),g=Math.max(h,u,p),d=zl(f,m,t,e,n),E=zl(x,g,t,e,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=d&&y&&y.z<=E;){if(S.x>=f&&S.x<=x&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&zr(a,h,l,u,c,p,S.x,S.y)&&Se(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&zr(a,h,l,u,c,p,y.x,y.y)&&Se(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=d;){if(S.x>=f&&S.x<=x&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&zr(a,h,l,u,c,p,S.x,S.y)&&Se(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=E;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&zr(a,h,l,u,c,p,y.x,y.y)&&Se(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Vp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!nr(n,s)&&Tf(n,e,e.next,s)&&lo(n,s)&&lo(s,n)&&(t.push(n.i,e.i,s.i),ho(e),ho(e.next),e=i=s),e=e.next}while(e!==i);return as(e)}function Gp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kp(o,a)){let l=wf(o,a);o=as(o,o.next),l=as(l,l.next),co(o,t,e,n,s,r,0),co(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Hp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=bf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push($p(c))}s.sort(Wp);for(let r=0;r<s.length;r++)e=Xp(s[r],e);return e}function Wp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Xp(i,t){let e=qp(i,t);if(!e)return t;let n=wf(e,i);return as(n,n.next),as(e,e.next)}function qp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(nr(i,e))return e;do{if(nr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Sf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);lo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Yp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Yp(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function Zp(i,t,e,n){let s=i;do s.z===0&&(s.z=zl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jp(s)}function Jp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function zl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $p(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Sf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function zr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Sf(i,t,e,n,s,r,o,a)}function Kp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!jp(i,t)&&(lo(i,t)&&lo(t,i)&&Qp(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||nr(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function nr(i,t){return i.x===t.x&&i.y===t.y}function Tf(i,t,e,n){let s=la(Se(i,t,e)),r=la(Se(i,t,n)),o=la(Se(e,n,i)),a=la(Se(e,n,t));return!!(s!==r&&o!==a||s===0&&ca(i,e,t)||r===0&&ca(i,n,t)||o===0&&ca(e,i,n)||a===0&&ca(e,t,n))}function ca(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function la(i){return i>0?1:i<0?-1:0}function jp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Tf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function lo(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function Qp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wf(i,t){let e=kl(i.i,i.x,i.y),n=kl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wu(i,t,e,n){let s=kl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function Eu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Au(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function nm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function ha(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function im(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hh(i,t,e,n){let s=fm(n);switch(e){case th:return i*t;case ic:return i*t/s.components*s.byteLength;case sc:return i*t/s.components*s.byteLength;case nh:return i*t*2/s.components*s.byteLength;case rc:return i*t*2/s.components*s.byteLength;case eh:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case oc:return i*t*4/s.components*s.byteLength;case Mo:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:case hc:return Math.max(i,16)*Math.max(t,8)/4;case ac:case lc:return Math.max(i,8)*Math.max(t,8)/2;case uc:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cc:case Rc:case Ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pc:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Lc:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fm(i){switch(i){case Bn:case $l:return{byteLength:1,components:1};case or:case Kl:case ar:return{byteLength:2,components:1};case ec:case nc:return{byteLength:2,components:4};case ki:case tc:case On:return{byteLength:4,components:1};case jl:case Ql:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var Pu,Xl,Du,ql,Ga,Qn,gi,Ve,Ge,Si,xi,mn,Yl,Zl,Lu,Ni,Uu,Nu,Fu,Bu,Ou,zu,ku,Vu,da,pa,Gu,Hu,Wu,Xu,qu,Yu,Zu,Ju,$u,Ha,Wa,Xa,ns,qa,Ya,Za,Ja,$a,Ku,ju,Ti,Qu,tf,ef,Ka,nf,sf,rf,Jl,us,fs,rr,ja,yo,Fe,Ui,ma,nn,of,vo,Ee,Qa,Ye,Bn,$l,Kl,or,tc,ki,On,ar,ec,nc,cr,jl,Ql,th,eh,Tn,qs,lr,ic,sc,nh,rc,oc,Mo,bo,So,To,ac,cc,lc,hc,uc,fc,dc,pc,mc,gc,xc,_c,yc,vc,Mc,bc,Sc,Tc,wc,Ec,Ac,Cc,Rc,Ic,Pc,Dc,Lc,Uc,Gr,ga,ua,Ul,Nl,Fl,af,cf,Nc,lf,wi,_e,is,Hr,ue,ts,Bl,hf,uf,ff,ih,df,pf,mf,gf,xa,sh,Nn,Wr,_i,Xe,rl,_a,yt,un,k,al,eu,Jt,cl,nu,iu,su,ie,As,ya,hp,Js,up,hl,Be,he,va,Yn,Xr,Ma,Zn,ci,Dn,Oo,Cs,Rs,Is,Ci,Ri,$i,Rr,zo,ko,Ki,fp,Ir,fl,yi,li,dl,Vo,Ii,pl,Go,ml,qr,le,Ps,Ln,dp,pp,Pi,Ho,ln,ru,ou,sn,Yr,mp,au,Ds,hi,Wo,Pr,gp,xp,cu,lu,hu,uu,_p,Ls,gl,Te,Un,ui,xl,fi,Us,Ns,fu,_l,yl,vl,Ml,bl,Sl,di,yf,Di,Xo,Nt,qe,yp,Fn,Qt,Ce,qo,vp,fe,Zr,Jr,qt,Mp,Sn,wl,Fs,hn,Dr,Ne,se,du,ji,Yo,pu,Zo,Jo,$o,El,Ko,mu,jo,Wt,Oe,vf,Tp,wp,fn,$r,Li,gu,xu,Re,Bs,Os,ba,Kr,Sa,ae,Ep,$s,jr,vi,Qr,je,Ks,Jn,zs,Lr,ks,Vs,Gs,Ur,Mf,ta,Nr,ea,_u,Al,yu,Mi,Qe,js,Hs,vu,ia,Mu,Ap,Fr,Br,ss,Cl,Cp,Rp,Xn,Qi,Ip,sa,Qs,tr,bu,Ol,ra,oa,to,rn,eo,no,Fi,ze,rs,dn,er,Ta,aa,Rl,Il,Pl,Bi,io,wa,so,Ea,ro,oo,ao,Aa,Ca,os,$n,Vl,es,bi,em,uo,ke,fo,Kn,cs,Pe,po,Ra,Ia,ls,Pa,Da,La,pn,Oi,Ua,Na,Fa,mo,zi,Ba,fa,Oa,Ef,ir,Ws,za,go,sr,xo,Dl,Cu,Ru,ka,Iu,Or,Ll,Gl,hs,_o,Hl,jn,Va,ch,sm,lh,rm,om,am,cm,lm,hm,um,Wl,ve,F_,uh=ai(()=>{Pu=0,Xl=1,Du=2,ql=1,Ga=2,Qn=3,gi=0,Ve=1,Ge=2,Si=0,xi=1,mn=2,Yl=3,Zl=4,Lu=5,Ni=100,Uu=101,Nu=102,Fu=103,Bu=104,Ou=200,zu=201,ku=202,Vu=203,da=204,pa=205,Gu=206,Hu=207,Wu=208,Xu=209,qu=210,Yu=211,Zu=212,Ju=213,$u=214,Ha=0,Wa=1,Xa=2,ns=3,qa=4,Ya=5,Za=6,Ja=7,$a=0,Ku=1,ju=2,Ti=0,Qu=1,tf=2,ef=3,Ka=4,nf=5,sf=6,rf=7,Jl=300,us=301,fs=302,rr=303,ja=304,yo=306,Fe=1e3,Ui=1001,ma=1002,nn=1003,of=1004,vo=1005,Ee=1006,Qa=1007,Ye=1008,Bn=1009,$l=1010,Kl=1011,or=1012,tc=1013,ki=1014,On=1015,ar=1016,ec=1017,nc=1018,cr=1020,jl=35902,Ql=35899,th=1021,eh=1022,Tn=1023,qs=1026,lr=1027,ic=1028,sc=1029,nh=1030,rc=1031,oc=1033,Mo=33776,bo=33777,So=33778,To=33779,ac=35840,cc=35841,lc=35842,hc=35843,uc=36196,fc=37492,dc=37496,pc=37808,mc=37809,gc=37810,xc=37811,_c=37812,yc=37813,vc=37814,Mc=37815,bc=37816,Sc=37817,Tc=37818,wc=37819,Ec=37820,Ac=37821,Cc=36492,Rc=36494,Ic=36495,Pc=36283,Dc=36284,Lc=36285,Uc=36286,Gr=2300,ga=2301,ua=2302,Ul=2400,Nl=2401,Fl=2402,af=3200,cf=3201,Nc=0,lf=1,wi="",_e="srgb",is="srgb-linear",Hr="linear",ue="srgb",ts=7680,Bl=519,hf=512,uf=513,ff=514,ih=515,df=516,pf=517,mf=518,gf=519,xa=35044,sh="300 es",Nn=2e3,Wr=2001,_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rl=Math.PI/180,_a=180/Math.PI;yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==p||c!==f||h!==m){let g=1-a,d=l*p+c*f+h*m+u*x,E=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let T=Math.sqrt(S),_=Math.atan2(T,d*E);g=Math.sin(g*_)/T,a=Math.sin(a*_)/T}let y=a*E;if(l=l*g+p*y,c=c*g+f*y,h=h*g+m*y,u=u*g+x*y,g===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],p=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*p,t[e+1]=l*m+h*p+c*u-a*f,t[e+2]=c*m+h*f+a*p-l*u,t[e+3]=h*m-a*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),p=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*m,this._y=c*f*u-p*h*m,this._z=c*h*m+p*f*u,this._w=c*h*u-p*f*m;break;case"YXZ":this._x=p*h*u+c*f*m,this._y=c*f*u-p*h*m,this._z=c*h*m-p*f*u,this._w=c*h*u+p*f*m;break;case"ZXY":this._x=p*h*u-c*f*m,this._y=c*f*u+p*h*m,this._z=c*h*m+p*f*u,this._w=c*h*u-p*f*m;break;case"ZYX":this._x=p*h*u-c*f*m,this._y=c*f*u+p*h*m,this._z=c*h*m-p*f*u,this._w=c*h*u+p*f*m;break;case"YZX":this._x=p*h*u+c*f*m,this._y=c*f*u+p*h*m,this._z=c*h*m-p*f*u,this._w=c*h*u-p*f*m;break;case"XZY":this._x=p*h*u-c*f*m,this._y=c*f*u-p*h*m,this._z=c*h*m+p*f*u,this._w=c*h*u+p*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return al.copy(this).projectOnVector(t),this.sub(al)}reflect(t){return this.sub(al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new k,eu=new un,Jt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],m=n[8],x=s[0],g=s[3],d=s[6],E=s[1],S=s[4],y=s[7],T=s[2],_=s[5],A=s[8];return r[0]=o*x+a*E+l*T,r[3]=o*g+a*S+l*_,r[6]=o*d+a*y+l*A,r[1]=c*x+h*E+u*T,r[4]=c*g+h*S+u*_,r[7]=c*d+h*y+u*A,r[2]=p*x+f*E+m*T,r[5]=p*g+f*S+m*_,r[8]=p*d+f*y+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,m=e*u+n*p+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=p*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cl.makeScale(t,e)),this}rotate(t){return this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cl=new Jt;nu={};iu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie=lp();ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{As===void 0&&(As=Ys("canvas")),As.width=t.width,As.height=t.height;let s=As.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=As}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ys("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hp=0,Js=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ll(s[o].image)):r.push(ll(s[o]))}else r=ll(s);n.url=r}return e||(t.images[this.uuid]=n),n}};up=0,hl=new k,Be=class i extends _i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ui,s=Ui,r=Ee,o=Ye,a=Tn,l=Bn,c=i.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=pi(),this.name="",this.source=new Js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hl).x}get height(){return this.source.getSize(hl).y}get depth(){return this.source.getSize(hl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fe:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fe:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Jl;Be.DEFAULT_ANISOTROPY=1;he=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],m=l[9],x=l[2],g=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(f+1)/2,T=(d+1)/2,_=(h+p)/4,A=(u+x)/4,M=(m+g)/4;return S>y&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=_/n,r=A/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=_/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=M/r),this.set(n,s,r,e),this}let E=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(u-x)/E,this.z=(p-h)/E,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends _i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ee,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Be(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ee,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Js(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends va{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ma=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),zo.subVectors(this.max,Rr),Cs.subVectors(t.a,Rr),Rs.subVectors(t.b,Rr),Is.subVectors(t.c,Rr),Ci.subVectors(Rs,Cs),Ri.subVectors(Is,Rs),$i.subVectors(Cs,Is);let e=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-$i.z,$i.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,$i.z,0,-$i.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-$i.y,$i.x,0];return!ul(e,Cs,Rs,Is,zo)||(e=[1,0,0,0,1,0,0,0,1],!ul(e,Cs,Rs,Is,zo))?!1:(ko.crossVectors(Ci,Ri),e=[ko.x,ko.y,ko.z],ul(e,Cs,Rs,Is,zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ci=[new k,new k,new k,new k,new k,new k,new k,new k],Dn=new k,Oo=new Zn,Cs=new k,Rs=new k,Is=new k,Ci=new k,Ri=new k,$i=new k,Rr=new k,zo=new k,ko=new k,Ki=new k;fp=new Zn,Ir=new k,fl=new k,yi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):fp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(fl)),this.expandByPoint(Ir.copy(t.center).sub(fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},li=new k,dl=new k,Vo=new k,Ii=new k,pl=new k,Go=new k,ml=new k,qr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){dl.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(dl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Vo),a=Ii.dot(this.direction),l=-Ii.dot(Vo),c=Ii.lengthSq(),h=Math.abs(1-o*o),u,p,f,m;if(h>0)if(u=o*l-a,p=o*a-l,m=r*h,u>=0)if(p>=-m)if(p<=m){let x=1/h;u*=x,p*=x,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-m?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=m?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(dl).addScaledVector(Vo,p),f}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){pl.subVectors(e,t),Go.subVectors(n,t),ml.crossVectors(pl,Go);let o=this.direction.dot(ml),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,t);let l=a*this.direction.dot(Go.crossVectors(Ii,Go));if(l<0)return null;let c=a*this.direction.dot(pl.cross(Ii));if(c<0||l+c>o)return null;let h=-a*Ii.dot(ml);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,p,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,p,f,m,x,g)}set(t,e,n,s,r,o,a,l,c,h,u,p,f,m,x,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=m,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,m=c*h,x=c*u;e[0]=p+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,m=c*h,x=c*u;e[0]=p-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=p*c+x,e[1]=l*u,e[5]=x*c+p,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-p*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=p-x*u}else if(t.order==="XZY"){let p=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dp,t,pp)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Pi.crossVectors(n,ln),Pi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Pi.crossVectors(n,ln)),Pi.normalize(),Ho.crossVectors(ln,Pi),s[0]=Pi.x,s[4]=Ho.x,s[8]=ln.x,s[1]=Pi.y,s[5]=Ho.y,s[9]=ln.y,s[2]=Pi.z,s[6]=Ho.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],m=n[2],x=n[6],g=n[10],d=n[14],E=n[3],S=n[7],y=n[11],T=n[15],_=s[0],A=s[4],M=s[8],b=s[12],w=s[1],R=s[5],B=s[9],U=s[13],F=s[2],G=s[6],z=s[10],Z=s[14],H=s[3],tt=s[7],Y=s[11],K=s[15];return r[0]=o*_+a*w+l*F+c*H,r[4]=o*A+a*R+l*G+c*tt,r[8]=o*M+a*B+l*z+c*Y,r[12]=o*b+a*U+l*Z+c*K,r[1]=h*_+u*w+p*F+f*H,r[5]=h*A+u*R+p*G+f*tt,r[9]=h*M+u*B+p*z+f*Y,r[13]=h*b+u*U+p*Z+f*K,r[2]=m*_+x*w+g*F+d*H,r[6]=m*A+x*R+g*G+d*tt,r[10]=m*M+x*B+g*z+d*Y,r[14]=m*b+x*U+g*Z+d*K,r[3]=E*_+S*w+y*F+T*H,r[7]=E*A+S*R+y*G+T*tt,r[11]=E*M+S*B+y*z+T*Y,r[15]=E*b+S*U+y*Z+T*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],m=t[3],x=t[7],g=t[11],d=t[15];return m*(+r*l*u-s*c*u-r*a*p+n*c*p+s*a*f-n*l*f)+x*(+e*l*f-e*c*p+r*o*p-s*o*f+s*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+d*(-s*a*h-e*l*u+e*a*p+s*o*u-n*o*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],m=t[12],x=t[13],g=t[14],d=t[15],E=u*g*c-x*p*c+x*l*f-a*g*f-u*l*d+a*p*d,S=m*p*c-h*g*c-m*l*f+o*g*f+h*l*d-o*p*d,y=h*x*c-m*u*c+m*a*f-o*x*f-h*a*d+o*u*d,T=m*u*l-h*x*l-m*a*p+o*x*p+h*a*g-o*u*g,_=e*E+n*S+s*y+r*T;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/_;return t[0]=E*A,t[1]=(x*p*r-u*g*r-x*s*f+n*g*f+u*s*d-n*p*d)*A,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*d+n*l*d)*A,t[3]=(u*l*r-a*p*r-u*s*c+n*p*c+a*s*f-n*l*f)*A,t[4]=S*A,t[5]=(h*g*r-m*p*r+m*s*f-e*g*f-h*s*d+e*p*d)*A,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*d-e*l*d)*A,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*f+e*l*f)*A,t[8]=y*A,t[9]=(m*u*r-h*x*r-m*n*f+e*x*f+h*n*d-e*u*d)*A,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*d+e*a*d)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*A,t[12]=T*A,t[13]=(h*x*s-m*u*s+m*n*p-e*x*p-h*n*g+e*u*g)*A,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*g-e*a*g)*A,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*p+e*a*p)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,m=r*u,x=o*h,g=o*u,d=a*u,E=l*c,S=l*h,y=l*u,T=n.x,_=n.y,A=n.z;return s[0]=(1-(x+d))*T,s[1]=(f+y)*T,s[2]=(m-S)*T,s[3]=0,s[4]=(f-y)*_,s[5]=(1-(p+d))*_,s[6]=(g+E)*_,s[7]=0,s[8]=(m+S)*A,s[9]=(g-E)*A,s[10]=(1-(p+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ln.copy(this);let c=1/r,h=1/o,u=1/a;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Nn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Wr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Nn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Wr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new k,Ln=new le,dp=new k(0,0,0),pp=new k(1,1,1),Pi=new k,Ho=new k,ln=new k,ru=new le,ou=new un,sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";Yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mp=0,au=new k,Ds=new un,hi=new le,Wo=new k,Pr=new k,gp=new k,xp=new un,cu=new k(1,0,0),lu=new k(0,1,0),hu=new k(0,0,1),uu={type:"added"},_p={type:"removed"},Ls={type:"childadded",child:null},gl={type:"childremoved",child:null},Te=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new sn,n=new un,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Jt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(lu,t)}rotateZ(t){return this.rotateOnAxis(hu,t)}translateOnAxis(t,e){return au.copy(t).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(lu,t)}translateZ(t){return this.translateOnAxis(hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wo.copy(t):Wo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Pr,Wo,this.up):hi.lookAt(Wo,Pr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(hi),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_p),gl.child=t,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Te.DEFAULT_UP=new k(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Un=new k,ui=new k,xl=new k,fi=new k,Us=new k,Ns=new k,fu=new k,_l=new k,yl=new k,vl=new k,Ml=new he,bl=new he,Sl=new he,di=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Un.subVectors(s,e),ui.subVectors(n,e),xl.subVectors(t,e);let o=Un.dot(Un),a=Un.dot(ui),l=Un.dot(xl),c=ui.dot(ui),h=ui.dot(xl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,m=(o*h-a*l)*p;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ml.setScalar(0),bl.setScalar(0),Sl.setScalar(0),Ml.fromBufferAttribute(t,e),bl.fromBufferAttribute(t,n),Sl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ml,r.x),o.addScaledVector(bl,r.y),o.addScaledVector(Sl,r.z),o}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),ui.subVectors(t,e),Un.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Un.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Us.subVectors(s,n),Ns.subVectors(r,n),_l.subVectors(t,n);let l=Us.dot(_l),c=Ns.dot(_l);if(l<=0&&c<=0)return e.copy(n);yl.subVectors(t,s);let h=Us.dot(yl),u=Ns.dot(yl);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Us,o);vl.subVectors(t,r);let f=Us.dot(vl),m=Ns.dot(vl);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ns,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return fu.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(fu,a);let d=1/(g+x+p);return o=x*d,a=p*d,e.copy(n).addScaledVector(Us,o).addScaledVector(Ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Xo={h:0,s:0,l:0};Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=cp(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Tl(o,r,t+1/3),this.g=Tl(o,r,t),this.b=Tl(o,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=_e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let n=yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return ie.workingToColorSpace(qe.copy(this),t),Math.round(Kt(qe.r*255,0,255))*65536+Math.round(Kt(qe.g*255,0,255))*256+Math.round(Kt(qe.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(qe.copy(this),e);let n=qe.r,s=qe.g,r=qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=_e){ie.workingToColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,s=qe.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Xo);let n=ol(Di.h,Xo.h,e),s=ol(Di.s,Xo.s,e),r=ol(Di.l,Xo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new Nt;Nt.NAMES=yf;yp=0,Fn=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=xi,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=pa,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==pa&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Qt=class extends Fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ce=new k,qo=new yt,vp=0,fe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xa,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xa&&(t.usage=this.usage),t}},Zr=class extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Jr=class extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}},qt=class extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mp=0,Sn=new le,wl=new Te,Fs=new k,hn=new Zn,Dr=new Zn,Ne=new k,se=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rh(t)?Jr:Zr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return wl.lookAt(t),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(hn.min,Dr.min),hn.expandByPoint(Ne),Ne.addVectors(hn.max,Dr.max),hn.expandByPoint(Ne)):(hn.expandByPoint(Dr.min),hn.expandByPoint(Dr.max))}hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ne.fromBufferAttribute(a,c),l&&(Fs.fromBufferAttribute(t,c),Ne.add(Fs)),s=Math.max(s,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let M=0;M<n.count;M++)a[M]=new k,l[M]=new k;let c=new k,h=new k,u=new k,p=new yt,f=new yt,m=new yt,x=new k,g=new k;function d(M,b,w){c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),p.fromBufferAttribute(r,M),f.fromBufferAttribute(r,b),m.fromBufferAttribute(r,w),h.sub(c),u.sub(c),f.sub(p),m.sub(p);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(R),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(R),a[M].add(x),a[b].add(x),a[w].add(x),l[M].add(g),l[b].add(g),l[w].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let M=0,b=E.length;M<b;++M){let w=E[M],R=w.start,B=w.count;for(let U=R,F=R+B;U<F;U+=3)d(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let S=new k,y=new k,T=new k,_=new k;function A(M){T.fromBufferAttribute(s,M),_.copy(T);let b=a[M];S.copy(b),S.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(_,b);let R=y.dot(l[M])<0?-1:1;o.setXYZW(M,S.x,S.y,S.z,R)}for(let M=0,b=E.length;M<b;++M){let w=E[M],R=w.start,B=w.count;for(let U=R,F=R+B;U<F;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let p=0,f=t.count;p<f;p+=3){let m=t.getX(p+0),x=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let d=0;d<h;d++)p[m++]=c[f++]}return new fe(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},du=new le,ji=new qr,Yo=new yi,pu=new k,Zo=new k,Jo=new k,$o=new k,El=new k,Ko=new k,mu=new k,jo=new k,Wt=class extends Te{constructor(t=new se,e=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(El.fromBufferAttribute(u,t),o?Ko.addScaledVector(El,h):Ko.addScaledVector(El.sub(e),h))}e.add(Ko)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(Yo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Yo,pu)===null||ji.origin.distanceToSquared(pu)>(t.far-t.near)**2))&&(du.copy(r).invert(),ji.copy(t.ray).applyMatrix4(du),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=p.length;m<x;m++){let g=p[m],d=o[g.materialIndex],E=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=E,T=S;y<T;y+=3){let _=a.getX(y),A=a.getX(y+1),M=a.getX(y+2);s=Qo(this,d,t,n,c,h,u,_,A,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,d=x;g<d;g+=3){let E=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);s=Qo(this,o,t,n,c,h,u,E,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=p.length;m<x;m++){let g=p[m],d=o[g.materialIndex],E=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=E,T=S;y<T;y+=3){let _=y,A=y+1,M=y+2;s=Qo(this,d,t,n,c,h,u,_,A,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,d=x;g<d;g+=3){let E=g,S=g+1,y=g+2;s=Qo(this,o,t,n,c,h,u,E,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};Oe=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function m(x,g,d,E,S,y,T,_,A,M,b){let w=y/A,R=T/M,B=y/2,U=T/2,F=_/2,G=A+1,z=M+1,Z=0,H=0,tt=new k;for(let Y=0;Y<z;Y++){let K=Y*R-U;for(let ft=0;ft<G;ft++){let bt=ft*w-B;tt[x]=bt*E,tt[g]=K*S,tt[d]=F,c.push(tt.x,tt.y,tt.z),tt[x]=0,tt[g]=0,tt[d]=_>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(ft/A),u.push(1-Y/M),Z+=1}}for(let Y=0;Y<M;Y++)for(let K=0;K<A;K++){let ft=p+K+G*Y,bt=p+K+G*(Y+1),ut=p+(K+1)+G*(Y+1),W=p+(K+1)+G*Y;l.push(ft,bt,W),l.push(bt,ut,W),H+=6}a.addGroup(f,H,b),f+=H,p+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};vf={clone:ds,merge:Ze},Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},$r=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new k,gu=new yt,xu=new yt,Re=class extends $r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,gu,xu),e.subVectors(xu,gu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bs=-90,Os=1,ba=class extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Re(Bs,Os,t,e);s.layers=this.layers,this.add(s);let r=new Re(Bs,Os,t,e);r.layers=this.layers,this.add(r);let o=new Re(Bs,Os,t,e);o.layers=this.layers,this.add(o);let a=new Re(Bs,Os,t,e);a.layers=this.layers,this.add(a);let l=new Re(Bs,Os,t,e);l.layers=this.layers,this.add(l);let c=new Re(Bs,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Kr=class extends Be{constructor(t=[],e=us,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sa=class extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Oe(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Si});r.uniforms.tEquirect.value=e;let o=new Wt(s,r),a=e.minFilter;return e.minFilter===Ye&&(e.minFilter=Ee),new ba(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ae=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ep={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),d=this._getHandJoint(c,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&p>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ep)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},vi=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xa,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},je=new k,Ks=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jn=class extends Fn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lr=new k,ks=new k,Vs=new k,Gs=new yt,Ur=new yt,Mf=new le,ta=new k,Nr=new k,ea=new k,_u=new yt,Al=new yt,yu=new yt,Mi=class extends Te{constructor(t=new Jn){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qr(e,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new Ks(n,3,0,!1)),zs.setAttribute("uv",new Ks(n,2,3,!1))}this.geometry=zs,this.material=t,this.center=new yt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),Mf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Vs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;na(ta.set(-.5,-.5,0),Vs,o,ks,s,r),na(Nr.set(.5,-.5,0),Vs,o,ks,s,r),na(ea.set(.5,.5,0),Vs,o,ks,s,r),_u.set(0,0),Al.set(1,0),yu.set(1,1);let a=t.ray.intersectTriangle(ta,Nr,ea,!1,Lr);if(a===null&&(na(Nr.set(-.5,.5,0),Vs,o,ks,s,r),Al.set(0,1),a=t.ray.intersectTriangle(ta,ea,Nr,!1,Lr),a===null))return;let l=t.ray.origin.distanceTo(Lr);l<t.near||l>t.far||e.push({distance:l,point:Lr.clone(),uv:di.getInterpolation(Lr,ta,Nr,ea,_u,Al,yu,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Qe=class extends Be{constructor(t=null,e=1,n=1,s,r,o,a,l,c=nn,h=nn,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},js=class extends fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hs=new le,vu=new le,ia=[],Mu=new Zn,Ap=new le,Fr=new Wt,Br=new yi,ss=class extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new js(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ap)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),Mu.copy(t.boundingBox).applyMatrix4(Hs),this.boundingBox.union(Mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),Br.copy(t.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),t.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),vu.multiplyMatrices(n,Hs),Fr.matrixWorld=vu,Fr.raycast(t,ia);for(let o=0,a=ia.length;o<a;o++){let l=ia[o];l.instanceId=r,l.object=this,e.push(l)}ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qe(new Float32Array(s*this.count),s,this.count,ic,On));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cl=new k,Cp=new k,Rp=new Jt,Xn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cl.subVectors(n,e).cross(Cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Cl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rp.getNormalMatrix(t),s=this.coplanarPoint(Cl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new yi,Ip=new yt(.5,.5),sa=new k,Qs=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],m=r[8],x=r[9],g=r[10],d=r[11],E=r[12],S=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,d-m,T-E).normalize(),s[1].setComponents(c+o,f+h,d+m,T+E).normalize(),s[2].setComponents(c+a,f+u,d+x,T+S).normalize(),s[3].setComponents(c-a,f-u,d-x,T-S).normalize(),n)s[4].setComponents(l,p,g,y).normalize(),s[5].setComponents(c-l,f-p,d-g,T-y).normalize();else if(s[4].setComponents(c-l,f-p,d-g,T-y).normalize(),e===Nn)s[5].setComponents(c+l,f+p,d+g,T+y).normalize();else if(e===Wr)s[5].setComponents(l,p,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=Ip.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sa.x=s.normal.x>0?t.max.x:t.min.x,sa.y=s.normal.y>0?t.max.y:t.min.y,sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tr=class extends Fn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bu=new le,Ol=new qr,ra=new yi,oa=new k,to=class extends Te{constructor(t=new se,e=new tr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,t.ray.intersectsSphere(ra)===!1)return;bu.copy(s).invert(),Ol.copy(t.ray).applyMatrix4(bu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=p,x=f;m<x;m++){let g=c.getX(m);oa.fromBufferAttribute(u,g),Su(oa,g,l,s,t,e,this)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=p,x=f;m<x;m++)oa.fromBufferAttribute(u,m),Su(oa,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};rn=class extends Be{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},eo=class extends Be{constructor(t,e,n=ki,s,r,o,a=nn,l=nn,c,h=qs,u=1){if(h!==qs&&h!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},no=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fi=class i extends se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new k,h=new yt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ze=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],m=0,x=[],g=n/2,d=0;E(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(f,2));function E(){let y=new k,T=new k,_=0,A=(e-t)/n;for(let M=0;M<=r;M++){let b=[],w=M/r,R=w*(e-t)+t;for(let B=0;B<=s;B++){let U=B/s,F=U*l+a,G=Math.sin(F),z=Math.cos(F);T.x=R*G,T.y=-w*n+g,T.z=R*z,u.push(T.x,T.y,T.z),y.set(G,A,z).normalize(),p.push(y.x,y.y,y.z),f.push(U,1-w),b.push(m++)}x.push(b)}for(let M=0;M<s;M++)for(let b=0;b<r;b++){let w=x[b][M],R=x[b+1][M],B=x[b+1][M+1],U=x[b][M+1];(t>0||b!==0)&&(h.push(w,R,U),_+=3),(e>0||b!==r-1)&&(h.push(R,B,U),_+=3)}c.addGroup(d,_,0),d+=_}function S(y){let T=m,_=new yt,A=new k,M=0,b=y===!0?t:e,w=y===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,g*w,0),p.push(0,w,0),f.push(.5,.5),m++;let R=m;for(let B=0;B<=s;B++){let F=B/s*l+a,G=Math.cos(F),z=Math.sin(F);A.x=b*z,A.y=g*w,A.z=b*G,u.push(A.x,A.y,A.z),p.push(0,w,0),_.x=G*.5+.5,_.y=z*.5*w+.5,f.push(_.x,_.y),m++}for(let B=0;B<s;B++){let U=T+B,F=R+B;y===!0?h.push(F,F+1,U):h.push(F+1,F,U),M+=3}c.addGroup(d,M,y===!0?1:2),d+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rs=class i extends ze{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(o-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new yt:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],o=[],a=new k,l=new le;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Kt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Kt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},er=class extends dn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ta=class extends er{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};aa=new k,Rl=new ah,Il=new ah,Pl=new ah,Bi=class extends dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(aa.subVectors(s[0],s[1]).add(s[0]),c=aa);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(aa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=aa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Rl.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,m,x,g),Il.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,m,x,g),Pl.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Rl.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Il.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Pl.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(Rl.calc(l),Il.calc(l),Pl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};io=class extends dn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vr(t,s.x,r.x,o.x,a.x),Vr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wa=class extends dn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vr(t,s.x,r.x,o.x,a.x),Vr(t,s.y,r.y,o.y,a.y),Vr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},so=class extends dn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends dn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends dn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(kr(t,s.x,r.x,o.x),kr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends dn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(kr(t,s.x,r.x,o.x),kr(t,s.y,r.y,o.y),kr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Tu(a,l.x,c.x,h.x,u.x),Tu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Aa=Object.freeze({__proto__:null,ArcCurve:Ta,CatmullRomCurve3:Bi,CubicBezierCurve:io,CubicBezierCurve3:wa,EllipseCurve:er,LineCurve:so,LineCurve3:Ea,QuadraticBezierCurve:ro,QuadraticBezierCurve3:oo,SplineCurve:ao}),Ca=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Aa[s.type]().fromJSON(s))}return this}},os=class extends Ca{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new so(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ro(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new io(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ao(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new er(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$n=class extends os{constructor(t){super(t),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new os().fromJSON(s))}return this}};Vl=class{static triangulate(t,e,n=2){return Op(t,e,n)}},es=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Eu(t),Au(n,t);let o=t.length;e.forEach(Eu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Au(n,e[l]);let a=Vl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};bi=class i extends se{constructor(t=new $n([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:em,S,y=!1,T,_,A,M;d&&(S=d.getSpacedPoints(h),y=!0,p=!1,T=d.computeFrenetFrames(h,!1),_=new k,A=new k,M=new k),p||(g=0,f=0,m=0,x=0);let b=a.extractPoints(c),w=b.shape,R=b.holes;if(!es.isClockWise(w)){w=w.reverse();for(let ht=0,ct=R.length;ht<ct;ht++){let ot=R[ht];es.isClockWise(ot)&&(R[ht]=ot.reverse())}}function U(ht){let ot=10000000000000001e-36,rt=ht[0];for(let mt=1;mt<=ht.length;mt++){let gt=mt%ht.length,vt=ht[gt],zt=vt.x-rt.x,Bt=vt.y-rt.y,P=zt*zt+Bt*Bt,v=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(rt.x),Math.abs(rt.y)),D=ot*v*v;if(P<=D){ht.splice(gt,1),mt--;continue}rt=vt}}U(w),R.forEach(U);let F=R.length,G=w;for(let ht=0;ht<F;ht++){let ct=R[ht];w=w.concat(ct)}function z(ht,ct,ot){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(ct,ot)}let Z=w.length;function H(ht,ct,ot){let rt,mt,gt,vt=ht.x-ct.x,zt=ht.y-ct.y,Bt=ot.x-ht.x,P=ot.y-ht.y,v=vt*vt+zt*zt,D=vt*P-zt*Bt;if(Math.abs(D)>Number.EPSILON){let N=Math.sqrt(v),L=Math.sqrt(Bt*Bt+P*P),I=ct.x-zt/N,V=ct.y+vt/N,q=ot.x-P/L,st=ot.y+Bt/L,lt=((q-I)*P-(st-V)*Bt)/(vt*P-zt*Bt);rt=I+vt*lt-ht.x,mt=V+zt*lt-ht.y;let nt=rt*rt+mt*mt;if(nt<=2)return new yt(rt,mt);gt=Math.sqrt(nt/2)}else{let N=!1;vt>Number.EPSILON?Bt>Number.EPSILON&&(N=!0):vt<-Number.EPSILON?Bt<-Number.EPSILON&&(N=!0):Math.sign(zt)===Math.sign(P)&&(N=!0),N?(rt=-zt,mt=vt,gt=Math.sqrt(v)):(rt=vt,mt=zt,gt=Math.sqrt(v/2))}return new yt(rt/gt,mt/gt)}let tt=[];for(let ht=0,ct=G.length,ot=ct-1,rt=ht+1;ht<ct;ht++,ot++,rt++)ot===ct&&(ot=0),rt===ct&&(rt=0),tt[ht]=H(G[ht],G[ot],G[rt]);let Y=[],K,ft=tt.concat();for(let ht=0,ct=F;ht<ct;ht++){let ot=R[ht];K=[];for(let rt=0,mt=ot.length,gt=mt-1,vt=rt+1;rt<mt;rt++,gt++,vt++)gt===mt&&(gt=0),vt===mt&&(vt=0),K[rt]=H(ot[rt],ot[gt],ot[vt]);Y.push(K),ft=ft.concat(K)}let bt;if(g===0)bt=es.triangulateShape(G,R);else{let ht=[],ct=[];for(let ot=0;ot<g;ot++){let rt=ot/g,mt=f*Math.cos(rt*Math.PI/2),gt=m*Math.sin(rt*Math.PI/2)+x;for(let vt=0,zt=G.length;vt<zt;vt++){let Bt=z(G[vt],tt[vt],gt);Ct(Bt.x,Bt.y,-mt),rt===0&&ht.push(Bt)}for(let vt=0,zt=F;vt<zt;vt++){let Bt=R[vt];K=Y[vt];let P=[];for(let v=0,D=Bt.length;v<D;v++){let N=z(Bt[v],K[v],gt);Ct(N.x,N.y,-mt),rt===0&&P.push(N)}rt===0&&ct.push(P)}}bt=es.triangulateShape(ht,ct)}let ut=bt.length,W=m+x;for(let ht=0;ht<Z;ht++){let ct=p?z(w[ht],ft[ht],W):w[ht];y?(A.copy(T.normals[0]).multiplyScalar(ct.x),_.copy(T.binormals[0]).multiplyScalar(ct.y),M.copy(S[0]).add(A).add(_),Ct(M.x,M.y,M.z)):Ct(ct.x,ct.y,0)}for(let ht=1;ht<=h;ht++)for(let ct=0;ct<Z;ct++){let ot=p?z(w[ct],ft[ct],W):w[ct];y?(A.copy(T.normals[ht]).multiplyScalar(ot.x),_.copy(T.binormals[ht]).multiplyScalar(ot.y),M.copy(S[ht]).add(A).add(_),Ct(M.x,M.y,M.z)):Ct(ot.x,ot.y,u/h*ht)}for(let ht=g-1;ht>=0;ht--){let ct=ht/g,ot=f*Math.cos(ct*Math.PI/2),rt=m*Math.sin(ct*Math.PI/2)+x;for(let mt=0,gt=G.length;mt<gt;mt++){let vt=z(G[mt],tt[mt],rt);Ct(vt.x,vt.y,u+ot)}for(let mt=0,gt=R.length;mt<gt;mt++){let vt=R[mt];K=Y[mt];for(let zt=0,Bt=vt.length;zt<Bt;zt++){let P=z(vt[zt],K[zt],rt);y?Ct(P.x,P.y+S[h-1].y,S[h-1].x+ot):Ct(P.x,P.y,u+ot)}}}j(),Q();function j(){let ht=s.length/3;if(p){let ct=0,ot=Z*ct;for(let rt=0;rt<ut;rt++){let mt=bt[rt];St(mt[2]+ot,mt[1]+ot,mt[0]+ot)}ct=h+g*2,ot=Z*ct;for(let rt=0;rt<ut;rt++){let mt=bt[rt];St(mt[0]+ot,mt[1]+ot,mt[2]+ot)}}else{for(let ct=0;ct<ut;ct++){let ot=bt[ct];St(ot[2],ot[1],ot[0])}for(let ct=0;ct<ut;ct++){let ot=bt[ct];St(ot[0]+Z*h,ot[1]+Z*h,ot[2]+Z*h)}}n.addGroup(ht,s.length/3-ht,0)}function Q(){let ht=s.length/3,ct=0;dt(G,ct),ct+=G.length;for(let ot=0,rt=R.length;ot<rt;ot++){let mt=R[ot];dt(mt,ct),ct+=mt.length}n.addGroup(ht,s.length/3-ht,1)}function dt(ht,ct){let ot=ht.length;for(;--ot>=0;){let rt=ot,mt=ot-1;mt<0&&(mt=ht.length-1);for(let gt=0,vt=h+g*2;gt<vt;gt++){let zt=Z*gt,Bt=Z*(gt+1),P=ct+rt+zt,v=ct+mt+zt,D=ct+mt+Bt,N=ct+rt+Bt;kt(P,v,D,N)}}}function Ct(ht,ct,ot){l.push(ht),l.push(ct),l.push(ot)}function St(ht,ct,ot){Yt(ht),Yt(ct),Yt(ot);let rt=s.length/3,mt=E.generateTopUV(n,s,rt-3,rt-2,rt-1);O(mt[0]),O(mt[1]),O(mt[2])}function kt(ht,ct,ot,rt){Yt(ht),Yt(ct),Yt(rt),Yt(ct),Yt(ot),Yt(rt);let mt=s.length/3,gt=E.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);O(gt[0]),O(gt[1]),O(gt[3]),O(gt[1]),O(gt[2]),O(gt[3])}function Yt(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function O(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return nm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Aa[s.type]().fromJSON(s)),new i(n,t.options)}},em={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new yt(r,o),new yt(a,l),new yt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new yt(o,1-l),new yt(c,1-u),new yt(p,1-m),new yt(x,1-d)]:[new yt(a,1-l),new yt(h,1-u),new yt(f,1-m),new yt(g,1-d)]}};uo=class i extends se{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new k,p=new yt,f=new k,m=new k,x=new k,g=0,d=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:g=t[E+1].x-t[E].x,d=t[E+1].y-t[E].y,f.x=d*1,f.y=-g,f.z=d*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[E+1].x-t[E].x,d=t[E+1].y-t[E].y,f.x=d*1,f.y=-g,f.z=d*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let E=0;E<=e;E++){let S=n+E*h*s,y=Math.sin(S),T=Math.cos(S);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*y,u.y=t[_].y,u.z=t[_].x*T,o.push(u.x,u.y,u.z),p.x=E/e,p.y=_/(t.length-1),a.push(p.x,p.y);let A=l[3*_+0]*y,M=l[3*_+1],b=l[3*_+0]*T;c.push(A,M,b)}}for(let E=0;E<e;E++)for(let S=0;S<t.length-1;S++){let y=S+E*t.length,T=y,_=y+t.length,A=y+t.length+1,M=y+1;r.push(T,_,M),r.push(A,M,_)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ke=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,p=e/l,f=[],m=[],x=[],g=[];for(let d=0;d<h;d++){let E=d*p-o;for(let S=0;S<c;S++){let y=S*u-r;m.push(y,-E,0),x.push(0,0,1),g.push(S/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<a;E++){let S=E+c*d,y=E+c*(d+1),T=E+1+c*(d+1),_=E+1+c*d;f.push(S,y,_),f.push(y,T,_)}this.setIndex(f),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},fo=class i extends se{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,p=(e-t)/s,f=new k,m=new yt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let d=r+g/n*o;f.x=u*Math.cos(d),f.y=u*Math.sin(d),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=p}for(let x=0;x<s;x++){let g=x*(n+1);for(let d=0;d<n;d++){let E=d+g,S=E,y=E+n+1,T=E+n+2,_=E+1;a.push(S,y,_),a.push(y,T,_)}}this.setIndex(a),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Kn=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,p=new k,f=[],m=[],x=[],g=[];for(let d=0;d<=n;d++){let E=[],S=d/n,y=0;d===0&&o===0?y=.5/e:d===n&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let _=T/e;u.x=-t*Math.cos(s+_*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+_*r)*Math.sin(o+S*a),m.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),g.push(_+y,1-S),E.push(c++)}h.push(E)}for(let d=0;d<n;d++)for(let E=0;E<e;E++){let S=h[d][E+1],y=h[d][E],T=h[d+1][E],_=h[d+1][E+1];(d!==0||o>0)&&f.push(S,y,_),(d!==n-1||l<Math.PI)&&f.push(y,T,_)}this.setIndex(f),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},cs=class i extends se{constructor(t=new oo(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new yt,h=new k,u=[],p=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(f,2));function x(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),E(),d()}function g(S){h=t.getPointAt(S/e,h);let y=o.normals[S],T=o.binormals[S];for(let _=0;_<=s;_++){let A=_/s*Math.PI*2,M=Math.sin(A),b=-Math.cos(A);l.x=b*y.x+M*T.x,l.y=b*y.y+M*T.y,l.z=b*y.z+M*T.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){let T=(s+1)*(S-1)+(y-1),_=(s+1)*S+(y-1),A=(s+1)*S+y,M=(s+1)*(S-1)+y;m.push(T,_,M),m.push(_,A,M)}}function E(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)c.x=S/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Aa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Pe=class extends Fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},po=class extends Fn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ra=class extends Fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ia=class extends Fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pa=class extends ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nl:r=t,a=2*e-n;break;case Fl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nl:o=t,l=2*n-e;break;case Fl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,d=-p*g+2*p*x-p*m,E=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*m+1,S=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let T=0;T!==a;++T)r[T]=d*o[h+T]+E*o[c+T]+S*o[l+T]+y*o[u+T];return r}},Da=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},La=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ha(e,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ha(t.times,Array),values:ha(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Gr:e=this.InterpolantFactoryMethodDiscrete;break;case ga:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&im(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,p=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[p+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=ga;Oi=class extends pn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Gr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;Ua=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};Ua.prototype.ValueTypeName="color";Na=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};Na.prototype.ValueTypeName="number";Fa=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)un.slerpFlat(r,0,o,c-a,o,c,l);return r}},mo=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}};mo.prototype.ValueTypeName="quaternion";mo.prototype.InterpolantFactoryMethodSmooth=void 0;zi=class extends pn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Gr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;Ba=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};Ba.prototype.ValueTypeName="vector";fa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Oa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ef=new Oa,ir=class{constructor(t){this.manager=t!==void 0?t:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ir.DEFAULT_MATERIAL_NAME="__DEFAULT";Ws=new WeakMap,za=class extends ir{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=fa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Ws.get(o);u===void 0&&(u=[],Ws.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Ys("img");function l(){h(),e&&e(this);let u=Ws.get(this)||[];for(let p=0;p<u.length;p++){let f=u[p];f.onLoad&&f.onLoad(this)}Ws.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),fa.remove(`image:${t}`);let p=Ws.get(this)||[];for(let f=0;f<p.length;f++){let m=p[f];m.onError&&m.onError(u)}Ws.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fa.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}},go=class extends ir{constructor(t){super(t)}load(t,e,n,s){let r=new Be,o=new za(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},sr=class extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xo=class extends sr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Dl=new le,Cu=new k,Ru=new k,ka=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ru),e.updateMatrixWorld(),Dl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Iu=new le,Or=new k,Ll=new k,Gl=class extends ka{constructor(){super(new Re(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Or.setFromMatrixPosition(t.matrixWorld),n.position.copy(Or),Ll.copy(n.position),Ll.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ll),n.updateMatrixWorld(),s.makeTranslation(-Or.x,-Or.y,-Or.z),Iu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Iu,n.coordinateSystem,n.reversedDepth)}},hs=class extends sr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},_o=class extends $r{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hl=class extends ka{constructor(){super(new _o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jn=class extends sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Hl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Va=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},ch="\\[\\]\\.:\\/",sm=new RegExp("["+ch+"]","g"),lh="[^"+ch+"]",rm="[^"+ch.replace("\\.","")+"]",om=/((?:WC+[\/:])*)/.source.replace("WC",lh),am=/(WCOD+)?/.source.replace("WCOD",rm),cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),hm=new RegExp("^"+om+am+cm+lm+"$"),um=["material","materials","bones","map"],Wl=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sm,"")}static parseTrackName(t){let e=hm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);um.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=Wl;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];F_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function $f(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let p=0;for(let f=1;f<u.length;f++){let m=u[p],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++p,u[p]=x)}u.length=p+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function jg(i,t,e,n,s,r,o){let a=new Nt(0),l=r===!0?0:1,c,h,u=null,p=0,f=null;function m(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function x(S){let y=!1,T=m(S);T===null?d(a,l):T&&T.isColor&&(d(T,1),y=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,y){let T=m(y);T&&(T.isCubeTexture||T.mapping===yo)?(h===void 0&&(h=new Wt(new Oe(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:ds(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,A,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ps.copy(y.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(ps)),h.material.toneMapped=ie.getTransfer(T.colorSpace)!==ue,(u!==T||p!==T.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,p=T.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Wt(new ke(2,2),new fn({name:"BackgroundMaterial",uniforms:ds(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ie.getTransfer(T.colorSpace)!==ue,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||p!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,p=T.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,y){S.getRGB(Fc,oh(i)),n.buffers.color.setClear(Fc.r,Fc.g,Fc.b,y,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(a,l)},render:x,addToRenderList:g,dispose:E}}function Qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(w,R,B,U,F){let G=!1,z=u(U,B,R);r!==z&&(r=z,c(r.object)),G=f(w,U,B,F),G&&m(w,U,B,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(w,R,B,U),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,R,B){let U=B.wireframe===!0,F=n[w.id];F===void 0&&(F={},n[w.id]=F);let G=F[R.id];G===void 0&&(G={},F[R.id]=G);let z=G[U];return z===void 0&&(z=p(l()),G[U]=z),z}function p(w){let R=[],B=[],U=[];for(let F=0;F<e;F++)R[F]=0,B[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:U,object:w,attributes:{},index:null}}function f(w,R,B,U){let F=r.attributes,G=R.attributes,z=0,Z=B.getAttributes();for(let H in Z)if(Z[H].location>=0){let Y=F[H],K=G[H];if(K===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),Y===void 0||Y.attribute!==K||K&&Y.data!==K.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function m(w,R,B,U){let F={},G=R.attributes,z=0,Z=B.getAttributes();for(let H in Z)if(Z[H].location>=0){let Y=G[H];Y===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(Y=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(Y=w.instanceColor));let K={};K.attribute=Y,Y&&Y.data&&(K.data=Y.data),F[H]=K,z++}r.attributes=F,r.attributesNum=z,r.index=U}function x(){let w=r.newAttributes;for(let R=0,B=w.length;R<B;R++)w[R]=0}function g(w){d(w,0)}function d(w,R){let B=r.newAttributes,U=r.enabledAttributes,F=r.attributeDivisors;B[w]=1,U[w]===0&&(i.enableVertexAttribArray(w),U[w]=1),F[w]!==R&&(i.vertexAttribDivisor(w,R),F[w]=R)}function E(){let w=r.newAttributes,R=r.enabledAttributes;for(let B=0,U=R.length;B<U;B++)R[B]!==w[B]&&(i.disableVertexAttribArray(B),R[B]=0)}function S(w,R,B,U,F,G,z){z===!0?i.vertexAttribIPointer(w,R,B,F,G):i.vertexAttribPointer(w,R,B,U,F,G)}function y(w,R,B,U){x();let F=U.attributes,G=B.getAttributes(),z=R.defaultAttributeValues;for(let Z in G){let H=G[Z];if(H.location>=0){let tt=F[Z];if(tt===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(tt=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(tt=w.instanceColor)),tt!==void 0){let Y=tt.normalized,K=tt.itemSize,ft=t.get(tt);if(ft===void 0)continue;let bt=ft.buffer,ut=ft.type,W=ft.bytesPerElement,j=ut===i.INT||ut===i.UNSIGNED_INT||tt.gpuType===tc;if(tt.isInterleavedBufferAttribute){let Q=tt.data,dt=Q.stride,Ct=tt.offset;if(Q.isInstancedInterleavedBuffer){for(let St=0;St<H.locationSize;St++)d(H.location+St,Q.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let St=0;St<H.locationSize;St++)g(H.location+St);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let St=0;St<H.locationSize;St++)S(H.location+St,K/H.locationSize,ut,Y,dt*W,(Ct+K/H.locationSize*St)*W,j)}else{if(tt.isInstancedBufferAttribute){for(let Q=0;Q<H.locationSize;Q++)d(H.location+Q,tt.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Q=0;Q<H.locationSize;Q++)g(H.location+Q);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let Q=0;Q<H.locationSize;Q++)S(H.location+Q,K/H.locationSize,ut,Y,K*W,K/H.locationSize*Q*W,j)}}else if(z!==void 0){let Y=z[Z];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(H.location,Y);break;case 3:i.vertexAttrib3fv(H.location,Y);break;case 4:i.vertexAttrib4fv(H.location,Y);break;default:i.vertexAttrib1fv(H.location,Y)}}}}E()}function T(){M();for(let w in n){let R=n[w];for(let B in R){let U=R[B];for(let F in U)h(U[F].object),delete U[F];delete R[B]}delete n[w]}}function _(w){if(n[w.id]===void 0)return;let R=n[w.id];for(let B in R){let U=R[B];for(let F in U)h(U[F].object),delete U[F];delete R[B]}delete n[w.id]}function A(w){for(let R in n){let B=n[R];if(B[w.id]===void 0)continue;let U=B[w.id];for(let F in U)h(U[F].object),delete U[F];delete B[w.id]}}function M(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function t1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,p){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],p[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*p[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function e1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Tn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let M=A===ar&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Bn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==On&&!M)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:T,maxSamples:_}}function n1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Xn,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let E=r?0:n,S=E*4,y=d.clippingState||null;l.value=y,y=h(m,p,S,f);for(let T=0;T!==S;++T)y[T]=e[T];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let d=f+x*4,E=p.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<d)&&(g=new Float32Array(d));for(let S=0,y=f;S!==x;++S,y+=4)o.copy(u[S]).applyMatrix4(E,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function i1(i){let t=new WeakMap;function e(o,a){return a===rr?o.mapping=us:a===ja&&(o.mapping=fs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===rr||a===ja)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Sa(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}function r1(i){let t=[],e=[],n=[],s=i,r=i-ur+1+Af.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ur?l=Af[o-i+ur-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,d=1,E=new Float32Array(x*m*f),S=new Float32Array(g*m*f),y=new Float32Array(d*m*f);for(let _=0;_<f;_++){let A=_%3*2/3-1,M=_>2?0:-1,b=[A,M,0,A+2/3,M,0,A+2/3,M+1,0,A,M,0,A+2/3,M+1,0,A,M+1,0];E.set(b,x*m*_),S.set(p,g*m*_);let w=[_,_,_,_,_,_];y.set(w,d*m*_)}let T=new se;T.setAttribute("position",new fe(E,x)),T.setAttribute("uv",new fe(S,g)),T.setAttribute("faceIndex",new fe(y,d)),t.push(T),s>ur&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function If(i,t,e){let n=new Yn(i,t,e);return n.texture.mapping=yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function o1(i,t,e){let n=new Float32Array(xs),s=new k(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Pf(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Df(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Eh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function a1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===rr||l===ja,h=l===us||l===fs;if(c||h){let u=t.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new zc(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new zc(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function c1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function l1(i,t,e,n){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let f in p)t.update(p[f],i.ARRAY_BUFFER)}function c(u){let p=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let E=f.array;x=f.version;for(let S=0,y=E.length;S<y;S+=3){let T=E[S+0],_=E[S+1],A=E[S+2];p.push(T,_,_,A,A,T)}}else if(m!==void 0){let E=m.array;x=m.version;for(let S=0,y=E.length/3-1;S<y;S+=3){let T=S+0,_=S+1,A=S+2;p.push(T,_,_,A,A,T)}}else return;let g=new(rh(p)?Jr:Zr)(p,1);g.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,g)}function h(u){let p=r.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function h1(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*o),e.update(f,n,1)}function c(p,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,p*o,m),e.update(f,n,m))}function h(p,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,m);let g=0;for(let d=0;d<m;d++)g+=f[d];e.update(g,n,1)}function u(p,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<p.length;d++)c(p[d]/o,f[d],x[d]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,x,0,m);let d=0;for(let E=0;E<m;E++)d+=f[E]*x[E];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function u1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function f1(i,t,e){let n=new WeakMap,s=new he;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let y=a.attributes.position.count*S,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let _=new Float32Array(y*T*4*u),A=new Xr(_,y,T,u);A.type=On,A.needsUpdate=!0;let M=S*4;for(let w=0;w<u;w++){let R=g[w],B=d[w],U=E[w],F=y*T*4*w;for(let G=0;G<R.count;G++){let z=G*M;f===!0&&(s.fromBufferAttribute(R,G),_[F+z+0]=s.x,_[F+z+1]=s.y,_[F+z+2]=s.z,_[F+z+3]=0),m===!0&&(s.fromBufferAttribute(B,G),_[F+z+4]=s.x,_[F+z+5]=s.y,_[F+z+6]=s.z,_[F+z+7]=0),x===!0&&(s.fromBufferAttribute(U,G),_[F+z+8]=s.x,_[F+z+9]=s.y,_[F+z+10]=s.z,_[F+z+11]=U.itemSize===4?s.w:1)}}p={count:u,texture:A,size:new yt(y,T)},n.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function d1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}function pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Uf[s];if(r===void 0&&(r=new Float32Array(s),Uf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function kc(i,t){let e=Nf[t];e===void 0&&(e=new Int32Array(t),Nf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function p1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function _1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;Of.set(n),i.uniformMatrix2fv(this.addr,!1,Of),Le(e,n)}}function y1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;Bf.set(n),i.uniformMatrix3fv(this.addr,!1,Bf),Le(e,n)}}function v1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;Ff.set(n),i.uniformMatrix4fv(this.addr,!1,Ff),Le(e,n)}}function M1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function w1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function R1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lf.compareFunction=ih,r=Lf):r=Kf,e.setTexture2D(t||r,s)}function I1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qf,s)}function P1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||td,s)}function D1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jf,s)}function L1(i){switch(i){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return x1;case 35674:return _1;case 35675:return y1;case 35676:return v1;case 5124:case 35670:return M1;case 35667:case 35671:return b1;case 35668:case 35672:return S1;case 35669:case 35673:return T1;case 5125:return w1;case 36294:return E1;case 36295:return A1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return D1}}function U1(i,t){i.uniform1fv(this.addr,t)}function N1(i,t){let e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function F1(i,t){let e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function B1(i,t){let e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function O1(i,t){let e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function z1(i,t){let e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function k1(i,t){let e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function V1(i,t){i.uniform1iv(this.addr,t)}function G1(i,t){i.uniform2iv(this.addr,t)}function H1(i,t){i.uniform3iv(this.addr,t)}function W1(i,t){i.uniform4iv(this.addr,t)}function X1(i,t){i.uniform1uiv(this.addr,t)}function q1(i,t){i.uniform2uiv(this.addr,t)}function Y1(i,t){i.uniform3uiv(this.addr,t)}function Z1(i,t){i.uniform4uiv(this.addr,t)}function J1(i,t,e){let n=this.cache,s=t.length,r=kc(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Kf,r[o])}function $1(i,t,e){let n=this.cache,s=t.length,r=kc(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qf,r[o])}function K1(i,t,e){let n=this.cache,s=t.length,r=kc(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||td,r[o])}function j1(i,t,e){let n=this.cache,s=t.length,r=kc(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jf,r[o])}function Q1(i){switch(i){case 5126:return U1;case 35664:return N1;case 35665:return F1;case 35666:return B1;case 35674:return O1;case 35675:return z1;case 35676:return k1;case 5124:case 35670:return V1;case 35667:case 35671:return G1;case 35668:case 35672:return H1;case 35669:case 35673:return W1;case 5125:return X1;case 36294:return q1;case 36295:return Y1;case 36296:return Z1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return j1}}function zf(i,t){i.seq.push(t),i.map[t.id]=t}function tx(i,t,e){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),o=xh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){zf(e,c===void 0?new _h(a,i,t):new yh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new vh(a),zf(e,u)),e=u}}}function kf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function ix(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function sx(i){ie._getMatrix(Vf,ie.workingColorSpace,i);let t=`mat3( ${Vf.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Hr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ix(i.getShaderSource(t),a)}else return r}function rx(i,t){let e=sx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ox(i,t){let e;switch(t){case Qu:e="Linear";break;case tf:e="Reinhard";break;case ef:e="Cineon";break;case Ka:e="ACESFilmic";break;case sf:e="AgX";break;case rf:e="Neutral";break;case nf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function ax(){ie.getLuminanceCoefficients(Oc);let i=Oc.x.toFixed(4),t=Oc.y.toFixed(4),e=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wo).join(`
`)}function lx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function wo(i){return i!==""}function Hf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Mh(i){return i.replace(ux,dx)}function dx(i,t){let e=$t[t];if(e===void 0){let n=fx.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mh(e)}function Xf(i){return i.replace(px,mx)}function mx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function gx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ql?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ga?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function xx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case us:case fs:t="ENVMAP_TYPE_CUBE";break;case yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _x(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fs:t="ENVMAP_MODE_REFRACTION";break}return t}function yx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $a:t="ENVMAP_BLENDING_MULTIPLY";break;case Ku:t="ENVMAP_BLENDING_MIX";break;case ju:t="ENVMAP_BLENDING_ADD";break}return t}function vx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Mx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=gx(e),c=xx(e),h=_x(e),u=yx(e),p=vx(e),f=cx(e),m=lx(r),x=s.createProgram(),g,d,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(wo).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(wo).join(`
`),d.length>0&&(d+=`
`)):(g=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wo).join(`
`),d=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?$t.tonemapping_pars_fragment:"",e.toneMapping!==Ti?ox("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,rx("linearToOutputTexel",e.outputColorSpace),ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wo).join(`
`)),o=Mh(o),o=Hf(o,e),o=Wf(o,e),a=Mh(a),a=Hf(a,e),a=Wf(a,e),o=Xf(o),a=Xf(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=E+g+o,y=E+d+a,T=kf(s,s.VERTEX_SHADER,S),_=kf(s,s.FRAGMENT_SHADER,y);s.attachShader(x,T),s.attachShader(x,_),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(R){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(T)||"",F=s.getShaderInfoLog(_)||"",G=B.trim(),z=U.trim(),Z=F.trim(),H=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,_);else{let Y=Gf(s,T,"vertex"),K=Gf(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+Y+`
`+K)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(z===""||Z==="")&&(tt=!1);tt&&(R.diagnostics={runnable:H,programLog:G,vertexShader:{log:z,prefix:g},fragmentShader:{log:Z,prefix:d}})}s.deleteShader(T),s.deleteShader(_),M=new fr(s,x),b=hx(s,x)}let M;this.getUniforms=function(){return M===void 0&&A(this),M};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,ex)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=_,this}function Sx(i,t,e,n,s,r,o){let a=new Yr,l=new bh,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,w,R,B,U){let F=B.fog,G=U.geometry,z=b.isMeshStandardMaterial?B.environment:null,Z=(b.isMeshStandardMaterial?e:t).get(b.envMap||z),H=Z&&Z.mapping===yo?Z.image.height:null,tt=m[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let Y=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,K=Y!==void 0?Y.length:0,ft=0;G.morphAttributes.position!==void 0&&(ft=1),G.morphAttributes.normal!==void 0&&(ft=2),G.morphAttributes.color!==void 0&&(ft=3);let bt,ut,W,j;if(tt){let ce=ti[tt];bt=ce.vertexShader,ut=ce.fragmentShader}else bt=b.vertexShader,ut=b.fragmentShader,l.update(b),W=l.getVertexShaderID(b),j=l.getFragmentShaderID(b);let Q=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Ct=U.isInstancedMesh===!0,St=U.isBatchedMesh===!0,kt=!!b.map,Yt=!!b.matcap,O=!!Z,ht=!!b.aoMap,ct=!!b.lightMap,ot=!!b.bumpMap,rt=!!b.normalMap,mt=!!b.displacementMap,gt=!!b.emissiveMap,vt=!!b.metalnessMap,zt=!!b.roughnessMap,Bt=b.anisotropy>0,P=b.clearcoat>0,v=b.dispersion>0,D=b.iridescence>0,N=b.sheen>0,L=b.transmission>0,I=Bt&&!!b.anisotropyMap,V=P&&!!b.clearcoatMap,q=P&&!!b.clearcoatNormalMap,st=P&&!!b.clearcoatRoughnessMap,lt=D&&!!b.iridescenceMap,nt=D&&!!b.iridescenceThicknessMap,at=N&&!!b.sheenColorMap,wt=N&&!!b.sheenRoughnessMap,At=!!b.specularMap,Mt=!!b.specularColorMap,Lt=!!b.specularIntensityMap,X=L&&!!b.transmissionMap,xt=L&&!!b.thicknessMap,Et=!!b.gradientMap,Pt=!!b.alphaMap,_t=b.alphaTest>0,pt=!!b.alphaHash,Ut=!!b.extensions,Zt=Ti;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Zt=i.toneMapping);let xe={shaderID:tt,shaderType:b.type,shaderName:b.name,vertexShader:bt,fragmentShader:ut,defines:b.defines,customVertexShaderID:W,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:St,batchingColor:St&&U._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&U.instanceColor!==null,instancingMorph:Ct&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:is,alphaToCoverage:!!b.alphaToCoverage,map:kt,matcap:Yt,envMap:O,envMapMode:O&&Z.mapping,envMapCubeUVHeight:H,aoMap:ht,lightMap:ct,bumpMap:ot,normalMap:rt,displacementMap:p&&mt,emissiveMap:gt,normalMapObjectSpace:rt&&b.normalMapType===lf,normalMapTangentSpace:rt&&b.normalMapType===Nc,metalnessMap:vt,roughnessMap:zt,anisotropy:Bt,anisotropyMap:I,clearcoat:P,clearcoatMap:V,clearcoatNormalMap:q,clearcoatRoughnessMap:st,dispersion:v,iridescence:D,iridescenceMap:lt,iridescenceThicknessMap:nt,sheen:N,sheenColorMap:at,sheenRoughnessMap:wt,specularMap:At,specularColorMap:Mt,specularIntensityMap:Lt,transmission:L,transmissionMap:X,thicknessMap:xt,gradientMap:Et,opaque:b.transparent===!1&&b.blending===xi&&b.alphaToCoverage===!1,alphaMap:Pt,alphaTest:_t,alphaHash:pt,combine:b.combine,mapUv:kt&&x(b.map.channel),aoMapUv:ht&&x(b.aoMap.channel),lightMapUv:ct&&x(b.lightMap.channel),bumpMapUv:ot&&x(b.bumpMap.channel),normalMapUv:rt&&x(b.normalMap.channel),displacementMapUv:mt&&x(b.displacementMap.channel),emissiveMapUv:gt&&x(b.emissiveMap.channel),metalnessMapUv:vt&&x(b.metalnessMap.channel),roughnessMapUv:zt&&x(b.roughnessMap.channel),anisotropyMapUv:I&&x(b.anisotropyMap.channel),clearcoatMapUv:V&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:q&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:at&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:wt&&x(b.sheenRoughnessMap.channel),specularMapUv:At&&x(b.specularMap.channel),specularColorMapUv:Mt&&x(b.specularColorMap.channel),specularIntensityMapUv:Lt&&x(b.specularIntensityMap.channel),transmissionMapUv:X&&x(b.transmissionMap.channel),thicknessMapUv:xt&&x(b.thicknessMap.channel),alphaMapUv:Pt&&x(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(rt||Bt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(kt||Pt),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:U.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ft,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:kt&&b.map.isVideoTexture===!0&&ie.getTransfer(b.map.colorSpace)===ue,decodeVideoTextureEmissive:gt&&b.emissiveMap.isVideoTexture===!0&&ie.getTransfer(b.emissiveMap.colorSpace)===ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ge,flipSided:b.side===Ve,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ut&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&b.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function d(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)w.push(R),w.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(E(w,b),S(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function E(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function S(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let w=m[b.type],R;if(w){let B=ti[w];R=vf.clone(B.uniforms)}else R=b.uniforms;return R}function T(b,w){let R;for(let B=0,U=h.length;B<U;B++){let F=h[B];if(F.cacheKey===w){R=F,++R.usedTimes;break}}return R===void 0&&(R=new Mx(i,w,b,r),h.push(R)),R}function _(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function M(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:y,acquireProgram:T,releaseProgram:_,releaseShaderCache:A,programs:h,dispose:M}}function Tx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,p,f,m,x,g){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=m,d.renderOrder=u.renderOrder,d.z=x,d.group=g),t++,d}function a(u,p,f,m,x,g){let d=o(u,p,f,m,x,g);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):e.push(d)}function l(u,p,f,m,x,g){let d=o(u,p,f,m,x,g);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,p){e.length>1&&e.sort(u||wx),n.length>1&&n.sort(p||Yf),s.length>1&&s.sort(p||Yf)}function h(){for(let u=t,p=i.length;u<p;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ex(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Zf,i.set(n,[o])):s>=r.length?(o=new Zf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ax(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Nt};break;case"SpotLight":e={position:new k,direction:new k,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Cx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function Ix(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Px(i){let t=new Ax,e=Cx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new le,o=new le;function a(c){let h=0,u=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,x=0,g=0,d=0,E=0,S=0,y=0,T=0,_=0,A=0;c.sort(Ix);for(let b=0,w=c.length;b<w;b++){let R=c[b],B=R.color,U=R.intensity,F=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=B.r*U,u+=B.g*U,p+=B.b*U;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],U);A++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,H=e.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=R.shadow.matrix,E++}n.directional[f]=z,f++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(B).multiplyScalar(U),z.distance=F,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[x]=z;let Z=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,Z.updateMatrices(R),R.castShadow&&_++),n.spotLightMatrix[x]=Z.matrix,R.castShadow){let H=e.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=G,y++}x++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(B).multiplyScalar(U),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=z,g++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let Z=R.shadow,H=e.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=R.shadow.matrix,S++}n.point[m]=z,m++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(U),z.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[d]=z,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let M=n.hash;(M.directionalLength!==f||M.pointLength!==m||M.spotLength!==x||M.rectAreaLength!==g||M.hemiLength!==d||M.numDirectionalShadows!==E||M.numPointShadows!==S||M.numSpotShadows!==y||M.numSpotMaps!==T||M.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+T-_,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=A,M.directionalLength=f,M.pointLength=m,M.spotLength=x,M.rectAreaLength=g,M.hemiLength=d,M.numDirectionalShadows=E,M.numPointShadows=S,M.numSpotShadows=y,M.numSpotMaps=T,M.numLightProbes=A,n.version=Rx++)}function l(c,h){let u=0,p=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let d=0,E=c.length;d<E;d++){let S=c[d];if(S.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(S.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(S.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Jf(i){let t=new Px(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Dx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Jf(i),t.set(s,[a])):r>=o.length?(a=new Jf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function Nx(i,t,e){let n=new Qs,s=new yt,r=new yt,o=new he,a=new Ra({depthPacking:cf}),l=new Ia,c={},h=e.maxTextureSize,u={[gi]:Ve,[Ve]:gi,[Ge]:Ge},p=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Lx,fragmentShader:Ux}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let m=new se;m.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Wt(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ql;let d=this.type;this.render=function(_,A,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;let b=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Si),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=d!==Qn&&this.type===Qn,F=d===Qn&&this.type!==Qn;for(let G=0,z=_.length;G<z;G++){let Z=_[G],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let tt=H.getFrameExtents();if(s.multiply(tt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,H.mapSize.y=r.y)),H.map===null||U===!0||F===!0){let K=this.type!==Qn?{minFilter:nn,magFilter:nn}:{};H.map!==null&&H.map.dispose(),H.map=new Yn(s.x,s.y,K),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let Y=H.getViewportCount();for(let K=0;K<Y;K++){let ft=H.getViewport(K);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),B.viewport(o),H.updateMatrices(Z,K),n=H.getFrustum(),y(A,M,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===Qn&&E(H,M),H.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(b,w,R)};function E(_,A){let M=t.update(x);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Yn(s.x,s.y)),p.uniforms.shadow_pass.value=_.map.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(A,null,M,p,x,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(A,null,M,f,x,null)}function S(_,A,M,b){let w=null,R=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(R!==void 0)w=R;else if(w=M.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let B=w.uuid,U=A.uuid,F=c[B];F===void 0&&(F={},c[B]=F);let G=F[U];G===void 0&&(G=w.clone(),F[U]=G,A.addEventListener("dispose",T)),w=G}if(w.visible=A.visible,w.wireframe=A.wireframe,b===Qn?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:u[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let B=i.properties.get(w);B.light=M}return w}function y(_,A,M,b,w){if(_.visible===!1)return;if(_.layers.test(A.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&w===Qn)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let U=t.update(_),F=_.material;if(Array.isArray(F)){let G=U.groups;for(let z=0,Z=G.length;z<Z;z++){let H=G[z],tt=F[H.materialIndex];if(tt&&tt.visible){let Y=S(_,tt,b,w);_.onBeforeShadow(i,_,A,M,U,Y,H),i.renderBufferDirect(M,null,U,Y,_,H),_.onAfterShadow(i,_,A,M,U,Y,H)}}}else if(F.visible){let G=S(_,F,b,w);_.onBeforeShadow(i,_,A,M,U,G,null),i.renderBufferDirect(M,null,U,G,_,null),_.onAfterShadow(i,_,A,M,U,G,null)}}let B=_.children;for(let U=0,F=B.length;U<F;U++)y(B[U],A,M,b,w)}function T(_){_.target.removeEventListener("dispose",T);for(let M in c){let b=c[M],w=_.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}function Bx(i,t){function e(){let X=!1,xt=new he,Et=null,Pt=new he(0,0,0,0);return{setMask:function(_t){Et!==_t&&!X&&(i.colorMask(_t,_t,_t,_t),Et=_t)},setLocked:function(_t){X=_t},setClear:function(_t,pt,Ut,Zt,xe){xe===!0&&(_t*=Zt,pt*=Zt,Ut*=Zt),xt.set(_t,pt,Ut,Zt),Pt.equals(xt)===!1&&(i.clearColor(_t,pt,Ut,Zt),Pt.copy(xt))},reset:function(){X=!1,Et=null,Pt.set(-1,0,0,0)}}}function n(){let X=!1,xt=!1,Et=null,Pt=null,_t=null;return{setReversed:function(pt){if(xt!==pt){let Ut=t.get("EXT_clip_control");pt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),xt=pt;let Zt=_t;_t=null,this.setClear(Zt)}},getReversed:function(){return xt},setTest:function(pt){pt?Q(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(pt){Et!==pt&&!X&&(i.depthMask(pt),Et=pt)},setFunc:function(pt){if(xt&&(pt=Fx[pt]),Pt!==pt){switch(pt){case Ha:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=pt}},setLocked:function(pt){X=pt},setClear:function(pt){_t!==pt&&(xt&&(pt=1-pt),i.clearDepth(pt),_t=pt)},reset:function(){X=!1,Et=null,Pt=null,_t=null,xt=!1}}}function s(){let X=!1,xt=null,Et=null,Pt=null,_t=null,pt=null,Ut=null,Zt=null,xe=null;return{setTest:function(ce){X||(ce?Q(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(ce){xt!==ce&&!X&&(i.stencilMask(ce),xt=ce)},setFunc:function(ce,oi,Wn){(Et!==ce||Pt!==oi||_t!==Wn)&&(i.stencilFunc(ce,oi,Wn),Et=ce,Pt=oi,_t=Wn)},setOp:function(ce,oi,Wn){(pt!==ce||Ut!==oi||Zt!==Wn)&&(i.stencilOp(ce,oi,Wn),pt=ce,Ut=oi,Zt=Wn)},setLocked:function(ce){X=ce},setClear:function(ce){xe!==ce&&(i.clearStencil(ce),xe=ce)},reset:function(){X=!1,xt=null,Et=null,Pt=null,_t=null,pt=null,Ut=null,Zt=null,xe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,f=[],m=null,x=!1,g=null,d=null,E=null,S=null,y=null,T=null,_=null,A=new Nt(0,0,0),M=0,b=!1,w=null,R=null,B=null,U=null,F=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=Z>=2);let tt=null,Y={},K=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),bt=new he().fromArray(K),ut=new he().fromArray(ft);function W(X,xt,Et,Pt){let _t=new Uint8Array(4),pt=i.createTexture();i.bindTexture(X,pt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<Et;Ut++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(xt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return pt}let j={};j[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(ns),ot(!1),rt(Xl),Q(i.CULL_FACE),ht(Si);function Q(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function dt(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function Ct(X,xt){return u[X]!==xt?(i.bindFramebuffer(X,xt),u[X]=xt,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xt),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function St(X,xt){let Et=f,Pt=!1;if(X){Et=p.get(xt),Et===void 0&&(Et=[],p.set(xt,Et));let _t=X.textures;if(Et.length!==_t.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Ut=_t.length;pt<Ut;pt++)Et[pt]=i.COLOR_ATTACHMENT0+pt;Et.length=_t.length,Pt=!0}}else Et[0]!==i.BACK&&(Et[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(Et)}function kt(X){return m!==X?(i.useProgram(X),m=X,!0):!1}let Yt={[Ni]:i.FUNC_ADD,[Uu]:i.FUNC_SUBTRACT,[Nu]:i.FUNC_REVERSE_SUBTRACT};Yt[Fu]=i.MIN,Yt[Bu]=i.MAX;let O={[Ou]:i.ZERO,[zu]:i.ONE,[ku]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[qu]:i.SRC_ALPHA_SATURATE,[Wu]:i.DST_COLOR,[Gu]:i.DST_ALPHA,[Vu]:i.ONE_MINUS_SRC_COLOR,[pa]:i.ONE_MINUS_SRC_ALPHA,[Xu]:i.ONE_MINUS_DST_COLOR,[Hu]:i.ONE_MINUS_DST_ALPHA,[Yu]:i.CONSTANT_COLOR,[Zu]:i.ONE_MINUS_CONSTANT_COLOR,[Ju]:i.CONSTANT_ALPHA,[$u]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(X,xt,Et,Pt,_t,pt,Ut,Zt,xe,ce){if(X===Si){x===!0&&(dt(i.BLEND),x=!1);return}if(x===!1&&(Q(i.BLEND),x=!0),X!==Lu){if(X!==g||ce!==b){if((d!==Ni||y!==Ni)&&(i.blendEquation(i.FUNC_ADD),d=Ni,y=Ni),ce)switch(X){case xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mn:i.blendFunc(i.ONE,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}E=null,S=null,T=null,_=null,A.set(0,0,0),M=0,g=X,b=ce}return}_t=_t||xt,pt=pt||Et,Ut=Ut||Pt,(xt!==d||_t!==y)&&(i.blendEquationSeparate(Yt[xt],Yt[_t]),d=xt,y=_t),(Et!==E||Pt!==S||pt!==T||Ut!==_)&&(i.blendFuncSeparate(O[Et],O[Pt],O[pt],O[Ut]),E=Et,S=Pt,T=pt,_=Ut),(Zt.equals(A)===!1||xe!==M)&&(i.blendColor(Zt.r,Zt.g,Zt.b,xe),A.copy(Zt),M=xe),g=X,b=!1}function ct(X,xt){X.side===Ge?dt(i.CULL_FACE):Q(i.CULL_FACE);let Et=X.side===Ve;xt&&(Et=!Et),ot(Et),X.blending===xi&&X.transparent===!1?ht(Si):ht(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Pt=X.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),gt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(X){w!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),w=X)}function rt(X){X!==Pu?(Q(i.CULL_FACE),X!==R&&(X===Xl?i.cullFace(i.BACK):X===Du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),R=X}function mt(X){X!==B&&(z&&i.lineWidth(X),B=X)}function gt(X,xt,Et){X?(Q(i.POLYGON_OFFSET_FILL),(U!==xt||F!==Et)&&(i.polygonOffset(xt,Et),U=xt,F=Et)):dt(i.POLYGON_OFFSET_FILL)}function vt(X){X?Q(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function zt(X){X===void 0&&(X=i.TEXTURE0+G-1),tt!==X&&(i.activeTexture(X),tt=X)}function Bt(X,xt,Et){Et===void 0&&(tt===null?Et=i.TEXTURE0+G-1:Et=tt);let Pt=Y[Et];Pt===void 0&&(Pt={type:void 0,texture:void 0},Y[Et]=Pt),(Pt.type!==X||Pt.texture!==xt)&&(tt!==Et&&(i.activeTexture(Et),tt=Et),i.bindTexture(X,xt||j[X]),Pt.type=X,Pt.texture=xt)}function P(){let X=Y[tt];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function D(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function N(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function L(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function I(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function V(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function q(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function st(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function lt(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function nt(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function at(X){bt.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),bt.copy(X))}function wt(X){ut.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),ut.copy(X))}function At(X,xt){let Et=c.get(xt);Et===void 0&&(Et=new WeakMap,c.set(xt,Et));let Pt=Et.get(X);Pt===void 0&&(Pt=i.getUniformBlockIndex(xt,X.name),Et.set(X,Pt))}function Mt(X,xt){let Pt=c.get(xt).get(X);l.get(xt)!==Pt&&(i.uniformBlockBinding(xt,Pt,X.__bindingPointIndex),l.set(xt,Pt))}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,Y={},u={},p=new WeakMap,f=[],m=null,x=!1,g=null,d=null,E=null,S=null,y=null,T=null,_=null,A=new Nt(0,0,0),M=0,b=!1,w=null,R=null,B=null,U=null,F=null,bt.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:dt,bindFramebuffer:Ct,drawBuffers:St,useProgram:kt,setBlending:ht,setMaterial:ct,setFlipSided:ot,setCullFace:rt,setLineWidth:mt,setPolygonOffset:gt,setScissorTest:vt,activeTexture:zt,bindTexture:Bt,unbindTexture:P,compressedTexImage2D:v,compressedTexImage3D:D,texImage2D:lt,texImage3D:nt,updateUBOMapping:At,uniformBlockBinding:Mt,texStorage2D:q,texStorage3D:st,texSubImage2D:N,texSubImage3D:L,compressedTexSubImage2D:I,compressedTexSubImage3D:V,scissor:at,viewport:wt,reset:Lt}}function Ox(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,v){return f?new OffscreenCanvas(P,v):Ys("canvas")}function x(P,v,D){let N=1,L=Bt(P);if((L.width>D||L.height>D)&&(N=D/Math.max(L.width,L.height)),N<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let I=Math.floor(N*L.width),V=Math.floor(N*L.height);u===void 0&&(u=m(I,V));let q=v?m(I,V):u;return q.width=I,q.height=V,q.getContext("2d").drawImage(P,0,0,I,V),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+I+"x"+V+")."),q}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),P;return P}function g(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,v,D,N,L=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let I=v;if(v===i.RED&&(D===i.FLOAT&&(I=i.R32F),D===i.HALF_FLOAT&&(I=i.R16F),D===i.UNSIGNED_BYTE&&(I=i.R8)),v===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(I=i.R8UI),D===i.UNSIGNED_SHORT&&(I=i.R16UI),D===i.UNSIGNED_INT&&(I=i.R32UI),D===i.BYTE&&(I=i.R8I),D===i.SHORT&&(I=i.R16I),D===i.INT&&(I=i.R32I)),v===i.RG&&(D===i.FLOAT&&(I=i.RG32F),D===i.HALF_FLOAT&&(I=i.RG16F),D===i.UNSIGNED_BYTE&&(I=i.RG8)),v===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(I=i.RG8UI),D===i.UNSIGNED_SHORT&&(I=i.RG16UI),D===i.UNSIGNED_INT&&(I=i.RG32UI),D===i.BYTE&&(I=i.RG8I),D===i.SHORT&&(I=i.RG16I),D===i.INT&&(I=i.RG32I)),v===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(I=i.RGB8UI),D===i.UNSIGNED_SHORT&&(I=i.RGB16UI),D===i.UNSIGNED_INT&&(I=i.RGB32UI),D===i.BYTE&&(I=i.RGB8I),D===i.SHORT&&(I=i.RGB16I),D===i.INT&&(I=i.RGB32I)),v===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(I=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(I=i.RGBA16UI),D===i.UNSIGNED_INT&&(I=i.RGBA32UI),D===i.BYTE&&(I=i.RGBA8I),D===i.SHORT&&(I=i.RGBA16I),D===i.INT&&(I=i.RGBA32I)),v===i.RGB&&(D===i.UNSIGNED_INT_5_9_9_9_REV&&(I=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(I=i.R11F_G11F_B10F)),v===i.RGBA){let V=L?Hr:ie.getTransfer(N);D===i.FLOAT&&(I=i.RGBA32F),D===i.HALF_FLOAT&&(I=i.RGBA16F),D===i.UNSIGNED_BYTE&&(I=V===ue?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(I=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(I=i.RGB5_A1)}return(I===i.R16F||I===i.R32F||I===i.RG16F||I===i.RG32F||I===i.RGBA16F||I===i.RGBA32F)&&t.get("EXT_color_buffer_float"),I}function y(P,v){let D;return P?v===null||v===ki||v===cr?D=i.DEPTH24_STENCIL8:v===On?D=i.DEPTH32F_STENCIL8:v===or&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ki||v===cr?D=i.DEPTH_COMPONENT24:v===On?D=i.DEPTH_COMPONENT32F:v===or&&(D=i.DEPTH_COMPONENT16),D}function T(P,v){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==nn&&P.minFilter!==Ee?Math.log2(Math.max(v.width,v.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?v.mipmaps.length:1}function _(P){let v=P.target;v.removeEventListener("dispose",_),M(v),v.isVideoTexture&&h.delete(v)}function A(P){let v=P.target;v.removeEventListener("dispose",A),w(v)}function M(P){let v=n.get(P);if(v.__webglInit===void 0)return;let D=P.source,N=p.get(D);if(N){let L=N[v.__cacheKey];L.usedTimes--,L.usedTimes===0&&b(P),Object.keys(N).length===0&&p.delete(D)}n.remove(P)}function b(P){let v=n.get(P);i.deleteTexture(v.__webglTexture);let D=P.source,N=p.get(D);delete N[v.__cacheKey],o.memory.textures--}function w(P){let v=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(v.__webglFramebuffer[N]))for(let L=0;L<v.__webglFramebuffer[N].length;L++)i.deleteFramebuffer(v.__webglFramebuffer[N][L]);else i.deleteFramebuffer(v.__webglFramebuffer[N]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[N])}else{if(Array.isArray(v.__webglFramebuffer))for(let N=0;N<v.__webglFramebuffer.length;N++)i.deleteFramebuffer(v.__webglFramebuffer[N]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let N=0;N<v.__webglColorRenderbuffer.length;N++)v.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[N]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let D=P.textures;for(let N=0,L=D.length;N<L;N++){let I=n.get(D[N]);I.__webglTexture&&(i.deleteTexture(I.__webglTexture),o.memory.textures--),n.remove(D[N])}n.remove(P)}let R=0;function B(){R=0}function U(){let P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function F(P){let v=[];return v.push(P.wrapS),v.push(P.wrapT),v.push(P.wrapR||0),v.push(P.magFilter),v.push(P.minFilter),v.push(P.anisotropy),v.push(P.internalFormat),v.push(P.format),v.push(P.type),v.push(P.generateMipmaps),v.push(P.premultiplyAlpha),v.push(P.flipY),v.push(P.unpackAlignment),v.push(P.colorSpace),v.join()}function G(P,v){let D=n.get(P);if(P.isVideoTexture&&vt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&D.__version!==P.version){let N=P.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(D,P,v);return}}else P.isExternalTexture&&(D.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+v)}function z(P,v){let D=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&D.__version!==P.version){j(D,P,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+v)}function Z(P,v){let D=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&D.__version!==P.version){j(D,P,v);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+v)}function H(P,v){let D=n.get(P);if(P.version>0&&D.__version!==P.version){Q(D,P,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+v)}let tt={[Fe]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},Y={[nn]:i.NEAREST,[of]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[Ee]:i.LINEAR,[Qa]:i.LINEAR_MIPMAP_NEAREST,[Ye]:i.LINEAR_MIPMAP_LINEAR},K={[hf]:i.NEVER,[gf]:i.ALWAYS,[uf]:i.LESS,[ih]:i.LEQUAL,[ff]:i.EQUAL,[mf]:i.GEQUAL,[df]:i.GREATER,[pf]:i.NOTEQUAL};function ft(P,v){if(v.type===On&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Ee||v.magFilter===Qa||v.magFilter===vo||v.magFilter===Ye||v.minFilter===Ee||v.minFilter===Qa||v.minFilter===vo||v.minFilter===Ye)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,tt[v.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,tt[v.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,tt[v.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Y[v.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Y[v.minFilter]),v.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,K[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===nn||v.minFilter!==vo&&v.minFilter!==Ye||v.type===On&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function bt(P,v){let D=!1;P.__webglInit===void 0&&(P.__webglInit=!0,v.addEventListener("dispose",_));let N=v.source,L=p.get(N);L===void 0&&(L={},p.set(N,L));let I=F(v);if(I!==P.__cacheKey){L[I]===void 0&&(L[I]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,D=!0),L[I].usedTimes++;let V=L[P.__cacheKey];V!==void 0&&(L[P.__cacheKey].usedTimes--,V.usedTimes===0&&b(v)),P.__cacheKey=I,P.__webglTexture=L[I].texture}return D}function ut(P,v,D){return Math.floor(Math.floor(P/D)/v)}function W(P,v,D,N){let I=P.updateRanges;if(I.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,D,N,v.data);else{I.sort((nt,at)=>nt.start-at.start);let V=0;for(let nt=1;nt<I.length;nt++){let at=I[V],wt=I[nt],At=at.start+at.count,Mt=ut(wt.start,v.width,4),Lt=ut(at.start,v.width,4);wt.start<=At+1&&Mt===Lt&&ut(wt.start+wt.count-1,v.width,4)===Mt?at.count=Math.max(at.count,wt.start+wt.count-at.start):(++V,I[V]=wt)}I.length=V+1;let q=i.getParameter(i.UNPACK_ROW_LENGTH),st=i.getParameter(i.UNPACK_SKIP_PIXELS),lt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let nt=0,at=I.length;nt<at;nt++){let wt=I[nt],At=Math.floor(wt.start/4),Mt=Math.ceil(wt.count/4),Lt=At%v.width,X=Math.floor(At/v.width),xt=Mt,Et=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),e.texSubImage2D(i.TEXTURE_2D,0,Lt,X,xt,Et,D,N,v.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,q),i.pixelStorei(i.UNPACK_SKIP_PIXELS,st),i.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function j(P,v,D){let N=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(N=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(N=i.TEXTURE_3D);let L=bt(P,v),I=v.source;e.bindTexture(N,P.__webglTexture,i.TEXTURE0+D);let V=n.get(I);if(I.version!==V.__version||L===!0){e.activeTexture(i.TEXTURE0+D);let q=ie.getPrimaries(ie.workingColorSpace),st=v.colorSpace===wi?null:ie.getPrimaries(v.colorSpace),lt=v.colorSpace===wi||q===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let nt=x(v.image,!1,s.maxTextureSize);nt=zt(v,nt);let at=r.convert(v.format,v.colorSpace),wt=r.convert(v.type),At=S(v.internalFormat,at,wt,v.colorSpace,v.isVideoTexture);ft(N,v);let Mt,Lt=v.mipmaps,X=v.isVideoTexture!==!0,xt=V.__version===void 0||L===!0,Et=I.dataReady,Pt=T(v,nt);if(v.isDepthTexture)At=y(v.format===lr,v.type),xt&&(X?e.texStorage2D(i.TEXTURE_2D,1,At,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,At,nt.width,nt.height,0,at,wt,null));else if(v.isDataTexture)if(Lt.length>0){X&&xt&&e.texStorage2D(i.TEXTURE_2D,Pt,At,Lt[0].width,Lt[0].height);for(let _t=0,pt=Lt.length;_t<pt;_t++)Mt=Lt[_t],X?Et&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Mt.width,Mt.height,at,wt,Mt.data):e.texImage2D(i.TEXTURE_2D,_t,At,Mt.width,Mt.height,0,at,wt,Mt.data);v.generateMipmaps=!1}else X?(xt&&e.texStorage2D(i.TEXTURE_2D,Pt,At,nt.width,nt.height),Et&&W(v,nt,at,wt)):e.texImage2D(i.TEXTURE_2D,0,At,nt.width,nt.height,0,at,wt,nt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){X&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,At,Lt[0].width,Lt[0].height,nt.depth);for(let _t=0,pt=Lt.length;_t<pt;_t++)if(Mt=Lt[_t],v.format!==Tn)if(at!==null)if(X){if(Et)if(v.layerUpdates.size>0){let Ut=hh(Mt.width,Mt.height,v.format,v.type);for(let Zt of v.layerUpdates){let xe=Mt.data.subarray(Zt*Ut/Mt.data.BYTES_PER_ELEMENT,(Zt+1)*Ut/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Zt,Mt.width,Mt.height,1,at,xe)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Mt.width,Mt.height,nt.depth,at,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,At,Mt.width,Mt.height,nt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Mt.width,Mt.height,nt.depth,at,wt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,At,Mt.width,Mt.height,nt.depth,0,at,wt,Mt.data)}else{X&&xt&&e.texStorage2D(i.TEXTURE_2D,Pt,At,Lt[0].width,Lt[0].height);for(let _t=0,pt=Lt.length;_t<pt;_t++)Mt=Lt[_t],v.format!==Tn?at!==null?X?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,Mt.width,Mt.height,at,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,At,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Et&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Mt.width,Mt.height,at,wt,Mt.data):e.texImage2D(i.TEXTURE_2D,_t,At,Mt.width,Mt.height,0,at,wt,Mt.data)}else if(v.isDataArrayTexture)if(X){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,At,nt.width,nt.height,nt.depth),Et)if(v.layerUpdates.size>0){let _t=hh(nt.width,nt.height,v.format,v.type);for(let pt of v.layerUpdates){let Ut=nt.data.subarray(pt*_t/nt.data.BYTES_PER_ELEMENT,(pt+1)*_t/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pt,nt.width,nt.height,1,at,wt,Ut)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,at,wt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,nt.width,nt.height,nt.depth,0,at,wt,nt.data);else if(v.isData3DTexture)X?(xt&&e.texStorage3D(i.TEXTURE_3D,Pt,At,nt.width,nt.height,nt.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,at,wt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,At,nt.width,nt.height,nt.depth,0,at,wt,nt.data);else if(v.isFramebufferTexture){if(xt)if(X)e.texStorage2D(i.TEXTURE_2D,Pt,At,nt.width,nt.height);else{let _t=nt.width,pt=nt.height;for(let Ut=0;Ut<Pt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,At,_t,pt,0,at,wt,null),_t>>=1,pt>>=1}}else if(Lt.length>0){if(X&&xt){let _t=Bt(Lt[0]);e.texStorage2D(i.TEXTURE_2D,Pt,At,_t.width,_t.height)}for(let _t=0,pt=Lt.length;_t<pt;_t++)Mt=Lt[_t],X?Et&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,at,wt,Mt):e.texImage2D(i.TEXTURE_2D,_t,At,at,wt,Mt);v.generateMipmaps=!1}else if(X){if(xt){let _t=Bt(nt);e.texStorage2D(i.TEXTURE_2D,Pt,At,_t.width,_t.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,wt,nt)}else e.texImage2D(i.TEXTURE_2D,0,At,at,wt,nt);g(v)&&d(N),V.__version=I.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function Q(P,v,D){if(v.image.length!==6)return;let N=bt(P,v),L=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+D);let I=n.get(L);if(L.version!==I.__version||N===!0){e.activeTexture(i.TEXTURE0+D);let V=ie.getPrimaries(ie.workingColorSpace),q=v.colorSpace===wi?null:ie.getPrimaries(v.colorSpace),st=v.colorSpace===wi||V===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let lt=v.isCompressedTexture||v.image[0].isCompressedTexture,nt=v.image[0]&&v.image[0].isDataTexture,at=[];for(let pt=0;pt<6;pt++)!lt&&!nt?at[pt]=x(v.image[pt],!0,s.maxCubemapSize):at[pt]=nt?v.image[pt].image:v.image[pt],at[pt]=zt(v,at[pt]);let wt=at[0],At=r.convert(v.format,v.colorSpace),Mt=r.convert(v.type),Lt=S(v.internalFormat,At,Mt,v.colorSpace),X=v.isVideoTexture!==!0,xt=I.__version===void 0||N===!0,Et=L.dataReady,Pt=T(v,wt);ft(i.TEXTURE_CUBE_MAP,v);let _t;if(lt){X&&xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Lt,wt.width,wt.height);for(let pt=0;pt<6;pt++){_t=at[pt].mipmaps;for(let Ut=0;Ut<_t.length;Ut++){let Zt=_t[Ut];v.format!==Tn?At!==null?X?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut,0,0,Zt.width,Zt.height,At,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut,Lt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut,0,0,Zt.width,Zt.height,At,Mt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut,Lt,Zt.width,Zt.height,0,At,Mt,Zt.data)}}}else{if(_t=v.mipmaps,X&&xt){_t.length>0&&Pt++;let pt=Bt(at[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Lt,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(nt){X?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,at[pt].width,at[pt].height,At,Mt,at[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Lt,at[pt].width,at[pt].height,0,At,Mt,at[pt].data);for(let Ut=0;Ut<_t.length;Ut++){let xe=_t[Ut].image[pt].image;X?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut+1,0,0,xe.width,xe.height,At,Mt,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut+1,Lt,xe.width,xe.height,0,At,Mt,xe.data)}}else{X?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,At,Mt,at[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Lt,At,Mt,at[pt]);for(let Ut=0;Ut<_t.length;Ut++){let Zt=_t[Ut];X?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut+1,0,0,At,Mt,Zt.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut+1,Lt,At,Mt,Zt.image[pt])}}}g(v)&&d(i.TEXTURE_CUBE_MAP),I.__version=L.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function dt(P,v,D,N,L,I){let V=r.convert(D.format,D.colorSpace),q=r.convert(D.type),st=S(D.internalFormat,V,q,D.colorSpace),lt=n.get(v),nt=n.get(D);if(nt.__renderTarget=v,!lt.__hasExternalTextures){let at=Math.max(1,v.width>>I),wt=Math.max(1,v.height>>I);L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?e.texImage3D(L,I,st,at,wt,v.depth,0,V,q,null):e.texImage2D(L,I,st,at,wt,0,V,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),gt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,L,nt.__webglTexture,0,mt(v)):(L===i.TEXTURE_2D||L>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,N,L,nt.__webglTexture,I),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(P,v,D){if(i.bindRenderbuffer(i.RENDERBUFFER,P),v.depthBuffer){let N=v.depthTexture,L=N&&N.isDepthTexture?N.type:null,I=y(v.stencilBuffer,L),V=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=mt(v);gt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,I,v.width,v.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,I,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,I,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,P)}else{let N=v.textures;for(let L=0;L<N.length;L++){let I=N[L],V=r.convert(I.format,I.colorSpace),q=r.convert(I.type),st=S(I.internalFormat,V,q,I.colorSpace),lt=mt(v);D&&gt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,st,v.width,v.height):gt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,st,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,st,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(P,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=n.get(v.depthTexture);N.__renderTarget=v,(!N.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G(v.depthTexture,0);let L=N.__webglTexture,I=mt(v);if(v.depthTexture.format===qs)gt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,L,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,L,0);else if(v.depthTexture.format===lr)gt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,L,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,L,0);else throw new Error("Unknown depthTexture format")}function kt(P){let v=n.get(P),D=P.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==P.depthTexture){let N=P.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),N){let L=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,N.removeEventListener("dispose",L)};N.addEventListener("dispose",L),v.__depthDisposeCallback=L}v.__boundDepthTexture=N}if(P.depthTexture&&!v.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");let N=P.texture.mipmaps;N&&N.length>0?St(v.__webglFramebuffer[0],P):St(v.__webglFramebuffer,P)}else if(D){v.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[N]),v.__webglDepthbuffer[N]===void 0)v.__webglDepthbuffer[N]=i.createRenderbuffer(),Ct(v.__webglDepthbuffer[N],P,!1);else{let L=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=v.__webglDepthbuffer[N];i.bindRenderbuffer(i.RENDERBUFFER,I),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,I)}}else{let N=P.texture.mipmaps;if(N&&N.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ct(v.__webglDepthbuffer,P,!1);else{let L=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,I),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,I)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(P,v,D){let N=n.get(P);v!==void 0&&dt(N.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&kt(P)}function O(P){let v=P.texture,D=n.get(P),N=n.get(v);P.addEventListener("dispose",A);let L=P.textures,I=P.isWebGLCubeRenderTarget===!0,V=L.length>1;if(V||(N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture()),N.__version=v.version,o.memory.textures++),I){D.__webglFramebuffer=[];for(let q=0;q<6;q++)if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer[q]=[];for(let st=0;st<v.mipmaps.length;st++)D.__webglFramebuffer[q][st]=i.createFramebuffer()}else D.__webglFramebuffer[q]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer=[];for(let q=0;q<v.mipmaps.length;q++)D.__webglFramebuffer[q]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(V)for(let q=0,st=L.length;q<st;q++){let lt=n.get(L[q]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&gt(P)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let q=0;q<L.length;q++){let st=L[q];D.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[q]);let lt=r.convert(st.format,st.colorSpace),nt=r.convert(st.type),at=S(st.internalFormat,lt,nt,st.colorSpace,P.isXRRenderTarget===!0),wt=mt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,at,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,D.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(D.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(I){e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture),ft(i.TEXTURE_CUBE_MAP,v);for(let q=0;q<6;q++)if(v.mipmaps&&v.mipmaps.length>0)for(let st=0;st<v.mipmaps.length;st++)dt(D.__webglFramebuffer[q][st],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,st);else dt(D.__webglFramebuffer[q],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);g(v)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(V){for(let q=0,st=L.length;q<st;q++){let lt=L[q],nt=n.get(lt),at=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,nt.__webglTexture),ft(at,lt),dt(D.__webglFramebuffer,P,lt,i.COLOR_ATTACHMENT0+q,at,0),g(lt)&&d(at)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(q=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,N.__webglTexture),ft(q,v),v.mipmaps&&v.mipmaps.length>0)for(let st=0;st<v.mipmaps.length;st++)dt(D.__webglFramebuffer[st],P,v,i.COLOR_ATTACHMENT0,q,st);else dt(D.__webglFramebuffer,P,v,i.COLOR_ATTACHMENT0,q,0);g(v)&&d(q),e.unbindTexture()}P.depthBuffer&&kt(P)}function ht(P){let v=P.textures;for(let D=0,N=v.length;D<N;D++){let L=v[D];if(g(L)){let I=E(P),V=n.get(L).__webglTexture;e.bindTexture(I,V),d(I),e.unbindTexture()}}}let ct=[],ot=[];function rt(P){if(P.samples>0){if(gt(P)===!1){let v=P.textures,D=P.width,N=P.height,L=i.COLOR_BUFFER_BIT,I=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=n.get(P),q=v.length>1;if(q)for(let lt=0;lt<v.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer);let st=P.texture.mipmaps;st&&st.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let lt=0;lt<v.length;lt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(L|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(L|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,V.__webglColorRenderbuffer[lt]);let nt=n.get(v[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,D,N,0,0,D,N,L,i.NEAREST),l===!0&&(ct.length=0,ot.length=0,ct.push(i.COLOR_ATTACHMENT0+lt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ct.push(I),ot.push(I),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let lt=0;lt<v.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,V.__webglColorRenderbuffer[lt]);let nt=n.get(v[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let v=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function mt(P){return Math.min(s.maxSamples,P.samples)}function gt(P){let v=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function vt(P){let v=o.render.frame;h.get(P)!==v&&(h.set(P,v),P.update())}function zt(P,v){let D=P.colorSpace,N=P.format,L=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||D!==is&&D!==wi&&(ie.getTransfer(D)===ue?(N!==Tn||L!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),v}function Bt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=B,this.setTexture2D=G,this.setTexture2DArray=z,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=Yt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=gt}function zx(i,t){function e(n,s=wi){let r,o=ie.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$l)return i.BYTE;if(n===Kl)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===tc)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===ar)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===eh)return i.RGB;if(n===Tn)return i.RGBA;if(n===qs)return i.DEPTH_COMPONENT;if(n===lr)return i.DEPTH_STENCIL;if(n===ic)return i.RED;if(n===sc)return i.RED_INTEGER;if(n===nh)return i.RG;if(n===rc)return i.RG_INTEGER;if(n===oc)return i.RGBA_INTEGER;if(n===Mo||n===bo||n===So||n===To)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ac||n===cc||n===lc||n===hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uc||n===fc||n===dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uc||n===fc)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pc||n===mc||n===gc||n===xc||n===_c||n===yc||n===vc||n===Mc||n===bc||n===Sc||n===Tc||n===wc||n===Ec||n===Ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ac)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cc||n===Rc||n===Ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cc)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Dc||n===Lc||n===Uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function Hx(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,oh(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,E,S,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),p(g,d),d.isMeshPhysicalMaterial&&f(g,d,y)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),x(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,E,S):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Ve&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Ve&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let E=t.get(d),S=E.envMap,y=E.envMapRotation;S&&(g.envMap.value=S,ms.copy(y),ms.x*=-1,ms.y*=-1,ms.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),g.envMapRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(ms)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,E,S){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*E,g.scale.value=S*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function p(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function f(g,d,E){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ve&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){let E=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){let y=S.program;n.uniformBlockBinding(E,y)}function c(E,S){let y=s[E.id];y===void 0&&(m(E),y=h(E),s[E.id]=y,E.addEventListener("dispose",g));let T=S.program;n.updateUBOMapping(E,T);let _=t.render.frame;r[E.id]!==_&&(p(E),r[E.id]=_)}function h(E){let S=u();E.__bindingPointIndex=S;let y=i.createBuffer(),T=E.__size,_=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){let S=s[E.id],y=E.uniforms,T=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,A=y.length;_<A;_++){let M=Array.isArray(y[_])?y[_]:[y[_]];for(let b=0,w=M.length;b<w;b++){let R=M[b];if(f(R,_,b,T)===!0){let B=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],F=0;for(let G=0;G<U.length;G++){let z=U[G],Z=x(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,B+F,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,F),F+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,S,y,T){let _=E.value,A=S+"_"+y;if(T[A]===void 0)return typeof _=="number"||typeof _=="boolean"?T[A]=_:T[A]=_.clone(),!0;{let M=T[A];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return T[A]=_,!0}else if(M.equals(_)===!1)return M.copy(_),!0}return!1}function m(E){let S=E.uniforms,y=0,T=16;for(let A=0,M=S.length;A<M;A++){let b=Array.isArray(S[A])?S[A]:[S[A]];for(let w=0,R=b.length;w<R;w++){let B=b[w],U=Array.isArray(B.value)?B.value:[B.value];for(let F=0,G=U.length;F<G;F++){let z=U[F],Z=x(z),H=y%T,tt=H%Z.boundary,Y=H+tt;y+=tt,Y!==0&&T-Y<Z.storage&&(y+=T-Y),B.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=Z.storage}}}let _=y%T;return _>0&&(y+=T-_),E.__size=y,E.__cache={},this}function x(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function g(E){let S=E.target;S.removeEventListener("dispose",g);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var _m,ym,vm,Mm,bm,Sm,Tm,wm,Em,Am,Cm,Rm,Im,Pm,Dm,Lm,Um,Nm,Fm,Bm,Om,zm,km,Vm,Gm,Hm,Wm,Xm,qm,Ym,Zm,Jm,$m,Km,jm,Qm,t0,e0,n0,i0,s0,r0,o0,a0,c0,l0,h0,u0,f0,d0,p0,m0,g0,x0,_0,y0,v0,M0,b0,S0,T0,w0,E0,A0,C0,R0,I0,P0,D0,L0,U0,N0,F0,B0,O0,z0,k0,V0,G0,H0,W0,X0,q0,Y0,Z0,J0,$0,K0,j0,Q0,tg,eg,ng,ig,sg,rg,og,ag,cg,lg,hg,ug,fg,dg,pg,mg,gg,xg,_g,yg,vg,Mg,bg,Sg,Tg,wg,Eg,Ag,Cg,Rg,Ig,Pg,Dg,Lg,Ug,Ng,Fg,Bg,Og,zg,kg,Vg,Gg,Hg,Wg,Xg,qg,Yg,Zg,Jg,$g,$t,Rt,ti,Fc,ps,Kg,ur,Af,xs,fh,Cf,dh,ph,mh,gh,gs,hr,Rf,s1,zc,Kf,Lf,jf,Qf,td,Uf,Nf,Ff,Bf,Of,_h,yh,vh,xh,fr,ex,nx,Vf,Oc,ux,fx,px,bx,bh,Sh,Rx,Lx,Ux,Fx,kx,Vx,Th,wh,ms,Gx,dr,Je=ai(()=>{uh();uh();_m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ym=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Em=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Im=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Dm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Vm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Gm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,o0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,h0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,g0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,x0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,A0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,F0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,V0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ng=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ug=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Tg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,wg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Eg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ig=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Dg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ug=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ng=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Fg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Og=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Gg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,qg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$g=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:_m,alphahash_pars_fragment:ym,alphamap_fragment:vm,alphamap_pars_fragment:Mm,alphatest_fragment:bm,alphatest_pars_fragment:Sm,aomap_fragment:Tm,aomap_pars_fragment:wm,batching_pars_vertex:Em,batching_vertex:Am,begin_vertex:Cm,beginnormal_vertex:Rm,bsdfs:Im,iridescence_fragment:Pm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Fm,color_fragment:Bm,color_pars_fragment:Om,color_pars_vertex:zm,color_vertex:km,common:Vm,cube_uv_reflection_fragment:Gm,defaultnormal_vertex:Hm,displacementmap_pars_vertex:Wm,displacementmap_vertex:Xm,emissivemap_fragment:qm,emissivemap_pars_fragment:Ym,colorspace_fragment:Zm,colorspace_pars_fragment:Jm,envmap_fragment:$m,envmap_common_pars_fragment:Km,envmap_pars_fragment:jm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:h0,envmap_vertex:t0,fog_vertex:e0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:o0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:c0,lights_pars_begin:l0,lights_toon_fragment:u0,lights_toon_pars_fragment:f0,lights_phong_fragment:d0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:x0,lights_fragment_maps:_0,lights_fragment_end:y0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:M0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:S0,map_fragment:T0,map_pars_fragment:w0,map_particle_fragment:E0,map_particle_pars_fragment:A0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:R0,morphinstance_vertex:I0,morphcolor_vertex:P0,morphnormal_vertex:D0,morphtarget_pars_vertex:L0,morphtarget_vertex:U0,normal_fragment_begin:N0,normal_fragment_maps:F0,normal_pars_fragment:B0,normal_pars_vertex:O0,normal_vertex:z0,normalmap_pars_fragment:k0,clearcoat_normal_fragment_begin:V0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:W0,opaque_fragment:X0,packing:q0,premultiplied_alpha_fragment:Y0,project_vertex:Z0,dithering_fragment:J0,dithering_pars_fragment:$0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:j0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:tg,shadowmap_vertex:eg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:sg,skinning_vertex:rg,skinnormal_vertex:og,specularmap_fragment:ag,specularmap_pars_fragment:cg,tonemapping_fragment:lg,tonemapping_pars_fragment:hg,transmission_fragment:ug,transmission_pars_fragment:fg,uv_pars_fragment:dg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:xg,background_frag:_g,backgroundCube_vert:yg,backgroundCube_frag:vg,cube_vert:Mg,cube_frag:bg,depth_vert:Sg,depth_frag:Tg,distanceRGBA_vert:wg,distanceRGBA_frag:Eg,equirect_vert:Ag,equirect_frag:Cg,linedashed_vert:Rg,linedashed_frag:Ig,meshbasic_vert:Pg,meshbasic_frag:Dg,meshlambert_vert:Lg,meshlambert_frag:Ug,meshmatcap_vert:Ng,meshmatcap_frag:Fg,meshnormal_vert:Bg,meshnormal_frag:Og,meshphong_vert:zg,meshphong_frag:kg,meshphysical_vert:Vg,meshphysical_frag:Gg,meshtoon_vert:Hg,meshtoon_frag:Wg,points_vert:Xg,points_frag:qg,shadow_vert:Yg,shadow_frag:Zg,sprite_vert:Jg,sprite_frag:$g},Rt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ti={basic:{uniforms:Ze([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ze([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ze([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ze([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ze([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ze([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ze([Rt.points,Rt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ze([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ze([Rt.common,Rt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ze([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ze([Rt.sprite,Rt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ze([Rt.common,Rt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ze([Rt.lights,Rt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};ti.physical={uniforms:Ze([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};Fc={r:0,b:0,g:0},ps=new sn,Kg=new le;ur=4,Af=[.125,.215,.35,.446,.526,.582],xs=20,fh=new _o,Cf=new Nt,dh=null,ph=0,mh=0,gh=!1,gs=(1+Math.sqrt(5))/2,hr=1/gs,Rf=[new k(-gs,hr,0),new k(gs,hr,0),new k(-hr,0,gs),new k(hr,0,gs),new k(0,gs,-hr),new k(0,gs,hr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],s1=new k,zc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=s1}=r;dh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dh,ph,mh),this._renderer.xr.enabled=gh,t.scissorTest=!1,Bc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===us||t.mapping===fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ee,minFilter:Ee,generateMipmaps:!1,type:ar,format:Tn,colorSpace:is,depthBuffer:!1},s=If(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=If(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r1(r)),this._blurMaterial=o1(r,t,e)}return s}_compileMaterial(t){let e=new Wt(this._lodPlanes[0],t);this._renderer.compile(e,fh)}_sceneToCubeUV(t,e,n,s,r){let l=new Re(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(Cf),u.toneMapping=Ti,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Qt({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),g=new Wt(new Oe,x),d=!1,E=t.background;E?E.isColor&&(x.color.copy(E),t.background=null,d=!0):(x.color.copy(Cf),d=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let T=this._cubeSize;Bc(s,y*T,S>2?T:0,T,T),u.setRenderTarget(s),d&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=p,t.background=E}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===us||t.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Wt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Bc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,fh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rf[(s-r-1)%Rf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Wt(this._lodPlanes[s],c),p=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*xs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):xs;g>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xs}`);let d=[],E=0;for(let A=0;A<xs;++A){let M=A/x,b=Math.exp(-M*M/2);d.push(b),A===0?E+=b:A<g&&(E+=2*b)}for(let A=0;A<d.length;A++)d[A]=d[A]/E;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:S}=this;p.dTheta.value=m,p.mipInt.value=S-n;let y=this._sizeLods[s],T=3*y*(s>S-ur?s-S+ur:0),_=4*(this._cubeSize-y);Bc(e,T,_,3*y,2*y),l.setRenderTarget(e),l.render(u,fh)}};Kf=new Be,Lf=new eo(1,1),jf=new Xr,Qf=new Ma,td=new Kr,Uf=[],Nf=[],Ff=new Float32Array(16),Bf=new Float32Array(9),Of=new Float32Array(4);_h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L1(e.type)}},yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q1(e.type)}},vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);tx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};ex=37297,nx=0;Vf=new Jt;Oc=new k;ux=/^[ \t]*#include +<([\w\d./]+)>/gm;fx=new Map;px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;bx=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sh(t),e.set(t,n)),n}},Sh=class{constructor(t){this.id=bx++,this.code=t,this.usedTimes=0}};Rx=0;Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ux=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;Fx={[Ha]:Wa,[Xa]:Za,[qa]:Ja,[ns]:Ya,[Wa]:Ha,[Za]:Xa,[Ja]:qa,[Ya]:ns};kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new no(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fn({vertexShader:kx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends _i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Th,d={},E=e.getContextAttributes(),S=null,y=null,T=[],_=[],A=new yt,M=null,b=new Re;b.viewport=new he;let w=new Re;w.viewport=new he;let R=[b,w],B=new Va,U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Q=T[j];return Q===void 0&&(Q=new $s,T[j]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(j){let Q=T[j];return Q===void 0&&(Q=new $s,T[j]=Q),Q.getGripSpace()},this.getHand=function(j){let Q=T[j];return Q===void 0&&(Q=new $s,T[j]=Q),Q.getHandSpace()};function G(j){let Q=_.indexOf(j.inputSource);if(Q===-1)return;let dt=T[Q];dt!==void 0&&(dt.update(j.inputSource,j.frame,c||o),dt.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let j=0;j<T.length;j++){let Q=_[j];Q!==null&&(_[j]=null,T[j].disconnect(Q))}U=null,F=null,g.reset();for(let j in d)delete d[j];t.setRenderTarget(S),f=null,p=null,u=null,s=null,y=null,W.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),E.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Ct=null,St=null;E.depth&&(St=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=E.stencil?lr:qs,Ct=E.stencil?cr:ki);let kt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(kt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new Yn(p.textureWidth,p.textureHeight,{format:Tn,type:Bn,depthTexture:new eo(p.textureWidth,p.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let dt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Yn(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(j){for(let Q=0;Q<j.removed.length;Q++){let dt=j.removed[Q],Ct=_.indexOf(dt);Ct>=0&&(_[Ct]=null,T[Ct].disconnect(dt))}for(let Q=0;Q<j.added.length;Q++){let dt=j.added[Q],Ct=_.indexOf(dt);if(Ct===-1){for(let kt=0;kt<T.length;kt++)if(kt>=_.length){_.push(dt),Ct=kt;break}else if(_[kt]===null){_[kt]=dt,Ct=kt;break}if(Ct===-1)break}let St=T[Ct];St&&St.connect(dt)}}let H=new k,tt=new k;function Y(j,Q,dt){H.setFromMatrixPosition(Q.matrixWorld),tt.setFromMatrixPosition(dt.matrixWorld);let Ct=H.distanceTo(tt),St=Q.projectionMatrix.elements,kt=dt.projectionMatrix.elements,Yt=St[14]/(St[10]-1),O=St[14]/(St[10]+1),ht=(St[9]+1)/St[5],ct=(St[9]-1)/St[5],ot=(St[8]-1)/St[0],rt=(kt[8]+1)/kt[0],mt=Yt*ot,gt=Yt*rt,vt=Ct/(-ot+rt),zt=vt*-ot;if(Q.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(zt),j.translateZ(vt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),St[10]===-1)j.projectionMatrix.copy(Q.projectionMatrix),j.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Bt=Yt+vt,P=O+vt,v=mt-zt,D=gt+(Ct-zt),N=ht*O/P*Bt,L=ct*O/P*Bt;j.projectionMatrix.makePerspective(v,D,N,L,Bt,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function K(j,Q){Q===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Q.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Q=j.near,dt=j.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(dt=g.depthFar)),B.near=w.near=b.near=Q,B.far=w.far=b.far=dt,(U!==B.near||F!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),U=B.near,F=B.far),B.layers.mask=j.layers.mask|6,b.layers.mask=B.layers.mask&3,w.layers.mask=B.layers.mask&5;let Ct=j.parent,St=B.cameras;K(B,Ct);for(let kt=0;kt<St.length;kt++)K(St[kt],Ct);St.length===2?Y(B,b,w):B.projectionMatrix.copy(b.projectionMatrix),ft(j,B,Ct)};function ft(j,Q,dt){dt===null?j.matrix.copy(Q.matrixWorld):(j.matrix.copy(dt.matrixWorld),j.matrix.invert(),j.matrix.multiply(Q.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Q.projectionMatrix),j.projectionMatrixInverse.copy(Q.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=_a*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(j){return d[j]};let bt=null;function ut(j,Q){if(h=Q.getViewerPose(c||o),m=Q,h!==null){let dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ct=!1;dt.length!==B.cameras.length&&(B.cameras.length=0,Ct=!0);for(let O=0;O<dt.length;O++){let ht=dt[O],ct=null;if(f!==null)ct=f.getViewport(ht);else{let rt=u.getViewSubImage(p,ht);ct=rt.viewport,O===0&&(t.setRenderTargetTextures(y,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(y))}let ot=R[O];ot===void 0&&(ot=new Re,ot.layers.enable(O),ot.viewport=new he,R[O]=ot),ot.matrix.fromArray(ht.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(ht.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ct.x,ct.y,ct.width,ct.height),O===0&&(B.matrix.copy(ot.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ct===!0&&B.cameras.push(ot)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let O=u.getDepthInformation(dt[0]);O&&O.isValid&&O.texture&&g.init(O,s.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let O=0;O<dt.length;O++){let ht=dt[O].camera;if(ht){let ct=d[ht];ct||(ct=new no,d[ht]=ct);let ot=u.getCameraImage(ht);ct.sourceTexture=ot}}}}for(let dt=0;dt<T.length;dt++){let Ct=_[dt],St=T[dt];Ct!==null&&St!==void 0&&St.update(Ct,Q,c||o)}bt&&bt(j,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),m=null}let W=new $f;W.setAnimationLoop(ut),this.setAnimationLoop=function(j){bt=j},this.dispose=function(){}}},ms=new sn,Gx=new le;dr=class{constructor(t={}){let{canvas:e=xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,d=null,E=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=_e;let _=0,A=0,M=null,b=-1,w=null,R=new he,B=new he,U=null,F=new Nt(0),G=0,z=e.width,Z=e.height,H=1,tt=null,Y=null,K=new he(0,0,z,Z),ft=new he(0,0,z,Z),bt=!1,ut=new Qs,W=!1,j=!1,Q=new le,dt=new k,Ct=new he,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function Yt(){return M===null?H:1}let O=n;function ht(C,J){return e.getContext(C,J)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),O===null){let J="webgl2";if(O=ht(J,C),O===null)throw ht(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ct,ot,rt,mt,gt,vt,zt,Bt,P,v,D,N,L,I,V,q,st,lt,nt,at,wt,At,Mt,Lt;function X(){ct=new c1(O),ct.init(),At=new zx(O,ct),ot=new e1(O,ct,t,At),rt=new Bx(O,ct),ot.reversedDepthBuffer&&p&&rt.buffers.depth.setReversed(!0),mt=new u1(O),gt=new Tx,vt=new Ox(O,ct,rt,gt,ot,At,mt),zt=new i1(y),Bt=new a1(y),P=new xm(O),Mt=new Qg(O,P),v=new l1(O,P,mt,Mt),D=new d1(O,v,P,mt),nt=new f1(O,ot,vt),q=new n1(gt),N=new Sx(y,zt,Bt,ct,ot,Mt,q),L=new Hx(y,gt),I=new Ex,V=new Dx(ct),lt=new jg(y,zt,Bt,rt,D,f,l),st=new Nx(y,D,ot),Lt=new Wx(O,mt,ot,rt),at=new t1(O,ct,mt),wt=new h1(O,ct,mt),mt.programs=N.programs,y.capabilities=ot,y.extensions=ct,y.properties=gt,y.renderLists=I,y.shadowMap=st,y.state=rt,y.info=mt}X();let xt=new wh(y,O);this.xr=xt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=ct.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ct.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(z,Z,!1))},this.getSize=function(C){return C.set(z,Z)},this.setSize=function(C,J,et=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,Z=J,e.width=Math.floor(C*H),e.height=Math.floor(J*H),et===!0&&(e.style.width=C+"px",e.style.height=J+"px"),this.setViewport(0,0,C,J)},this.getDrawingBufferSize=function(C){return C.set(z*H,Z*H).floor()},this.setDrawingBufferSize=function(C,J,et){z=C,Z=J,H=et,e.width=Math.floor(C*et),e.height=Math.floor(J*et),this.setViewport(0,0,C,J)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(K)},this.setViewport=function(C,J,et,it){C.isVector4?K.set(C.x,C.y,C.z,C.w):K.set(C,J,et,it),rt.viewport(R.copy(K).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(ft)},this.setScissor=function(C,J,et,it){C.isVector4?ft.set(C.x,C.y,C.z,C.w):ft.set(C,J,et,it),rt.scissor(B.copy(ft).multiplyScalar(H).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(C){rt.setScissorTest(bt=C)},this.setOpaqueSort=function(C){tt=C},this.setTransparentSort=function(C){Y=C},this.getClearColor=function(C){return C.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(C=!0,J=!0,et=!0){let it=0;if(C){let $=!1;if(M!==null){let Tt=M.texture.format;$=Tt===oc||Tt===rc||Tt===sc}if($){let Tt=M.texture.type,It=Tt===Bn||Tt===ki||Tt===or||Tt===cr||Tt===ec||Tt===nc,Ft=lt.getClearColor(),Dt=lt.getClearAlpha(),Ht=Ft.r,Xt=Ft.g,Vt=Ft.b;It?(m[0]=Ht,m[1]=Xt,m[2]=Vt,m[3]=Dt,O.clearBufferuiv(O.COLOR,0,m)):(x[0]=Ht,x[1]=Xt,x[2]=Vt,x[3]=Dt,O.clearBufferiv(O.COLOR,0,x))}else it|=O.COLOR_BUFFER_BIT}J&&(it|=O.DEPTH_BUFFER_BIT),et&&(it|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),lt.dispose(),I.dispose(),V.dispose(),gt.dispose(),zt.dispose(),Bt.dispose(),D.dispose(),Mt.dispose(),Lt.dispose(),N.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Wn),xt.removeEventListener("sessionend",Jh),Zi.stop()};function Et(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=mt.autoReset,J=st.enabled,et=st.autoUpdate,it=st.needsUpdate,$=st.type;X(),mt.autoReset=C,st.enabled=J,st.autoUpdate=et,st.needsUpdate=it,st.type=$}function _t(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function pt(C){let J=C.target;J.removeEventListener("dispose",pt),Ut(J)}function Ut(C){Zt(C),gt.remove(C)}function Zt(C){let J=gt.get(C).programs;J!==void 0&&(J.forEach(function(et){N.releaseProgram(et)}),C.isShaderMaterial&&N.releaseShaderCache(C))}this.renderBufferDirect=function(C,J,et,it,$,Tt){J===null&&(J=St);let It=$.isMesh&&$.matrixWorld.determinant()<0,Ft=$d(C,J,et,it,$);rt.setMaterial(it,It);let Dt=et.index,Ht=1;if(it.wireframe===!0){if(Dt=v.getWireframeAttribute(et),Dt===void 0)return;Ht=2}let Xt=et.drawRange,Vt=et.attributes.position,te=Xt.start*Ht,de=(Xt.start+Xt.count)*Ht;Tt!==null&&(te=Math.max(te,Tt.start*Ht),de=Math.min(de,(Tt.start+Tt.count)*Ht)),Dt!==null?(te=Math.max(te,0),de=Math.min(de,Dt.count)):Vt!=null&&(te=Math.max(te,0),de=Math.min(de,Vt.count));let we=de-te;if(we<0||we===1/0)return;Mt.setup($,it,Ft,et,Dt);let ye,me=at;if(Dt!==null&&(ye=P.get(Dt),me=wt,me.setIndex(ye)),$.isMesh)it.wireframe===!0?(rt.setLineWidth(it.wireframeLinewidth*Yt()),me.setMode(O.LINES)):me.setMode(O.TRIANGLES);else if($.isLine){let Gt=it.linewidth;Gt===void 0&&(Gt=1),rt.setLineWidth(Gt*Yt()),$.isLineSegments?me.setMode(O.LINES):$.isLineLoop?me.setMode(O.LINE_LOOP):me.setMode(O.LINE_STRIP)}else $.isPoints?me.setMode(O.POINTS):$.isSprite&&me.setMode(O.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Zs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))me.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Gt=$._multiDrawStarts,Me=$._multiDrawCounts,re=$._multiDrawCount,an=Dt?P.get(Dt).bytesPerElement:1,Es=gt.get(it).currentProgram.getUniforms();for(let cn=0;cn<re;cn++)Es.setValue(O,"_gl_DrawID",cn),me.render(Gt[cn]/an,Me[cn])}else if($.isInstancedMesh)me.renderInstances(te,we,$.count);else if(et.isInstancedBufferGeometry){let Gt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Me=Math.min(et.instanceCount,Gt);me.renderInstances(te,we,Me)}else me.render(te,we)};function xe(C,J,et){C.transparent===!0&&C.side===Ge&&C.forceSinglePass===!1?(C.side=Ve,C.needsUpdate=!0,Bo(C,J,et),C.side=gi,C.needsUpdate=!0,Bo(C,J,et),C.side=Ge):Bo(C,J,et)}this.compile=function(C,J,et=null){et===null&&(et=C),d=V.get(et),d.init(J),S.push(d),et.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),C!==et&&C.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),d.setupLights();let it=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Tt=$.material;if(Tt)if(Array.isArray(Tt))for(let It=0;It<Tt.length;It++){let Ft=Tt[It];xe(Ft,et,$),it.add(Ft)}else xe(Tt,et,$),it.add(Tt)}),d=S.pop(),it},this.compileAsync=function(C,J,et=null){let it=this.compile(C,J,et);return new Promise($=>{function Tt(){if(it.forEach(function(It){gt.get(It).currentProgram.isReady()&&it.delete(It)}),it.size===0){$(C);return}setTimeout(Tt,10)}ct.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let ce=null;function oi(C){ce&&ce(C)}function Wn(){Zi.stop()}function Jh(){Zi.start()}let Zi=new $f;Zi.setAnimationLoop(oi),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(C){ce=C,xt.setAnimationLoop(C),C===null?Zi.stop():Zi.start()},xt.addEventListener("sessionstart",Wn),xt.addEventListener("sessionend",Jh),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(J),J=xt.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,J,M),d=V.get(C,S.length),d.init(J),S.push(d),Q.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ut.setFromProjectionMatrix(Q,Nn,J.reversedDepth),j=this.localClippingEnabled,W=q.init(this.clippingPlanes,j),g=I.get(C,E.length),g.init(),E.push(g),xt.enabled===!0&&xt.isPresenting===!0){let Tt=y.xr.getDepthSensingMesh();Tt!==null&&nl(Tt,J,-1/0,y.sortObjects)}nl(C,J,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(tt,Y),kt=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,kt&&lt.addToRenderList(g,C),this.info.render.frame++,W===!0&&q.beginShadows();let et=d.state.shadowsArray;st.render(et,C,J),W===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=g.opaque,$=g.transmissive;if(d.setupLights(),J.isArrayCamera){let Tt=J.cameras;if($.length>0)for(let It=0,Ft=Tt.length;It<Ft;It++){let Dt=Tt[It];Kh(it,$,C,Dt)}kt&&lt.render(C);for(let It=0,Ft=Tt.length;It<Ft;It++){let Dt=Tt[It];$h(g,C,Dt,Dt.viewport)}}else $.length>0&&Kh(it,$,C,J),kt&&lt.render(C),$h(g,C,J);M!==null&&A===0&&(vt.updateMultisampleRenderTarget(M),vt.updateRenderTargetMipmap(M)),C.isScene===!0&&C.onAfterRender(y,C,J),Mt.resetDefaultState(),b=-1,w=null,S.pop(),S.length>0?(d=S[S.length-1],W===!0&&q.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function nl(C,J,et,it){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)et=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ut.intersectsSprite(C)){it&&Ct.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Q);let It=D.update(C),Ft=C.material;Ft.visible&&g.push(C,It,Ft,et,Ct.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ut.intersectsObject(C))){let It=D.update(C),Ft=C.material;if(it&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ct.copy(C.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Ct.copy(It.boundingSphere.center)),Ct.applyMatrix4(C.matrixWorld).applyMatrix4(Q)),Array.isArray(Ft)){let Dt=It.groups;for(let Ht=0,Xt=Dt.length;Ht<Xt;Ht++){let Vt=Dt[Ht],te=Ft[Vt.materialIndex];te&&te.visible&&g.push(C,It,te,et,Ct.z,Vt)}}else Ft.visible&&g.push(C,It,Ft,et,Ct.z,null)}}let Tt=C.children;for(let It=0,Ft=Tt.length;It<Ft;It++)nl(Tt[It],J,et,it)}function $h(C,J,et,it){let $=C.opaque,Tt=C.transmissive,It=C.transparent;d.setupLightsView(et),W===!0&&q.setGlobalState(y.clippingPlanes,et),it&&rt.viewport(R.copy(it)),$.length>0&&Fo($,J,et),Tt.length>0&&Fo(Tt,J,et),It.length>0&&Fo(It,J,et),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Kh(C,J,et,it){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[it.id]===void 0&&(d.state.transmissionRenderTarget[it.id]=new Yn(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?ar:Bn,minFilter:Ye,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let Tt=d.state.transmissionRenderTarget[it.id],It=it.viewport||R;Tt.setSize(It.z*y.transmissionResolutionScale,It.w*y.transmissionResolutionScale);let Ft=y.getRenderTarget(),Dt=y.getActiveCubeFace(),Ht=y.getActiveMipmapLevel();y.setRenderTarget(Tt),y.getClearColor(F),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),kt&&lt.render(et);let Xt=y.toneMapping;y.toneMapping=Ti;let Vt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),d.setupLightsView(it),W===!0&&q.setGlobalState(y.clippingPlanes,it),Fo(C,et,it),vt.updateMultisampleRenderTarget(Tt),vt.updateRenderTargetMipmap(Tt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let de=0,we=J.length;de<we;de++){let ye=J[de],me=ye.object,Gt=ye.geometry,Me=ye.material,re=ye.group;if(Me.side===Ge&&me.layers.test(it.layers)){let an=Me.side;Me.side=Ve,Me.needsUpdate=!0,jh(me,et,it,Gt,Me,re),Me.side=an,Me.needsUpdate=!0,te=!0}}te===!0&&(vt.updateMultisampleRenderTarget(Tt),vt.updateRenderTargetMipmap(Tt))}y.setRenderTarget(Ft,Dt,Ht),y.setClearColor(F,G),Vt!==void 0&&(it.viewport=Vt),y.toneMapping=Xt}function Fo(C,J,et){let it=J.isScene===!0?J.overrideMaterial:null;for(let $=0,Tt=C.length;$<Tt;$++){let It=C[$],Ft=It.object,Dt=It.geometry,Ht=It.group,Xt=It.material;Xt.allowOverride===!0&&it!==null&&(Xt=it),Ft.layers.test(et.layers)&&jh(Ft,J,et,Dt,Xt,Ht)}}function jh(C,J,et,it,$,Tt){C.onBeforeRender(y,J,et,it,$,Tt),C.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(y,J,et,it,C,Tt),$.transparent===!0&&$.side===Ge&&$.forceSinglePass===!1?($.side=Ve,$.needsUpdate=!0,y.renderBufferDirect(et,J,it,$,C,Tt),$.side=gi,$.needsUpdate=!0,y.renderBufferDirect(et,J,it,$,C,Tt),$.side=Ge):y.renderBufferDirect(et,J,it,$,C,Tt),C.onAfterRender(y,J,et,it,$,Tt)}function Bo(C,J,et){J.isScene!==!0&&(J=St);let it=gt.get(C),$=d.state.lights,Tt=d.state.shadowsArray,It=$.state.version,Ft=N.getParameters(C,$.state,Tt,J,et),Dt=N.getProgramCacheKey(Ft),Ht=it.programs;it.environment=C.isMeshStandardMaterial?J.environment:null,it.fog=J.fog,it.envMap=(C.isMeshStandardMaterial?Bt:zt).get(C.envMap||it.environment),it.envMapRotation=it.environment!==null&&C.envMap===null?J.environmentRotation:C.envMapRotation,Ht===void 0&&(C.addEventListener("dispose",pt),Ht=new Map,it.programs=Ht);let Xt=Ht.get(Dt);if(Xt!==void 0){if(it.currentProgram===Xt&&it.lightsStateVersion===It)return tu(C,Ft),Xt}else Ft.uniforms=N.getUniforms(C),C.onBeforeCompile(Ft,y),Xt=N.acquireProgram(Ft,Dt),Ht.set(Dt,Xt),it.uniforms=Ft.uniforms;let Vt=it.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Vt.clippingPlanes=q.uniform),tu(C,Ft),it.needsLights=jd(C),it.lightsStateVersion=It,it.needsLights&&(Vt.ambientLightColor.value=$.state.ambient,Vt.lightProbe.value=$.state.probe,Vt.directionalLights.value=$.state.directional,Vt.directionalLightShadows.value=$.state.directionalShadow,Vt.spotLights.value=$.state.spot,Vt.spotLightShadows.value=$.state.spotShadow,Vt.rectAreaLights.value=$.state.rectArea,Vt.ltc_1.value=$.state.rectAreaLTC1,Vt.ltc_2.value=$.state.rectAreaLTC2,Vt.pointLights.value=$.state.point,Vt.pointLightShadows.value=$.state.pointShadow,Vt.hemisphereLights.value=$.state.hemi,Vt.directionalShadowMap.value=$.state.directionalShadowMap,Vt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Vt.spotShadowMap.value=$.state.spotShadowMap,Vt.spotLightMatrix.value=$.state.spotLightMatrix,Vt.spotLightMap.value=$.state.spotLightMap,Vt.pointShadowMap.value=$.state.pointShadowMap,Vt.pointShadowMatrix.value=$.state.pointShadowMatrix),it.currentProgram=Xt,it.uniformsList=null,Xt}function Qh(C){if(C.uniformsList===null){let J=C.currentProgram.getUniforms();C.uniformsList=fr.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function tu(C,J){let et=gt.get(C);et.outputColorSpace=J.outputColorSpace,et.batching=J.batching,et.batchingColor=J.batchingColor,et.instancing=J.instancing,et.instancingColor=J.instancingColor,et.instancingMorph=J.instancingMorph,et.skinning=J.skinning,et.morphTargets=J.morphTargets,et.morphNormals=J.morphNormals,et.morphColors=J.morphColors,et.morphTargetsCount=J.morphTargetsCount,et.numClippingPlanes=J.numClippingPlanes,et.numIntersection=J.numClipIntersection,et.vertexAlphas=J.vertexAlphas,et.vertexTangents=J.vertexTangents,et.toneMapping=J.toneMapping}function $d(C,J,et,it,$){J.isScene!==!0&&(J=St),vt.resetTextureUnits();let Tt=J.fog,It=it.isMeshStandardMaterial?J.environment:null,Ft=M===null?y.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:is,Dt=(it.isMeshStandardMaterial?Bt:zt).get(it.envMap||It),Ht=it.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Xt=!!et.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Vt=!!et.morphAttributes.position,te=!!et.morphAttributes.normal,de=!!et.morphAttributes.color,we=Ti;it.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(we=y.toneMapping);let ye=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,me=ye!==void 0?ye.length:0,Gt=gt.get(it),Me=d.state.lights;if(W===!0&&(j===!0||C!==w)){let Ke=C===w&&it.id===b;q.setState(it,C,Ke)}let re=!1;it.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Me.state.version||Gt.outputColorSpace!==Ft||$.isBatchedMesh&&Gt.batching===!1||!$.isBatchedMesh&&Gt.batching===!0||$.isBatchedMesh&&Gt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Gt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Gt.instancing===!1||!$.isInstancedMesh&&Gt.instancing===!0||$.isSkinnedMesh&&Gt.skinning===!1||!$.isSkinnedMesh&&Gt.skinning===!0||$.isInstancedMesh&&Gt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Gt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Gt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Gt.instancingMorph===!1&&$.morphTexture!==null||Gt.envMap!==Dt||it.fog===!0&&Gt.fog!==Tt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==q.numPlanes||Gt.numIntersection!==q.numIntersection)||Gt.vertexAlphas!==Ht||Gt.vertexTangents!==Xt||Gt.morphTargets!==Vt||Gt.morphNormals!==te||Gt.morphColors!==de||Gt.toneMapping!==we||Gt.morphTargetsCount!==me)&&(re=!0):(re=!0,Gt.__version=it.version);let an=Gt.currentProgram;re===!0&&(an=Bo(it,J,$));let Es=!1,cn=!1,Cr=!1,be=an.getUniforms(),Mn=Gt.uniforms;if(rt.useProgram(an.program)&&(Es=!0,cn=!0,Cr=!0),it.id!==b&&(b=it.id,cn=!0),Es||w!==C){rt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),be.setValue(O,"projectionMatrix",C.projectionMatrix),be.setValue(O,"viewMatrix",C.matrixWorldInverse);let en=be.map.cameraPosition;en!==void 0&&en.setValue(O,dt.setFromMatrixPosition(C.matrixWorld)),ot.logarithmicDepthBuffer&&be.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&be.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,cn=!0,Cr=!0)}if($.isSkinnedMesh){be.setOptional(O,$,"bindMatrix"),be.setOptional(O,$,"bindMatrixInverse");let Ke=$.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),be.setValue(O,"boneTexture",Ke.boneTexture,vt))}$.isBatchedMesh&&(be.setOptional(O,$,"batchingTexture"),be.setValue(O,"batchingTexture",$._matricesTexture,vt),be.setOptional(O,$,"batchingIdTexture"),be.setValue(O,"batchingIdTexture",$._indirectTexture,vt),be.setOptional(O,$,"batchingColorTexture"),$._colorsTexture!==null&&be.setValue(O,"batchingColorTexture",$._colorsTexture,vt));let bn=et.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&nt.update($,et,an),(cn||Gt.receiveShadow!==$.receiveShadow)&&(Gt.receiveShadow=$.receiveShadow,be.setValue(O,"receiveShadow",$.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Mn.envMap.value=Dt,Mn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&J.environment!==null&&(Mn.envMapIntensity.value=J.environmentIntensity),cn&&(be.setValue(O,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights&&Kd(Mn,Cr),Tt&&it.fog===!0&&L.refreshFogUniforms(Mn,Tt),L.refreshMaterialUniforms(Mn,it,H,Z,d.state.transmissionRenderTarget[C.id]),fr.upload(O,Qh(Gt),Mn,vt)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(fr.upload(O,Qh(Gt),Mn,vt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&be.setValue(O,"center",$.center),be.setValue(O,"modelViewMatrix",$.modelViewMatrix),be.setValue(O,"normalMatrix",$.normalMatrix),be.setValue(O,"modelMatrix",$.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let Ke=it.uniformsGroups;for(let en=0,il=Ke.length;en<il;en++){let Ji=Ke[en];Lt.update(Ji,an),Lt.bind(Ji,an)}}return an}function Kd(C,J){C.ambientLightColor.needsUpdate=J,C.lightProbe.needsUpdate=J,C.directionalLights.needsUpdate=J,C.directionalLightShadows.needsUpdate=J,C.pointLights.needsUpdate=J,C.pointLightShadows.needsUpdate=J,C.spotLights.needsUpdate=J,C.spotLightShadows.needsUpdate=J,C.rectAreaLights.needsUpdate=J,C.hemisphereLights.needsUpdate=J}function jd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(C,J,et){let it=gt.get(C);it.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),gt.get(C.texture).__webglTexture=J,gt.get(C.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:et,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,J){let et=gt.get(C);et.__webglFramebuffer=J,et.__useDefaultFramebuffer=J===void 0};let Qd=O.createFramebuffer();this.setRenderTarget=function(C,J=0,et=0){M=C,_=J,A=et;let it=!0,$=null,Tt=!1,It=!1;if(C){let Dt=gt.get(C);if(Dt.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(O.FRAMEBUFFER,null),it=!1;else if(Dt.__webglFramebuffer===void 0)vt.setupRenderTarget(C);else if(Dt.__hasExternalTextures)vt.rebindTextures(C,gt.get(C.texture).__webglTexture,gt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Vt=C.depthTexture;if(Dt.__boundDepthTexture!==Vt){if(Vt!==null&&gt.has(Vt)&&(C.width!==Vt.image.width||C.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(C)}}let Ht=C.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(It=!0);let Xt=gt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xt[J])?$=Xt[J][et]:$=Xt[J],Tt=!0):C.samples>0&&vt.useMultisampledRTT(C)===!1?$=gt.get(C).__webglMultisampledFramebuffer:Array.isArray(Xt)?$=Xt[et]:$=Xt,R.copy(C.viewport),B.copy(C.scissor),U=C.scissorTest}else R.copy(K).multiplyScalar(H).floor(),B.copy(ft).multiplyScalar(H).floor(),U=bt;if(et!==0&&($=Qd),rt.bindFramebuffer(O.FRAMEBUFFER,$)&&it&&rt.drawBuffers(C,$),rt.viewport(R),rt.scissor(B),rt.setScissorTest(U),Tt){let Dt=gt.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+J,Dt.__webglTexture,et)}else if(It){let Dt=J;for(let Ht=0;Ht<C.textures.length;Ht++){let Xt=gt.get(C.textures[Ht]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ht,Xt.__webglTexture,et,Dt)}}else if(C!==null&&et!==0){let Dt=gt.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Dt.__webglTexture,et)}b=-1},this.readRenderTargetPixels=function(C,J,et,it,$,Tt,It,Ft=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Dt=Dt[It]),Dt){rt.bindFramebuffer(O.FRAMEBUFFER,Dt);try{let Ht=C.textures[Ft],Xt=Ht.format,Vt=Ht.type;if(!ot.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=C.width-it&&et>=0&&et<=C.height-$&&(C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ft),O.readPixels(J,et,it,$,At.convert(Xt),At.convert(Vt),Tt))}finally{let Ht=M!==null?gt.get(M).__webglFramebuffer:null;rt.bindFramebuffer(O.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(C,J,et,it,$,Tt,It,Ft=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Dt=Dt[It]),Dt)if(J>=0&&J<=C.width-it&&et>=0&&et<=C.height-$){rt.bindFramebuffer(O.FRAMEBUFFER,Dt);let Ht=C.textures[Ft],Xt=Ht.format,Vt=Ht.type;if(!ot.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,te),O.bufferData(O.PIXEL_PACK_BUFFER,Tt.byteLength,O.STREAM_READ),C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ft),O.readPixels(J,et,it,$,At.convert(Xt),At.convert(Vt),0);let de=M!==null?gt.get(M).__webglFramebuffer:null;rt.bindFramebuffer(O.FRAMEBUFFER,de);let we=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await _f(O,we,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,te),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Tt),O.deleteBuffer(te),O.deleteSync(we),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,J=null,et=0){let it=Math.pow(2,-et),$=Math.floor(C.image.width*it),Tt=Math.floor(C.image.height*it),It=J!==null?J.x:0,Ft=J!==null?J.y:0;vt.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,et,0,0,It,Ft,$,Tt),rt.unbindTexture()};let tp=O.createFramebuffer(),ep=O.createFramebuffer();this.copyTextureToTexture=function(C,J,et=null,it=null,$=0,Tt=null){Tt===null&&($!==0?(Zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=$,$=0):Tt=0);let It,Ft,Dt,Ht,Xt,Vt,te,de,we,ye=C.isCompressedTexture?C.mipmaps[Tt]:C.image;if(et!==null)It=et.max.x-et.min.x,Ft=et.max.y-et.min.y,Dt=et.isBox3?et.max.z-et.min.z:1,Ht=et.min.x,Xt=et.min.y,Vt=et.isBox3?et.min.z:0;else{let bn=Math.pow(2,-$);It=Math.floor(ye.width*bn),Ft=Math.floor(ye.height*bn),C.isDataArrayTexture?Dt=ye.depth:C.isData3DTexture?Dt=Math.floor(ye.depth*bn):Dt=1,Ht=0,Xt=0,Vt=0}it!==null?(te=it.x,de=it.y,we=it.z):(te=0,de=0,we=0);let me=At.convert(J.format),Gt=At.convert(J.type),Me;J.isData3DTexture?(vt.setTexture3D(J,0),Me=O.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(vt.setTexture2DArray(J,0),Me=O.TEXTURE_2D_ARRAY):(vt.setTexture2D(J,0),Me=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,J.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,J.unpackAlignment);let re=O.getParameter(O.UNPACK_ROW_LENGTH),an=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Es=O.getParameter(O.UNPACK_SKIP_PIXELS),cn=O.getParameter(O.UNPACK_SKIP_ROWS),Cr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ye.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ht),O.pixelStorei(O.UNPACK_SKIP_ROWS,Xt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Vt);let be=C.isDataArrayTexture||C.isData3DTexture,Mn=J.isDataArrayTexture||J.isData3DTexture;if(C.isDepthTexture){let bn=gt.get(C),Ke=gt.get(J),en=gt.get(bn.__renderTarget),il=gt.get(Ke.__renderTarget);rt.bindFramebuffer(O.READ_FRAMEBUFFER,en.__webglFramebuffer),rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,il.__webglFramebuffer);for(let Ji=0;Ji<Dt;Ji++)be&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,gt.get(C).__webglTexture,$,Vt+Ji),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,gt.get(J).__webglTexture,Tt,we+Ji)),O.blitFramebuffer(Ht,Xt,It,Ft,te,de,It,Ft,O.DEPTH_BUFFER_BIT,O.NEAREST);rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||gt.has(C)){let bn=gt.get(C),Ke=gt.get(J);rt.bindFramebuffer(O.READ_FRAMEBUFFER,tp),rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ep);for(let en=0;en<Dt;en++)be?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,bn.__webglTexture,$,Vt+en):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,bn.__webglTexture,$),Mn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ke.__webglTexture,Tt,we+en):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ke.__webglTexture,Tt),$!==0?O.blitFramebuffer(Ht,Xt,It,Ft,te,de,It,Ft,O.COLOR_BUFFER_BIT,O.NEAREST):Mn?O.copyTexSubImage3D(Me,Tt,te,de,we+en,Ht,Xt,It,Ft):O.copyTexSubImage2D(Me,Tt,te,de,Ht,Xt,It,Ft);rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Mn?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(Me,Tt,te,de,we,It,Ft,Dt,me,Gt,ye.data):J.isCompressedArrayTexture?O.compressedTexSubImage3D(Me,Tt,te,de,we,It,Ft,Dt,me,ye.data):O.texSubImage3D(Me,Tt,te,de,we,It,Ft,Dt,me,Gt,ye):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Tt,te,de,It,Ft,me,Gt,ye.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Tt,te,de,ye.width,ye.height,me,ye.data):O.texSubImage2D(O.TEXTURE_2D,Tt,te,de,It,Ft,me,Gt,ye);O.pixelStorei(O.UNPACK_ROW_LENGTH,re),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,an),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Es),O.pixelStorei(O.UNPACK_SKIP_ROWS,cn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Cr),Tt===0&&J.generateMipmaps&&O.generateMipmap(Me),rt.unbindTexture()},this.initRenderTarget=function(C){gt.get(C).__webglFramebuffer===void 0&&vt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?vt.setTextureCube(C,0):C.isData3DTexture?vt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?vt.setTexture2DArray(C,0):vt.setTexture2D(C,0),rt.unbindTexture()},this.resetState=function(){_=0,A=0,M=null,rt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}});var ld,cd=ai(()=>{ld="./kr/sky-7a0eae3f1ead.webp"});function Wc(i,t=!0){i.toneMapping=Ka,i.toneMappingExposure=1.04,i.shadowMap.enabled=t,i.shadowMap.type=Ga}function yr(i,t=!1){i.add(new xo(11653631,11905425,1.08));let e=new jn(16771266,4.85);if(e.position.copy(hd).multiplyScalar(36),i.add(e),t){e.castShadow=!0;let r=e.shadow;r.mapSize.setScalar(matchMedia("(pointer:coarse)").matches?1024:2048),Object.assign(r.camera,{left:-13,right:13,bottom:-13,top:13,near:6,far:65}),r.camera.updateProjectionMatrix(),r.normalBias=.018,r.bias=-2e-4}let n=new jn(14873599,1.6);n.position.set(6,3,5),i.add(n);let s=new hs(16749413,0,4);return i.add(s),s}function Xc(i,t=!0,e=(n,s)=>new go().load(n,s)){let n=i[0],s=e(ld,o=>{let a=document.createElement("canvas");a.width=768,a.height=384;let l=a.getContext("2d");l.drawImage(o.image,-376,0,768,384),l.drawImage(o.image,392,0,768,384);let c=l.createLinearGradient(0,158,0,384);c.addColorStop(0,"#2b363f00"),c.addColorStop(.21,"#2a2b28"),c.addColorStop(.46,"#766e61"),c.addColorStop(1,"#968c78"),l.fillStyle=c,l.fillRect(0,158,768,226);for(let u=0;u<36;u++){let p=(Math.sin(u*37)+1)*.5;l.fillStyle=u%4?"#313337":"#826f5a",l.fillRect(u*22,188-14*p,15+8*p,30*p+4)}let h=new rn(a);h.colorSpace=_e,h.mapping=rr;for(let u of i)u.environment=h,u.environmentIntensity=1.25;t||o.dispose()});if(s.wrapS=Fe,s.colorSpace=_e,!t)return;let r=new Wt(new Kn(195,48,24),new fn({side:Ve,depthWrite:!1,uniforms:{pano:{value:s},sun:{value:hd}},vertexShader:`varying vec3 dir;
    void main(){dir=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}`,fragmentShader:`uniform sampler2D pano;
    uniform vec3 sun; varying vec3 dir;
    void main(){
      vec3 d=normalize(dir);
      vec2 uv=vec2(atan(d.z,d.x)*0.15915494+.989,asin(clamp(d.y,-1.,1.))*.31830989+.5);
      vec3 col=texture2D(pano,uv).rgb;
      float lum=dot(col,vec3(.21,.72,.07));
      col=mix(col*vec3(.88,1.15,1.1),vec3(lum),.23)*1.27;
      float halo=pow(max(0.,dot(d,sun)),7.);
      col+=vec3(.31,.24,.14)*halo;
      col=mix(vec3(.81,.825,.81),col,smoothstep(-.055,.33,d.y));
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`}));r.renderOrder=10,r.frustumCulled=!1,n.add(r)}var hd,Rh=ai(()=>{Je();cd();hd=new k(-15,22,-12).normalize()});function An(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ao.copy(t),Ao[n]=0,Ao.normalize();let c=.5*o/(o+a),h=1-Ao.angleTo(i)/l;return Math.sign(Ao[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Ao,Vi,qc=ai(()=>{Je();Ao=new k;Vi=class i extends Oe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,h=new k(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,x=new k,g=.5/o;for(let d=0,E=0;d<u.length;d+=3,E+=2)switch(l.fromArray(u,d),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[d+0]=h.x*Math.sign(l.x)+c.x*r,u[d+1]=h.y*Math.sign(l.y)+c.y*r,u[d+2]=h.z*Math.sign(l.z)+c.z*r,p[d+0]=c.x,p[d+1]=c.y,p[d+2]=c.z,Math.floor(d/m)){case 0:x.set(1,0,0),f[E+0]=An(x,c,"z","y",r,n),f[E+1]=1-An(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[E+0]=1-An(x,c,"z","y",r,n),f[E+1]=1-An(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[E+0]=1-An(x,c,"x","z",r,t),f[E+1]=An(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[E+0]=1-An(x,c,"x","z",r,t),f[E+1]=1-An(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[E+0]=1-An(x,c,"x","y",r,t),f[E+1]=1-An(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[E+0]=An(x,c,"x","y",r,t),f[E+1]=1-An(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function R_(){let t=new Uint8Array(1048576),e=812541;function n(){return e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296}for(let o=0;o<512*512;o++){let a=o%512,l=o>>9,c=Math.PI/256,h=Math.sin(c*(3*a+l))*.34+Math.cos(c*(7*l-2*a))*.35+Math.sin(c*(22*a-11*l))*.15,u=185+n()*56+h*18-(n()<.034?n()*122:0);t.set([u,u,u,255],o*4)}for(let o=0;o<1300;o++){let a=n()*512,l=n()*512,c=n()*Bh,h=2+n()**6*85,u=n()<.6?85:255;for(let p=0;p<h;p++){a+=Math.sin(c),l+=Math.cos(c),c+=.2*(n()-.5);let f=4*((Math.floor(l)+512)%512*512+(Math.floor(a)+512)%512);n()<.66&&t.fill(u,f,f+3)}}let s=new Qe(t,512,512);s.wrapS=s.wrapT=Fe,s.generateMipmaps=!0,s.anisotropy=4,s.magFilter=Ee,s.minFilter=Ye,s.needsUpdate=!0;let r=new Pe({vertexColors:!0,map:s,bumpMap:s,bumpScale:.00125});return r.onBeforeCompile=o=>{o.vertexShader=`attribute vec2 finish; varying vec2 vFinish;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFinish = finish;`),o.fragmentShader=`varying vec2 vFinish;
`+o.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(vFinish.x + (sampledDiffuseColor.r-.82)*.32,.1,.94);").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.y;")},r}function Vd(){let i=R_(),t=new Qt({vertexColors:!0,toneMapped:!1}),e=new Uint8Array(6144*4);for(let f=0;f<48;f++)for(let m=0;m<128;m++){let x=Math.max(0,Math.abs(m-63.5)-32)/31,g=(f-23.5)/24,d=Math.exp(-4*x**2-3*g**2);e.set([255,8,1,Math.round(115*d)],4*(128*f+m))}let n=new Qe(e,128,48);n.magFilter=n.minFilter=Ee,n.needsUpdate=!0;let s=new Qt({map:n,depthWrite:!1,transparent:!0,blending:mn,toneMapped:!1}),r=new Map,o=new Map;function a(f,m){return o.has(f)||o.set(f,m()),o.get(f)}function l(f,m,x=!1){let g=new ae;g.name=m,f.add(g);let d=[0,1].map(()=>({p:[],n:[],uv:[],c:[],f:[]})),E=new kd,S=new kd;function y(B,U,F,G,z,Z=0,H=0,tt=0){let Y=U===Wi||U===zd,{p:K,n:ft,c:bt,uv:ut,f:W}=d[+Y],j=x?{[$e]:6446676,[Tr]:8946030,[Ie]:4739153,[wr]:16738584}[U]??U:U;r.has(j)||r.set(j,new Nt(j));let Q=r.get(j),dt=I_.get(U)||[.54,.28],Ct=new un().setFromEuler(new sn(Z,H,tt,"YXZ")),{position:St,normal:kt}=B.attributes,Yt=B.index?.array,O;for(let ht=0;ht<(Yt?.length??St.count);ht++){let ct=Yt?Yt[ht]:ht;E.fromBufferAttribute(St,ct).applyQuaternion(Ct),S.fromBufferAttribute(kt,ct).applyQuaternion(Ct);let ot=E.x+F,rt=E.y+G,mt=E.z+z;K.push(ot*.001,rt*.001,mt*.001),ft.push(S.x,S.y,S.z);let gt=1-Math.max(Math.abs(kt.getX(ct)),Math.abs(kt.getY(ct)),Math.abs(kt.getZ(ct))),vt=!Y&&U!==Oh&&dt[0]<.7?gt*(.18+.16*Math.sin(ot*19+rt*31+mt*47)):0;if(bt.push(Q.r+vt,Q.g+vt,Q.b+vt),!Y){if(ht%3===0){let zt=Math.abs(S.x),Bt=Math.abs(S.y),P=Math.abs(S.z);O=zt>Bt&&zt>P?0:Bt>P?1:2}ut.push((O===0?mt:ot)/310,(O===1?mt:rt)/310),W.push(dt[0],dt[1])}}}function T(B,U,F,G,z,Z,H,tt=0,Y=0,K=0,ft=0){let bt=a("b"+[z,Z,H,tt],()=>tt?new Vi(z,Z,H,1,tt):new Oe(z,Z,H));y(bt,B,U,F,G,Y,K,ft)}function _(B,U,F,G,z,Z,H,tt=0,Y=0,K=0){y(a("s"+[z,Z,H],()=>new Kn(1,16,10).scale(z,Z,H)),B,U,F,G,tt,Y,K)}function A(B,U,F,G,z,Z,H,tt=2,Y=0,K=0,ft=0){let bt=new $n(Z.map(([W,j])=>new yt(W*U,j))),ut=new bi(bt,{depth:H,bevelEnabled:tt>0,bevelSegments:1,bevelThickness:tt,bevelSize:tt});ut.translate(0,0,-H-tt),y(ut,B,F*U,G,z,Y,K*U,ft*U)}function M(B,U,F,G,z,Z,H="y",tt=12,Y=z){y(a("c"+[Y,z,Z,tt],()=>new ze(Y,z,Z,tt)),B,U,F,G,H==="z"?Bh/4:0,0,H==="x"?Bh/4:0)}function b(B,U,F,G=5){M(oe,B,U,F,G+1.6,2,"z"),M(vn,B,U,F+1,G,2,"z"),M(oe,B,U,F+2,G*.57,1,"z",6)}function w(B,U,F,G,z){for(let[Z,H,tt,Y,K]of[[oe,0,1,.22,20],[ne,.13,.86,.12,20],[Ot,.2,.7,.1,18],[oe,.26,.45,.06,18],[vn,.3,.34,.08,6],[oe,.35,.17,.03,6]])M(Z,B+G*H*z,U,F,tt*z,Y*z,"x",K)}function R(){return d.forEach(({p:B,n:U,c:F,uv:G,f:z},Z)=>{if(!B.length)return;let H=new se;for(let[Y,K,ft]of[["position",B,3],["normal",U,3],["color",F,3],["uv",G,2],["finish",z,2]])K.length&&H.setAttribute(Y,new qt(K,ft));let tt=new Wt(H,Z?t:i);tt.castShadow=tt.receiveShadow=!Z,g.add(tt)}),g}return{box:T,pod:_,plate:A,rod:M,hub:w,bolt:b,end:R}}function c(f,m){let{box:x,pod:g,plate:d,rod:E,hub:S,bolt:y,end:T}=l(f,"\u611F\u77E5\u6A21\u7EC4",m);g(jt,0,14,-4,115,131,132),g(Ie,0,46,-23,119,108,128),g($e,0,63,0,122,95,132),x(Ot,0,-4,-119,148,104,57,16),x(ne,0,37,-143,131,39,22,6);for(let M=0;M<4;M++)x(oe,0,3-M*10,-149,112,5,4);x(oe,0,11,94,219,83,80,26),x(Oh,0,14,113,216,58,56,22),d(Tr,1,0,0,140,[[-99,58],[-66,107],[-39,119],[39,119],[66,107],[99,58],[67,54],[48,46],[-48,46],[-67,54]],68,4,-.23),x(ne,0,117,64,63,38,97,6,-.44),x(Ot,0,101,103,54,34,32,5,-.32),x(oe,0,96,121,34,9,7,2),x(Ot,0,48,141,120,10,14,3),x(oe,0,13,141,175,25,11,5),x(Wi,0,13,148,158,12,6,2),x(zd,0,13,152,116,4,3);for(let M of Po){let b=w=>M*w;x(Ot,b(110),16,-5,40,120,115,15),S(b(126),16,-10,M,48),x($e,b(107),77,-8,34,53,146,11,.03,0,M*.27),x(ne,b(121),77,-17,12,25,106,5);for(let w=0;w<5;w++)x(oe,b(127),77,16-w*16,3,14,8);x($e,b(81),78,39,48,68,124,18,-.21,M*.36,M*.61),x(Ot,b(86),57,110,61,23,49,6,-.16,M*.51,M*.18),x(wr,b(85),54,138,35,6,4,1,0,M*.51,M*.18),y(b(57),68,126,4),x(ne,b(86),-47,48,46,99,68,14,.32,M*.18,M*-.17),d($e,M,71,-42,139,[[-36,16],[-26,25],[31,34],[42,26],[28,-11],[-1,-45],[-19,-45]],49,4,.09,.52),d(Ot,M,74,-42,141,[[-11,10],[25,18],[19,4],[-7,-9],[-14,-8]],6,1,.09,.52),y(b(54),-44,151,4),x(Ot,b(48),-92,87,38,83,64,10,.4,M*.18,-M*.51),x(ne,b(48),-105,119,15,67,13,3,.18,M*.22,-M*.51);for(let w=0;w<3;w++)x(oe,b(112),-40-w*10,52,4,5,27);x(Wi,b(96),14,131,18,6,6,1,0,M*.63,M*.32)}x(Ot,0,-69,96,105,126,68,18,-.04),d(jt,1,0,-74,145,[[-43,-29],[-39,11],[-18,48],[18,48],[39,11],[43,-29],[24,-49],[-24,-49]],15,3),x(ne,0,-34,148,29,25,12,4,.45);for(let M=0;M<6;M++)x(oe,0,-51-M*10,146,48+Math.min(M,3)*8,8,7),x(vn,0,-48-M*10,151,44+Math.min(M,3)*8,3,7,1,.16);if(x($e,0,-125,126,72,29,36,7,-.31),x(jt,0,-124,145,38,10,4,1),m)for(let M of Po)x(Ot,M*122,50,-6,39,182,89,12,.1),E(vn,M*123,138,-10,11,127),E(Wi,M*123,193,-10,12,10),x(ne,M*119,61,51,39,55,61,6,.1),E(oe,M*119,61,84,17,13,"z"),E(Wi,M*119,61,91,11,4,"z"),x(wr,M*43,90,120,17,52,5,0,-.23,0,-M*.45);let _=T(),A=new Wt(new ke(.264,.105),s);return A.position.set(0,.013,.155),_.add(A),_}function h(f,m){let{box:x,pod:g,plate:d,rod:E,bolt:S,end:y}=l(f,"\u80F8\u7532",m);x(jt,0,305,-15,310,490,218,49),g(Ot,0,444,-6,242,150,137),E(Ot,0,636,15,78,144);for(let T=0;T<5;T++)E(jt,0,597+T*17,15,85,11,"y",18);E(Ot,0,593,5,119,59,"y",18,106),E(jt,0,621,5,109,16,"y",18,103);for(let T=0;T<4;T++){x(oe,0,121+55*T,72,236+T*17,65,76,15),x(T===3?Ie:ne,0,125+55*T,106,211+T*20,53,32,8,-.17),x(Ot,0,125+55*T,126,114-T*8,38,13,5),x(oe,0,125+55*T,133,66,7,3);for(let _ of Po){let A=75+T*6;x(T===3?$e:vn,_*A,128+55*T,126,55+T*6,33,12,4,-.17,_*.15,_*.3),S(_*A,128+55*T,133,4)}}x(jt,0,449,51,418,207,167,42),x(oe,0,460,-110,306,283,117,29),x(Ie,0,485,-164,237,214,58,17);for(let T=0;T<6;T++)x(Ot,0,545-T*15,-195,166,10,12,2);for(let T of Po){let _=M=>T*M;x(Ot,_(171),470,-44,124,206,171,31,-.17,0,-T*.19),x(Ie,_(144),557,3,105,81,226,21,-.07,0,T*.34),x(ne,_(112),572,-6,58,41,227,11,0,0,.26*T),x(Ot,_(168),584,-12,122,76,176,22,.03,0,-.22*T),x($e,_(174),609,-19,101,46,149,15,.03,0,-.24*T),x(jt,_(122),589,-87,42,84,74,8),x(ne,_(125),627,-85,46,30,87,6);for(let M=0;M<4;M++)x(oe,_(125),642,-112+M*17,31,3,8);x(oe,_(191),400,102,49,146,69,11,.05,T*.37,-T*.36),x(Ot,_(195),400,131,45,144,14,4,.05,T*.37,-T*.36);for(let M=0;M<5;M++)x(Ie,_(175+M*9),351+M*23,140,38,8,7,1,.05,T*.37,-T*.36);for(let M=0;M<5;M++)x(jt,_(145+M*9),142+M*43,-1,50,37,156,9,.03,0,-.17*T);x(jt,_(127),216,112,23,207,31,7,.035,T*.25,-T*.11),x(vn,_(127),216,124,13,187,14,6,.035,T*.25,-T*.11);for(let M of[0,1])x(Ot,_(120+M*16),150+M*135,119+M*8,31,52,38,6,.035,T*.25,-T*.11);d(Ie,T,80,378,154,[[-72,46],[99,49],[89,-5],[53,-41],[-54,-52],[-75,-41]],55,4,.13,.2);let A=[[-66,30],[-27,37],[34,75],[90,57],[107,6],[89,-44],[18,-61],[-73,-45]];d(oe,T,95,479,159,A,61,6,.12,.32),d(Tr,T,95,481,169,A,34,4,.12,.32),d($e,T,91,525,170,[[-48,-3],[31,43],[85,27],[99,0],[22,14],[-30,-14]],12,2,.12,.32),x(Ot,_(96),449,173,110,11,8,2,0,T*.32,-T*.043),S(_(45),467,190),S(_(178),489,142),x(Ot,_(151),561,79,56,41,142,8,-.38,0,T*.08),x(ne,_(149),560,134,48,45,38,6,-.34);for(let M=0;M<3;M++)x(oe,_(149),571-M*9,155-M*3,34,5,5);x(jt,_(130),419,-168,59,231,51,9),x(ne,_(130),419,-194,45,117,13,5),x(Ot,_(178),33,-11,75,129,201,22),x(Ie,_(169),42,85,75,109,62,11,0,T*.39,-.06*T),x(jt,_(169),59,116,48,15,7,3,0,T*.39),x(jt,_(199),36,11,67,118,124,12),x(Ie,_(229),42,11,32,104,116,7),x($e,_(231),68,11,37,43,122,5);for(let M of[-19,41])x(Ot,_(249),53,M,14,65,21,3)}x(Ot,0,441,184,47,114,22,7),x(oe,0,458,198,28,54,10,3);for(let T=0;T<3;T++)x(Wi,0,470-T*12,204,15,4,3);x(ne,0,368,172,78,38,15,5),x(oe,0,368,181,64,22,6);for(let T=0;T<6;T++)x(vn,-24+T*10,368,186,3,16,6);for(let T=0;T<3;T++)x(T===0?wr:Ot,-81-T*16,482,176-T*5,10,36,4,1,.1,-.32,-.35);x(ne,103,482,170,102,39,10,3,.12,.32),x(jt,103,482,176,92,32,6,2,.12,.32);for(let T=0;T<11;T++)x(Od,75+T*6,486,189-T*2,1+T*5%3,11,3,0,.12,.32);x(Ie,103,474,182,62,3,3,0,.12,.32);for(let T of Po){for(let _=0;_<2;_++)x(Ot,T*93,370+_*21,159,75,7,5,1,.13,T*.2,T*.06);S(T*64,405,162,4)}x(jt,0,8,0,356,135,222,41),x(Ot,0,-37,43,191,133,151,39),x(oe,0,49,9,375,84,255,28);for(let T=-1;T<=1;T+=2)x(ne,T*91,50,133,64,65,29,7),x(jt,T*91,50,152,40,36,13,4);return x(vn,0,49,141,98,61,36,7),x(Ot,0,49,161,75,43,11,3),x(wr,0,49,167,37,9,3),y()}function u(f,m,x){let g=l(f,"\u80A9\u7532",x),d=l(f,"\u524D\u81C2",x),E=l(f,"\u62F3\u94E0",x),S=y=>y*m;{let{box:y,rod:T,pod:_,hub:A}=g;_(jt,0,9,0,94,105,98),T(Ot,0,181,0,78,246,"y",18,59),_(Ot,0,170,-21,81,104,75),T(jt,0,222,0,77,31,"y",16,72);for(let b=0;b<3;b++)T(ne,0,242+b*14,0,66-b*3,8,"y",16);for(let b of[-1,1])y(Ie,0,168,b*55,102,98,57,15,-.11*b),y(Ot,0,157,b*83,62,47,15,4),y(oe,0,153,b*91,43,9,5);T(Do,S(60),229,0,11,152),T(Ot,S(60),183,0,20,90),y($e,S(46),14,0,146,170,208,37,0,0,.14*m),y(Tr,S(45),-19,0,162,94,217,27,0,0,.19*m),y(Ie,S(66),96,0,102,37,162,12,0,0,.19*m),y(jt,S(74),118,0,71,16,136,6);let M=m>0?wr:Ot;y(M,S(48),31,0,167,43,221,17,0,0,.13*m),y(M,S(53),62,0,156,10,208,4,0,0,.13*m),A(S(126),11,0,m,58);for(let b of[-1,1]){y(Ot,S(49),-17,b*110,60,22,10,4),y(oe,S(49),-17,b*115,41,10,5);for(let w=0;w<3;w++)y(Od,S(33+w*14),29,b*111,7,23,4,0,0,0,-m*.2)}if(_(jt,0,325,0,64,68,61),A(S(58),325,0,m,52),x){y(Ot,S(48),-110,13,170,121,222,23,0,0,m*.14),y(ne,S(50),-169,19,161,55,216,16);for(let b=0;b<5;b++)y(Wi,S(48),-157+b*16,-101,107,6,9)}}{let{box:y,rod:T,pod:_,hub:A}=d;T(jt,0,167,0,62,293,"y",16,54),T(ne,0,79,0,78,44,"y",16,82),T($e,0,149,0,86,125,"y",16,72);for(let M of[-1,1]){y(Ot,0,145,67*M,103,166,43,12,-.07*M),y(Tr,0,140,84*M,97,128,24,9,-.08*M),y(ne,0,122,95*M,66,54,10,5,-.08*M);for(let b=0;b<4;b++)y(oe,0,104+b*11,(102-b)*M,45,5,4);y(Ie,S(61),148,M*43,46,124,39,9,-.08*M,.49*m*M)}y(Ot,S(67),132,0,54,166,106,14),y(jt,S(91),136,0,15,123,66,6);for(let M=-1;M<=1;M++)T(Do,S(96),169,M*20,6,128),T(vn,S(95),107,M*20,9,70);for(let M=0;M<3;M++)T(M===1?vn:Ot,0,225+M*13,0,79-M*3,12,"y",18);T(jt,0,272,0,64,39,"y",16),A(S(75),62,0,m,32),_(Ot,0,321,0,61,64,67)}{let{box:y,rod:T,hub:_,bolt:A}=E;y(jt,0,-9,-5,154,127,116,26),y(Ie,0,38,-8,156,57,111,19,.14),y(Ot,0,64,-15,105,15,68,7,.14);for(let M=0;M<4;M++){let b=S([-59,-19,20,56][M]),w=[27,30,23,13][M],R=[57,62,56,47][M],B=[38,39,36,33][M],U=m*(1.4-M)*.08;y(Ot,b,w-9,R-2,B,89,61,9,.15,0,U),y($e,b,w+12,R+8,B-2,63,53,10,.17,0,U),y(vn,b,w+10,R+34,B-7,37,10,4,.17,0,U),A(b,w+12,R+39,5),y(oe,b,w-29,R+14,B-4,10,38,4),y(ne,b*.95,w-52,R+7,B-2,39,44,7,-.21,0,U),y(Ot,b*.92,w-73,R-11,B-3,35,48,8,-.52,0,U),y(jt,b*.88,w-70,R-41,B-5,34,41,8)}if(y(Ot,S(-74),-18,13,56,63,94,17,.42,m*-.17,.04*m),y($e,S(-93),-25,24,29,53,77,11,.48,m*-.12,-.18*m),y(Ot,S(-53),-46,49,89,43,57,12,.32,m*.16,-.28*m),y(Ie,S(-54),-55,56,73,37,48,8,.35,m*.16,-.28*m),_(S(74),3,-9,m,34),y(ne,0,-18,-56,122,77,45,11,.47),x)for(let M=0;M<3;M++)y(Wi,S(-41+M*39),12,81,4,41,6);else T(Ot,S(24),42,-40,15,19)}return{s:m,up:g.end(),low:d.end(),hand:E.end()}}function p(f,m){let x=l(f,"\u9ACB\u94F0\u94FE"),g=l(f,"\u80EB\u7532"),d=l(f,"\u62A4\u819D"),E=l(f,"\u6218\u672F\u9774"),S=y=>y*m;{let{pod:y,rod:T,box:_,hub:A}=x;y(jt,0,21,0,98,104,102),T(Ot,0,208,0,105,351,"y",18,74);for(let M=0;M<5;M++)T(jt,0,52+M*21,0,109-M*2,13,"y",16);_(ne,0,206,-65,149,216,83,27,.075),_(Ie,0,212,-98,129,160,29,13,.075),_(Ot,0,166,-115,85,32,12,5,.075);for(let M=0;M<4;M++)_(ne,0,219+M*13,-115+M,70,6,9,1,.075);_(oe,S(79),217,6,64,228,133,18),_($e,S(106),213,2,43,216,122,16),_(ne,S(127),211,0,19,171,86,7);for(let M=0;M<5;M++)_(jt,S(136),162+M*15,0,7,8,64,1);_(Ot,0,168,62,125,236,64,19,-.09);for(let M=0;M<3;M++)T(M===1?ne:jt,0,321+M*20,0,101-M*5,19,"y",16);T(Do,S(68),385,0,13,127),T(ne,S(66),361,0,21,68),y(Ot,0,447,0,77,86,73),A(S(73),454,0,m,57)}{let{rod:y,box:T,pod:_,hub:A}=g;y(jt,0,208,0,76,377,"y",16,53),_(ne,0,158,43,74,130,68),T(Ot,0,211,-61,124,260,64,17,.08),T($e,0,200,-85,111,232,34,12,.08),T(Ie,0,198,-101,75,198,16,7,.08),T(Ot,0,197,-108,24,142,11,4,.08);for(let M=0;M<3;M++)T(ne,0,129+M*12,-122+M,53,6,7);T(ne,S(72),177,1,55,213,101,12);for(let M of[-24,24])y(Do,S(67),302,M,11,164),y(Ot,S(68),218,M,17,112);y(jt,0,321,0,83,28,"y",16);for(let M=0;M<4;M++)y(M===1?vn:Ot,0,343+M*18,0,78-M*4,11,"y",16);_(jt,0,439,0,61,63,61),A(S(60),408,0,m,42)}{let{box:y,plate:T,bolt:_}=d;y(jt,0,0,45,168,165,86,33),T(Tr,1,0,0,115,[[-68,47],[-43,75],[43,75],[68,47],[58,-38],[31,-69],[-31,-69],[-58,-38]],39,5),T(ne,1,0,0,124,[[-49,29],[-33,48],[33,48],[49,29],[34,-16],[17,-27],[-17,-27],[-34,-16]],11,3);for(let M of[-43,43])_(M,-30,116,6);y(oe,0,21,127,64,13,12,3),y(Ie,0,18,134,39,6,5)}{let{box:y,rod:T}=E;y(jt,0,-87,63,157,48,304,16),y(Ot,0,-66,66,159,27,304,9);for(let _=0;_<8;_++)y(oe,0,-110,-65+_*37,155,28,26,4);y(jt,0,-17,9,146,158,166,24,.03),y(Ot,0,-29,115,149,92,181,27,.16),y(ne,0,-29,165,155,75,108,19,.16),y(jt,0,-44,214,129,36,18,6,.16),y(Ie,0,-5,-59,148,97,69,13),T(Ot,0,46,-7,79,37,"y",16);for(let _=0;_<4;_++)y(_===3?Ie:jt,0,3+_*13,125-_*14,122,19,24,5,.56);for(let _ of[-1,1])y(Ot,_*72,-11,94,15,34,81,4,.46),y(ne,_*78,-2,93,15,19,53,4,.46),y(oe,_*84,-2,93,6,11,45,2,.46)}return{s:m,up:x.end(),low:g.end(),knee:d.end(),boot:E.end()}}return{helmet:c,torso:h,arm:u,leg:p}}var Bh,jt,oe,Ot,ne,vn,Do,Ie,$e,Od,Tr,wr,Oh,Wi,zd,Po,kd,I_,Gd=ai(()=>{Je();qc();Bh=Math.PI*2,jt=1514268,oe=592908,Ot=3159606,ne=5462359,vn=7961977,Do=11777712,Ie=7828066,$e=11182474,Od=13945782,Tr=12892836,wr=14894104,Oh=1383972,Wi=16723459,zd=16756584,Po=[-1,1],kd=k;I_=new Map([[oe,[.82,.05]],[jt,[.75,.09]],[Ot,[.55,.46]],[vn,[.41,.7]],[Do,[.28,.8]],[ne,[.47,.65]],[Oh,[.135,.76]]])});function kh(i){let t=i.attack,e=t?.t||0,n=t?.wind||1,s=t?.kind==="heavy",r=s?.145:.084,o=s?.305:.18,a=!t||t.kind==="big"?0:e<n?Ai(1-(n-e)/r)**1.55:Ai(1-(e-n)/o)**.72;return{walk:i.walk,side:i.side,guard:i.guard,level:t?.level??"mid",heavy:!!s,wind:t?Math.sin(Math.PI*.5*Ai(e/(n-r)))*Ai((n-e)/r):0,strike:a,hit:i.hit,ko:i.ko,spirit:i.spirit,barrage:i.barrage,lean:i.lean}}var Ai,Hd,zh,Vh=ai(()=>{Ai=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Hd=(i,t,e)=>i+(t-i)*e,zh={high:1.55,mid:1.01,low:.41}});function jc(){let i=k,t=new ae;t.name="\u70EC\u536B";let{sin:e,sqrt:n,min:s,max:r,PI:o}=Math,a=[-1,1];function l(F,G){let z=new ae;return z.name=G,F.add(z),z}let c=l(t,"\u652F\u6491"),h=Vd();function u(F,G){let z=l(F,G?"\u5171\u632F\u6295\u5F71":"\u672C\u4F53"),Z=h.torso(z,G),H=h.helmet(z,G),tt=a.map(Y=>h.arm(z,Y,G));return{spin:z,body:Z,head:H,arms:tt}}let p=u(c,!1),f=a.map(F=>h.leg(c,F)),m=u(c,!0),x=new i,g=new i,d=new le,E=new i,S=new i,y=new i,T=new i,_=new i,A=new i,M=new i;function b(F,G,z,Z){M.subVectors(z,G),F.position.copy(G),F.scale.y=M.length()/Z,M.normalize(),x.set(1,0,0).addScaledVector(M,-M.x).normalize(),g.crossVectors(x,M),F.quaternion.setFromRotationMatrix(d.makeBasis(x,M,g))}function w(F,G,z,Z,H,tt){_.subVectors(z,G);let Y=r(.001,_.length());_.divideScalar(Y);let K=(H*H-tt*tt+Y*Y)/(2*Y);A.copy(Z).addScaledVector(_,-Z.dot(_)).normalize(),T.copy(G).addScaledVector(_,K).addScaledVector(A,n(r(.001,H*H-K*K))),b(F.up,G,T,H),b(F.low,T,z,tt)}function R(F,G,z,Z,H){let{head:tt,body:Y}=F;tt.position.set(0,.761,.052).applyEuler(Y.rotation).add(Y.position),tt.rotation.set(G,z,Z+H)}function B(F,G,z,Z,H,tt,Y,K,ft=0,bt=1/0){let{s:ut,hand:W}=G,j=F.body;E.set(ut*.258,.558,.003).applyEuler(j.rotation).add(j.position);let Q=K?.45:.208,dt=K?.526:.587;S.set(ut*(Q-.092*Z+.129*H)-.017,dt-.036*ut+.072*Z-.106*H,(K?.307:.387)-.073*ut-.144*H-.108*Z),S.add(j.position),S.x+=.048*e(j.rotation.y),S.x+=(ut*(K?.15:.04)-S.x)*z+ut*.2*tt;let Ct=K?(zh.mid-F.spin.position.y)/F.spin.scale.y:zh[Y];S.y+=(Ct-S.y)*z-.145*tt;let St=K?1.17:n(r(.01,.655**2-(S.x-E.x)**2-(S.y-E.y)**2));S.z+=(E.z+St-S.z)*z-.21*tt,S.z=s(S.z,bt),ft&&(S.x+=(ut*.614-S.x)*ft,S.y+=(.934-.055*ut-S.y)*ft,S.z+=(.076-S.z)*ft),y.set(ut*(.55+H*.7),-1,-.38),w(G,E,S,y,.325,.335),W.position.copy(S),W.rotation.set(.3*(1-z)-z*.11,-ut*.275*(1-z),ut*(.22+.58*Z-.47*z))}function U(F,G){let{walk:z=0,strike:Z=0,side:H=1,heavy:tt=!1,level:Y="mid",wind:K=0,guard:ft=0,hit:bt=0,spirit:ut=0,barrage:W=0,ko:j=0,distance:Q=1/0}=G,dt=F,Ct=e(dt*3.1),St=e(dt*10),kt=Y==="low"?.3*K+.36*Z:0,Yt=.914+.012*Ct-.05*K-.034*Z-.045*ft+.033*St*St*z-.096*bt-kt,O=H*(K*.125-Z*.128)+.036*St*z,ht=Z*(tt?.256:.155)-bt*.126-K*.059,ct=p.body;c.rotation.x=-1.52*j,c.position.set(0,(.263*(1-j)+.127)*e(1.52*j),j*.282),ct.position.set(O*.53,Yt,ht*.52),ct.rotation.order="YXZ",ct.rotation.set(.13+.02*Ct+Z*.12+K*.119+ft*.082-.51*bt+1.32*kt,.313*(1-Z)-H*(Z*(tt?.86:.691)-K*.457)+St*.094*z,-.025-O*.74+.198*bt*H),R(p,-.055+.013*Ct-.359*bt,.054+ct.rotation.y*.11,-.03,.22*bt*H);for(let rt of f){let{s:mt,boot:gt,knee:vt}=rt,zt=e(dt*10+o*.5)*mt*z,Bt=.105*r(0,mt*St)*z;E.set(.121*mt+O*.33,Yt-.022,ht*.354-.023*mt),S.set(mt*.306,.124+Bt,-mt*.263*(1-j)+zt*.165),y.set(.34*mt,0,1),w(rt,E,S,y,.454,.458),vt.position.copy(T),vt.rotation.y=mt*.23,gt.position.copy(S),gt.rotation.set(-Bt*2.7,mt>0?.69:-.09,0)}for(let rt of p.arms)B(p,rt,rt.s===H?Z:0,ft,rt.s===H?K:0,bt,Y,!1,j,r(.55,Q-.5));let ot=r(0,s(1,ut*(1-j)));if(m.spin.visible=ot>.01,m.spin.visible){let rt=e(dt*2.31),mt=e(dt*30);m.spin.scale.setScalar(1.55*(.19+.81*ot)),m.spin.position.set(.13*rt,1.426+.07*e(dt*4.12)-.065*W-.36*(1-ot),-.47+.19*W),m.body.position.set(0,0,0),m.body.rotation.set(.132+W*.142,.105*rt+.304*W*mt,-.069*rt),R(m,.273,0,-.041*rt,0);let gt=r(.49,(Q-.93-m.spin.position.z)/m.spin.scale.z);for(let vt of m.arms){let zt=W*(.5-vt.s*.5*mt)**2;B(m,vt,zt,.08,(1-zt)*.226,bt*.27,"mid",!0,0,gt)}}}return U(0,{}),{root:t,pose:U}}var Gh=ai(()=>{Je();Gd();Vh()});var D_={};function Yi(i){qi=Math.min(8.75,Math.max(1.85,i)),Xh=qi<=5.85?1.72-.74*(qi-1.85)/4:.98+.53*(qi-5.85)/2.9}function Zd(i){if(requestAnimationFrame(Zd),i-Hh<25)return;let t=Math.min(.07,(i-Hh)/1e3);Hh=i,qd+=t,Ar&&(tl+=t*.64),Uo=Math.max(0,Uo-t);let e=1-Uo;Wh.pose(qd,{spirit:ws?1:0,strike:e<.34?0:Math.max(0,1-Math.abs(e-.49)/(e<.49?.15:.37)),wind:e<.36?Math.sin(e/.36*Math.PI):0,side:-1,level:"high"}),Wh.root.rotation.y=tl;let n=qi*Math.max(1,(qi<3?.95:.78)/Er.aspect);Er.position.set(0,Xh+Math.sin(No)*n,Math.cos(No)*n),Er.lookAt(0,Xh,0),Qc.render(el,Er)}var el,Er,Wh,ri,Qc,Yd,tl,No,qi,Xh,qh,Yh,Ar,Zh,Uo,qd,Hh,Pn,ws,Jd=ai(()=>{Rh();Je();Gh();el=new vi,Er=new Re(22,1,.01,60),Wh=jc();el.add(Wh.root);yr(el);Xc([el],!1);ri=document.querySelector("canvas"),Qc=new dr({canvas:ri,antialias:!0,alpha:!0});Wc(Qc,!1);Yd=()=>{let i=ri.clientWidth,t=ri.clientHeight;Er.aspect=i/t,Er.updateProjectionMatrix(),Qc.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(235e4/(i*t)))),Qc.setSize(i,t,!1)};addEventListener("resize",Yd);Yd();tl=-.5,No=.025,qi=2.2,Xh=1.36,qh=0,Yh=0,Ar=!1,Zh=!1,Uo=0,qd=0,Hh=0,Pn=i=>document.querySelector("#"+i);ws=!1;Pn("spirit").onclick=()=>{ws=!ws,Pn("spirit").setAttribute("aria-pressed",ws),Yi(ws?8.75:5.85)};ri.onpointerdown=i=>{Zh=!0,qh=i.clientX,Yh=i.clientY,ri.setPointerCapture(i.pointerId),Ar=!1,Pn("turn").setAttribute("aria-pressed","false")};ri.onpointermove=i=>{Zh&&(tl+=(i.clientX-qh)*.011,No=Math.min(.38,Math.max(-.33,No+(i.clientY-Yh)*.005)),qh=i.clientX,Yh=i.clientY)};ri.onlostpointercapture=ri.onpointercancel=ri.onpointerup=()=>Zh=!1;ri.onwheel=i=>{i.preventDefault(),Yi(qi*Math.exp(i.deltaY*.0011))};Pn("face").onclick=()=>Yi(1.86);Pn("bust").onclick=()=>Yi(3.4);Pn("full").onclick=()=>Yi(ws?8.75:5.85);Pn("turn").onclick=()=>{Ar=!Ar,Pn("turn").setAttribute("aria-pressed",Ar)};Pn("punch").onclick=()=>{Uo=1,qi<2.8&&Yi(3.65)};Pn("home").onclick=()=>{Uo=0,ws=!1,Pn("spirit").setAttribute("aria-pressed","false"),Yi(4.65),tl=-.5,No=.025,Ar=!1,Pn("turn").setAttribute("aria-pressed","false")};Yi(4.65);requestAnimationFrame(Zd)});var U_={};rp(U_,{makeWorld:()=>Xd,previewModel:()=>L_});Je();Je();function _s(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new se,c=0;for(let h=0;h<i.length;++h){let u=i[h],p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ed(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][p]);let m=ed(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function ed(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new fe(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let p=0,f=h.count;p<f;p++)for(let m=0;m<e;m++){let x=h.getComponent(p,m);a.setComponent(p+u,m,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var{PI:gn,sin:He,cos:gr,min:Vc,max:Xx,abs:xr}=Math,vs=2*gn,_r=k,qx=new _r(0,0,1),Yx=new _r(0,1,0),En=1119768,mr=2238761,ei=4476497,ni=9016464;var Ah=15130057,nd=10655613,ys=16757282,Zx=15748124,Gc=16724497,Eo={transparent:!0,depthWrite:!1,toneMapped:!1},Hc={...Eo,blending:mn};function tn(i,t,e=0,n=0,s=0){return i.add(t),t.position.set(e,n,s),t}function rd(i,t){let e=new Uint8ClampedArray(i*i*4);for(let s=0;s<i*i;s++)t(e,4*s,s%i,s/i|0);let n=new Qe(new Uint8Array(e.buffer),i,i);return n.wrapS=n.wrapT=Fe,n.magFilter=Ee,n.minFilter=Ye,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Jx(){let i=32786,t=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,e=rd(256,(m,x,g,d)=>{let E=199+48*t()+12*He((g+3*d)*vs/256)+6*gr(d*vs/16)-(t()<.034?t()*145:0);m[x]=m[x+1]=m[x+2]=E,m[x+3]=255});for(let m=0;m<306;m++){let x=t()*vs,g=t()*256,d=t()*256,E=2+t()**5*49;for(let S=0;S<E;S++){let y=4*((g+gr(x)*S&255)+256*(d+He(x)*S&255));t()<.74&&e.image.data.fill(55+t()*84,y,y+3)}}let n=new Pe({map:e,bumpMap:e,bumpScale:68e-5,metalness:.44,roughness:.5,vertexColors:!0}),s=[],r=new Nt;function o(m,x,g=0,d=0,E=0,S=0,y=0,T=0){x.index&&(x=x.toNonIndexed());let{position:_,normal:A,uv:M}=x.attributes,b=new Float32Array(_.count*3);r.setHex(m);for(let w=0;w<_.count;w++){let R=xr(A.getX(w)),B=xr(A.getY(w)),U=xr(A.getZ(w)),F=m===En||m===mr?0:(1-Xx(R,B,U))*(.08+.22*t());b.set([r.r+F,r.g+F,r.b+F],3*w),M.setXY(w,((R>B&&R>U?_.getZ(w):_.getX(w))+g)/193,((B>R&&B>U?_.getZ(w):_.getY(w))+d)/193)}x.setAttribute("color",new fe(b,3)),x.rotateX(S).rotateY(y).rotateZ(T).translate(g,d,E),s.push(x)}function a(m,x,g,d,E,S,y,...T){o(m,new Oe(E,S,y),x,g,d,...T)}function l(m,x,g,d,E,S,y=3,...T){let _=new $n(E.map(([M,b])=>new yt(M,b))),A=new bi(_,{depth:S,bevelThickness:y,bevelSize:y,bevelSegments:1});o(m,A.translate(0,0,-S-y),x,g,d,...T)}function c(m,x,g,d,E,S,y=16){o(m,new ze(E,E,S,y),x,g,d,gn/2)}function h(){let m=_s(s).scale(.001,.001,.001);return s.length=0,m}for(let m=0;m<7;m++){let x=vs*m/7;o(ei,new Oe(31,5,96).rotateZ(.23).translate(0,0,68).rotateY(x)),o(ys,new Oe(31,6,9).rotateZ(.23).translate(0,0,108).rotateY(x))}let u=h(),p=[[-79,-125],[-155,-42],[-155,48],[-99,119],[99,119],[155,48],[155,-42],[79,-125]];l(mr,0,0,128,p,336,9),l(ei,0,0,162,p,98,6),l(En,0,0,177,[[-71,-112],[-137,-31],[-129,64],[129,64],[137,-31],[71,-112]],37),l(Ah,0,0,190,[[-165,66],[-107,140],[107,140],[165,66],[104,59],[69,82],[-69,82],[-104,59]],214,6,-.04),a(nd,0,124,-123,197,17,173);for(let m=0;m<6;m++)a(ei,0,136,-61-m*24,126,12,15,-.23);a(En,0,112,190,90,25,11);for(let m=-1;m<=1;m++)a(ni,23*m,112,197,13,16,5);for(let[m,x,g,d]of[[mr,179,93,26],[ni,196,86,19],[ei,210,82,16],[En,221,77,9],[Zx,227,69,7],[En,232,61,7],[ni,237,53,6],[mr,242,48,5]])c(m,0,0,x,g,d,24);for(let m=0;m<12;m++){let x=vs*m/12;a(m%3?ni:ys,72*He(x),72*gr(x),224,10,9,7,0,0,-x)}l(ei,0,-137,137,[[-79,21],[79,21],[66,-46],[32,-72],[-32,-72],[-66,-46]],190,5),a(En,0,-167,139,92,46,6);for(let m=0;m<3;m++)a(ni,0,-151-m*15,146,78-6*m,6,11,.16);for(let m of[-1,1]){let d=function(E,S){let y=S.map(([T,_])=>new yt(T,_));o(E,new uo(y,28),g,49,-54)};l(Ah,0,0,201,[[91,49],[143,44],[161,20],[154,-44],[85,-119],[59,-95],[95,-39]].map(([E,S])=>[E*m,S]),53,4),c(En,125*m,18,202,13,4,8),c(ni,125*m,18,206,8,7,6),a(ys,113*m,-62,204,36,32,5,0,0,-m*.75);for(let E=0;E<2;E++)a(mr,(106+E*12)*m,-62,207,5,28,2,0,0,-m*.43);l(ei,119*m+12,78,-119,[[-15,-72],[156,-72],[175,194],[105,194],[-14,46]],19,3,0,gn/2,-m*.39),a(ys,189*m,249,-257,32,31,78,0,0,-m*.39),a(En,165*m,194,-236,30,11,91,0,0,-m*.39),a(ni,107*m,-167,-14,22,121,22,0,0,-m*.43),a(ei,85*m,-170,-95,27,105,24,-.31),a(mr,84*m,-226,-7,42,28,212),a(ys,84*m,-226,78,43,29,17),a(ni,m*175,39,-54,126,54,104,0,0,m*.14),a(nd,m*155,-12,-6,26,89,305);for(let E=0;E<5;E++)a(En,168*m,-23,109-21*E,5,39,12,-.34);for(let[E,S,y]of[[En,36,26],[ni,28,32],[ei,18,35]])o(E,new ze(S,S,y,12),161*m,-7,-124,0,0,gn/2);let g=318*m;d(ei,[[138,-59],[150,-37],[150,33],[143,52],[121,52],[118,41],[118,-53],[138,-59]]),d(Ah,[[151,-13],[152,29],[145,51],[130,55],[120,50]]),d(ys,[[146,-49],[152,-33],[152,-24]]),o(En,new ze(33,36,108,12),g,49,-54),o(ni,new ze(24,22,115,8),g,49,-54);for(let E=0;E<3;E++)a(ei,g,12,-54,251,10,9,0,E*gn/3);a(En,g,53,97,81,39,13);for(let E=-1;E<2;E++)a(ys,g+21*E,53,105,11,30,4,0,0,-.32)}return{hull:h(),impeller:u,enamel:n}}function od(i,t){let e=t?54:32,n=tn(i,new ss(new rs(.5,1,5),new Qt(Hc),e));n.frustumCulled=!1;let s=new Te,r=new _r,o=[];for(let a=0;a<e;a++){let l=2.4*a,c=.43+.53*xr(He(72*a));o.push(new _r(c*gr(l),t?1.6+1.6*He(a*31):.36+1.08*He(a*13),c*He(l))),n.setColorAt(a,new Nt(a%4?16744484:16775375))}return a=>{if(n.visible=a>0,!n.visible)return;let l=1-a;n.material.opacity=Vc(1,a*3);for(let c=0;c<e;c++){let h=o[c];s.position.copy(h).multiplyScalar(l),t&&(s.position.x+=h.x*.7,s.position.z+=h.z*.7),s.position.y-=(t?.24:.87)*l*l,r.copy(h),r.y-=(t?.48:1.74)*l,s.quaternion.setFromUnitVectors(Yx,r.normalize().negate());let u=(t?.036:.021)*a;s.scale.set(u,u*(3+7*xr(He(c))),u),s.updateMatrix(),n.setMatrixAt(c,s.matrix)}n.instanceMatrix.needsUpdate=!0}}function id(i,t,e,n){let s=tn(i,new ae);s.name="\u5DE1\u98DE\u65E0\u4EBA\u673A";let r=tn(s,new Wt(t.hull,t.enamel.clone()));r.castShadow=r.receiveShadow=!0;let o=[-1,1].map(g=>tn(r,new Wt(t.impeller,t.enamel),g*.318,.049,-.054)),a=tn(r,new Wt(new Fi(.044,24),new Qt({toneMapped:!1})),0,0,.246);tn(a,new Wt(new Fi(.023,20),new Qt({color:16770735,toneMapped:!1})),0,0,.002);let l=tn(s,new Mi(new Jn({...Hc,map:e}))),c=tn(s,new Wt(new ke(1.47,1.08),new Qt({...Eo,map:e,color:1051659,opacity:.56})));c.rotation.x=-gn/2;let h=od(s,!1),u=new ze(1,1,1,6).rotateX(gn/2),p=tn(s,new Wt(u,new Qt(Eo))),f=tn(p,new Wt(u,new Qt({...Hc,color:Gc,opacity:.24})));f.scale.set(3.2,3.2,1);let m=new _r,x=new _r;return(g,d)=>{if(s.visible=!!g&&g.death<1,!s.visible)return;s.position.copy(g);let E=g.hp<=0||g.death>0,S=d*3.1+n*gn;if(r.visible=c.visible=!E,h(E?1-g.death:0),E){p.visible=!1,l.position.set(0,0,0),l.material.color.setHex(16746023),l.material.opacity=(1-g.death)**5,l.scale.setScalar(1.4+3*g.death);return}let y=g.bolt||g.lock,T=g.lock?.progress??0,_=g.bolt?.life??0,A=.12+.03*He(S);if(y&&(m.subVectors(y,g),A=Vc(.68,Math.atan2(-m.y,Math.hypot(m.x,m.z)))),r.rotation.set(A-.24*g.hit-_*.12,g.yaw,.07*He(S*.74)+.31*g.hit,"YXZ"),r.material.emissive.setRGB(.75*g.hit,.11*g.hit,.025*g.hit),o[0].rotation.y=d*53,o[1].rotation.y=-d*53,c.position.y=.008-g.y,c.rotation.z=g.yaw,a.material.color.setRGB(1,.044+.66*T**3+.7*_,.004+.32*_),x.set(0,0,.258).applyQuaternion(r.quaternion),l.position.copy(x),l.scale.setScalar(.36+.24*T+.66*_),l.material.color.setHex(_?16751938:Gc),l.material.opacity=.58+.33*T+.42*_+.07*He(S*11),p.visible=!!y,!y)return;m.subVectors(y,g).sub(x);let M=_?.01+.012*_:.003+.003*T,b=m.length(),w=_?Vc(b,.53+_*1.17):b;m.normalize(),p.position.copy(x).addScaledVector(m,_?w*.5+(b-w)*(1-_**2):b*.5),p.quaternion.setFromUnitVectors(qx,m),p.scale.set(M,M,w),p.material.color.setHex(_?16771774:Gc),p.material.opacity=_?Vc(1,3*_):.57+.43*T,f.material.opacity=.32*p.material.opacity}}function Ch(i){let t=[],e=[],n=[],s=new Nt;function r(a,l,c,h,u,p=1,f=p){let m=t.length/3;t.push(...a,...l,...c,...h),s.setHex(u);for(let x of[p,p,f,f])e.push(s.r,s.g,s.b,x);n.push(m,m+1,m+2,m,m+2,m+3)}function o(){let a=new se;a.setAttribute("position",new qt(t,3)),a.setAttribute("color",new qt(e,4)),a.setIndex(n);let l=new Qt({...Eo,side:Ge,vertexColors:!0});return l.forceSinglePass=!0,tn(i,new Wt(a,l))}return{quad:r,finish:o}}function $x(i,t){let e=Ch(i),n=Ch(i),s=t?16725009:2225407,r=t?16761928:15532031,o=(a,l,c=0)=>[He(a)*l,c,-gr(a)*l];for(let a=0;a<144;a++){let l=vs*a/144,c=vs*(a+1)/144,h=(u,p,f,m,x=m)=>e.quad(o(l,u),o(c,u),o(c,p),o(l,p),f,m,x);if(h(0,.84,s,.06,.12),h(.84,.966,s,.12,.47),h(.966,1,s,.98),h(1,1.046,s,.49,0),a%12<9&&h(.847,.86,r,.87),a%3===0&&h(a%12?.89:.871,.933,r,.95),n.quad(o(l,1),o(c,1),o(c,1,.46),o(l,1,.46),s,.34,0),a%6===0){let u=a%18?.58:1.52;n.quad(o(l-.013,1),o(l+.013,1),o(l+.004,1,u),o(l-.004,1,u),s,.97,0),n.quad(o(l-.004,1),o(l+.004,1),o(l+.004,1,u*.5),o(l-.004,1,u*.5),r,.97,.12)}if(a%36===0)if(t)e.quad(o(l-.025,.79),o(l+.025,.79),o(l+.046,.24),o(l-.046,.24),r);else for(let u of[-1,1])e.quad(o(l,.61),o(l+u*.142,.729),o(l+u*.14,.796),o(l,.674),r)}return[e.finish(),n.finish()]}function sd(i,t,e){let n=tn(i,new ae);n.name=t?"\u6253\u51FB\u9884\u8B66":"\u5360\u9886\u533A";let[s,r]=$x(n,t),o=(u,p,f)=>{let m=new fo(u,p,144,1,gn/2).rotateY(gn).rotateX(-gn/2);return tn(n,new Wt(m,new Qt({...Eo,color:f,side:Ge})),0,.003,0)},a=o(t?0:.747,t?1:.829,t?Gc:16777215),l=o(.962,1,t?16759873:7208447);s.renderOrder=1,a.renderOrder=2,l.renderOrder=3;let c=t?od(n,!0):null,h=t?tn(n,new Mi(new Jn({...Hc,color:16738851,map:e})),0,.24,0):null;return(u,p)=>{if(n.visible=!!u,!u)return;let f=u.progress,m=u.blast||0;n.position.set(u.x,.011,u.z),n.scale.set(u.r,1,u.r);let x=.5+.5*He(p*(t?16:4));if(r.material.opacity=t?.78+.22*x:u.inside?.57:.81+.19*x,r.scale.y=t?.85+f*.37+m*4:.82+.15*x,s.material.opacity=t?.83+.17*x:1,t)a.scale.setScalar(f),a.material.opacity=.27+.16*f+.22*x,l.scale.setScalar(f),l.material.opacity=.9,h.material.opacity=m**2,h.scale.set(3.5,4,1),c(m);else{a.geometry.setDrawRange(0,6*Math.round(f*144));let g=p*.59%1;l.scale.setScalar(.23+.74*g),l.material.opacity=(1-g)*.66}}}function Kx(i){let t=Ch(i);function e(s,r,o,a,l,c){let h=(u,p)=>[s+He(u)*p,r+gr(u)*p,.36-.56*(s+He(u)*p)**2];for(let u=0;u<6;u++){let p=u*gn/3,f=(u+1)*gn/3;t.quad(h(p,o),h(f,o),h(f,o-a),h(p,o-a),l,c)}}for(let s=-2;s<=2;s++){let r=4-xr(s);for(let o=0;o<=r;o++){let a=(o-r/2)*.131,l=s*.114;e(a,l,.073,.073,3259391,.16),e(a,l,.074,.005,9043967,.64)}}let n=t.finish();return(s,r)=>{let o=(s.shieldEffect||0)/.46;n.visible=!!s.shield||o>0,n.visible&&(n.position.set(s.e.x,1.22+.012*He(r*3),s.e.z),n.rotation.y=s.foeYaw,n.scale.setScalar(s.shield?1:1+.45*(1-o)),n.material.opacity=s.shield?.67+.13*He(r*6)+.19*(s.e.hit||0):o*o)}}function ad(i){let t=tn(i,new ae),e=rd(64,(c,h,u,p)=>{let f=((u-31.5)**2+(p-31.5)**2)/1024;c[h]=c[h+1]=c[h+2]=255,c[h+3]=255*(.45*Math.exp(-5*f)+.68*Math.exp(-31*f))}),n=Jx(),s=[id(t,n,e,0),id(t,n,e,1)],r=sd(t,!1,e),o=sd(t,!0,e),a=Kx(t);function l(c,h,u){for(let p=0;p<s.length;p++)s[p](c.drones?.[p],h);r(c.zone,h),o(c.hazard,h),a(c,h)}return{root:t,update:l}}Je();Rh();Je();qc();var{sin:We,cos:Mr,abs:vr,PI:Cn}=Math,ee=1053976,ge=2304042,Ue=3159608,Ae=4278603,on=7765888,Qx=12370104,xn=7368281,t_=11247487,ud=14605253,zn=16101670,ii=5329739,Yc=7733233,Ei=[-1,1],Ms=i=>Math.max(0,Math.min(i,1));function Ih(i,t){let e=new Uint8ClampedArray(i*i*4);for(let s=0;s<i*i;s++)t(e,s*4,s%i,s/i|0);let n=new Qe(new Uint8Array(e.buffer),i,i);return n.wrapS=n.wrapT=Fe,n.magFilter=Ee,n.minFilter=Ye,n.generateMipmaps=!0,n.needsUpdate=!0,n}function e_(){let i=30193,t=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,e=Ih(512,(r,o,a,l)=>{let c=Cn/256,u=212+(We((a+l*4)*c)*Mr((a*3-l)*c)+We((l*3-a)*c)*.74)*14+61*(t()-.5)+We(a*c*117)*5-(t()<.025?t()*145:0);r[o]=r[o+1]=r[o+2]=u,r[o+3]=255}),n=e.image.data;for(let r=0;r<800;r++){let o=t()*512,a=t()*512,l=t()*Cn*2,c=2+t()**5*78;for(let h=0;h<c;h++){o+=Mr(l),a+=We(l),l+=(t()-.5)*.24;let u=4*((o&511)+(a&511)*512);t()<.74&&(n.fill(65+t()*105,u,u+3),n.fill(252,u+4,u+7))}}e.anisotropy=4;let s=new Pe({vertexColors:!0,map:e,bumpMap:e,bumpScale:57e-5});return s.onBeforeCompile=r=>{r.vertexShader=`attribute vec2 finish; varying vec2 vFinish;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFinish=finish;`),r.fragmentShader=`varying vec2 vFinish;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vFinish.x+.3*(sampledDiffuseColor.r-.8),.16,.96);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vFinish.y;")},s}var n_=new Map([[ee,[.79,.11]],[ge,[.74,.06]],[ii,[.91,.02]],[Ue,[.55,.44]],[Ae,[.49,.56]],[on,[.41,.7]],[Qx,[.32,.81]]]);function Zc(i,t,e){let n=[],s=[],r=new Nt;function o(f,m,x=0,g=0,d=0,E=0,S=0,y=0){let T=m.index?m.toNonIndexed():m,{position:_,normal:A}=T.attributes,M=new Float32Array(_.count*3),b=new Float32Array(_.count*2),w=new Float32Array(_.count*2),[R,B]=n_.get(f)||[.57,.28];r.setHex(f);let U;for(let F=0;F<_.count;F++){let G=_.getX(F)+x,z=_.getY(F)+g,Z=_.getZ(F)+d,H=vr(A.getX(F)),tt=vr(A.getY(F)),Y=vr(A.getZ(F)),K=1-Math.max(H,tt,Y),ft=B>.18?K*(.16+.15*We(23*G+19*z+31*Z)):0,bt=f===Yc?1:.72+.28*Ms((z+130)/90);if(M[3*F]=r.r*bt+ft,M[3*F+1]=r.g*bt+ft,M[3*F+2]=r.b*bt+ft,b[2*F]=R,b[2*F+1]=B,F%3===0){let j=vr(A.getX(F)+A.getX(F+1)+A.getX(F+2)),Q=vr(A.getY(F)+A.getY(F+1)+A.getY(F+2)),dt=vr(A.getZ(F)+A.getZ(F+1)+A.getZ(F+2));U=j>Q&&j>dt?0:Q>dt?1:2}let ut=U===0?Z:G,W=U===1?Z:z;w[2*F]=(ut+.23*W)/143,w[2*F+1]=(W-.23*ut)/143}T.setAttribute("uv",new fe(w,2)),T.setAttribute("color",new fe(M,3)),T.setAttribute("finish",new fe(b,2)),E&&T.rotateX(E),S&&T.rotateY(S),y&&T.rotateZ(y),T.translate(x,g,d),f===Yc?s.push(T):n.push(T)}function a(f,m,x,g,d,E,S,y=0,T=0,_=0,A=0){o(f,y?new Vi(d,E,S,1,y):new Oe(d,E,S),m,x,g,T,_,A)}function l(f,m,x,g,d,E,S="z",y=16,T=d){o(f,new ze(T,d,E,y),m,x,g,S==="z"?Cn/2:0,0,S==="x"?Cn/2:0)}function c(f,m,x,g=3,d=0){for(let[E,S,y,T]of[[ee,1.3,0,16],[on,1,.48,12],[ee,.53,.92,6]])l(E,f+d*y,m,x+(d?0:y),S*g,E===on?.9:.7,d?"x":"z",T)}function h(f,m,x,g,d,E,S=1,y=0,T=null){let _=b=>b.map(([w,R])=>new yt(w,R)),A=new $n(_(m));T&&A.holes.push(new os(_(T).reverse()));let M=new bi(A,{depth:E,bevelSize:S,bevelThickness:S,bevelSegments:1,bevelEnabled:!!S});o(f,M.translate(0,0,-E*.5),x,g,d,0,y)}function u(f,m,x,g=8){let d=new Bi(m.map(E=>new k(...E)));o(f,new cs(d,m.length*3,x,g))}function p(){for(let f of[n,s]){if(!f.length)continue;let m=new Wt(_s(f),f===s?new Qt({vertexColors:!0,toneMapped:!1}):t);m.name=e,i.add(m)}}return{place:o,box:a,cyl:l,screw:c,plate:h,tube:u,end:p}}function i_(i,t){let{box:e,cyl:n,screw:s,plate:r,tube:o,place:a,end:l}=Zc(i,t,"VXR-03"),c=(h,u,p)=>[[-h+p,u],[h-p,u],[h,u-p],[h,p-u],[h-p,-u],[p-h,-u],[-h,p-u],[-h,u-p]];r(Ue,c(33,34,11),0,-94,-28,288,2),r(xn,c(35,32,12),0,-94,77,76,2),r(Ae,c(31,29,9),0,-93,119,8,1),n(ge,0,-98,172,26,95),e(ge,0,-91,196,70,62,92,12),e(xn,0,-73,188,71,29,80,10),e(ee,0,-68,58,87,9,24,2),e(Ae,0,-66,66,95,9,14,2),e(ee,0,-121,-30,54,32,216,6),e(ge,0,-166,17,44,99,51,9,-.22),e(xn,0,-130,-113,61,44,92,7,-.09),e(ge,0,-150,-114,65,13,93,3,-.09),o(Ae,[[0,-128,-63],[0,-166,-61],[0,-170,-20],[0,-157,-7]],4),o(on,[[0,-134,-29],[0,-149,-35],[0,-154,-28]],3),a(ge,new Kn(1,16,12).scale(45,53,48),23,-184,37),e(ii,39,-179,36,47,83,79,20,-.26),e(Ue,-21,-160,25,24,28,66,12,-.14),o(ge,[[35,-159,15],[22,-149,-31],[9,-149,-43],[-4,-148,-35]],10);for(let h=0;h<3;h++){let u=-177-h*21,p=-6+h*6;e(ge,7,u,p,64,23,27,10),e(ii,-19,u,p+9,23,21,31,9)}o(Ue,[[33,-191,57],[71,-228,82],[118,-296,141],[162,-372,202]],49,16);for(let h of Ei){e(ee,h*32,-87,-60,7,23,172,4),e(on,h*35,-90,-66,2,7,139,1),e(Ue,h*36,-86,-40,4,10,89,2),e(xn,h*31,-110,-54,11,19,162,4),e(zn,h*36.8,-109,-102,1,10,39),e(Ae,h*36,-94,61,6,40,44,4),e(ee,h*39,-88,59,3,14,30,3);for(let u=0;u<4;u++)e(on,h*41,-88,50+u*6,2,12,2,0,-.24);e(ge,h*42,-66,66,16,13,31,3,0,-h*.27);for(let u=0;u<4;u++)e(Ae,h*(38+u*3),-65,80-(u-2),1.6,10,4);s(h*39,-105,60,3,h),s(h*36.5,-109,6,3,h),s(h*36.5,-109,-130,3,h),s(h*35,-85,-138,3,h);for(let u=0;u<3;u++)e(ee,h*37.3,-109,-90-u*6,1,12,2,0,-.42)}n(ee,0,-94,-338,15,365),r(Ae,c(28,30,9),0,-94,-282,221,2);for(let h of Ei){e(xn,h*26,-96,-284,10,32,209,4);for(let u=0;u<7;u++){let p=-198-28*u;e(ee,h*31,-94,p,3,14,21,2,-.26),e(ee,h*24,-70,p,9,4,17,1,0,0,-h*.78)}for(let u of[-186,-384])s(h*31,-104,u,2.4,h)}e(ee,0,-59,-156,31,6,461,1);for(let h=0;h<40;h++){let u=71-11.5*h;u<9&&u>-93||(e(h%5?Ae:on,0,-55,u,33,4,7,1),e(Ue,0,-53,u,28,2,6))}e(ee,0,-58,94,44,6,36,2),e(Ae,0,-55,94,40,5,33,2),e(ge,0,-52,94,23,2,24,1);for(let h of Ei)e(xn,20*h,-59,37,8,7,72,2),e(ee,20*h,-55,40,3,2,40),e(zn,20*h,-54,61,4,2,11),n(ee,15*h,-52,94,3.55,2,"y"),n(on,15*h,-51,94,2.7,1.3,"y",8),n(ee,15*h,-50,94,1.5,1,"y",6);r(ee,c(30,33,9),0,-94,-398,13,1),e(xn,0,-73,-410,48,20,30,4),e(ee,0,-60,-411,22,12,22,2);for(let h of Ei)e(Ae,h*12,-54,-412,6,18,14,2);e(zn,0,-53,-412,4,11,5);for(let[h,u,p,f]of[[-424,22,32,Ue],[-444,20,8,on],[-450,22,5,ee],[-458,24,10,Ae],[-468,24,6,zn],[-508,25,74,Ue],[-548,23,7,Ae]])n(f,0,-94,h,u,p,"z",24);for(let h=0;h<4;h++)n(ee,0,-94,-478-h*7,25.8,3,"z",24);for(let h=0;h<10;h++){let u=h*Cn/5;e(ee,-24*We(u),-94+24*Mr(u),-526,8,3,26,1,0,0,u)}e(ee,0,-49,-39,69,13,100,3),e(Ae,0,-42,-37,81,12,97,3),e(ge,0,-34,-31,82,18,83,4),r(ee,c(39,32,10),0,0,-38,75,1,0,c(32,25,8)),r(xn,c(43,35,12),0,0,-39,55,1.5,0,c(37,30,10)),r(Ae,c(43,35,12),0,0,-7,7,1,0,c(34,27,9)),r(Ue,c(41,33,11),0,0,-1,3,.65,0,c(33,26,9)),r(on,c(41,33,11),0,0,-76,4,.65,0,c(34,27,9)),e(Ue,0,35,-35,31,6,35,2),e(ee,0,38,-35,22,2,25,1);for(let h=0;h<4;h++)e(Ae,0,39,-44+6*h,19,2,3);for(let h of Ei){e(ee,h*42,-19,-41,10,37,62,4),e(xn,h*45,-18,-41,8,31,57,3),e(zn,h*49,-13,-39,1,7,47);for(let u=0;u<3;u++)e(ee,h*50,-13,-28-6*u,1,8,2,0,.43);s(h*49,-26,-20,2.7,h),s(h*49,-26,-61,2.7,h);for(let u of[15,-15])s(h*37.4,u,1,2.25);e(zn,h*38,0,1.4,4,10,1),e(ee,h*34,-43,-31,12,16,52,2),n(ee,h*42,-42,-29,10,11,"x"),n(on,h*48,-42,-29,8,4,"x",10),n(ee,h*50,-42,-29,4,2,"x",6)}n(ee,-45,1,-37,17,12,"x",24),n(Ae,-52,1,-37,14,8,"x",24),n(Ue,-57,1,-37,12,3,"x",24),n(on,-59,1,-37,6,2,"x"),e(ee,-60,1,-37,2,2,10,0,.36);for(let h=0;h<18;h++){let u=h*Cn/9;e(h?on:zn,-53,1+14*Mr(u),-37+14*We(u),7,1.8,2,0,u)}e(Ae,0,-35,6,74,18,16,3),e(ee,0,-35,14,54,13,3,1);for(let h of Ei){s(h*31,-35,14,2.2),e(ge,h*18,-35,16,13,10,3,1),e(ud,h*18,-35,17.7,7,1.4,.4),h>0&&e(ud,h*18,-35,17.7,1.4,7,.4);for(let u=0;u<2;u++)e(Yc,h*(2+4*u),-35,15.7,2.6,4,.6)}e(ee,0,30,1,28,5,1.5);for(let h=-1;h<=1;h++)e(zn,h*5,30,2,3.2,4.7,1,0,0,0,-.36);l()}function s_(i){let t=[];for(let l of Ei)for(let[c,h]of[[0,-6],[3,-3],[3,3],[0,6],[-3,3],[-3,-3],[0,0]])t.push(new ke(c?1.5:6,c?4.3:1.55).rotateX(-Cn/2).translate(5*l+c,-50.9,94+h));let e=_s(t),n=new fe(new Float32Array(168),3);e.setAttribute("color",n);let s=new Wt(e,new Qt({vertexColors:!0,toneMapped:!1}));s.name="Magazine count",i.add(s);let r=[63,6,91,79,102,109,125,7,127,111],o=new Nt,a;return l=>{if(s.visible=Number.isFinite(l),!s.visible)return;let c=Math.max(0,Math.min(99,l|0));if(c===a)return;a=c;let h=r[Math.floor(c/10)]|r[c%10]<<7;for(let u=0;u<14;u++){o.setHex(h>>u&1?c>4?Yc:zn:2569266);for(let p=0;p<4;p++)n.setXYZ(4*u+p,o.r,o.g,o.b)}n.needsUpdate=!0}}function r_(i,t){let{box:e,plate:n,end:s}=Zc(i,t,"Magazine");n(Ue,[[-40,0],[40,0],[40,-44],[30,-112],[19,-149],[-56,-142],[-43,-67]],0,0,0,43,3,-Cn/2);for(let r of Ei)for(let o=0;o<4;o++){let a=24-15*o;e(ee,r*23,-76,a,3,102,9,1,.15),e(Ae,r*25,-73,a+1,3,94,5,1,.15)}e(xn,0,-118,-12,53,26,82,3,.12),e(zn,0,-114,-12,54,7,83,1,.12),e(ee,0,-144,-18,55,14,86,3,.12),s()}function o_(i,t,e){let{box:n,place:s,tube:r,end:o}=Zc(i,e,"Support hand"),a=(c,h,u,p,f,m,x,g=0,d=0,E=0)=>s(c,new Kn(1,18,12).scale(f,m,x),h,u,p,g,d,E);a(ge,-26,-35,7,53,33,66,0,-.35),a(ii,-49,-20,22,32,45,51,-.47,-.25),a(Ue,-65,-43,44,43,41,43);for(let c=0;c<4;c++){let h=-36+c*24,u=[3,6,4,-2][c];n(Ue,9,-40,h,70,31,25,11,0,0,-.05),n(ge,34,-26,h,26,45,24,10,0,0,-.18),n(ii,39,-6,h,23,29+u,23,9,0,0,.12),n(ge,40,u-3,h,19,21,22,8,0,0,.23)}a(ge,-53,7,-9,24,26,62,.32,-.13),n(ii,-49,17,-24,36,35,78,15,.31,-.14),n(Ae,-42,27,-52,32,29,44,12,.19,-.17),n(ge,-46,35,-52,28,15,36,6,.22,-.13,.37);for(let c=0;c<3;c++)n(Ue,-47,43-c,-61+c*7,19,3,4,1,.2,-.13,.34);r(ge,[[-63,30,-35],[-70,21,-12],[-73,3,9],[-78,-12,21],[-78,-29,46]],2),r(ii,[[-62,32,-35],[-69,23,-12],[-72,5,9],[-77,-10,21],[-77,-27,46]],1),n(ge,-52,10,29,30,27,44,10,-.62,-.06,.22),n(xn,-54,18,33,24,15,35,6,-.62,-.06,.22);for(let c=0;c<3;c++)n(Ue,-55,28-c*5,31+c*7,19,4,4,1,-.62,-.06,.22);n(ge,-73,-3,20,20,40,52,9,-.41,-.09,.24),n(Ae,-80,1,20,14,31,45,6,-.41,-.09,.24);for(let c=0;c<3;c++)n(ge,-86+c,4-c*4,11+c*9,6,26,4,1,-.41,-.09,.24);o();let l=Zc(t,e,"Sleeve and wrist");for(let[c,h,u,p,f]of[[22,67,37,43,ge],[68,44,46,49,ii],[104,48,48,57,ge],[220,220,53,73,ii],[420,210,72,86,ii]])l.cyl(f,0,0,c,u,h,"z",24,p);for(let[c,h]of[[16,42],[25,44],[34,45],[44,46],[86,50],[97,52],[108,55],[282,71],[295,72]])l.cyl(ge,0,0,c,h,7,"z",24,h+2);l.cyl(Ue,0,0,65,49,37,"z",24,50),l.cyl(xn,0,0,65,50,27,"z",24,51),l.box(ee,0,48,65,56,13,35,5,-.05),l.box(Ae,0,54,65,47,8,31,3,-.05),l.box(ge,0,58,65,32,4,25,1,-.05);for(let c=-1;c<=1;c++)l.box(c===-1?zn:on,c*8,60,65,4,3,18,1,-.05);for(let c of Ei)l.box(ge,34*c,46,182,57,20,153,9,-.1,.07*c,-c*.64),l.box(xn,34*c,51,182,49,15,144,6,-.1,.07*c,-c*.64),l.box(t_,36*c,55,182,34,11,126,5,-.1,.07*c,-c*.64),l.box(Ue,38*c,58,176,14,9,96,4,-.1,.07*c,-c*.64);l.box(Ue,0,61,180,35,18,156,6,-.1),l.box(Ae,0,71,180,23,11,127,4,-.1);for(let c=0;c<8;c++)l.box(ge,0,73+c,139+10*c,18,3,5,1,-.1);l.end()}function a_(i){let t=Ih(256,(o,a,l,c)=>{let h=l/128-1,u=c/128-1,p=h*h+u*u,f=Math.exp(-((h+.42*u+.52)**2)*15);o[a]=8+f*96+83*Math.max(0,u),o[a+1]=105+54*f+44*u,o[a+2]=148+78*f,o[a+3]=12+110*Ms(p)**2+79*f}),e=new Wt(new ke(70,56),new Qt({map:t,transparent:!0,depthWrite:!1,toneMapped:!1}));e.position.z=-17,i.add(e);let n=Ih(256,(o,a,l,c)=>{let h=(l-127.5)/128,u=(c-127.5)/128,p=Math.atan2(u,h),f=Math.hypot(h,u),m=Math.pow(.5+.5*Mr(6*p+.4*We(11*p)),14),x=.8+.23*We(23*p+5*f)+.11*We(71*p-3*f),g=Math.exp(-4.3*f/(.52+m)*x);o[a]=255,o[a+1]=71+530*g,o[a+2]=21+300*g,o[a+3]=Ms((1-f)*4)*(1200*g+75*Math.exp(-4*f))}),s=new Wt(new ke(335,335),new Qt({map:n,transparent:!0,blending:mn,depthWrite:!1,toneMapped:!1}));s.position.set(0,-94,-573),i.add(s);let r=new hs(16756040,0,.83,2);return r.position.set(-54,-40,-555),i.add(r),{glass:e,flash:s,pulse:r}}function fd(i){let t=e_(),e=new ae,n=new ae,s=new ae,r=new ae;e.name="VXR-03 carbine",e.add(n,s,r),i.add(e),i_(e,t),r_(n,t),o_(s,r,t);let{glass:o,flash:a,pulse:l}=a_(e),c=s_(e),h=new k(0,0,1),u=new k,p=new k,f=new un,m=(g,d,E)=>{let S=Ms((g-d)/(E-d));return S*S*(3-2*S)};function x(g,d={}){c(d.ammo);let{ads:E=0,fire:S=0,reload:y=0,walk:T=0,lean:_=0,hit:A=0,ko:M=0,aspect:b=i.aspect}=d,w=y,R=m(w,0,.22)-m(w,.75,1),B=m(w,.04,.27)-m(w,.69,.94),U=m(w,.27,.46)-m(w,.51,.68),F=We(Cn*m(w,.64,.75)),G=E*(1-R),z=1-G,Z=Ms((1.28-b)/.84),H=We(g*7.7)*T,tt=Mr(g*15.4)*T,Y=.004*We(g*1.95)+.012*H+.014*_,K=.0027*We(g*2.35)+.009*tt,ft=Ms(S),bt=We(Cn*ft),ut=1-.19*Z;e.scale.setScalar(ut*.001),e.position.set((.13-.087*Z+Y)*z-.036*R-.018*A,(-.078+.007*Z+K)*z-.044*A-.48*M+.005*ft+.033*R+.009*F,-.335+.112*G-.018*Z+.039*ft-.021*R+.005*H*z),e.rotation.set((.093+.012*H)*z+.07*ft-.012*bt+.18*R-.31*M-.13*A,(.108-.077*Z+.014*H+.018*_)*z+.011*ft+.24*R,.075*z-.035*H-.09*_-.86*R-.06*F+.22*A-.62*M-.025*ft,"YXZ"),n.position.set(-21*U,-137-274*U+8*F,-113-34*U),n.rotation.set(.08+.17*U,0,-.14*U),s.position.set(-24*We(Cn*B)+n.position.x,-94-116*B-82*We(Cn*B)-274*U+8*F,-274+149*B-34*U),s.rotation.set(1.48*B,0,-.22*B),p.set(-66,-45,46).applyQuaternion(s.quaternion),r.position.copy(s.position).add(p),f.copy(e.quaternion).invert(),u.set(-.84-.5*G,-.64-.37*B,1).normalize().applyQuaternion(f),r.quaternion.setFromUnitVectors(h,u),o.material.opacity=1-.75*G,a.visible=ft>.1,a.material.opacity=Ms((ft-.1)*1.8),a.rotation.z=g*159,a.scale.setScalar((.53+.47*ft)*(1-.32*G)),l.intensity=ft*ft*.69}return x(0),{root:e,pose:x}}Je();var{sin:Rn,cos:Hi,PI:Ro,min:si}=Math,Gi=[-1,1],Jc=4,Co=1514525,Ss=2699056,kn=4804689,br=9936537,Dh=13945782,Ph=13517342,dd=8748909,In=k,pd=new In(0,0,1);function Nh(){let i=38127;return()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}function c_(){let i=document.createElement("canvas");i.width=i.height=1024;let t=i.getContext("2d"),e=Nh(),n=t.createImageData(1024,768),s=n.data,r=new Float64Array(1024*4);for(let a=0;a<1024;a++){let l=4*a;r[l]=8*Rn(a*.047),r[l+1]=8*Hi(a*.047),r[l+2]=6*Rn(a*.053),r[l+3]=6*Hi(a*.053)}for(let a=0;a<768;a++){let l=Hi(a*.023),c=Rn(a*.023),h=Hi(a*.11),u=Rn(a*.11);for(let p=0;p<r.length;p+=4){let f=a*r.length+p,m=224+26*e()+r[p]*l+r[p+1]*c+r[p+2]*h+r[p+3]*u-(e()<.035?e()*141:0);s[f]=s[f+1]=s[f+2]=m,s[f+3]=255}}t.putImageData(n,0,0);for(let a=0;a<320;a++){let l=1024*e(),c=740*e(),h=e()*235,u=t.createLinearGradient(l,c,l,c+h);u.addColorStop(0,"#40281429"),u.addColorStop(1,"#40281400"),t.fillStyle=u,t.fillRect(l,c,e()*13,h)}t.clearRect(0,768,1024,256),t.fillStyle="#fffcf2",t.textAlign="center";for(let a=0;a<5;a++){t.font="900 157px Arial, sans-serif",t.fillText("0"+(a+1),204*a+102,902,185);for(let l of[54,150])t.clearRect(a*204+l-3,778,6,129)}t.font="bold 39px monospace",t.fillText("KLCU  248 057",172,958,326);for(let a=14;a<332;a+=4+e()*5)t.fillRect(a,970,1+e()*4,39);t.save(),t.beginPath(),t.rect(356,924,663,96),t.clip(),t.fillStyle="#faf3e6",t.fillRect(356,924,663,96),t.fillStyle="#222526";for(let a=0;a<8;a++){let l=358+96*a;t.beginPath(),t.moveTo(l,924),t.lineTo(l+45,924),t.lineTo(l-3,1020),t.lineTo(l-48,1020),t.fill()}t.restore(),t.globalCompositeOperation="destination-out";for(let a=0;a<7e3;a++)t.fillRect(e()*1024,768+e()*256,e()*3,e()*2);t.globalCompositeOperation="source-atop";for(let a=0;a<5500;a++){let l=e()*1024,c=e()*1024,h=e()**5;t.strokeStyle=a%3?"#44312066":"#ffffff77",t.beginPath(),t.moveTo(l,c),t.lineTo(l+h*48,c+e()**5*31-4),t.stroke()}let o=new rn(i);return o.colorSpace=_e,o.anisotropy=4,new Pe({map:o,bumpMap:o,bumpScale:.0011,alphaTest:.4,vertexColors:!0,metalness:.4,roughness:.6})}var bs=Symbol("room color");function Lh(i=!0){let t=[],e=[],n=[],s=[],r=new Nt,o=Nh(),a=[],l=new In,c=new In,h=new In,u=0,p=0,f=0,m=0;function x(A,M,b,w=0){u=A,p=M,f=b,m=w}function g(A,M,b){let w=t.length/3;r.setHex(M===bs?16777215:M),c.fromArray(A[0]),l.fromArray(A[1]).sub(c).cross(h.fromArray(A[2]).sub(c));let R=Math.abs(l.x),B=Math.abs(l.y),U=Math.abs(l.z),F=R>B&&R>U?2:0,G=B>R&&B>U?2:1,z=1/0,Z=1/0;for(let K of A)z=si(z,K[F]),Z=si(Z,K[G]);let H=12+o()*395,tt=12+o()*165,Y=i?274:1100;for(let K=0;K<A.length;K++){let[ft,bt,ut]=A[K],W=p+(m===Jc?ut:bt);m===Jc?t.push(u+ft,W,f-bt):t.push(u+Hi(m)*ft+Rn(m)*ut,W,f-Rn(m)*ft+Hi(m)*ut);let j=i?si(1,.43+W*1.12):1;if(M===bs&&a.push(n.length/3,j),n.push(r.r*j,r.g*j,r.b*j),b){let[Q,dt,Ct,St]=b;e.push((Q+(K===1||K===2?Ct:0))/1024,1-(dt+(K<2?St:0))/1024)}else e.push((H+Y*(A[K][F]-z))/1024,(tt+Y*(A[K][G]-Z)+256)/1024);K>=2&&s.push(w,w+K-1,w+K)}}function d(A,M,b,w,R,B,U){let F=w/2,G=R/2;g([[A-F,M-G,b],[A+F,M-G,b],[A+F,M+G,b],[A-F,M+G,b]],B,U)}function E(A,M,b){for(let w=0;w<A.length;w++){let R=(w+1)%A.length;g([A[w],A[R],M[R],M[w]],b)}}function S(A,M,b,w,R,B,U){let F=w/2,G=R/2,z=tt=>[[A-F,M-G,tt],[A+F,M-G,tt],[A+F,M+G,tt],[A-F,M+G,tt]],Z=z(b-B/2),H=z(b+B/2);g(H,U),E(Z,H,U),g(Z.reverse(),U)}function y(A,M,b,w,R,B,U,F=.025,G=.008,z=0){function Z(K,ft){let bt=w/2-K,ut=R/2-K,W=F;return(z?Array.from({length:z},(Q,dt)=>[bt*Hi(dt*2*Ro/z),ut*Rn(dt*2*Ro/z)]):[[-bt+W,-ut],[bt-W,-ut],[bt,-ut+W],[bt,ut-W],[bt-W,ut],[-bt+W,ut],[-bt,ut-W],[-bt,-ut+W]]).map(([Q,dt])=>[A+Q,M+dt,ft])}if(!B)return g(Z(0,b),U);let H=Z(0,b-B),tt=Z(0,b-G),Y=Z(G,b);E(H,tt,U),E(tt,Y,U),g(Y,U),g(H.reverse(),U)}function T(A,M,b){y(A,M,b+.001,.038,.038,0,Co,0,0,8),y(A,M,b+.009,.027,.027,.011,br,0,.002,6),y(A,M,b+.01,.013,.013,0,Ss,0,0,6)}function _(A){let M=new se;M.setIndex(s);for(let[w,R,B]of[["position",t,3],["uv",e,2],["color",n,3]])M.setAttribute(w,new qt(R,B));M.computeVertexNormals();let b=new Wt(M,A);return b.castShadow=b.receiveShadow=!0,b}return{frame:x,box:S,plate:y,bolt:T,mark:d,mesh:_,stripes:a,get count(){return t.length/3}}}function l_(i,t,e){let n=Lh(),{frame:s,box:r,plate:o,bolt:a,mark:l}=n,c=Lh(),h=[],u=[383,928,608,88];i.forEach(({x:f,z:m,w:x,d:g,h:d},E)=>{h.push({x:f,z:m,start:n.count});let S=[6910311,6581866,7696992][E%3];c.frame(f,.005,m,Jc),c.mark(0,0,0,x+.57,g+.42,1051915,[0,0,1024,1024]),s(f,0,m),r(0,d/2,0,x-.11,d-.09,g-.11,Ss),r(0,d-.097,0,x-.078,.135,g-.078,S),r(0,.082,0,x-.064,.09,g-.064,kn);for(let y of Gi)for(let T of Gi){let _=y*(x/2-.078),A=T*(g/2-.078);r(_,d/2,A,.126,d-.07,.126,kn);for(let M of[.07,d-.07])r(_,M,A,.156,.14,.156,Ss)}for(let y=0;y<4;y++){let T=y%2,_=T?g:x,A=_/2,M=(T?x:g)/2;s(f,0,m,y*Ro/2);let b=d/2-.033;o(0,b,M-.039,_-.28,d-.35,.033,S,.056,.014),o(0,b,M-.033,_-.39,d-.46,.013,kn,.043,.005),o(0,b,M-.027,_-.415,d-.485,.011,S,.036,.006),r(0,d-.113,M-.035,_-.31,.042,.014,bs);for(let w of Gi){for(let R of[.182,d-.182])a(w*(A-.076),R,M-.015);r(w*(A-.076),b,M-.013,.038,d-.6,.009,Ss),r(w*(A-.076),d-.314,M-.008,.056,.127,.012,bs)}if(T){o(0,b+.074,M-.019,.35,.163,.016,Ss,.018,.006),r(0,b+.071,M-.008,.255,.039,.015,br),l(0,b-.117,M-.025,.294,.046,bs,u);for(let w of Gi)a(w*.145,b+.071,M-.019)}else{let w=A-.309;for(let R of Gi){o(R*w,b-.039,M-.011,.107,d-.59,.027,kn,.021,.011),o(R*w,d-.186,M-.012,.15,.19,.037,Co,.014,.006),r(R*w,d-.18,M-.006,.093,.132,.011,br),r(R*w,d-.195,M-.002,.06,.034,.004,kn);for(let B of[.315,d-.416])a(R*w,B,M-.011)}if(l(0,b+.079,M-.025,.383,.262,Dh,[204*(E%5),777,204,137]),l(0,b-.142,M-.025,.287,.075,Dh,[7,923,333,91]),l(0,d-.108,M-.026,.41,.062,bs,u),d>1.5)for(let R of Gi){let B=b+R*.451;r(0,B,M-.02,_-.88,.048,.021,kn),r(0,B+.013,M-.008,_-.92,.014,.01,br)}}}s(f,d,m,Jc),o(0,0,-.013,x-.311,g-.171,.024,S,.044,.009);for(let y of Gi)o(y*(x/2-.307),0,-.002,.117,g-.237,.019,kn,.02,.008);l(0,0,-.011,.526,.082,bs,u)});let p=c.mesh(e);return p.castShadow=p.receiveShadow=!1,h_(n.mesh(t),p,h,n.stripes)}function h_(i,t,e,n){let s=[i,t],r=new Nt,o;function a(l,c){if(c!==o){r.setHex(c);let f=i.geometry.attributes.color;for(let m=0;m<n.length;m+=2){let x=n[m+1];f.setXYZ(n[m],r.r*x,r.g*x,r.b*x)}f.needsUpdate=!0,o=c}let h=!1,u=i.geometry.attributes.position,p=t.geometry.attributes.position;for(let f=0;f<e.length;f++){let m=e[f],{x,z:g}=l[f],d=x-m.x,E=g-m.z;if(!d&&!E)continue;let S=e[f+1]?.start??u.count;for(let y=m.start;y<S;y++)u.array[3*y]+=d,u.array[3*y+2]+=E;for(let y=f*4;y<f*4+4;y++)p.array[3*y]+=d,p.array[3*y+2]+=E;m.x=x,m.z=g,h=!0}if(h)for(let{geometry:f}of s)f.attributes.position.needsUpdate=!0,f.boundingSphere=f.boundingBox=null}return{objects:s,place:a}}function u_(i){let t=new ae,e=Lh(!1),{box:n,plate:s,bolt:r}=e;t.name="\u80A9\u70AE";let o=(c,h,u,p)=>s(0,0,c,2*h,2*h,u,p,0,.003,16);n(-.102,-.106,-.041,.242,.062,.105,Ss),n(-.038,-.073,-.03,.157,.086,.14,kn),s(0,0,.091,.216,.19,.276,Co,.046,.01),s(0,0,.074,.233,.208,.184,dd,.045,.009),s(0,0,.097,.192,.172,.028,kn,.033,.005);for(let c of Gi)n(c*.111,0,-.013,.028,.105,.167,Dh),n(c*.114,0,.034,.027,.107,.026,Ph),n(c*.079,0,.151,.023,.042,.148,br),r(c*.069,.053,.097);for(let c=0;c<5;c++)n(0,.098,-.11+.033*c,.096,.026,.016,kn),o(.109+c*.021,.072,.012,c===2?Ph:Ss);o(.256,.055,.179,kn),o(.239,.083,.045,dd),o(.25,.077,.014,br),o(.264,.07,.015,Co),o(.27,.052,.009,Ph),o(.274,.043,.007,Co);let a=e.mesh(i);t.add(a);let l=new Wt(new Fi(.032,20),new Qt({color:16729376,toneMapped:!1}));return l.position.z=.275,a.add(l),{mount:t,pivot:a,core:l}}function md(i){let e=new Uint8ClampedArray(36864);for(let s=0;s<9216;s++){let r=(s%96+.5)/96*2-1,o=((s/96|0)+.5)/96*2-1,a=r*r+o*o,l=i?si(1,(1-Math.abs(r))*3.8)*si(1,(1-Math.abs(o))*3):Math.exp(-5*a)*.33+Math.exp(-27*a)*.54+Math.exp(-110*a);e.set([255,255,255,255*l],4*s)}let n=new Qe(new Uint8Array(e.buffer),96,96);return n.magFilter=n.minFilter=Ee,n.needsUpdate=!0,n}var Uh={transparent:!0,depthWrite:!1,blending:mn,toneMapped:!1};function gd(i,t){let e=Nh(),n=new ss(new rs(.5,1,4),new Qt({...Uh}),t);n.frustumCulled=!1,i.add(n);let s=[],r=new Te,o=new In(0,1,0),a=new In,l=new In;for(let c=0;c<t;c++){let h=e()*Ro*2,u=.25+e()*.45;s.push(new In(Hi(h)*u,e()*.94-.31,Rn(h)*u)),n.setColorAt(c,new Nt(c%3?16756799:16775899))}return(c,h,u)=>{if(n.visible=h>0,!n.visible)return;n.position.copy(c);let p=1-h,f=c.blocked?.6:1;u&&l.subVectors(u,c),n.material.opacity=si(1,2*h);for(let m=0;m<t;m++){let x=s[m];r.position.copy(x).multiplyScalar(f*(.04+p*(1-.23*p))),u&&m%2&&r.position.addScaledVector(l,si(.88,p*3)*m/t),r.position.y-=.34*p*p,a.copy(x).negate(),a.y+=.68*p,r.quaternion.setFromUnitVectors(o,a.normalize()),r.scale.set(.011*h,(.04+.093*x.length())*h*f,.011*h),r.updateMatrix(),n.setMatrixAt(m,r.matrix)}n.instanceMatrix.needsUpdate=!0}}function f_(){let i=document.createElement("canvas");i.width=i.height=96;let t=i.getContext("2d");for(let n of[0,30])t.beginPath(),t.moveTo(6,5+n),t.lineTo(48,27+n),t.lineTo(90,5+n),t.lineTo(90,25+n),t.lineTo(48,47+n),t.lineTo(6,25+n),t.closePath(),t.strokeStyle="#101e23",t.lineWidth=7,t.stroke(),t.fillStyle="#d2ff68",t.fill();let e=new rn(i);return e.colorSpace=_e,new Mi(new Jn({map:e,transparent:!0,depthWrite:!1,toneMapped:!1}))}function xd(i){let t=new ae;i.add(t);let e=c_(),n=md(!1),s=new Qt({map:md(!0),vertexColors:!0,transparent:!0,depthWrite:!1,opacity:.73}),{mount:r,pivot:o,core:a}=u_(e),l=f_();t.add(r,l);let c=new In(.39,1.59,.06),h=new In,u=new In,p=new In,f=new ae,m=new ze(1,1,1,8).rotateX(Ro/2);function x(U){let F=new Wt(m,new Qt({...Uh,color:U}));return f.add(F),F}function g(U){let F=new Mi(new Jn({...Uh,map:n,color:U}));return t.add(F),F}let d=x(16720133),E=x(16729355);E.material.blending=xi;let S=g(16730140),y=g(16758615),T=gd(t,20),_=gd(t,13);t.add(f);let A=new Map,M=null,b=null,w=null;function R(U){let F=U.map(({w:z,d:Z,h:H})=>[z,Z,H].join(",")).join(";");if(A.has(F))return A.get(F);if(A.size===5){let z=[...A.keys()].find(Z=>A.get(Z)!==b);for(let Z of A.get(z).objects)Z.geometry.dispose();A.delete(z)}let G=l_(U,e,s);return A.set(F,G),G}function B(U,F,G){if(M!==U.cover&&(b&&t.remove(...b.objects),M=U.cover,b=M?.length?R(M):null,b&&(b.place(M,U.accent??16164412),t.add(...b.objects))),U.end==="win"&&U.another&&w!==M){w=M;let ft=M,bt=U.layout[U.round+1],ut=()=>{U.cover===ft&&U.end==="win"&&R(bt.map(([W,j,Q,dt,Ct])=>({x:W,z:j,w:Q,d:dt,h:Ct})))};typeof requestIdleCallback=="function"?requestIdleCallback(ut,{timeout:1200}):setTimeout(ut,1200)}l.visible=!!(U.run&&U.primed&&!U.end),l.visible&&(l.position.set(U.e.x,2.045+.029*Rn(7*F),U.e.z),l.scale.setScalar(Math.max(.135,si(.41,U.d*.054)))),r.visible=!!(U.ranged&&!U.end);let z=r.visible&&U.bolt,Z=r.visible&&U.lock,H=z||Z,tt=Z?Z.progress:0,Y=z?z.life:0;if(S.visible=f.visible=!!H,r.visible&&(r.position.set(U.e.x,0,U.e.z),r.rotation.y=U.foeYaw,o.position.copy(c),H||(o.position.y+=.012*Rn(F*3.1)),H?(u.copy(H).sub(r.position).applyAxisAngle(Te.DEFAULT_UP,-U.foeYaw),u.sub(o.position).normalize(),o.quaternion.setFromUnitVectors(pd,u),o.position.addScaledVector(u,-.049*Y*Y)):o.rotation.set(.073+.026*Rn(F*2.7),-.04,0),a.material.color.setRGB(1,.044+.8*(tt*tt+Y),.004+.26*Y)),H){h.set(0,0,.288),o.localToWorld(h),S.position.copy(h),S.scale.setScalar(z?.25+.94*Y**3:.18+tt*.33),S.material.opacity=z?si(1,Y*2):.28+tt*.51+Rn(F*47)*.06,p.subVectors(H,h);let ft=p.length(),bt=z?.008+.022*Y:.003+.003*tt;f.position.copy(h).addScaledVector(p,.5),f.quaternion.setFromUnitVectors(pd,p.normalize()),f.scale.set(bt,bt,ft),E.material.color.setHex(z?16770721:16725256),E.material.opacity=z?si(1,Y*1.6):.5+tt*.5,d.scale.set(3.2,3.2,1),d.material.opacity=E.material.opacity*.25}_(h,Y,z);let K=U.spark;T(K,K?.life??0),y.visible=!!K,K&&(y.position.copy(K),y.material.color.setHex(K.blocked?16763249:16738601),y.scale.setScalar(.14+.42*K.life),y.material.opacity=K.life**2)}return{root:t,update:B}}var _d="data:image/webp;base64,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";var yd="data:image/webp;base64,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";var vd="data:image/webp;base64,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";Je();var Md=[];function Io(i,t,e){let n=new Be,s=i.startsWith("data:");return Md.push(new Promise((r,o)=>{let a=new Image;a.onload=()=>{try{n.image=a,n.needsUpdate=!0,e?.(n),r()}catch(c){o(c);return}if(s)return;let l=new Image;l.fetchPriority="low",l.onload=async()=>{try{await l.decode?.()}catch{return}n.dispose(),n.image=l,n.needsUpdate=!0},l.src=i},a.onerror=()=>o(new Error("Failed to decode bundled surface")),a.src=s?i:t})),n}function bd(){return Promise.all(Md.splice(0))}Je();var Sd="./kr/diff-012cb0f91f9f.webp";var Td="./kr/nor_gl-0b8b90adf8dc.webp";var wd="./kr/arm-5e0051db8ca0.webp";var Ed="data:image/webp;base64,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";var Ad="data:image/webp;base64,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";var Cd="data:image/webp;base64,UklGRlIFAABXRUJQVlA4IEYFAABwGQCdASqgAKAAPl0qkUejoiYjoLgJoMALiWVtXzBZhfDFDKAbXq6Zj5O/P/kL8u41fl9Kf9w3aHPDeln/B78P0UnrG/6vB+/Sz7paBfdsui7CAcocMbPSs0XJRvA6Hn0iDDs0k6rtRNVEBE05//qX3G9RTwPApfaKZwsCkb5MuaOF/w6M5JvJgXXqDhPahmpO3/i9v7KF0MhyDJvMy6WGobn5WR3m8VxDZFKNhqiJfTSp+VDj6lHQX8zU3Kv/KBtqZspO1ePgS0jAlrbygf9V+yWPkAD+8L2LnjX/7+t//363//frf/aL/PvnAhl5IgUvorfORzmsxDbWI4ZWj2CqdexTZZPhssg/yN6ThfFaCwi585IzLASdxpRKpfEYrwYGki6B1MP+LkHnw4U4fpQSAMLhTdpdzO0GjDOR/8W0/augi2kCPz/RwNt6S5RXWVuQYmZo4CHmG2aRSgut4VL31E7WYOM6dk8qQMWs6EAXEceqaWcNvu4jUZeCNryz35NOuIpbotXbK3PJZVJPGCkVWdXaGlmLJ5cPaWl8cPjXQWWsMwgg3+IZuDhgW61mlvw+qEkx/lbeSzRJL9USFBiG+a4Qs5nXG/v5Zwt2lRmPlbEQyF9ulem+q4rR6LHzqCDEMJcfiyac2Cq53GDj7ZDkfISfRPc4jkKC8rv6JtTgKlBBd/vrNCIepQhYn/gSygqF+pErrnVvrrdvhYhqKzVzPxVtPJCkTu1Kkr+3Z+M2JKlSHZGMU+oThWKApDSi+wI6gBt5p9HVJBadVOmxRexo4epndP52sTSJ+MQhr7tRUC296fAanCLbyl9EZJmUMorswvCtUJEL1mY9FQt8imh7q9pLrx5Jf/jV8lBM+PfEiERDRXCBLQN95SRGLLYJjQM+F2O8nHIXxXHMEGKaXonEaAFnytGj5VdvLiHD+SCmyZAHlVFxrBkY/zo0JgqJwwqh1YwIRaw9wv55dtkqCn4Ulo139/icichvinC1YNs658BmP+R3hTzxCyD9q3/Bh1t6ZhJqgIVEyJRG4wEe6y87hO+kcgC8Xv2e1v7MZl0gagZFpxmrHYN/kUuiqKRSPKlJhtVGBZOyIaBC38A8JzyOdjtHABViLabgERI4Tc8bOvP4EqrKL7xNkolWqJLdIEQW0BO1UaCbClfuX1UpSyeB55+aOEk+BMh4WbOvskp0E4A9xCmgWrXXSxoyuP+0EhdWxLWw83cxDKrMspL9EMSKpzfqONCKWZHQZdibavCJPQCKC5c909H/0j2BLgil0a6Szu4KLFyry+AlwkUSwrLBmrUPbruYXhWhT3mQDCTdCnEuV0TqxxBhBL6tKb3Rpt/LdpRYAXJAdnd0LsNKa0bXBlreEU6Vjd98w5wuw2X5XjOAlQmt/7HRKepDNBoXTim6UO4TBzp6dNa0WnJvBfWy4hy4QpGguVILe7XugJ3TFf70UdktMBnfeOew7InIewBV/ayldFW8OUUuKW+xHF+lYxpuwTT2Mt7BBTlTpkmCzDF7crwPJxf4EslnSoM+3+4Q1OCshJoeP2RFwuF6C3eZXSKqPnuQYJKZCH0OEo2CnoNigNKXypDjlTVYFMbReFk8by2BwoZiDts6jFD5swhR3V4Y33vNfWyZz2jD5OOimEG9oAGYG7/XiV7C3LFQacGhhtFXXUy23ns4hfporwfRteZ+0Lbs8eTtpLebGenDVNqhUgSTTPIXrhb31xUsvgGpM3teoFL4lZ4hc3NPYhx0lkYHkfUVY1o6WFyzz29CWpdMAOwB1TtBkBHnXsYOPv+VJsuAAAA=";Je();var{sin:Kc,cos:Rd,abs:$M,PI:b_,floor:Fh}=Math;function $c(i,t){let e=Fh(i),n=Fh(t),s=i-e,r=t-n,o=(l,c)=>{let h=Kc(l*97.145+c*167.1)*12437.938;return h-Fh(h)},a=(l,c,h)=>l+(c-l)*h*h*(3-2*h);return a(a(o(e,n),o(e+1,n),s),a(o(e,n+1),o(e+1,n+1),s),r)}function Id(i){for(let t of[0,1]){let s=[],r=[],o=[],a=t?101:55;for(let u=0;u<=25;u++){let p=u/25,f=a+p*42;for(let m=0;m<=820;m++){let x=m/820*2*b_,g=Kc(x)*f,d=-Rd(x)*f,E=.5+.09*Rd(7*x)+.08*Kc(4*x),S=Math.max(0,1-Math.abs(p-E)*1.92),y=0;for(let A=0;A<6;A++){let M=2.09**A*.037;y+=Math.abs(2*$c(g*M,d*M)-1)*.53**A}let T=S*(.2+.65*y+.14*(1+Kc(x*9+t))+$c(g*.012,d*.02))*(t?22:9)-3;s.push(g,T,d);let _=u*821+m;m&&u&&o.push(_-1,_-820-2,_,_,_-820-2,_-820-1)}}let l=new se;l.setAttribute("position",new qt(s,3)),l.setIndex(o),l.computeVertexNormals();let c=l.attributes.normal;for(let u=0;u<c.count;u++){let p=-.54*c.getX(u)+.74*c.getY(u)-.4*c.getZ(u),f=new Nt(4083033).lerp(new Nt(11774363),Math.min(1,Math.max(0,p*.9+.17))),m=s[u*3],x=s[u*3+1],g=s[u*3+2],d=.14*$c(m*.49,g*.49+x*.28)+.11*$c(m*1.04,g*.97),E=(t?.62:.39)+Math.max(0,.15-.009*x);f.multiplyScalar(.71+d).lerp(new Nt(13162469),E),r.push(f.r,f.g,f.b)}l.setAttribute("color",new qt(r,3));let h=new Wt(l,new Qt({vertexColors:!0,side:Ge,toneMapped:!1,fog:!1}));i.add(h)}}Je();function Pd(i){let t=10541,e=(v=0,D=1)=>v+(D-v)*((t=Math.imul(t,1664525)+1013904223>>>0)/4294967296),{sin:n,cos:s,PI:r}=Math;function o(v,D=512){let N=document.createElement("canvas");N.width=N.height=D,v(N.getContext("2d"),D);let L=new rn(N);return L.wrapS=L.wrapT=Fe,L.colorSpace=_e,L.anisotropy=4,L}function a(v){return o((D,N)=>{D.fillStyle="#dedede",D.fillRect(0,0,N,N);let L=new Float32Array(N*N).fill(220);for(let V=4;V<=N;V*=2){let q=new Float32Array(V*V);for(let at=0;at<q.length;at++)q[at]=e(-1,1);let st=(v?1:.64)*(V<16?23:V<128?10:V<N?15:35),lt=V/N,nt=V-1;for(let at=0,wt=0;at<N;at++){let At=at*lt,Mt=At|0,Lt=At-Mt,X=Mt*V,xt=(Mt+1&nt)*V;for(let Et=0;Et<N;Et++,wt++){let Pt=Et*lt,_t=Pt|0,pt=Pt-_t,Ut=_t+1&nt;L[wt]+=st*((1-Lt)*((1-pt)*q[X+_t]+pt*q[X+Ut])+Lt*((1-pt)*q[xt+_t]+pt*q[xt+Ut]))}}}let I=D.getImageData(0,0,N,N);for(let V=0;V<L.length;V++){let q=L[V];I.data[4*V]=q,I.data[4*V+1]=q,I.data[4*V+2]=q}D.putImageData(I,0,0);for(let V=0;V<290;V++){let q=e(0,N),st=e(0,N),lt=e(10,147),nt=D.createLinearGradient(0,st,0,st+lt);nt.addColorStop(0,"#2e241a1c"),nt.addColorStop(1,"#36231200"),D.fillStyle=nt,D.fillRect(q,st,e(.3,6),lt)}for(let V=0;V<5100;V++)D.fillStyle=V%2?"#31211247":"#ffffff81",D.fillRect(e(0,N),e(0,N),e(.4,v?2.8:5),e(.35,1.8));if(v)for(let V=0;V<19;V++){let q=e(0,N),st=e(0,N);D.beginPath(),D.moveTo(q,st);for(let lt=0;lt<14;lt++)D.lineTo(q+=e(-6,7),st+=e(-3,6));D.lineWidth=.75,D.strokeStyle="#2c241555",D.stroke()}})}let l=o((v,D)=>{v.textAlign="center",v.textBaseline="middle";let N=(L,I,V,q,st="#f4eddd",lt=D)=>{v.font="900 "+q+"px Arial, sans-serif",v.fillStyle=st,v.fillText(L,I,V,lt)};N("03",256,266,503,"#fefbf0",510),v.clearRect(120,0,10,496),v.clearRect(365,0,10,496),N("07",768,266,503,"#fefbf0",510),v.clearRect(631,0,10,496),v.clearRect(879,0,10,496),v.fillStyle="#dbc080",v.fillRect(0,512,1024,128),v.fillStyle="#23221d";for(let L=-1;L<=9;L++){let I=L*128;v.beginPath(),v.moveTo(I,512),v.lineTo(I+67,512),v.lineTo(I-3,640),v.lineTo(I-70,640),v.fill()}N("RESTRICTED   AREA",512,710,105,"#f8f2de",989),N("KLCU   371 845  [6]",259,814,56,"white",480),N("22G1     30,480 KG",259,878,52,"white",480),N("CAUTION",766,825,91,"#ffd57f",478),N("HIGH  VOLTAGE",766,888,59,"#ece8df",470),N("S E C T O R",512,980,116,"#fffefe",961),v.globalCompositeOperation="destination-out";for(let L=0;L<23500;L++)v.globalAlpha=e(.12,.92),v.fillRect(e(0,D),e(0,D),e(1,6),e(1,4))},1024),c=o((v,D)=>{for(let N=-D;N<=D;N+=D/8)v.beginPath(),v.moveTo(N,0),v.lineTo(N+D,D),v.moveTo(N,D),v.lineTo(N+D,0),v.lineWidth=3.5,v.strokeStyle="#444b48",v.stroke()}),h=o((v,D)=>{let N=v.getImageData(0,0,D,D);for(let L=0;L<D*D;L++){let I=Math.abs((L%D+.5)*2/D-1),V=Math.abs(((L/D|0)+.5)*2/D-1),q=st=>Math.max(0,Math.min(1,(1-st)*2.65));N.data[L*4+3]=255*q(I)*q(V)}v.putImageData(N,0,0)},64),u=[];function p(v,D,N=!0){let L={mat:new v({vertexColors:!0,...D}),p:[],uv:[],rgb:[],idx:[],cast:N};return u.push(L),L}let f=p(Pe,{map:a(!1),metalness:.31,roughness:.7}),m=p(Pe,{map:a(!0),metalness:0,roughness:.98}),x=p(po,{map:l,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,transparent:!0,depthWrite:!1,alphaTest:.16},!1),g=p(Qt,{map:c,side:Ge,transparent:!0,depthWrite:!1,opacity:.81},!1),d=p(Pe,{roughness:.22,metalness:.68,emissive:1517098}),E=p(Qt,{toneMapped:!1},!1),S=p(Qt,{map:h,transparent:!0,opacity:.66,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1},!1),y=3685438,T=6909288,_=9737356,A=1975590,M=12960180,b=11184543,w=15376451,R=11032636,B=5009779,U=7307395,F=14605256,G=new Map;function z(v){return G.has(v)||G.set(v,new Nt(v)),G.get(v)}let Z=0,H=0,tt=1,Y=0;function K(v,D,N=0){Z=v,H=D,tt=s(N),Y=n(N)}function ft(v,D,N,L,I,V=1,q=0,st=0){let lt=z(N),nt=v.p.length/3;for(let at=0;at<D.length;at++){let[wt,At,Mt]=D[at];v.p.push(Z+wt*tt+Mt*Y,At,H-wt*Y+Mt*tt),v.uv.push(q+(at===1||at===2?L:0),st+(at>1?I:0));let Lt=(typeof V=="number"?V:V[at])*Math.min(1,.51+Math.max(0,At)*.72);v.rgb.push(lt.r*Lt,lt.g*Lt,lt.b*Lt)}v.idx.push(nt,nt+1,nt+2),D.length===4&&v.idx.push(nt,nt+2,nt+3)}function bt(v,D,N=0,L=0){let I=v*.5+Math.min(.44,v*.27),V=D*.5+Math.min(.38,D*.32);ft(S,[[N-I,.005,L+V],[N+I,.005,L+V],[N+I,.005,L-V],[N-I,.005,L-V]],1117707,1,1)}let ut=(v,D,N,L,I)=>[[v-L/2,D-I/2,N],[v+L/2,D-I/2,N],[v+L/2,D+I/2,N],[v-L/2,D+I/2,N]];function W(v,D,N,L,I,V,q,st=f,lt=1){let nt=ut(v,D,N+V/2,L,I),at=ut(v,D,N-V/2,L,I),wt=e(),At=e(),Mt=st===m?2.9:2,Lt=(X,xt,Et,Pt)=>ft(st,X,q,xt/Mt,Et/Mt,Pt,wt,At);Lt(nt,L,I,lt),Lt([at[1],at[0],at[3],at[2]],L,I,lt),Lt([nt[1],at[1],at[2],nt[2]],V,I,lt),Lt([at[0],nt[0],nt[3],at[3]],V,I,lt),Lt([nt[3],nt[2],at[2],at[3]],L,V,1),Lt([at[0],at[1],nt[1],nt[0]],L,V,.58)}function j(v,D,N,L,I,V=0,q=15658730){let[st,lt,nt,at]=[[0,0,512,512],[512,0,512,512],[1,513,1022,126],[0,640,1024,128],[0,768,512,150],[512,768,512,150],[0,918,1024,106]][V];ft(x,ut(v,D,N,L,I),q,nt/1024,at/1024,1,st/1024,1-(lt+at)/1024)}function Q(v,D,N,L,I=6){let V=new k(...v),q=new k(...D),st=q.clone().sub(V).normalize(),lt=new k().crossVectors(st,Math.abs(st.y)>.95?new k(1,0,0):new k(0,1,0)).normalize(),nt=new k().crossVectors(st,lt),at,wt;for(let At=0;At<=I;At++){let Mt=2*r*At/I,Lt=lt.clone().multiplyScalar(s(Mt)*N).addScaledVector(nt,n(Mt)*N),X=V.clone().add(Lt).toArray(),xt=q.clone().add(Lt).toArray();At&&(ft(f,[at,X,xt,wt],L,r*N/I,V.distanceTo(q)*.5),N>.065&&(ft(f,[wt,xt,D],L,.2,.2),ft(f,[X,at,v],L,.2,.2))),at=X,wt=xt}}function dt(v,D,N,L=.013){let I=v;for(let V=1;V<=20;V++){let q=V/20,st=v.map((lt,nt)=>lt+(D[nt]-lt)*q-(nt===1?N*4*q*(1-q):0));Q(I,st,L,A,4),I=st}}function Ct(v,D,N,L,I=1.04,V=w){let q=Math.ceil(L/1.53);for(let st=0;st<=q;st++)W(v-L/2+L*st/q,D+I/2,N,.046,I,.046,V);for(let st=1;st<=2;st++)W(v,D+I*st/2,N,L+.04,.044,.044,V)}function St(v,D,N,L=2.44){K(v,D,N),bt(L,.67);let I=[[0,.335],[.23,.335],[.55,.15],[.94,.124],[.98,.088]];for(let V=1;V<I.length;V++){let[q,st]=I[V-1],[lt,nt]=I[V];for(let at of[-1,1]){let wt=(At,Mt)=>[at*L/2,At,at*Mt];ft(m,[[-at*L/2,q,at*st],wt(q,st),wt(lt,nt),[-at*L/2,lt,at*nt]],M,L/2,(lt-q)/2,1,.1,q/2),ft(m,[wt(q,st),wt(q,-st),wt(lt,-nt),wt(lt,nt)],b,.28,.2)}}W(0,.969,0,L,.022,.18,M,m),j(0,.795,.142,L-.03,.195,2,14669254);for(let V of[-1,1])W(V*L*.34,.985,0,.097,.022,.057,y),W(V*L*.31,.1,.336,.27,.12,.02,A)}function kt(v,D,N,L){K(v,D,N);let I=2.72*L;bt(I,.37),ft(g,ut(0,1.69,0,I,1.98),16777215,I*1.52,3.01);for(let V=0;V<=L;V++){let q=V*2.72-I/2;W(q,1.4,0,.08,2.8,.08,T),Q([q,2.75,0],[q,3.18,-.29],.026,T),V<L&&(W(q+1.36,.41,0,2.708,.82,.33,M,m),W(q+1.36,.805,0,2.71,.095,.392,b,m))}for(let V of[.91,2.65])W(0,V,0,I,.052,.04,T);for(let V of[2.83,2.99,3.15])W(0,V,-.68*(V-2.75),I,.012,.013,y)}function Yt(v,D,N,L=.78){W(v,D+.04,N,L+.1,.22,.21,y),W(v,D,N+.12,L,.09,.024,16772556,E)}function O(v,D,N){K(v,D),bt(.36,.36),Q([0,0,0],[0,N,0],.084,_,9),W(0,.71,0,.32,1.42,.32,y),W(0,N,0,1.9,.12,.12,T);for(let L=-1;L<2;L++)for(let I=0;I<2;I++)W(L*.565,N+.18+I*.396,.1,.546,.378,.186,A),W(L*.565,N+.18+I*.396,.21,.46,.306,.05,F,E)}function ht(v,D,N,L){Q([v,D,N],[v,D+L,N],.05,y),Q([v,D+L,N],[v,D+L+1.21,N],.017,T);for(let I=0;I<5;I++)W(v,D+L-.23-I*.26,N,1.11-I*.14,.028,.034,_);W(v,D+L+.09,N,.09,.132,.09,16730912,E)}function ct(v,D,N,L,I=0){K(v,D,N);let V=6.06,q=2.59,st=2.44;I||bt(V,st),W(0,I+q/2,0,V-.11,q-.09,st-.168,L,f,[.62,.62,.85,.85]);for(let lt of[-1,1]){let nt=(at,wt,At)=>[lt*at,I+wt,lt*At];for(let at=0;at<20;at++){let wt=(at-10)*.29+.031,At=[[wt,1.138],[wt+.04,1.189],[wt+.16,1.189],[wt+.21,1.138]];for(let Mt=1;Mt<4;Mt++){let[Lt,X]=At[Mt-1],[xt,Et]=At[Mt],Pt=e(.3,.5),_t=Mt===2?e(.88,1.08):.75;ft(f,[nt(Lt,.103,X),nt(xt,.103,Et),nt(xt,2.48,Et),nt(Lt,2.48,X)],L,(xt-Lt)*.64,1.3,[_t*.72,_t*.72,_t,_t],(Lt+3.1)*.65,Pt)}}W(0,I+.078,lt*1.155,V,.155,.132,L),W(0,I+2.52,lt*1.155,V,.14,.132,L);for(let at of[-1,1]){W(at*2.941,I+1.29,lt*1.149,.176,2.56,.156,L);for(let wt of[.08,2.51])W(at*2.94,I+wt,lt*1.151,.19,.16,.172,T),W(at*2.94,I+wt,lt*1.244,.087,.07,.012,A),W(at*2.69,I+wt,lt*1.225,.21,.093,.017,w)}W(3*lt,I+1.29,0,.052,q-.164,st-.17,y);for(let at of[-1,1]){W(3.045*lt,I+1.297,at*.559,.079,q-.24,1.081,L);for(let wt=0;wt<5;wt++)W(3.09*lt,I+.37+wt*.465,at*.559,.028,.308,.88,L,f,[.7,.7,.84,.84]);for(let wt=0;wt<4;wt++)W(lt*3.108,I+.37+wt*.614,at*1.074,.042,.101,.251,_);for(let wt of[.167,.856]){let At=at*wt;Q([3.147*lt,I+.035,At],[3.147*lt,I+2.55,At],.022,_);for(let Mt of[.16,.77,1.9,2.46])W(3.147*lt,I+Mt,At,.092,.057,.085,T);W(3.176*lt,I+.941,at*(wt>.5?.741:.283),.04,.062,.27,_)}}}j(-2.154,I+2.082,1.207,1.073,.385,4),!I&&v>0&&D<0&&j(.57,I+1.39,1.207,1.644,1.415,1,14605256),W(2.42,I+.84,1.2,.444,.535,.013,13945526),W(2.42,I+1.021,1.211,.389,.092,.009,R);for(let lt=0;lt<6;lt++)W(2.42,I+.91-lt*.045,1.211,.329,.017,.007,T)}function ot(v,D,N,L,I,V=6054742){for(let q=0;q<I;q++){let st=N+q*.622;K(v+e(-.043,.043),D+e(-.04,.04),L+e(-.048,.048)),st||bt(1.23,.83),W(0,st+.297,0,1.23,.54,.832,V),W(0,st+.548,0,1.26,.116,.858,V),W(0,st+.471,0,1.245,.024,.85,y);for(let lt of[-1,1]){for(let nt of[-1,1]){W(.557*lt,st+.3,.364*nt,.143,.6,.131,T);for(let at of[.065,.566])W(.559*lt,st+at,.356*nt,.154,.115,.16,y)}W(.309*lt,st+.444,.441,.104,.154,.034,y),W(.309*lt,st+.433,.462,.059,.093,.014,_);for(let nt=0;nt<2;nt++)W((.286+nt*.143)*lt,st+.224,.421,.084,.257,.012,y)}W(0,st+.256,.422,.318,.156,.016,y),W(0,st+.263,.438,.27,.04,.03,_),W(.071,st+.53,.432,.252,.078,.016,F)}}function rt(v,D,N,L,I){W(v,D,N,L+.091,I+.077,.156,T),W(v,D,N+.082,L,I,.018,A);for(let V=.045;V<I;V+=.085)W(v,D-I/2+V,N+.099,L,.031,.064,_)}function mt(v,D,N,L,I=1.42,V=1.05){W(v,D,N,V*L+.11,I+.15,.128,y);for(let q=0;q<L;q++){let st=v+(q+.5-L/2)*V;W(st,D,N+.065,V-.052,I,.03,e()<.28?7438466:4610915,d),W(st,D+.19*I,N+.085,V,.041,.046,T)}W(v,D-I/2-.063,N+.061,L*V+.34,.079,.215,_)}function gt(v,D,N,L){K(v,D,N),bt(16.03,8.52,0,-4.108);let I=L?U:8425097;W(0,3.54,-4.29,16,7.08,8.52,I),W(0,1.97,-4.257,16.09,3.94,8.57,b,m);for(let V=0;V<8;V++){let q=-7+V*2;W(q,2.014,.06,1.989,3.948,.081,V===7||V===6?8095106:M,m,[.7,.7,1,1]),W(q,3.911,.123,1.987,.129,.072,T);for(let st of[-1,1])for(let lt of[.48,1.43,2.73,3.51])W(q+.868*st,lt,.113,.034,.034,.024,T);V<6&&mt(q,5.575,.086,2,1.18,.997)}for(let V=0;V<88;V++){let q=V*.1818-7.9;W(q,5.511,.008,.047,3.088,.057,I)}for(let V of[-1,1]){for(let q=0;q<5;q++)W(8.039*V,3.492,-.114-q*2.046,.102,7.017,.183,T);for(let q=0;q<43;q++)W(8.028*V,5.5,-q*.197-.112,.061,3.02,.054,I);for(let q of[.27,3.94,6.94])W(V*8.01,q,-4.263,.132,.13,8.62,T)}W(0,6.85,.055,16.17,.348,.169,y),W(0,7.05,-4.15,16.57,.219,9.264,T),W(0,7.165,-4.15,16.59,.091,9.291,_),W(0,7.094,.489,16.65,.093,.068,F);for(let V=0;V<13;V++)W(V*1.28-7.682,6.846,.213,.088,.33,.562,y);for(let V of[-4.94,1.19]){W(V,1.846,.144,5.27,3.69,.105,A),W(V,1.827,.209,4.87,3.47,.038,T);for(let q=0;q<26;q++){let st=q<2?w:8488835;W(V,.168+q*.129,.24,4.849,.118,.043,st,f,[.67,.67,.91,.91])}for(let q of[-1,1]){W(V+q*2.539,1.873,.292,.169,3.737,.33,y),W(V+q*2.457,1.831,.436,.079,3.553,.094,_),W(V+q*2.541,.739,.47,.175,1.377,.036,w);for(let st=0;st<3;st++)W(V+q*2.541,.328+st*.391,.497,.176,.153,.022,y)}W(V,3.58,.356,5.31,.302,.52,T),Yt(V,3.582,.588,1.52),j(V,2.133,.263,2.36,.361,3,13814460)}W(-1.95,4.002,.689,12.068,.173,1.336,T),W(-1.95,3.921,1.323,12.159,.251,.139,y);for(let V=0;V<5;V++){let q=-7.821+V*2.94;Q([q,3.14,.136],[q,3.915,1.288],.057,y),W(q,3.808,.713,.162,.13,1.361,T)}Ct(-1.987,4.071,1.35,12.05,.975),W(5.967,4.696,.094,3.901,4.632,.157,7569017,m),j(5.901,4.649,.183,3.411,3.184,L),j(5.9,6.349,.182,2.41,.295,6),W(5.043,1.184,.152,1.341,2.373,.144,y),W(5.04,1.17,.234,1.175,2.259,.041,U),W(5.051,1.798,.261,.777,.532,.052,2504507,d),W(5.448,1.031,.289,.214,.045,.104,_),Yt(5.021,2.539,.262),rt(6.711,1.948,.224,1.151,.509),W(6.726,1.144,.24,1.16,.452,.093,y),j(6.726,1.144,.294,1.113,.404,5);for(let V of[-7.93,-1.899,3.986,7.812]){Q([V,.05,.342],[V,6.989,.342],.071,_,9);for(let q=1;q<7;q++)W(V,q+.082,.342,.193,.054,.191,T)}W(-3.06,7.74,-2.14,4.177,1.08,2.612,U),rt(-3.057,7.756,-.813,3.824,.756);for(let V of[-5.89,1.359])Q([V,7.08,-1.51],[V,8.824,-1.51],.192,T,11),Q([V,8.79,-1.51],[V,8.94,-1.51],.24,y,11);Ct(4.024,7.196,-.12,7.814,.85,T),ht(4.871,7.04,-1.332,3.524),dt([-5.89,8.61,-1.45],[4.871,9.39,-1.33],1.031),dt([4.871,9.56,-1.33],[7.864,7.123,-.13],.441)}function vt(v,D,N,L){K(v,D,N);for(let I of[-1,1]){for(let V of[-1,1])W(I*1.78,L*.5,V*1.57,.246,L,.246,y),Q([I*1.78,.09,V*1.57],[-I*1.78,L,V*1.57],.063,T),Q([I*1.78,.09,V*1.57],[I*1.78,L,-V*1.57],.063,T),W(I*1.78,.451,V*1.57,.57,.91,.57,b,m);W(I*1.78,L*.52,0,.273,.221,3.54,T),W(0,L*.52,I*1.57,3.92,.221,.273,T),W(-1.411+I*.296,L*.5,1.899,.051,L,.055,_)}for(let I=.13;I<L;I+=.327)W(-1.411,I,1.899,.624,.038,.038,_);W(0,L,0,6.525,.32,5.547,y),W(0,L+.179,0,6.614,.121,5.621,M),W(0,L+1.486,-.413,4.604,2.52,3.866,b,m),W(0,L+1.852,-.403,4.742,1.427,3.943,3490631,d),mt(0,L+1.841,1.649,5,1.292,.94),W(0,L+2.766,-.391,5.292,.402,4.47,y),W(0,L+2.963,-.338,5.491,.145,4.681,_),W(0,L+2.786,1.853,5.287,.157,.046,w),Ct(0,L+.24,2.656,6.351,.94,T);for(let I of[-1,1]){for(let V=0;V<5;V++)W(I*2.39,L+1.866,V*.935-2.27,.13,1.431,.09,T);for(let V=0;V<4;V++)W(I*3.157,L+.692,V*1.735-2.566,.05,.956,.05,T);for(let V=0;V<2;V++)W(I*3.157,L+.705+V*.461,0,.045,.045,5.33,T)}Yt(-2.272,L-.136,2.91),ht(1.661,L+3,-.596,3.764),Q([-1.83,L+3,-.484],[-1.83,L+4.89,-.484],.033,y),W(-1.834,L+4.042,-.499,.37,1.195,.191,F)}function zt(v,D){K(v,D),bt(1.94,.61,.646);for(let N=0;N<3;N++){let L=N===0?R:B,I=N*.646;Q([I,0,0],[I,.89,0],.289,L,16);for(let V of[.037,.253,.621,.904])Q([I,V-.027,0],[I,V,0],.303,y,16);Q([I,.441,0],[I,.552,0],.292,F,16)}}function Bt(v,D,N,L){K(v,D),Q([0,0,0],[0,L,0],N,F,24);for(let I=.4;I<L;I+=2.4)Q([0,I-.11,0],[0,I,0],N+.026,T,24);Q([0,L*.69,0],[0,L*.83,0],N+.04,U,24),Q([0,L,0],[0,L+.21,0],N+.18,_,24);for(let I=0;I<18;I++){let V=st=>[N*s(st),L+1.09,N*n(st)],q=I*r/9;Q(V(q),V(q+r/9),.044,y),Q(V(q),[N*s(q),L,N*n(q)],.036,y)}Q([.1,0,N+.12],[.1,L+.7,N+.12],.126,T),Q([.1,L+.7,N+.12],[.1,L+.7,.4],.126,T),Q([.1,L+.7,.4],[.1,L,.4],.126,T)}function P(v,D,N){K(v,D,N);for(let L of[-1,1]){W(L*1.02,7.31,0,.376,14.62,1.896,T);for(let I=0;I<6;I++)Q([L*1.02,2.362*I,1],[-L*1.02,2.362*(I+1),1],.113,T);W(0,14.84,L*.816,27.13,.185,.213,w),W(0,16.363,L*.816,27.13,.185,.213,w);for(let I=0;I<22;I++){let V=q=>[1.234*q-13.573,14.84+q%2*1.522,L*.816];Q(V(I),V(I+1),.072,w)}Q([L*1.02,14.62,0],[.124,20.433,0],.148,_),Q([L*11.51,16.36,0],[.124,20.433,0],.047,y)}W(.124,20.494,0,.621,.328,.405,R),W(-10.472,14.539,0,4.91,2.952,2.407,b),W(1.21,13.735,1.736,2.677,2.074,1.981,T),W(1.267,14.014,1.788,2.731,1.104,2.005,2438204,d),W(9.189,14.748,0,2.115,.664,2.098,T);for(let L of[-1,1])Q([9.189+L*.636,14.748,0],[9.189+L*.212,10.06,0],.031,y);W(9.189,9.748,0,.739,.715,.814,T)}gt(-12.31,-13.225,0,0),kt(2.4,-13.13,0,5),vt(8.983,-24.39,-.354,6.92),O(-3.376,-13.711,8.05),O(15.51,-12.077,7.009),K(0,0),dt([-3.376,7.67,-13.711],[8.49,9.728,-23.901],1.404),dt([-3.376,7.535,-13.711],[8.49,9.55,-23.901],1.68),dt([-3.376,7.21,-13.711],[-7.61,8.631,-14.5],.564),dt([10.63,9.67,-24.19],[15.51,6.831,-12.077],1.026),ct(8.554,-9.327,-.237,B),ct(12.509,-12.779,-.237,11823176),ct(12.509,-12.779,-.237,b,2.59),St(-2.81,-9.362,.073),St(-.176,-9.471,-.009),St(3.911,-9.293,-.206),ot(-5.238,-9.337,0,.33,2),ot(-6.302,-8.355,0,.023,1),ot(6.649,-6.862,0,-.478,2,8221788),ot(8.062,-6.404,0,-.375,1),zt(-10.491,-9.26),kt(13.71,.868,-r/2,8),kt(-13.945,-.28,r/2,9),ct(-10.417,-4.114,1.257,10574146),ct(-10.417,-4.114,1.257,10001808,2.59),ct(-11.724,4.151,1.679,B),vt(-19.558,3.71,1.373,6.48),ot(-7.984,.076,0,1.281,2),St(-8.274,2.556,1.616),St(-8.106,5.141,1.704),ct(10.726,3.901,-1.363,10442041),ot(8.766,-4.055,0,-1.135,3),ot(8.673,-2.62,0,-1.423,2),St(8.319,-.314,-1.528),zt(8.385,2.172),gt(6.671,15.841,r,1),kt(-8.047,13.335,r,5),O(-9.01,12.917,8.373),ct(-5.596,10.622,2.992,U),ot(-.081,9.358,0,-.676,2),St(2.466,8.984,3.035),St(5.154,8.949,3.148),St(-8.192,7.655,2.517),K(0,0),dt([-9.01,8.216,12.917],[1.811,8.891,17.177],1.24),dt([-9.01,8.279,12.917],[-19.213,9.171,3.629],1.184),dt([-19.213,9.171,3.629],[-15,7.221,-14],1.54),Bt(24.61,-6.035,3.1,9.3),Bt(23.101,1.57,3.564,10.7),Bt(-30.452,19.41,5.078,12.83),P(25.931,-41.036,-.207),P(-11.051,44.142,-.77);for(let v=0;v<27;v++){let D=r*2*(v+.33)/27;if(D<.165||D>2*r-.17)continue;let N=e(39,53),L=e(7.5,12),I=e(4.301,8.993);K(N*n(D),-N*s(D),-D),W(0,I*.5,0,L,I,7.071,v%2?_:U),W(0,I,0,L+.368,.391,7.391,T),W(0,I-.84,3.539,L-.319,.867,.064,y);for(let V=0;V<8;V++)W(L*((V+.5)/8-.5),I-.838,3.601,.099,.96,.077,T);if(v%3===0&&ht(.84,I,.41,e(1,5)),v%5===1){Q([2,I,0],[2,I+6.6,0],.519,b,10);for(let V=0;V<3;V++)Q([2,I+4.5+V*.793,0],[2,I+4.84+V*.793,0],.531,R,10)}}for(let{mat:v,p:D,uv:N,rgb:L,idx:I,cast:V}of u){if(!I.length)continue;let q=new se;q.setIndex(I),q.setAttribute("position",new qt(D,3)),q.setAttribute("color",new qt(L,3)),q.setAttribute("uv",new qt(N,2)),q.computeVertexNormals();let st=new Wt(q,v);st.castShadow=st.receiveShadow=V,st.matrixAutoUpdate=!1,i.add(st)}}var Sr=Math.PI*2;function Dd(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function S_(){let i=document.createElement("canvas"),t=2048;i.width=i.height=t;let e=i.getContext("2d"),n=Dd(8492),s="#f2e7ca",r="#efac37",o="#161614";e.translate(t/2,t/2);let a=(h,u,p,f,m)=>{e.fillStyle=m,e.fillRect(h,u,p,f)},l=(h,u,p,f=0,m=Sr)=>{e.strokeStyle=p,e.lineWidth=u,e.beginPath(),e.arc(0,0,h,f,m),e.stroke()};e.globalAlpha=.77,l(632,9,r),l(648,2.4,s),e.save();for(let h=0;h<64;h++)e.rotate(Sr/64),h%8===0?(a(-3,583,6,40,s),a(-20,595,40,4,s),e.fillStyle=s,e.font="900 36px Arial",e.textAlign="center",e.fillText("0"+(h/8+1),0,702)):a(-1.5,610,3,13,s),h%2===0&&l(600,2,s,.02,.146),h%16>2&&h%16<14&&l(665,15,r,.03,.078);e.restore(),e.globalAlpha=.55;for(let h=0;h<4;h++){e.rotate(Sr/4),l(236,5,s,.14,Sr/4-.14),a(-23,233,46,6,s),a(-3,225,6,38,s);for(let u=0;u<4;u++)a(-2,300+75*u,4,22,s);a(740,-360,7,720,r),a(750,-360,2,720,r),e.save(),e.translate(783,0),e.transform(1,-.77,0,1,0,0);for(let u=-6;u<=6;u++)a(-18,u*54,36,19,r);e.restore()}l(65,3,s),a(-13,-2,26,4,s),a(-2,-13,4,26,s);for(let h=0;h<11;h++){e.save(),e.rotate(n()*Sr),e.translate(n()*1100-550,1400);let u=780+n()*450;for(let p=0;p<2;p++)for(let f=0;f<24;f++)e.globalAlpha=.04+n()*.11,l(u+p*175+f,n()*3,o,4.14+n()*.32,4.9+n()*.4);e.restore()}e.globalAlpha=.64;for(let h=0;h<2;h++){for(let u=-1e3;u<=1e3;u+=400){a(u-1,-1024,2,2048,o),a(u+1,-1024,1,2048,"#b4b1a7");for(let p=0;p<95;p++)a(u-n()*3,-1024+n()*2048,n()*6,n()*11,o);for(let p=0;p<32;p++){e.beginPath();let f=u,m=-1e3+n()*2e3;e.moveTo(f,m);let x=n()-.5;for(let g=0;g<7;g++)f+=x*7+(n()-.5)*8,m+=4*n(),e.lineTo(f,m);e.strokeStyle=o,e.lineWidth=.2+n(),e.stroke()}}e.rotate(Sr/4)}e.globalCompositeOperation="destination-out";for(let h=0;h<17500;h++)e.globalAlpha=n(),a(n()*t-1024,n()*t-1024,n()*5+.5,n()*3+1,o);let c=new rn(i);return c.colorSpace=_e,c.anisotropy=4,c}function T_(i){let t=(o,a,l=!1)=>{let c=Io(o,a);return l&&(c.colorSpace=_e),c.wrapS=c.wrapT=Fe,c.repeat.setScalar(40),c.anisotropy=4,c},e=S_(),n=t(wd,Cd),s=new Pe({map:t(Sd,Ed,!0),normalMap:t(Td,Ad),normalScale:new yt(.86,.86),roughness:.93,roughnessMap:n,aoMap:n,aoMapIntensity:.81});s.onBeforeCompile=o=>{o.uniforms.striping={value:e},o.fragmentShader=`uniform sampler2D striping;
`+o.fragmentShader.replace("#include <map_fragment>",`
      vec3 paving=texture2D(map,vMapUv).rgb;
      float detail=dot(paving,vec3(.30,.59,.11));
      vec3 macro=texture2D(map,vMapUv.yx*.347+.19).rgb;
      float dust=smoothstep(.12,.34,macro.r);
      vec3 albedo=mix(paving,vec3(detail),.77)*vec3(.94,1.,1.02);
      albedo*=.645+dust*.49;
      vec4 decal=texture2D(striping,(vMapUv-20.)*(4./20.48)+.5);
      float wear=smoothstep(.057,.24,detail+.48*(macro.r-.19));
      albedo=mix(albedo,decal.rgb*(.54+detail*2.35),decal.a*(.18+wear*.78));
      diffuseColor.rgb*=albedo;
    `)};let r=new Wt(new ke(160,160),s);r.rotation.x=-Math.PI*.5,r.receiveShadow=!0,i.add(r)}function w_(i){let e=Dd(237),n=new se,s=new fe(new Float32Array(288),3);n.setAttribute("position",s);let r=Array.from({length:96},()=>[e()*28,e()*4,e()*24-12,e()*.48+.2]),o=new to(n,new tr({color:16770746,size:.016,opacity:.32,transparent:!0,depthWrite:!1,blending:mn}));return o.frustumCulled=!1,i.add(o),a=>{for(let l=0;l<96;l++){let[c,h,u,p]=r[l];s.setXYZ(l,(c+a*p)%28-14,h+.25*Math.sin(l+p*a),u+.34*Math.cos(l+p*a))}s.needsUpdate=!0}}function Ld(i){return i.fog=new jr(12899031,.022),i.background=new Nt(12637664),T_(i),Id(i),Pd(i),{update:w_(i)}}Je();qc();var{sin:yn,cos:Gn,PI:_n,abs:Ts,pow:E_,sign:A_}=Math,Nd=2*_n,Fd=i=>Math.max(0,Math.min(1,i));function C_(){let i=58547,t=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;function e(n,s,r,o){let l=new Uint8Array(262144),c=(u,p,f)=>{let m=((p&255)*256+(u&255))*4;l[m]=l[m+1]=l[m+2]=Math.round(255*Fd(f)),l[m+3]=255};for(let u=0;u<256;u++)for(let p=0;p<256;p++){let f=t()-.5,m=(g,d)=>Gn(g*_n/4)*.21+Gn(d*_n/8)*.1,x;if(n==="cloth"){let g=(p>>2)+(u>>2)&1;x=.68+f*.38+(g?m(p,u):m(u,p))+.046*yn((p+u)*_n/32)}else if(n==="fiber"){let g=((p>>2)-(u>>2)&3)<2;x=(g?.74:.47)+.08*Gn(_n*(g?p:u))+.15*Gn((g?p:u)*_n/2)+f*.13}else x=.8+f*.24+.05*Gn((p+u)*_n/128)*yn(p*_n/32)+.064*yn((p-u)*_n/16)*Gn(u*_n/8);c(p,u,x)}if(n==="metal")for(let u=0;u<90;u++){let p=t()*256,f=t()*256,m=t()*Nd,x=t()**3*44+1;for(let g=0;g<x;g++){let d=Math.round(p+yn(m)*g),E=Math.round(f+Gn(m)*g);t()>.15&&(c(d,E,.13+t()*.45),c(d,E+1,.98))}}let h=new Qe(l,256,256);return h.wrapS=h.wrapT=Fe,h.anisotropy=4,h.magFilter=Ee,h.minFilter=Ye,h.generateMipmaps=!0,h.needsUpdate=!0,new Pe({vertexColors:!0,metalness:s,roughness:r,map:h,bumpMap:h,bumpScale:o})}return{cloth:e("cloth",.04,.91,.28),rubber:e("rubber",.08,.72,.125),fiber:e("fiber",.37,.38,.16),metal:e("metal",.57,.52,.24),led:new Qt({vertexColors:!0,toneMapped:!1})}}function Vn(i,t=.78,e=28){let n=[],s=[],r=l=>A_(l)*E_(Ts(l),t);function o([l,c,h,u=0,p=0]){for(let f=0;f<e;f++){let m=f*Nd/e;n.push(p+c*r(Gn(m)),u+h*r(yn(m)),l)}}i.forEach((l,c)=>{if(o(l),!!c)for(let h=0;h<e;h++){let u=(c-1)*e+h,p=(c-1)*e+(h+1)%e;s.push(u,p,p+e,u,p+e,u+e)}});for(let l of[0,1]){let c=n.length/3;o(i[l?i.length-1:0]);for(let h=1;h<e-1;h++)s.push(c,c+h+l,c+h+1-l)}let a=new se;return a.setAttribute("position",new qt(n,3)),a.setIndex(s),a.computeVertexNormals(),a}function Ud(i,t){let e=new ae,n={cloth:[],rubber:[],fiber:[],metal:[],led:[]},s=3423036,r=1251354,o=2370092,a=4738895,l=11314316,c=8555145,h=4673360,u=t?12627342:10196094,p=t?8878949:7630427,f=t?10289136:5363130,m=15307061,x=new Nt;function g(_,A,M,b=0,w=0,R=0,B=0,U=0,F=0){M.index&&(M=M.toNonIndexed());let G=M.attributes.position,z=M.attributes.normal,Z=new Float32Array(G.count*3),H=new Float32Array(G.count*2);x.setHex(A);let tt=_==="fiber"?1/72:_==="metal"?1/114:1/88;for(let Y=0;Y<G.count;Y+=3){let K=Ts(z.getX(Y)+z.getX(Y+1)+z.getX(Y+2)),ft=Ts(z.getY(Y)+z.getY(Y+1)+z.getY(Y+2)),bt=Ts(z.getZ(Y)+z.getZ(Y+1)+z.getZ(Y+2));for(let ut=Y;ut<Y+3;ut++){let W=G.getX(ut)+b,j=G.getY(ut)+w,Q=G.getZ(ut)+R,dt=K>ft&&K>bt?j:W,Ct=bt>=K&&bt>=ft?j:Q;H[2*ut]=(dt+Ct*.39)*tt,H[2*ut+1]=(Ct-dt*.39)*tt;let St=1-Math.max(Ts(z.getX(ut)),Ts(z.getY(ut)),Ts(z.getZ(ut))),kt=_==="metal"?St*(.2+.17*yn(W*22+j*19+Q*43)):0,Yt=_==="led"?1:.81+.19*Fd((j+21)/76);Z[ut*3]=x.r*Yt+kt,Z[ut*3+1]=x.g*Yt+kt,Z[ut*3+2]=x.b*Yt+kt}}M.setAttribute("uv",new fe(H,2)),M.setAttribute("color",new fe(Z,3)),B&&M.rotateX(B),U&&M.rotateY(U),F&&M.rotateZ(F),M.translate(b,w,R),n[_].push(M)}function d(_,A,M,b,w,R,B,U,F=0,G=0,z=0,Z=0){let H=F?new Vi(R,B,U,F>6?2:1,F):new Oe(R,B,U);g(_,A,H,M,b,w,G,z,Z)}function E(_,A,M,b){let w=new Bi(b.map(R=>new k(...R)));g(_,A,new cs(w,Math.max(8,b.length*3),M,6,!1))}function S(_,A,M,b,w,R,B,U=0,F=16){g(_,A,new ze(R*.94,R,B,F),M,b,w,0,0,-U*_n/2)}function y(_,A,M,b=0,w=3.4){S("rubber",r,_,A,M,w*1.35,1.8,b),S("metal",c,_+b*1.1,A+(b?0:1.1),M,w,1.8,b,10),S("rubber",r,_+b*2,A+(b?0:2),M,w*.53,.6,b,6)}function T(_,A,M,b,w=0){for(let R=0;R<b;R+=4)d("cloth",l,_+R*yn(w),A,M+R*Gn(w),.9,.7,2.1,0,0,w)}g("cloth",s,Vn([[-62,49,32,1],[-45,61,44],[-22,66,46],[2,65,46],[30,61,42],[48,56,39],[65,51,36],[92,47,37]],.69)),g("rubber",o,Vn([[-28,49,21,-24],[2,64,28,-20],[39,55,26,-18],[57,46,16,-14]])),g("cloth",s,Vn([[-45,15,12,-49,-56],[-31,22,20,-42,-62],[-9,22,25,-25,-68],[9,21,26,-8,-65],[29,19,24,-4,-57],[47,12,19,-6,-48],[54,8,12,-11,-39]])),d("rubber",o,-50,-50,-34,72,37,43,17,.15,.04,-.42),d("cloth",a,-49,-53,-35,68,34,41,16,.21,.03,-.43),d("rubber",o,-80,-16,0,17,40,52,7,-.51,0,-.17),d("rubber",a,-84,-17,0,13,35,48,6,-.51,0,-.17),E("rubber",r,1.8,[[-77,-39,-23],[-84,-16,-15],[-81,7,6],[-73,13,23],[-57,14,44]]);for(let _=0;_<4;_++)d("rubber",r,-90,-24+4*_,-11+7*_,2,20,2,0,-.51,0,-.17);for(let _=0;_<4;_++){let A=[-48,-15,17,46][_],M=[1,4,0,-7][_],b=[-49,-51,-45,-33][_],w=[34,34,32,29][_],R=[.18,.03,-.09,-.28][_];d("cloth",s,A,M-2,b,w,88,49,13,.1,0,R),d("rubber",o,A,M-37,b+10,w-.7,39,55,11,.16,0,R),d("cloth",a,A*.97,M-44,b+23,w-1,31,46,11,.14,0,R),d("rubber",o,A,M+22,b+3,w,60,55,12,.24,0,R),d("cloth",s,A,M+33,b+3,w+1,43,56,13,.24,0,R),d("rubber",r,A,M+43,b+3,w+1,33,54,12,.36,0,R),d("fiber",t?c:6317926,A,M+48,b+3,w-2,28,52,12,.36,0,R);for(let B=0;B<3;B++)d("rubber",a,A+B*R*4,M+43-7*B,b+29+B*5,w-6,9,7,3,.32,0,R);for(let B=0;B<2;B++)d("rubber",r,A,M-3-B*7,b-23,w-11,4,4,1,.12,0,R);t&&(d("metal",u,A,M+57,b-2,w-5,16,36,6,.35,0,R),d("led",f,A,M+64,b-3,w-11,3,6,1,.35,0,R))}d("cloth",s,0,35,10,113,26,91,12,.115),d("rubber",r,0,44,12,94,15,73,6,.1),d("rubber",a,0,49,11,88,12,70,6,.1);for(let _=0;_<5;_++)d("rubber",r,0,55.8-_,-11+9*_,42-Math.abs(_-2)*5,4,4,1,.1);for(let _ of[-1,1]){d("rubber",o,41*_,47,13,27,17,78,6,.105,-_*.16,-_*.16),d("metal",p,41*_,52,12,24,13,72,5,.105,-_*.16,-_*.16),d("metal",u,40*_,56,11,20,8,65,3,.105,-_*.16,-_*.16),d("metal",h,41*_,61,8,4,2.4,28,1,.105,-_*.16,-_*.16),y(44*_,63,-12),y(36*_,57.4,34),E("rubber",o,1.4,[[_*60,31,-22],[_*59,34,6],[_*51,33,34],[_*42,32,54]]),T(_*57,36,-14,50,-_*.19);let A=_<0?29:19;d("rubber",r,_*60,A,15,16,36,52,6,.12,0,-_*.11),S("metal",p,_*68,A,14,16,8,_,12),S("metal",h,_*73,A,14,12,4,_),S("metal",c,_*76,A,14,8,3,_,10),y(_*78,A,14,_,4)}d("cloth",r,0,56,19,57,9,23,3,.1),d("metal",h,0,60,19,49,5,20,2,.1),d("rubber",r,0,62,19,44,3,14,1,.1);for(let _=0;_<4;_++)d("led",_===3&&!t?14981447:f,(_-1.5)*9,64,19,6,1.2,4,0,.1,.25);g("rubber",o,Vn([[40,44,34],[58,52,40],[88,46,39],[115,55,47],[170,61,55]]));for(let _=0;_<4;_++){let A=52+_*6;g("rubber",_===3?r:s,Vn([[A,50,37],[A+2,55,43],[A+5,53,40]]))}g("cloth",s,Vn([[72,53,41],[77,56,47],[108,58,50],[111,54,47]]));for(let _ of[77,104])g("rubber",r,Vn([[_,56,46],[_+2,58,50],[_+4,57,47]]));d("cloth",p,-4,46,91,82,12,30,4,-.085),T(-40,51.25,80,74,_n/2),T(-40,53.15,102,74,_n/2),d("metal",h,12,51,91,36,12,35,4,-.085),d("rubber",o,12,56,91,27,7,27,3,-.085);for(let _=0;_<3;_++)d("metal",c,4+_*8,59,91,3,3,18,1,-.085);d("cloth",m,-27,52,91,8,2,27,1,-.085),d("rubber",r,-54,3,90,16,42,37,6),d("metal",h,-61,3,90,8,39,30,3),y(-65,3,90,-1,5),g("cloth",s,Vn([[107,51,44],[121,56,53],[178,62,58],[273,77,73],[320,80,74],[348,78,73],[351,82,76],[359,77,72],[367,82,75],[389,73,68],[419,78,73],[500,77,74],[790,92,87],[1040,108,97]])),g("rubber",o,Vn([[275,78,72],[280,89,85],[313,91,86],[320,79,75]])),g("cloth",p,Vn([[285,89,85],[288,91,87],[307,92,87],[310,90,86]])),d("rubber",r,-49,76,296,54,10,33,3,0,0,.54),d("metal",h,-52,81,296,46,9,25,3,0,0,.54);for(let _=0;_<3;_++){let A=112+_*7,M=59+_;g("rubber",o,Vn([[A,M-4,M-8],[A+2,M,M-5],[A+6,M-1,M-6]]))}for(let _ of[-1,1])d("rubber",o,45*_,38,217,58,24,171,8,-.1,.052*_,-_*.78),d("metal",p,47*_,44,214,55,17,166,7,-.1,.052*_,-_*.78),d("metal",u,50*_,46,214,43,14,151,5,-.1,.052*_,-_*.78),d("metal",h,55*_,48,207,16,13,108,5,-.1,.05*_,-_*.78),d("metal",c,58*_,51,206,7,7,96,3,-.1,.052*_,-_*.78);d("rubber",r,0,58,215,58,17,183,6,-.111),d("metal",u,0,65,215,50,13,175,5,-.111),d("metal",h,0,71,217,22,6,125,2,-.111);for(let _=0;_<5;_++)d("rubber",r,0,70+_*1.2,174+_*11,16,3,5,1,-.111);if(t)for(let _ of[-1,1])d("metal",h,_*65,39,97,32,32,192,9,-.08,_*.07),d("metal",u,_*66,54,77,30,18,159,6,-.08,_*.07),d("metal",r,_*66,63,78,20,7,120,2,-.08,_*.07),d("led",f,_*66,67,78,8,3,103,1,-.08,_*.07),d("metal",c,_*75,23,43,20,20,83,8,-.08,_*.07),d("led",f,_*85,23,43,2,6,73,1,-.08,_*.07);for(let[_,A]of Object.entries(n)){let M=new Wt(_s(A),i[_]);M.name=_,e.add(M)}return e}function Bd(i){let t=C_(),e=Ud(t,!1),n=Ud(t,!0),s=new ae;s.name="Gauntlet viewmodel",i.add(s);let r=[];for(let a of[-1,1]){let l=new ae;l.scale.x=a;let c=e.clone(),h=n.clone();l.add(c,h),s.add(l),r.push({side:a,hand:c,god:h})}let o=(a,l={})=>{let{guard:c=0,walk:h=0,hit:u=0,ko:p=0,wind:f=0,strike:m=0,lean:x=0,heavy:g=!1,spirit:d=0,barrage:E=0}=l,S=i.aspect,y=Math.min(1,Math.pow(S/1.53,.81)),T=Math.min(.372,S*.176),_=yn(14*a)*.008*h+yn(2.8*a)*.004,A=u*.037+p*.53,M=g?1.12:1;for(let{side:b,hand:w,god:R}of r){let B=l.side===b,U=B?m:0,F=B?f:0,G=B?0:m,z=yn(a*7)*b*h,Z=.29*U*M,H=.064+.085*y+.009*b,tt=d*(.35+.65*E);if(w.position.set(T*(1-.63*c-.77*U+.17*G+.12*F+.05*tt)+b*y*(.018*x+.011*yn(7*a)*h),-H+_+.013*z+(.106*y+.047)*U+H*.9*c-.044*F-A-.053*tt,-.528-Z+.033*c+.031*F+.018*z+.025*tt+.023*G),w.rotation.set(.93-.58*U+.25*c+.09*z+.15*F-.08*u,.22+.22*U+.09*c-.24*F+.1*z+.12*b*x,.15-.28*U-.16*c-.12*F+.05*z+.06*b,"YXZ"),w.scale.setScalar(y*.001*(1+U*.24+F*.04)),R.visible=d>.003,!R.visible)continue;let Y=a*(Math.PI/.104)+(b<0?Math.PI:0),K=E*Math.pow(.5+.5*Gn(Y),1.65),ft=Math.max(K,U*(1-.45*E)),bt=S*.258,ut=1-d;R.position.set(bt*(1+.58*ut-.9*ft-.4*c),.084+.085*y+.028*yn(3.2*a+b*1.1)-.155*ft+.03*E*yn(Y)-A+.075*ut,-.7-.51*ft+.036*Gn(2*a+b)+.17*ut),R.rotation.set(-.42+.17*ft+.18*c,.5+.35*ft,1.94-.2*ft,"YXZ"),R.scale.setScalar(.00134*y*(1+.66*ft)*(.35+.65*d))}};return o(0),{root:s,pose:o}}Gh();Vh();var{sin:Hn,cos:Lo,PI:Wd}=Math;function P_(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,3,64,64,64);e.addColorStop(0,"#000910f9"),e.addColorStop(.4,"#050a18a4"),e.addColorStop(1,"#080c1a00"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new rn(i),s=new ae;for(let[r,o,a,l,c,h]of[[0,0,1.75,1.15,.004,.53],[.31,-.27,.64,.76,.006,.93],[-.31,.27,.68,.79,.006,.93]]){let u=new Wt(new ke(a,l),new Qt({transparent:!0,map:n,opacity:h,depthWrite:!1}));u.rotation.x=-Wd/2,u.position.set(r,c,o),s.add(u)}return s}var Xi=()=>globalThis.scheduler?.yield?.()??new Promise(i=>setTimeout(i,0));async function Xd(i,t){let e=new dr({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"});e.autoClear=!1,Wc(e);let n=new vi,s=new Re(60,1,.04,220),r=new vi,o=new Re(60,1,.02,6);r.add(o);let a=yr(n,!0),l=yr(r),c=P_();Xc([n,r],!0,(Y,K)=>Io(Y,_d,K));let h=[yd,vd].map(Y=>{let K=Io(Y);return K.colorSpace=_e,K}),u=new vi;t("\u51C6\u5907\u8BAD\u7EC3\u573A"),await Xi();let p=Ld(n);await Xi();let f=xd(n),m=ad(n);await Xi(),t("\u88C5\u914D\u6B66\u5668");let x=fd(o);await Xi();let g=Bd(o);await Xi();let d=jc();n.add(d.root,c),await bd(),u.environment=n.environment,u.environmentIntensity=1.48,yr(u);let E=new jn(16741929,6.6);E.position.set(3.2,1.3,-1.7),u.add(E);let S=new jn(10216959,4.2);S.position.set(-4,1,-1.3),u.add(S);let y=new jn(16768419,3);y.position.set(3,2,-3),u.add(y);let T=!1,_=new k,A=new k,M=0,b=0,w=0,R=0,B=!1,U=1,F=1,G=0,z=0;function Z(Y,K,ft){let bt=Math.min(ft||devicePixelRatio||1,Math.sqrt(235e4/(Y*K)),2);if(G===Y&&z===K&&bt===F)return;G=Y,z=K,U=Y/K,F=bt,e.setDrawingBufferSize(G,z,F);let ut=h[U<=1?1:0],W=U/(ut.image.width/ut.image.height);ut.repeat.set(Math.min(1,W),Math.min(1,1/W)),ut.offset.set((1-ut.repeat.x)/2,(1-ut.repeat.y)/2),u.background=ut,s.aspect=o.aspect=U,s.updateProjectionMatrix(),o.updateProjectionMatrix()}function H(Y,K,ft,bt){M+=K;let ut=M,W=Y.p,j=Y.e,Q=ut;b*=Math.exp(-K*13),w=Hd(w,0,1-Math.exp(-K*17)),R*=Math.exp(-K*15);let dt=kh(W),Ct=kh(j),St=U<=1,kt=!0;if(m.root.visible=!ft&&Y.run,m.root.visible&&m.update(Y,ut,K),f.root.visible=!ft&&Y.type!=="duel",f.root.visible&&f.update(Y,ut,K),x.root.visible=!!Y.gun,g.root.visible=!Y.gun,ft){T||(u.add(d.root),T=!0);let O=.013*Hn(ut*.4),ht=St?Math.max(1.97,.99/U):1.49+Math.max(0,1.63-U)*.79,ct=St?.565:.736+Math.max(0,1.51-U)*.065,ot=ht*((ct-.5)*2)*Math.tan(Wd/8)*U;s.position.set(-ot+Hn(ut*.42)*.024,St?1.106:1.374+Lo(ut*.53)*.014,ht),s.rotation.set(St?.017:.035,O,St?0:-.042,"YXZ"),s.fov=45,d.root.position.set(0,0,0),d.root.rotation.y=-.59+.055*Hn(ut*.63),Object.assign(Ct,{spirit:0,guard:.05,walk:0,hit:0,strike:0,ko:0,wind:0,distance:ht,barrage:0}),kt=!1}else{T&&(n.add(d.root),c.visible=!0,T=!1);let O=Y.clash?1:0,ht=Y.foeYaw,ct=.065*W.hit,ot=.157*dt.guard-.085*dt.wind+.116*dt.strike,rt=Y.gun?0:.01*Hn(2*ut)+.024*W.walk*Hn(15*ut),mt=Y.gun?0:W.walk*.025*Lo(7*ut)+.051*W.lean,gt=1.53+W.y-.56*W.crouch+rt-.042*dt.guard-.02*dt.strike-ct-W.ko*.94,vt=ot+w,zt=-Hn(Y.yaw),Bt=-Lo(Y.yaw);s.position.set(W.x+zt*vt-Bt*mt+b*Hn(139*ut),gt+b*Hn(184*ut),W.z+Bt*vt+zt*mt);let P=Y.pitch+W.hit*.035+W.ko*.32;s.rotation.set(P+b*.36*Lo(155*ut),Y.yaw+b*.42*Hn(109*ut),-.068*W.lean+.006*Hn(9*ut)*dt.walk+W.ko*.23+.009*dt.strike*dt.side,"YXZ"),s.fov=66+Ai(1.08-U)*25+W.evade*18+O*4-22*(Y.ads||0),d.root.position.set(j.x,0,j.z),d.root.rotation.y=ht,Ct.distance=Y.d,Y.clash&&(Q=Y.clash.t),bt&&(dt.ko+=.41),Y.gun?(x.pose(Q,{...dt,ads:Y.ads,fire:Y.fire,reload:Y.reload,ammo:Y.ammo,aspect:U}),x.root.position.y-=.22*Y.swap/.16):(g.pose(Q,dt),g.root.position.y=-.22*(Y.swap||0)/.16),o.rotation.copy(s.rotation),o.position.y=Ai(W.vy/7.9,-1,1)*.025-.024*W.crouch}s.updateProjectionMatrix(),s.updateMatrixWorld(),d.pose(Q,Ct),c.position.copy(d.root.position),c.rotation.copy(d.root.rotation),a.position.copy(d.root.position),a.position.y=1.58,a.position.z-=1.4*Lo(d.root.rotation.y)*-1,a.position.x+=1.4*Hn(d.root.rotation.y),a.color.setHex(B?16732962:16569221),a.intensity=R*6,l.color.copy(a.color),l.position.set(0,.1,-.66).applyQuaternion(o.quaternion),l.intensity=R*.52,ft||p.update(ut,K),e.clear(),e.render(ft?u:n,s),kt&&(e.clearDepth(),e.render(r,o));let Yt=Y.aimLevel==="high"?1.5:Y.aimLevel==="low"?.48:1.09;return A.set(j.x,Yt,j.z).project(s),_.set(Ai((A.x+1)*.5,.04,.96)*G,Ai((1-A.y)*.5,.04,.96)*z,A.z),_}async function tt(Y){f.update(Y,0,0),e.extensions.has("KHR_parallel_shader_compile")&&await Promise.all([e.compileAsync(n,s),e.compileAsync(r,o)]),await Xi(),H(Y,0,!1,!1),await Xi(),Y.begin("duel"),H(Y,0,!1,!1),await Xi()}return{fit:Z,draw:H,prepare:tt,impact(Y,K){b=Math.max(b,Y*.016),R=Y,B=K,w=Y*(K?-.079:.023)}}}function L_(){return Promise.resolve().then(()=>(Jd(),D_))}return ap(U_);})();
